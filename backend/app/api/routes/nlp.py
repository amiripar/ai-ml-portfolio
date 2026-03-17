"""
NLP routes: classify, ner, summarize, translate, qa.
Thin handlers; logic in task services. Structured error responses.
"""
from __future__ import annotations

from fastapi import APIRouter

from app.schemas.classification import ClassificationRequest, ClassificationResponse
from app.schemas.ner import NERRequest, NERResponse
from app.schemas.qa import QARequest, QAResponse
from app.schemas.summarization import SummarizationRequest, SummarizationResponse
from app.schemas.translation import TranslationRequest, TranslationResponse
from app.services.classification_service import classify as run_classify
from app.services.ner_service import ner as run_ner
from app.services.qa_service import qa as run_qa
from app.services.summarization_service import summarize as run_summarize
from app.services.translation_service import translate as run_translate

router = APIRouter(prefix="/api/nlp", tags=["nlp"])


@router.post("/classify", response_model=ClassificationResponse)
async def nlp_classify(body: ClassificationRequest) -> ClassificationResponse:
    """Text classification. Requires text."""
    return run_classify(body)


@router.post("/ner", response_model=NERResponse)
async def nlp_ner(body: NERRequest) -> NERResponse:
    """Named entity recognition. Requires text."""
    return run_ner(body)


@router.post("/summarize", response_model=SummarizationResponse)
async def nlp_summarize(body: SummarizationRequest) -> SummarizationResponse:
    """Summarization. Requires text."""
    return run_summarize(body)


@router.post("/translate", response_model=TranslationResponse)
async def nlp_translate(body: TranslationRequest) -> TranslationResponse:
    """Translation. Requires text and target_language."""
    return run_translate(body)


@router.post("/qa", response_model=QAResponse)
async def nlp_qa(body: QARequest) -> QAResponse:
    """Question answering. Requires context and question."""
    return run_qa(body)
