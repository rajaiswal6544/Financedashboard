import {
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { BalanceTrendPoint, CategoryBreakdownPoint } from '../types';
import { formatCurrency, formatPercent } from '../utils/formatters';
import { EmptyState } from './EmptyState';
import { SectionCard } from './SectionCard';

const colors = ['#0f766e', '#f97316', '#2563eb', '#e11d48', '#7c3aed', '#ca8a04'];

interface OverviewChartsProps {
  balanceTrendData: BalanceTrendPoint[];
  categoryBreakdown: CategoryBreakdownPoint[];
}

export const OverviewCharts = ({ balanceTrendData, categoryBreakdown }: OverviewChartsProps) => (
  <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
    <SectionCard title="Balance Trend" subtitle="Month-by-month income, expense, and running balance.">
      {balanceTrendData.length === 0 ? (
        <EmptyState title="No trend data yet" message="Once transactions come in, this chart will visualize your balance movement over time." />
      ) : (
        <div className="h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={balanceTrendData}>
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
              <XAxis dataKey="label" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" tickFormatter={(value) => formatCurrency(value)} width={96} />
              <Tooltip
                formatter={(value: number, name) => [formatCurrency(value), name]}
                contentStyle={{ borderRadius: 16, borderColor: '#e2e8f0' }}
              />
              <Legend />
              <Line type="monotone" dataKey="balance" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} name="Balance" />
              <Line type="monotone" dataKey="income" stroke="#15803d" strokeWidth={2} dot={false} name="Income" />
              <Line type="monotone" dataKey="expenses" stroke="#dc2626" strokeWidth={2} dot={false} name="Expenses" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </SectionCard>

    <SectionCard title="Expense Breakdown" subtitle="Where your money is going across categories.">
      {categoryBreakdown.length === 0 ? (
        <EmptyState title="No expenses yet" message="Expense categories will appear here as soon as at least one expense is recorded." />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] xl:grid-cols-1">
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryBreakdown} dataKey="amount" nameKey="category" innerRadius={62} outerRadius={96} paddingAngle={2}>
                  {categoryBreakdown.map((entry, index) => (
                    <Cell key={entry.category} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{ borderRadius: 16, borderColor: '#e2e8f0' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            {categoryBreakdown.slice(0, 5).map((item, index) => (
              <div key={item.category} className="flex items-center justify-between gap-4 rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-800/70">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: colors[index % colors.length] }} />
                  <span className="truncate text-sm font-medium text-slate-700 dark:text-slate-200">{item.category}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">{formatCurrency(item.amount)}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{formatPercent(item.share)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </SectionCard>
  </div>
);
