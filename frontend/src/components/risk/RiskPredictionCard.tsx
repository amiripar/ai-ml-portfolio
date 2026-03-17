type RiskPredictionCardProps = {
  riskProbability: number | null;
  riskLevel: string | null;
  topRiskFactors: string[];
  modelVersion?: string;
};

export function RiskPredictionCard({
  riskProbability,
  riskLevel,
  topRiskFactors,
  modelVersion,
}: RiskPredictionCardProps) {
  if (riskProbability == null && topRiskFactors.length === 0) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <p className="text-xs text-slate-500">Submit the form to see prediction and top risk factors.</p>
      </div>
    );
  }

  const levelClass =
    riskLevel === "high"
      ? "bg-rose-500/20 text-rose-300 border-rose-500/40"
      : riskLevel === "medium"
        ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
        : "bg-emerald-500/20 text-emerald-300 border-emerald-500/40";

  return (
    <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/40 p-4 sm:p-6">
      <h4 className="text-sm font-semibold text-slate-50">Prediction result</h4>
      {riskProbability != null && (
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-2xl font-bold text-slate-100">
            {(riskProbability * 100).toFixed(1)}%
          </span>
          <span className={`rounded-md border px-2 py-0.5 text-xs font-medium capitalize ${levelClass}`}>
            {riskLevel ?? "—"} risk
          </span>
        </div>
      )}
      {topRiskFactors.length > 0 && (
        <div>
          <p className="mb-2 text-xs font-medium text-slate-400">Top risk factors</p>
          <ul className="list-inside list-disc space-y-1 text-xs text-slate-300">
            {topRiskFactors.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>
      )}
      {modelVersion && (
        <p className="text-[11px] text-slate-500">Model: {modelVersion}</p>
      )}
    </div>
  );
}
