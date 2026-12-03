import type { Metadata } from "next";
import { ActionLink } from "../../components/ui/ActionLink";
import { Eyebrow } from "../../components/ui/Eyebrow";
import { PageContainer } from "../../components/ui/PageContainer";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { cn } from "@/app/lib/cn";
import { siteConfig } from "../../lib/site";
import { VoximFrame } from "../VoximFrame";
import { VoximGallery } from "../VoximGallery";
import { voximScreenshots } from "../voximData";
import styles from "../voxim.module.css";

export const metadata: Metadata = {
  title: `实机图集与青岚纪实｜Voxim · ${siteConfig.name}`,
  description:
    "Voxim 10 组实机截图图集：UE 5.8 Lumen 青岚驿昼夜与暮色、如园园林、热爆与冷爆正交时间线、12 态全体素魔法矩阵、Sevara 工坊、Prefab 编辑器 v0.5 与四季林木。",
};

export default function VoximGalleryPage() {
  return (
    <VoximFrame active="gallery">
      <PageContainer as="section" className="pb-12 pt-16 sm:pt-20">
        <div className="max-w-3xl" data-v2-reveal>
          <Eyebrow tone="accent" dot>Voxim · 10 组实机图集 · 青岚 r4 &amp; VFX 校验</Eyebrow>
          <h1 className="mt-6 text-[clamp(2.2rem,4.4vw,4.4rem)] font-[760] leading-[1.06] tracking-[-0.048em] text-white">
            十组 UE 5.8 实机画面，
            <br />
            <span className={styles.jadeGradient}>记录体素世界真实呈现。</span>
          </h1>
          <p className="mt-6 text-base leading-8 text-fg-muted sm:text-lg">
            全部画面均取自 Voxim 真实引擎与公网内测版本（含 20261202-qinglan-r4 实机冒烟、全体素 Niagara 魔法校验与四季林木回归实拍），非离线渲染概念图。
          </p>
        </div>

        <VoximGallery />
      </PageContainer>

      <PageContainer as="section" className="pb-24 pt-12 sm:pb-32">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="SCENE CATALOG · ALL TEN CAPTURES"
          title="完整实机画面索引。"
          description="从青岚昼夜与如园建筑，到正交热冷爆、12 态体素魔法、Sevara 工坊、Prefab 编辑器与四季林木。"
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {voximScreenshots.map((shot, index) => (
            <article key={shot.id} data-v2-reveal className={`${styles.stoneCard} flex flex-col overflow-hidden`}>
              <div className="aspect-video w-full overflow-hidden bg-[#060a0b]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  decoding="async"
                  className={cn("h-full w-full", shot.fit === "contain" ? "object-contain p-1.5" : "object-cover")}
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <StatusBadge tone={shot.tone} dot>{shot.badge}</StatusBadge>
                  <span className="font-mono text-[0.6rem] text-fg-dim">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{shot.title}</h3>
                <p className="mt-1.5 font-mono text-[0.62rem] text-[#5de0c0]">{shot.scene} · {shot.captureRef}</p>
                <p className="mt-3 text-xs leading-6 text-fg-muted">{shot.caption}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
          <ActionLink variant="secondary" shape="rounded" href="/voxim" endIcon="←" iconMotion="none">
            返回 Voxim 主页
          </ActionLink>
          <ActionLink variant="primary" shape="rounded" href={siteConfig.links.voximRepo} target="_blank" endIcon="↗">
            访问 Voxim GitHub 仓库
          </ActionLink>
        </div>
      </PageContainer>
    </VoximFrame>
  );
}
