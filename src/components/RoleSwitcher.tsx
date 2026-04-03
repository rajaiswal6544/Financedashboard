import { Shield, UserRound } from 'lucide-react';
import { Role } from '../types';

interface RoleSwitcherProps {
  value: Role;
  onChange: (value: Role) => void;
}

export const RoleSwitcher = ({ value, onChange }: RoleSwitcherProps) => (
  <div className="inline-flex rounded-2xl border border-slate-200 bg-white/80 p-1 dark:border-slate-700 dark:bg-slate-900/80">
    {(['viewer', 'admin'] as const).map((role) => {
      const active = value === role;
      const Icon = role === 'admin' ? Shield : UserRound;

      return (
        <button
          key={role}
          type="button"
          onClick={() => onChange(role)}
          className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold capitalize transition ${
            active
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
              : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
          }`}
        >
          <Icon className="h-4 w-4" />
          {role}
        </button>
      );
    })}
  </div>
);
