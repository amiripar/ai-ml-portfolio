type ChurnHeroProps = {
  title: string;
  summary: string;
  category: string;
  businessRelevance: string;
  stackSummary: string;
};

export function ChurnHero({
  title,
  summary,
  category,
  businessRelevance,
  stackSummary,
}: ChurnHeroProps) {
  return (
    <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-400">
        {category}
      </p>
      <h1 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">{title}</h1>
      <p className="max-w-2xl text-sm leading-relaxed text-slate-300">{summary}</p>
      <p className="text-sm text-slate-400">{businessRelevance}</p>
      <div className="flex flex-wrap gap-2">
        {stackSummary.split(", ").map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-slate-700 bg-slate-800/60 px-2 py-0.5 text-xs text-slate-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </section>
  );
}
