"use client";

import { useState, useSyncExternalStore } from "react";
import { cn } from "@/app/lib/cn";
import { siteConfig, type LauncherPlatformId } from "@/app/lib/site";
import { ActionLink } from "../ui/ActionLink";
import { CopyTextButton } from "../ui/CopyTextButton";
import { Eyebrow } from "../ui/Eyebrow";
import { PageContainer } from "../ui/PageContainer";
import { StatusBadge } from "../ui/StatusBadge";

const panelToneClasses = {
  classic: "download-panel",
  voxim: "download-panel download-panel-voxim",
} as const;

function detectVisitorPlatform(): LauncherPlatformId | null {
  if (typeof navigator === "undefined") {
    return null;
  }
  const uaDataPlatform = (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform;
  const source = `${uaDataPlatform ?? ""} ${navigator.platform ?? ""} ${navigator.userAgent ?? ""}`.toLowerCase();
  if (/(macintosh|mac os x|macos|macintel|macarm)/i.test(source) && !/(iphone|ipad|ipod)/i.test(source)) {
    return "macos";
  }
  if (/(win32|win64|windows|wow64)/i.test(source)) {
    return "windows";
  }
  return null;
}

function PlatformIcon({ id, className }: { id: LauncherPlatformId; className?: string }) {
  if (id === "macos") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
        <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M2.5 3.6 11 2.4v8.8H2.5V3.6zm9.8-1.4L21.5 1v10.2h-9.2V2.2zM2.5 12.8H11v8.8l-8.5-1.2v-7.6zm9.8 0h9.2V23l-9.2-1.3v-8.9z" />
    </svg>
  );
}

export type DownloadSectionProps = {
  tone?: keyof typeof panelToneClasses;
  id?: string;
};

const subscribeNoop = () => () => {};

function getServerPlatform(): LauncherPlatformId | null {
  return null;
}

export function DownloadSection({ tone = "classic", id = "download" }: DownloadSectionProps) {
  const { launcherRelease, community } = siteConfig;
  const platforms = launcherRelease.platforms;
  const detectedId = useSyncExternalStore(subscribeNoop, detectVisitorPlatform, getServerPlatform);
  const [manualId, setManualId] = useState<LauncherPlatformId | null>(null);
  const selectedId = manualId ?? detectedId ?? "windows";

  const active = platforms.find((item) => item.id === selectedId) ?? platforms[0];
  const guideSteps = [
    {
      index: "01",
      title: active.installStepTitle,
      detail: active.installStepDetail,
    },
    {
      index: "02",
      title: "登录或注册账号",
      detail: launcherRelease.inviteRequired
        ? `前往账号中心登录或注册账号；当前处于内测阶段，新账号注册需要邀请码（可加入玩家交流 QQ 群 ${community.qqGroup} 获取），已有账号可直接登录。`
        : "前往账号中心完成邮箱验证与注册，随后即可在游戏内直接登录进入青岚。",
    },
    {
      index: "03",
      title: `${active.name} 配置要求与安全提示`,
      detail: active.requirementDetail,
    },
  ] as const;

  return (
    <PageContainer as="section" id={id} className="scroll-mt-24 py-16 sm:py-24">
      <div className={panelToneClasses[tone]}>
        <div className="relative z-10 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Eyebrow tone="accent" dot>
                进入青岚 · Voxim 客户端
              </Eyebrow>
              <StatusBadge tone="cyan">Windows &amp; macOS</StatusBadge>
              {detectedId ? (
                <StatusBadge tone="green">
                  已为您推荐 {detectedId === "macos" ? "macOS" : "Windows"}
                </StatusBadge>
              ) : null}
            </div>

            <h2 className="mt-6 font-display text-[clamp(2.1rem,4.1vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.035em] text-white">
              选择你的平台，
              <span className="title-gradient block">下载启动器踏入青岚。</span>
            </h2>

            <p className="mt-5 max-w-xl text-[0.95rem] leading-8 text-fg-muted">
              通过专属桌面启动器获取并自动保持 Voxim 青岚内测版为最新状态。按操作系统自动匹配独立增量更新频道，安装完成后即可登录进入世界。
            </p>

            {/* 平台切换分段控件 */}
            <div
              role="tablist"
              aria-label="选择下载平台"
              className="mt-7 inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.1] bg-canvas/75 p-1.5 backdrop-blur-sm"
            >
              {platforms.map((item) => {
                const isSelected = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setManualId(item.id)}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-2.5 rounded-xl px-4 py-2.5 text-xs font-semibold tracking-[0.03em] transition-all duration-200 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan",
                      isSelected
                        ? "bg-white/[0.12] text-white shadow-[inset_0_0_0_1px_rgba(122,231,255,0.42)]"
                        : "text-fg-muted hover:bg-white/[0.05] hover:text-white",
                    )}
                  >
                    <PlatformIcon id={item.id} className="size-4 shrink-0" />
                    <span>{item.name}</span>
                    <span className="font-mono text-[0.65rem] font-normal text-fg-dim">
                      {item.id === "macos" ? "Apple Silicon" : "x64"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 当前推荐平台主下载 CTA */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <ActionLink
                variant="primary"
                shape="rounded"
                href={active.downloadUrl}
                download={active.fileName}
                endIcon="↓"
                iconMotion="down"
              >
                <PlatformIcon id={active.id} className="size-4 shrink-0" />
                <span>
                  下载 {active.name} 启动器（{active.sizeLabel}）
                </span>
              </ActionLink>
              <ActionLink
                variant="secondary"
                shape="rounded"
                href={launcherRelease.accountPortalUrl}
                target="_blank"
                endIcon="↗"
              >
                前往账号中心
              </ActionLink>
            </div>

            <p className="mt-3 font-mono text-[0.72rem] tracking-[0.02em] text-fg-dim">
              {active.fileName} · v{active.version} · {active.platform} · 频道{" "}
              <span className="text-fg-muted">{active.channel}</span>
            </p>

            {/* 全平台直达安装包卡片矩阵（所有平台在 SSR 中均可直接下载） */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2" aria-label="全部平台安装包">
              {platforms.map((item) => {
                const isSelected = item.id === active.id;
                const isDetected = item.id === detectedId;
                return (
                  <div
                    key={item.id}
                    className={cn(
                      "group relative flex flex-col justify-between gap-4 rounded-2xl border p-4 transition-colors duration-200",
                      isSelected
                        ? "border-accent-cyan/45 bg-accent-cyan/[0.07]"
                        : "border-white/[0.08] bg-canvas/60 hover:border-white/[0.18]",
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setManualId(item.id)}
                        className="flex cursor-pointer items-center gap-3 text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
                      >
                        <span
                          className={cn(
                            "flex size-9 shrink-0 items-center justify-center rounded-xl border",
                            isSelected
                              ? "border-accent-cyan/40 bg-accent-cyan/15 text-accent-cyan"
                              : "border-white/10 bg-white/[0.04] text-fg-muted",
                          )}
                        >
                          <PlatformIcon id={item.id} className="size-4" />
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-semibold text-white">{item.name}</span>
                            <span className="rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[0.64rem] text-fg-muted">
                              v{item.version}
                            </span>
                            {isDetected ? (
                              <span className="rounded-md bg-positive/15 px-1.5 py-0.5 font-mono text-[0.62rem] text-positive">
                                推荐
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-1 text-xs text-fg-dim">{item.archLabel}</p>
                        </div>
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] pt-3 text-xs">
                      <div className="min-w-0">
                        <p className="truncate font-mono text-[0.68rem] text-fg-muted">{item.formatLabel}</p>
                        <p className="mt-0.5 font-mono text-[0.66rem] text-fg-dim">{item.sizeLabel}</p>
                      </div>
                      <a
                        href={item.downloadUrl}
                        download={item.fileName}
                        onClick={() => setManualId(item.id)}
                        className={cn(
                          "inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-[0.7rem] font-semibold tracking-[0.03em] transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan",
                          isSelected
                            ? "border-accent-cyan/50 bg-accent-cyan/15 text-white hover:bg-accent-cyan/25"
                            : "border-white/15 bg-white/[0.05] text-fg hover:border-accent-cyan/40 hover:bg-accent-cyan/10",
                        )}
                      >
                        <span>下载</span>
                        <span aria-hidden="true">↓</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {launcherRelease.inviteRequired ? (
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-accent-gold/25 bg-accent-gold/[0.06] px-4 py-3 text-xs leading-6 text-accent-gold">
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 shrink-0 rounded-full bg-accent-gold" aria-hidden="true" />
                  <span>
                    测试阶段新注册需邀请码 · 玩家交流 / 获取邀请码 QQ 群：
                    <strong className="ml-1 font-mono text-[0.8rem] tracking-[0.06em] text-white select-all">
                      {community.qqGroup}
                    </strong>
                  </span>
                </span>
                <CopyTextButton value={community.qqGroup} label="复制群号" />
              </div>
            ) : null}

            <details className="group mt-6 rounded-xl border border-white/[0.08] bg-canvas/55 px-4 py-3 text-xs text-fg-dim">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium tracking-[0.04em] text-fg-muted outline-none marker:hidden hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan">
                <span>各平台安装包校验（SHA-256）与系统支持说明</span>
                <span className="font-mono text-[0.7rem] text-fg-dim transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="mt-3 space-y-4 border-t border-white/[0.08] pt-3">
                {platforms.map((item) => (
                  <dl
                    key={item.id}
                    className="space-y-1.5 rounded-lg border border-white/[0.06] bg-white/[0.02] p-3 font-mono text-[0.7rem] leading-6 text-fg-dim"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-1 text-white">
                      <span className="inline-flex items-center gap-2 font-sans text-xs font-semibold">
                        <PlatformIcon id={item.id} className="size-3.5 text-accent-cyan" />
                        {item.platform}
                      </span>
                      <span className="text-[0.66rem] text-fg-muted">
                        v{item.version} · 频道 {item.channel}
                      </span>
                    </div>
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                      <dt className="shrink-0 text-fg-muted">安装包文件</dt>
                      <dd className="break-all text-fg">{item.fileName}</dd>
                    </div>
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                      <dt className="shrink-0 text-fg-muted">SHA-256</dt>
                      <dd className="flex flex-wrap items-center gap-2 break-all">
                        <span className="select-all">{item.sha256}</span>
                        <CopyTextButton value={item.sha256} label="复制校验值" />
                      </dd>
                    </div>
                  </dl>
                ))}
                <p className="font-mono text-[0.7rem] text-fg-dim">
                  支持说明：现已支持 Windows 10 / 11（64 位）与 macOS 14+（Apple Silicon）；{launcherRelease.unsupportedNote}。
                </p>
              </div>
            </details>
          </div>

          <ol className="grid gap-4">
            {guideSteps.map((step) => (
              <li
                key={step.index}
                className="rounded-2xl border border-white/[0.08] bg-canvas/70 p-6 backdrop-blur-sm transition-colors duration-200 hover:border-accent-cyan/30"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs tracking-[0.14em] text-accent-cyan">{step.index}</span>
                  <h3 className="text-base font-semibold tracking-[-0.01em] text-white">{step.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-fg-muted">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </PageContainer>
  );
}
