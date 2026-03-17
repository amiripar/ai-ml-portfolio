from __future__ import annotations

"""
Offline training script for the Customer Churn model.

Responsibilities:
- load Telco Customer Churn dataset
- clean and filter columns (remove leakage, IDs, geography, and outcome-only fields)
- apply feature engineering
- split into train/test
- build preprocessing + model pipeline
- train and evaluate
- save model and evaluation artifacts under backend/models
"""

from pathlib import Path
import json

import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    roc_auc_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix,
    roc_curve,
)
from sklearn.model_selection import train_test_split
from sklearn.inspection import permutation_importance
import joblib


PROJECT_ROOT = Path(__file__).resolve().parents[1]
BACKEND_ROOT = PROJECT_ROOT / "backend"
DATA_PATH = BACKEND_ROOT / "data" / "telco.csv"
MODELS_DIR = BACKEND_ROOT / "models"

CHURN_PIPELINE_PATH = MODELS_DIR / "churn_pipeline.pkl"
CHURN_METRICS_PATH = MODELS_DIR / "churn_metrics.json"
CHURN_FEATURE_IMPORTANCE_PATH = MODELS_DIR / "churn_feature_importance.json"
CHURN_ROC_DATA_PATH = MODELS_DIR / "churn_roc_data.json"
CHURN_CONFUSION_PATH = MODELS_DIR / "churn_confusion_matrix.json"


def load_dataset() -> pd.DataFrame:
    if not DATA_PATH.exists():
        raise FileNotFoundError(f"Dataset not found at {DATA_PATH}")
    return pd.read_csv(DATA_PATH)


def clean_dataset(df: pd.DataFrame) -> pd.DataFrame:
    df = df.copy()

    # Drop obvious identifier and geography columns.
    drop_cols = [
        "Customer ID",
        "Country",
        "State",
        "City",
        "Zip Code",
        "Latitude",
        "Longitude",
        "Population",
        # Leakage / outcome columns
        "Churn Score",
        "Churn Category",
        "Churn Reason",
        "Customer Status",
        # Business outcomes not known at prediction time
        "CLTV",
        "Total Revenue",
    ]
    df = df.drop(columns=[c for c in drop_cols if c in df.columns], errors="ignore")

    # Standardise target values to Yes/No if needed.
    if "Churn Label" not in df.columns:
        raise ValueError("Expected 'Churn Label' column in dataset.")

    # Drop rows without a target.
    df = df.dropna(subset=["Churn Label"])

    return df


def prepare_features_and_target(df: pd.DataFrame):
    # Import here so that training can run as a standalone script.
    import sys

    if str(BACKEND_ROOT) not in sys.path:
        sys.path.append(str(BACKEND_ROOT))

    from app.services.churn_config import TARGET_COLUMN  # type: ignore
    from app.services.churn_features import clean_and_select_features  # type: ignore

    df_prepared = clean_and_select_features(df, target_column=TARGET_COLUMN)

    y_raw = df_prepared[TARGET_COLUMN]
    X = df_prepared.drop(columns=[TARGET_COLUMN])

    # Map target to binary 0/1.
    y = y_raw.map({"Yes": 1, "No": 0})
    if y.isna().any():
        # Fallback: treat any non-"Yes" as 0
        y = (y_raw == "Yes").astype(int)

    return X, y


def build_pipeline(X: pd.DataFrame) -> Pipeline:
    numeric_features = X.select_dtypes(include=["number"]).columns.tolist()
    categorical_features = [c for c in X.columns if c not in numeric_features]

    numeric_transformer = Pipeline(
        steps=[
            ("imputer", SimpleImputer(strategy="median")),
            ("scaler", StandardScaler()),
        ]
    )

    categorical_transformer = Pipeline(
        steps=[
            ("imputer", SimpleImputer(strategy="most_frequent")),
            ("onehot", OneHotEncoder(handle_unknown="ignore")),
        ]
    )

    preprocessor = ColumnTransformer(
        transformers=[
            ("num", numeric_transformer, numeric_features),
            ("cat", categorical_transformer, categorical_features),
        ]
    )

    model = RandomForestClassifier(
        n_estimators=200,
        max_depth=None,
        n_jobs=-1,
        random_state=42,
        class_weight="balanced",
    )

    clf = Pipeline(
        steps=[
            ("preprocess", preprocessor),
            ("model", model),
        ]
    )
    return clf


def main() -> None:
    MODELS_DIR.mkdir(parents=True, exist_ok=True)

    df = load_dataset()
    df = clean_dataset(df)

    X, y = prepare_features_and_target(df)

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42,
        stratify=y,
    )

    pipeline = build_pipeline(X_train)
    pipeline.fit(X_train, y_train)

    # Predictions and probabilities
    y_proba = pipeline.predict_proba(X_test)[:, 1]
    y_pred = (y_proba >= 0.5).astype(int)

    # Metrics
    metrics = {
        "roc_auc": float(roc_auc_score(y_test, y_proba)),
        "precision": float(precision_score(y_test, y_pred)),
        "recall": float(recall_score(y_test, y_pred)),
        "f1": float(f1_score(y_test, y_pred)),
    }

    # Confusion matrix
    tn, fp, fn, tp = confusion_matrix(y_test, y_pred).ravel()
    confusion = {
        "tn": int(tn),
        "fp": int(fp),
        "fn": int(fn),
        "tp": int(tp),
    }

    # ROC curve data
    fpr, tpr, thresholds = roc_curve(y_test, y_proba)
    roc_data = {
        "fpr": fpr.tolist(),
        "tpr": tpr.tolist(),
        "thresholds": thresholds.tolist(),
    }

    # Permutation feature importance on original feature space.
    result = permutation_importance(
        pipeline,
        X_test,
        y_test,
        n_repeats=5,
        random_state=42,
        n_jobs=-1,
    )
    importances = [
        {"feature": str(col), "importance": float(imp)}
        for col, imp in zip(X_test.columns, result.importances_mean)
    ]
    # Sort by absolute importance descending.
    importances.sort(key=lambda d: abs(d["importance"]), reverse=True)

    # Save artifacts
    joblib.dump(pipeline, CHURN_PIPELINE_PATH)
    CHURN_METRICS_PATH.write_text(json.dumps(metrics, indent=2))
    CHURN_CONFUSION_PATH.write_text(json.dumps(confusion, indent=2))
    CHURN_ROC_DATA_PATH.write_text(json.dumps(roc_data, indent=2))
    CHURN_FEATURE_IMPORTANCE_PATH.write_text(json.dumps(importances, indent=2))

    print(f"Saved model pipeline to {CHURN_PIPELINE_PATH}")
    print(f"Saved metrics to {CHURN_METRICS_PATH}")
    print(f"Saved feature importance to {CHURN_FEATURE_IMPORTANCE_PATH}")
    print(f"Saved ROC data to {CHURN_ROC_DATA_PATH}")
    print(f"Saved confusion matrix to {CHURN_CONFUSION_PATH}")


if __name__ == "__main__":
    main()

