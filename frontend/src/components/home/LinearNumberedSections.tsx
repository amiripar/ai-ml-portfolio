import Link from "next/link";

const sections = [
  {
    number: "1.0",
    title: "ML Systems",
    description: "Churn prediction, demand forecasting, and credit risk. Trained models, inference APIs, and evaluation metrics.",
    href: "/ml-systems",
    label: "Open ML Systems →",
  },
  {
    number: "2.0",
    title: "NLP",
    description: "Text classification, NER, summarization, translation, and question answering.",
    href: "/nlp-systems/showcase",
    label: "Open NLP Showcase →",
  },
  {
    number: "3.0",
    title: "RAG",
    description: "Upload documents, semantic search, and LLM-powered Q&A over your data.",
    href: "/rag/document-assistant",
    label: "Open Document Assistant →",
  },
  {
    number: "4.0",
    title: "Observability",
    description: "Model metrics, feature importance, ROC curves, and forecast analysis.",
    href: "/ml-systems/observability",
    label: "Open Dashboard →",
  },
  {
    number: "5.0",
    title: "Projects",
    description: "Curated projects across machine learning, NLP, and applied AI.",
    href: "/projects",
    label: "View Projects →",
  },
];

export function LinearNumberedSections() {
  return (
    <section className="space-y-20 py-12 sm:py-16">
      {sections.map((s) => (
        <div key={s.number} className="grid gap-6 sm:grid-cols-[4rem_1fr] sm:gap-10">
          <div className="flex items-start">
            <span className="text-[13px] font-medium tabular-nums text-zinc-500">{s.number}</span>
          </div>
          <div className="min-w-0 space-y-4">
            <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {s.title}
            </h2>
            <p className="max-w-xl text-[15px] leading-relaxed text-zinc-400">
              {s.description}
            </p>
            <Link
              href={s.href}
              className="inline-flex items-center text-[13px] font-medium text-zinc-300 transition-colors hover:text-white"
            >
              {s.label}
            </Link>
          </div>
        </div>
      ))}
    </section>
  );
}
