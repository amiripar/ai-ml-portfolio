"use client";

import { useState } from "react";
import { translate } from "@/services/nlp-api";

type State = "idle" | "loading" | "success" | "error";

const TARGET_LANGUAGES = [
  { value: "English", label: "English" },
  { value: "Persian", label: "Persian" },
  { value: "French", label: "French" },
  { value: "German", label: "German" },
  { value: "Spanish", label: "Spanish" },
  { value: "en", label: "en" },
  { value: "fa", label: "fa" },
];

export function TranslationTool() {
  const [text, setText] = useState("");
  const [targetLang, setTargetLang] = useState("English");
  const [sourceLang, setSourceLang] = useState("");
  const [state, setState] = useState<State>("idle");
  const [translatedText, setTranslatedText] = useState<string | null>(null);
  const [targetLanguageUsed, setTargetLanguageUsed] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    setState("loading");
    setErrorMessage(null);
    setTranslatedText(null);
    setTargetLanguageUsed(null);
    try {
      const data = await translate(
        text.trim(),
        targetLang,
        sourceLang.trim() || undefined
      );
      setTranslatedText(data.translated_text ?? "");
      setTargetLanguageUsed(data.target_language ?? targetLang);
      setState("success");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Request failed");
      setState("error");
    }
  }

  function handleReset() {
    setTranslatedText(null);
    setTargetLanguageUsed(null);
    setErrorMessage(null);
    setState("idle");
  }

  return (
    <div className="space-y-4">
      <form onSubmit={(e) => { e.preventDefault(); handleSubmit(e); }} className="space-y-3">
        <label className="block text-xs font-medium text-slate-300">Source text</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text to translate..."
          className="w-full rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          rows={3}
        />
        <div>
          <label className="block text-xs font-medium text-slate-300">Target language</label>
          <select
            value={targetLang}
            onChange={(e) => setTargetLang(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none"
          >
            {TARGET_LANGUAGES.map((l) => (
              <option key={l.value} value={l.value}>
                {l.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-300">
            Source language (optional)
          </label>
          <input
            type="text"
            value={sourceLang}
            onChange={(e) => setSourceLang(e.target.value)}
            placeholder="e.g. en, auto if empty"
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>
        <button
          type="button"
          disabled={state === "loading"}
          onClick={() => handleSubmit({ preventDefault: () => {} } as React.FormEvent)}
          className="rounded-lg bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-400 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {state === "loading" ? "Loading…" : "Translate"}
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
      {state === "success" && translatedText !== null && (
        <div className="rounded-lg border border-slate-700 bg-slate-800/40 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-400">
              Translation {targetLanguageUsed ? `(${targetLanguageUsed})` : ""}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-slate-500 hover:text-slate-300"
            >
              Reset
            </button>
          </div>
          <p className="mt-2 whitespace-pre-wrap text-sm text-slate-100">{translatedText}</p>
        </div>
      )}
    </div>
  );
}
