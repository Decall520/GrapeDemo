import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { FilterBar } from './components/FilterBar';
import { StatsCards } from './components/StatsCards';
import { ThemeToggle } from './components/ThemeToggle';
import { useTasks } from './hooks/useTasks';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const tasksApi = useTasks();
  const { theme, toggleTheme } = useTheme();
  const hasTasks = tasksApi.tasks.length > 0;
  const hasVisible = tasksApi.visibleTasks.length > 0;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <header className="mb-8 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              GrapeDemo
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              简洁高效的个人任务管理
            </p>
          </div>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </header>

        <main className="flex flex-col gap-6">
          <TaskForm onAdd={tasksApi.addTask} />
          <StatsCards stats={tasksApi.stats} />
          <FilterBar
            filter={tasksApi.filter}
            onChange={tasksApi.setFilter}
            query={tasksApi.query}
            onQueryChange={tasksApi.setQuery}
          />

          {!hasTasks ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-12 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400">
              暂无任务
            </div>
          ) : !hasVisible ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-12 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400">
              没有匹配的任务
            </div>
          ) : (
            <TaskList
              tasks={tasksApi.visibleTasks}
              onToggle={tasksApi.toggleTask}
              onUpdate={tasksApi.updateTask}
              onDelete={tasksApi.deleteTask}
            />
          )}
        </main>
      </div>
    </div>
  );
}