"use client";

import type { RAGQueryResponse } from "@/services/rag-api";

export interface AnswerPanelProps {
  response: RAGQueryResponse | null;
  loading?: boolean;
}

const confidenceLabel: Record<string, string> = {
  high: "High confidence",
  medium: "Medium confidence",
  low: "Low confidence",
};

export function AnswerPanel({ response, loading }: AnswerPanelProps) {
  if (loading) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <h3 className="text-sm font-semibold text-slate-50 mb-2">Answer</h3>
        <div className="space-y-2">
          <div className="h-4 w-48 animate-pulse rounded bg-slate-700" />
          <div className="h-20 animate-pulse rounded bg-slate-700/60" />
          <div className="h-20 animate-pulse rounded bg-slate-700/60" />
        </div>
      </div>
    );
  }

  if (!response) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <h3 className="text-sm font-semibold text-slate-50 mb-2">Answer</h3>
        <p className="text-xs text-slate-500">Ask a question to see an answer grounded in the document.</p>
      </div>
    );
  }

  const conf = confidenceLabel[response.confidence] ?? response.confidence;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-50 mb-2">Answer</h3>
        <span
          className={`
            rounded-full px-2 py-0.5 text-[11px] font-medium
            ${response.confidence === "high" ? "bg-emerald-500/20 text-emerald-300" : ""}
            ${response.confidence === "medium" ? "bg-amber-500/20 text-amber-300" : ""}
            ${response.confidence === "low" ? "bg-slate-600 text-slate-300" : ""}
          `}
        >
          {conf}
        </span>
      </div>
      <div className="prose prose-invert prose-sm max-w-none text-slate-200 whitespace-pre-wrap">
        {response.answer}
      </div>
    </div>
  );
}
