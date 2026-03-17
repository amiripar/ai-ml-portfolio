"use client";

import { useCallback, useState } from "react";

export interface DocumentUploadProps {
  onUpload: (documentId: string, fileName: string) => void;
  disabled?: boolean;
}

export function DocumentUpload({ onUpload, disabled }: DocumentUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [drag, setDrag] = useState(false);

  const doUpload = useCallback(
    async (file: File) => {
      if (!file.name.toLowerCase().endsWith(".pdf")) {
        setError("Only PDF files are allowed.");
        return;
      }
      setError(null);
      setUploading(true);
      try {
        const { uploadDocument } = await import("@/services/rag-api");
        const res = await uploadDocument(file);
        onUpload(res.document_id, res.file_name ?? file.name);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Upload failed.");
      } finally {
        setUploading(false);
      }
    },
    [onUpload]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDrag(false);
      if (disabled || uploading) return;
      const file = e.dataTransfer.files?.[0];
      if (file) doUpload(file);
    },
    [disabled, uploading, doUpload]
  );

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDrag(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDrag(false);
  }, []);

  const onFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) doUpload(file);
      e.target.value = "";
    },
    [doUpload]
  );

  return (
    <div className="space-y-2">
      <label className="text-xs font-medium text-slate-200">Upload document (PDF)</label>
      <div
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        className={`
          flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-6 text-center transition
          ${drag ? "border-indigo-500 bg-indigo-500/10" : "border-slate-700 bg-slate-900/60"}
          ${disabled || uploading ? "cursor-not-allowed opacity-60" : "cursor-pointer"}
        `}
      >
        <input
          type="file"
          accept=".pdf,application/pdf"
          onChange={onFileChange}
          disabled={disabled || uploading}
          className="sr-only"
          id="rag-upload"
        />
        <label htmlFor="rag-upload" className="cursor-pointer text-sm text-slate-300">
          {uploading ? (
            <span className="text-amber-400">Uploading and processing…</span>
          ) : (
            <>Drop file here or <span className="text-indigo-400">choose file</span></>
          )}
        </label>
        <p className="mt-1 text-[11px] text-slate-500">PDF only</p>
      </div>
      {error && (
        <p className="text-xs text-red-400">{error}</p>
      )}
    </div>
  );
}
