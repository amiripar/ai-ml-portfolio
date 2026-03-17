type ArtifactMetadataCardProps = {
  slug: string;
  name: string;
  type: string;
  artifactAvailable: string[];
  artifactKeys?: string[];
};

export function ArtifactMetadataCard({
  slug,
  name,
  type,
  artifactAvailable,
  artifactKeys = [],
}: ArtifactMetadataCardProps) {
  const allKeys = [...new Set([...artifactAvailable, ...artifactKeys])];
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <h4 className="text-sm font-semibold text-slate-50">Model metadata</h4>
      <dl className="mt-3 space-y-1.5 text-xs">
        <div className="flex justify-between">
          <dt className="text-slate-500">Slug</dt>
          <dd className="text-slate-200">{slug}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-slate-500">Name</dt>
          <dd className="text-slate-200">{name}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-slate-500">Type</dt>
          <dd className="text-slate-200">{type}</dd>
        </div>
        <div className="flex flex-col gap-0.5">
          <dt className="text-slate-500">Artifact availability</dt>
          <dd className="flex flex-wrap gap-1">
            {allKeys.length > 0 ? (
              allKeys.map((k) => (
                <span key={k} className="rounded bg-slate-800 px-1.5 py-0.5 text-slate-300">
                  {k}
                </span>
              ))
            ) : (
              <span className="text-slate-500">None</span>
            )}
          </dd>
        </div>
      </dl>
    </div>
  );
}
