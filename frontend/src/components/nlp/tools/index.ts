import type { ComponentType } from "react";
import type { NLPTaskId } from "@/lib/nlp-tasks";
import { NERTool } from "./NERTool";
import { QATool } from "./QATool";
import { SummarizationTool } from "./SummarizationTool";
import { TextClassificationTool } from "./TextClassificationTool";
import { TranslationTool } from "./TranslationTool";

export { NERTool } from "./NERTool";
export { QATool } from "./QATool";
export { SummarizationTool } from "./SummarizationTool";
export { TextClassificationTool } from "./TextClassificationTool";
export { TranslationTool } from "./TranslationTool";

export const NLP_TASK_COMPONENTS: Record<NLPTaskId, ComponentType> = {
  classification: TextClassificationTool,
  ner: NERTool,
  summarization: SummarizationTool,
  translation: TranslationTool,
  qa: QATool,
};
