import type { ReactNode } from "react";
import { siteConfig } from "@/app/lib/site";
import { CopyTextButton } from "../ui/CopyTextButton";
import { PageContainer } from "../ui/PageContainer";

export type SiteFooterProps = {
  description: ReactNode;
  statusLabel?: string;
  status: ReactNode;
};

const footerLinks = [
  { label: "《世界书》", href: siteConfig.links.worldBook, external: false },
  { label: "赛瓦拉", href: siteConfig.links.sevara, external: false },
  { label: "账号中心", href: siteConfig.links.accountPortal, external: true },
  { label: "GitHub", href: siteConfig.links.github, external: true },
] as const;

export function SiteFooter({ description, statusLabel, status }: SiteFooterProps) {
  return (
    <footer className="relative z-10 border-t border-line">
      <PageContainer className="flex flex-col gap-8 py-12 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <strong className="text-sm tracking-[0.18em] text-fg">{siteConfig.displayName}</strong>
          <p className="mt-2.5 max-w-md text-sm leading-6 text-fg-muted">{description}</p>
        </div>

        <div className="flex flex-col gap-3">
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-fg-muted" aria-label="页脚链接">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer" : undefined}
                className="transition-colors duration-200 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-cyan"
              >
                {link.label}
                {link.external ? (
                  <span className="ml-1 text-xs opacity-70" aria-hidden="true">
                    ↗
                  </span>
                ) : null}
              </a>
            ))}
          </nav>
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-fg-dim">
            <span>
              玩家交流 / 邀请码 QQ 群：
              <strong className="ml-1 font-mono text-fg-muted select-all">{siteConfig.community.qqGroup}</strong>
            </span>
            <CopyTextButton value={siteConfig.community.qqGroup} label="复制群号" />
          </div>
        </div>

        <div className="text-left lg:text-right">
          {statusLabel ? (
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-fg-dim">{statusLabel}</p>
          ) : null}
          <div className="mt-2 flex items-center gap-2 text-sm text-fg-muted lg:justify-end">
            <span className="status-dot" aria-hidden="true" />
            {status}
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}
