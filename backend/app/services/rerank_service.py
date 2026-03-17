"""
Optional reranking of retrieved chunks to improve relevance before context selection.
"""
from __future__ import annotations

from typing import List

# Minimum semantic score to keep a chunk after rerank (avoids passing clearly irrelevant passages)
MIN_RELEVANCE_SCORE_AFTER_RERANK = 0.14


def _normalize_token(w: str) -> str:
    """Strip common punctuation so 'کتاب' and 'کتاب.' match."""
    return w.strip(".,;:!?\"'()[]؟،؛")


def rerank(question: str, chunks: List[dict], top_k: int = 8) -> List[dict]:
    """
    Rerank chunks by relevance: semantic score + stronger keyword overlap (for textbook Q&A).
    Chunks that contain more question terms rank higher so the right passages are selected.
    """
    if not chunks or not question:
        return chunks[:top_k]
    q_lower = question.lower().strip()
    # Include short tokens for terms like "HR" or numbers; filter very short noise
    q_words = set(_normalize_token(w) for w in q_lower.split() if len(_normalize_token(w)) > 1)
    q_words = {w for w in q_words if w}

    def score(c: dict) -> float:
        s = float(c.get("score") or 0)
        text = (c.get("text") or "").lower()
        overlap = sum(1 for w in q_words if w in text)
        # Stronger boost so textbook passages that actually mention the question terms rank higher
        boost = 0.15 * min(overlap, 6)
        return s + boost

    sorted_chunks = sorted(chunks, key=score, reverse=True)
    out = []
    for c in sorted_chunks[:top_k]:
        if float(c.get("score") or 0) >= MIN_RELEVANCE_SCORE_AFTER_RERANK:
            out.append(c)
    return out if out else sorted_chunks[:top_k]
