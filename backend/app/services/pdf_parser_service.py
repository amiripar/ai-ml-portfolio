"""
PDF text extraction page-by-page with document_id and page_number metadata.
"""
from __future__ import annotations

import logging
from typing import Optional

logger = logging.getLogger(__name__)


def extract_pages(content: bytes, document_id: str) -> list[dict]:
    """
    Extract text from PDF bytes. Returns list of {"document_id", "page_number", "text"}.
    """
    try:
        from pypdf import PdfReader
        from io import BytesIO
    except ImportError:
        raise RuntimeError("pypdf not installed") from None

    reader = PdfReader(BytesIO(content))
    pages = []
    for i, page in enumerate(reader.pages):
        try:
            text = page.extract_text() or ""
        except Exception as e:
            logger.warning("Page %s extract error: %s", i + 1, e)
            text = ""
        pages.append({
            "document_id": document_id,
            "page_number": i + 1,
            "text": text,
        })
    return pages
