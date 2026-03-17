const HIGHLIGHTS = ["Production-grade AI", "Applied ML", "NLP Systems", "RAG Workflows", "System Architecture"];

export function HomeAboutPreview() {
  return (
    <section className="home-section" id="about">
      <div className="home-container">
        <div className="about-card">
          <div>
            <p className="eyebrow">About</p>
            <h2 className="section-title" style={{ fontSize: "clamp(30px, 4vw, 44px)" }}>Mohammad Amiri — AI & ML engineer</h2>
            <p className="section-text" style={{ maxWidth: "760px" }}>
              Focused on building end-to-end AI systems that combine robust modeling, retrieval workflows, and operational clarity. The emphasis across this portfolio is on systems that can be deployed, measured, and improved over time.
            </p>
          </div>
          <div className="about-highlights">
            {HIGHLIGHTS.map((label) => (
              <span key={label} className="badge">{label}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
