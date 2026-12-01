# Sköpunarverk Landing

Sköpunarverk 公共官网统一入口（`/`），面向玩家与世界观读者介绍青岚在线体素世界、《世界书》（TheWorldBook）与赛瓦拉（Sevara）魔法语言，并提供 Windows 启动器下载与账号中心入口。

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

页面使用 Tailwind CSS 4。共享令牌位于 `app/styles/theme.css`；通用 UI 与站点外壳组件分别位于 `app/components/ui/` 与 `app/components/site/`；启动器下载配置集中维护于 `app/lib/site.ts` 的 `launcherRelease`。详细治理规则见 `DESIGN_SYSTEM.md`。

## Cloudflare 部署

正式站使用 Cloudflare Worker `skopunarverk`，并将 `skopunarverk.com` 作为 Worker Custom Domain。Worker 同时上传 `dist/client` 静态资源；SSR、RSC 和动态 metadata 由 Vinext Worker 处理。

```bash
pnpm --filter @skopunarverk/landing lint
pnpm --filter @skopunarverk/landing test
pnpm --filter @skopunarverk/landing cloudflare:types
pnpm --filter @skopunarverk/landing cloudflare:check
pnpm --filter @skopunarverk/landing deploy:cloudflare
```
