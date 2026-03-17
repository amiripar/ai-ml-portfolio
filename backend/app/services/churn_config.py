from __future__ import annotations

"""
Configuration for the Telco Customer Churn model.

Defines the feature columns used during training and expected at inference time.
"""

TARGET_COLUMN = "Churn Label"

# Base feature columns selected from the Telco Customer Churn dataset.
FEATURE_COLUMNS: list[str] = [
    "Gender",
    "Senior Citizen",
    "Married",
    "Dependents",
    "Tenure in Months",
    "Phone Service",
    "Multiple Lines",
    "Internet Service",
    "Online Security",
    "Online Backup",
    "Device Protection Plan",
    "Premium Tech Support",
    "Streaming TV",
    "Streaming Movies",
    "Unlimited Data",
    "Contract",
    "Paperless Billing",
    "Payment Method",
    "Monthly Charge",
    "Total Charges",
]

# Engineered features that are created from the base columns.
ENGINEERED_FEATURES: list[str] = [
    "tenure_group",
    "service_count",
    "support_bundle",
    "is_month_to_month",
]

ALL_FEATURE_COLUMNS: list[str] = FEATURE_COLUMNS + ENGINEERED_FEATURES


def map_risk_level(probability: float) -> str:
    """Map churn probability to risk level."""
    if probability < 0.3:
        return "low"
    if probability < 0.7:
        return "medium"
    return "high"

