# GrapeDemo

现代化的个人任务管理 Web 应用。纯前端单页应用（SPA），数据保存在浏览器 LocalStorage，支持深浅色主题与手机/桌面自适应，使用 Docker + Nginx 容器化托管。
已配置 GitHub Pages 子路径构建（`base: '/GrapeDemo/'`），预期线上地址：<https://decall520.github.io/GrapeDemo/>；GitHub Actions 自动部署工作流需在仓库凭据具备 `workflow` scope 后补入（见下文配置项）。

## 功能清单

- 新增、编辑、删除任务（标题 + 可选描述）
- 标记任务完成 / 取消完成
- 按「全部 / 进行中 / 已完成」筛选
- 按关键词搜索任务（匹配标题与描述，大小写不敏感）
- 任务统计（全部 / 进行中 / 已完成数量）
- 深色 / 浅色主题切换并持久化
- 手机端与电脑端响应式布局
- 数据通过 LocalStorage 持久化，刷新页面不丢失；存储损坏时自动容错回退

## 技术栈

- 前端：React 18 + TypeScript + Vite 6
- 样式：Tailwind CSS 3
- 数据存储：浏览器 LocalStorage
- 测试：Vitest + React Testing Library + jsdom
- 部署：GitHub Pages + GitHub Actions（自动），Docker 多阶段构建 + Nginx 静态托管（可选）

## 本地开发

环境要求：Node.js >= 20（建议 22）、npm >= 10。

```bash
npm ci
npm run dev        # 开发服务器，默认 http://localhost:5173
```

## 类型检查与构建

```bash
npm run typecheck  # tsc --noEmit
npm run build      # 类型检查 + 生产构建，产物输出到 dist/
npm run preview    # 本地预览构建产物
```

## 自动化测试

```bash
npm test -- --run
```

测试覆盖：新增/编辑/删除、完成状态切换、筛选、搜索、统计、LocalStorage 持久化、主题切换，以及空列表、空标题校验、损坏存储回退、搜索无结果等边界场景；`tests/deploy-config.test.ts` 校验 GitHub Pages 子路径 `base` 与 Nginx 子路径兼容配置。

## GitHub Pages 自动部署

线上地址：<https://decall520.github.io/GrapeDemo/>（合入 `main` 后由 GitHub Actions 自动发布）。

- `vite.config.ts` 设置 `base: '/GrapeDemo/'`，构建产物资源引用以 `/GrapeDemo/` 开头（GitHub Pages 项目站点子路径）。
- 部署工作流 `.github/workflows/deploy.yml`（待具备 `workflow` scope 后补入）约定行为：
  - 触发：`push` 到 `main` 分支，或手动 `workflow_dispatch`。
  - 步骤：`npm ci` → `npm test -- --run` → `npm run build` → `actions/configure-pages` → `actions/upload-pages-artifact`（`path: dist`）→ `actions/deploy-pages`。
  - 权限：`contents: read`、`pages: write`、`id-token: write`；并发组 `pages`。
  - 凭据：仅使用 GitHub 内置 `GITHUB_TOKEN`，不依赖任何第三方云服务密钥。
  - 测试或构建任一步骤失败时，工作流中止，不会执行发布步骤。

仓库需具备的配置项（一次性，需仓库管理员在 GitHub 页面设置）：

1. **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**（不要选 Deploy from a branch）。
2. **Settings → Actions → General → Workflow permissions** 允许 GitHub Actions 执行（Pages 发布使用工作流内声明的 `pages: write` 与 `id-token: write` 权限）。
3. **写入工作流文件所需凭据权限**：推送 `.github/workflows/*.yml` 的 GitHub 凭据必须带有 `workflow` scope（classic PAT）或 GitHub App 的 Workflows 写权限，否则 GitHub 会拒绝推送工作流文件。
4. 若仓库启用了分支保护或环境审批，需允许 `github-pages` 环境部署。

部署触发方式：PR 合入 `main` 后自动触发；也可在 **Actions → Deploy to GitHub Pages → Run workflow** 手动触发。部署完成后访问 <https://decall520.github.io/GrapeDemo/>，验证页面显示、静态资源加载（`/GrapeDemo/assets/*`）、任务增删改/筛选/搜索/统计/主题切换，以及刷新后 LocalStorage 数据保留。

## Docker 构建与运行

```bash
docker build -t grapedemo .
docker run -d -p 8080:80 --name grapedemo grapedemo
```

访问地址：<http://localhost:8080>

> 说明：构建产物使用 `/GrapeDemo/` 子路径，`nginx.conf` 已追加 `/GrapeDemo/` 重写分支，因此容器内访问 `http://localhost:8080/` 或 `http://localhost:8080/GrapeDemo/` 均可正常加载页面与静态资源。

停止并清理容器：

```bash
docker rm -f grapedemo
```

`Dockerfile` 使用两阶段构建：`node:22-alpine` 中执行 `npm ci && npm run build`，运行阶段基于 `nginx:1.27-alpine` 仅拷贝 `dist/` 与 `nginx.conf`，镜像体积小、无 Node 运行时暴露。

## Nginx 部署说明

- 容器内 Nginx 配置位于 `nginx.conf`，监听 80 端口，站点根目录 `/usr/share/nginx/html`。
- 已配置 SPA 路由回退：`try_files $uri $uri/ /index.html;`，刷新非根路径不会 404。
- `/assets/` 下带内容哈希的静态资源设置一年长缓存（`immutable`）。
- 启用了 gzip 压缩。
- 容器内置健康检查：`wget -q -O /dev/null http://127.0.0.1/`。

裸机部署（非 Docker）可将 `dist/` 内容拷贝到 Nginx 站点目录，并将 `nginx.conf` 内容合入 Nginx 站点配置。

## 测试环境部署注意事项

- 仅部署到已授权的测试环境，禁止操作生产环境。
- 部署机需具备 Docker 权限及拉取 `node:22-alpine`、`nginx:1.27-alpine` 基础镜像的网络条件；离线或代理环境需提前导入镜像或配置镜像加速。
- 若测试服务器缺少 SSH 访问凭据、Docker 环境或云平台凭据，需先在平台配置后再执行部署；部署命令与预览地址验证见上节。
- 应用为纯前端且数据存于浏览器 LocalStorage，无需数据库与后端服务，部署后打开页面即可使用。

## 目录结构

```
├── docs/issue-1/          # 需求/方案/任务拆解文档（任务管理应用）
├── docs/issue-4/          # 需求/方案/任务拆解文档（GitHub Pages 部署）
├── tests/                 # 部署配置校验测试（vitest）
├── src/
│   ├── components/        # TaskForm / TaskItem / TaskList / FilterBar / StatsCards / ThemeToggle
│   ├── hooks/             # useTasks / useTheme
│   ├── lib/               # storage.ts（LocalStorage 容错读写）、tasks.ts（筛选/统计纯函数）
│   ├── types/             # Task / TaskFilter / TaskStats 类型
│   ├── test/              # Vitest 测试初始化
│   ├── App.tsx
│   └── main.tsx
├── Dockerfile
├── nginx.conf
├── .dockerignore
└── README.md
```