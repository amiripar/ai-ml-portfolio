import Link from "next/link";

export function LinearCta() {
  return (
    <section className="border-t border-zinc-800/80 py-20 sm:py-24">
      <h2 className="mb-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        Built for the future. Available today.
      </h2>
      <p className="mb-8 max-w-xl text-zinc-400">
        Run the full platform locally or explore each system. Resume and contact links below.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/ml-systems"
          className="inline-flex items-center justify-center rounded-lg bg-white px-5 py-2.5 text-[13px] font-medium text-zinc-900 transition-opacity hover:opacity-90"
        >
          Explore demos
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center justify-center rounded-lg border border-zinc-600 px-5 py-2.5 text-[13px] font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-white/5"
        >
          View projects
        </Link>
        <Link
          href="/resume"
          className="inline-flex items-center justify-center rounded-lg border border-zinc-600 px-5 py-2.5 text-[13px] font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-white/5"
        >
          Resume
        </Link>
      </div>
    </section>
  );
}
