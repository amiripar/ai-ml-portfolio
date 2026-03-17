const BADGES = [
  /* Backend & API */
  "Python",
  "FastAPI",
  "Pydantic",
  "Uvicorn",
  "REST API",
  /* ML & Data */
  "scikit-learn",
  "pandas",
  "NumPy",
  "joblib",
  "Classification",
  "Regression",
  "Time series",
  "Risk modeling",
  /* NLP & LLM */
  "OpenAI API",
  "OpenAI Embeddings",
  "tiktoken",
  "Text classification",
  "NER",
  "Summarization",
  "Translation",
  "Question Answering",
  /* RAG & Retrieval */
  "FAISS",
  "PyPDF",
  "Vector search",
  "Chunking",
  "Reranking",
  /* Frontend */
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Axios",
  /* Tooling & Infra */
  "Docker",
  "python-dotenv",
  "Metrics & observability",
];

export function HomeTechStack() {
  return (
    <section className="home-section">
      <div className="home-container">
        <p className="eyebrow">Tech stack</p>
        <h2 className="section-title">Technologies used across the portfolio</h2>
        <p className="section-text">
          The focus is on pragmatic, production-ready tools: a small, well-understood stack that supports experimentation, stable deployment, and operational clarity.
        </p>
        <div className="badge-grid">
          {BADGES.map((tech) => (
            <span key={tech} className="badge">{tech}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
