export function DifferentiationSection() {
  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-400">
          What makes it different
        </p>
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          Why this platform is different
        </h2>
      </header>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-slate-200">This platform demonstrates</h3>
          <ul className="list-inside list-disc space-y-1 text-sm text-slate-400">
            <li>Real machine learning pipelines</li>
            <li>Artifact-driven evaluation</li>
            <li>Interactive inference tools</li>
            <li>Observability of model performance</li>
            <li>Multiple AI domains (ML, NLP, RAG, CV)</li>
          </ul>
        </div>
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-slate-200">This platform is not</h3>
          <ul className="list-inside list-disc space-y-1 text-sm text-slate-400">
            <li>A static project portfolio</li>
            <li>A notebook collection</li>
            <li>A toy AI demo</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
