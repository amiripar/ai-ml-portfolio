"""
Pydantic schemas for NLP API request/response models.
"""
from __future__ import annotations

from typing import Optional

from pydantic import BaseModel, Field


class SummarizeRequest(BaseModel):
    """Input for summarization."""
    text: str = Field(..., min_length=1)
    max_length: Optional[int] = Field(default=150, ge=1, le=2000)


class SummarizeResponse(BaseModel):
    """Summarization result."""
    summary: str = ""
    raw: Optional[dict] = None


class ClassifyRequest(BaseModel):
    """Input for text classification."""
    text: str = Field(..., min_length=1)
    labels: Optional[list[str]] = None


class ClassifyResponse(BaseModel):
    """Classification result."""
    label: str = ""
    confidence: Optional[float] = None
    raw: Optional[dict] = None


class NERRequest(BaseModel):
    """Input for named entity recognition."""
    text: str = Field(..., min_length=1)


class NERResponse(BaseModel):
    """NER result."""
    entities: list[dict] = Field(default_factory=list)
    raw: Optional[dict] = None


class TranslateRequest(BaseModel):
    """Input for translation."""
    text: str = Field(..., min_length=1)
    target_lang: str = "en"
    source_lang: Optional[str] = None


class TranslateResponse(BaseModel):
    """Translation result."""
    translated_text: str = ""
    raw: Optional[dict] = None


class QARequest(BaseModel):
    """Input for question answering."""
    question: str = Field(..., min_length=1)
    context: str = Field(..., min_length=1)


class QAResponse(BaseModel):
    """QA result."""
    answer: str = ""
    raw: Optional[dict] = None
