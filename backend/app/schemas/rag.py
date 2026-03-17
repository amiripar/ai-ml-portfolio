"""
Pydantic schemas for RAG: upload, documents list, status, query request/response.
"""
from __future__ import annotations

from typing import Literal, Optional

from pydantic import BaseModel, Field


class RAGUploadResponse(BaseModel):
    """Response after uploading a document for RAG."""
    document_id: str
    message: str = "Document uploaded. Processing in background."
    file_name: Optional[str] = None


class RAGDocumentListItem(BaseModel):
    """Single document in list."""
    document_id: str
    file_name: str
    upload_time: str
    processing_status: str
    chunk_count: int
    error_message: Optional[str] = None


class RAGStatusResponse(BaseModel):
    """Document processing status."""
    document_id: str
    processing_status: str
    chunk_count: int = 0
    error_message: Optional[str] = None


class RAGQueryRequest(BaseModel):
    """Input for RAG query."""
    question: str = Field(..., min_length=1)
    document_id: str = Field(..., min_length=1)
    top_k: int = Field(default=8, ge=1, le=25)


class RAGSourceRef(BaseModel):
    """Source reference for an answer."""
    chunk_id: str
    page_number: int


class RAGQueryResponse(BaseModel):
    """RAG query result with answer, confidence, and sources."""
    answer: str = ""
    confidence: Literal["high", "medium", "low"] = "low"
    sources: list[RAGSourceRef] = Field(default_factory=list)
    source_previews: Optional[list[dict]] = None  # optional: { chunk_id, page_number, text } for UI
