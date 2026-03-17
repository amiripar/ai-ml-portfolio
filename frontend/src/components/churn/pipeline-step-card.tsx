type PipelineStepCardProps = {
  steps: string[];
};

export function PipelineStepCard({ steps }: PipelineStepCardProps) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <ul className="list-inside list-disc space-y-2 text-xs text-slate-300">
        {steps.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ul>
    </div>
  );
}
