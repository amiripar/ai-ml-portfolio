"use client";

import { useState } from "react";
import type { NEREntity } from "@/types/nlp";
import { ner } from "@/services/nlp-api";

type State = "idle" | "loading" | "success" | "error";

function groupByLabel(entities: NEREntity[]): Record<string, NEREntity[]> {
  const out: Record<string, NEREntity[]> = {};
  for (const e of entities) {
    const label = e.label || "OTHER";
    if (!out[label]) out[label] = [];
    out[label].push(e);
  }
  return out;
}

export function NERTool() {
  const [text, setText] = useState("");
  const [state, setState] = useState<State>("idle");
  const [entities, setEntities] = useState<NEREntity[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    setState("loading");
    setErrorMessage(null);
    setEntities([]);
    try {
      const data = await ner(text.trim());
      setEntities(data.entities ?? []);
      setState("success");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Request failed");
      setState("error");
    }
  }

  function handleReset() {
    setEntities([]);
    setErrorMessage(null);
    setState("idle");
  }

  const grouped = groupByLabel(entities);

  return (
    <div className="space-y-4">
      <form onSubmit={(e) => { e.preventDefault(); handleSubmit(e); }} className="space-y-3">
        <label className="block text-xs font-medium text-slate-300">Text</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text for entity extraction..."
          className="w-full rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          rows={3}
        />
        <button
          type="button"
          disabled={state === "loading"}
          onClick={() => handleSubmit({ preventDefault: () => {} } as React.FormEvent)}
          className="rounded-lg bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-400 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {state === "loading" ? "Loading…" : "Extract entities"}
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
      {state === "success" && (
        <div className="space-y-3 rounded-lg border border-slate-700 bg-slate-800/40 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-400">Entities</p>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-slate-500 hover:text-slate-300"
            >
              Reset
            </button>
          </div>
          {entities.length === 0 ? (
            <p className="text-sm text-slate-500">No entities found.</p>
          ) : (
            <div className="space-y-3">
              {Object.entries(grouped).map(([label, list]) => (
                <div key={label}>
                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {label}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {list.map((ent, i) => (
                      <span
                        key={`${ent.text}-${i}`}
                        className="inline-flex rounded-md border border-slate-600 bg-slate-700/60 px-2 py-0.5 text-xs text-slate-200"
                      >
                        {ent.text}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
