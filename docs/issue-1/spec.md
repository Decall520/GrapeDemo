# Spec — Issue #1 GrapeDemo 个人任务管理 Web 应用

## Objective
从零构建现代化的个人任务管理 SPA「GrapeDemo」：任务 CRUD、完成状态切换、全部/进行中/已完成筛选、搜索、统计、深浅色模式、手机/桌面自适应、LocalStorage 持久化，Docker + Nginx 托管。

## Scope
- 初始化 React + TypeScript + Vite + Tailwind CSS 工程（仓库当前仅有 `README.md`）。
- 任务字段：id、title、description、completed、createdAt、updatedAt。
- 数据持久化：LocalStorage，读取容错（损坏 JSON 回退空列表）。
- UI：新增/编辑表单、任务列表项、筛选标签、搜索框、统计卡片、主题切换。
- 测试：Vitest + React Testing Library（数据层 + 关键交互 + 持久化 + 主题）。
- 交付资产：`Dockerfile`（多阶段构建 → Nginx）、`nginx.conf`（SPA 回退）、`.dockerignore`、更新 `README.md`。

## Out of Scope
- 后端服务、数据库、登录注册、生产环境部署。

## Acceptance Criteria
- `npm ci && npm run build` 通过；`npm run typecheck`（tsc --noEmit）通过。
- `npm test -- --run` 全量通过，覆盖新增/编辑/删除、完成切换、筛选、搜索、统计、持久化、主题切换及边界（空列表、空标题校验、损坏存储回退、搜索无结果）。
- Docker 镜像可构建并运行，Nginx 正常提供页面。
- README 含开发、测试、构建、Docker/Nginx 部署说明。

## Key Design Decisions
- LocalStorage 本地存储（无后端）。
- Tailwind CSS + `dark` class 主题策略（theme 持久化到 LocalStorage）。
- 测试框架 Vitest + RTL + jsdom。
- 单容器 Nginx 静态托管（`try_files ... /index.html`）。