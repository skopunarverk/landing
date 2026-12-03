import type { ReactNode } from "react";
import { GlobalFooter, GlobalHeader } from "@skopunarverk/ui/react";
import { cn } from "@/app/lib/cn";
import { siteConfig } from "@/app/lib/site";
import { RevealManager } from "../components/motion/RevealManager";
import { ActionLink } from "../components/ui/ActionLink";
import { PageContainer } from "../components/ui/PageContainer";
import styles from "./runtime.module.css";

export type RuntimeSection = "overview" | "architecture" | "simulation" | "npc";

export type RuntimeFrameProps = {
  active: RuntimeSection;
  children: ReactNode;
};

const runtimeNav: readonly { id: RuntimeSection; label: string; href: string }[] = [
  { id: "overview", label: "概览", href: "/runtime" },
  { id: "architecture", label: "架构与并发", href: "/runtime/architecture" },
  { id: "simulation", label: "物理与人体", href: "/runtime/simulation" },
  { id: "npc", label: "自治住民", href: "/runtime/npc" },
] as const;

export function RuntimeFrame({ active, children }: RuntimeFrameProps) {
  return (
    <div
      data-visual="voxel"
      className={`${styles.page} min-h-screen overflow-x-clip text-fg selection:bg-accent-gold/25 selection:text-white`}
    >
      <RevealManager />
      <div className={styles.blueprintGrid} aria-hidden="true" />

      <a className="site-skip-link" href="#runtime-main">跳到正文</a>
      <GlobalHeader active="runtime" />

      <header className={styles.subHeader}>
        <PageContainer width="wide" className="flex flex-wrap items-center justify-between gap-4 py-3">
          <a href="/runtime" className="group flex items-center gap-3 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-cyan">
            <span className={styles.nodeEmblem} aria-hidden="true">EX</span>
            <span>
              <strong className="block font-mono text-sm font-semibold tracking-[0.04em] text-white">ex_mmo_cluster</strong>
              <span className="block font-mono text-[0.55rem] uppercase tracking-[0.16em] text-[#f2a65a]">
                Authoritative World Runtime · BEAM + Rust
              </span>
            </span>
          </a>

          <nav aria-label="ex_mmo_cluster 站内导航" className="flex flex-wrap items-center gap-1">
            {runtimeNav.map((item) => {
              const current = item.id === active;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-9 items-center rounded-lg border px-3.5 py-1.5 font-mono text-xs tracking-[0.04em] transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan",
                    current
                      ? "border-[#f2a65a]/50 bg-[#f2a65a]/[0.12] text-white"
                      : "border-transparent text-fg-muted hover:border-white/10 hover:bg-white/[0.04] hover:text-white",
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 xl:flex">
            <ActionLink variant="quiet" size="sm" shape="rounded" href={siteConfig.links.runtimeRepo} target="_blank" endIcon="↗">
              GitHub 源码
            </ActionLink>
          </div>
        </PageContainer>
      </header>

      <main id="runtime-main" className="relative z-10">
        {children}
      </main>

      <div className="relative z-10 border-t border-white/10 bg-[#07090e]/95">
        <PageContainer className="flex flex-col gap-4 py-6 font-mono text-[0.68rem] text-fg-dim sm:flex-row sm:items-center sm:justify-between">
          <span>ex_mmo_cluster · Elixir 1.20 / OTP 29 · Rustler NIF · QUIC · PostgreSQL 16 · Linux Server Only</span>
          <a href={siteConfig.links.runtimeRepo} target="_blank" rel="noreferrer" className="text-[#f2a65a] hover:text-white">
            github.com/dyzdyz010/ex_mmo_cluster ↗
          </a>
        </PageContainer>
      </div>
      <GlobalFooter />
    </div>
  );
}
