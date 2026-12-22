# Plan — Issue #4 GrapeDemo GitHub Pages + GitHub Actions 部署

## 方案概述
基于现有 Vite 静态产物，新增 GitHub Actions 工作流在 `main` 更新或手动触发时执行测试、构建并发布 `dist/` 至 GitHub Pages。

## 实现路径
1. `vite.config.ts` 增加 `base: '/GrapeDemo/'`（保持 React 插件与 Vitest `test` 配置不变）。
2. 新增 `.github/workflows/deploy.yml`：
   - 触发：`push` 到 `main`、`workflow_dispatch`。
   - 权限：`contents: read`、`pages: write`、`id-token: write`。
   - 并发：`group: pages`、`cancel-in-progress: false`。
   - `build` job：`checkout@v4` → `setup-node@v4`（Node 22，npm 缓存）→ `npm ci` → `npm test -- --run` → `npm run build` → `configure-pages@v5` → `upload-pages-artifact@v3`（`path: dist`）。
   - `deploy` job：`needs: build`，`environment: github-pages`，`deploy-pages@v4`。
   - 任一测试/构建步骤失败时 job 终止，`deploy` 不执行。
3. `nginx.conf` 增加 `/GrapeDemo/` rewrite 分支：`base` 改为子路径后，容器内从 `/` 或 `/GrapeDemo/` 访问都能正确加载 `/GrapeDemo/assets/*` 静态资源；原有 `location /`、`/assets/` 行为保持不变。
4. 新增 `tests/deploy-config.test.ts` 校验 `vite.config.ts` base 与 `nginx.conf` 子路径兼容。
5. `README.md` 补充 GitHub Pages 部署与验证说明，列出仓库 Pages / Actions 配置项。
6. 自验证：`npm ci` → `npm test -- --run` → `npm run build` → 检查 `dist/index.html` 资源前缀 → 本地以 `/GrapeDemo/` 子路径托管 `dist`、Docker 容器双路径访问验证。

## 依赖与风险
- 推送 `.github/workflows/*.yml` 需要 GitHub 凭据具备 `workflow` scope（classic PAT）或 GitHub App Workflows 写权限；当前执行凭据不具备，实际推送被 GitHub 拒绝（详见 task.md 阻塞记录）。
- 仓库 Settings → Pages 需将 Source 设为 GitHub Actions（需管理员权限）。
- 首次部署需 PR 合入 `main` 后由工作流触发。

## 测试 seam
- 配置 seam：`tests/deploy-config.test.ts` 以文件内容断言检查 `vite.config.ts` 的 `base` 与 `nginx.conf` 子路径规则。
- 行为 seam：现有 `src/` 测试保持不变（25 个用例），确认业务功能未受影响。