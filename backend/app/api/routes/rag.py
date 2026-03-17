"""
RAG routes: upload document, list documents, status, query.
"""
from __future__ import annotations

from fastapi import APIRouter, BackgroundTasks, File, UploadFile
from fastapi.responses import JSONResponse

from app.core.config import get_settings
from app.schemas.rag import (
    RAGDocumentListItem,
    RAGQueryRequest,
    RAGQueryResponse,
    RAGStatusResponse,
    RAGUploadResponse,
)
from app.services.document_registry_service import get_document, list_documents
from app.services.file_service import validate_file_size
from app.services.rag_service import clear_all_rag_data, query_rag, run_ingest, upload_document

router = APIRouter(prefix="/api/rag", tags=["rag"])


@router.post("/upload", response_model=RAGUploadResponse)
async def rag_upload(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
) -> RAGUploadResponse | JSONResponse:
    content = await file.read()
    settings = get_settings()
    ok, err = validate_file_size(content, settings.MAX_FILE_SIZE)
    if not ok:
        return JSONResponse(status_code=400, content={"detail": err})
    filename = file.filename or "document.pdf"
    if not filename.lower().endswith(".pdf"):
        return JSONResponse(status_code=400, content={"detail": "Only PDF files are allowed"})
    result = upload_document(content, filename)
    background_tasks.add_task(run_ingest, result.document_id)
    return result


@router.get("/documents", response_model=list[RAGDocumentListItem])
async def rag_list_documents() -> list[RAGDocumentListItem]:
    docs = list_documents()
    return [RAGDocumentListItem(**d) for d in docs]


@router.delete("/documents")
async def rag_clear_all_documents() -> dict:
    """Remove all uploaded documents, registry entries, and vector index. Use to start fresh."""
    clear_all_rag_data()
    return {"message": "All documents and RAG data cleared."}


@router.get("/status/{document_id}", response_model=RAGStatusResponse)
async def rag_status(document_id: str) -> RAGStatusResponse | JSONResponse:
    doc = get_document(document_id)
    if not doc:
        return JSONResponse(status_code=404, content={"detail": "Document not found"})
    return RAGStatusResponse(
        document_id=doc["document_id"],
        processing_status=doc["processing_status"],
        chunk_count=doc.get("chunk_count", 0),
        error_message=doc.get("error_message"),
    )


@router.post("/query", response_model=RAGQueryResponse)
async def rag_query(body: RAGQueryRequest) -> RAGQueryResponse | JSONResponse:
    try:
        return query_rag(body)
    except Exception as e:
        return JSONResponse(
            status_code=500,
            content={
                "detail": "Query failed",
                "error": str(e),
            },
        )
