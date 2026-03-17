"""
Embedding generation via OpenAI. Used by RAG ingestion and query.
"""
from __future__ import annotations

from typing import List

from app.services.openai_service import get_embeddings as _get_embeddings


def embed_texts(texts: List[str]) -> List[List[float]]:
    """Return embeddings for a list of texts using OpenAI."""
    if not texts:
        return []
    return _get_embeddings(texts)


def embed_query(query: str) -> List[float]:
    """Return embedding for a single query."""
    out = _get_embeddings([query])
    return out[0] if out else []
