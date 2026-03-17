import type { ReactNode } from "react";

type ChurnSectionProps = {
  id?: string;
  title: string;
  children: ReactNode;
};

export function ChurnSection({ id, title, children }: ChurnSectionProps) {
  return (
    <section id={id} className="scroll-mt-20 space-y-4">
      <h2 className="text-lg font-semibold tracking-tight text-slate-50 sm:text-xl">{title}</h2>
      <div className="text-sm text-slate-300">{children}</div>
    </section>
  );
}
