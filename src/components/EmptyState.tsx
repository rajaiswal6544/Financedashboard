import { PropsWithChildren } from 'react';

interface EmptyStateProps extends PropsWithChildren {
  title: string;
  message: string;
}

export const EmptyState = ({ title, message, children }: EmptyStateProps) => (
  <div className="flex min-h-[220px] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300/80 bg-slate-50/70 px-6 py-10 text-center dark:border-slate-700 dark:bg-slate-900/50">
    <div className="mb-4 h-16 w-16 rounded-full bg-gradient-to-br from-amber-100 to-sky-100 dark:from-slate-800 dark:to-slate-700" />
    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
    <p className="mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">{message}</p>
    {children ? <div className="mt-4">{children}</div> : null}
  </div>
);
