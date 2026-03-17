type ArchitectureFlowProps = {
  steps: string[];
};

export function ArchitectureFlow({ steps }: ArchitectureFlowProps) {
  return (
    <div className="space-y-2">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600/20 text-xs font-semibold text-indigo-300">
            {i + 1}
          </span>
          <span className="text-sm text-slate-300">{step}</span>
          {i < steps.length - 1 && (
            <span className="ml-2 text-slate-600">→</span>
          )}
        </div>
      ))}
    </div>
  );
}
