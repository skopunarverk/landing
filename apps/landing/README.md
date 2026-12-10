# Sköpunarverk Landing

Sköpunarverk 项目群的统一入口，展示 TheWorldBook、Sevara、Sekai、Voxim 与 ex_mmo_cluster 五个项目如何共同组成一个可被书写、计算、表达、运行和呈现的世界。

## 页面与站点结构

- `/`：Sköpunarverk 总体首页，顶部保留全局六站导航条，在首屏最上方用直达超链接说明五个项目的作用，并内置青岚分平台启动器下载（Windows / macOS，自动识别平台）、账号中心、SHA-256 校验与 QQ 群入口（`#download`）。
- `/sekai`、`/sekai/climate`、`/sekai/gallery`、`/sekai/roadmap`：Sekai 独立制图站，展示物理气候引擎、6 组实机图集与自然底座／社会层（WIP）路线。
- `/voxim`、`/voxim/rendering`、`/voxim/magic`、`/voxim/gameplay`、`/voxim/gallery`：Voxim 独立 UE 5.8 客户端站，展示 Nanite/Lumen 渲染管线、全体素魔法特效与 Hello 54 动量实体碰撞、青岚驿玩法与 Prefab 编辑器 v0.5、青岚分平台启动器下载（`/voxim#download`）以及 10 组可分类实机图集。
- `/runtime`、`/runtime/architecture`、`/runtime/simulation`、`/runtime/npc`：`ex_mmo_cluster` 独立运行时工程站，展示 8-App OTP 架构、能量守恒物理/人体与人机同权自治住民。
- `/worldbook/` 与 `/sevara/`：由同仓独立 Astro 站点承载，与根站共享顶层全局导航条。

## 本地运行

在仓库根目录执行：

```bash
pnpm install
pnpm --filter @skopunarverk/landing dev
```

## 验证

```bash
pnpm --filter @skopunarverk/landing build
pnpm --filter @skopunarverk/landing test
pnpm --filter @skopunarverk/landing lint
```

页面使用 Tailwind CSS 4。共享令牌位于 `app/styles/theme.css`；通用 UI、站点外壳和动效基础设施分别位于 `app/components/ui/`、`app/components/site/`、`app/components/motion/`。详细治理规则见 `DESIGN_SYSTEM.md`。

## Cloudflare 部署

正式站使用 Cloudflare Worker `skopunarverk`，并将 `skopunarverk.com` 作为 Worker Custom Domain。Worker 同时上传 `dist/client` 静态资源；SSR、RSC 和动态 metadata 由 Vinext Worker 处理。

```bash
pnpm --filter @skopunarverk/landing lint
pnpm --filter @skopunarverk/landing test
pnpm --filter @skopunarverk/landing cloudflare:types
pnpm --filter @skopunarverk/landing cloudflare:check
pnpm --filter @skopunarverk/landing deploy:cloudflare
```
