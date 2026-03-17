"""
NLP task dispatcher. Routes to summarization, classification, NER,
translation, and QA; placeholder implementations only until real models/APIs are wired.
"""
from __future__ import annotations

from app.schemas.nlp import (
    ClassifyRequest,
    ClassifyResponse,
    NERRequest,
    NERResponse,
    QARequest,
    QAResponse,
    SummarizeRequest,
    SummarizeResponse,
    TranslateRequest,
    TranslateResponse,
)


def summarize(request: SummarizeRequest) -> SummarizeResponse:
    """Summarize text. Placeholder."""
    return SummarizeResponse(summary=request.text[: request.max_length or 150] + "...", raw=None)


def classify(request: ClassifyRequest) -> ClassifyResponse:
    """Classify text. Placeholder."""
    return ClassifyResponse(label="neutral", confidence=0.5, raw=None)


def ner(request: NERRequest) -> NERResponse:
    """Named entity recognition. Placeholder."""
    return NERResponse(entities=[], raw=None)


def translate(request: TranslateRequest) -> TranslateResponse:
    """Translate text. Placeholder."""
    return TranslateResponse(translated_text=request.text, raw=None)


def qa(request: QARequest) -> QAResponse:
    """Question answering over context. Placeholder."""
    return QAResponse(answer="(Placeholder answer)", raw=None)
