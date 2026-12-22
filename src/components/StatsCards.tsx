import type { TaskStats } from '../types/task';

interface StatsCardsProps {
  stats: TaskStats;
}

export function StatsCards({ stats }: StatsCardsProps) {
  return (
    <section
      data-testid="task-stats"
      className="grid grid-cols-3 gap-3 sm:gap-4"
      aria-label="任务统计"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">全部</p>
        <p data-testid="stat-total" className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100">
          {stats.total}
        </p>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">进行中</p>
        <p data-testid="stat-active" className="mt-1 text-2xl font-bold text-indigo-600 dark:text-indigo-400">
          {stats.active}
        </p>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">已完成</p>
        <p data-testid="stat-completed" className="mt-1 text-2xl font-bold text-emerald-600 dark:text-emerald-400">
          {stats.completed}
        </p>
      </div>
    </section>
  );
}