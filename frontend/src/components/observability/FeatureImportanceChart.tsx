type FiItem = { feature: string; importance: number };

type FeatureImportanceChartProps = {
  data: FiItem[] | null;
  title?: string;
};

export function FeatureImportanceChart({ data, title = "Feature importance" }: FeatureImportanceChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <h4 className="text-sm font-semibold text-slate-50">{title}</h4>
        <p className="mt-2 text-xs text-slate-500">Artifact not available yet.</p>
      </div>
    );
  }
  const maxImp = Math.max(...data.map((d) => Math.abs(d.importance)), 1e-9);
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <h4 className="text-sm font-semibold text-slate-50">{title}</h4>
      <div className="mt-3 space-y-2">
        {data.slice(0, 12).map((d) => (
          <div key={d.feature} className="flex items-center gap-2">
            <span className="w-36 shrink-0 truncate text-xs text-slate-400">{d.feature}</span>
            <div className="h-3 flex-1 overflow-hidden rounded bg-slate-700">
              <div
                className="h-full rounded bg-indigo-500"
                style={{ width: `${(Math.abs(d.importance) / maxImp) * 100}%` }}
              />
            </div>
            <span className="text-xs text-slate-500">{(d.importance * 100).toFixed(1)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
