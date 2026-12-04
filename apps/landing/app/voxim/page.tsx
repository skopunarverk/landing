import type { Metadata } from "next";
import { DownloadSection } from "../components/site/DownloadSection";
import { ActionLink } from "../components/ui/ActionLink";
import { Eyebrow } from "../components/ui/Eyebrow";
import { MetricStrip } from "../components/ui/MetricStrip";
import { PageContainer } from "../components/ui/PageContainer";
import { SectionHeading } from "../components/ui/SectionHeading";
import { StatusBadge } from "../components/ui/StatusBadge";
import { siteConfig } from "../lib/site";
import { VoximFrame } from "./VoximFrame";
import { VoximGallery } from "./VoximGallery";
import { voximSubpages } from "./voximData";
import styles from "./voxim.module.css";

export const metadata: Metadata = {
  title: `Voxim｜UE 5.8 原生体素 MMO 客户端 · ${siteConfig.name}`,
  description:
    "Voxim 是 Sköpunarverk 的 Unreal Engine 5.8 原生体素 MMO 客户端：通过不可变渲染快照将微格体素完整接入 Nanite、Lumen 与 VSM，呈现青岚驿、Sevara 法术工坊、Hello 54 动量力场、Prefab 编辑器与 4D 音频。",
  openGraph: {
    title: `Voxim｜UE 5.8 原生体素 MMO 客户端 · ${siteConfig.name}`,
    description:
      "体素为真值，光影归实时：Nanite/ISM + Lumen/VSM 渲染管线、青岚驿内测关卡、Sevara 原语法术工坊与 Prefab 编辑器 v0.5。",
    type: "website",
    locale: "zh_CN",
    url: "/voxim",
    images: [{ url: "/voxim/og-voxim.png", width: 1200, height: 675, alt: "Voxim 青岚驿暮色庭院 UE 5.8 Lumen 实机画面" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Voxim｜UE 5.8 原生体素 MMO 客户端 · ${siteConfig.name}`,
    description: "Unreal Engine 5.8 原生体素 MMO 客户端：Nanite/Lumen 实时光影、青岚驿、动量力场与 Sevara 法术工坊。",
    images: ["/voxim/og-voxim.png"],
  },
};

export default function VoximPage() {
  return (
    <VoximFrame active="overview">
      <PageContainer
        as="section"
        width="wide"
        className="grid min-h-[calc(100svh-120px)] items-center gap-12 pb-16 pt-12 lg:grid-cols-[0.94fr_1.06fr] lg:gap-14 lg:py-16"
      >
        <div className="max-w-2xl" data-v2-reveal>
          <Eyebrow tone="accent" dot>
            Voxim · Unreal Engine 5.8 · 青岚内测 r4（Hello 54）
          </Eyebrow>
          <h1 className="mt-7 text-[clamp(2.35rem,4.3vw,4.55rem)] font-[760] leading-[1.06] tracking-[-0.048em] text-white">
            体素为世界真值，
            <br />
            <span className={styles.jadeGradient}>光影与视听归实时。</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-fg-muted sm:text-[1.05rem] sm:leading-9">
            <strong className="text-white">Voxim</strong> 是连接{" "}
            <a href={siteConfig.links.runtime} className="font-semibold text-accent-cyan underline decoration-accent-cyan/45 underline-offset-4 hover:text-white">ex_mmo_cluster</a>{" "}
            的唯一 Unreal Engine 5.8 客户端。它将“世界是什么”与“如何被 UE 渲染”彻底解耦，通过版本化不可变快照把体素地形与微格建筑完整接入 Nanite、Lumen 与 VSM，呈现青岚驿、Sevara 法术工坊、动量力场与 4D 音频。
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <ActionLink variant="primary" shape="rounded" href="#download" endIcon="↓" iconMotion="down">
              下载青岚启动器
            </ActionLink>
            <ActionLink variant="secondary" shape="rounded" href="/voxim/magic" endIcon="→" iconMotion="none">
              探索魔法、动量与 VFX
            </ActionLink>
            <ActionLink variant="quiet" shape="rounded" href={siteConfig.links.voximRepo} target="_blank" endIcon="↗">
              GitHub 源码
            </ActionLink>
          </div>

          <MetricStrip
            className="mt-12 max-w-xl"
            metrics={[
              { value: "UE 5.8", label: "Nanite · Lumen · VSM" },
              { value: "Hello 54", label: "青岚内测 20261202-r4" },
              { value: "16 / 62", label: "魔法预设与 24-bit 干声" },
            ]}
          />
        </div>

        <div className="relative w-full" data-v2-reveal>
          <div className={styles.heroFrame}>
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 font-mono text-[0.6rem] tracking-[0.12em] text-fg-dim sm:px-5">
              <span className="flex items-center gap-2 text-[#f4b860]">
                <i className="size-1.5 rounded-full bg-[#5de0c0] shadow-[0_0_8px_#5de0c0]" aria-hidden="true" />
                IN-ENGINE CAPTURE · L_QINGLAN
              </span>
              <span>DX12 · LUMEN / VSM</span>
            </div>
            <a
              href="/voxim/gallery"
              className="block aspect-video w-full overflow-hidden bg-[#060a0b] outline-none focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-accent-cyan"
              aria-label="进入 Voxim 实机图集"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/voxim/qinglan-dusk.webp"
                alt="Voxim 青岚驿暮色庭院实机截图，展现微格飞檐、灯笼 Lumen 全局光照与远山"
                width={1536}
                height={864}
                decoding="async"
                className="h-full w-full object-cover"
              />
            </a>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-xs text-fg-muted sm:px-5">
              <span>微格飞檐、暖色灯笼间接光与远山地形均来自服务端权威体素快照</span>
              <span className="font-mono text-[0.62rem] text-[#5de0c0]">青岚驿实景</span>
            </div>
          </div>
        </div>
      </PageContainer>

      <PageContainer as="section" className="py-16 sm:py-24">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="CLIENT ARCHITECTURE · FOUR DEEP DIVES"
          title={
            <>
              四个站内专页，
              <br />
              完整展开渲染、魔法、玩法与图集。
            </>
          }
          description="客户端只做预测与沉浸呈现，绝不伪造世界真值；所有体素修改、材料余额、法术能耗与人体状态均与 ex_mmo_cluster 实时对齐。"
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {voximSubpages.map((door) => (
            <a
              key={door.href}
              href={door.href}
              data-v2-reveal
              className={`${styles.stoneCard} group flex flex-col p-6 outline-none focus-visible:outline-2 focus-visible:outline-accent-cyan`}
            >
              <div className="flex items-center justify-between gap-3">
                <StatusBadge tone={door.tone} dot>{door.badge}</StatusBadge>
                <span className="font-mono text-xs text-fg-dim">{door.index}</span>
              </div>
              <h3 className="mt-7 text-xl font-semibold tracking-[-0.03em] text-white">{door.title}</h3>
              <p className="mt-3 text-sm leading-7 text-fg-muted">{door.summary}</p>
              <span className="mt-auto inline-flex items-center gap-2 border-t border-white/10 pt-5 font-mono text-xs text-[#f4b860] transition-colors group-hover:text-white">
                {door.cta} <span aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </div>

        <figure data-v2-reveal className={`${styles.stageFrame} mt-8`}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3 font-mono text-[0.62rem]">
            <span className="text-[#f4b860]">SIGNATURE PROOF · ORTHOGONAL VOXEL BLAST (2600K HOT VS 0K COLD)</span>
            <a href="/voxim/magic" className="text-[#5de0c0] hover:text-white">进入魔法与动量专页 →</a>
          </div>
          <div className="bg-[#06090c] p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/voxim/fireblast-hot-vs-cold.webp"
              alt="Voxim NS_FireBlast 热爆 2600K 与冷爆 0K 六帧正交对照时间线"
              width={1920}
              height={441}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-lg"
            />
          </div>
          <figcaption className="border-t border-white/10 px-5 py-4 text-xs leading-6 text-fg-muted">
            <strong className="text-white">物理正交的全体素爆裂：</strong>上排 2600K 热爆火球与下排 0K 冷爆气浪共享同一力学冲击波穹顶，热辐射与冲击波互不耦合，配合 4D 回吸真空音频呈现。
          </figcaption>
        </figure>
      </PageContainer>

      <DownloadSection tone="voxim" />

      <PageContainer as="section" id="showcase" className="scroll-mt-24 pb-24 pt-10 sm:pb-32">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="LIVE CAPTURES · 10 IN-ENGINE SHOTS"
          title={
            <>
              十组实机画面，
              <br />
              看体素世界如何被光影与物理点亮。
            </>
          }
          description="支持按「青岚与园林 / 魔法与特效 / 建造与生态」分类筛选，点击任意主图可全屏检视细节。"
        />
        <VoximGallery />
      </PageContainer>
    </VoximFrame>
  );
}
