import { GlobalHeader } from "@skopunarverk/ui/react";
import { siteConfig } from "@/app/lib/site";
import { cn } from "@/app/lib/cn";
import { ActionLink } from "../ui/ActionLink";
import { PageContainer } from "../ui/PageContainer";
import { chromeStyles } from "./chromeStyles";
import { NavigationLinks } from "./NavigationLinks";
import type { NavItem, SiteVisual } from "./types";

export type SiteHeaderProps = {
  visual: SiteVisual;
  brandHref: string;
  mainHref: string;
  navItems: readonly NavItem[];
  githubHref?: string;
  githubLabel?: string;
};

export function SiteHeader({
  visual,
  brandHref,
  mainHref,
  navItems,
  githubHref = siteConfig.links.github,
  githubLabel = "GitHub",
}: SiteHeaderProps) {
  const styles = chromeStyles[visual];
  return (
    <>
      <a className="site-skip-link" href={mainHref}>跳到正文</a>
      <GlobalHeader active="landing" />
      <div className={styles.header}>
        <PageContainer width="wide" className={cn("flex items-center", styles.inner)}>
          <a
            href={brandHref}
            className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-fg-dim transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-cyan"
          >
            Sköpunarverk · 项目群总览
          </a>
          <nav className={styles.desktopNav} aria-label={`${siteConfig.name} 页内导航`}>
            <NavigationLinks items={navItems} />
          </nav>
          <ActionLink
            className={styles.github}
            href={githubHref}
            target="_blank"
            variant="quiet"
            size="sm"
            shape={visual === "voxel" ? "pill" : "rounded"}
            endIcon="↗"
          >
            {githubLabel}
          </ActionLink>
          <details className="group relative ml-auto md:hidden">
            <summary
              className="grid size-10 cursor-pointer list-none place-items-center rounded-[0.8rem] border border-white/10 bg-white/[0.035] text-fg-muted outline-none transition-[transform,border-color,background-color,color] duration-200 marker:hidden hover:border-accent-cyan/40 hover:text-fg focus-visible:outline-2 focus-visible:outline-accent-cyan active:scale-95 group-open:border-accent-cyan/40 group-open:bg-accent-cyan/[0.08] group-open:text-accent-cyan"
              aria-label="打开页内导航菜单"
            >
              •••
            </summary>
            <nav
              className={cn(
                "absolute right-0 top-12 grid gap-1 rounded-2xl border border-line p-2 shadow-panel backdrop-blur-2xl",
                styles.mobilePanel,
              )}
              aria-label={`${siteConfig.name} 移动端导航`}
            >
              <NavigationLinks items={navItems} />
            </nav>
          </details>
        </PageContainer>
      </div>
    </>
  );
}
