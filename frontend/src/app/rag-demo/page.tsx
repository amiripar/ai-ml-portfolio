"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { InfoPanel } from "@/components/info-panel";
import { SectionHeader } from "@/components/section-header";

type RagUiState = "empty" | "loading" | "error" | "ready";

export default function RagDemoPage() {
  const [uiState, setUiState] = useState<RagUiState>("empty");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleZoneClick = () => fileInputRef.current?.click();
  const handleFileChange = () => {
    // This page is demo only; real upload happens in RAG Assistant
    fileInputRef.current?.value && (fileInputRef.current.value = "");
  };

  return (
    <div className="flex w-full flex-col gap-8">
      <SectionHeader
        eyebrow="RAG"
        title="RAG document assistant"
        description="UI scaffold for a Retrieval-Augmented Generation assistant that answers questions over uploaded documents."
      />

      <div className="grid gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.6fr)]">
        <section className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
          <h3 className="text-sm font-semibold text-slate-50 sm:text-base">Upload & question</h3>

          <div className="space-y-3">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-slate-200">
                Documents
                <span className="ml-1 text-[11px] font-normal text-slate-400">
                  (demo only)
                </span>
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,application/pdf"
                className="sr-only"
                aria-hidden
                onChange={handleFileChange}
              />
              <div
                role="button"
                tabIndex={0}
                onClick={handleZoneClick}
                onKeyDown={(e) => e.key === "Enter" && handleZoneClick()}
                className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-700 bg-slate-900/60 px-4 py-6 text-center text-xs text-slate-400 cursor-pointer hover:border-slate-600 hover:bg-slate-800/50 transition"
              >
                <p>Drop file here or click the area.</p>
                <p className="mt-2">
                  <span className="rounded-lg bg-indigo-500/20 px-3 py-1.5 text-indigo-300 font-medium">
                    Choose PDF file
                  </span>
                </p>
                <p className="mt-2 text-[11px] text-slate-500">
                  Real upload is not done on this page. Use{" "}
                  <Link href="/rag/document-assistant" className="text-indigo-400 underline hover:no-underline">
                    RAG Assistant
                  </Link>{" "}
                  to upload and ask questions.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-200">Question</label>
              <textarea
                rows={3}
                className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-slate-100 outline-none transition focus:border-indigo-500"
                placeholder="Ask a question about your documents..."
              />
            </div>

            <div className="space-y-1.5">
              <p className="text-[11px] text-slate-500">
                Buttons below only simulate UI states (no backend):
              </p>
              <div className="flex flex-wrap gap-2 text-[11px]">
                <button
                  type="button"
                  className="rounded-full bg-indigo-500 px-4 py-1.5 font-semibold text-white transition hover:bg-indigo-400"
                  onClick={() => setUiState("loading")}
                  title="Simulate loading"
                >
                  Simulate loading
                </button>
                <button
                  type="button"
                  className="rounded-full bg-slate-800 px-4 py-1.5 font-semibold text-slate-100 transition hover:bg-slate-700"
                  onClick={() => setUiState("ready")}
                  title="Simulate ready response"
                >
                  Simulate response
                </button>
                <button
                  type="button"
                  className="rounded-full bg-red-500/20 px-4 py-1.5 font-semibold text-red-300 transition hover:bg-red-500/30"
                  onClick={() => setUiState("error")}
                  title="Simulate error"
                >
                  Simulate error
                </button>
                <button
                  type="button"
                  className="rounded-full bg-slate-900 px-4 py-1.5 font-semibold text-slate-200 transition hover:bg-slate-800"
                  onClick={() => setUiState("empty")}
                  title="Reset to empty"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
          <h3 className="text-sm font-semibold text-slate-50 sm:text-base">Answer & context</h3>

          {uiState === "empty" && (
            <p className="text-xs text-slate-400 sm:text-sm">
              Upload one or more documents and ask a question to see how a RAG assistant could
              respond, including referenced document chunks and reasoning steps. This is currently a
              UI-only placeholder.
            </p>
          )}

          {uiState === "loading" && (
            <div className="space-y-3">
              <p className="text-xs text-slate-400 sm:text-sm">
                Running retrieval and generation over the uploaded documents…
              </p>
              <div className="h-16 animate-pulse rounded-lg bg-slate-800/60" />
              <div className="space-y-2">
                <div className="h-10 animate-pulse rounded-lg bg-slate-800/60" />
                <div className="h-10 animate-pulse rounded-lg bg-slate-800/60" />
              </div>
            </div>
          )}

          {uiState === "error" && (
            <div className="space-y-2 rounded-lg border border-red-500/40 bg-red-950/40 p-3 text-xs text-red-200 sm:text-sm">
              <p className="font-semibold">Something went wrong.</p>
              <p>
                In a real deployment this could represent an error from the retriever, vector
                store, or LLM. For now, this state is simulated for UI testing.
              </p>
            </div>
          )}

          {uiState === "ready" && (
            <div className="space-y-4">
              <InfoPanel title="Sample answer">
                <p>
                  This is a placeholder answer illustrating how a RAG assistant could ground its
                  response in retrieved document snippets while providing a concise summary.
                </p>
              </InfoPanel>

              <InfoPanel title="Retrieved document chunks">
                <ul className="space-y-2 text-xs text-slate-300 sm:text-sm">
                  <li className="rounded-md bg-slate-900/80 p-2">
                    <span className="font-medium text-slate-100">Chunk 1 ·</span>{" "}
                    Placeholder excerpt showing how supporting evidence might be presented.
                  </li>
                  <li className="rounded-md bg-slate-900/80 p-2">
                    <span className="font-medium text-slate-100">Chunk 2 ·</span>{" "}
                    Another snippet illustrating multi-document retrieval.
                  </li>
                </ul>
              </InfoPanel>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

