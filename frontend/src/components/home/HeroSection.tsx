import Link from "next/link";

export function HeroSection() {
  return (
    <section className="space-y-6 py-6">
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl md:text-5xl">
          AI Systems Engineering Platform
        </h1>
        <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
          Build, analyze, and interact with real-world AI systems including machine learning
          pipelines, forecasting models, financial risk modeling, NLP tools, and intelligent
          assistants.
        </p>
        <p className="max-w-2xl text-xs text-slate-400 sm:text-sm">
          This platform demonstrates end-to-end AI systems, machine learning pipelines,
          interactive inference applications, model observability, and production-style
          engineering.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/ml-systems"
          className="inline-flex items-center justify-center rounded-full bg-indigo-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          Explore AI Systems
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center justify-center rounded-full border border-slate-600 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-100 transition hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          View ML Projects
        </Link>
      </div>
    </section>
  );
}
