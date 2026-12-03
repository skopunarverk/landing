import type { Metadata } from "next";
import { ActionLink } from "../components/ui/ActionLink";
import { Eyebrow } from "../components/ui/Eyebrow";
import { MetricStrip } from "../components/ui/MetricStrip";
import { PageContainer } from "../components/ui/PageContainer";
import { SectionHeading } from "../components/ui/SectionHeading";
import { StatusBadge } from "../components/ui/StatusBadge";
import { siteConfig } from "../lib/site";
import { SekaiFrame } from "./SekaiFrame";
import { SekaiGallery } from "./SekaiGallery";
import { climateLedger, platformComparison } from "./sekaiData";
import styles from "./sekai.module.css";

export const metadata: Metadata = {
  title: `Sekai｜物理驱动的球面世界与气候生成器 · ${siteConfig.name}`,
  description:
    "Sekai 使用 Rust、egui 与 wgpu 构建：在球面地形上直接求解 Stommel 大洋环流、12 个月季节能量平衡、行星风带、地形雨与流域水文，同步驱动 2D 等面积投影与 3D 球体。",
  openGraph: {
    title: `Sekai｜物理驱动的球面世界与气候生成器 · ${siteConfig.name}`,
    description:
      "不是画出来的气候，而是算出来的世界：2D/3D 同源球面地形、风驱大洋环流、12 个月季节气候、15 类柯本分区与 9 类潜在植被带。",
    type: "website",
    locale: "zh_CN",
    url: "/sekai",
    images: [
      {
        url: "/sekai/og-sekai.png",
        width: 1200,
        height: 675,
        alt: "Sekai 3D 球体视图与实时气候水文检视栏",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Sekai｜物理驱动的球面世界与气候生成器 · ${siteConfig.name}`,
    description:
      "物理正确的幻想世界气候生成器：Stommel 暖寒流、12 月能量平衡、季风与地形雨影，支持 WebGPU 浏览器直接体验。",
    images: ["/sekai/og-sekai.png"],
  },
};

const subpageDoors = [
  {
    index: "01",
    badge: "CLIMATE ENGINE",
    tone: "cyan" as const,
    title: "物理气候引擎",
    summary:
      "拆解 Stommel 暖寒流、12 月傅里叶能量平衡、三圈风带与季风、Bolton–LCL 地形雨影及 Budyko–Fu 水热闭合，以及 DiagnosticSeasonalV1 / C2LayeredV1 双档求解。",
    href: "/sekai/climate",
    cta: "阅读气候物理机制",
  },
  {
    index: "02",
    badge: "LIVE ATLAS",
    tone: "gold" as const,
    title: "实机图集与复现",
    summary:
      "检视 6 组来自 Seed 42 与 Seed 27276201 的实机截图：柯本气候、洋流、3D 球体、Equal Earth 河网、连续海岸 LOD 与 13 类成矿带。",
    href: "/sekai/gallery",
    cta: "浏览全部实机视图",
  },
  {
    index: "03",
    badge: "FOUNDATION & SOCIETY WIP",
    tone: "green" as const,
    title: "自然底座与社会层（WIP）",
    summary:
      "查看当前 v0.2.0 公开交付的自然与站点导出能力，以及从自然因果向上生长的 M1–M4 人文地理与社会层分阶段研发路线。",
    href: "/sekai/roadmap",
    cta: "查看路线与 WIP 边界",
  },
] as const;

export default function SekaiPage() {
  return (
    <SekaiFrame active="overview">
      <PageContainer
        as="section"
        width="wide"
        className="grid min-h-[calc(100svh-120px)] items-center gap-12 pb-16 pt-12 lg:grid-cols-[0.94fr_1.06fr] lg:gap-14 lg:py-16"
      >
        <div className="relative z-20 max-w-2xl" data-v2-reveal>
          <Eyebrow tone="accent" dot>
            Sekai · v0.2.0 · Rust / egui / wgpu
          </Eyebrow>
          <h1 className="mt-7 text-[clamp(2.35rem,4.25vw,4.55rem)] font-[760] leading-[1.06] tracking-[-0.048em] text-white">
            让幻想世界的气候，
            <br />
            <span className={styles.gradientTitle}>经得起物理推敲。</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-fg-muted sm:text-[1.06rem] sm:leading-9">
            Sekai 是面向世界观设定、跑团与独立游戏创作的球面世界地图生成器。它直接在球面地形上求解大洋暖寒流、12 个月季节能量平衡、三圈风带、地形雨影与全流域水文，以同一份已验证产物驱动 2D 等面积投影与 3D 球体。
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <ActionLink
              variant="primary"
              shape="pill"
              href={siteConfig.links.sekaiApp}
              target="_blank"
              endIcon="↗"
            >
              在线体验（WebGPU）
            </ActionLink>
            <ActionLink
              variant="secondary"
              shape="pill"
              href="/sekai/climate"
              endIcon="→"
              iconMotion="none"
            >
              深入物理气候引擎
            </ActionLink>
            <ActionLink
              variant="quiet"
              shape="pill"
              href={siteConfig.links.sekaiReleases}
              target="_blank"
              endIcon="↗"
            >
              下载桌面版
            </ActionLink>
          </div>

          <MetricStrip
            className="mt-12 max-w-xl"
            metrics={[
              { value: "12 个月", label: "周期季节气候求解" },
              { value: "15 / 9", label: "柯本气候与植被带" },
              { value: "< 10⁻⁷", label: "能量与水汽闭合" },
            ]}
          />
        </div>

        <div className="relative w-full" data-v2-reveal>
          <div className={styles.heroFrame}>
            <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 font-mono text-[0.6rem] tracking-[0.12em] text-fg-dim sm:px-5">
              <span className="flex items-center gap-2 text-accent-cyan">
                <i className="size-1.5 rounded-full bg-positive shadow-[0_0_8px_var(--color-positive)]" aria-hidden="true" />
                LIVE CAPTURE · 3D GLOBE
              </span>
              <span>SEED 42 · 34,031 CELLS</span>
            </div>
            <a
              href="/sekai/gallery"
              className="block aspect-video w-full overflow-hidden bg-[#070b1a] outline-none focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-accent-cyan"
              aria-label="进入 Sekai 实机图集页"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/sekai/globe-3d-dark.webp"
                alt="Sekai 深色主题 3D 球体实机截图，展示地形、河网、0 °C 冰冻线与右侧实时气候检视"
                width={1536}
                height={864}
                decoding="async"
                className="h-full w-full object-cover"
              />
            </a>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-3 text-xs text-fg-muted sm:px-5">
              <span>右侧面板实时读取气温、辐射、Budyko 径流与 Eady 风暴轴</span>
              <span className="font-mono text-[0.62rem] text-positive">v0.2.0 实机画面</span>
            </div>
          </div>
        </div>
      </PageContainer>

      <PageContainer as="section" className="py-16 sm:py-24">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="ATLAS STRUCTURE · THREE DEEP DIVES"
          title={
            <>
              三个站内专页，
              <br />
              分别检视物理、画面与社会路线。
            </>
          }
          description="从球面物理求解内核、六组可复现实机截图，到正在分阶段研发的人文地理与社会层（WIP），可按关注点直接进入对应专页。"
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {subpageDoors.map((door) => (
            <a
              key={door.href}
              href={door.href}
              data-v2-reveal
              className={`${styles.surfaceCard} group flex flex-col p-6 outline-none focus-visible:outline-2 focus-visible:outline-accent-cyan sm:p-7`}
            >
              <div className="flex items-center justify-between gap-3">
                <StatusBadge tone={door.tone} dot>{door.badge}</StatusBadge>
                <span className="font-mono text-xs text-fg-dim">{door.index}</span>
              </div>
              <h3 className="mt-7 text-2xl font-semibold tracking-[-0.03em] text-white">{door.title}</h3>
              <p className="mt-3 text-sm leading-7 text-fg-muted">{door.summary}</p>
              <span className="mt-auto inline-flex items-center gap-2 border-t border-line pt-5 font-mono text-xs tracking-[0.06em] text-positive transition-colors group-hover:text-white">
                {door.cta} <span aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </div>

        <div
          data-v2-reveal
          className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4"
        >
          {climateLedger.map((item) => (
            <div key={item.label} className="bg-[#070b1d]/92 p-5 sm:p-6">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-fg-dim">{item.label}</p>
              <p className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">{item.value}</p>
              <p className="mt-2 text-xs leading-6 text-fg-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </PageContainer>

      <PageContainer as="section" id="showcase" className="scroll-mt-24 py-16 sm:py-24">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="LIVE PREVIEW · SEED 42 & 27276201"
          title={
            <>
              六组实机画面，
              <br />
              看同一颗星球的物理切片。
            </>
          }
          description="下方可直接切换 6 个实机视图并全屏放大；如需完整参数说明与复现指南，可进入实机图集专页。"
        />
        <SekaiGallery />
      </PageContainer>

      <PageContainer as="section" id="access" className="scroll-mt-24 pb-24 pt-12 sm:pb-32">
        <div className="mb-8 grid gap-4 lg:grid-cols-2">
          {platformComparison.map((item) => (
            <article key={item.platform} data-v2-reveal className={`${styles.surfaceCard} p-6 sm:p-7`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-white">{item.platform}</h3>
                <StatusBadge tone={item.tone} dot>{item.badge}</StatusBadge>
              </div>
              <ul className="mt-5 space-y-2.5 text-sm leading-6 text-fg-muted">
                {item.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-cyan" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className={styles.ctaPanel} data-v2-reveal>
          <div className="relative z-10 max-w-4xl">
            <Eyebrow tone="accent">OPEN SOURCE · AGPL-3.0-ONLY · FREE CREATIVE OUTPUT</Eyebrow>
            <h2 className="mt-5 text-[clamp(2.1rem,4.4vw,4rem)] font-semibold leading-[1.06] tracking-[-0.05em] text-white">
              现在就生成一颗经得起追问的星球。
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-8 text-fg-muted sm:text-base">
              当前公开版（v0.2.0）交付自然世界与矿藏底座，人文社会层（M1–M4）正处于 WIP 研发中。生成的地图画面与气候／矿藏数据可自由用于小说、跑团与独立游戏创作。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ActionLink variant="primary" shape="pill" href={siteConfig.links.sekaiApp} target="_blank" endIcon="↗">
                启动 WebGPU 线上版
              </ActionLink>
              <ActionLink variant="secondary" shape="pill" href="/sekai/roadmap" endIcon="→" iconMotion="none">
                查看社会层 WIP 路线
              </ActionLink>
              <ActionLink variant="quiet" shape="pill" href={siteConfig.links.sekaiReleases} target="_blank" endIcon="↗">
                下载桌面版 Releases
              </ActionLink>
            </div>
          </div>
        </div>
      </PageContainer>
    </SekaiFrame>
  );
}
