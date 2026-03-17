"""
Offline training script for Inventory Demand Forecasting.

- Loads retail_sales.csv from backend/data/
- Chronological order, time + lag + rolling features (no leakage)
- 80/20 chronological split, regression model
- Saves: forecast_pipeline.pkl, forecast_metrics.json, forecast_feature_importance.json,
  forecast_series_sample.json
"""
from __future__ import annotations

import json
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error
from sklearn.preprocessing import LabelEncoder
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
import joblib

PROJECT_ROOT = Path(__file__).resolve().parents[1]
BACKEND_ROOT = PROJECT_ROOT / "backend"
DATA_PATH = BACKEND_ROOT / "data" / "retail_sales.csv"
MODELS_DIR = BACKEND_ROOT / "models"

REQUIRED_COLUMNS = {"date", "store_id", "item_id", "sales"}
OPTIONAL_COLUMNS = {"price", "promo", "weekday", "month"}


def load_dataset() -> pd.DataFrame:
    if not DATA_PATH.exists():
        raise FileNotFoundError(
            f"Dataset not found at {DATA_PATH}. "
            "Add retail_sales.csv with columns: date, store_id, item_id, sales, price, promo (weekday, month optional)."
        )
    df = pd.read_csv(DATA_PATH)
    df["date"] = pd.to_datetime(df["date"], errors="coerce")
    df = df.dropna(subset=["date"])
    return df


def validate_schema(df: pd.DataFrame) -> None:
    missing = REQUIRED_COLUMNS - set(df.columns)
    if missing:
        raise ValueError(f"Dataset missing required columns: {missing}")


def add_time_features(df: pd.DataFrame) -> pd.DataFrame:
    out = df.copy()
    out["day_of_week"] = out["date"].dt.dayofweek
    out["month"] = out["date"].dt.month
    out["week_of_year"] = out["date"].dt.isocalendar().week.astype(int)
    out["day_of_month"] = out["date"].dt.day
    out["year"] = out["date"].dt.year
    out["is_weekend"] = (out["day_of_week"] >= 5).astype(int)
    return out


def build_lag_rolling_per_series(df: pd.DataFrame) -> pd.DataFrame:
    """Build lag and rolling features per (store_id, item_id) with no future leakage."""
    groups = []
    for (store_id, item_id), g in df.groupby(["store_id", "item_id"]):
        g = g.sort_values("date").reset_index(drop=True)
        g = g.copy()
        # Lags: only past (shift(1) = previous day)
        g["lag_1"] = g["sales"].shift(1)
        g["lag_7"] = g["sales"].shift(7)
        g["lag_14"] = g["sales"].shift(14)
        g["lag_30"] = g["sales"].shift(30)
        # Rolling: use only past (rolling().shift(1))
        g["rolling_mean_7"] = g["sales"].rolling(7, min_periods=1).mean().shift(1)
        g["rolling_mean_30"] = g["sales"].rolling(30, min_periods=1).mean().shift(1)
        g["rolling_std_30"] = g["sales"].rolling(30, min_periods=1).std().shift(1)
        groups.append(g)
    return pd.concat(groups, ignore_index=True)


def prepare_features(df: pd.DataFrame) -> pd.DataFrame:
    df = add_time_features(df)
    if "price" not in df.columns:
        df["price"] = np.nan
    if "promo" not in df.columns:
        df["promo"] = 0.0
    df = build_lag_rolling_per_series(df)
    # Drop rows where we don't have enough history for lags
    df = df.dropna(subset=["lag_1", "lag_7", "rolling_mean_7"])
    return df


def chronological_split(
    df: pd.DataFrame, train_ratio: float = 0.8
) -> tuple[pd.DataFrame, pd.DataFrame, pd.Series, pd.Series, pd.DataFrame, pd.DataFrame, list[str], dict]:
    df = df.sort_values("date").reset_index(drop=True)
    n = len(df)
    split_idx = int(n * train_ratio)
    train_df = df.iloc[:split_idx]
    test_df = df.iloc[split_idx:]

    feature_cols = [
        "day_of_week", "month", "week_of_year", "day_of_month", "year", "is_weekend",
        "lag_1", "lag_7", "lag_14", "lag_30",
        "rolling_mean_7", "rolling_mean_30", "rolling_std_30",
        "store_id", "item_id", "price", "promo",
    ]
    cat_cols = ["store_id", "item_id"]
    num_cols = [c for c in feature_cols if c not in cat_cols and c in train_df.columns]

    X_train = train_df[feature_cols].copy()
    X_test = test_df[feature_cols].copy()
    y_train = train_df["sales"]
    y_test = test_df["sales"]

    # Encode categoricals: fit on combined so train/test use same encoding; save for inference
    encoders = {}
    for col in cat_cols:
        le = LabelEncoder()
        combined = pd.concat([X_train[col].astype(str), X_test[col].astype(str)], ignore_index=True)
        le.fit(combined)
        X_train[col] = le.transform(X_train[col].astype(str))
        X_test[col] = le.transform(X_test[col].astype(str))
        encoders[col] = {"classes_": le.classes_.tolist()}

    return X_train, X_test, y_train, y_test, train_df, test_df, feature_cols, encoders


def main() -> None:
    print("Loading dataset...")
    MODELS_DIR.mkdir(parents=True, exist_ok=True)

    df = load_dataset()
    print(f"Loaded {len(df)} rows.")
    validate_schema(df)
    df = df.sort_values("date").reset_index(drop=True)

    df = prepare_features(df)
    print("Splitting (chronological 80/20)...")
    X_train, X_test, y_train, y_test, train_df, test_df, feature_cols, encoders = chronological_split(df)

    # Fill remaining NaNs for rolling_std_30 etc.
    X_train = X_train.fillna(0)
    X_test = X_test.fillna(0)

    # n_jobs=1 avoids slow spawn on Windows; increase if you have small data and want speed
    model = RandomForestRegressor(n_estimators=100, max_depth=12, random_state=42, n_jobs=1)
    print("Training model...")
    model.fit(X_train, y_train)

    y_pred_train = model.predict(X_train)
    y_pred_test = model.predict(X_test)

    mae = mean_absolute_error(y_test, y_pred_test)
    rmse = np.sqrt(mean_squared_error(y_test, y_pred_test))
    # MAPE: avoid div by zero
    mask = y_test != 0
    mape = np.mean(np.abs((y_test[mask].values - y_pred_test[mask]) / y_test[mask].values)) * 100 if mask.any() else 0.0

    metrics = {"mae": float(mae), "rmse": float(rmse), "mape": float(mape)}
    pipeline = Pipeline([
        ("imputer", SimpleImputer(strategy="constant", fill_value=0)),
        ("model", model),
    ])
    # Fit imputer on train
    pipeline.named_steps["imputer"].fit(X_train)
    pipeline_with_metadata = {
        "pipeline": pipeline,
        "feature_cols": feature_cols,
        "label_encoders": encoders,
    }
    joblib.dump(pipeline_with_metadata, MODELS_DIR / "forecast_pipeline.pkl")

    # Feature importance
    imp = model.feature_importances_
    importance_list = [
        {"feature": str(c), "importance": float(i)} for c, i in zip(feature_cols, imp)
    ]
    importance_list.sort(key=lambda x: x["importance"], reverse=True)

    # Series sample: one store-item, last 30 days of test with actual vs predicted
    sample = test_df.head(1)
    if len(sample) > 0:
        store_id = sample["store_id"].iloc[0]
        item_id = sample["item_id"].iloc[0]
        subset = test_df[(test_df["store_id"] == store_id) & (test_df["item_id"] == item_id)].head(30)
        if len(subset) > 0:
            idx = subset.index
            X_sub = X_test.loc[idx].fillna(0)
            pred_sub = model.predict(X_sub)
            series_sample = {
                "dates": subset["date"].dt.strftime("%Y-%m-%d").tolist(),
                "actual": subset["sales"].tolist(),
                "predicted": pred_sub.tolist(),
                "store_id": str(store_id),
                "item_id": str(item_id),
            }
        else:
            series_sample = {"dates": [], "actual": [], "predicted": [], "store_id": "", "item_id": ""}
    else:
        series_sample = {"dates": [], "actual": [], "predicted": [], "store_id": "", "item_id": ""}

    (MODELS_DIR / "forecast_metrics.json").write_text(json.dumps(metrics, indent=2))
    (MODELS_DIR / "forecast_feature_importance.json").write_text(json.dumps(importance_list, indent=2))
    (MODELS_DIR / "forecast_series_sample.json").write_text(json.dumps(series_sample, indent=2))

    print(f"Saved pipeline to {MODELS_DIR / 'forecast_pipeline.pkl'}")
    print(f"Saved metrics to {MODELS_DIR / 'forecast_metrics.json'}")
    print(f"Saved feature importance to {MODELS_DIR / 'forecast_feature_importance.json'}")
    print(f"Saved series sample to {MODELS_DIR / 'forecast_series_sample.json'}")
    print(f"Test MAE={mae:.2f}, RMSE={rmse:.2f}, MAPE={mape:.2f}%")


if __name__ == "__main__":
    main()
