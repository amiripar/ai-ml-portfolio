"""
Common Pydantic schemas for API responses and errors.
"""
from __future__ import annotations

from typing import Any, Optional

from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    """Health check response."""
    status: str = "ok"


class ErrorDetail(BaseModel):
    """Single error detail (e.g. validation)."""
    loc: list[str] = Field(default_factory=list, description="Location of the error")
    msg: str = ""
    type: Optional[str] = None


class ErrorResponse(BaseModel):
    """Structured error response for API failures."""
    detail: str = "An error occurred"
    errors: Optional[list[ErrorDetail]] = None
    status_code: Optional[int] = None


class MessageResponse(BaseModel):
    """Generic message response."""
    message: str
    data: Optional[Any] = None
