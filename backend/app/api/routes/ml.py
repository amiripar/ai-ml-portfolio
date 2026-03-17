"""
ML routes: projects list, churn, forecast, risk prediction.
"""
from __future__ import annotations

from pathlib import Path

from fastapi import APIRouter, HTTPException

from app.schemas.ml import (
    ChurnPredictRequest,
    ChurnPredictResponse,
    ForecastPredictRequest,
    ForecastPredictResponse,
    MLProjectItem,
    RiskPredictRequest,
    RiskPredictResponse,
)
from app.services.churn_service import predict_churn
from app.services.forecast_service import predict_forecast
from app.services.ml_service import get_ml_projects
from app.services.risk_service import predict_risk

router = APIRouter(prefix="/api/ml", tags=["ml"])
_MODELS_DIR = Path(__file__).resolve().parents[3] / "models"
_RISK_DIR = _MODELS_DIR / "risk"


@router.get("/projects", response_model=list[MLProjectItem])
async def ml_projects() -> list[MLProjectItem]:
    return [MLProjectItem(**p) for p in get_ml_projects()]


@router.post("/churn/predict", response_model=ChurnPredictResponse)
async def churn_predict(body: ChurnPredictRequest) -> ChurnPredictResponse:
    return predict_churn(body)


@router.post("/forecast/predict", response_model=ForecastPredictResponse)
async def forecast_predict(body: ForecastPredictRequest) -> ForecastPredictResponse:
    return predict_forecast(body)


@router.get("/forecast/metrics")
async def forecast_metrics() -> dict:
    """Return forecast_metrics.json for visualization."""
    p = _MODELS_DIR / "forecast_metrics.json"
    if not p.exists():
        raise HTTPException(status_code=404, detail="Forecast metrics not found. Run training first.")
    import json
    return json.loads(p.read_text())


@router.get("/forecast/feature-importance")
async def forecast_feature_importance() -> list:
    """Return forecast_feature_importance.json for visualization."""
    p = _MODELS_DIR / "forecast_feature_importance.json"
    if not p.exists():
        raise HTTPException(status_code=404, detail="Feature importance not found. Run training first.")
    import json
    return json.loads(p.read_text())


@router.get("/forecast/series-sample")
async def forecast_series_sample() -> dict:
    """Return forecast_series_sample.json for forecast vs actual chart."""
    p = _MODELS_DIR / "forecast_series_sample.json"
    if not p.exists():
        raise HTTPException(status_code=404, detail="Series sample not found. Run training first.")
    import json
    return json.loads(p.read_text())


@router.post("/risk/predict", response_model=RiskPredictResponse)
async def risk_predict(body: RiskPredictRequest) -> RiskPredictResponse:
    try:
        return predict_risk(body)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get("/risk/metrics")
async def risk_metrics() -> dict:
    """Return risk metrics.json for visualization."""
    p = _RISK_DIR / "metrics.json"
    if not p.exists():
        raise HTTPException(status_code=404, detail="Risk metrics not found. Run training first.")
    import json
    return json.loads(p.read_text())


@router.get("/risk/feature-importance")
async def risk_feature_importance() -> list:
    p = _RISK_DIR / "feature_importance.json"
    if not p.exists():
        raise HTTPException(status_code=404, detail="Risk feature importance not found. Run training first.")
    import json
    return json.loads(p.read_text())


@router.get("/risk/roc")
async def risk_roc() -> dict:
    p = _RISK_DIR / "roc.json"
    if not p.exists():
        raise HTTPException(status_code=404, detail="Risk ROC data not found. Run training first.")
    import json
    return json.loads(p.read_text())


@router.get("/risk/confusion-matrix")
async def risk_confusion_matrix() -> dict:
    p = _RISK_DIR / "confusion_matrix.json"
    if not p.exists():
        raise HTTPException(status_code=404, detail="Risk confusion matrix not found. Run training first.")
    import json
    return json.loads(p.read_text())
