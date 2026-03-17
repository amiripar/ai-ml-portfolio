type MetricCardProps = {
  name: string;
  value?: string;
  description: string;
};

export function MetricCard({ name, value, description }: MetricCardProps) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">{name}</span>
        {value != null && (
          <span className="text-lg font-mono font-semibold text-slate-50">{value}</span>
        )}
      </div>
      <p className="mt-2 text-xs text-slate-400">{description}</p>
    </div>
  );
}
