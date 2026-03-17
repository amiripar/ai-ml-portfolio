"use client";

import { useState } from "react";

export interface QuestionInputProps {
  documentId: string | null;
  documentReady: boolean;
  onSubmit: (question: string) => void;
  loading?: boolean;
}

export function QuestionInput({
  documentId,
  documentReady,
  onSubmit,
  loading = false,
}: QuestionInputProps) {
  const [question, setQuestion] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = question.trim();
    if (!q || !documentId || !documentReady || loading) return;
    onSubmit(q);
  };

  const disabled = !documentId || !documentReady || loading;

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <label className="text-xs font-medium text-slate-200">Question about the document</label>
      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask a question based on the document content…"
        rows={3}
        disabled={disabled}
        className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed"
      />
      <button
        type="submit"
        disabled={disabled}
        className="rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Generating answer…" : "Submit question"}
      </button>
    </form>
  );
}
