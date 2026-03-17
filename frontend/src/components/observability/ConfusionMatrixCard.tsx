type ConfusionMatrixCardProps = {
  data: { tn?: number; fp?: number; fn?: number; tp?: number } | null;
  title?: string;
};

export function ConfusionMatrixCard({ data, title = "Confusion matrix" }: ConfusionMatrixCardProps) {
  if (!data) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <h4 className="text-sm font-semibold text-slate-50">{title}</h4>
        <p className="mt-2 text-xs text-slate-500">Artifact not available yet.</p>
      </div>
    );
  }
  const tn = data.tn ?? 0;
  const fp = data.fp ?? 0;
  const fn = data.fn ?? 0;
  const tp = data.tp ?? 0;
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <h4 className="text-sm font-semibold text-slate-50">{title}</h4>
      <div className="mt-3 grid grid-cols-2 gap-1 text-center text-sm">
        <div className="rounded bg-emerald-900/50 p-3 text-emerald-300">TN: {tn}</div>
        <div className="rounded bg-rose-900/50 p-3 text-rose-300">FP: {fp}</div>
        <div className="rounded bg-rose-900/50 p-3 text-rose-300">FN: {fn}</div>
        <div className="rounded bg-emerald-900/50 p-3 text-emerald-300">TP: {tp}</div>
      </div>
    </div>
  );
}
