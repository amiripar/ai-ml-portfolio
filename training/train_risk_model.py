"""
Offline training script for Credit Risk Prediction.

- Loads credit_risk_dataset.csv from backend/data
- Validates schema, cleans and preprocesses with ColumnTransformer + Pipeline
- Handles class imbalance (class_weight / scale_pos_weight)
- Trains classification model (Logistic Regression, Random Forest, Gradient Boosting)
- Evaluates with ROC-AUC, Precision, Recall, F1, Confusion Matrix
- Saves pipeline and artifacts under backend/models/risk/
"""
from __future__ import annotations

import json
from pathlib import Path
from datetime import datetime, timezone

import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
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
DATA_PATH = BACKEND_ROOT / "data" / "credit_risk_dataset.csv"
RISK_DIR = BACKEND_ROOT / "models" / "risk"

TARGET_COLUMN = "loan_status"
REQUIRED_COLUMNS = [
    "person_age",
    "person_income",
    "person_home_ownership",
    "person_emp_length",
    "loan_intent",
    "loan_grade",
    "loan_amnt",
    "loan_int_rate",
    "loan_percent_income",
    "cb_person_default_on_file",
    "cb_person_cred_hist_length",
    "loan_status",
]
CATEGORICAL_FEATURES = [
    "person_home_ownership",
    "loan_intent",
    "loan_grade",
    "cb_person_default_on_file",
]
NUMERIC_FEATURES = [
    "person_age",
    "person_income",
    "person_emp_length",
    "loan_amnt",
    "loan_int_rate",
    "loan_percent_income",
    "cb_person_cred_hist_length",
]
FEATURE_COLUMNS = NUMERIC_FEATURES + CATEGORICAL_FEATURES


def load_dataset() -> pd.DataFrame:
    if not DATA_PATH.exists():
        raise FileNotFoundError(f"Dataset not found at {DATA_PATH}")
    return pd.read_csv(DATA_PATH)


def validate_schema(df: pd.DataFrame) -> None:
    missing = [c for c in REQUIRED_COLUMNS if c not in df.columns]
    if missing:
        raise ValueError(f"Missing required columns: {missing}")


def clean_data(df: pd.DataFrame) -> pd.DataFrame:
    df = df.copy()
    df = df.dropna(subset=[TARGET_COLUMN])
    df[TARGET_COLUMN] = pd.to_numeric(df[TARGET_COLUMN], errors="coerce")
    df = df.dropna(subset=[TARGET_COLUMN])
    df[TARGET_COLUMN] = df[TARGET_COLUMN].astype(int)
    if set(df[TARGET_COLUMN].unique()) - {0, 1}:
        raise ValueError("loan_status must be 0 or 1")
    # Numeric ranges: clip or drop unreasonable values
    if "person_age" in df.columns:
        df = df[(df["person_age"] > 0) & (df["person_age"] < 120)]
    if "person_income" in df.columns:
        df = df[df["person_income"] >= 0]
    if "loan_amnt" in df.columns:
        df = df[df["loan_amnt"] >= 0]
    if "loan_int_rate" in df.columns:
        df = df[df["loan_int_rate"] >= 0]
    if "loan_percent_income" in df.columns:
        df = df[df["loan_percent_income"] >= 0]
    if "cb_person_cred_hist_length" in df.columns:
        df = df[df["cb_person_cred_hist_length"] >= 0]
    if "person_emp_length" in df.columns:
        df["person_emp_length"] = pd.to_numeric(df["person_emp_length"], errors="coerce")
    return df


def build_preprocessor_and_model():
    numeric_transformer = Pipeline([
        ("imputer", SimpleImputer(strategy="median")),
        ("scaler", StandardScaler()),
    ])
    categorical_transformer = Pipeline([
        ("imputer", SimpleImputer(strategy="most_frequent")),
        ("onehot", OneHotEncoder(handle_unknown="ignore")),
    ])
    preprocessor = ColumnTransformer(
        transformers=[
            ("num", numeric_transformer, NUMERIC_FEATURES),
            ("cat", categorical_transformer, CATEGORICAL_FEATURES),
        ]
    )
    return preprocessor


def get_class_weight(y: pd.Series):
    n_pos = int((y == 1).sum())
    n_neg = int((y == 0).sum())
    if n_pos == 0 or n_neg == 0:
        return None
    return "balanced"


def main() -> None:
    RISK_DIR.mkdir(parents=True, exist_ok=True)

    print("Loading dataset...")
    df = load_dataset()
    validate_schema(df)
    df = clean_data(df)

    X = df[FEATURE_COLUMNS].copy()
    y = df[TARGET_COLUMN]

    # Encode cb_person_default_on_file to string for OneHot (Y/N)
    for col in CATEGORICAL_FEATURES:
        if col in X.columns:
            X[col] = X[col].astype(str).str.strip()

    class_weight = get_class_weight(y)
    print(f"Class distribution: 0={int((y == 0).sum())}, 1={int((y == 1).sum())}; class_weight={class_weight}")

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    preprocessor = build_preprocessor_and_model()

    candidates = [
        ("logistic", LogisticRegression(max_iter=1000, random_state=42, class_weight=class_weight)),
        ("rf", RandomForestClassifier(n_estimators=150, max_depth=12, random_state=42, class_weight=class_weight, n_jobs=1)),
        ("gb", GradientBoostingClassifier(n_estimators=100, max_depth=5, random_state=42)),
    ]

    best_auc = -1.0
    best_name = None
    best_pipeline = None

    for name, clf in candidates:
        pipe = Pipeline(steps=[("preprocess", preprocessor), ("model", clf)])
        print(f"Training {name}...")
        pipe.fit(X_train, y_train)
        y_proba = pipe.predict_proba(X_test)[:, 1]
        auc = roc_auc_score(y_test, y_proba)
        print(f"  {name} ROC-AUC: {auc:.4f}")
        if auc > best_auc:
            best_auc = auc
            best_name = name
            best_pipeline = pipe

    print(f"Selected model: {best_name} (ROC-AUC={best_auc:.4f})")
    pipeline = best_pipeline

    y_proba = pipeline.predict_proba(X_test)[:, 1]
    y_pred = (y_proba >= 0.5).astype(int)

    metrics = {
        "roc_auc": float(roc_auc_score(y_test, y_proba)),
        "precision": float(precision_score(y_test, y_pred, zero_division=0)),
        "recall": float(recall_score(y_test, y_pred, zero_division=0)),
        "f1": float(f1_score(y_test, y_pred, zero_division=0)),
    }

    tn, fp, fn, tp = confusion_matrix(y_test, y_pred).ravel()
    confusion = {"tn": int(tn), "fp": int(fp), "fn": int(fn), "tp": int(tp)}

    fpr, tpr, thresholds = roc_curve(y_test, y_proba)
    roc_data = {
        "fpr": fpr.tolist(),
        "tpr": tpr.tolist(),
        "thresholds": thresholds.tolist(),
    }

    # Feature importance (permutation on test set)
    print("Computing permutation importance...")
    result = permutation_importance(
        pipeline, X_test, y_test, n_repeats=5, random_state=42, n_jobs=1
    )
    importances = [
        {"feature": str(col), "importance": float(imp)}
        for col, imp in zip(X_test.columns, result.importances_mean)
    ]
    importances.sort(key=lambda d: abs(d["importance"]), reverse=True)

    metadata = {
        "model_name": "credit_risk_pipeline",
        "model_type": "classification",
        "training_date": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "feature_count": len(FEATURE_COLUMNS),
        "model_version": "v1",
        "selected_estimator": best_name,
    }

    (RISK_DIR / "risk_pipeline.pkl").parent.mkdir(parents=True, exist_ok=True)
    joblib.dump(pipeline, RISK_DIR / "risk_pipeline.pkl")
    (RISK_DIR / "metrics.json").write_text(json.dumps(metrics, indent=2))
    (RISK_DIR / "feature_importance.json").write_text(json.dumps(importances, indent=2))
    (RISK_DIR / "roc.json").write_text(json.dumps(roc_data, indent=2))
    (RISK_DIR / "confusion_matrix.json").write_text(json.dumps(confusion, indent=2))
    (RISK_DIR / "metadata.json").write_text(json.dumps(metadata, indent=2))

    print(f"Saved pipeline to {RISK_DIR / 'risk_pipeline.pkl'}")
    print(f"Saved metrics, feature_importance, roc, confusion_matrix, metadata to {RISK_DIR}")


if __name__ == "__main__":
    main()
