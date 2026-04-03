import { ArrowDownRight, ArrowUpRight, Wallet } from 'lucide-react';
import { formatCompactCurrency, formatCurrency } from '../utils/formatters';

interface SummaryCardProps {
  title: string;
  value: number;
  tone: 'balance' | 'income' | 'expense';
}

const toneMap = {
  balance: {
    icon: Wallet,
    ring: 'from-sky-500/20 to-indigo-500/20',
    iconColor: 'text-sky-700 dark:text-sky-300',
    valueColor: 'text-slate-900 dark:text-white'
  },
  income: {
    icon: ArrowUpRight,
    ring: 'from-emerald-500/20 to-lime-500/20',
    iconColor: 'text-emerald-700 dark:text-emerald-300',
    valueColor: 'text-emerald-700 dark:text-emerald-300'
  },
  expense: {
    icon: ArrowDownRight,
    ring: 'from-rose-500/20 to-orange-500/20',
    iconColor: 'text-rose-700 dark:text-rose-300',
    valueColor: 'text-rose-700 dark:text-rose-300'
  }
} as const;

export const SummaryCard = ({ title, value, tone }: SummaryCardProps) => {
  const config = toneMap[tone];
  const Icon = config.icon;
  const isNegativeBalance = tone === 'balance' && value < 0;

  return (
    <div className={`rounded-3xl border border-white/60 bg-gradient-to-br ${config.ring} p-5 shadow-soft dark:border-slate-800`}>
      <div className="mb-6 flex items-center justify-between">
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</span>
        <div className="rounded-2xl bg-white/80 p-3 dark:bg-slate-900/80">
          <Icon className={`h-5 w-5 ${config.iconColor}`} />
        </div>
      </div>
      <div className={`text-2xl font-extrabold sm:text-3xl ${isNegativeBalance ? 'text-rose-700 dark:text-rose-300' : config.valueColor}`}>
        {formatCurrency(value)}
      </div>
      <p className="mt-2 text-xs uppercase tracking-[0.3em] text-slate-400">Snapshot {formatCompactCurrency(value)}</p>
    </div>
  );
};
