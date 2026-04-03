import { Download, Plus } from 'lucide-react';
import { Role, ThemeMode } from '../types';
import { RoleSwitcher } from './RoleSwitcher';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  role: Role;
  theme: ThemeMode;
  onRoleChange: (role: Role) => void;
  onThemeToggle: () => void;
  onAddTransaction: () => void;
  onExport: () => void;
}

export const Header = ({
  role,
  theme,
  onRoleChange,
  onThemeToggle,
  onAddTransaction,
  onExport
}: HeaderProps) => (
  <header className="rounded-[2rem] border border-white/60 bg-white/80 p-5 shadow-soft backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
    <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Finance Dashboard</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Money clarity for everyday decisions</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">
          Track balances, monitor category trends, and manage transactions with role-aware controls and resilient empty-state handling.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <RoleSwitcher value={role} onChange={onRoleChange} />
        <ThemeToggle theme={theme} onToggle={onThemeToggle} />
        <button
          type="button"
          onClick={onExport}
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:text-white"
        >
          <Download className="h-4 w-4" />
          Export CSV
        </button>
        <button
          type="button"
          onClick={onAddTransaction}
          disabled={role !== 'admin'}
          className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
        >
          <Plus className="h-4 w-4" />
          Add transaction
        </button>
      </div>
    </div>
  </header>
);
