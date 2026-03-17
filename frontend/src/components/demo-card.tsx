type DemoCardProps = {
  title: string;
  description: string;
  status?: "available" | "coming-soon";
};

export function DemoCard({ title, description, status = "coming-soon" }: DemoCardProps) {
  const statusLabel = status === "available" ? "Live demo" : "Coming soon";

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <div className="space-y-2">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-indigo-400">
          {statusLabel}
        </p>
        <h3 className="text-sm font-semibold text-slate-50 sm:text-base">{title}</h3>
        <p className="text-xs text-slate-300 sm:text-sm">{description}</p>
      </div>
    </article>
  );
}

