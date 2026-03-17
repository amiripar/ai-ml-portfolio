type RocCurveCardProps = {
  data: { fpr?: number[]; tpr?: number[]; thresholds?: number[] } | null;
  title?: string;
};

export function RocCurveCard({ data, title = "ROC curve" }: RocCurveCardProps) {
  if (!data?.fpr?.length || !data?.tpr?.length) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <h4 className="text-sm font-semibold text-slate-50">{title}</h4>
        <p className="mt-2 text-xs text-slate-500">Artifact not available yet.</p>
      </div>
    );
  }
  const fpr = data.fpr as number[];
  const tpr = data.tpr as number[];
  const points = fpr.map((x, i) => ({ x: x * 100, y: (tpr[i] ?? 0) * 100 })).filter((p) => p.x <= 100 && p.y <= 100);
  const pathD = points.length > 0
    ? `M ${points[0].x} ${100 - points[0].y} ` + points.slice(1).map((p) => `L ${p.x} ${100 - p.y}`).join(" ")
    : "";
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <h4 className="text-sm font-semibold text-slate-50">{title}</h4>
      <div className="mt-3 aspect-square max-w-[240px] overflow-hidden rounded-lg border border-slate-700 bg-slate-800/50">
        <svg viewBox="0 0 100 100" className="h-full w-full" preserveAspectRatio="none">
          <line x1="0" y1="100" x2="100" y2="0" stroke="currentColor" strokeWidth="0.5" className="text-slate-600" />
          <path d={pathD} fill="none" stroke="currentColor" strokeWidth="1" className="text-indigo-400" />
        </svg>
      </div>
      <p className="mt-1 text-[10px] text-slate-500">FPR vs TPR (simplified)</p>
    </div>
  );
}
