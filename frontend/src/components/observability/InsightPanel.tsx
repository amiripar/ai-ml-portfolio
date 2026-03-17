type InsightPanelProps = {
  topFeatures?: string[];
  title?: string;
};

export function InsightPanel({ topFeatures = [], title = "Key insights" }: InsightPanelProps) {
  if (topFeatures.length === 0) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <h4 className="text-sm font-semibold text-slate-50">{title}</h4>
        <p className="mt-2 text-xs text-slate-500">No insight data available yet.</p>
      </div>
    );
  }
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <h4 className="text-sm font-semibold text-slate-50">{title}</h4>
      <p className="mt-2 text-xs text-slate-400">Top features influencing the model:</p>
      <ul className="mt-2 list-inside list-disc space-y-0.5 text-xs text-slate-300">
        {topFeatures.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </div>
  );
}
