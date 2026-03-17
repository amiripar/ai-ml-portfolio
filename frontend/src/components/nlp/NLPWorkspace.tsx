"use client";

import type { NLPTaskId } from "@/lib/nlp-tasks";
import { NLP_TASK_COMPONENTS } from "./tools";

type NLPWorkspaceProps = {
  activeTask: NLPTaskId;
};

export function NLPWorkspace({ activeTask }: NLPWorkspaceProps) {
  const TaskComponent = NLP_TASK_COMPONENTS[activeTask];
  if (!TaskComponent) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-6 text-center text-sm text-slate-500">
        Unknown task.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-6">
      <TaskComponent key={activeTask} />
    </div>
  );
}
