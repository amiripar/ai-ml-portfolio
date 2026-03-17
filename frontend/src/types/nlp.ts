/**
 * Types for NLP API request/response. Match backend schemas.
 */

export interface ClassificationResponse {
  label: string;
  explanation?: string | null;
  confidence?: number | null;
}

export interface NEREntity {
  text: string;
  label: string;
}

export interface NERResponse {
  entities: NEREntity[];
}

export interface SummarizationResponse {
  summary: string;
}

export interface TranslationResponse {
  translated_text: string;
  target_language?: string | null;
}

export interface QAResponse {
  answer: string;
}

export interface NLPErrorResponse {
  error: string;
  detail?: string | null;
}
