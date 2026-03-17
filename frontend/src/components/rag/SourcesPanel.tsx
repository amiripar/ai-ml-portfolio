"use client";

import type { RAGSourcePreview } from "@/services/rag-api";

export interface SourcesPanelProps {
  sourcePreviews: RAGSourcePreview[] | null | undefined;
}

export function SourcesPanel({ sourcePreviews }: SourcesPanelProps) {
  if (!sourcePreviews?.length) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <h3 className="text-sm font-semibold text-slate-50 mb-2">Sources</h3>
        <p className="text-xs text-slate-500">No sources to display for this answer.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <h3 className="text-sm font-semibold text-slate-50 mb-2">Sources (page and text)</h3>
      <ul className="space-y-3">
        {sourcePreviews.map((s, i) => (
          <li key={s.chunk_id + String(s.page_number) + String(i)} className="rounded-lg bg-slate-800/60 p-3">
            <div className="mb-1 text-[11px] font-medium text-slate-400">
              Page {s.page_number}
            </div>
            <p className="text-xs text-slate-300 line-clamp-4">{s.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
