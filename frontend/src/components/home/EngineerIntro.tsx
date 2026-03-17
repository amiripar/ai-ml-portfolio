import Link from "next/link";

export function EngineerIntro() {
  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-400">
          About
        </p>
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          About the engineer
        </h2>
        <p className="max-w-2xl text-sm text-slate-400">
          This platform is built by an engineer with expertise in AI engineering, machine learning
          systems, data-driven applications, and model evaluation and deployment.
        </p>
      </header>
      <div className="flex flex-wrap gap-3">
        <Link
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-full border border-slate-600 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-100 transition hover:bg-slate-700"
        >
          GitHub
        </Link>
        <Link
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-full border border-slate-600 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-100 transition hover:bg-slate-700"
        >
          LinkedIn
        </Link>
        <Link
          href="/resume"
          className="inline-flex items-center rounded-full border border-slate-600 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-100 transition hover:bg-slate-700"
        >
          Resume
        </Link>
      </div>
    </section>
  );
}
