# Sköpunarverk Design System

## 1. 品牌真相

- 面向用户的唯一主品牌名：`Sköpunarverk`。
- 全大写展示：`SKÖPUNARVERK`。
- npm、路径与机器标识：`skopunarverk`。
- 面向玩家与访客对外自然呈现：**青岚**（在线世界）、**《世界书》TheWorldBook**（世界设定）与 **赛瓦拉 Sevara**（魔法语言）。
- `Genesis` 只表示本地顶层协作工作区，不得出现在 landing 的对外界面与元数据中。
- 面向访客的主界面与文案不出现内部研发代号、协议版本号或工程技术栈术语。

品牌名称、描述、链接与启动器下载配置统一维护在 `app/lib/site.ts`。

## 2. 分层

```text
app/lib/
├── site.ts                           品牌、链接与启动器下载真相源
└── cn.ts                             纯 class 组合工具
app/components/
├── ui/                               无业务含义的设计系统组件
│   ├── ActionLink.tsx
│   ├── CopyTextButton.tsx
│   ├── Eyebrow.tsx
│   ├── MetricStrip.tsx
│   ├── PageContainer.tsx
│   ├── SectionHeading.tsx
│   └── StatusBadge.tsx
└── site/                             品牌、导航、下载与站点外壳
    ├── BrandLockup.tsx
    ├── DownloadSection.tsx
    ├── NavigationLinks.tsx
    ├── SiteFooter.tsx
    └── SiteHeader.tsx
app/styles/theme.css                  Tailwind 4 CSS-first 语义令牌
app/globals.css                       基础样式与页面视觉样式入口
```

每个 `.tsx` 公共组件文件只定义一个 React 组件。页面和组件直接导入具体文件，不使用混合 Server / Client 的顶层 barrel；组件专属 Props 与静态 variant 映射和组件共置，共享类型才进入 `types.ts`。

## 3. 语义令牌

组件只消费这些语义 utility：

- `bg-canvas`、`bg-surface`、`bg-surface-strong`
- `text-fg`、`text-fg-muted`、`text-fg-dim`
- `border-line`
- `text-accent-cyan`、`text-accent-violet`、`text-accent-magenta`、`text-accent-gold`
- `text-positive`
- `ease-emphasized`、`shadow-panel`、`shadow-floating`

## 4. 公共组件

- `PageContainer`：统一 1344 / 1440 宽度和响应式 gutter。
- `ActionLink`：`primary | secondary | quiet`、`sm | md`、`rounded | pill`。
- `Eyebrow`：章节短标签，可选状态点。
- `StatusBadge`：受控 tone 与可选状态点。
- `MetricStrip`：三项指标结构。
- `SectionHeading`：`split | center` 章节标题。
- `SiteHeader` / `SiteFooter` / `BrandLockup` / `DownloadSection`：站点外壳与下载模块。

新增区块优先组合这些组件，不复制已有 class 列表。

## 5. Tailwind 约定

1. 使用 Tailwind 4 CSS-first 配置，不新增 `tailwind.config.js`。
2. variant 必须映射到完整静态 class；禁止 `bg-${tone}` 一类动态拼接。
3. React 组件负责跨文件重复；`globals.css` 只负责复杂伪元素、径向光晕与卡片装饰。
4. 不用 `@apply` 重建传统 BEM 组件。
5. `className` 只用于外层布局；颜色、尺寸和状态使用受控 props。
6. 移动优先，尊重 `prefers-reduced-motion: reduce`。
7. 一组件一文件；通用 UI 与站点外壳之间不建立跨层聚合入口。

## 6. 验收

- `/` 需通过 SSR 渲染测试，且 `/v2` 返回 404。
- 运行 `pnpm build`、`pnpm lint`、`pnpm test`、`pnpm cloudflare:check`。
- 浏览器至少检查桌面（1440px）与手机（390px）宽度。
- 检查图片加载、键盘焦点、横向溢出、控制台错误与对比度。
