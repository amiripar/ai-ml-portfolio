"use client";

import { useState } from "react";
import { qa } from "@/services/nlp-api";

type State = "idle" | "loading" | "success" | "error";

export function QATool() {
  const [context, setContext] = useState("");
  const [question, setQuestion] = useState("");
  const [state, setState] = useState<State>("idle");
  const [answer, setAnswer] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!context.trim() || !question.trim()) return;
    setState("loading");
    setErrorMessage(null);
    setAnswer(null);
    try {
      const data = await qa(context.trim(), question.trim());
      setAnswer(data.answer ?? "");
      setState("success");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Request failed");
      setState("error");
    }
  }

  function handleReset() {
    setAnswer(null);
    setErrorMessage(null);
    setState("idle");
  }

  return (
    <div className="space-y-4">
      <form onSubmit={(e) => { e.preventDefault(); handleSubmit(e); }} className="space-y-3">
        <label className="block text-xs font-medium text-slate-300">Context</label>
        <textarea
          value={context}
          onChange={(e) => setContext(e.target.value)}
          placeholder="Paste the passage to ask questions about..."
          className="w-full rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          rows={4}
        />
        <label className="block text-xs font-medium text-slate-300">Question</label>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question..."
          className="w-full rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
        />
        <button
          type="button"
          disabled={state === "loading"}
          onClick={() => handleSubmit({ preventDefault: () => {} } as React.FormEvent)}
          className="rounded-lg bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-400 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {state === "loading" ? "Loading…" : "Get answer"}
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
      {state === "success" && answer !== null && (
        <div className="rounded-lg border border-slate-700 bg-slate-800/40 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-400">Answer</p>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-slate-500 hover:text-slate-300"
            >
              Reset
            </button>
          </div>
          <p className="mt-2 text-sm text-slate-100">{answer}</p>
        </div>
      )}
    </div>
  );
}
