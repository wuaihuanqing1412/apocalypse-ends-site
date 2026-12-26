# 天启终焉 · Apocalypse Ends

《天启终焉》的官方设定站：世界观、生物图鉴、体系与物品、版本与下载。
中英双语前端支持三维模型预览。玩家法术工坊使用本机 SQLite 或 Cloudflare Pages + D1，详见[后端说明](DEPLOY_CLOUDFLARE.md)。

- Modrinth：<https://modrinth.com/mod/apocalypse_end>
- 技术栈：React 18 + Vite 6 + HashRouter + three.js（按需加载）

## 本地运行

本机运行工坊请使用 Node.js 24 和 pnpm。

```bash
pnpm install
pnpm dev          # http://localhost:5173
pnpm build        # 产物在 dist/
pnpm preview      # 预览构建产物
pnpm start        # 直接运行构建产物和工坊 API
pnpm test         # 工坊接口和数据库测试
pnpm validate     # 校验图鉴条目、贴图、geo 文件
```

`pnpm dev` 默认监听 5173；如果端口被占用会顺延，以终端输出为准。

## 页面

| 路由 | 内容 |
|------|------|
| `/` | 首页：终焉叙事、势力、入口 |
| `/world` | 世界：编年史、地点、飞升之语 |
| `/bestiary` | 生物图鉴：65 条档案，可按阵营/威胁等级/3D 筛选 |
| `/systems` | 体系：戒环、法球、镶嵌、修补、徽记、状态效果 |
| `/about` | 关于：版本差异、下载、常见问题 |

支持 `?lang=en` 切换英文、`?tab=` 深链；详情页支持 `#/bestiary?id=fallen_knight` 直接打开。

## 目录结构

```
src/
├─ data/
│  ├─ bestiary.js     65 条生物档案（中英双语）
│  ├─ models.js       3D 模型索引（geo / java）
│  └─ javaModels.js   使徒系 Java 模型的骨骼与盒子数据
├─ components/
│  ├─ CreatureModal.jsx  详情弹层（左档案 / 右模型）
│  ├─ ModelViewer.jsx    three.js 查看器（拖动、缩放、自转）
│  └─ ...
├─ lib/
│  ├─ model3d.js     GeckoLib / 原版 Java 模型解析与贴图
│  └─ itemIcons.js   物品图标（Vite 静态导入）
├─ pages/
├─ assets/item/      物品图标
└─ styles/index.css
public/
├─ models/geo/       .geo.json
└─ img/entity/       生物贴图
```

## 3D 模型

图鉴里带 `3D` 标记的条目，详情页会切成**左侧档案、右侧模型**的布局：鼠标/手指拖动旋转、滚轮缩放，带自转与重置视角。three.js 只在打开带模型的详情时按需加载。

当前收录 60 只（Entity 303、衍生 303、晋升苍龙、起源·本末终始、天启巨蟒已按要求从图鉴移除；使徒之影缺贴图）：

**GeckoLib（10）**
破碎意志、荒漠斥候、陨堕骑士、圣石柱、朝圣狂徒、朝圣死灵法师、圣渊机炮、天灵、天巡兵、芽壳蠕兽、苍白厄运、天策上械

**原版 Java 模型（23）**
使徒、使徒终结、太阳神使徒、霆之使徒、血之使徒、碧翠使徒、幻影使徒、幻影分身、血尸、终焉腐尸、末地骷髅、朝圣者、掠魂者、终焉女巫、进修女巫、终焉分裂者、末地爬行者、末尽蜘蛛、升阳之焰、血焰、火之操纵者、升阳之魂、朝圣雪傀儡

**模组 Java 模型（6）**
升阳之柱、红阳之柱、烈焰之柱、紫霆之柱、血柱、碧翠方碑（共用 `MonolithModel`：14×50×14 方碑）

**其他 Java 模型（3）**
缄默司仪·下界信使、凋零石碑、天启潜影贝

### GeckoLib 对齐规则

逐条对照 GeckoLib 4.8.2 的 `BakedModelFactory` / `GeoQuad` / `RenderUtils` 源码：

- 顶点坐标 `/16`，X 取反：`x' = -(x + w)/16`
- 骨骼与立方体旋转：X、Y 取反，Z 不变，按 **Z → Y → X** 应用
- 盒子 UV：`WEST=(u+d+w, v+d)`、`EAST=(u, v+d)`、`NORTH=(u+d, v+d)`、`SOUTH=(u+d+w+d, v+d)`、`UP=(u+d, v)`、`DOWN=(u+d+w, v+d, w, -d)`
- 每个面的四个顶点顺序与 `GeoQuad` 一致；镜像时法线 X 取反
- 贴图按对应 `GeoModel.getTextureResource()` 绑定，不按文件名猜

### 原版 Java 模型

数据在 `src/data/javaModels.js`，逐块抄自：

- `STModel.createMesh()` / `createBodyLayer()`：头、鼻、帽、身体/长袍、宽袖、左右臂、腿，以及头顶光环和帽檐 `hat2`
- `ApostleModel.createBodyLayer()`：独立 UV 偏移（头 `1,0`、帽 `31,0`、身体 `16,20` / `1,38`）
- `ApostleTerminatorModel.createBodyLayer()`：无鼻子版本

渲染使用原版 `ModelPart.Cube` 盒子 UV，`PartPose` 的偏移/旋转原样保留，根节点统一乘 `1/16`。为使正面朝向相机，查看器对 Java 模型统一旋转 180°。

> Entity 303、衍生 303、晋升苍龙、起源·本末终始、天启巨蟒已从图鉴数据中移除，不展示条目与资料；使徒之影因缺少贴图暂不展示 3D。

### 新增模型

- GeckoLib：把 `.geo.json` 放 `public/models/geo/`、贴图放 `public/img/entity/`，在 `src/data/models.js` 加一行
- Java：在 `src/data/javaModels.js` 里按 `part/box` 结构补充 `createMesh()`，并在 `models.js` 注册 `kind: 'java'`

## 部署

仅需静态浏览和本地预览时，`pnpm build` 后把 `dist/` 丢到任意静态托管即可（Nginx、Cloudflare Pages、GitHub Pages）。路由是 Hash 模式，不需要服务端 rewrite。

## 已知限制

- 模型为静态姿势，暂未播放 `.animation.json` 动画
- 逐面 UV 的 `uv_rotation` 仅支持 0°
- 移动端模型区高 320px，可拖动旋转
