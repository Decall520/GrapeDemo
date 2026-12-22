export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export type TaskFilter = 'all' | 'active' | 'completed';

export type Theme = 'light' | 'dark';

export interface TaskStats {
  total: number;
  active: number;
  completed: number;
}