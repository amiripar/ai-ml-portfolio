"use client";

type ForecastFormProps = {
  storeId: string;
  itemId: string;
  recentSalesHistory: string;
  price: string;
  promo: string;
  date: string;
  onStoreIdChange: (v: string) => void;
  onItemIdChange: (v: string) => void;
  onRecentSalesHistoryChange: (v: string) => void;
  onPriceChange: (v: string) => void;
  onPromoChange: (v: string) => void;
  onDateChange: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
  error: string | null;
};

export function ForecastForm({
  storeId,
  itemId,
  recentSalesHistory,
  price,
  promo,
  date,
  onStoreIdChange,
  onItemIdChange,
  onRecentSalesHistoryChange,
  onPriceChange,
  onPromoChange,
  onDateChange,
  onSubmit,
  loading,
  error,
}: ForecastFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/40 p-4 sm:p-6">
      <p className="text-xs text-slate-400">
        Enter store and item IDs, recent daily sales (comma-separated, oldest first), price, promo, and optional date. Backend runs on http://localhost:8000.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-slate-300">
          <span>Store ID</span>
          <input
            type="text"
            value={storeId}
            onChange={(e) => onStoreIdChange(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-slate-100"
            placeholder="e.g. S1"
          />
        </label>
        <label className="space-y-1 text-xs text-slate-300">
          <span>Item ID</span>
          <input
            type="text"
            value={itemId}
            onChange={(e) => onItemIdChange(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-slate-100"
            placeholder="e.g. I1"
          />
        </label>
        <label className="sm:col-span-2 space-y-1 text-xs text-slate-300">
          <span>Recent sales history (comma-separated, oldest → newest)</span>
          <input
            type="text"
            value={recentSalesHistory}
            onChange={(e) => onRecentSalesHistoryChange(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-slate-100"
            placeholder="e.g. 22, 24, 19, 25, 28, 30, 27"
          />
        </label>
        <label className="space-y-1 text-xs text-slate-300">
          <span>Price</span>
          <input
            type="text"
            value={price}
            onChange={(e) => onPriceChange(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-slate-100"
            placeholder="e.g. 12.5"
          />
        </label>
        <label className="space-y-1 text-xs text-slate-300">
          <span>Promo (0 or 1)</span>
          <input
            type="text"
            value={promo}
            onChange={(e) => onPromoChange(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-slate-100"
            placeholder="0"
          />
        </label>
        <label className="space-y-1 text-xs text-slate-300">
          <span>Date (YYYY-MM-DD, optional)</span>
          <input
            type="text"
            value={date}
            onChange={(e) => onDateChange(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-slate-100"
            placeholder="2024-01-15"
          />
        </label>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="rounded-full bg-indigo-500 px-4 py-1.5 text-xs font-medium text-slate-50 hover:bg-indigo-400 disabled:opacity-60"
      >
        {loading ? "Forecasting..." : "Get next-day forecast"}
      </button>
      {error && <p className="rounded-md bg-rose-900/30 px-2 py-1.5 text-xs text-rose-300">{error}</p>}
    </form>
  );
}
