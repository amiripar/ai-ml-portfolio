"""
Shared ML orchestration logic. Placeholder for common ML utilities
and coordination between churn, forecast, and risk services.
"""
from __future__ import annotations

from typing import Any


def get_ml_projects() -> list[dict[str, str]]:
    """Return list of ML project metadata for GET /api/ml/projects."""
    return [
        {"slug": "churn", "name": "Customer Churn Prediction", "description": "Identify at-risk customers."},
        {"slug": "forecast", "name": "Inventory Demand Forecasting", "description": "Demand forecasting pipeline."},
        {"slug": "risk", "name": "Credit Risk Prediction", "description": "Credit default risk prediction with probability and top risk factors."},
    ]
