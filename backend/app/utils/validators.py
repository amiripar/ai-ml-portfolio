"""
Validation helpers for API inputs and files. Ready for later
input validation, file type/size checks, and error responses.
"""
from __future__ import annotations

from typing import Tuple


def validate_text_length(text: str, min_len: int = 1, max_len: int = 100_000) -> Tuple[bool, str]:
    """Check text length. Returns (ok, error_message)."""
    if not text or len(text.strip()) < min_len:
        return False, "Text is required and must be non-empty"
    if len(text) > max_len:
        return False, f"Text exceeds maximum length {max_len}"
    return True, ""
