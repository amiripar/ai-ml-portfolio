"""
Persistent vector store using FAISS. Stores embeddings and metadata (document_id, chunk_id, page_number, text).
"""
from __future__ import annotations

import json
import logging
from pathlib import Path
from typing import Any, List

from app.core.paths import VECTOR_STORE_DIR, ensure_dirs

logger = logging.getLogger(__name__)

INDEX_FILE = "faiss.index"
METADATA_FILE = "metadata.json"
DIM_KEY = "dimension"


def _index_path() -> Path:
    ensure_dirs()
    return VECTOR_STORE_DIR / INDEX_FILE


def _metadata_path() -> Path:
    ensure_dirs()
    return VECTOR_STORE_DIR / METADATA_FILE


def _load_metadata() -> List[dict]:
    p = _metadata_path()
    if not p.exists():
        return []
    try:
        with open(p, "r", encoding="utf-8") as f:
            return json.load(f)
    except (json.JSONDecodeError, IOError):
        return []


def _save_metadata(meta: List[dict]) -> None:
    with open(_metadata_path(), "w", encoding="utf-8") as f:
        json.dump(meta, f, indent=2, ensure_ascii=False)


def get_dimension() -> int:
    """Infer embedding dimension from OpenAI (e.g. 1536 for text-embedding-3-small)."""
    from app.services.embedding_service import embed_query
    v = embed_query(".")
    return len(v)


def add_vectors(vectors: List[List[float]], metadata_list: List[dict]) -> None:
    """
    Append vectors and metadata to the store. Each metadata dict must have
    document_id, chunk_id, page_number, text.
    """
    import numpy as np

    ensure_dirs()
    index_path = _index_path()
    meta = _load_metadata()
    dim = len(vectors[0]) if vectors else get_dimension()

    if not vectors:
        return

    vectors_np = np.array(vectors, dtype="float32")
    if vectors_np.ndim == 1:
        vectors_np = vectors_np.reshape(1, -1)

    try:
        import faiss
    except ImportError:
        raise RuntimeError("faiss-cpu not installed") from None

    if index_path.exists():
        index = faiss.read_index(str(index_path))
        existing = index.ntotal
        index.add(vectors_np)
    else:
        index = faiss.IndexFlatL2(dim)
        index.add(vectors_np)
        existing = 0

    for i, m in enumerate(metadata_list):
        meta.append({
            "index": existing + i,
            "document_id": m.get("document_id", ""),
            "chunk_id": m.get("chunk_id", ""),
            "page_number": m.get("page_number", 0),
            "text": m.get("text", ""),
        })
    faiss.write_index(index, str(index_path))
    _save_metadata(meta)


def search(query_vector: List[float], top_k: int = 5, document_id: str | None = None) -> List[tuple[dict, float]]:
    """
    Search by vector. Returns list of (metadata, distance). Lower distance = more similar.
    If document_id is set, filter results to that document only (filter applied after search).
    """
    import numpy as np

    index_path = _index_path()
    if not index_path.exists():
        return []

    try:
        import faiss
    except ImportError:
        return []

    index = faiss.read_index(str(index_path))
    meta = _load_metadata()
    if not meta:
        return []

    # faiss metadata order may not match index order if we ever merge indexes; assume index i = meta[i]
    # For IndexFlatL2, order of add is the order of vectors
    q = np.array([query_vector], dtype="float32")
    k = min(top_k * 3 if document_id else top_k, index.ntotal)  # fetch more if filtering
    k = max(1, k)
    distances, indices = index.search(q, k)

    out = []
    seen = set()
    for dist, idx in zip(distances[0], indices[0]):
        if idx < 0 or idx >= len(meta):
            continue
        m = meta[idx].copy()
        m.pop("index", None)
        if document_id and m.get("document_id") != document_id:
            continue
        key = (m.get("chunk_id"), m.get("page_number"))
        if key in seen:
            continue
        seen.add(key)
        out.append((m, float(dist)))
        if len(out) >= top_k:
            break
    return out


def delete_document(document_id: str) -> None:
    """
    Remove all vectors and metadata for a document by rebuilding index and metadata without that document.
    """
    import numpy as np

    index_path = _index_path()
    if not index_path.exists():
        return

    try:
        import faiss
    except ImportError:
        return

    meta = _load_metadata()
    kept_meta = [m for m in meta if m.get("document_id") != document_id]
    if len(kept_meta) == len(meta):
        return

    # Rebuild index from remaining vectors: we don't have stored vectors, so we need to keep
    # only indices that we still have. FAISS doesn't support delete by id; we rebuild.
    # We don't have the vectors stored - so we cannot rebuild FAISS from metadata only.
    # Option: store vectors in metadata (heavy) or keep a separate "document_id -> list of index ids" and
    # at query time filter. We already filter by document_id at search time. So "delete" can just
    # clear metadata entries for that document and rebuild a new index by re-embedding all remaining chunks.
    # That would require storing text in metadata (we do) and re-embedding. So delete_document:
    # 1) Filter meta to kept_meta (remove document_id)
    # 2) For each kept_meta we have "text" - we need to re-embed and rebuild index. Expensive but correct.
    if not kept_meta:
        index_path.unlink(missing_ok=True)
        _metadata_path().unlink(missing_ok=True)
        return

    texts = [m["text"] for m in kept_meta]
    from app.services.embedding_service import embed_texts
    vectors = embed_texts(texts)
    new_meta = []
    for i, m in enumerate(kept_meta):
        new_meta.append({
            "index": i,
            "document_id": m.get("document_id", ""),
            "chunk_id": m.get("chunk_id", ""),
            "page_number": m.get("page_number", 0),
            "text": m.get("text", ""),
        })
    index = faiss.IndexFlatL2(len(vectors[0]))
    index.add(np.array(vectors, dtype="float32"))
    faiss.write_index(index, str(index_path))
    _save_metadata(new_meta)


def clear_all() -> None:
    """Remove the entire vector index and metadata so new documents can be ingested from scratch."""
    index_path = _index_path()
    meta_path = _metadata_path()
    if index_path.exists():
        index_path.unlink(missing_ok=True)
    if meta_path.exists():
        meta_path.unlink(missing_ok=True)
    logger.info("RAG vector store cleared")
