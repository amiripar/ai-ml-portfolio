"""
Document registry: metadata for each uploaded document.
Stored in data/document_registry.json.
"""
from __future__ import annotations

import json
import logging
from datetime import datetime
from pathlib import Path
from typing import Optional

from app.core.paths import DATA_DIR, REGISTRY_PATH

logger = logging.getLogger(__name__)

STATUS_PENDING = "pending"
STATUS_PROCESSING = "processing"
STATUS_COMPLETED = "completed"
STATUS_FAILED = "failed"


def _ensure_data_dir() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)


def _load_registry() -> list[dict]:
    _ensure_data_dir()
    if not REGISTRY_PATH.exists():
        return []
    try:
        with open(REGISTRY_PATH, "r", encoding="utf-8") as f:
            return json.load(f)
    except (json.JSONDecodeError, IOError):
        return []


def _save_registry(docs: list[dict]) -> None:
    _ensure_data_dir()
    with open(REGISTRY_PATH, "w", encoding="utf-8") as f:
        json.dump(docs, f, indent=2, ensure_ascii=False)


def create_document(document_id: str, file_name: str) -> dict:
    doc = {
        "document_id": document_id,
        "file_name": file_name,
        "upload_time": datetime.utcnow().isoformat() + "Z",
        "processing_status": STATUS_PENDING,
        "chunk_count": 0,
        "error_message": None,
    }
    docs = _load_registry()
    docs.append(doc)
    _save_registry(docs)
    return doc


def get_document(document_id: str) -> Optional[dict]:
    docs = _load_registry()
    for d in docs:
        if d.get("document_id") == document_id:
            return d
    return None


def list_documents() -> list[dict]:
    return _load_registry()


def update_status(
    document_id: str,
    status: str,
    chunk_count: Optional[int] = None,
    error_message: Optional[str] = None,
) -> None:
    docs = _load_registry()
    for d in docs:
        if d.get("document_id") == document_id:
            d["processing_status"] = status
            if chunk_count is not None:
                d["chunk_count"] = chunk_count
            if error_message is not None:
                d["error_message"] = error_message
            break
    _save_registry(docs)


def clear_all_documents() -> None:
    """Remove all documents from the registry (saves empty list)."""
    _save_registry([])
    logger.info("RAG document registry cleared")
