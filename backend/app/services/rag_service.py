"""
RAG orchestration: upload (async ingestion), query (retrieve → rerank → context → LLM → structured response).
"""
from __future__ import annotations

import logging
import uuid
from pathlib import Path

from app.core.paths import UPLOADS_DIR, ensure_dirs
from app.schemas.rag import (
    RAGQueryRequest,
    RAGQueryResponse,
    RAGSourceRef,
    RAGUploadResponse,
)
from app.services.chunking_service import chunk_text
from app.services.context_builder_service import (
    build_context_block,
    order_chunks,
    trim_to_token_budget,
)
from app.services.document_registry_service import (
    STATUS_COMPLETED,
    STATUS_FAILED,
    STATUS_PENDING,
    STATUS_PROCESSING,
    clear_all_documents as registry_clear_all,
    create_document,
    get_document,
    update_status,
)
from app.services.embedding_service import embed_texts
from app.services.pdf_parser_service import extract_pages
from app.services.rag_answer_service import generate_answer
from app.services.retrieval_service import retrieve
from app.services.rerank_service import rerank
from app.services.text_cleaning_service import clean_text
from app.services.vector_store_service import add_vectors, clear_all as vector_store_clear_all

logger = logging.getLogger(__name__)


def _upload_path(document_id: str) -> Path:
    ensure_dirs()
    return UPLOADS_DIR / f"{document_id}.pdf"


def clear_all_rag_data() -> None:
    """Remove all uploaded PDFs, registry entries, and vector index so only new uploads remain."""
    ensure_dirs()
    for f in UPLOADS_DIR.glob("*.pdf"):
        try:
            f.unlink()
        except OSError as e:
            logger.warning("Could not delete upload %s: %s", f, e)
    registry_clear_all()
    vector_store_clear_all()
    logger.info("RAG data cleared (uploads, registry, vector store)")


def upload_document(content: bytes, filename: str) -> RAGUploadResponse:
    """Save PDF to storage, create registry entry, return document_id. Caller must run ingest in background."""
    ensure_dirs()
    document_id = str(uuid.uuid4())
    create_document(document_id=document_id, file_name=filename or "document.pdf")
    path = _upload_path(document_id)
    path.write_bytes(content)
    logger.info("RAG document uploaded: document_id=%s file_name=%s", document_id, filename)
    return RAGUploadResponse(
        document_id=document_id,
        message="Document uploaded. Processing in background.",
        file_name=filename or "document.pdf",
    )


def run_ingest(document_id: str) -> None:
    """
    Run full ingestion: load PDF, extract pages, clean, chunk, embed, store vectors.
    Update registry status (processing -> completed/failed).
    """
    update_status(document_id, STATUS_PROCESSING)
    path = _upload_path(document_id)
    if not path.exists():
        update_status(document_id, STATUS_FAILED, error_message="File not found")
        return
    try:
        content = path.read_bytes()
        pages = extract_pages(content, document_id)
        if not pages:
            update_status(document_id, STATUS_FAILED, error_message="No text extracted from PDF")
            return
        all_chunks = []
        for p in pages:
            cleaned = clean_text(p.get("text", ""))
            if not cleaned:
                continue
            chunks = chunk_text(
                cleaned,
                document_id=document_id,
                page_number=p.get("page_number", 0),
            )
            all_chunks.extend(chunks)
        if not all_chunks:
            update_status(document_id, STATUS_FAILED, error_message="No chunks produced")
            return
        texts = [c["text"] for c in all_chunks]
        embeddings = embed_texts(texts)
        metadata_list = [
            {
                "document_id": c["document_id"],
                "chunk_id": c["chunk_id"],
                "page_number": c["page_number"],
                "text": c["text"],
            }
            for c in all_chunks
        ]
        add_vectors(embeddings, metadata_list)
        update_status(document_id, STATUS_COMPLETED, chunk_count=len(all_chunks))
        logger.info("RAG ingestion completed: document_id=%s chunks=%s", document_id, len(all_chunks))
    except Exception as e:
        logger.exception("RAG ingestion failed: document_id=%s", document_id)
        update_status(document_id, STATUS_FAILED, error_message=str(e))


def query_rag(request: RAGQueryRequest) -> RAGQueryResponse:
    """Retrieve, optionally rerank, build context, generate grounded answer with sources."""
    doc = get_document(request.document_id)
    if not doc:
        return RAGQueryResponse(
            answer="Document not found. Please upload the document first.",
            confidence="low",
            sources=[],
        )
    if doc.get("processing_status") != STATUS_COMPLETED:
        return RAGQueryResponse(
            answer="Document is still processing. Please wait and try again.",
            confidence="low",
            sources=[],
        )
    # For textbook-style Q&A, retrieve more candidates so the best passages are found
    retrieve_k = min(24, max(14, request.top_k * 3))
    chunks = retrieve(
        question=request.question,
        document_id=request.document_id,
        top_k=retrieve_k,
    )
    if not chunks:
        return RAGQueryResponse(
            answer="No relevant passages found in the document for this question.",
            confidence="low",
            sources=[],
        )
    chunks = rerank(request.question, chunks, top_k=request.top_k)
    chunks = order_chunks(chunks)
    chunks = trim_to_token_budget(chunks)
    context = build_context_block(chunks)
    result = generate_answer(context, request.question, chunks)
    sources = [RAGSourceRef(chunk_id=s["chunk_id"], page_number=s["page_number"]) for s in result["sources"]]
    source_previews = [
        {"chunk_id": c.get("chunk_id"), "page_number": c.get("page_number"), "text": (c.get("text") or "")[:300]}
        for c in chunks
    ]
    return RAGQueryResponse(
        answer=result["answer"],
        confidence=result["confidence"],
        sources=sources,
        source_previews=source_previews,
    )
