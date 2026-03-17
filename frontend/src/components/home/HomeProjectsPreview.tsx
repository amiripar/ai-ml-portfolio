import Link from "next/link";

const PROJECTS = [
  { tag: "Applied ML", title: "AI Building Estimator", text: "Cost estimation system for building projects with explainable risk bands and evaluation artifacts.", href: "/projects", linkLabel: "Read case study →" },
  { tag: "ML system", title: "Customer Churn Prediction", text: "End-to-end churn pipeline with engineered features, probabilistic outputs, and observability-ready metrics.", href: "/ml-systems/churn", linkLabel: "See details →" },
  { tag: "Forecasting", title: "Inventory Demand Forecasting", text: "Multi-horizon demand forecasts designed to support inventory planning and scenario analysis.", href: "/ml-systems/forecasting", linkLabel: "Explore project →" },
  { tag: "Risk modeling", title: "Pension Risk Modeling", text: "Structured risk estimates for pension portfolios with ROC/PR curves, confusion matrices, and calibrated evaluation views.", href: "/ml-systems/risk", linkLabel: "View project →" },
  { tag: "NLP", title: "NLP Pipeline Showcase", text: "Composable workflows for classification, summarization, translation, and question answering.", href: "/nlp-systems/showcase", linkLabel: "Open showcase →" },
  { tag: "RAG", title: "RAG Document Assistant", text: "Document-grounded QA over PDFs with retrieval, reranking, citation visibility, and answer traceability.", href: "/rag/document-assistant", linkLabel: "Try demo →" },
];

export function HomeProjectsPreview() {
  return (
    <section className="home-section" id="projects">
      <div className="home-container">
        <p className="eyebrow">Selected projects</p>
        <h2 className="section-title">Project depth across ML, NLP, and document intelligence</h2>
        <p className="section-text">
          A subset of projects highlighting supervised learning, document-grounded retrieval, and NLP tooling built with end-to-end thinking.
        </p>
        <div className="grid-3">
          {PROJECTS.map((item) => (
            <article key={item.title} className="card">
              <div className="tag-row">
                <span className="tag">{item.tag}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <Link href={item.href} className="card-link">{item.linkLabel}</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
