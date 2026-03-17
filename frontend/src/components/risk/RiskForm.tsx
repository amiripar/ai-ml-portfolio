"use client";

type RiskFormProps = {
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
  description?: string;
  children: React.ReactNode;
};

export function RiskForm({ onSubmit, loading, description, children }: RiskFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/40 p-4 sm:p-6">
      {description && <p className="text-xs text-slate-400">{description}</p>}
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
      <button
        type="submit"
        disabled={loading}
        className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:opacity-50"
      >
        {loading ? "Predicting…" : "Predict risk"}
      </button>
    </form>
  );
}
