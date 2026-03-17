export function LinearLogosStrip() {
  const items = ["ML", "NLP", "RAG", "Observability", "FastAPI", "Next.js"];
  return (
    <section className="border-y border-zinc-800/80 py-6">
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[13px] text-zinc-500 sm:gap-x-10">
        {items.map((label, i) => (
          <span key={label}>
            {i > 0 && <span className="mx-1 text-zinc-600">·</span>}
            <span className="font-medium">{label}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
