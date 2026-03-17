"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useMemo } from "react";
import type { NLPTaskId } from "@/lib/nlp-tasks";
import { NLP_TASKS } from "@/lib/nlp-tasks";
import {
  ClassificationWorkspacePanel,
  NERWorkspacePanel,
  NLPWorkspace,
  QuestionAnsweringWorkspacePanel,
  SummarizationWorkspacePanel,
  TranslationWorkspacePanel,
} from "@/components/nlp";

const VALID_TASKS: NLPTaskId[] = ["classification", "ner", "summarization", "translation", "qa"];

function isValidTask(task: string | undefined): task is NLPTaskId {
  return !!task && VALID_TASKS.includes(task as NLPTaskId);
}

export default function NLPWorkspacePage() {
  const params = useParams();
  const router = useRouter();
  const taskFromUrl = typeof params?.task === "string" ? params.task : undefined;
  const activeTask: NLPTaskId = useMemo(() => {
    if (isValidTask(taskFromUrl)) return taskFromUrl;
    return "classification";
  }, [taskFromUrl]);

  useEffect(() => {
    if (taskFromUrl && !isValidTask(taskFromUrl)) {
      router.replace("/nlp-systems/workspace/classification");
    }
  }, [taskFromUrl, router]);

  const activeLabel = NLP_TASKS.find((t) => t.id === activeTask)?.label ?? activeTask;
  const isClassification = activeTask === "classification";
  const isNER = activeTask === "ner";
  const isSummarization = activeTask === "summarization";
  const isTranslation = activeTask === "translation";
  const isQA = activeTask === "qa";

  return (
    <div className="home-container" style={{ paddingTop: 36, paddingBottom: 56 }}>
      <div className="nlp-ws-layout">
        <section className="nlp-ws-left-panel">
          <div>
            <Link href="/nlp-systems/showcase" className="nlp-ws-back-link">
              ← Back to NLP Showcase
            </Link>
          </div>

          <div>
            <span className="eyebrow">Task</span>
            <h1 className="nlp-ws-left-title">Select a task and run inference</h1>
            <p className="nlp-ws-left-text">
              Each task opens the same workspace pattern with a dedicated tool. Choose one below to test.
            </p>
          </div>

          <div className="nlp-ws-task-grid">
            {NLP_TASKS.map((task) => (
              <Link
                key={task.id}
                href={`/nlp-systems/workspace/${task.id}`}
                className={`nlp-ws-task-pill${activeTask === task.id ? " active" : ""}`}
              >
                {task.label}
              </Link>
            ))}
          </div>

          <div className="nlp-ws-info-card">
            <h3>Active task</h3>
            <p>
              {activeLabel} is selected.{" "}
              {isNER
                ? "Use the workspace on the right to extract entities from text."
                : isSummarization
                  ? "Use the workspace on the right to condense the main ideas from a longer passage."
                  : isTranslation
                    ? "Use the workspace on the right to translate text into the target language you choose."
                    : isQA
                      ? "Use the workspace on the right to provide a context passage and ask a question about it."
                      : "Use the workspace on the right to run inference."}
            </p>
          </div>

          <div className="nlp-ws-info-card">
            <h3>How this works</h3>
            <p>
              {isClassification
                ? "Enter a sentence, run inference, and review the predicted label with a short explanation shown directly in the workspace."
                : isNER
                  ? "Enter a sentence or paragraph, run extraction, and review the detected entities such as people, organizations, locations, and dates."
                  : isSummarization
                    ? "Paste a paragraph or article excerpt, choose a summary mode, and review the generated summary with simple metadata."
                    : isTranslation
                      ? "Enter source text, choose a target language, optionally specify the source language, and review the translated result in the same workspace."
                      : isQA
                        ? "Paste a context paragraph, type a question, and the workspace will return the best answer it can find directly from the provided passage."
                        : "Enter input in the workspace, then submit. Results are returned from the backend NLP service."}
            </p>
          </div>
        </section>

        <section className="nlp-ws-right-panel">
          {isClassification ? (
            <ClassificationWorkspacePanel />
          ) : isNER ? (
            <NERWorkspacePanel />
          ) : isSummarization ? (
            <SummarizationWorkspacePanel />
          ) : isTranslation ? (
            <TranslationWorkspacePanel />
          ) : isQA ? (
            <QuestionAnsweringWorkspacePanel />
          ) : (
            <div className="nlp-ws-workspace-card">
              <div className="nlp-ws-head">
                <h2 className="nlp-ws-title">{activeLabel}</h2>
                <span className="nlp-ws-status-badge">Ready for inference</span>
              </div>
              <NLPWorkspace activeTask={activeTask} />
            </div>
          )}
          <div className="nlp-ws-footer-note">
            © 2026 Mohammad Amiri — AI Systems Portfolio
          </div>
        </section>
      </div>
    </div>
  );
}
