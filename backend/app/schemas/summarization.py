"""
Pydantic schemas for summarization API.
"""
from __future__ import annotations

from typing import Optional

from pydantic import BaseModel, Field

SUMMARY_TEXT_MAX_LENGTH = 50000

SUMMARY_MODES = ("short", "medium", "bullet")


class SummarizationRequest(BaseModel):
    """Input for summarization. Requires text."""

    text: str = Field(
        ...,
        min_length=1,
        max_length=SUMMARY_TEXT_MAX_LENGTH,
        description="Text to summarize",
    )
    max_length: Optional[int] = Field(default=150, ge=1, le=2000, description="Max summary length")
    summary_mode: Optional[str] = Field(
        default="medium",
        description="short, medium, or bullet",
    )


class SummarizationResponse(BaseModel):
    """Summarization result."""

    summary: str = Field(default="", description="Generated summary")
