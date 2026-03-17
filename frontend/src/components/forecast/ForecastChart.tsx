"use client";

type ForecastChartProps = {
  title: string;
  dates: string[];
  actual: number[];
  predicted: number[];
};

export function ForecastChart({ title, dates, actual, predicted }: ForecastChartProps) {
  if (dates.length === 0) return null;
  const maxVal = Math.max(...actual, ...predicted, 1);
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <h4 className="text-sm font-semibold text-slate-50">{title}</h4>
      <div className="mt-3 flex gap-1 overflow-x-auto pb-2">
        {dates.map((_, i) => (
          <div key={i} className="flex min-w-[24px] flex-col items-center gap-1">
            <div className="flex h-24 w-full flex-col justify-end gap-0.5">
              <div
                className="w-full rounded-t bg-indigo-500/80"
                style={{ height: `${(actual[i] / maxVal) * 80}px` }}
                title={`Actual: ${actual[i]}`}
              />
              <div
                className="w-full rounded-t bg-amber-500/80"
                style={{ height: `${(predicted[i] / maxVal) * 80}px` }}
                title={`Pred: ${predicted[i]}`}
              />
            </div>
            <span className="text-[10px] text-slate-500">{dates[i]?.slice(-5)}</span>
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
