const LAYERS = [
  { title: "Data Layer", text: "Structured and unstructured inputs such as tables, logs, and PDFs prepared into model-ready representations with clear contracts." },
  { title: "Retrieval Layer", text: "Vector stores, metadata filters, and ranking strategies tuned for relevance, latency, and traceability across search and RAG workflows." },
  { title: "Reasoning Layer", text: "Classical models and LLM-based components wired through reusable services that encapsulate prompts, business rules, and safety checks." },
  { title: "Response Layer", text: "Stable response schemas, robust error handling, and UI patterns designed for dependable downstream consumption." },
  { title: "Monitoring Layer", text: "Metrics, drift indicators, evaluation artifacts, and operational dashboards that make regressions visible instead of silent." },
];

export function HomeArchitecture() {
  return (
    <section className="home-section" id="architecture">
      <div className="home-container architecture-wrap">
        <div className="architecture-note">
          <p className="eyebrow">Engineering approach</p>
          <h2 className="section-title" style={{ fontSize: "clamp(28px, 3.5vw, 42px)" }}>How systems are structured</h2>
          <p className="section-text" style={{ maxWidth: "none" }}>
            The portfolio is organized around complete AI systems rather than isolated models, with clear separation between data, retrieval, reasoning, response, and monitoring layers.
          </p>
          <ul>
            <li>Projects are framed as end-to-end systems with explicit inputs, outputs, and operating assumptions.</li>
            <li>Interfaces are kept stable so individual components can evolve without collapsing the entire flow.</li>
            <li>Monitoring and evaluation are treated as first-class design concerns, not afterthoughts.</li>
          </ul>
        </div>
        <div style={{ display: "grid", gap: "14px" }}>
          {LAYERS.map((layer) => (
            <div key={layer.title} className="layer">
              <strong>{layer.title}</strong>
              <p>{layer.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
