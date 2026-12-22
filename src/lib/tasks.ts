import type { Task, TaskFilter, TaskStats } from '../types/task';

export function filterTasks(tasks: Task[], filter: TaskFilter, query: string): Task[] {
  const keyword = query.trim().toLowerCase();
  return tasks.filter((task) => {
    if (filter === 'active' && task.completed) return false;
    if (filter === 'completed' && !task.completed) return false;
    if (!keyword) return true;
    return (
      task.title.toLowerCase().includes(keyword) ||
      task.description.toLowerCase().includes(keyword)
    );
  });
}

export function computeStats(tasks: Task[]): TaskStats {
  const completed = tasks.filter((task) => task.completed).length;
  return {
    total: tasks.length,
    active: tasks.length - completed,
    completed,
  };
}

export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}