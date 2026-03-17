type FeatureGroup = { name: string; description?: string; examples?: string };

type FeatureGroupPanelProps = {
  groups: FeatureGroup[];
};

export function FeatureGroupPanel({ groups }: FeatureGroupPanelProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {groups.map((g) => (
        <div
          key={g.name}
          className="rounded-xl border border-slate-800 bg-slate-900/40 p-4"
        >
          <h4 className="text-sm font-semibold text-slate-50">{g.name}</h4>
          {g.description != null && <p className="mt-1 text-xs text-slate-400">{g.description}</p>}
          {g.examples != null && (
            <p className="mt-1 text-xs text-slate-500">e.g. {g.examples}</p>
          )}
        </div>
      ))}
    </div>
  );
}
