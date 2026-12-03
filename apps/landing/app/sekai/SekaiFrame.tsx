import type { ReactNode } from "react";
import { GlobalFooter, GlobalHeader } from "@skopunarverk/ui/react";
import { cn } from "@/app/lib/cn";
import { siteConfig } from "@/app/lib/site";
import { RevealManager } from "../components/motion/RevealManager";
import { ActionLink } from "../components/ui/ActionLink";
import { PageContainer } from "../components/ui/PageContainer";
import styles from "./sekai.module.css";

export type SekaiSection = "overview" | "climate" | "gallery" | "roadmap";

export type SekaiFrameProps = {
  active: SekaiSection;
  children: ReactNode;
};

const sekaiNav: readonly { id: SekaiSection; label: string; href: string }[] = [
  { id: "overview", label: "概览", href: "/sekai" },
  { id: "climate", label: "物理气候", href: "/sekai/climate" },
  { id: "gallery", label: "实机图集", href: "/sekai/gallery" },
  { id: "roadmap", label: "自然与社会 WIP", href: "/sekai/roadmap" },
] as const;

export function SekaiFrame({ active, children }: SekaiFrameProps) {
  return (
    <div
      data-visual="voxel"
      className={`${styles.page} min-h-screen overflow-x-clip bg-canvas text-fg selection:bg-accent-cyan/25 selection:text-white`}
    >
      <RevealManager />
      <div className={styles.gridBackdrop} aria-hidden="true" />
      <div className={styles.auroraOcean} aria-hidden="true" />
      <div className={styles.auroraCurrent} aria-hidden="true" />

      <a className="site-skip-link" href="#sekai-main">跳到正文</a>
      <GlobalHeader active="sekai" />

      <header className={styles.subHeader}>
        <PageContainer width="wide" className="flex flex-wrap items-center justify-between gap-4 py-3">
          <a href="/sekai" className="group flex items-center gap-3 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-cyan">
            <span className={styles.compassBadge} aria-hidden="true">
              <span className={styles.compassNeedle} />
            </span>
            <span>
              <strong className="block text-sm font-semibold tracking-[0.06em] text-white">Sekai</strong>
              <span className="block font-mono text-[0.55rem] uppercase tracking-[0.16em] text-positive/85">
                Spherical Climate Atlas · v0.2.0
              </span>
            </span>
          </a>

          <nav aria-label="Sekai 站内导航" className="flex flex-wrap items-center gap-1">
            {sekaiNav.map((item) => {
              const current = item.id === active;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-9 items-center rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-[0.04em] transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan",
                    current
                      ? "border-positive/45 bg-positive/[0.12] text-white"
                      : "border-transparent text-fg-muted hover:border-line hover:bg-white/[0.04] hover:text-white",
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 xl:flex">
            <ActionLink variant="secondary" size="sm" shape="pill" href={siteConfig.links.sekaiApp} target="_blank" endIcon="↗">
              WebGPU 体验
            </ActionLink>
            <ActionLink variant="quiet" size="sm" shape="pill" href={siteConfig.links.sekaiRepo} target="_blank" endIcon="↗">
              GitHub
            </ActionLink>
          </div>
        </PageContainer>
      </header>

      <main id="sekai-main" className="relative z-10">
        {children}
      </main>

      <div className="relative z-10 border-t border-line bg-[#060c1a]/90">
        <PageContainer className="flex flex-col gap-4 py-6 text-xs text-fg-dim sm:flex-row sm:items-center sm:justify-between">
          <span>Sekai · Rust / egui / wgpu · AGPL-3.0-only · v0.2.0 自然世界底座已发布，人文社会层 WIP</span>
          <div className="flex flex-wrap items-center gap-4 font-mono text-[0.65rem]">
            <a href={siteConfig.links.sekaiApp} target="_blank" rel="noreferrer" className="text-positive hover:text-white">WebGPU ↗</a>
            <a href={siteConfig.links.sekaiReleases} target="_blank" rel="noreferrer" className="text-fg-muted hover:text-white">Releases ↗</a>
            <a href={siteConfig.links.sekaiShowcase} target="_blank" rel="noreferrer" className="text-fg-muted hover:text-white">作品墙 ↗</a>
          </div>
        </PageContainer>
      </div>
      <GlobalFooter />
    </div>
  );
}
