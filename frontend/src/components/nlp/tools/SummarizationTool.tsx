"use client";

import { useState } from "react";
import { summarize } from "@/services/nlp-api";

type State = "idle" | "loading" | "success" | "error";
const SUMMARY_MODES = [
  { value: "short", label: "Short" },
  { value: "medium", label: "Medium" },
  { value: "bullet", label: "Bullet points" },
] as const;

export function SummarizationTool() {
  const [text, setText] = useState("");
  const [summaryMode, setSummaryMode] = useState<string>("medium");
  const [state, setState] = useState<State>("idle");
  const [summary, setSummary] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    setState("loading");
    setErrorMessage(null);
    setSummary(null);
    try {
      const data = await summarize(text.trim(), {
        max_length: 150,
        summary_mode: summaryMode,
      });
      setSummary(data.summary ?? "");
      setState("success");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Request failed");
      setState("error");
    }
  }

  function handleReset() {
    setSummary(null);
    setErrorMessage(null);
    setState("idle");
  }

  return (
    <div className="space-y-4">
      <form onSubmit={(e) => { e.preventDefault(); handleSubmit(e); }} className="space-y-3">
        <label className="block text-xs font-medium text-slate-300">Text</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text to summarize..."
          className="w-full rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          rows={4}
        />
        <div>
          <label className="block text-xs font-medium text-slate-300">Summary mode</label>
          <select
            value={summaryMode}
            onChange={(e) => setSummaryMode(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none"
          >
            {SUMMARY_MODES.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          disabled={state === "loading"}
          onClick={() => handleSubmit({ preventDefault: () => {} } as React.FormEvent)}
          className="rounded-lg bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-400 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {state === "loading" ? "Loading…" : "Summarize"}
        </button>
      </form>
      {state === "loading" && (
        <div className="rounded-lg border border-slate-700 bg-slate-800/40 p-3 text-xs text-slate-400">
          Loading…
        </div>
      )}
      {state === "error" && errorMessage && (
        <div className="rounded-lg border border-red-900/50 bg-red-950/30 p-3 text-xs text-red-300">
          {errorMessage}
        </div>
      )}
      {state === "success" && summary !== null && (
        <div className="rounded-lg border border-slate-700 bg-slate-800/40 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-400">Summary</p>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-slate-500 hover:text-slate-300"
            >
              Reset
            </button>
          </div>
          <p className="mt-2 whitespace-pre-wrap text-sm text-slate-100">{summary}</p>
        </div>
      )}
    </div>
  );
}
