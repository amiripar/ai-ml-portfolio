import type { ReactNode } from "react";

type InfoPanelProps = {
  title: string;
  children: ReactNode;
};

export function InfoPanel({ title, children }: InfoPanelProps) {
  return (
    <section className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <h3 className="text-sm font-semibold text-slate-50 sm:text-base">{title}</h3>
      <div className="text-xs text-slate-300 sm:text-sm">{children}</div>
    </section>
  );
}

