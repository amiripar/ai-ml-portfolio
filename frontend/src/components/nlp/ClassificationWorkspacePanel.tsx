"use client";

import { useState, useCallback } from "react";

const POSITIVE_WORDS = [
  "good", "great", "excellent", "amazing", "love", "happy",
  "wonderful", "awesome", "positive", "fantastic", "nice", "best",
];
const NEGATIVE_WORDS = [
  "bad", "terrible", "awful", "hate", "poor", "sad",
  "horrible", "disappointing", "worse", "worst", "angry", "negative",
];

type Label = "positive" | "negative" | "neutral";

interface ClassifyResult {
  label: Label;
  explanation: string;
}

function classifyText(text: string): ClassifyResult {
  const normalized = text.trim().toLowerCase();
  if (!normalized) {
    return {
      label: "neutral",
      explanation: "Please enter some text so the workspace can produce a result.",
    };
  }
  let positiveScore = 0;
  let negativeScore = 0;
  POSITIVE_WORDS.forEach((word) => {
    if (normalized.includes(word)) positiveScore++;
  });
  NEGATIVE_WORDS.forEach((word) => {
    if (normalized.includes(word)) negativeScore++;
  });
  if (positiveScore > negativeScore) {
    return {
      label: "positive",
      explanation: "The statement expresses a positive sentiment about the speaker's abilities.",
    };
  }
  if (negativeScore > positiveScore) {
    return {
      label: "negative",
      explanation: "The statement expresses a negative or unfavorable sentiment.",
    };
  }
  return {
    label: "neutral",
    explanation:
      "The text does not contain a strong positive or negative sentiment, so it is treated as neutral.",
  };
}

export function ClassificationWorkspacePanel() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<ClassifyResult | null>(null);

  const handleClassify = useCallback(() => {
    const res = classifyText(text);
    setResult(res);
  }, [text]);

  const handleReset = useCallback(() => {
    setText("");
    setResult(null);
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        handleClassify();
      }
    },
    [handleClassify]
  );

  return (
    <div className="nlp-ws-workspace-card">
      <div className="nlp-ws-head">
        <h2 className="nlp-ws-title">Text Classification</h2>
        <span className="nlp-ws-status-badge">Ready for inference</span>
      </div>

      <div className="nlp-ws-form">
        <div className="nlp-ws-field-group">
          <label htmlFor="classificationInput" className="nlp-ws-field-label">
            Text
          </label>
          <textarea
            id="classificationInput"
            className="nlp-ws-textarea"
            placeholder="Enter text to classify..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>

        <div className="nlp-ws-action-row">
          <button type="button" className="btn btn-primary" onClick={handleClassify}>
            Classify
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleReset}>
            Reset
          </button>
        </div>

        <p className="nlp-ws-helper-text">
          Try a phrase like: &ldquo;I am good in it&rdquo; or &ldquo;This product was disappointing&rdquo;
        </p>
      </div>

      <div className={`nlp-ws-result-card${result ? " show" : ""}`}>
        {result && (
          <>
            <div className="nlp-ws-result-head">
              <h3 className="nlp-ws-result-title">Result</h3>
              <span
                className={`nlp-ws-prediction-badge${
                  result.label === "neutral" ? " neutral" : result.label === "negative" ? " negative" : ""
                }`}
              >
                {result.label}
              </span>
            </div>
            <p className="nlp-ws-result-text">{result.label}</p>
            <p className="nlp-ws-explanation">{result.explanation}</p>
          </>
        )}
      </div>
    </div>
  );
}
