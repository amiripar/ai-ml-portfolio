type ChartPlaceholderCardProps = {
  title: string;
  description?: string;
  children?: React.ReactNode;
};

export function ChartPlaceholderCard({ title, description, children }: ChartPlaceholderCardProps) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <h4 className="text-sm font-semibold text-slate-50">{title}</h4>
      {description != null && (
        <p className="mt-1 text-xs text-slate-400">{description}</p>
      )}
      <div className="mt-4 min-h-[180px] rounded-lg border border-dashed border-slate-700 bg-slate-800/30 flex items-center justify-center">
        {children ?? (
          <p className="text-xs text-slate-500">Chart placeholder — real data will be wired later</p>
        )}
      </div>
    </div>
  );
}
