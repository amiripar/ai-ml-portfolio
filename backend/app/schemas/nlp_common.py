"""
Shared NLP schema types and error response structure.
"""
from __future__ import annotations

from pydantic import BaseModel, Field


class NLPErrorResponse(BaseModel):
    """Structured error response for NLP routes."""

    error: str = Field(..., description="Error type or message")
    detail: str | None = Field(default=None, description="Additional detail")
