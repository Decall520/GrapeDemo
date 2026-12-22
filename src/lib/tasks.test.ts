import { describe, expect, it } from 'vitest';
import { computeStats, filterTasks } from './tasks';
import type { Task } from '../types/task';

const mk = (id: string, title: string, completed: boolean, description = ''): Task => ({
  id,
  title,
  description,
  completed,
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
});

const tasks = [
  mk('1', '写周报', false, '整理本周工作'),
  mk('2', '买牛奶', true, '顺便买面包'),
  mk('3', 'Review PR', false, 'Code Review'),
];

describe('filterTasks', () => {
  it('returns all tasks with filter=all and empty query', () => {
    expect(filterTasks(tasks, 'all', '').map((t) => t.id)).toEqual(['1', '2', '3']);
  });

  it('filters active tasks', () => {
    expect(filterTasks(tasks, 'active', '').map((t) => t.id)).toEqual(['1', '3']);
  });

  it('filters completed tasks', () => {
    expect(filterTasks(tasks, 'completed', '').map((t) => t.id)).toEqual(['2']);
  });

  it('searches title and description case-insensitively', () => {
    expect(filterTasks(tasks, 'all', 'CODE').map((t) => t.id)).toEqual(['3']);
    expect(filterTasks(tasks, 'all', '面包').map((t) => t.id)).toEqual(['2']);
  });

  it('combines filter and query', () => {
    expect(filterTasks(tasks, 'active', 'PR').map((t) => t.id)).toEqual(['3']);
    expect(filterTasks(tasks, 'completed', 'PR')).toEqual([]);
  });

  it('returns empty list for no matches', () => {
    expect(filterTasks(tasks, 'all', '不存在的关键词')).toEqual([]);
  });
});

describe('computeStats', () => {
  it('computes total, active and completed counts', () => {
    expect(computeStats(tasks)).toEqual({ total: 3, active: 2, completed: 1 });
  });

  it('returns zeros for empty list', () => {
    expect(computeStats([])).toEqual({ total: 0, active: 0, completed: 0 });
  });
});