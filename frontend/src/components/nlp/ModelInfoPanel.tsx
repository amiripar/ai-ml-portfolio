"use client";

/**
 * Displays model/inference info. Placeholder; can later show model name from API.
 */
export function ModelInfoPanel() {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
      <h3 className="text-sm font-semibold text-slate-200">Model info</h3>
      <p className="mt-2 text-xs text-slate-400">
        Inference is powered by a language model via the backend. API key and model name are configured server-side.
      </p>
    </div>
  );
}
