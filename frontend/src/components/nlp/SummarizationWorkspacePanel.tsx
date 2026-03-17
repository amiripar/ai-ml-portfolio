"use client";

import { useState, useCallback } from "react";
import { summarize } from "@/services/nlp-api";

const SUMMARY_MODES = [
  { value: "short", label: "Short" },
  { value: "medium", label: "Medium" },
  { value: "detailed", label: "Detailed" },
] as const;

type SummaryMode = (typeof SUMMARY_MODES)[number]["value"];

function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function summarizeFallback(text: string, mode: SummaryMode): string {
  const cleaned = text.trim();
  if (!cleaned) return "Please enter some text so the workspace can generate a summary.";
  const sentences = splitSentences(cleaned);
  if (sentences.length === 0) return cleaned;
  if (mode === "short") return sentences.slice(0, 1).join(" ");
  if (mode === "medium") return sentences.slice(0, Math.min(2, sentences.length)).join(" ");
  return sentences.slice(0, Math.min(4, sentences.length)).join(" ");
}

function formatMode(mode: string): string {
  if (mode === "short") return "Short";
  if (mode === "medium") return "Medium";
  if (mode === "detailed") return "Detailed";
  return mode;
}

export function SummarizationWorkspacePanel() {
  const [text, setText] = useState("");
  const [mode, setMode] = useState<SummaryMode>("medium");
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSummarize = useCallback(async () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setLoading(true);
    setSummary(null);
    try {
      const data = await summarize(trimmed, {
        max_length: mode === "short" ? 80 : mode === "detailed" ? 300 : 150,
        summary_mode: mode,
      });
      setSummary(data.summary ?? "");
    } catch {
      setSummary(summarizeFallback(trimmed, mode));
    } finally {
      setLoading(false);
    }
  }, [text, mode]);

  const handleReset = useCallback(() => {
    setText("");
    setSummary(null);
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        handleSummarize();
      }
    },
    [handleSummarize]
  );

  const inputLen = text.trim().length;
  const outputLen = summary?.length ?? 0;
  const compression =
    inputLen > 0 && summary ? Math.max(0, Math.round((1 - outputLen / inputLen) * 100)) : 0;

  return (
    <div className="nlp-ws-workspace-card" style={{ minHeight: 520 }}>
      <div className="nlp-ws-head">
        <h2 className="nlp-ws-title">Summarization</h2>
        <span className="nlp-ws-status-badge">
          {loading ? "Running inference…" : "Ready for inference"}
        </span>
      </div>

      <div className="nlp-ws-form">
        <div className="nlp-ws-field-group">
          <label htmlFor="summaryInput" className="nlp-ws-field-label">
            Text
          </label>
          <textarea
            id="summaryInput"
            className="nlp-ws-textarea nlp-ws-textarea-summary"
            placeholder="Enter text to summarize..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
        </div>

        <div className="nlp-ws-controls-row">
          <div className="nlp-ws-field-group">
            <label htmlFor="summaryMode" className="nlp-ws-field-label">
              Summary mode
            </label>
            <select
              id="summaryMode"
              className="nlp-ws-select"
              value={mode}
              onChange={(e) => setMode(e.target.value as SummaryMode)}
              disabled={loading}
            >
              {SUMMARY_MODES.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div className="nlp-ws-action-row">
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSummarize}
              disabled={loading}
            >
              {loading ? "Summarizing…" : "Summarize"}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleReset}
              disabled={loading}
            >
              Reset
            </button>
          </div>
        </div>

        <p className="nlp-ws-helper-text">
          Try a paragraph from a news article, Wikipedia, or a long project description.
        </p>
      </div>

      <div className={`nlp-ws-summary-result-card${summary !== null ? " show" : ""}`}>
        <div className="nlp-ws-summary-result-head">
          <h3 className="nlp-ws-summary-result-title">Summary result</h3>
          <span className="nlp-ws-mode-badge">{formatMode(mode)}</span>
        </div>

        <div className="nlp-ws-summary-box">
          <p>{summary ?? "The summary will appear here after you run the tool."}</p>
        </div>

        <div className="nlp-ws-summary-meta">
          <div className="nlp-ws-meta-card">
            <strong>Input length</strong>
            <span>{summary !== null ? `${inputLen} characters` : "0 characters"}</span>
          </div>
          <div className="nlp-ws-meta-card">
            <strong>Output length</strong>
            <span>{summary !== null ? `${outputLen} characters` : "0 characters"}</span>
          </div>
          <div className="nlp-ws-meta-card">
            <strong>Compression</strong>
            <span>{summary !== null ? `${compression}%` : "0%"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
