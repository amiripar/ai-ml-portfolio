type RiskRocChartProps = {
  data: { fpr?: number[]; tpr?: number[] } | null;
};

export function RiskRocChart({ data }: RiskRocChartProps) {
  if (!data || !data.fpr?.length || !data.tpr?.length) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <h4 className="text-sm font-semibold text-slate-50">ROC curve</h4>
        <p className="mt-2 text-xs text-slate-500">Run training to generate ROC data.</p>
      </div>
    );
  }
  const fpr = data.fpr;
  const tpr = data.tpr;
  // SVG y increases downward: use x = FPR*100, y = 100 - TPR*100 so high TPR is at top
  const pts = fpr.map((x, i) => ({ x: x * 100, y: 100 - (tpr[i] ?? 0) * 100 }));
  const pathD = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <h4 className="text-sm font-semibold text-slate-50">ROC curve</h4>
      <div className="mt-3 aspect-square w-full max-w-[280px] overflow-hidden rounded-lg bg-slate-800/60">
        <svg viewBox="0 0 100 100" className="h-full w-full" preserveAspectRatio="none">
          <line x1="0" y1="100" x2="100" y2="0" stroke="currentColor" strokeWidth="0.5" className="text-slate-600" />
          <path
            d={pathD}
            fill="none"
            stroke="rgb(99, 102, 241)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
      <p className="mt-2 text-xs text-slate-500">FPR (x) vs TPR (y); diagonal = random</p>
    </div>
  );
}
