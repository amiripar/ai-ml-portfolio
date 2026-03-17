'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  clearAllDocuments,
  listDocuments,
  queryRAG,
  uploadDocument,
  type RAGDocumentItem,
  type RAGSourcePreview,
} from '@/services/rag-api';

export default function DocumentAssistantPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [documents, setDocuments] = useState<RAGDocumentItem[]>([]);
  const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>(null);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [sourcePreviews, setSourcePreviews] = useState<RAGSourcePreview[] | null>(null);

  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [clearing, setClearing] = useState(false);
  const [clearError, setClearError] = useState<string | null>(null);
  const [queryLoading, setQueryLoading] = useState(false);
  const [queryError, setQueryError] = useState<string | null>(null);

  const loadDocuments = useCallback(async () => {
    try {
      const list = await listDocuments();
      setDocuments(list);
      if (list.length === 0) setSelectedDocumentId(null);
      else
        setSelectedDocumentId((prev) =>
          prev && list.some((d) => d.document_id === prev) ? prev : list[0].document_id
        );
    } catch {
      setDocuments([]);
      setSelectedDocumentId(null);
    }
  }, []);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  const handleChooseFile = useCallback(() => {
    setUploadError(null);
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;
      if (!file.name.toLowerCase().endsWith('.pdf')) {
        setUploadError('Only PDF files are supported.');
        return;
      }
      setUploading(true);
      setUploadError(null);
      try {
        await uploadDocument(file);
        await loadDocuments();
      } catch (err) {
        setUploadError(err instanceof Error ? err.message : 'Upload failed');
      } finally {
        setUploading(false);
      }
    },
    [loadDocuments]
  );

  const handleClearAll = useCallback(async () => {
    setClearing(true);
    setClearError(null);
    setUploadError(null);
    setQueryError(null);
    setAnswer(null);
    setSourcePreviews(null);
    setQuestion('');
    try {
      await clearAllDocuments();
      await loadDocuments();
      setSelectedDocumentId(null);
    } catch (err) {
      setClearError(err instanceof Error ? err.message : 'Clear failed');
    } finally {
      setClearing(false);
    }
  }, [loadDocuments]);

  const handleSubmitQuestion = useCallback(async () => {
    const q = question.trim();
    if (!q || !selectedDocumentId) return;
    setQueryLoading(true);
    setQueryError(null);
    try {
      const res = await queryRAG(q, selectedDocumentId);
      setAnswer(res.answer);
      setSourcePreviews(res.source_previews ?? null);
    } catch (err) {
      setQueryError(err instanceof Error ? err.message : 'Query failed');
      setAnswer(null);
      setSourcePreviews(null);
    } finally {
      setQueryLoading(false);
    }
  }, [question, selectedDocumentId]);

  const handleReset = useCallback(() => {
    setQuestion('');
    setAnswer(null);
    setSourcePreviews(null);
    setQueryError(null);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const file = e.dataTransfer.files?.[0];
      if (!file) return;
      if (!file.name.toLowerCase().endsWith('.pdf')) {
        setUploadError('Only PDF files are supported.');
        return;
      }
      setUploading(true);
      setUploadError(null);
      uploadDocument(file)
        .then(loadDocuments)
        .catch((err) => setUploadError(err instanceof Error ? err.message : 'Upload failed'))
        .finally(() => setUploading(false));
    },
    [loadDocuments]
  );

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  return (
    <div className="rag-da-page">
      <div className="rda-page-inner">
        <div className="rda-container">
          <section className="rda-hero">
            <div className="rda-hero-card">
              <div className="rda-eyebrow">RAG</div>
              <h1 className="rda-hero-title">Document Assistant</h1>
              <p className="rda-hero-text">
                Upload a PDF and ask questions answered strictly from the document. Responses are grounded in retrieved chunks,
                and sources are shown clearly so the experience feels trustworthy, inspectable, and production-ready rather than just conversational.
              </p>

              <div className="rda-hero-actions">
                <a href="#workspace" className="rda-btn rda-btn-primary">Open RAG Workspace</a>
                <a href="#architecture" className="rda-btn rda-btn-secondary">View System Design</a>
              </div>

              <div className="rda-hero-metrics">
                <div className="rda-metric">
                  <strong>PDF Q&amp;A</strong>
                  <span>Document-grounded question answering</span>
                </div>
                <div className="rda-metric">
                  <strong>Sources</strong>
                  <span>Chunk and page references surfaced in UI</span>
                </div>
                <div className="rda-metric">
                  <strong>RAG</strong>
                  <span>Retrieval first, answer second</span>
                </div>
              </div>
            </div>

            <aside className="rda-hero-side">
              <div className="rda-mini-panel">
                <h4>What makes this page important</h4>
                <p>
                  This is one of the strongest pages in the whole portfolio because it shows document intelligence, grounding, UX design, and applied GenAI system thinking in one place.
                </p>
              </div>

              <div className="rda-mini-panel">
                <h4>Design intent</h4>
                <p>
                  The interface is intentionally structured like a real assistant workspace, not a plain upload form. The user should immediately understand upload, retrieval, answer, and traceability.
                </p>
              </div>

              <div className="rda-mini-panel">
                <h4>Core capabilities</h4>
                <div className="rda-chip-row">
                  <span className="rda-chip">PDF Upload</span>
                  <span className="rda-chip">Chunking</span>
                  <span className="rda-chip">Retrieval</span>
                  <span className="rda-chip">Grounded Answer</span>
                  <span className="rda-chip">Source Traceability</span>
                </div>
              </div>
            </aside>
          </section>

          <section className="rda-layout" id="workspace">
            <div className="rda-panel">
              <div className="rda-eyebrow">Workspace</div>
              <h3>Upload document</h3>
              <p>
                Add a PDF file to build a retrievable document context. The page is designed to make the upload state visible, predictable, and easy to scan.
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,application/pdf"
                className="sr-only"
                aria-hidden
                onChange={handleFileChange}
              />

              <div
                className="rda-upload-zone"
                onDrop={onDrop}
                onDragOver={onDragOver}
              >
                <div className="rda-upload-content">
                  <div className="rda-upload-icon">PDF</div>
                  <h4 className="rda-upload-title">Drop file here or choose file</h4>
                  <p className="rda-upload-subtext">
                    Answers are generated only from indexed document chunks. This interface is optimized for clean upload flow and trustworthy retrieval.
                  </p>

                  <div className="rda-upload-actions" onClick={(e) => e.stopPropagation()}>
                    <button
                      className="rda-btn rda-btn-primary"
                      type="button"
                      onClick={handleChooseFile}
                      disabled={uploading}
                    >
                      {uploading ? 'Uploading…' : 'Choose File'}
                    </button>
                    <button
                      className="rda-btn rda-btn-secondary"
                      type="button"
                      onClick={handleClearAll}
                      disabled={clearing || documents.length === 0}
                    >
                      {clearing ? 'Clearing…' : 'Clear All'}
                    </button>
                  </div>

                  {(uploadError || clearError) && (
                    <p className="rda-upload-error" style={{ marginTop: 10, fontSize: 13, color: '#f87171' }}>
                      {uploadError ?? clearError}
                    </p>
                  )}

                  <div className="rda-upload-actions rda-upload-hints">
                    <span className="rda-upload-hint">PDF only</span>
                    <span className="rda-upload-hint">Chunked for retrieval</span>
                    <span className="rda-upload-hint">Source-aware answers</span>
                  </div>
                </div>
              </div>

              <div className="rda-cards-stack">
                {documents.length === 0 ? (
                  <p className="rda-doc-empty" style={{ color: 'var(--rda-muted)', fontSize: 14, margin: 0 }}>
                    No documents yet. Upload a PDF above.
                  </p>
                ) : (
                  documents.map((doc) => (
                    <div key={doc.document_id} className="rda-doc-card">
                      <div className="rda-doc-top">
                        <div>
                          <div className="rda-doc-name">{doc.file_name}</div>
                          <div className="rda-doc-meta">
                            {doc.processing_status === 'completed'
                              ? 'Indexed successfully and available for question answering'
                              : doc.processing_status === 'processing'
                                ? 'Processing…'
                                : doc.error_message ?? doc.processing_status}
                          </div>
                        </div>
                        <span
                          className={
                            doc.processing_status === 'completed'
                              ? 'rda-status-pill rda-status-complete'
                              : 'rda-status-pill rda-status-empty'
                          }
                        >
                          {doc.processing_status === 'completed'
                            ? `Completed · ${doc.chunk_count} chunks`
                            : doc.processing_status}
                        </span>
                      </div>

                      <div className="rda-doc-tags">
                        <span className="rda-doc-tag">PDF</span>
                        <span className="rda-doc-tag">{doc.processing_status === 'completed' ? 'Indexed' : 'Processing'}</span>
                        {doc.processing_status === 'completed' && (
                          <span className="rda-doc-tag">Ready for retrieval</span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="rda-ask-panel">
              <div className="rda-panel">
                <div className="rda-eyebrow">Question interface</div>
                <h3>Ask a question about the document</h3>
                <p>
                  Questions should be answered only from retrieved document evidence. This layout makes the ask-answer-source flow feel deliberate and professional.
                </p>

                <div className="rda-question-card">
                  <h4>Question</h4>

                  <div className="rda-field">
                    <label htmlFor="doc-select">Document</label>
                    <select
                      id="doc-select"
                      className="rda-select"
                      value={selectedDocumentId ?? ''}
                      onChange={(e) => setSelectedDocumentId(e.target.value || null)}
                      disabled={documents.length === 0}
                    >
                      <option value="">{documents.length === 0 ? 'No document' : 'Select document…'}</option>
                      {documents.map((doc) => (
                        <option key={doc.document_id} value={doc.document_id}>
                          {doc.file_name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="rda-field" style={{ marginTop: 14 }}>
                    <label htmlFor="question">Ask a question based on the document content</label>
                    <textarea
                      id="question"
                      className="rda-textarea"
                      placeholder="Ask a question based on the document content..."
                      rows={5}
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      disabled={!selectedDocumentId}
                    />
                  </div>

                  <div className="rda-question-actions">
                    <button
                      className="rda-btn rda-btn-primary"
                      type="button"
                      onClick={handleSubmitQuestion}
                      disabled={!question.trim() || !selectedDocumentId || queryLoading}
                    >
                      {queryLoading ? 'Loading…' : 'Submit Question'}
                    </button>
                    <button
                      className="rda-btn rda-btn-secondary"
                      type="button"
                      onClick={handleReset}
                    >
                      Reset
                    </button>
                  </div>
                </div>

                {queryError && (
                  <p className="rda-query-error" style={{ fontSize: 14, color: '#f87171', margin: 0 }}>
                    {queryError}
                  </p>
                )}

                <div className="rda-answer-card">
                  <h4>Answer</h4>

                  <div className="rda-answer-demo">
                    <span className="rda-answer-badge">Grounded answer mode</span>
                    {queryLoading ? (
                      <div className="rda-answer-placeholder">Loading answer…</div>
                    ) : answer !== null ? (
                      <div className="rda-answer-body">{answer}</div>
                    ) : (
                      <div className="rda-answer-placeholder">
                        Ask a question to see an answer grounded in the document.
                      </div>
                    )}
                  </div>
                </div>

                <div className="rda-source-card">
                  <h4>Sources</h4>
                  {sourcePreviews && sourcePreviews.length > 0 ? (
                    <div className="rda-sources-list">
                      {sourcePreviews.map((src, i) => (
                        <div key={i} className="rda-source-item">
                          <strong>Chunk · page {src.page_number}</strong>
                          <span>{src.text}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p style={{ margin: 0, color: 'var(--rda-muted)', fontSize: 15 }}>
                      No sources to display for this answer.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </section>

          <section className="rda-section">
            <div className="rda-panel">
              <div className="rda-eyebrow">RAG system view</div>
              <h3>How this experience is meant to feel</h3>
              <p>
                A strong RAG page should communicate that the assistant is not inventing answers from memory. The interface should visually reinforce that retrieval, grounding, and evidence come first.
              </p>

              <div className="rda-system-grid">
                <div className="rda-system-box">
                  <strong>Upload Layer</strong>
                  <span>Users add PDFs through a clear drag-and-drop or file selection workflow.</span>
                </div>

                <div className="rda-system-box">
                  <strong>Indexing Layer</strong>
                  <span>The document is chunked and embedded so the system can retrieve relevant text at query time.</span>
                </div>

                <div className="rda-system-box">
                  <strong>Answer Layer</strong>
                  <span>The assistant builds a response only from retrieved chunks rather than unrestricted model memory.</span>
                </div>

                <div className="rda-system-box">
                  <strong>Source Layer</strong>
                  <span>Page and chunk references make answers inspectable and improve trust in the system.</span>
                </div>
              </div>
            </div>
          </section>

          <section className="rda-section" id="architecture">
            <div className="rda-panel">
              <div className="rda-eyebrow">Architecture</div>
              <h3>Document assistant pipeline</h3>
              <p>
                The design below is intentionally aligned with real RAG system architecture. The portfolio value comes from showing not only the interface, but also the reasoning behind how the system works.
              </p>

              <div className="rda-arch-grid">
                <div className="rda-arch-step">
                  <strong>1. Document ingestion</strong>
                  <span>Upload PDF, extract text, clean the content, and preserve metadata such as page references and document identity.</span>
                </div>

                <div className="rda-arch-step">
                  <strong>2. Chunking and embedding</strong>
                  <span>Split the document into retrieval-friendly chunks, generate embeddings, and save them into a vector index.</span>
                </div>

                <div className="rda-arch-step">
                  <strong>3. Retrieval workflow</strong>
                  <span>When the user asks a question, retrieve the most relevant chunks from the indexed document instead of scanning raw text every time.</span>
                </div>

                <div className="rda-arch-step">
                  <strong>4. Grounded generation</strong>
                  <span>Pass only the retrieved evidence into the answer prompt so the response remains anchored to document content.</span>
                </div>

                <div className="rda-arch-step">
                  <strong>5. Source attribution</strong>
                  <span>Return cited chunks and page references in the UI so the answer remains auditable and trustworthy.</span>
                </div>
              </div>
            </div>
          </section>

          <footer className="rda-footer">
            © 2026 Mohammad Amiri — AI Systems Portfolio
          </footer>
        </div>
      </div>
    </div>
  );
}
