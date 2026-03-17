const pillars = [
  {
    id: "fig-1",
    title: "Built for purpose",
    description: "Shaped for real ML pipelines, inference APIs, and evaluation workflows.",
  },
  {
    id: "fig-2",
    title: "Powered by real systems",
    description: "Churn, forecasting, risk, NLP, and RAG — not toy demos.",
  },
  {
    id: "fig-3",
    title: "Designed for clarity",
    description: "Observability and structure so you can see how each system works.",
  },
];

export function LinearPillars() {
  return (
    <section className="py-20 sm:py-24">
      <h2 className="mb-4 max-w-3xl text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        A new species of portfolio. Purpose-built for modern engineers with AI systems at its core.
      </h2>
      <p className="mb-14 max-w-2xl text-zinc-400">
        This platform sets a standard for showcasing ML pipelines, NLP tools, RAG assistants, and observability — all in one place.
      </p>
      <div className="grid gap-12 sm:grid-cols-3">
        {pillars.map((p) => (
          <div key={p.id} className="space-y-4">
            <h3 className="text-[15px] font-semibold text-zinc-100">{p.title}</h3>
            <p className="text-sm leading-relaxed text-zinc-500">{p.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
