# Spec — Issue #4 GrapeDemo GitHub Pages + GitHub Actions 部署

## Objective
将 GrapeDemo 的部署方案调整为 GitHub Pages + GitHub Actions，实现免费自动化部署并上线至 <https://decall520.github.io/GrapeDemo/>，同时保留现有业务功能与 Docker/Nginx 部署能力。

## Scope
- 修改 `vite.config.ts`：设置 GitHub Pages 项目站点子路径 `base: '/GrapeDemo/'`，保持 React 插件与 Vitest 配置不变。
- 新增 `.github/workflows/deploy.yml`：`push(main)` 与 `workflow_dispatch` 触发；`npm ci` → `npm test -- --run` → `npm run build` → 上传 `dist/` → 官方 Pages Actions 发布；仅使用 `GITHUB_TOKEN`。
- 保留 Docker 部署路径：`Dockerfile` 不变；`nginx.conf` 仅追加 `/GrapeDemo/` 子路径重写，保证新 `base` 下容器内页面与静态资源可用。
- 新增部署配置校验测试 `tests/deploy-config.test.ts`。
- `README.md` 补充 GitHub Pages 自动部署说明与所需仓库配置项。

## Out of Scope
- 不使用华为云 / Vercel / Cloudflare 及任何第三方云凭据。
- 不修改 `src/` 业务逻辑与现有功能；不操作生产环境。

## Acceptance Criteria
- `npm test -- --run` 通过（含新增部署配置校验测试）。
- `vite.config.ts` 含 `base: '/GrapeDemo/'`；构建后 `dist/index.html` 资源引用以 `/GrapeDemo/` 开头。
- `.github/workflows/deploy.yml` 含 `on`、`workflow_dispatch`、`main` 分支触发、`pages: write` 与 `id-token: write`；测试/构建失败时不进入发布步骤。
- 独立分支 `feat/issue-4` 提交 PR；工作流仅使用 `GITHUB_TOKEN`。
- 部署后 <https://decall520.github.io/GrapeDemo/> 可访问，任务增删改 / 筛选 / 搜索 / 统计 / 主题切换正常，刷新后数据保留；若缺 Pages/Actions 配置权限则明确列出配置项。
- Docker 构建运行路径不受影响。
- 提供部署与功能验证验收报告。

## Key Design Decisions
| 决策 | 选择 | 理由 |
|------|------|------|
| 托管 | GitHub Pages | 免费、原生、无需第三方凭据 |
| Actions | 官方 Pages Actions（configure-pages / upload-pages-artifact / deploy-pages） | 官方维护、权限最小化 |
| 触发 | `push(main)` + `workflow_dispatch` | 自动发布并支持手动重跑 |
| 资源路径 | `base: '/GrapeDemo/'` | 匹配项目站点地址 |
| Docker 兼容 | `nginx.conf` 增加 `/GrapeDemo/` rewrite，原路径保持不变 | 不改 Dockerfile 前提下保证容器内页面可用 |