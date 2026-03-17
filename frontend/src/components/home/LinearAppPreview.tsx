import Link from "next/link";

const sidebarItems = [
  { href: "/", label: "Home" },
  { href: "/ml-systems", label: "ML Systems" },
  { href: "/rag/document-assistant", label: "RAG" },
  { href: "/ml-systems/observability", label: "Observability" },
];

export function LinearAppPreview() {
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-0 overflow-hidden">
      <div className="flex min-h-[280px]">
        <aside className="w-[200px] shrink-0 border-r border-zinc-800 bg-zinc-900/80 p-3">
          <div className="mb-4 px-2">
            <span className="text-[13px] font-medium text-white">Portfolio</span>
          </div>
          <nav className="space-y-0.5">
            {sidebarItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-md px-2 py-2 text-[13px] text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <div className="flex-1 p-4">
          <div className="rounded-lg border border-zinc-700/80 bg-zinc-800/40 p-4">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-white">RAG Document Assistant</h3>
              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-medium text-emerald-400">
                Ready
              </span>
            </div>
            <p className="mb-4 text-[13px] leading-relaxed text-zinc-400">
              Upload documents, semantic search, and LLM-powered Q&A over your data.
            </p>
            <Link
              href="/rag/document-assistant"
            className="inline-flex items-center text-[13px] font-medium text-zinc-300 hover:text-white mt-8"
            >
              Open Document Assistant →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
