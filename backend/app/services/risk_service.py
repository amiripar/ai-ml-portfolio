"""
Credit Risk Prediction service.

Loads the trained pipeline from models/risk/risk_pipeline.pkl,
validates input, applies preprocessing, returns risk probability,
risk level (low/medium/high), and top risk factors.
"""
from __future__ import annotations

import json
import logging
from pathlib import Path
from typing import Any

import joblib
import pandas as pd

from app.schemas.ml import RiskPredictRequest, RiskPredictResponse, RiskModelInfo

BACKEND_ROOT = Path(__file__).resolve().parents[2]
RISK_DIR = BACKEND_ROOT / "models" / "risk"
PIPELINE_PATH = RISK_DIR / "risk_pipeline.pkl"
FEATURE_IMPORTANCE_PATH = RISK_DIR / "feature_importance.json"
METADATA_PATH = RISK_DIR / "metadata.json"

FEATURE_COLUMNS = [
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
]

# Risk band: strictly from probability thresholds (< 0.30 Low, < 0.60 Medium, else High)
def risk_level_from_probability(prob: float) -> str:
    if prob < 0.30:
        return "low"
    if prob < 0.60:
        return "medium"
    return "high"


def operational_interpretation_from_band(risk_level: str) -> str:
    """Operational interpretation text aligned with the computed risk band."""
    if risk_level == "low":
        return (
            "Auto-approval candidate. "
            "Borrower shows strong repayment capacity and low default indicators."
        )
    if risk_level == "medium":
        return (
            "Route the application to manual underwriting review before approval. "
            "Risk indicators suggest moderate default probability."
        )
    return (
        "High default risk detected. "
        "The application should be declined or escalated to senior risk review."
    )

# Human-readable labels for top risk factors (from feature names / importance)
FACTOR_LABELS: dict[str, str] = {
    "person_age": "borrower age",
    "person_income": "borrower income",
    "person_home_ownership": "home ownership",
    "person_emp_length": "employment length",
    "loan_intent": "loan purpose",
    "loan_grade": "loan grade",
    "loan_amnt": "loan amount",
    "loan_int_rate": "interest rate",
    "loan_percent_income": "loan percent of income",
    "cb_person_default_on_file": "previous default history",
    "cb_person_cred_hist_length": "credit history length",
}


def _validate_request(req: RiskPredictRequest) -> list[str]:
    """Return list of validation error messages. Empty if valid."""
    errors: list[str] = []
    if req.person_age is not None and req.person_age <= 0:
        errors.append("person_age must be greater than 0")
    if req.person_income is not None and req.person_income < 0:
        errors.append("person_income must be >= 0")
    if req.loan_amnt is not None and req.loan_amnt < 0:
        errors.append("loan_amnt must be >= 0")
    if req.loan_int_rate is not None and req.loan_int_rate < 0:
        errors.append("loan_int_rate must be >= 0")
    if req.loan_percent_income is not None and req.loan_percent_income < 0:
        errors.append("loan_percent_income must be >= 0")
    if req.cb_person_cred_hist_length is not None and req.cb_person_cred_hist_length < 0:
        errors.append("cb_person_cred_hist_length must be >= 0")
    if req.person_emp_length is not None and req.person_emp_length < 0:
        errors.append("person_emp_length must be >= 0")
    return errors


def _request_to_row(req: RiskPredictRequest) -> dict[str, Any]:
    """Build a single-row dict with FEATURE_COLUMNS; use defaults for missing."""
    defaults: dict[str, Any] = {
        "person_age": 30,
        "person_income": 50000,
        "person_home_ownership": "RENT",
        "person_emp_length": 5.0,
        "loan_intent": "PERSONAL",
        "loan_grade": "B",
        "loan_amnt": 10000,
        "loan_int_rate": 12.0,
        "loan_percent_income": 0.2,
        "cb_person_default_on_file": "N",
        "cb_person_cred_hist_length": 3,
    }
    row = {}
    for col in FEATURE_COLUMNS:
        val = getattr(req, col, None)
        if val is not None:
            if col in ("person_home_ownership", "loan_intent", "loan_grade", "cb_person_default_on_file"):
                row[col] = str(val).strip()
            else:
                row[col] = float(val) if isinstance(val, (int, float)) else val
        else:
            row[col] = defaults.get(col)
    return row


def _load_pipeline():
    if not PIPELINE_PATH.exists():
        raise RuntimeError(f"Credit risk pipeline not found at {PIPELINE_PATH}. Run training first.")
    return joblib.load(PIPELINE_PATH)


def _load_feature_importance() -> list[dict[str, Any]]:
    if not FEATURE_IMPORTANCE_PATH.exists():
        return []
    try:
        return json.loads(FEATURE_IMPORTANCE_PATH.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError):
        return []


def _load_metadata() -> dict[str, Any]:
    if not METADATA_PATH.exists():
        return {"model_name": "credit_risk_pipeline", "model_version": "v1"}
    try:
        return json.loads(METADATA_PATH.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError):
        return {"model_name": "credit_risk_pipeline", "model_version": "v1"}


def _top_risk_factors_from_input(row: dict[str, Any], max_n: int = 3) -> list[str]:
    """
    Build 2–3 dynamic risk factor explanations from input values.
    Does not change prediction or probability; explanation only.
    """
    explanations: list[str] = []
    # Order defines priority when multiple conditions apply
    if row.get("loan_percent_income") is not None and float(row["loan_percent_income"]) > 0.30:
        explanations.append("High debt-to-income ratio increases repayment risk.")
    if row.get("loan_int_rate") is not None and float(row["loan_int_rate"]) > 15:
        explanations.append("Elevated interest rate increases financial burden.")
    if row.get("cb_person_cred_hist_length") is not None and float(row["cb_person_cred_hist_length"]) < 4:
        explanations.append("Short credit history increases uncertainty in risk assessment.")
    loan_grade = row.get("loan_grade")
    if loan_grade is not None and str(loan_grade).strip().upper() >= "C":
        explanations.append("Loan grade indicates higher credit risk.")
    if (row.get("person_home_ownership") or "").strip().upper() == "RENT":
        explanations.append("Rental status may indicate lower financial stability.")
    return explanations[:max_n]


def predict_risk(request: RiskPredictRequest) -> RiskPredictResponse:
    """Run credit risk prediction. Validates input, returns probability and risk level."""
    errors = _validate_request(request)
    if errors:
        raise ValueError("Validation failed: " + "; ".join(errors))

    pipeline = _load_pipeline()
    row = _request_to_row(request)
    X = pd.DataFrame([row])[FEATURE_COLUMNS]

    # Ensure categorical columns are string
    for col in ("person_home_ownership", "loan_intent", "loan_grade", "cb_person_default_on_file"):
        if col in X.columns:
            X[col] = X[col].astype(str).str.strip()

    try:
        proba = float(pipeline.predict_proba(X)[:, 1][0])
    except Exception as e:
        logging.exception("Risk pipeline inference failed: %s", e)
        proba = 0.0

    proba = max(0.0, min(1.0, proba))
    risk_level = risk_level_from_probability(proba)
    interpretation = operational_interpretation_from_band(risk_level)
    top_factors = _top_risk_factors_from_input(row, max_n=3)
    meta = _load_metadata()
    model_name = meta.get("model_name", "credit_risk_pipeline")
    version = meta.get("model_version", "v1")

    return RiskPredictResponse(
        data={
            "prediction": {"risk_probability": proba, "risk_level": risk_level},
            "operational_interpretation": interpretation,
            "top_risk_factors": top_factors,
            "model_info": {"model_name": model_name, "version": version},
        },
        risk_probability=proba,
        risk_level=risk_level,
        top_risk_factors=top_factors,
        model_info=RiskModelInfo(model_name=model_name, version=version),
    )
