type ProjectCardProps = {
  title: string;
  category: string;
  summary: string;
  tags?: string[];
};

export function ProjectCard({ title, category, summary, tags }: ProjectCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/40 p-4 transition hover:border-indigo-500/60 hover:bg-slate-900/80">
      <div className="space-y-2">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-indigo-400">
          {category}
        </p>
        <h3 className="text-sm font-semibold text-slate-50 sm:text-base">{title}</h3>
        <p className="text-xs text-slate-300 sm:text-sm">{summary}</p>
      </div>
      {tags && tags.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-slate-200"
            >
              {tag}
            </span>
          ))}
        </div>
      ) : null}
    </article>
  );
}

