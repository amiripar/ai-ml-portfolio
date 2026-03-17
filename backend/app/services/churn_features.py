from __future__ import annotations

from typing import Iterable

import pandas as pd

from app.services.churn_config import FEATURE_COLUMNS, ENGINEERED_FEATURES


def clean_and_select_features(df: pd.DataFrame, *, target_column: str | None = None) -> pd.DataFrame:
    """
    Select the subset of columns used by the churn model and apply lightweight
    feature engineering. Drops any columns that are not part of the configured
    feature set.
    """
    cols_to_keep: list[str] = list(FEATURE_COLUMNS)
    if target_column is not None and target_column in df.columns:
        cols_to_keep.append(target_column)

    existing_cols: list[str] = [c for c in cols_to_keep if c in df.columns]
    df_sel = df[existing_cols].copy()

    # Type cleaning for numeric-like columns
    if "Total Charges" in df_sel.columns:
        df_sel["Total Charges"] = pd.to_numeric(df_sel["Total Charges"], errors="coerce")

    # Apply feature engineering on a DataFrame that excludes the target.
    if target_column is not None and target_column in df_sel.columns:
        features = df_sel.drop(columns=[target_column])
        engineered = _apply_feature_engineering(features)
        df_sel = pd.concat([engineered, df_sel[[target_column]]], axis=1)
    else:
        df_sel = _apply_feature_engineering(df_sel)

    return df_sel


def _apply_feature_engineering(df: pd.DataFrame) -> pd.DataFrame:
    """Create simple but realistic churn features."""
    out = df.copy()

    # Tenure groups
    if "Tenure in Months" in out.columns:
        out["tenure_group"] = pd.cut(
            out["Tenure in Months"],
            bins=[0, 12, 24, 36, 48, 60, float("inf")],
            labels=["0-12", "12-24", "24-36", "36-48", "48-60", "60+"],
            include_lowest=True,
        )

    # Helper: 1 if "active" (Yes, DSL, Fiber Optic, etc.), 0 if No or missing
    def _to_binary(ser: pd.Series) -> pd.Series:
        return ser.apply(lambda x: 1 if pd.notna(x) and str(x).strip() != "No" else 0)

    # Service count (Internet Service can be "DSL", "Fiber Optic", "No" – not just Yes/No)
    service_cols: Iterable[str] = [
        "Phone Service",
        "Multiple Lines",
        "Internet Service",
        "Online Security",
        "Online Backup",
        "Device Protection Plan",
        "Premium Tech Support",
        "Streaming TV",
        "Streaming Movies",
        "Streaming Music",
    ]
    existing_service_cols = [c for c in service_cols if c in out.columns]
    if existing_service_cols:
        bool_frame = out[existing_service_cols].apply(_to_binary)
        out["service_count"] = bool_frame.sum(axis=1)

    # Support bundle indicator (these are Yes/No only)
    bundle_cols: Iterable[str] = [
        "Online Security",
        "Online Backup",
        "Device Protection Plan",
        "Premium Tech Support",
    ]
    existing_bundle_cols = [c for c in bundle_cols if c in out.columns]
    if existing_bundle_cols:
        bundle_frame = out[existing_bundle_cols].apply(_to_binary)
        out["support_bundle"] = (bundle_frame.sum(axis=1) > 0).astype(int)

    # Contract risk indicator
    if "Contract" in out.columns:
        out["is_month_to_month"] = (out["Contract"] == "Month-to-Month").astype(int)

    # Ensure engineered columns exist even if their source columns were missing.
    for col in ENGINEERED_FEATURES:
        if col not in out.columns:
            out[col] = 0

    return out

