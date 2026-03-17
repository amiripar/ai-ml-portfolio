"""
Semantic retrieval from vector store. Returns chunks with similarity scores and optional threshold filtering.
"""
from __future__ import annotations

import logging
from typing import List, Optional

from app.services.embedding_service import embed_query
from app.services.vector_store_service import search as vector_search

logger = logging.getLogger(__name__)

TOP_K_DEFAULT = 8
# L2 distance: lower = more similar. Convert to score in [0,1]: 1/(1+d)
# Slightly lower so marginally relevant chunks get a chance before rerank filters them
SIMILARITY_THRESHOLD = 0.15


def _distance_to_score(distance: float) -> float:
    return 1.0 / (1.0 + distance)


def retrieve(
    question: str,
    document_id: str,
    top_k: int = TOP_K_DEFAULT,
    similarity_threshold: Optional[float] = SIMILARITY_THRESHOLD,
) -> List[dict]:
    """
    Normalize question, embed, search vector store for document_id, return chunks with scores.
    Each item: { document_id, chunk_id, page_number, text, score }.
    """
    q = question.strip()
    if not q:
        return []
    query_embedding = embed_query(q)
    hits = vector_search(query_embedding, top_k=top_k, document_id=document_id)
    out = []
    for meta, dist in hits:
        score = _distance_to_score(dist)
        if similarity_threshold is not None and score < similarity_threshold:
            continue
        out.append({
            "document_id": meta.get("document_id", ""),
            "chunk_id": meta.get("chunk_id", ""),
            "page_number": meta.get("page_number", 0),
            "text": meta.get("text", ""),
            "score": score,
        })
    return out
