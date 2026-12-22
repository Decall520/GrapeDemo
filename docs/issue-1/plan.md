# Plan — Issue #1 GrapeDemo

## 架构
- `src/types/task.ts`：`Task`、`TaskFilter` 类型。
- `src/lib/storage.ts`：LocalStorage 读写封装（`loadTasks`/`saveTasks`/`loadTheme`/`saveTheme`），对损坏数据容错回退。
- `src/lib/tasks.ts`：纯函数 `filterTasks(tasks, filter, query)`、`computeStats(tasks)`。
- `src/hooks/useTasks.ts`：状态与持久化（CRUD、toggle、筛选/搜索）。
- `src/hooks/useTheme.ts`：浅色/深色主题与 `dark` class 同步、持久化。
- `src/components/`：`TaskForm`、`TaskItem`、`TaskList`、`FilterBar`、`StatsCards`、`ThemeToggle`。
- `src/App.tsx`：组装页面；移动优先响应式。

## 测试 seam
- 数据层 seam：`src/lib/storage.ts` 与 `src/lib/tasks.ts` 纯函数直接单元测试。
- UI seam：`App` 组件级测试（通过可见交互：表单输入、按钮点击、列表文本）验证 CRUD/筛选/搜索/统计/主题/持久化。

## 部署
- `Dockerfile`：`node:22-alpine` 构建 → `nginx:1.27-alpine` 托管 `dist/`。
- `nginx.conf`：`try_files $uri $uri/ /index.html;`，静态资源缓存。

## 提交计划（TDD）
1. `test(#1)`：先写失败测试（数据层 + 组件交互）。
2. `feat(#1)`：最小实现使测试通过（工程配置、数据层、UI）。
3. `feat(#1)`：部署资产（Dockerfile / nginx.conf / .dockerignore / README）。