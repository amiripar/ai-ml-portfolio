"use client";

import { useEffect, useRef, useState } from "react";
import type { RAGStatusResponse } from "@/services/rag-api";

export interface ProcessingStatusProps {
  documentId: string | null;
  pollIntervalMs?: number;
  onReady?: () => void;
}

export function ProcessingStatus({
  documentId,
  pollIntervalMs = 3500,
  onReady,
}: ProcessingStatusProps) {
  const [status, setStatus] = useState<RAGStatusResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const onReadyFiredRef = useRef(false);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    if (!documentId) {
      setStatus(null);
      setError(null);
      onReadyFiredRef.current = false;
      return;
    }
    onReadyFiredRef.current = false;
    let cancelled = false;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const fetchStatus = () => {
      import("@/services/rag-api")
        .then(({ getStatus }) => getStatus(documentId))
        .then((s) => {
          if (cancelled) return;
          setStatus(s);
          setError(null);
          if (s.processing_status === "completed") {
            if (!onReadyFiredRef.current) {
              onReadyFiredRef.current = true;
              onReadyRef.current?.();
            }
            if (intervalId) {
              clearInterval(intervalId);
              intervalId = null;
            }
          } else if (s.processing_status === "failed" && intervalId) {
            clearInterval(intervalId);
            intervalId = null;
          }
        })
        .catch((e) => {
          if (!cancelled) setError(e instanceof Error ? e.message : "Failed to get status");
        });
    };

    fetchStatus();
    intervalId = setInterval(fetchStatus, pollIntervalMs);
    return () => {
      cancelled = true;
      if (intervalId) clearInterval(intervalId);
    };
  }, [documentId, pollIntervalMs]);

  if (!documentId) return null;
  if (error) {
    return (
      <div className="rounded-lg border border-red-900/50 bg-red-950/30 px-3 py-2 text-xs text-red-300">
        {error}
      </div>
    );
  }
  if (!status) {
    return (
      <div className="rounded-lg border border-slate-700 bg-slate-800/40 px-3 py-2 text-xs text-slate-400">
        Checking status…
      </div>
    );
  }

  const { processing_status, chunk_count, error_message } = status;
  const label =
    processing_status === "pending"
      ? "Pending"
      : processing_status === "processing"
        ? "Processing"
        : processing_status === "completed"
          ? "Ready"
          : processing_status === "failed"
            ? "Failed"
            : processing_status;

  return (
    <div className="rounded-lg border border-slate-700 bg-slate-800/40 px-3 py-2 text-xs">
      <div className="flex items-center gap-2">
        <span
          className={`
            h-2 w-2 rounded-full
            ${processing_status === "completed" ? "bg-emerald-500" : ""}
            ${processing_status === "processing" || processing_status === "pending" ? "bg-amber-500 animate-pulse" : ""}
            ${processing_status === "failed" ? "bg-red-500" : ""}
          `}
        />
        <span className="text-slate-300">{label}</span>
        {chunk_count > 0 && (
          <span className="text-slate-500">· {chunk_count} chunks</span>
        )}
      </div>
      {error_message && (
        <p className="mt-1 text-red-400">{error_message}</p>
      )}
    </div>
  );
}
