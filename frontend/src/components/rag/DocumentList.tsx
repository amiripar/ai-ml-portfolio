"use client";

import { useEffect, useRef, useState } from "react";
import type { RAGDocumentItem } from "@/services/rag-api";

export interface DocumentListProps {
  selectedId: string | null;
  onSelect: (documentId: string) => void;
  onClearAll?: () => void;
  refreshTrigger?: number;
}

export function DocumentList({ selectedId, onSelect, onClearAll, refreshTrigger }: DocumentListProps) {
  const [list, setList] = useState<RAGDocumentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [clearing, setClearing] = useState(false);
  const hasLoadedOnce = useRef(false);

  useEffect(() => {
    let cancelled = false;
    const isBackgroundRefresh = hasLoadedOnce.current;
    if (!isBackgroundRefresh) setLoading(true);
    setError(null);
    import("@/services/rag-api")
      .then(({ listDocuments }) => listDocuments())
      .then((data) => {
        if (!cancelled) {
          setList(data);
          hasLoadedOnce.current = true;
        }
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load list");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [refreshTrigger]);

  if (loading && list.length === 0) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <h3 className="text-sm font-semibold text-slate-50 mb-2">Uploaded documents</h3>
        <p className="text-xs text-slate-500">Loading…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <h3 className="text-sm font-semibold text-slate-50 mb-2">Uploaded documents</h3>
        <p className="text-xs text-red-400">{error}</p>
      </div>
    );
  }

  if (list.length === 0) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <h3 className="text-sm font-semibold text-slate-50 mb-2">Uploaded documents</h3>
        <p className="text-xs text-slate-500">No documents uploaded yet.</p>
      </div>
    );
  }

  const handleClearAll = async () => {
    if (!onClearAll) return;
    setClearing(true);
    setError(null);
    try {
      const { clearAllDocuments } = await import("@/services/rag-api");
      await clearAllDocuments();
      onClearAll();
      setList([]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to clear documents");
    } finally {
      setClearing(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-50">Uploaded documents</h3>
        {onClearAll && list.length > 0 && (
          <button
            type="button"
            onClick={handleClearAll}
            disabled={clearing}
            className="rounded-lg bg-red-500/20 px-2 py-1 text-[11px] font-medium text-red-300 transition hover:bg-red-500/30 disabled:opacity-50"
          >
            {clearing ? "Clearing…" : "Clear all"}
          </button>
        )}
      </div>
      <ul className="space-y-1">
        {list.map((doc) => (
          <li key={doc.document_id}>
            <button
              type="button"
              onClick={() => onSelect(doc.document_id)}
              className={`
                w-full rounded-lg px-3 py-2 text-left text-xs transition
                ${selectedId === doc.document_id
                  ? "bg-indigo-500/30 text-slate-50 ring-1 ring-indigo-500/50"
                  : "text-slate-300 hover:bg-slate-800/60"}
              `}
            >
              <span className="font-medium truncate block">{doc.file_name}</span>
              <span className="text-[11px] text-slate-500">
                {doc.processing_status} · {doc.chunk_count} chunks
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
