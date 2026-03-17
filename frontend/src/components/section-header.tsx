type SectionHeaderProps = {
  title: string;
  eyebrow?: string;
  description?: string;
};

export function SectionHeader({ title, eyebrow, description }: SectionHeaderProps) {
  return (
    <header className="space-y-2">
      {eyebrow ? (
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{title}</h2>
      {description ? (
        <p className="max-w-2xl text-sm text-zinc-400">{description}</p>
      ) : null}
    </header>
  );
}
