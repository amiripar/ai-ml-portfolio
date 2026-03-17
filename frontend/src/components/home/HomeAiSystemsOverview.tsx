const CARDS = [
  { icon: "ML", title: "Machine Learning Systems", text: "Churn, inventory demand, and risk models designed with clear objectives, calibrated outputs, and deployment-ready evaluation artifacts." },
  { icon: "NLP", title: "NLP Systems", text: "Classification, NER, summarization, translation, and QA workflows exposed through consistent service patterns and reusable interfaces." },
  { icon: "RAG", title: "RAG Workflows", text: "PDF ingestion, chunking, embeddings, retrieval, reranking, and grounded answers assembled into an auditable document assistant." },
  { icon: "OBS", title: "Observability", text: "Metrics, confusion matrices, drift signals, and monitoring artifacts used to keep systems interpretable after deployment." },
];

export function HomeAiSystemsOverview() {
  return (
    <section className="home-section" id="systems">
      <div className="home-container">
        <p className="eyebrow">Systems overview</p>
        <h2 className="section-title">AI systems built end to end</h2>
        <p className="section-text">
          A concise view of the core domains covered in this portfolio: supervised ML, NLP tooling, retrieval-augmented generation, and observability for production pipelines.
        </p>
        <div className="grid-4">
          {CARDS.map((card) => (
            <article key={card.title} className="card">
              <div className="card-icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
