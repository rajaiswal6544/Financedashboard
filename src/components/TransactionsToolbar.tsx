import { Filters } from '../types';

interface TransactionsToolbarProps {
  filters: Filters;
  onChange: (filters: Partial<Filters>) => void;
  onClear: () => void;
  hasInvalidDateRange?: boolean;
}

export const TransactionsToolbar = ({
  filters,
  onChange,
  onClear,
  hasInvalidDateRange = false
}: TransactionsToolbarProps) => (
  <div className="space-y-3">
    <div className="grid gap-3 lg:grid-cols-5">
      <label className="lg:col-span-2">
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">Search</span>
        <input
          value={filters.search}
          onChange={(event) => onChange({ search: event.target.value })}
          placeholder="Category or amount"
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
      </label>
      <label>
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">Type</span>
        <select
          value={filters.type}
          onChange={(event) => onChange({ type: event.target.value as Filters['type'] })}
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </label>
      <label>
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">From</span>
        <input
          type="date"
          value={filters.dateFrom}
          onChange={(event) => onChange({ dateFrom: event.target.value })}
          className={`w-full rounded-2xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 dark:bg-slate-900 dark:text-white ${
            hasInvalidDateRange ? 'border-rose-300 dark:border-rose-900' : 'border-slate-200 dark:border-slate-700'
          }`}
        />
      </label>
      <label>
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">To</span>
        <input
          type="date"
          value={filters.dateTo}
          onChange={(event) => onChange({ dateTo: event.target.value })}
          className={`w-full rounded-2xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 dark:bg-slate-900 dark:text-white ${
            hasInvalidDateRange ? 'border-rose-300 dark:border-rose-900' : 'border-slate-200 dark:border-slate-700'
          }`}
        />
      </label>
      <label>
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">Sort by</span>
        <select
          value={`${filters.sortBy}-${filters.sortDirection}`}
          onChange={(event) => {
            const [sortBy, sortDirection] = event.target.value.split('-') as [Filters['sortBy'], Filters['sortDirection']];
            onChange({ sortBy, sortDirection });
          }}
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        >
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="amount-desc">Highest amount</option>
          <option value="amount-asc">Lowest amount</option>
        </select>
      </label>
      <div className="flex items-end">
        <button
          type="button"
          onClick={onClear}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:text-white"
        >
          Clear filters
        </button>
      </div>
    </div>
    {hasInvalidDateRange ? (
      <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200">
        Invalid date range. The start date should be earlier than or equal to the end date.
      </p>
    ) : null}
  </div>
);
