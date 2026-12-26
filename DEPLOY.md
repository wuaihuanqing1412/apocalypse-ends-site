# 部署说明

站点前端是 React + Vite 应用（HashRouter，`base: './'`），构建产物可以直接丢到任意静态托管。

## 构建

```bash
pnpm install --frozen-lockfile
pnpm build
```

产物在 `dist/`，约 6–8 MB（含贴图与 3D 模型）。

本地预览：

```bash
pnpm preview
```

## 托管方式

### Netlify

仓库已带 `netlify.toml`：

- Build command: `pnpm install --frozen-lockfile && pnpm build`
- Publish directory: `dist`

直接连 Git 仓库，或 `netlify deploy --prod --dir=dist`。

### Vercel

仓库已带 `vercel.json`，导入项目即可；Framework 选 Vite，Output 为 `dist`。

### Cloudflare Pages

- Build command: `pnpm build`
- Build output directory: `dist`
- Node 版本：20

### 任意静态服务器 / 对象存储

把 `dist/` 整个目录上传即可。路由使用 `#/`，不需要 SPA rewrite 规则。

## Modrinth 实时数据

下载量、关注数、最新版本通过浏览器直连 Modrinth API：

- `https://api.modrinth.com/v2/project/apocalypse_end`
- `https://api.modrinth.com/v2/project/apocalypse_end/version?limit=1`

行为：

- 首屏先读 `localStorage` 缓存（10 分钟有效）
- 后台请求最新数据，成功后覆盖缓存
- 页面打开期间每 5 分钟自动刷新
- 请求失败时保留旧数据（或退回 `src/data/site.js` 的静态值），不会阻塞页面

注意：

- 不需要任何密钥；Modrinth 公共 API 支持跨域
- 若托管在严格 CSP 的环境，需要允许 `connect-src https://api.modrinth.com`
- 想强制刷新，清掉 `localStorage` 里的 `ae:modrinth:v1` 即可

## 上线前检查

```bash
pnpm validate   # 图鉴 60 条、3D 模型 59 个、阵营分布
pnpm build
```

- 首页/关于页的下载量显示为实时值
- 手机端检查图鉴卡片头像与 3D 查看器
- 确认 `#/bestiary?id=...`、`#/systems?tab=...&item=...` 深链可用
- 如需自定义域名，在托管平台配置后检查 HTTPS

## 安全防护

仓库内置三层防护：

1. **响应头（Netlify / Vercel / Cloudflare Pages）**
   - `Content-Security-Policy`：脚本仅同源；样式允许内联（React 行内样式需要）；图片仅同源、`data:`、`blob:`、Modrinth CDN；`connect-src` 仅同源与 `api.modrinth.com`；禁止 `object`、`frame`、`form`
   - `X-Frame-Options: DENY` + `frame-ancestors 'none'`：防点击劫持
   - `X-Content-Type-Options: nosniff`：防 MIME 嗅探
   - `Referrer-Policy`、`Permissions-Policy`、`COOP`、`CORP`、`X-Permitted-Cross-Domain-Policies`
   - `Strict-Transport-Security`（仅 HTTPS 生效）
2. **前端输入处理**
   - 所有深链参数（`id`、`tab`、`item`、`ritual`）都走白名单查找，不直接拼 HTML
   - 搜索框限制 80 字符、关闭自动补全
   - 外链统一 `target="_blank" rel="noopener noreferrer"`
   - Modrinth 返回值按不可信输入处理：数值取整、字符串截断去控制字符、图标只接受 `https://cdn.modrinth.com/`
   - localStorage 缓存限制 10 分钟、20 KB，损坏或超限直接丢弃
3. **静态资源**
   - `public/_headers` 供 Cloudflare Pages 使用，规则与 Netlify/Vercel 一致
   - `public/.well-known/security.txt` 提供安全联系方式
   - `public/robots.txt` 仅允许爬取

### 说明

- 玩家法术工坊支持投稿和下载。仅部署静态文件时使用浏览器本地预览，启用社区数据库请参阅[后端与部署文档](DEPLOY_CLOUDFLARE.md)
- Modrinth 请求由浏览器直连，建议在平台侧给 `api.modrinth.com` 保留出网；若使用严格代理，需要放行该域名
- 若接入统计脚本或字体 CDN，需要同步修改 CSP 的 `script-src` / `font-src`，不要直接放宽到 `*`
