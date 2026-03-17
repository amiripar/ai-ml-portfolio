"""
Clean extracted text: remove headers, footers, page numbers, duplicate whitespace, broken lines.
"""
from __future__ import annotations

import re


def clean_text(text: str) -> str:
    if not text:
        return ""
    # Normalize whitespace: collapse multiple spaces/newlines to single space, trim lines
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n\s*\n", "\n\n", text)
    lines = [line.strip() for line in text.splitlines() if line.strip()]
    # Remove common page number lines (just a number or "Page N")
    lines = [
        line for line in lines
        if not re.match(r"^(Page\s+)?\d+$", line, re.IGNORECASE)
        and not re.match(r"^\d+$", line)
    ]
    return "\n\n".join(lines).strip()
