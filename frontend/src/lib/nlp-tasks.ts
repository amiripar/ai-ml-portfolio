/**
 * NLP task registry: task id -> metadata for selector and dynamic workspace.
 */

export type NLPTaskId = "classification" | "ner" | "summarization" | "translation" | "qa";

export interface NLPTaskMeta {
  id: NLPTaskId;
  label: string;
  description: string;
}

export const NLP_TASKS: NLPTaskMeta[] = [
  { id: "classification", label: "Text Classification", description: "Classify text into categories or labels." },
  { id: "ner", label: "Named Entity Recognition", description: "Extract named entities from text." },
  { id: "summarization", label: "Summarization", description: "Generate a summary of the input text." },
  { id: "translation", label: "Translation", description: "Translate text to a target language." },
  { id: "qa", label: "Question Answering", description: "Answer questions given a context passage." },
];
