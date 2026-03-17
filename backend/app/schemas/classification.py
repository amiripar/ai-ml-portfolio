"""
Pydantic schemas for text classification API.
"""
from __future__ import annotations

from typing import Optional

from pydantic import BaseModel, Field


# Max input length to avoid abuse
CLASSIFICATION_TEXT_MAX_LENGTH = 8000


class ClassificationRequest(BaseModel):
    """Input for text classification. Requires text."""

    text: str = Field(
        ...,
        min_length=1,
        max_length=CLASSIFICATION_TEXT_MAX_LENGTH,
        description="Text to classify",
    )
    labels: Optional[list[str]] = Field(default=None, description="Optional candidate labels")


class ClassificationResponse(BaseModel):
    """Classification result."""

    label: str = Field(default="", description="Predicted label")
    explanation: Optional[str] = Field(default=None, description="Short explanation")
    confidence: Optional[float] = Field(default=None, description="Confidence score if available")
