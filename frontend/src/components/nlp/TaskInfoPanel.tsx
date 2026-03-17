"use client";

import type { NLPTaskId } from "@/lib/nlp-tasks";
import { NLP_TASKS } from "@/lib/nlp-tasks";

type TaskInfoPanelProps = {
  activeTask: NLPTaskId;
};

const TASK_EXPLANATIONS: Record<NLPTaskId, string> = {
  classification:
    "Provide a text and optional labels. The model will assign a category or label to the text.",
  ner: "Enter text to extract named entities such as persons, organizations, and locations.",
  summarization: "Paste long text and optionally set max length. The model will produce a shorter summary.",
  translation: "Enter text and choose a target language. The model will return the translation.",
  qa: "Provide a context passage and a question. The model will answer based on the context.",
};

export function TaskInfoPanel({ activeTask }: TaskInfoPanelProps) {
  const task = NLP_TASKS.find((t) => t.id === activeTask) ?? null;
  const explanation = activeTask ? TASK_EXPLANATIONS[activeTask] : null;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
      <h3 className="text-sm font-semibold text-slate-200">Task explanation</h3>
      {task && explanation ? (
        <div className="mt-2 space-y-1 text-xs text-slate-400">
          <p className="font-medium text-slate-300">{task.label}</p>
          <p>{explanation}</p>
        </div>
      ) : (
        <p className="mt-2 text-xs text-slate-500">Select a task to see instructions.</p>
      )}
    </div>
  );
}
