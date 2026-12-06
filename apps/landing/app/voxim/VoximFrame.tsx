import type { ReactNode } from "react";
import { GlobalFooter, GlobalHeader } from "@skopunarverk/ui/react";
import { cn } from "@/app/lib/cn";
import { siteConfig } from "@/app/lib/site";
import { RevealManager } from "../components/motion/RevealManager";
import { ActionLink } from "../components/ui/ActionLink";
import { PageContainer } from "../components/ui/PageContainer";
import styles from "./voxim.module.css";

export type VoximSection = "overview" | "rendering" | "magic" | "gameplay" | "gallery";

export type VoximFrameProps = {
  active: VoximSection;
  children: ReactNode;
};

const voximNav: readonly { id: VoximSection; label: string; href: string }[] = [
  { id: "overview", label: "概览", href: "/voxim" },
  { id: "rendering", label: "渲染与视听", href: "/voxim/rendering" },
  { id: "magic", label: "魔法与动量", href: "/voxim/magic" },
  { id: "gameplay", label: "青岚与建造", href: "/voxim/gameplay" },
  { id: "gallery", label: "实机图集", href: "/voxim/gallery" },
] as const;

export function VoximFrame({ active, children }: VoximFrameProps) {
  return (
    <div
      data-visual="voxel"
      className={`${styles.page} min-h-screen overflow-x-clip text-fg selection:bg-[#5de0c0]/25 selection:text-white`}
    >
      <RevealManager />
      <div className={styles.voxelGrid} aria-hidden="true" />

      <a className="site-skip-link" href="#voxim-main">跳到正文</a>
      <GlobalHeader active="voxim" />

      <header className={styles.subHeader}>
        <PageContainer width="wide" className="flex flex-wrap items-center justify-between gap-4 py-3">
          <a
            href="/voxim"
            className={cn(
              styles.brandLink,
              "flex items-center gap-3 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-cyan",
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/voxim/voxim-appicon-dark.svg"
              alt=""
              width={36}
              height={36}
              decoding="async"
              aria-hidden="true"
              className={styles.brandMark}
            />
            <span>
              <strong className="block text-sm font-semibold tracking-[0.06em] text-white">Voxim</strong>
              <span className="block font-mono text-[0.55rem] uppercase tracking-[0.16em] text-[#5de0c0]">
                UE 5.8 Voxel Client · 青岚 Hello 54
              </span>
            </span>
          </a>

          <nav aria-label="Voxim 站内导航" className="flex flex-wrap items-center gap-1">
            {voximNav.map((item) => {
              const current = item.id === active;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-9 items-center rounded-lg border px-3.5 py-1.5 text-xs font-medium tracking-[0.04em] transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan",
                    current
                      ? "border-[#f4b860]/55 bg-[#f4b860]/[0.12] text-white"
                      : "border-transparent text-fg-muted hover:border-white/10 hover:bg-white/[0.04] hover:text-white",
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 xl:flex">
            <ActionLink variant="quiet" size="sm" shape="rounded" href={siteConfig.links.voximRepo} target="_blank" endIcon="↗">
              GitHub
            </ActionLink>
          </div>
        </PageContainer>
      </header>

      <main id="voxim-main" className="relative z-10">
        {children}
      </main>

      <div className="relative z-10 border-t border-white/10 bg-[#060a0b]/95">
        <PageContainer className="flex flex-col gap-4 py-6 font-mono text-[0.68rem] text-fg-dim sm:flex-row sm:items-center sm:justify-between">
          <span>Voxim · Unreal Engine 5.8 · Nanite / Lumen / VSM · 青岚内测版 20261202-r4（协议 Hello 54）</span>
          <a href={siteConfig.links.voximRepo} target="_blank" rel="noreferrer" className="text-[#5de0c0] hover:text-white">
            github.com/dyzdyz010/Voxim ↗
          </a>
        </PageContainer>
      </div>
      <GlobalFooter />
    </div>
  );
}
