"""
Pydantic schemas for question answering API.
"""
from __future__ import annotations

from pydantic import BaseModel, Field

QA_CONTEXT_MAX_LENGTH = 30000
QA_QUESTION_MAX_LENGTH = 2000


class QARequest(BaseModel):
    """Input for QA. Requires context and question."""

    context: str = Field(
        ...,
        min_length=1,
        max_length=QA_CONTEXT_MAX_LENGTH,
        description="Context passage",
    )
    question: str = Field(
        ...,
        min_length=1,
        max_length=QA_QUESTION_MAX_LENGTH,
        description="Question to answer",
    )


class QAResponse(BaseModel):
    """QA result."""

    answer: str = Field(default="", description="Answer grounded in context")
