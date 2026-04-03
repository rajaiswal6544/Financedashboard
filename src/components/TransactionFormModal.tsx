import { useEffect, useMemo, useState } from 'react';
import { Role, Transaction, TransactionInput } from '../types';

interface TransactionFormModalProps {
  isOpen: boolean;
  role: Role;
  initialValue?: Transaction | null;
  onClose: () => void;
  onSubmit: (value: TransactionInput) => void;
}

interface FormErrors {
  amount?: string;
  date?: string;
  category?: string;
}

const emptyForm: TransactionInput = {
  amount: 0,
  category: '',
  date: new Date().toISOString().slice(0, 10),
  type: 'expense',
  note: ''
};

export const TransactionFormModal = ({
  isOpen,
  role,
  initialValue,
  onClose,
  onSubmit
}: TransactionFormModalProps) => {
  const [form, setForm] = useState<TransactionInput>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});

  const modalTitle = useMemo(() => (initialValue ? 'Edit transaction' : 'Add transaction'), [initialValue]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setForm(
      initialValue
        ? {
            amount: initialValue.amount,
            category: initialValue.category,
            date: initialValue.date,
            type: initialValue.type,
            note: initialValue.note || ''
          }
        : emptyForm
    );
    setErrors({});
  }, [initialValue, isOpen]);

  if (!isOpen) {
    return null;
  }

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (!form.category.trim()) {
      nextErrors.category = 'Category is required.';
    }

    if (!form.date) {
      nextErrors.date = 'Date is required.';
    }

    if (!Number.isFinite(Number(form.amount)) || Number(form.amount) <= 0) {
      nextErrors.amount = 'Amount must be greater than zero.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-[2rem] border border-white/60 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{modalTitle}</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Admins can create and manage transactions. Viewer mode stays read-only.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
          >
            Close
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label>
            <span className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Date</span>
            <input
              type="date"
              value={form.date}
              disabled={role !== 'admin'}
              onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            {errors.date ? <p className="mt-2 text-xs text-rose-600">{errors.date}</p> : null}
          </label>
          <label>
            <span className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Amount</span>
            <input
              type="number"
              min="0"
              step="1"
              value={form.amount || ''}
              disabled={role !== 'admin'}
              onChange={(event) => setForm((current) => ({ ...current, amount: Number(event.target.value) }))}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              placeholder="Enter amount"
            />
            {errors.amount ? <p className="mt-2 text-xs text-rose-600">{errors.amount}</p> : null}
          </label>
          <label>
            <span className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Category</span>
            <input
              value={form.category}
              disabled={role !== 'admin'}
              onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              placeholder="Salary, Rent, Groceries"
            />
            {errors.category ? <p className="mt-2 text-xs text-rose-600">{errors.category}</p> : null}
          </label>
          <label>
            <span className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Type</span>
            <select
              value={form.type}
              disabled={role !== 'admin'}
              onChange={(event) => setForm((current) => ({ ...current, type: event.target.value as TransactionInput['type'] }))}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>
        </div>

        <label className="mt-4 block">
          <span className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Note</span>
          <textarea
            value={form.note}
            disabled={role !== 'admin'}
            onChange={(event) => setForm((current) => ({ ...current, note: event.target.value }))}
            className="min-h-28 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            placeholder="Optional note"
          />
        </label>

        {role !== 'admin' ? (
          <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
            Viewer mode prevents add and edit actions. Switch to admin mode to continue.
          </div>
        ) : null}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:text-white"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={role !== 'admin'}
            onClick={() => {
              if (!validate()) {
                return;
              }

              onSubmit(form);
            }}
            className="rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
          >
            {initialValue ? 'Save changes' : 'Create transaction'}
          </button>
        </div>
      </div>
    </div>
  );
};
