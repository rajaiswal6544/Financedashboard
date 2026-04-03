interface SkeletonBlockProps {
  className?: string;
}

export const SkeletonBlock = ({ className = '' }: SkeletonBlockProps) => (
  <div className={`animate-pulse rounded-3xl bg-slate-200/70 dark:bg-slate-800 ${className}`} />
);
