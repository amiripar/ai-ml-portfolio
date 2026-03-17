import Link from "next/link";

export function HomeFinalCta() {
  return (
    <section className="home-section" id="resume">
      <div className="home-container">
        <div className="final-cta">
          <p className="eyebrow">Continue into the systems</p>
          <h2 className="section-title" style={{ fontSize: "clamp(30px, 4vw, 48px)" }}>Explore the portfolio like a product, not a document.</h2>
          <p className="section-text">
            Review the ML systems, open the RAG document assistant, browse selected projects, or continue to the resume and contact paths. Each page is designed to show how the components fit together.
          </p>
          <div className="final-cta-actions">
            <Link href="/ml-systems" className="btn btn-primary">Explore ML Systems</Link>
            <Link href="/rag/document-assistant" className="btn btn-secondary">Open RAG Assistant</Link>
            <Link href="/projects" className="btn btn-secondary">Browse Projects</Link>
            <Link href="/resume" className="btn btn-secondary">View Resume</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
