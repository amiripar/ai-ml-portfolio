import Link from "next/link";

const FEATURES = [
  "PDF ingestion with text extraction and chunking optimized for retrieval.",
  "Embeddings, vector search, and optional reranking to select relevant passages.",
  "Answer generation that keeps citations and source visibility front-and-center.",
  "Frontend workflow designed to feel like a usable product rather than a raw technical demo.",
];

export function HomeRagCta() {
  return (
    <section className="home-section" id="rag">
      <div className="home-container">
        <div className="cta-highlight">
          <div className="cta-highlight-grid">
            <div>
              <p className="eyebrow">RAG demo</p>
              <h2 className="section-title" style={{ fontSize: "clamp(30px, 4vw, 46px)" }}>Document-grounded question answering</h2>
              <p className="section-text" style={{ maxWidth: "none" }}>
                Upload a PDF, let the system ingest and index it, then ask questions that are answered strictly from the document with visible sources and retrieval-backed context.
              </p>
              <div className="hero-actions" style={{ marginTop: 24, marginBottom: 0 }}>
                <Link href="/rag/document-assistant" className="btn btn-primary">Open Document Assistant</Link>
                <Link href="/ml-systems/observability" className="btn btn-secondary">View Architecture</Link>
              </div>
            </div>
            <div className="feature-list">
              {FEATURES.map((line) => (
                <div key={line} className="feature-item">
                  <span className="feature-bullet" />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
