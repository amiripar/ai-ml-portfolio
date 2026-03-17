import { ProjectCard } from "./ProjectCard";

type SystemItem = {
  title: string;
  description: string;
  href: string;
};

type Category = {
  title: string;
  systems: SystemItem[];
};

const categories: Category[] = [
  {
    title: "Machine Learning Systems",
    systems: [
      {
        title: "Customer Churn Prediction",
        description: "Classification pipeline for churn risk with observability.",
        href: "/ml-systems/churn",
      },
      {
        title: "Inventory Demand Forecasting",
        description: "Time-series demand forecasting with evaluation metrics.",
        href: "/ml-systems/forecasting",
      },
      {
        title: "Credit Risk Prediction",
        description: "Financial ML system for default probability estimation.",
        href: "/ml-systems/risk",
      },
    ],
  },
  {
    title: "NLP Systems",
    systems: [
      {
        title: "NLP Showcase",
        description: "Text classification, NER, summarization, translation, QA.",
        href: "/nlp-systems/showcase",
      },
    ],
  },
  {
    title: "RAG Systems",
    systems: [
      {
        title: "RAG Document Assistant",
        description: "Semantic search and LLM Q&A over uploaded documents.",
        href: "/rag-demo",
      },
    ],
  },
  {
    title: "Computer Vision Systems",
    systems: [
      {
        title: "AI Building Estimator",
        description: "Applied computer vision for building estimation.",
        href: "/projects",
      },
    ],
  },
  {
    title: "Observability",
    systems: [
      {
        title: "ML Observability Dashboard",
        description: "Model metrics, artifacts, feature importance, forecast analysis.",
        href: "/ml-systems/observability",
      },
    ],
  },
];

export function SystemCategorySection() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-400">
          Full catalog
        </p>
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          Systems overview
        </h2>
        <p className="max-w-2xl text-sm text-slate-400">
          All AI systems on the platform, grouped by domain.
        </p>
      </header>

      <div className="space-y-8">
        {categories.map((cat) => (
          <div key={cat.title} className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
              {cat.title}
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cat.systems.map((sys) => (
                <ProjectCard
                  key={sys.title}
                  title={sys.title}
                  description={sys.description}
                  type={cat.title}
                  href={sys.href}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
