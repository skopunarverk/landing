import { siteConfig } from "@/app/lib/site";
import { ActionLink } from "../ui/ActionLink";
import { PageContainer } from "../ui/PageContainer";
import { BrandLockup } from "./BrandLockup";
import { NavigationLinks } from "./NavigationLinks";
import type { NavItem } from "./types";

export type SiteHeaderProps = {
  brandHref: string;
  mainHref: string;
  navItems: readonly NavItem[];
};

export function SiteHeader({ brandHref, mainHref, navItems }: SiteHeaderProps) {
  return (
    <>
      <a className="site-skip-link" href={mainHref}>
        跳到正文
      </a>
      <header className="sticky top-0 z-50 border-b border-line bg-canvas/80 backdrop-blur-xl">
        <PageContainer width="wide" className="flex h-20 items-center justify-between gap-4">
          <BrandLockup href={brandHref} />
          <nav className="hidden items-center gap-1 md:flex" aria-label={`${siteConfig.name} 主导航`}>
            <NavigationLinks items={navItems} />
          </nav>
          <div className="hidden items-center gap-2.5 md:flex">
            <ActionLink href="#download" variant="secondary" size="sm" shape="rounded" endIcon="↓" iconMotion="down">
              下载启动器
            </ActionLink>
            <ActionLink
              className="hidden xl:inline-flex"
              href={siteConfig.links.github}
              target="_blank"
              variant="quiet"
              size="sm"
              shape="rounded"
              endIcon="↗"
            >
              GitHub
            </ActionLink>
          </div>
          <details className="group relative ml-auto md:hidden">
            <summary
              className="grid size-11 cursor-pointer list-none place-items-center rounded-[0.8rem] border border-white/10 bg-white/[0.035] text-fg-muted outline-none transition-[transform,border-color,background-color,color] duration-200 marker:hidden hover:border-accent-cyan/40 hover:text-fg focus-visible:outline-2 focus-visible:outline-accent-cyan active:scale-95 group-open:border-accent-cyan/40 group-open:bg-accent-cyan/[0.08] group-open:text-accent-cyan"
              aria-label="打开导航菜单"
            >
              •••
            </summary>
            <nav
              className="absolute right-0 top-12 grid w-56 gap-1 rounded-2xl border border-line bg-surface-strong/95 p-2 shadow-panel backdrop-blur-2xl"
              aria-label={`${siteConfig.name} 移动端导航`}
            >
              <NavigationLinks items={navItems} />
              <div className="mt-1 border-t border-line pt-1">
                <a
                  className="flex min-h-10 items-center justify-between rounded-[0.72rem] px-3.5 py-2 text-[0.75rem] tracking-[0.06em] text-fg-muted hover:bg-white/[0.055] hover:text-fg"
                  href={siteConfig.links.accountPortal}
                  target="_blank"
                  rel="noreferrer"
                >
                  账号中心 <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="flex min-h-10 items-center justify-between rounded-[0.72rem] px-3.5 py-2 text-[0.75rem] tracking-[0.06em] text-fg-muted hover:bg-white/[0.055] hover:text-fg"
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </nav>
          </details>
        </PageContainer>
      </header>
    </>
  );
}
