"""
ML Observability API: list models and get artifact data by slug.
"""
from __future__ import annotations

from fastapi import APIRouter, HTTPException

from app.services.observability_service import get_model_observability, get_registered_models

router = APIRouter(prefix="/api/ml/observability", tags=["observability"])


@router.get("/models")
async def list_models() -> dict:
    """Return all registered ML models with summary and artifact availability."""
    models = get_registered_models()
    return {"data": models, "metadata": {"count": len(models)}, "artifacts": {}}


@router.get("/{model_slug}")
async def get_model(model_slug: str) -> dict:
    """Return observability data for one model (metrics, feature importance, charts, insight)."""
    payload = get_model_observability(model_slug)
    if payload.get("metadata", {}).get("error") == "Model not found in registry":
        raise HTTPException(status_code=404, detail="Model not found")
    return payload
