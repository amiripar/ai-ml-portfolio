"""
Inventory Demand Forecasting: single next-day forecast.
Deterministic logic: outlier-robust baseline, trend, lag-7 seasonality, promo, price elasticity.
"""
from __future__ import annotations

import math
from pathlib import Path
from typing import Any

from app.schemas.ml import ForecastPredictRequest, ForecastPredictResponse

BACKEND_ROOT = Path(__file__).resolve().parents[2]
MODELS_DIR = BACKEND_ROOT / "models"
PIPELINE_PATH = MODELS_DIR / "forecast_pipeline.pkl"

PRICE_REF = 12.0
# Minimum absolute adjustment (as fraction of baseline) to report in key drivers
DRIVER_THRESHOLD = 0.05


def _median(arr: list[float]) -> float:
    if not arr:
        return 0.0
    s = sorted(arr)
    n = len(s)
    if n % 2 == 1:
        return s[n // 2]
    return (s[n // 2 - 1] + s[n // 2]) / 2.0


def _clamp(x: float, lo: float, hi: float) -> float:
    return max(lo, min(hi, x))


def compute_single_next_day_forecast(
    sales: list[float],
    promo: int | float,
    price: float,
) -> dict[str, Any]:
    """
    Deterministic next-day forecast.
    sales: oldest → newest.
    Returns dict with forecast_sales, scenario_label, key_drivers, operational_interpretation, and
    optional had_outlier_clipping for key_drivers.
    """
    promo = 1 if promo == 1 or promo == 1.0 else 0
    if price is None or price <= 0:
        price = PRICE_REF

    # 1) Outlier clipping
    had_clipping = False
    if len(sales) < 5:
        baseline = sum(sales) / len(sales) if sales else 0.0
        forecast_val = round(max(0.0, baseline), 1)
        scenario = "Medium-demand scenario"
        if forecast_val >= baseline * 1.15:
            scenario = "High-demand scenario"
        elif forecast_val <= baseline * 0.90:
            scenario = "Low-demand scenario"
        return {
            "forecast_sales": forecast_val,
            "scenario_label": scenario,
            "key_drivers": ["insufficient history (fallback to mean)"],
            "operational_interpretation": "Forecast based on short history; add more data for trend and seasonality.",
            "had_outlier_clipping": False,
        }

    med = _median(sales)
    mad = _median([abs(x - med) for x in sales])
    if mad == 0:
        mad = 1.0
    lower = med - 4 * mad
    upper = med + 4 * mad
    sales_clipped = [_clamp(x, lower, upper) for x in sales]
    if sales_clipped != sales:
        had_clipping = True

    # 2) Baseline
    recent_window = sales_clipped[-min(7, len(sales_clipped)):]
    baseline = sum(recent_window) / len(recent_window)

    # 3) Trend (linear regression slope on indices; strengthen with horizon k/2)
    nw = len(recent_window)
    if nw >= 2:
        # indices 0..nw-1, values recent_window[i]
        sum_x = sum(range(nw))
        sum_y = sum(recent_window)
        sum_xy = sum(i * recent_window[i] for i in range(nw))
        sum_xx = sum(i * i for i in range(nw))
        denom = nw * sum_xx - sum_x * sum_x
        if denom != 0:
            slope = (nw * sum_xy - sum_x * sum_y) / denom
        else:
            slope = 0.0
        trend_adj = _clamp(slope * (nw / 2.0), -0.40 * baseline, 0.40 * baseline)
    else:
        trend_adj = 0.0

    # 4) Seasonality lag-7
    if len(sales_clipped) >= 8:
        lag7 = sales_clipped[-7]
        season_adj = _clamp(0.5 * (lag7 - baseline), -0.25 * baseline, 0.25 * baseline)
    else:
        season_adj = 0.0

    # 5) Promo
    promo_adj = 0.10 * baseline if promo == 1 else 0.0

    # 6) Price elasticity
    price_ratio = price / PRICE_REF
    if price_ratio <= 0:
        price_ratio = 1.0
    price_adj = -0.12 * baseline * math.log(price_ratio)
    price_adj = _clamp(price_adj, -0.25 * baseline, 0.25 * baseline)

    # 7) Final forecast (smoothing so trend is visible)
    raw = baseline + trend_adj + season_adj + promo_adj + price_adj
    forecast_val = 0.8 * raw + 0.2 * baseline
    forecast_val = max(0.0, forecast_val)
    forecast_val = round(forecast_val, 1)

    # Scenario
    if forecast_val >= baseline * 1.15:
        scenario_label = "High-demand scenario"
    elif forecast_val <= baseline * 0.90:
        scenario_label = "Low-demand scenario"
    else:
        scenario_label = "Medium-demand scenario"

    # Key drivers (only what was meaningfully applied)
    key_drivers: list[str] = []
    if abs(trend_adj) >= DRIVER_THRESHOLD * baseline:
        key_drivers.append("trend signal")
    if abs(season_adj) >= DRIVER_THRESHOLD * baseline:
        key_drivers.append("lag-7 pattern")
    if promo == 1:
        key_drivers.append("active promotion")
    if abs(price_adj) >= DRIVER_THRESHOLD * baseline:
        key_drivers.append("price effect")
    if had_clipping:
        key_drivers.append("outlier-robust smoothing")
    if not key_drivers:
        key_drivers.append("recent baseline")

    # Operational interpretation (short, deterministic)
    if scenario_label == "High-demand scenario":
        operational_interpretation = "Consider proactive replenishment; expected demand is above recent baseline."
    elif scenario_label == "Low-demand scenario":
        operational_interpretation = "Demand below recent baseline; avoid overstock and review pricing or promotion."
    else:
        operational_interpretation = "Demand in line with recent baseline; maintain standard replenishment."

    return {
        "forecast_sales": forecast_val,
        "scenario_label": scenario_label,
        "key_drivers": key_drivers,
        "operational_interpretation": operational_interpretation,
        "had_outlier_clipping": had_clipping,
    }


def predict_forecast(request: ForecastPredictRequest) -> ForecastPredictResponse:
    """Compute next-day demand using deterministic logic. Keeps existing response contract."""
    sales = list(request.recent_sales_history or [])
    promo = request.promo
    if promo is not None:
        promo = 1 if float(promo) == 1.0 else 0
    else:
        promo = 0
    price = float(request.price) if request.price is not None else PRICE_REF

    sales = [float(x) for x in sales]
    if not sales:
        return ForecastPredictResponse(
            forecast_sales=0.0,
            model_version="v1",
            raw={
                "store_id": request.store_id,
                "item_id": request.item_id,
                "scenario_label": "Medium-demand scenario",
                "key_drivers": ["no history"],
                "operational_interpretation": "No sales history provided.",
            },
        )

    result = compute_single_next_day_forecast(sales, promo, price)
    return ForecastPredictResponse(
        forecast_sales=result["forecast_sales"],
        model_version="v1",
        raw={
            "store_id": request.store_id,
            "item_id": request.item_id,
            "scenario_label": result["scenario_label"],
            "key_drivers": result["key_drivers"],
            "operational_interpretation": result["operational_interpretation"],
        },
    )
