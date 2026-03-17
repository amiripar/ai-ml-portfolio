"""
Generic helper functions for the backend. Placeholder for shared utilities.
"""
from __future__ import annotations

import hashlib
from typing import Optional


def safe_str(value: Optional[str], default: str = "") -> str:
    """Return value or default if None/empty."""
    return (value or "").strip() or default


def short_hash(data: bytes) -> str:
    """Return a short hash for content (e.g. for file_id)."""
    return hashlib.sha256(data).hexdigest()[:16]
