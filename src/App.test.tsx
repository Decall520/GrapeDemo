import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { STORAGE_KEY } from './lib/storage';
import type { Task } from './types/task';

const addTask = async (user: ReturnType<typeof userEvent.setup>, title: string, description = '') => {
  const titleInput = screen.getByPlaceholderText('添加新任务...');
  await user.clear(titleInput);
  await user.type(titleInput, title);
  if (description) {
    const descInput = screen.getByPlaceholderText('任务描述（可选）');
    await user.clear(descInput);
    await user.type(descInput, description);
  }
  await user.click(screen.getByRole('button', { name: '添加任务' }));
};

const getStats = () => {
  const section = screen.getByTestId('task-stats');
  return {
    total: within(section).getByTestId('stat-total').textContent,
    active: within(section).getByTestId('stat-active').textContent,
    completed: within(section).getByTestId('stat-completed').textContent,
  };
};

describe('App', () => {
  it('shows empty state initially', () => {
    render(<App />);
    expect(screen.getByText('暂无任务')).toBeInTheDocument();
    expect(getStats()).toEqual({ total: '0', active: '0', completed: '0' });
  });

  it('validates empty title', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: '添加任务' }));
    expect(screen.getByText('请输入任务标题')).toBeInTheDocument();
    expect(screen.getByText('暂无任务')).toBeInTheDocument();
  });

  it('adds a task and persists it to localStorage', async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTask(user, '写周报', '整理本周工作');
    expect(screen.getByText('写周报')).toBeInTheDocument();
    expect(screen.getByText('整理本周工作')).toBeInTheDocument();
    expect(getStats()).toEqual({ total: '1', active: '1', completed: '0' });
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]') as Task[];
    expect(saved).toHaveLength(1);
    expect(saved[0].title).toBe('写周报');
  });

  it('toggles completion status and updates stats', async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTask(user, '买牛奶');
    await user.click(screen.getByRole('checkbox', { name: '标记完成' }));
    expect(getStats()).toEqual({ total: '1', active: '0', completed: '1' });
  });

  it('edits a task', async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTask(user, '旧标题');
    await user.click(screen.getByRole('button', { name: '编辑' }));
    const editInput = screen.getByDisplayValue('旧标题');
    await user.clear(editInput);
    await user.type(editInput, '新标题');
    await user.click(screen.getByRole('button', { name: '保存' }));
    expect(screen.getByText('新标题')).toBeInTheDocument();
    expect(screen.queryByText('旧标题')).not.toBeInTheDocument();
  });

  it('deletes a task', async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTask(user, '待删除任务');
    await user.click(screen.getByRole('button', { name: '删除' }));
    expect(screen.queryByText('待删除任务')).not.toBeInTheDocument();
    expect(screen.getByText('暂无任务')).toBeInTheDocument();
  });

  it('filters tasks by active and completed', async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTask(user, '进行中任务');
    await addTask(user, '已完成任务');
    // 第二个任务是列表第一项
    const checkboxes = screen.getAllByRole('checkbox', { name: '标记完成' });
    await user.click(checkboxes[0]);
    await user.click(screen.getByRole('button', { name: '进行中' }));
    expect(screen.getByText('进行中任务')).toBeInTheDocument();
    expect(screen.queryByText('已完成任务')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '已完成' }));
    expect(screen.getByText('已完成任务')).toBeInTheDocument();
    expect(screen.queryByText('进行中任务')).not.toBeInTheDocument();
  });

  it('searches tasks and shows no-match hint', async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTask(user, '写周报', '整理文档');
    await addTask(user, '买牛奶', '超市采购');
    await user.type(screen.getByPlaceholderText('搜索任务...'), '采购');
    expect(screen.getByText('买牛奶')).toBeInTheDocument();
    expect(screen.queryByText('写周报')).not.toBeInTheDocument();
    await user.clear(screen.getByPlaceholderText('搜索任务...'));
    await user.type(screen.getByPlaceholderText('搜索任务...'), '不存在');
    expect(screen.getByText('没有匹配的任务')).toBeInTheDocument();
  });

  it('toggles theme and persists it', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(document.documentElement).not.toHaveClass('dark');
    await user.click(screen.getByRole('button', { name: '切换主题' }));
    expect(document.documentElement).toHaveClass('dark');
    expect(window.localStorage.getItem('grapedemo.theme')).toBe('dark');
  });

  it('restores tasks from localStorage on mount', () => {
    const stored: Task[] = [
      {
        id: 'seed-1',
        title: '已保存任务',
        description: '',
        completed: false,
        createdAt: '2026-01-01T00:00:00.000Z',
        updatedAt: '2026-01-01T00:00:00.000Z',
      },
    ];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    render(<App />);
    expect(screen.getByText('已保存任务')).toBeInTheDocument();
    expect(getStats()).toEqual({ total: '1', active: '1', completed: '0' });
  });
});