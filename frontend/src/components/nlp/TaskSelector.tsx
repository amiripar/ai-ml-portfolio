"use client";

import type { NLPTaskId } from "@/lib/nlp-tasks";
import { NLP_TASKS } from "@/lib/nlp-tasks";

type TaskSelectorProps = {
  activeTask: NLPTaskId;
  onSelect: (id: NLPTaskId) => void;
};

export function TaskSelector({ activeTask, onSelect }: TaskSelectorProps) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-slate-200">Task</h3>
      <div className="flex flex-wrap gap-2">
        {NLP_TASKS.map((task) => (
          <button
            key={task.id}
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onSelect(task.id);
            }}
            className={`cursor-pointer rounded-lg border px-3 py-2 text-xs font-medium transition select-none touch-manipulation ${
              activeTask === task.id
                ? "border-indigo-500 bg-indigo-500/20 text-indigo-300"
                : "border-slate-700 bg-slate-800/60 text-slate-300 hover:border-slate-600 hover:bg-slate-800 hover:text-slate-100"
            }`}
          >
            {task.label}
          </button>
        ))}
      </div>
    </div>
  );
}
