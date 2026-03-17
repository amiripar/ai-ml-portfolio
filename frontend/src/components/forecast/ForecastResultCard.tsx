type ForecastResultCardProps = {
  forecastSales: number | null;
  modelVersion: string | null;
};

export function ForecastResultCard({ forecastSales, modelVersion }: ForecastResultCardProps) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4 sm:p-6">
      <h3 className="text-sm font-semibold text-slate-50">Forecast result</h3>
      {forecastSales != null ? (
        <div className="mt-3 space-y-1">
          <p className="text-[11px] uppercase tracking-wide text-slate-500">Next-day demand</p>
          <p className="text-2xl font-semibold text-slate-50">{forecastSales.toFixed(1)}</p>
          {modelVersion && (
            <p className="text-xs text-slate-400">Model: {modelVersion}</p>
          )}
        </div>
      ) : (
        <p className="mt-2 text-xs text-slate-400">Submit the form to get the predicted next-day demand.</p>
      )}
    </div>
  );
}
