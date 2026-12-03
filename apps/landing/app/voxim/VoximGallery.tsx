"use client";

import { useEffect, useState } from "react";
import { cn } from "@/app/lib/cn";
import { StatusBadge } from "../components/ui/StatusBadge";
import { type VoximCaptureCategory, voximScreenshots } from "./voximData";
import styles from "./voxim.module.css";

type FilterValue = "all" | VoximCaptureCategory;

const filters: readonly { id: FilterValue; label: string }[] = [
  { id: "all", label: "全部 10 组" },
  { id: "world", label: "青岚与园林" },
  { id: "magic", label: "魔法与特效" },
  { id: "craft", label: "建造与生态" },
] as const;

export function VoximGallery() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [activeId, setActiveId] = useState<string>(voximScreenshots[0].id);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const visibleShots = filter === "all"
    ? voximScreenshots
    : voximScreenshots.filter((shot) => shot.category === filter);

  const currentIdx = Math.max(
    0,
    visibleShots.findIndex((shot) => shot.id === activeId),
  );
  const active = visibleShots[currentIdx] ?? visibleShots[0];

  const handleFilterChange = (nextFilter: FilterValue) => {
    setFilter(nextFilter);
    const nextList = nextFilter === "all"
      ? voximScreenshots
      : voximScreenshots.filter((shot) => shot.category === nextFilter);
    if (!nextList.some((shot) => shot.id === activeId) && nextList[0]) {
      setActiveId(nextList[0].id);
    }
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxOpen(false);
      } else if (event.key === "ArrowRight") {
        const next = visibleShots[(currentIdx + 1) % visibleShots.length];
        if (next) setActiveId(next.id);
      } else if (event.key === "ArrowLeft") {
        const prev = visibleShots[(currentIdx - 1 + visibleShots.length) % visibleShots.length];
        if (prev) setActiveId(prev.id);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, currentIdx, visibleShots]);

  return (
    <div className="mt-10 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="截图分类筛选" className="flex flex-wrap gap-2">
          {filters.map((item) => {
            const selected = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => handleFilterChange(item.id)}
                className={cn(
                  "inline-flex min-h-9 items-center rounded-full border px-4 py-1.5 text-xs font-medium transition-colors outline-none focus-visible:outline-2 focus-visible:outline-accent-cyan",
                  selected
                    ? "border-[#f4b860]/60 bg-[#f4b860]/15 text-white"
                    : "border-white/12 bg-white/[0.03] text-fg-muted hover:border-white/25 hover:text-white",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[0.62rem] tracking-[0.1em] text-fg-dim">
          {currentIdx + 1} / {visibleShots.length} · 点击主图全屏放大
        </span>
      </div>

      <div className={styles.stageFrame}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <StatusBadge tone={active.tone} dot>{active.badge}</StatusBadge>
            <span className="font-mono text-[0.62rem] tracking-[0.12em] text-fg-dim">{active.scene}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[0.62rem] tracking-[0.1em] text-fg-dim sm:inline">
              {active.captureRef}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[0.64rem] tracking-[0.08em] text-fg-muted outline-none transition-colors hover:border-[#f4b860]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
            >
              放大查看 <span aria-hidden="true">⤢</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className={cn(
            styles.stageImageWrap,
            "block cursor-zoom-in border-0 p-0 text-left outline-none focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-accent-cyan",
          )}
          aria-label={`放大查看：${active.title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={active.src}
            alt={active.alt}
            width={active.width}
            height={active.height}
            decoding="async"
            className={cn(styles.stageImage, active.fit === "contain" && styles.stageImageContain)}
          />
        </button>

        <div className="grid gap-6 border-t border-white/10 p-5 sm:p-7 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="font-mono text-[0.6rem] tracking-[0.14em] text-[#f4b860] sm:hidden">{active.captureRef}</p>
            <h3 className="mt-1 text-xl font-semibold tracking-[-0.025em] text-white sm:text-2xl">{active.title}</h3>
            <p className="mt-3 text-sm leading-7 text-fg-muted">{active.caption}</p>
          </div>
          <ul className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
            {active.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3.5 py-2.5 text-xs text-fg-muted"
              >
                <span className="size-1.5 shrink-0 rounded-full bg-[#5de0c0] shadow-[0_0_8px_#5de0c0]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Voxim 实机截图视图切换"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
      >
        {visibleShots.map((shot, index) => {
          const isSelected = shot.id === active.id;
          return (
            <button
              key={shot.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(shot.id)}
              className={cn(styles.thumbButton, isSelected && styles.thumbButtonActive)}
            >
              <div className="relative aspect-video w-full overflow-hidden bg-[#060a0b]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={shot.src}
                  alt={shot.shortLabel}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  decoding="async"
                  className={cn("h-full w-full", shot.fit === "contain" ? "object-contain p-1" : "object-cover")}
                />
                <span className="absolute bottom-1.5 left-1.5 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[0.52rem] tracking-[0.08em] text-white/85">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between gap-1 p-2.5">
                <span className="text-xs font-medium leading-snug text-white">{shot.shortLabel}</span>
                <span className="font-mono text-[0.52rem] tracking-[0.06em] text-fg-dim">{shot.badge}</span>
              </div>
            </button>
          );
        })}
      </div>

      {lightboxOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className={styles.lightbox}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative w-full max-w-7xl overflow-hidden rounded-2xl border border-white/15 bg-[#0a1012] shadow-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{active.title}</p>
                <p className="font-mono text-[0.58rem] tracking-[0.1em] text-fg-dim">
                  {active.scene} · {active.captureRef}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const prev = visibleShots[(currentIdx - 1 + visibleShots.length) % visibleShots.length];
                    if (prev) setActiveId(prev.id);
                  }}
                  className="inline-flex min-h-9 items-center rounded-full border border-white/15 bg-white/[0.04] px-3 text-xs text-fg-muted hover:border-[#5de0c0]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-accent-cyan"
                  aria-label="上一张截图"
                >
                  ← 上一张
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = visibleShots[(currentIdx + 1) % visibleShots.length];
                    if (next) setActiveId(next.id);
                  }}
                  className="inline-flex min-h-9 items-center rounded-full border border-white/15 bg-white/[0.04] px-3 text-xs text-fg-muted hover:border-[#5de0c0]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-accent-cyan"
                  aria-label="下一张截图"
                >
                  下一张 →
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  className="inline-flex min-h-9 items-center rounded-full border border-white/20 bg-white/[0.08] px-3.5 text-xs font-medium text-white hover:border-[#f4b860]/70 focus-visible:outline-2 focus-visible:outline-accent-cyan"
                >
                  关闭 Esc
                </button>
              </div>
            </div>
            <div className="bg-[#050809]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                className="max-h-[78vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
