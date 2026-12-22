import { describe, expect, it } from 'vitest';
import { loadTasks, saveTasks, loadTheme, saveTheme } from './storage';
import type { Task } from '../types/task';

const task: Task = {
  id: 't1',
  title: '写周报',
  description: '整理本周工作',
  completed: false,
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

describe('storage', () => {
  it('returns empty list when storage is empty', () => {
    expect(loadTasks()).toEqual([]);
  });

  it('round-trips saved tasks', () => {
    saveTasks([task]);
    expect(loadTasks()).toEqual([task]);
  });

  it('falls back to empty list on corrupted JSON', () => {
    window.localStorage.setItem('grapedemo.tasks', '{not-json');
    expect(loadTasks()).toEqual([]);
  });

  it('filters out malformed entries from stored array', () => {
    window.localStorage.setItem(
      'grapedemo.tasks',
      JSON.stringify([task, { id: 1 }, null, { title: 'no id' }]),
    );
    expect(loadTasks()).toEqual([task]);
  });

  it('falls back to empty list when stored value is not an array', () => {
    window.localStorage.setItem('grapedemo.tasks', JSON.stringify({ a: 1 }));
    expect(loadTasks()).toEqual([]);
  });

  it('defaults theme to light and persists dark theme', () => {
    expect(loadTheme()).toBe('light');
    saveTheme('dark');
    expect(loadTheme()).toBe('dark');
  });

  it('falls back to light theme on unknown stored value', () => {
    window.localStorage.setItem('grapedemo.theme', 'neon');
    expect(loadTheme()).toBe('light');
  });
});