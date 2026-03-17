type RiskMetricsPanelProps = {
  metrics: {
    roc_auc?: number;
    precision?: number;
    recall?: number;
    f1?: number;
  } | null;
};

export function RiskMetricsPanel({ metrics }: RiskMetricsPanelProps) {
  if (!metrics) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <h4 className="text-sm font-semibold text-slate-50">Evaluation metrics</h4>
        <p className="mt-2 text-xs text-slate-500">Run training to load metrics.</p>
      </div>
    );
  }
  const items = [
    { label: "ROC-AUC", value: metrics.roc_auc },
    { label: "Precision", value: metrics.precision },
    { label: "Recall", value: metrics.recall },
    { label: "F1", value: metrics.f1 },
  ];
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <h4 className="text-sm font-semibold text-slate-50">Evaluation metrics</h4>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {items.map(({ label, value }) => (
          <div key={label} className="rounded-lg bg-slate-800/60 p-2">
            <p className="text-[11px] text-slate-500">{label}</p>
            <p className="text-sm font-medium text-slate-200">
              {value != null ? (label === "ROC-AUC" ? value.toFixed(3) : value.toFixed(3)) : "—"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
