/**
 * RAG API: upload, list documents, status, query.
 * All requests go to backend; OpenAI keys stay server-side.
 */

const getBase = () =>
  (typeof window !== "undefined"
    ? process.env.NEXT_PUBLIC_BACKEND_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000"
    : process.env.NEXT_PUBLIC_BACKEND_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000").replace(/\/$/, "");

export interface RAGUploadResponse {
  document_id: string;
  message: string;
  file_name?: string;
}

export interface RAGDocumentItem {
  document_id: string;
  file_name: string;
  upload_time: string;
  processing_status: string;
  chunk_count: number;
  error_message?: string | null;
}

export interface RAGStatusResponse {
  document_id: string;
  processing_status: string;
  chunk_count: number;
  error_message?: string | null;
}

export interface RAGSourceRef {
  chunk_id: string;
  page_number: number;
}

export interface RAGSourcePreview {
  chunk_id: string;
  page_number: number;
  text: string;
}

export interface RAGQueryResponse {
  answer: string;
  confidence: "high" | "medium" | "low";
  sources: RAGSourceRef[];
  source_previews?: RAGSourcePreview[] | null;
}

export async function uploadDocument(file: File): Promise<RAGUploadResponse> {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch(`${getBase()}/api/rag/upload`, {
    method: "POST",
    body: form,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = (data?.detail ?? data?.error ?? res.statusText) || "Upload failed";
    throw new Error(typeof msg === "string" ? msg : JSON.stringify(msg));
  }
  return data as RAGUploadResponse;
}

export async function listDocuments(): Promise<RAGDocumentItem[]> {
  const res = await fetch(`${getBase()}/api/rag/documents`);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = (data?.detail ?? data?.error ?? res.statusText) || "List failed";
    throw new Error(typeof msg === "string" ? msg : JSON.stringify(msg));
  }
  return Array.isArray(data) ? data : [];
}

export async function clearAllDocuments(): Promise<void> {
  const res = await fetch(`${getBase()}/api/rag/documents`, { method: "DELETE" });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = (data?.detail ?? data?.error ?? res.statusText) || "Clear failed";
    throw new Error(typeof msg === "string" ? msg : JSON.stringify(msg));
  }
}

export async function getStatus(documentId: string): Promise<RAGStatusResponse> {
  const res = await fetch(`${getBase()}/api/rag/status/${encodeURIComponent(documentId)}`);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = (data?.detail ?? data?.error ?? res.statusText) || "Status failed";
    throw new Error(typeof msg === "string" ? msg : JSON.stringify(msg));
  }
  return data as RAGStatusResponse;
}

export async function queryRAG(question: string, documentId: string, topK = 8): Promise<RAGQueryResponse> {
  const res = await fetch(`${getBase()}/api/rag/query`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question: question.trim(), document_id: documentId, top_k: topK }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = (data?.detail ?? data?.error ?? res.statusText) || "Query failed";
    throw new Error(typeof msg === "string" ? msg : JSON.stringify(msg));
  }
  return data as RAGQueryResponse;
}
