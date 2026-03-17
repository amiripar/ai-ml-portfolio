type ModelSummaryCardProps = {
  name: string;
  type: string;
  slug: string;
  artifactKeys: string[];
  metrics: Record<string, unknown> | null;
  isSelected?: boolean;
  onSelect?: () => void;
};

export function ModelSummaryCard({
  name,
  type,
  slug,
  artifactKeys,
  metrics,
  isSelected,
  onSelect,
}: ModelSummaryCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full rounded-xl border p-4 text-left transition ${
        isSelected
          ? "border-indigo-500 bg-indigo-500/10"
          : "border-slate-800 bg-slate-900/40 hover:border-slate-700"
      }`}
    >
      <h3 className="text-sm font-semibold text-slate-50">{name}</h3>
      <p className="mt-0.5 text-xs text-slate-400">{type}</p>
      <p className="mt-2 text-[10px] uppercase tracking-wider text-slate-500">
        Artifacts: {artifactKeys.length > 0 ? artifactKeys.join(", ") : "none"}
      </p>
      {metrics && (
        <div className="mt-2 flex flex-wrap gap-1">
          {Object.keys(metrics).slice(0, 4).map((k) => (
            <span key={k} className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-400">
              {k}
            </span>
          ))}
        </div>
      )}
    </button>
  );
}
