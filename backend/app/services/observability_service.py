"""
Lightweight ML Observability: read model registry and artifacts, expose normalized data.
Artifact-driven, model-agnostic. Safe when artifacts are missing or malformed.
"""
from __future__ import annotations

import json
from pathlib import Path
from typing import Any

BACKEND_ROOT = Path(__file__).resolve().parents[2]
MODELS_DIR = BACKEND_ROOT / "models"
REGISTRY_PATH = MODELS_DIR / "registry.json"

# Map slug -> artifact filenames in models/ (flat) or models/{slug}/ (subdir)
ARTIFACT_MAP = {
    "churn": {
        "metrics": "churn_metrics.json",
        "feature_importance": "churn_feature_importance.json",
        "roc": "churn_roc_data.json",
        "confusion_matrix": "churn_confusion_matrix.json",
    },
    "forecasting": {
        "metrics": "forecast_metrics.json",
        "feature_importance": "forecast_feature_importance.json",
        "forecast_series": "forecast_series_sample.json",
    },
    "risk": {
        "metrics": "risk/metrics.json",
        "feature_importance": "risk/feature_importance.json",
        "roc": "risk/roc.json",
        "confusion_matrix": "risk/confusion_matrix.json",
    },
}


def _safe_read_json(path: Path) -> dict[str, Any] | list[Any] | None:
    if not path.exists():
        return None
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError):
        return None


def _load_registry() -> list[dict[str, Any]]:
    data = _safe_read_json(REGISTRY_PATH)
    if isinstance(data, dict) and "models" in data:
        return data["models"]
    return []


def get_registered_models() -> list[dict[str, Any]]:
    """Return list of registered models with summary and artifact availability."""
    models = _load_registry()
    result = []
    for m in models:
        slug = m.get("slug") or ""
        name = m.get("name") or slug
        model_type = m.get("type") or "unknown"
        artifacts = get_model_artifacts(slug)
        available = [k for k, v in artifacts.items() if v is not None]
        result.append({
            "slug": slug,
            "name": name,
            "type": model_type,
            "artifact_keys": available,
            "metrics": artifacts.get("metrics"),
        })
    return result


def get_model_artifacts(slug: str) -> dict[str, Any]:
    """Load all known artifacts for a model. Missing/malformed -> None for that key."""
    out: dict[str, Any] = {}
    files = ARTIFACT_MAP.get(slug, {})
    for key, filename in files.items():
        path = MODELS_DIR / filename
        val = _safe_read_json(path)
        out[key] = val
    return out


def get_model_observability(slug: str) -> dict[str, Any]:
    """
    Return normalized observability payload for one model: data, metadata, artifacts.
    Never raises; missing data is omitted or empty.
    """
    models = _load_registry()
    meta = next((m for m in models if (m.get("slug") or "") == slug), None)
    if not meta:
        return {
            "data": None,
            "metadata": {"slug": slug, "error": "Model not found in registry"},
            "artifacts": {},
        }

    artifacts = get_model_artifacts(slug)
    metrics = artifacts.get("metrics")
    feature_importance = artifacts.get("feature_importance")
    roc = artifacts.get("roc")
    confusion_matrix = artifacts.get("confusion_matrix")
    forecast_series = artifacts.get("forecast_series")

    # Normalize feature importance to list of { feature, importance }
    fi_list: list[dict[str, Any]] = []
    if isinstance(feature_importance, list):
        for item in feature_importance:
            if isinstance(item, dict) and ("feature" in item or "name" in item):
                fi_list.append({
                    "feature": item.get("feature") or item.get("name", ""),
                    "importance": item.get("importance") or item.get("value", 0),
                })
    elif isinstance(feature_importance, dict):
        for k, v in feature_importance.items():
            fi_list.append({"feature": str(k), "importance": float(v) if isinstance(v, (int, float)) else 0})

    # Build insight summary
    insight: dict[str, Any] = {}
    if fi_list:
        top = sorted(fi_list, key=lambda x: abs(x.get("importance", 0)), reverse=True)[:5]
        insight["top_features"] = [t.get("feature", "") for t in top if t.get("feature")]

    data: dict[str, Any] = {
        "metrics": metrics,
        "feature_importance": fi_list if fi_list else None,
        "roc": roc,
        "confusion_matrix": confusion_matrix,
        "forecast_series": forecast_series,
    }

    metadata: dict[str, Any] = {
        "slug": slug,
        "name": meta.get("name", slug),
        "type": meta.get("type", "unknown"),
        "artifact_available": [k for k, v in artifacts.items() if v is not None],
    }

    return {
        "data": data,
        "metadata": metadata,
        "artifacts": {k: (v is not None) for k, v in artifacts.items()},
        "insight": insight,
    }
