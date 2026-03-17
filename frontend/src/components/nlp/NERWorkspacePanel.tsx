"use client";

import { useState, useCallback, useMemo } from "react";
import type { NEREntity } from "@/types/nlp";
import { ner } from "@/services/nlp-api";

function labelToClassName(label: string): string {
  const upper = label.toUpperCase();
  if (upper === "PERSON" || upper === "PER") return "person";
  if (upper === "ORG" || upper === "ORGANIZATION") return "org";
  if (upper === "LOC" || upper === "LOCATION" || upper === "GPE") return "loc";
  if (upper === "DATE" || upper === "TIME") return "date";
  return "other";
}

interface DisplayEntity {
  value: string;
  type: string;
  className: string;
  start: number;
  end: number;
}

function entitiesWithPositions(text: string, apiEntities: NEREntity[]): DisplayEntity[] {
  const withPos: DisplayEntity[] = [];
  for (const e of apiEntities) {
    const start = text.indexOf(e.text);
    if (start === -1) continue;
    withPos.push({
      value: e.text,
      type: e.label,
      className: labelToClassName(e.label),
      start,
      end: start + e.text.length,
    });
  }
  withPos.sort((a, b) => a.start - b.start);
  const nonOverlapping: DisplayEntity[] = [];
  let lastEnd = 0;
  for (const e of withPos) {
    if (e.start < lastEnd) continue;
    nonOverlapping.push(e);
    lastEnd = e.end;
  }
  return nonOverlapping;
}

export function NERWorkspacePanel() {
  const [text, setText] = useState("");
  const [entities, setEntities] = useState<DisplayEntity[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleExtract = useCallback(async () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setLoading(true);
    setError(null);
    setEntities(null);
    try {
      const data = await ner(trimmed);
      const list = data.entities ?? [];
      const withPos = entitiesWithPositions(trimmed, list);
      setEntities(withPos);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
      setEntities([]);
    } finally {
      setLoading(false);
    }
  }, [text]);

  const handleReset = useCallback(() => {
    setText("");
    setEntities(null);
    setError(null);
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        handleExtract();
      }
    },
    [handleExtract]
  );

  const annotatedContent = useMemo(() => {
    if (!entities || entities.length === 0) {
      return text || "No text provided.";
    }
    const parts: React.ReactNode[] = [];
    let currentIndex = 0;
    entities.forEach((entity) => {
      if (currentIndex < entity.start) {
        parts.push(text.slice(currentIndex, entity.start));
      }
      parts.push(
        <span key={`${entity.start}-${entity.value}`} className={`nlp-ws-mark ${entity.className}`}>
          {entity.value}
        </span>
      );
      currentIndex = entity.end;
    });
    if (currentIndex < text.length) {
      parts.push(text.slice(currentIndex));
    }
    return parts;
  }, [text, entities]);

  return (
    <div className="nlp-ws-workspace-card" style={{ minHeight: 500 }}>
      <div className="nlp-ws-head">
        <h2 className="nlp-ws-title">Named Entity Recognition</h2>
        <span className="nlp-ws-status-badge">
          {loading ? "Running inference…" : "Ready for inference"}
        </span>
      </div>

      <div className="nlp-ws-form">
        <div className="nlp-ws-field-group">
          <label htmlFor="nerInput" className="nlp-ws-field-label">
            Text
          </label>
          <textarea
            id="nerInput"
            className={`nlp-ws-textarea nlp-ws-textarea-ner`}
            placeholder="Enter text for entity extraction..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
        </div>

        <div className="nlp-ws-action-row">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleExtract}
            disabled={loading}
          >
            {loading ? "Extracting…" : "Extract entities"}
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleReset} disabled={loading}>
            Reset
          </button>
        </div>

        {error && (
          <p className="nlp-ws-helper-text" style={{ color: "#f87171" }}>
            {error}
          </p>
        )}

        <p className="nlp-ws-helper-text">
          Try a sentence like: &ldquo;Mohammad Amiri visited Toronto in March 2026 and met OpenAI partners.&rdquo;
          Or paste a paragraph about a person, place, or organization.
        </p>
      </div>

      <div className={`nlp-ws-ner-result-card${entities !== null ? " show" : ""}`}>
        <h3 className="nlp-ws-ner-result-title">Extracted entities</h3>

        <div className="nlp-ws-entity-grid">
          {entities !== null && entities.length === 0 && !loading && (
            <p className="nlp-ws-empty-state">
              {error
                ? "Could not extract entities. Check the error above."
                : "No entities were detected in the current input."}
            </p>
          )}
          {entities !== null &&
            entities.length > 0 &&
            entities.map((entity, i) => (
              <div key={`${entity.value}-${entity.start}-${i}`} className="nlp-ws-entity-item">
                <span className="nlp-ws-entity-value">{entity.value}</span>
                <span className={`nlp-ws-entity-type ${entity.className}`}>{entity.type}</span>
              </div>
            ))}
        </div>

        <div className="nlp-ws-annotated-box">
          <h4 className="nlp-ws-annotated-title">Annotated text</h4>
          <p className="nlp-ws-annotated-text">{annotatedContent}</p>
        </div>
      </div>
    </div>
  );
}
