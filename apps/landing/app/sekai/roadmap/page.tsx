import type { Metadata } from "next";
import { ActionLink } from "../../components/ui/ActionLink";
import { Eyebrow } from "../../components/ui/Eyebrow";
import { PageContainer } from "../../components/ui/PageContainer";
import { PrincipleList } from "../../components/ui/PrincipleList";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { siteConfig } from "../../lib/site";
import { SekaiFrame } from "../SekaiFrame";
import { naturalCapabilities, societyRoadmap } from "../sekaiData";
import styles from "../sekai.module.css";

export const metadata: Metadata = {
  title: `自然底座与社会层 WIP｜Sekai · ${siteConfig.name}`,
  description:
    "Sekai 已交付的自然世界与矿藏底座、站点气候 V2 JSON 导出，以及从自然因果向上生长的 M1–M4 人文地理与社会层（WIP）研发路线。",
};

const pillarToneClasses = {
  cyan: styles.tonecyan,
  gold: styles.tonegold,
  violet: styles.toneviolet,
  green: styles.tonegreen,
  pink: styles.tonepink,
  neutral: styles.tonecyan,
} as const;

const designPrinciples = [
  ["单一真值，多视口同源", "2D 等面积投影、等距圆柱、3D 球体、悬停检视与站点导出读取同一份已验证球面产物。"],
  ["物理守恒先于经验修形", "不靠事后直方图拉色或纬度经验高斯凑结果；能量、水汽与径流账本全部可检视、可核验。"],
  ["零侵入分层演进", "自然世界底座保持独立稳定；人文与社会层按严格单向因果向上生长，不反改自然物理真值。"],
  ["诚实标明当前边界", "已发布的自然与矿藏底座可复现、可下载；正在研发的社会层与未解析亚格细节全部透明标注。"],
] as const;

export default function SekaiRoadmapPage() {
  return (
    <SekaiFrame active="roadmap">
      <PageContainer as="section" className="pb-14 pt-16 sm:pt-20">
        <div className="max-w-3xl" data-v2-reveal>
          <Eyebrow tone="accent" dot>Sekai · 自然世界底座与人文社会层（WIP）</Eyebrow>
          <h1 className="mt-6 text-[clamp(2.3rem,4.6vw,4.6rem)] font-[760] leading-[1.06] tracking-[-0.05em] text-white">
            从物理自然底座，
            <br />
            <span className={styles.gradientTitle}>向上生长出人类社会。</span>
          </h1>
          <p className="mt-6 text-base leading-8 text-fg-muted sm:text-lg">
            在 Sekai 的设计里，城市、道路、航线与政权不是随机撒点，而是气候带、大河灌溉、山脉关隘与成矿带的自然结果。当前公开版（v0.2.0）已交付完整的自然与矿藏底座，人文社会层正按 M1–M4 分阶段推进。
          </p>
        </div>

        <aside data-v2-reveal className={`${styles.wipBanner} mt-10 p-5 sm:p-6`}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-accent-gold">
                HONEST BOUNDARY · 当前公开版本边界
              </p>
              <p className="mt-2 text-sm leading-7 text-fg-muted">
                当前公开版本（<strong className="text-white">v0.2.0</strong>）交付的是完整的
                <strong className="text-white">自然世界与矿藏底座</strong>（地形、气候、洋流、流域水文、植被、13 类成矿带与站点导出）。M1–M4 人文与社会层（宜居度、聚落、陆海路网、文化与政体）正在分阶段研发与验证中，尚未随公开版发布。
              </p>
            </div>
            <StatusBadge tone="gold" dot className="shrink-0">社会层 WIP</StatusBadge>
          </div>
        </aside>
      </PageContainer>

      <PageContainer as="section" className="py-12 sm:py-20">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="HUMAN GEOGRAPHY ROADMAP · M1–M4 (WIP)"
          title="零侵入自然管线，四阶段单向因果生长。"
          description="人文模块以平行阶段只读消费已发布的自然产物，不反改任何自然物理字段，也不伪造无依据的绝对人口数字。"
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {societyRoadmap.map((stage) => (
            <article
              key={stage.code}
              data-v2-reveal
              className={`${styles.surfaceCard} ${styles.pillarCard} ${pillarToneClasses[stage.tone]} flex flex-col p-6 sm:p-7`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-sm font-semibold tracking-[0.14em] text-white">{stage.code}</span>
                <StatusBadge tone={stage.tone} dot>{stage.status}</StatusBadge>
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-[-0.025em] text-white">{stage.title}</h3>
              <p className="mt-2 font-mono text-[0.64rem] leading-5 text-accent-cyan/90">{stage.dependsOn}</p>
              <p className="mt-4 text-sm leading-7 text-fg-muted">{stage.description}</p>
            </article>
          ))}
        </div>
      </PageContainer>

      <PageContainer as="section" className="py-12 sm:py-20">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="SHIPPED IN V0.2.0 · NATURAL FOUNDATION"
          title="已经交付的自然与工程能力。"
          description="除了气候本体，v0.2.0 还补齐了连续海岸 LOD、13 类主导成矿带、轻量化配方闭环与带指纹的站点气候 V2 JSON 导出。"
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <figure data-v2-reveal className={styles.stageFrame}>
            <div className={styles.stageImageWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/sekai/coastline-lod.webp"
                alt="Sekai 海岸线连续 LOD 细化与流域细节实机截图"
                width={1536}
                height={864}
                loading="lazy"
                decoding="async"
                className={styles.stageImage}
              />
            </div>
            <figcaption className="p-5 text-sm leading-7 text-fg-muted">
              <strong className="text-white">连续海岸 LOD：</strong>按真实床面与海洋连通查询细化峡湾、岛链与入海河口，封闭低洼内陆不误判为海洋。
            </figcaption>
          </figure>

          <figure data-v2-reveal className={styles.stageFrame}>
            <div className={styles.stageImageWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/sekai/minerals-dark.webp"
                alt="Sekai v0.2.0 深色主题 30 板块与 13 类成矿带分布图"
                width={1536}
                height={864}
                loading="lazy"
                decoding="async"
                className={styles.stageImage}
              />
            </div>
            <figcaption className="p-5 text-sm leading-7 text-fg-muted">
              <strong className="text-white">13 类成矿带（v0.2.0）：</strong>随 30 板块造山带与陆架格局分布金属、能源、化工与奇幻矿藏，为后续 M3 资源贸易做好上游数据准备。
            </figcaption>
          </figure>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {naturalCapabilities.map((item) => (
            <article key={item.index} data-v2-reveal className={`${styles.surfaceCard} p-6 sm:p-7`}>
              <span className="font-mono text-xs text-accent-cyan">{item.index}</span>
              <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-fg-muted">{item.detail}</p>
            </article>
          ))}
        </div>
      </PageContainer>

      <PageContainer as="section" className="pb-24 pt-10 sm:pb-32">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="ENGINEERING DISCIPLINE"
          title="像工程仪器一样做地图工具。"
          description="Sekai 在 Sköpunarverk 中向上呼应 TheWorldBook 的大尺度地理设定，向下通过站点气候 V2 JSON 为 ex_mmo_cluster 提供宏观气候输入。"
        />
        <div className="mt-10" data-v2-reveal>
          <PrincipleList principles={designPrinciples} appearance="voxel" />
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <div className="flex flex-wrap gap-3">
            <ActionLink variant="secondary" shape="pill" href="/sekai/climate" endIcon="→" iconMotion="none">
              回看物理气候引擎
            </ActionLink>
            <ActionLink variant="quiet" shape="pill" href="/runtime" endIcon="→" iconMotion="none">
              查看下游运行时 ex_mmo_cluster
            </ActionLink>
          </div>
          <ActionLink variant="primary" shape="pill" href={siteConfig.links.sekaiApp} target="_blank" endIcon="↗">
            立即体验 v0.2.0
          </ActionLink>
        </div>
      </PageContainer>
    </SekaiFrame>
  );
}
