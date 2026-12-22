# Task — Issue #4 GrapeDemo GitHub Pages + GitHub Actions 部署

## 任务拆解
- [x] 基线确认：`main @ fa3adc7`，`vite.config.ts` 无 `base`，仓库无 `.github/workflows/`。
- [x] 先写失败测试：`tests/deploy-config.test.ts`（base + nginx 子路径兼容校验，红）。
- [x] `vite.config.ts` 设置 `base: '/GrapeDemo/'`。
- [x] `nginx.conf` 追加 `/GrapeDemo/` 子路径 rewrite，保持 Docker 运行可用。
- [x] `README.md` 补充 GitHub Pages 部署说明与仓库配置项。
- [x] 全量验证：`npm test -- --run`（27 项全绿：25 业务 + 2 部署基础配置）、`npm run typecheck`、`npm run build`、`dist/index.html` 资源前缀检查、子路径本地托管验证、Docker 构建与容器双路径访问验证。
- [ ] `.github/workflows/deploy.yml`（已按 Spec 完成实现并经本地校验，推送被 GitHub 拒绝：执行凭据为 personal access token，缺少 `workflow` scope，需管理员配置后补入）。
- [x] 自审查（5 轴 + 开源前置增量检查）与竞争 PR 预检。

## 阻塞记录（deploy.yml）
- 现象：`git push` 返回 `refusing to allow a Personal Access Token to create or update workflow .github/workflows/deploy.yml without workflow scope`。
- 归因：仓库侧凭据权限（GitHub 对工作流文件写入强制校验 `workflow` scope）。
- 处理：本轮 PR 仅交付不涉及工作流目录的改动；`deploy.yml` 完整内容随 Issue/PR 评论给出，管理员为推送凭据授予 `workflow` scope 后补入该文件并推送，或通过 GitHub 网页 Add file 创建。