import Link from "next/link";

export function ObservabilityIntro() {
  return (
    <section className="space-y-6 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
      <header className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-400">
          Model evaluation
        </p>
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          ML Observability
        </h2>
        <p className="max-w-2xl text-sm text-slate-400">
          The platform includes a model observability dashboard so you can inspect model metrics,
          evaluation artifacts, feature importance, and forecast analysis for each trained system.
        </p>
      </header>
      <Link
        href="/ml-systems/observability"
        className="inline-flex items-center rounded-full bg-indigo-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
      >
        Open observability dashboard
      </Link>
    </section>
  );
}
