type MetricsPanelProps = {
  metrics: Record<string, unknown> | null;
  title?: string;
};

export function MetricsPanel({ metrics, title = "Evaluation metrics" }: MetricsPanelProps) {
  if (!metrics || Object.keys(metrics).length === 0) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <h4 className="text-sm font-semibold text-slate-50">{title}</h4>
        <p className="mt-2 text-xs text-slate-500">Artifact not available yet.</p>
      </div>
    );
  }
  const entries = Object.entries(metrics).map(([k, v]) => ({
    key: k,
    value: typeof v === "number" ? (v as number).toFixed(4) : String(v),
  }));
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <h4 className="text-sm font-semibold text-slate-50">{title}</h4>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {entries.map(({ key, value }) => (
          <div key={key} className="flex justify-between rounded bg-slate-800/50 px-3 py-2">
            <span className="text-xs text-slate-400">{key}</span>
            <span className="text-xs font-mono text-slate-200">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
