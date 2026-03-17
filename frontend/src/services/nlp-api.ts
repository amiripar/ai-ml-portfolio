/**
 * Shared NLP API client. All backend NLP calls go through these functions.
 * Uses fetch so the request is always sent; no axios dependency for NLP.
 */
import type {
  ClassificationResponse,
  NERResponse,
  QAResponse,
  SummarizationResponse,
  TranslationResponse,
} from "@/types/nlp";

function getBaseUrl(): string {
  if (typeof window === "undefined")
    return process.env.NEXT_PUBLIC_BACKEND_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";
  return process.env.NEXT_PUBLIC_BACKEND_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";
}

async function nlpFetch<T>(
  path: string,
  body: Record<string, unknown>
): Promise<T> {
  const base = getBaseUrl().replace(/\/$/, "");
  const url = `${base}${path}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg =
      (data && typeof data.detail === "string" && data.detail) ||
      (data && typeof data.error === "string" && data.error) ||
      res.statusText ||
      "Request failed";
    throw new Error(msg);
  }
  return data as T;
}

export async function classify(text: string): Promise<ClassificationResponse> {
  return nlpFetch<ClassificationResponse>("/api/nlp/classify", { text });
}

export async function ner(text: string): Promise<NERResponse> {
  return nlpFetch<NERResponse>("/api/nlp/ner", { text });
}

export async function summarize(
  text: string,
  options?: { max_length?: number; summary_mode?: string }
): Promise<SummarizationResponse> {
  return nlpFetch<SummarizationResponse>("/api/nlp/summarize", {
    text,
    max_length: options?.max_length ?? 150,
    summary_mode: options?.summary_mode ?? "medium",
  });
}

export async function translate(
  text: string,
  target_language: string,
  source_language?: string
): Promise<TranslationResponse> {
  return nlpFetch<TranslationResponse>("/api/nlp/translate", {
    text,
    target_language,
    ...(source_language ? { source_language } : {}),
  });
}

export async function qa(context: string, question: string): Promise<QAResponse> {
  return nlpFetch<QAResponse>("/api/nlp/qa", { context, question });
}
