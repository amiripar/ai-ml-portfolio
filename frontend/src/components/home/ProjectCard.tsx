import Link from "next/link";

type ProjectCardProps = {
  title: string;
  description: string;
  type: string;
  href: string;
};

export function ProjectCard({ title, description, type, href }: ProjectCardProps) {
  return (
    <Link
      href={href}
      className="flex flex-col rounded-xl border border-slate-800 bg-slate-900/40 p-4 transition hover:border-indigo-500/50 hover:bg-slate-900/70"
    >
      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-indigo-400">{type}</p>
      <h3 className="mt-1 text-sm font-semibold text-slate-100 sm:text-base">{title}</h3>
      <p className="mt-2 flex-1 text-xs text-slate-400">{description}</p>
      <span className="mt-3 inline-flex items-center text-xs font-medium text-indigo-400">
        View system
        <svg className="ml-1 h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </span>
    </Link>
  );
}
