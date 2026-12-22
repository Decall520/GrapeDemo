import { useEffect, useState } from 'react';
import { loadTasks, saveTasks } from '../lib/storage';
import { createId } from '../lib/tasks';
import type { Task, TaskFilter, TaskStats } from '../types/task';
import { computeStats, filterTasks } from '../lib/tasks';

export interface TaskInput {
  title: string;
  description: string;
}

export interface UseTasksResult {
  tasks: Task[];
  visibleTasks: Task[];
  filter: TaskFilter;
  setFilter: (filter: TaskFilter) => void;
  query: string;
  setQuery: (query: string) => void;
  stats: TaskStats;
  addTask: (input: TaskInput) => void;
  updateTask: (id: string, input: TaskInput) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
}

export function useTasks(): UseTasksResult {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
  const [filter, setFilter] = useState<TaskFilter>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = (input: TaskInput) => {
    const now = new Date().toISOString();
    const task: Task = {
      id: createId(),
      title: input.title.trim(),
      description: input.description.trim(),
      completed: false,
      createdAt: now,
      updatedAt: now,
    };
    setTasks((prev) => [task, ...prev]);
  };

  const updateTask = (id: string, input: TaskInput) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              title: input.title.trim(),
              description: input.description.trim(),
              updatedAt: new Date().toISOString(),
            }
          : task,
      ),
    );
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed, updatedAt: new Date().toISOString() }
          : task,
      ),
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return {
    tasks,
    visibleTasks: filterTasks(tasks, filter, query),
    filter,
    setFilter,
    query,
    setQuery,
    stats: computeStats(tasks),
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
  };
}