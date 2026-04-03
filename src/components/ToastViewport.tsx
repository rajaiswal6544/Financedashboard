import { useEffect } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';

const toneClasses = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-200',
  error: 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-200',
  info: 'border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-900/60 dark:bg-sky-950/50 dark:text-sky-200'
} as const;

export const ToastViewport = () => {
  const notifications = useFinanceStore((state) => state.notifications);
  const dismissNotification = useFinanceStore((state) => state.dismissNotification);

  useEffect(() => {
    const timers = notifications.map((notification) =>
      window.setTimeout(() => dismissNotification(notification.id), 2600)
    );

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [dismissNotification, notifications]);

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-full max-w-sm flex-col gap-3">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`pointer-events-auto rounded-2xl border px-4 py-3 text-sm font-semibold shadow-soft ${toneClasses[notification.tone]}`}
        >
          {notification.title}
        </div>
      ))}
    </div>
  );
};
