"""
Pydantic schemas for ML API request/response models.
"""
from __future__ import annotations

from typing import Any, Optional

from pydantic import BaseModel, Field


# --- Churn ---
class ChurnPredictRequest(BaseModel):
    """Input for churn prediction."""

    features: dict[str, Any] = Field(
        default_factory=dict,
        description="Flat feature dict keyed by Telco churn column names.",
    )


class ChurnPredictResponse(BaseModel):
    """Churn prediction result."""

    prediction: Optional[int] = None  # 0/1 class
    probability: Optional[float] = None
    risk_level: Optional[str] = None
    top_factors: list[str] = Field(default_factory=list)
    raw: Optional[dict[str, Any]] = None


# --- Forecast ---
class ForecastPredictRequest(BaseModel):
    """Input for next-day demand forecast. Lags/rolling are computed from recent_sales_history."""

    store_id: str = Field(..., description="Store identifier")
    item_id: str = Field(..., description="Item/product identifier")
    recent_sales_history: list[float] = Field(
        default_factory=list,
        description="Recent daily sales (oldest first, most recent last). Used to compute lag and rolling features.",
    )
    price: Optional[float] = Field(default=None, description="Current price")
    promo: Optional[float] = Field(default=None, description="Promo flag or intensity (e.g. 0/1)")
    date: Optional[str] = Field(default=None, description="Forecast date (YYYY-MM-DD). If omitted, lags use history length.")


class ForecastPredictResponse(BaseModel):
    """Next-day demand forecast result."""

    forecast_sales: Optional[float] = Field(default=None, description="Predicted demand for next day")
    model_version: str = Field(default="v1", description="Model version identifier")
    raw: Optional[dict[str, Any]] = None


# --- Risk (Credit Risk Prediction) ---
class RiskPredictRequest(BaseModel):
    """Input for credit risk prediction. All 11 feature fields."""

    person_age: Optional[float] = Field(default=None, ge=0)
    person_income: Optional[float] = Field(default=None, ge=0)
    person_home_ownership: Optional[str] = None
    person_emp_length: Optional[float] = Field(default=None, ge=0)
    loan_intent: Optional[str] = None
    loan_grade: Optional[str] = None
    loan_amnt: Optional[float] = Field(default=None, ge=0)
    loan_int_rate: Optional[float] = Field(default=None, ge=0)
    loan_percent_income: Optional[float] = Field(default=None, ge=0)
    cb_person_default_on_file: Optional[str] = None
    cb_person_cred_hist_length: Optional[float] = Field(default=None, ge=0)


class RiskPredictionResult(BaseModel):
    risk_probability: float
    risk_level: str


class RiskModelInfo(BaseModel):
    model_name: str = "credit_risk_pipeline"
    version: str = "v1"


class RiskPredictResponse(BaseModel):
    """Credit risk prediction result (nested under data for API consistency)."""

    data: Optional[dict[str, Any]] = None  # prediction, top_risk_factors, model_info

    # Flattened for backward compatibility and easy frontend consumption
    risk_probability: Optional[float] = None
    risk_level: Optional[str] = None
    top_risk_factors: list[str] = Field(default_factory=list)
    model_info: Optional[RiskModelInfo] = None


# --- ML projects list ---
class MLProjectItem(BaseModel):
    """Single ML project metadata for GET /api/ml/projects."""
    slug: str
    name: str
    description: str
