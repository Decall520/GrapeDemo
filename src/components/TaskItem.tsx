import { useState } from 'react';
import type { Task } from '../types/task';
import type { TaskInput } from '../hooks/useTasks';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onUpdate: (id: string, input: TaskInput) => void;
  onDelete: (id: string) => void;
}

export function TaskItem({ task, onToggle, onUpdate, onDelete }: TaskItemProps) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);

  const startEdit = () => {
    setTitle(task.title);
    setDescription(task.description);
    setEditing(true);
  };

  const saveEdit = () => {
    if (!title.trim()) return;
    onUpdate(task.id, { title, description });
    setEditing(false);
  };

  return (
    <li className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      {editing ? (
        <div className="flex flex-col gap-3">
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            aria-label="编辑任务标题"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800"
          />
          <input
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            aria-label="编辑任务描述"
            placeholder="任务描述（可选）"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={saveEdit}
              className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500"
            >
              保存
            </button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              取消
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            aria-label="标记完成"
            className="mt-1 h-4 w-4 cursor-pointer accent-indigo-600"
          />
          <div className="min-w-0 flex-1">
            <p
              className={`break-words text-sm font-semibold ${
                task.completed
                  ? 'text-slate-400 line-through dark:text-slate-500'
                  : 'text-slate-900 dark:text-slate-100'
              }`}
            >
              {task.title}
            </p>
            {task.description && (
              <p className="mt-1 break-words text-xs text-slate-500 dark:text-slate-400">
                {task.description}
              </p>
            )}
          </div>
          <div className="flex shrink-0 gap-1 opacity-100 sm:opacity-0 sm:transition sm:group-hover:opacity-100">
            <button
              type="button"
              onClick={startEdit}
              className="rounded-lg px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              编辑
            </button>
            <button
              type="button"
              onClick={() => onDelete(task.id)}
              className="rounded-lg px-2 py-1 text-xs font-medium text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-950/40"
            >
              删除
            </button>
          </div>
        </div>
      )}
    </li>
  );
}