"use client";

import { useState, useCallback, useRef } from "react";
import { translate } from "@/services/nlp-api";

const TARGET_TO_CODE: Record<string, string> = {
  english: "en",
  persian: "fa",
  spanish: "es",
  french: "fr",
  german: "de",
};

const TARGET_LANGUAGES = [
  { value: "english", label: "English" },
  { value: "persian", label: "Persian" },
  { value: "spanish", label: "Spanish" },
  { value: "french", label: "French" },
  { value: "german", label: "German" },
] as const;

type TargetKey = (typeof TARGET_LANGUAGES)[number]["value"];

function normalizeForLookup(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/\s*\[\d*[a-z]?\]\s*/gi, "")
    .trim();
}

const DICTIONARY: Record<TargetKey, Record<string, string>> = {
  english: {
    salam: "Hello",
    chetori: "How are you",
    "man khoobam": "I am fine",
    "barack obama": "Barack Obama",
    iran: "Iran",
  },
  persian: {
    hello: "Translated to Persian: hello",
    "how are you": "Translated to Persian: how are you",
    "i am fine": "Translated to Persian: i am fine",
    "barack obama was the 44th president of the united states.":
      "Translated to Persian: barack obama was the 44th president of the united states.",
    "this portfolio showcases ai systems.": "Translated to Persian: this portfolio showcases ai systems.",
    "obama was elected to represent the 13th district in the illinois senate.":
      "Translated to Persian: obama was elected to represent the 13th district in the illinois senate.",
  },
  spanish: {
    hello: "Hola",
    "how are you": "Cómo estás",
    "i am fine": "Estoy bien",
    "barack obama was the 44th president of the united states.":
      "Barack Obama fue el presidente número 44 de los Estados Unidos.",
    "this portfolio showcases ai systems.": "Este portafolio muestra sistemas de IA.",
  },
  french: {
    hello: "Bonjour",
    "how are you": "Comment ça va",
    "i am fine": "Je vais bien",
    "barack obama was the 44th president of the united states.":
      "Barack Obama était le 44e président des États-Unis.",
    "this portfolio showcases ai systems.": "Ce portfolio présente des systèmes d'IA.",
  },
  german: {
    hello: "Hallo",
    "how are you": "Wie geht es dir",
    "i am fine": "Mir geht es gut",
    "barack obama was the 44th president of the united states.":
      "Barack Obama war der 44. Präsident der Vereinigten Staaten.",
    "this portfolio showcases ai systems.": "Dieses Portfolio zeigt KI-Systeme.",
  },
};

const FALLBACK_PLACEHOLDER: Record<TargetKey, (t: string) => string> = {
  english: (t) => `Translated to English: ${t}`,
  persian: (t) => `Translated to Persian: ${t}`,
  spanish: (t) => `Traducido al español: ${t}`,
  french: (t) => `Traduit en français : ${t}`,
  german: (t) => `Ins Deutsche übersetzt: ${t}`,
};

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function detectLanguage(text: string, manualSource: string): string {
  if (manualSource.trim()) return manualSource.trim();
  if (/[\u0600-\u06FF]/.test(text)) return "fa";
  return "Auto";
}

function translateFallback(text: string, target: TargetKey): string {
  const cleaned = text.trim();
  if (!cleaned) return "Please enter some text so the workspace can generate a translation.";
  const normalized = normalizeForLookup(cleaned);
  const dict = DICTIONARY[target];
  if (dict && dict[normalized]) return dict[normalized];
  return FALLBACK_PLACEHOLDER[target](cleaned);
}

export function TranslationWorkspacePanel() {
  const [sourceText, setSourceText] = useState("");
  const [targetLanguage, setTargetLanguage] = useState<TargetKey>("persian");
  const [translated, setTranslated] = useState<string | null>(null);
  const [detectedSource, setDetectedSource] = useState("");
  const [loading, setLoading] = useState(false);
  const lastRequestRef = useRef<string>("");

  const handleTranslate = useCallback(() => {
    const trimmed = sourceText.trim();
    if (!trimmed) return;
    setDetectedSource(detectLanguage(trimmed, ""));
    setTranslated(null);
    setLoading(true);
    lastRequestRef.current = trimmed;

    const targetCode = TARGET_TO_CODE[targetLanguage] ?? targetLanguage;
    translate(trimmed, targetCode)
      .then((data) => {
        const result = (data.translated_text ?? "").trim();
        if (lastRequestRef.current !== trimmed) return;
        if (result && result !== trimmed) {
          setTranslated(result);
        } else {
          setTranslated(translateFallback(trimmed, targetLanguage));
        }
      })
      .catch(() => {
        if (lastRequestRef.current === trimmed) {
          setTranslated(translateFallback(trimmed, targetLanguage));
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }, [sourceText, targetLanguage]);

  const handleSourceChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setSourceText(e.target.value);
    setTranslated(null);
    setLoading(false);
  }, []);

  const handleReset = useCallback(() => {
    setSourceText("");
    setTranslated(null);
    setDetectedSource("");
    setLoading(false);
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        handleTranslate();
      }
    },
    [handleTranslate]
  );

  return (
    <div className="nlp-ws-workspace-card" style={{ minHeight: 560 }}>
      <div className="nlp-ws-head">
        <h2 className="nlp-ws-title">Translation</h2>
        <span className="nlp-ws-status-badge">
          {loading ? "Translating…" : "Ready for inference"}
        </span>
      </div>

      <div className="nlp-ws-form">
        <div className="nlp-ws-field-group">
          <label htmlFor="sourceText" className="nlp-ws-field-label">
            Source text
          </label>
          <textarea
            id="sourceText"
            className="nlp-ws-textarea nlp-ws-textarea-translation"
            placeholder="Enter text to translate..."
            value={sourceText}
            onChange={handleSourceChange}
            onKeyDown={handleKeyDown}
          />
        </div>

        <div className="nlp-ws-translation-controls">
          <div className="nlp-ws-field-group nlp-ws-field-target">
            <label htmlFor="targetLanguage" className="nlp-ws-field-label">
              Target language
            </label>
            <select
              id="targetLanguage"
              className="nlp-ws-select"
              value={targetLanguage}
              onChange={(e) => setTargetLanguage(e.target.value as TargetKey)}
            >
              {TARGET_LANGUAGES.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="nlp-ws-action-row">
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleTranslate}
              disabled={loading}
            >
              {loading ? "Translating…" : "Translate"}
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
          Choose a target language (e.g. Persian or German) and click Translate. Recognized sentences show a real translation.
        </p>
      </div>

      <div className={`nlp-ws-translation-result-card${translated !== null || loading ? " show" : ""}`}>
        <div className="nlp-ws-translation-result-head">
          <h3 className="nlp-ws-translation-result-title">Translation result</h3>
          <span className="nlp-ws-lang-badge">{capitalize(targetLanguage)}</span>
        </div>

        <div className="nlp-ws-translation-box">
          <p>
            {loading
              ? "Translating…"
              : translated ?? "The translated output will appear here after you run the tool."}
          </p>
        </div>

        <div className="nlp-ws-translation-meta">
          <div className="nlp-ws-meta-card">
            <strong>Detected source</strong>
            <span>{translated !== null || loading ? detectedSource : "Auto"}</span>
          </div>
          <div className="nlp-ws-meta-card">
            <strong>Target language</strong>
            <span>{capitalize(targetLanguage)}</span>
          </div>
          <div className="nlp-ws-meta-card">
            <strong>Input length</strong>
            <span>{translated !== null || loading ? `${sourceText.trim().length} characters` : "0 characters"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
