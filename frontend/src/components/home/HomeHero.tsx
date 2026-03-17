import Link from "next/link";

export function HomeHero() {
  return (
    <section className="hero-section">
      <div className="home-container hero-wrap">
        <div className="hero-card">
          <div className="hero-card-inner">
            <p className="eyebrow">AI Systems Portfolio</p>
            <h1 className="hero-title">Designing and shipping production-grade ML, NLP, and RAG systems.</h1>
            <p className="hero-text">
              This portfolio highlights end-to-end AI work: supervised ML pipelines, document intelligence with retrieval-augmented generation, and observability designed for real operational systems rather than toy demos.
            </p>
            <div className="hero-actions">
              <Link href="/ml-systems" className="btn btn-primary">Explore AI Systems</Link>
              <Link href="/projects" className="btn btn-secondary">View Projects</Link>
              <Link href="/rag/document-assistant" className="btn btn-secondary">Open RAG Assistant</Link>
            </div>
            <div className="hero-metrics">
              <div className="metric">
                <strong>ML</strong>
                <span>Churn, forecasting, risk modeling</span>
              </div>
              <div className="metric">
                <strong>NLP</strong>
                <span>Classification, QA, summarization</span>
              </div>
              <div className="metric">
                <strong>RAG</strong>
                <span>PDF ingestion, retrieval, grounded answers</span>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-side">
          <div className="mini-panel">
            <h4>Systems at a glance</h4>
            <p>Production-oriented AI work organized around reusable services, consistent interfaces, and observable pipelines.</p>
            <div className="mini-stack">
              <span className="chip">ML Systems</span>
              <span className="chip">NLP Tooling</span>
              <span className="chip">RAG Workflows</span>
              <span className="chip">Observability</span>
            </div>
          </div>
          <div className="mini-panel">
            <h4>Featured engineering themes</h4>
            <p>Modeling, retrieval, structured UX, and source-grounded response generation brought together in a single portfolio.</p>
          </div>
          <div className="mini-panel">
            <h4>What this site is built to show</h4>
            <p>That the work goes beyond notebooks: clear architecture, repeatable workflows, and systems that can actually be operated.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
