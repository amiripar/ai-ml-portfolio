import Link from "next/link";

const FEATURED = [
  { tags: ["Applied ML", "Regression"], title: "AI Building Estimator", text: "Structured ML workflow that estimates building costs using tabular features, calibrated risk bands, and evaluation-ready artifacts.", chips: ["Risk bands", "Evaluation"], href: "/projects", linkLabel: "Explore system →" },
  { tags: ["RAG", "Document intelligence"], title: "RAG Document Assistant", text: "Document-grounded QA over PDFs with retrieval, reranking, chunk attribution, and source-aware answer generation.", chips: ["Embeddings", "Retrieval", "Grounded answers"], href: "/rag/document-assistant", linkLabel: "Open assistant →" },
  { tags: ["NLP", "LLM workflows"], title: "NLP Systems Showcase", text: "A composable workspace for experimenting with classification, NER, summarization, translation, and QA over realistic text inputs.", chips: ["Text classification", "NER", "QA"], href: "/nlp-systems/showcase", linkLabel: "View showcase →" },
];

export function HomeFeaturedSystems() {
  return (
    <section className="home-section">
      <div className="home-container">
        <p className="eyebrow">Featured systems</p>
        <h2 className="section-title">Representative AI systems</h2>
        <p className="section-text">
          A small sample of end-to-end systems that combine modeling, retrieval, and product-grade presentation.
        </p>
        <div className="grid-3">
          {FEATURED.map((item) => (
            <article key={item.title} className="card">
              <div className="tag-row">
                {item.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <div className="tag-row">
                {item.chips.map((chip) => (
                  <span key={chip} className="chip">{chip}</span>
                ))}
              </div>
              <Link href={item.href} className="card-link">{item.linkLabel}</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
