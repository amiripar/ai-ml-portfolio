"use client";

import { useState } from "react";
import type { ClassificationResponse } from "@/types/nlp";
import { classify } from "@/services/nlp-api";

type State = "idle" | "loading" | "success" | "error";

export function TextClassificationTool() {
  const [text, setText] = useState("");
  const [state, setState] = useState<State>("idle");
  const [result, setResult] = useState<ClassificationResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const value = text.trim();
    if (!value) {
      setErrorMessage("Please enter some text.");
      setState("error");
      return;
    }
    setErrorMessage(null);
    setResult(null);
    setState("loading");
    classify(value)
      .then((data) => {
        setResult(data);
        setState("success");
      })
      .catch((err) => {
        setErrorMessage(err instanceof Error ? err.message : "Request failed");
        setState("error");
      });
  }

  function handleReset() {
    setResult(null);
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
          placeholder="Enter text to classify..."
          className="w-full rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          rows={3}
        />
        <button
          type="button"
          disabled={state === "loading"}
          onClick={() => handleSubmit({ preventDefault: () => {} } as React.FormEvent)}
          className="cursor-pointer rounded-lg bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-400 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {state === "loading" ? "Loading…" : "Classify"}
        </button>
      </form>
      {state === "loading" && (
        <div className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 p-4 text-sm text-indigo-200">
          Sending to server…
        </div>
      )}
      {state === "error" && errorMessage && (
        <div className="rounded-lg border-2 border-red-500/60 bg-red-950/50 p-4 text-sm font-medium text-red-200">
          {errorMessage}
        </div>
      )}
      {state === "success" && result && (
        <div className="space-y-3 rounded-lg border border-slate-700 bg-slate-800/40 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-400">Result</p>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-slate-500 hover:text-slate-300"
            >
              Reset
            </button>
          </div>
          <div>
            <span className="inline-flex rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-sm font-medium text-indigo-300">
              {result.label}
            </span>
          </div>
          {result.explanation && (
            <p className="text-sm text-slate-300">{result.explanation}</p>
          )}
        </div>
      )}
    </div>
  );
}
