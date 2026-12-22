# GrapeDemo

现代化的个人任务管理 Web 应用。纯前端单页应用（SPA），数据保存在浏览器 LocalStorage，支持深浅色主题与手机/桌面自适应，使用 Docker + Nginx 容器化托管。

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
- 部署：Docker 多阶段构建 + Nginx 静态托管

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

测试覆盖：新增/编辑/删除、完成状态切换、筛选、搜索、统计、LocalStorage 持久化、主题切换，以及空列表、空标题校验、损坏存储回退、搜索无结果等边界场景。

## Docker 构建与运行

```bash
docker build -t grapedemo .
docker run -d -p 8080:80 --name grapedemo grapedemo
```

访问地址：<http://localhost:8080>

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
├── docs/issue-1/          # 需求/方案/任务拆解文档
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