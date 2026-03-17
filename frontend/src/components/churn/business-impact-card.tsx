type BusinessImpactCardProps = {
  items: string[];
};

export function BusinessImpactCard({ items }: BusinessImpactCardProps) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <ul className="list-inside list-disc space-y-2 text-xs text-slate-300">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
