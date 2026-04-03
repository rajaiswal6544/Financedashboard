import { Insight } from '../types';
import { SectionCard } from './SectionCard';

const toneStyles = {
  neutral: 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/70',
  positive: 'border-emerald-200 bg-emerald-50 dark:border-emerald-900/70 dark:bg-emerald-950/40',
  negative: 'border-rose-200 bg-rose-50 dark:border-rose-900/70 dark:bg-rose-950/40'
} as const;

interface InsightsPanelProps {
  insights: Insight[];
}

export const InsightsPanel = ({ insights }: InsightsPanelProps) => (
  <SectionCard title="Insights" subtitle="Automatically generated highlights from the transaction dataset.">
    <div className="grid gap-4 lg:grid-cols-3">
      {insights.map((insight) => (
        <article key={insight.label} className={`rounded-3xl border p-5 transition hover:-translate-y-0.5 ${toneStyles[insight.tone]}`}>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{insight.label}</p>
          <h3 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">{insight.value}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">{insight.helper}</p>
        </article>
      ))}
    </div>
  </SectionCard>
);
