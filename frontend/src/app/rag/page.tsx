"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/**
 * Redirect /rag to /rag/document-assistant so the main RAG entry point
 * is the full document assistant (upload, list, status, query, answers, sources).
 */
export default function RagPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/rag/document-assistant");
  }, [router]);
  return (
    <div className="flex min-h-[40vh] items-center justify-center text-slate-400">
      Redirecting to document assistant…
    </div>
  );
}
