"""
Paths for RAG data: uploads and vector store.
"""
from __future__ import annotations

from pathlib import Path

# backend/data
DATA_DIR = Path(__file__).resolve().parent.parent.parent / "data"
UPLOADS_DIR = DATA_DIR / "uploads"
VECTOR_STORE_DIR = DATA_DIR / "vector_store"
REGISTRY_PATH = DATA_DIR / "document_registry.json"


def ensure_dirs() -> None:
    UPLOADS_DIR.mkdir(parents=True, exist_ok=True)
    VECTOR_STORE_DIR.mkdir(parents=True, exist_ok=True)
