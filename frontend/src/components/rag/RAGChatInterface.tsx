"use client";

import { useCallback, useState } from "react";
import type { RAGQueryResponse } from "@/services/rag-api";
import { DocumentUpload } from "./DocumentUpload";
import { DocumentList } from "./DocumentList";
import { ProcessingStatus } from "./ProcessingStatus";
import { QuestionInput } from "./QuestionInput";
import { AnswerPanel } from "./AnswerPanel";
import { SourcesPanel } from "./SourcesPanel";

export function RAGChatInterface() {
  const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>(null);
  const [documentReady, setDocumentReady] = useState(false);
  const [refreshList, setRefreshList] = useState(0);
  const [queryResponse, setQueryResponse] = useState<RAGQueryResponse | null>(null);
  const [queryLoading, setQueryLoading] = useState(false);
  const [queryError, setQueryError] = useState<string | null>(null);

  const handleUpload = useCallback((documentId: string, _fileName?: string) => {
    setSelectedDocumentId(documentId);
    setDocumentReady(false);
    setQueryResponse(null);
    setQueryError(null);
    setRefreshList((n) => n + 1);
  }, []);

  const handleSelectDocument = useCallback((documentId: string) => {
    setSelectedDocumentId(documentId);
    setDocumentReady(false);
    setQueryResponse(null);
    setQueryError(null);
  }, []);

  const handleClearAll = useCallback(() => {
    setSelectedDocumentId(null);
    setDocumentReady(false);
    setQueryResponse(null);
    setQueryError(null);
    setRefreshList((n) => n + 1);
  }, []);

  const handleStatusReady = useCallback(() => {
    setDocumentReady(true);
    setRefreshList((n) => n + 1);
  }, []);

  const handleQuery = useCallback(async (question: string) => {
    if (!selectedDocumentId) return;
    setQueryLoading(true);
    setQueryError(null);
    try {
      const { queryRAG } = await import("@/services/rag-api");
      const res = await queryRAG(question, selectedDocumentId);
      setQueryResponse(res);
    } catch (e) {
      setQueryError(e instanceof Error ? e.message : "Failed to get answer");
      setQueryResponse(null);
    } finally {
      setQueryLoading(false);
    }
  }, [selectedDocumentId]);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <section className="space-y-4">
          <DocumentUpload onUpload={handleUpload} />
          <DocumentList
            selectedId={selectedDocumentId}
            onSelect={handleSelectDocument}
            onClearAll={handleClearAll}
            refreshTrigger={refreshList}
          />
          {selectedDocumentId && (
            <ProcessingStatus
              documentId={selectedDocumentId}
              onReady={handleStatusReady}
            />
          )}
          <QuestionInput
            documentId={selectedDocumentId}
            documentReady={documentReady}
            onSubmit={handleQuery}
            loading={queryLoading}
          />
        </section>

        <section className="space-y-4">
          {queryError && (
            <div className="rounded-xl border border-red-900/50 bg-red-950/30 p-3 text-sm text-red-300">
              {queryError}
            </div>
          )}
          <AnswerPanel response={queryResponse} loading={queryLoading} />
          <SourcesPanel sourcePreviews={queryResponse?.source_previews ?? null} />
        </section>
      </div>
    </div>
  );
}
