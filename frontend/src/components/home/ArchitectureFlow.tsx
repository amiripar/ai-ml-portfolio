const steps = [
  "Training Pipelines",
  "Model Artifacts",
  "Backend APIs",
  "Interactive Applications",
  "Observability Dashboard",
];

export function ArchitectureFlow() {
  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-400">
          Technical design
        </p>
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          Platform architecture
        </h2>
        <p className="max-w-2xl text-sm text-slate-400">
          Each AI system on this platform follows a consistent architecture: offline ML training
          pipelines produce saved model artifacts; backend inference APIs serve predictions;
          interactive frontend applications let users run demos; and observability tools expose
          metrics and evaluation artifacts.
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-2 text-sm">
        {steps.map((label, i) => (
          <span key={label} className="flex items-center gap-2">
            <span className="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 font-medium text-slate-200">
              {label}
            </span>
            {i < steps.length - 1 ? (
              <span className="text-slate-500" aria-hidden>
                →
              </span>
            ) : null}
          </span>
        ))}
      </div>
    </section>
  );
}
