import type { Metadata } from "next";
import { ActionLink } from "../../components/ui/ActionLink";
import { Eyebrow } from "../../components/ui/Eyebrow";
import { PageContainer } from "../../components/ui/PageContainer";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { siteConfig } from "../../lib/site";
import { SekaiFrame } from "../SekaiFrame";
import { SekaiGallery } from "../SekaiGallery";
import { sekaiScreenshots } from "../sekaiData";
import styles from "../sekai.module.css";

export const metadata: Metadata = {
  title: `实机图集与复现｜Sekai · ${siteConfig.name}`,
  description:
    "Sekai 六组可复现实机截图画廊：Peel (2007) 柯本气候带、Stommel 暖寒流、3D 球体、Equal Earth 地形与流域水系、海岸线连续 LOD 与 13 类成矿带。",
};

export default function SekaiGalleryPage() {
  return (
    <SekaiFrame active="gallery">
      <PageContainer as="section" className="pb-12 pt-16 sm:pt-20">
        <div className="max-w-3xl" data-v2-reveal>
          <Eyebrow tone="accent" dot>Sekai · 实机图集 · Seed 42 &amp; 27276201</Eyebrow>
          <h1 className="mt-6 text-[clamp(2.3rem,4.6vw,4.6rem)] font-[760] leading-[1.06] tracking-[-0.05em] text-white">
            六组可复现实机视图，
            <br />
            <span className={styles.gradientTitle}>检视同一颗星球的不同层面。</span>
          </h1>
          <p className="mt-6 text-base leading-8 text-fg-muted sm:text-lg">
            以下画面均截取自 Sekai v0.2.0 实际运行结果。你可以在 WebGPU 线上版或桌面版输入相同种子（Seed 42 / 27276201）复现一致的地形、气候、洋流与矿藏分布。
          </p>
        </div>

        <SekaiGallery />
      </PageContainer>

      <PageContainer as="section" className="pb-24 pt-12 sm:pb-32">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="CATALOG · ALL SIX VIEWS"
          title="视图清单与复现参数。"
          description="浅色与深色主题可一键切换；2D Equal Earth、等距圆柱与 3D 球体共享同一份已验证球面产物。"
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {sekaiScreenshots.map((shot, index) => (
            <article key={shot.id} data-v2-reveal className={`${styles.surfaceCard} flex flex-col overflow-hidden`}>
              <div className="aspect-video w-full overflow-hidden bg-[#070b1a]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={1536}
                  height={864}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <StatusBadge tone={shot.tone} dot>{shot.badge}</StatusBadge>
                  <span className="font-mono text-[0.6rem] text-fg-dim">0{index + 1} · {shot.theme}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{shot.title}</h3>
                <p className="mt-1.5 font-mono text-[0.62rem] text-accent-cyan">{shot.seed} · {shot.projection}</p>
                <p className="mt-3 text-xs leading-6 text-fg-muted">{shot.caption}</p>
              </div>
            </article>
          ))}
        </div>

        <div className={`${styles.wipBanner} mt-10 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between`} data-v2-reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-positive">COMMUNITY SHOWCASE · FREE CREATIVE OUTPUT</p>
            <p className="mt-2 text-sm leading-7 text-fg-muted">
              用 Sekai 生成的地图画面与气候／矿藏数据可自由用于小说、跑团、设定集与独立游戏。欢迎将你的世界截图投稿到官方社区作品墙，或开启右下角可隐藏制图角标分享。
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ActionLink variant="secondary" shape="pill" href={siteConfig.links.sekaiShowcase} target="_blank" endIcon="↗">
              浏览社区作品墙
            </ActionLink>
            <ActionLink variant="quiet" shape="pill" href="/sekai/roadmap" endIcon="→" iconMotion="none">
              查看社会层 WIP
            </ActionLink>
          </div>
        </div>
      </PageContainer>
    </SekaiFrame>
  );
}
