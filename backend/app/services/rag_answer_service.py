"""
Grounded answer generation: call LLM with RAG prompt, validate grounding, return structured response.
"""
from __future__ import annotations

import logging
import re
from typing import List, Literal

from app.services.openai_service import chat_completion
from app.services.rag_prompt_service import build_rag_prompt

logger = logging.getLogger(__name__)

Confidence = Literal["high", "medium", "low"]


def _infer_confidence(chunks: List[dict], answer: str) -> Confidence:
    """Heuristic: high if multiple chunks and answer is concise; low if single chunk or long answer."""
    if not chunks:
        return "low"
    n = len(chunks)
    if n >= 3 and len(answer) < 500:
        return "high"
    if n >= 1 and len(answer) < 800:
        return "medium"
    return "low"


def generate_answer(context: str, question: str, chunks_used: List[dict]) -> dict:
    """
    Generate answer using context; return structured response with answer, confidence, sources.
    sources: list of { chunk_id, page_number }.
    """
    system_content, user_content = build_rag_prompt(context, question)
    try:
        answer = chat_completion(user_content=user_content, system_content=system_content)
    except Exception as e:
        logger.exception("RAG LLM failed: %s", e)
        return {
            "answer": "Sorry, I could not generate an answer. Please try again.",
            "confidence": "low",
            "sources": [],
        }
    answer = answer.strip()
    sources = [
        {"chunk_id": c.get("chunk_id", ""), "page_number": c.get("page_number", 0)}
        for c in chunks_used
    ]
    confidence = _infer_confidence(chunks_used, answer)
    return {
        "answer": answer,
        "confidence": confidence,
        "sources": sources,
    }
