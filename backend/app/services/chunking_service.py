"""
Split cleaned text into chunks (chunk_size=500 tokens, overlap=100).
Each chunk: document_id, chunk_id, page_number, text.
"""
from __future__ import annotations

import hashlib
import re

# Slightly smaller chunks for textbooks: more precise retrieval, less mixing of topics in one chunk
CHUNK_SIZE_TOKENS = 450
# Larger overlap for books so key sentences are less likely to be split across chunks
CHUNK_OVERLAP_TOKENS = 120
CHARS_PER_TOKEN_APPROX = 4


def chunk_text(
    text: str,
    document_id: str,
    page_number: int,
    chunk_size: int = CHUNK_SIZE_TOKENS,
    overlap: int = CHUNK_OVERLAP_TOKENS,
) -> list[dict]:
    if not text.strip():
        return []
    target_chars = chunk_size * CHARS_PER_TOKEN_APPROX
    overlap_chars = overlap * CHARS_PER_TOKEN_APPROX
    step = max(100, target_chars - overlap_chars)
    chunks_out = []
    start = 0
    while start < len(text):
        end = min(start + target_chars, len(text))
        if end < len(text):
            # Prefer break at sentence or paragraph
            for sep in ("\n\n", ". ", "! ", "? ", "\n", " "):
                idx = text.rfind(sep, start, end + 1)
                if idx > start:
                    end = idx + len(sep)
                    break
        block = text[start:end].strip()
        if block:
            chunk_id = hashlib.sha256(block.encode()).hexdigest()[:16]
            chunks_out.append({
                "document_id": document_id,
                "chunk_id": chunk_id,
                "page_number": page_number,
                "text": block,
            })
        start = end - overlap_chars if end < len(text) else len(text)
        if start >= len(text):
            break
    return chunks_out
