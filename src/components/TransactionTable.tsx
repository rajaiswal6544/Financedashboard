import { Pencil, Trash2 } from 'lucide-react';
import { Role, Transaction } from '../types';
import { formatCurrency, formatDate } from '../utils/formatters';
import { EmptyState } from './EmptyState';

interface TransactionTableProps {
  transactions: Transaction[];
  role: Role;
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

export const TransactionTable = ({ transactions, role, onEdit, onDelete }: TransactionTableProps) => {
  if (transactions.length === 0) {
    return <EmptyState title="No matching transactions" message="Try changing your filters or add a fresh transaction to populate this table." />;
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
          <thead className="bg-slate-50/80 dark:bg-slate-900/80">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-slate-500 dark:text-slate-400">Date</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-500 dark:text-slate-400">Category</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-500 dark:text-slate-400">Type</th>
              <th className="px-4 py-3 text-right font-semibold text-slate-500 dark:text-slate-400">Amount</th>
              <th className="px-4 py-3 text-right font-semibold text-slate-500 dark:text-slate-400">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white/60 dark:divide-slate-800 dark:bg-slate-950/40">
            {transactions.map((transaction) => (
              <tr key={transaction.id} className="transition hover:bg-slate-50/90 dark:hover:bg-slate-900/70">
                <td className="px-4 py-4 text-slate-600 dark:text-slate-300">{formatDate(transaction.date)}</td>
                <td className="max-w-[220px] px-4 py-4">
                  <div className="truncate font-medium text-slate-900 dark:text-white" title={transaction.category}>
                    {transaction.category}
                  </div>
                  {transaction.note ? <div className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">{transaction.note}</div> : null}
                </td>
                <td className="px-4 py-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                      transaction.type === 'income'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                        : 'bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300'
                    }`}
                  >
                    {transaction.type}
                  </span>
                </td>
                <td
                  className={`px-4 py-4 text-right font-semibold ${
                    transaction.type === 'income' ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {transaction.type === 'income' ? '+' : '-'}
                  {formatCurrency(transaction.amount)}
                </td>
                <td className="px-4 py-4">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(transaction)}
                      disabled={role !== 'admin'}
                      className="rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:border-slate-300 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:text-white"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(transaction.id)}
                      disabled={role !== 'admin'}
                      className="rounded-xl border border-rose-200 p-2 text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-rose-900/60 dark:text-rose-300 dark:hover:bg-rose-950/40"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
