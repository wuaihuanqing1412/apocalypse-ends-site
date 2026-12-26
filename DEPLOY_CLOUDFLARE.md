# Mythwoven 玩家法术工坊

## 本机使用

使用 Node.js 24 和 pnpm。在站点目录执行以下命令。

```bash
pnpm install --frozen-lockfile
pnpm dev
```

打开终端显示的地址并进入 `/#/workshop`。开发服务与 `pnpm preview` 都会启动 SQLite 接口。要用 Node 直接运行构建结果，执行 `pnpm build`、`pnpm start`，浏览器打开 [本机工坊](http://127.0.0.1:4173/#/workshop)。独立服务只监听本机，端口可用 `PORT` 调整。

默认数据库位于 `.workshop/workshop.sqlite`，启动时自动初始化并复用已有数据。可通过进程环境变量 `WORKSHOP_DB` 指定外部文件，切勿把数据库放在 `dist` 或 `public`。备份时先停掉所有访问该文件的进程再复制数据库，或使用 SQLite 在线备份工具。测试用 `pnpm test`，数据在内存和临时目录中。

## Cloudflare Pages + D1

1. Pages 项目根目录选择包含 `functions/`、`server/` 和 `package.json` 的站点目录。构建命令用 `pnpm build`，输出目录用 `dist`。仅上传静态构建目录不会包含后端代码。
2. 创建或选择 D1 数据库 `mythwoven_workshop`。将 `wrangler.toml` 中的占位符替换为该库的实际 ID，确认生产环境的 D1 绑定名为 `DB`。预览环境建议使用单独的测试库。
3. 在 D1 控制台执行 [db/schema.sql](db/schema.sql) 全文。旧库升级也需要执行一次，脚本保留已有投稿与计数，增加匿名去重、限频表和触发器。升级生产库前先备份。若使用已登录的 Wrangler，也可以执行 `wrangler d1 execute mythwoven_workshop --remote --file=./db/schema.sql`。
4. 如需审核删除，在 Pages 服务端密钥中配置随机的 `ADMIN_TOKEN`。本机可通过同名进程环境变量设置。不要放在前端、`VITE_*` 或版本库中。未设置时删除接口关闭。
5. 重新部署并检查 `/api/health` 返回 `{"ok":true,"backend":"d1"}`。进入 `/#/workshop` 验证投稿、下载和删除。使用本地 SQLite 时，健康检查返回 `sqlite`。

静态站点或接口离线时，浏览器仅在本地保存预览。恢复连接后需要主动重新发布。浏览器、本地 SQLite、远端 D1 三者独立，切换时不会自动同步。

## 接口约定

| 方法 | 路径 | 行为 |
| --- | --- | --- |
| GET | `/api/health` | 检查数据库绑定与表结构 |
| GET | `/api/spells` | 返回 `items` 和 `nextOffset`，省略完整载荷 |
| POST | `/api/spells` | 传入 JSON，成功返回 201 和 `item` |
| GET | `/api/spells/:id` | 读取完整法术 |
| POST | `/api/spells/:id/like` | 同一 IP 对同一作品只计一次 |
| GET | `/api/spells/:id/download` | 附件响应，`X-Workshop-Downloads` 为累计请求次数 |
| DELETE | `/api/spells/:id` | 请求头使用 `Authorization: Bearer <ADMIN_TOKEN>`，永久删除投稿与关联点赞 |

列表支持 `q`、`category`、`format`、`sort=latest|likes|downloads`、`limit` 和 `offset`。每页最多 100 条，页面默认 24 条。关键词匹配标题、作者、简介、前 4000 字符的源码预览及特征元数据。JSON 筛选包含分享码。按热度排序时，计数变化可能改变后续分页。

投稿必填 `title` 和字符串 `payload`。可传 `author`、`summary`、`filename`、`category` 和 `format`。分类见 [starterSpells.js](src/data/starterSpells.js)。格式可选 `aether_json`、`aether_code`、`java`、`aether`。分享码可直接上传或提交其解码后的 JSON，下载时返回可导入的 JSON。原始法术与解压数据上限均为 768 KiB。

服务端解析格式并提取预览，不运行或编译投稿代码。玩家署名未验证，导入前请自行审阅。匿名投稿每个来源 IP 每 10 分钟最多尝试 10 次。数据库保存带密钥的摘要，不保存 IP 明文。同一公网出口的用户会共享限额和点赞资格。独立 Node 服务使用 TCP 对端地址，适合本地测试。不要直接接在共享反向代理后作为公网服务，否则所有请求会共用代理地址。
