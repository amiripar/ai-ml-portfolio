type ForecastSeriesChartProps = {
  dates: string[];
  actual: number[];
  predicted: number[];
  title?: string;
};

export function ForecastSeriesChart({
  dates,
  actual,
  predicted,
  title = "Forecast vs actual",
}: ForecastSeriesChartProps) {
  if (!dates?.length || !actual?.length || !predicted?.length) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <h4 className="text-sm font-semibold text-slate-50">{title}</h4>
        <p className="mt-2 text-xs text-slate-500">Artifact not available yet.</p>
      </div>
    );
  }
  const maxVal = Math.max(...actual, ...predicted, 1);
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <h4 className="text-sm font-semibold text-slate-50">{title}</h4>
      <div className="mt-3 flex gap-1 overflow-x-auto pb-2">
        {dates.slice(0, 30).map((d, i) => (
          <div key={d} className="flex min-w-[20px] flex-col items-center gap-0.5">
            <div className="flex h-20 w-full flex-col justify-end gap-0.5">
              <div
                className="w-full rounded-t bg-indigo-500/80"
                style={{ height: `${(actual[i] / maxVal) * 64}px` }}
              />
              <div
                className="w-full rounded-t bg-amber-500/80"
                style={{ height: `${(predicted[i] / maxVal) * 64}px` }}
              />
            </div>
            <span className="text-[9px] text-slate-500">{d.slice(-5)}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-4 text-xs text-slate-400">
        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded bg-indigo-500" /> Actual</span>
        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded bg-amber-500" /> Predicted</span>
      </div>
    </div>
  );
}
