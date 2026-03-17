"""
File validation and text extraction helpers. Placeholder implementations;
real PDF/text parsing can be added later for RAG uploads.
"""
from __future__ import annotations

from typing import Tuple


def validate_file_size(content: bytes, max_size: int) -> Tuple[bool, str]:
    """Check file size within limit. Returns (ok, error_message)."""
    if len(content) > max_size:
        return False, f"File exceeds max size {max_size} bytes"
    return True, ""


def extract_text_from_bytes(content: bytes, filename: str) -> str:
    """Extract plain text from file (PDF, txt, etc.). Placeholder: returns empty string."""
    return ""


def allowed_extension(filename: str) -> bool:
    """Check if file extension is allowed for upload. Placeholder: allow common types."""
    ext = (filename or "").rsplit(".", 1)[-1].lower()
    return ext in ("pdf", "txt", "md", "text")
