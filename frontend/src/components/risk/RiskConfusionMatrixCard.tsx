type RiskConfusionMatrixCardProps = {
  data: { tn?: number; fp?: number; fn?: number; tp?: number } | null;
};

export function RiskConfusionMatrixCard({ data }: RiskConfusionMatrixCardProps) {
  if (!data) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <h4 className="text-sm font-semibold text-slate-50">Confusion matrix</h4>
        <p className="mt-2 text-xs text-slate-500">Run training to generate artifact.</p>
      </div>
    );
  }
  const tn = data.tn ?? 0;
  const fp = data.fp ?? 0;
  const fn = data.fn ?? 0;
  const tp = data.tp ?? 0;
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <h4 className="text-sm font-semibold text-slate-50">Confusion matrix</h4>
      <div className="mt-3 grid grid-cols-2 gap-2 text-center">
        <div className="rounded-lg bg-emerald-900/40 p-3 text-emerald-300">
          <p className="text-[11px] text-slate-400">TN</p>
          <p className="text-lg font-semibold">{tn}</p>
        </div>
        <div className="rounded-lg bg-rose-900/40 p-3 text-rose-300">
          <p className="text-[11px] text-slate-400">FP</p>
          <p className="text-lg font-semibold">{fp}</p>
        </div>
        <div className="rounded-lg bg-rose-900/40 p-3 text-rose-300">
          <p className="text-[11px] text-slate-400">FN</p>
          <p className="text-lg font-semibold">{fn}</p>
        </div>
        <div className="rounded-lg bg-emerald-900/40 p-3 text-emerald-300">
          <p className="text-[11px] text-slate-400">TP</p>
          <p className="text-lg font-semibold">{tp}</p>
        </div>
      </div>
    </div>
  );
}
