"""
Context construction: order selected chunks (e.g. by page), enforce token budget, build context block.
"""
from __future__ import annotations

import re
from typing import List

CHARS_PER_TOKEN_APPROX = 4

# Approximate max context tokens for model (e.g. 128k -> use a safe slice)
MAX_CONTEXT_TOKENS = 8000


def order_chunks(chunks: List[dict]) -> List[dict]:
    """Order chunks by page_number then by position; prefer page order."""
    return sorted(chunks, key=lambda c: (c.get("page_number", 0), c.get("chunk_id", "")))


def trim_to_token_budget(chunks: List[dict], max_tokens: int = MAX_CONTEXT_TOKENS) -> List[dict]:
    """Keep chunks until we exceed max_tokens (approximate by chars)."""
    budget_chars = max_tokens * CHARS_PER_TOKEN_APPROX
    out = []
    total = 0
    for c in chunks:
        text = c.get("text", "")
        if total + len(text) > budget_chars and out:
            break
        out.append(c)
        total += len(text)
    return out


def build_context_block(chunks: List[dict]) -> str:
    """Combine selected chunks into a single context string with clear boundaries."""
    ordered = order_chunks(chunks)
    parts = []
    for c in ordered:
        page = c.get("page_number", 0)
        text = (c.get("text") or "").strip()
        if text:
            parts.append(f"[Page {page}]\n{text}")
    return "\n\n---\n\n".join(parts)
