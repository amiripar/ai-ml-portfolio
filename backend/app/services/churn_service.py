"""
Churn prediction service backed by a trained scikit-learn pipeline.

Loads the saved model artifacts produced by training/train_churn_model.py
and exposes a simple prediction function used by the FastAPI route.
"""
from __future__ import annotations

from pathlib import Path
from typing import Any, Optional
import json

import joblib
import pandas as pd

from app.schemas.ml import ChurnPredictRequest, ChurnPredictResponse
from app.services.churn_config import FEATURE_COLUMNS, map_risk_level
from app.services.churn_features import clean_and_select_features


BACKEND_ROOT = Path(__file__).resolve().parents[2]
MODELS_DIR = BACKEND_ROOT / "models"
CHURN_PIPELINE_PATH = MODELS_DIR / "churn_pipeline.pkl"
CHURN_FEATURE_IMPORTANCE_PATH = MODELS_DIR / "churn_feature_importance.json"

_pipeline: Any | None = None
_feature_importance: list[dict[str, Any]] | None = None


def _load_pipeline() -> Any:
    global _pipeline
    if _pipeline is None:
        if not CHURN_PIPELINE_PATH.exists():
            raise RuntimeError(f"Churn model pipeline not found at {CHURN_PIPELINE_PATH}")
        _pipeline = joblib.load(CHURN_PIPELINE_PATH)
    return _pipeline


def _load_feature_importance() -> list[dict[str, Any]]:
    global _feature_importance
    if _feature_importance is None:
        if CHURN_FEATURE_IMPORTANCE_PATH.exists():
            _feature_importance = json.loads(CHURN_FEATURE_IMPORTANCE_PATH.read_text())
        else:
            _feature_importance = []
    return _feature_importance


def _build_input_frame(features: dict[str, Any]) -> pd.DataFrame:
    """
    Build a single-row DataFrame with only base FEATURE_COLUMNS, then run
    the same feature engineering as in training so the pipeline receives
    the same structure (including tenure_group, service_count, etc.).
    """
    row: dict[str, Any] = {}
    for col in FEATURE_COLUMNS:
        if col in features:
            row[col] = features[col]
        else:
            if col in {"Tenure in Months"}:
                row[col] = 12
            elif col in {"Monthly Charge", "Total Charges"}:
                row[col] = 0.0
            elif col in {"Number of Dependents", "Number of Referrals"}:
                row[col] = 0
            else:
                row[col] = "No"

    df = pd.DataFrame([row])
    if "Total Charges" in df.columns:
        df["Total Charges"] = pd.to_numeric(df["Total Charges"], errors="coerce")
    # Same feature engineering as in training (tenure_group, service_count, etc.)
    return clean_and_select_features(df, target_column=None)


def _select_top_factors(features: dict[str, Any]) -> list[str]:
    """
    Use saved permutation feature importance to select the most
    influential factors for the response. Preference is given to
    features actually provided in the request.
    """
    importance = _load_feature_importance()
    if not importance:
        return []

    ordered_features = [item["feature"] for item in importance if isinstance(item.get("feature"), str)]

    requested_keys = set(features.keys())
    in_request = [f for f in ordered_features if f in requested_keys]
    if in_request:
        return in_request[:3]

    return ordered_features[:3]


def predict_churn(request: ChurnPredictRequest) -> ChurnPredictResponse:
    """Run churn prediction using the trained pipeline."""
    import logging
    pipeline = _load_pipeline()
    features = request.features or {}

    df_input = _build_input_frame(features)
    proba: Optional[float] = None
    try:
        proba = float(pipeline.predict_proba(df_input)[:, 1][0])
    except Exception as e:
        logging.exception("Churn pipeline inference failed: %s", e)

    prediction: Optional[int] = None
    risk_level: Optional[str] = None
    top_factors: list[str] = []

    if proba is not None:
        prediction = int(proba >= 0.5)
        risk_level = map_risk_level(proba)
        top_factors = _select_top_factors(features)

    return ChurnPredictResponse(
        prediction=prediction,
        probability=proba,
        risk_level=risk_level,
        top_factors=top_factors,
        raw={"received_feature_keys": list(features.keys())},
    )

