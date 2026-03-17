import { ProjectCard } from "./ProjectCard";

const featured = [
  {
    title: "Customer Churn Prediction",
    description:
      "A machine learning classification system predicting customer churn risk using behavioral features and predictive analytics.",
    type: "Classification",
    href: "/ml-systems/churn",
  },
  {
    title: "Inventory Demand Forecasting",
    description:
      "A time-series forecasting system predicting retail product demand using lag features and regression models.",
    type: "Forecasting",
    href: "/ml-systems/forecasting",
  },
  {
    title: "Credit Risk Prediction",
    description:
      "A financial machine learning system estimating borrower default probability using structured credit data.",
    type: "Risk modeling",
    href: "/ml-systems/risk",
  },
  {
    title: "RAG Document Assistant",
    description:
      "A retrieval augmented generation system enabling users to interact with documents using semantic search and language models.",
    type: "RAG",
    href: "/rag-demo",
  },
];

export function FeaturedSystems() {
  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-400">
          Core systems
        </p>
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          Featured systems
        </h2>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((item) => (
          <ProjectCard
            key={item.title}
            title={item.title}
            description={item.description}
            type={item.type}
            href={item.href}
          />
        ))}
      </div>
    </section>
  );
}
