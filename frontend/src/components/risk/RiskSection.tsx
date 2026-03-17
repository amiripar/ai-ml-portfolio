import type { ReactNode } from "react";

type RiskSectionProps = {
  id?: string;
  title: string;
  children: ReactNode;
};

export function RiskSection({ id, title, children }: RiskSectionProps) {
  return (
    <section id={id} className="scroll-mt-20 space-y-4">
      <h2 className="text-lg font-semibold tracking-tight text-slate-50 sm:text-xl">{title}</h2>
      <div className="text-sm text-slate-300">{children}</div>
    </section>
  );
}
