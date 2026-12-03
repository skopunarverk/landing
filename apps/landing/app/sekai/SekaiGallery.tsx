"use client";

import { useEffect, useState } from "react";
import { cn } from "@/app/lib/cn";
import { StatusBadge } from "../components/ui/StatusBadge";
import { sekaiScreenshots } from "./sekaiData";
import styles from "./sekai.module.css";

export function SekaiGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const active = sekaiScreenshots[activeIndex] ?? sekaiScreenshots[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxOpen(false);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((current) => (current + 1) % sekaiScreenshots.length);
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((current) => (current - 1 + sekaiScreenshots.length) % sekaiScreenshots.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen]);

  return (
    <div className="mt-12 space-y-5">
      <div className={styles.stageFrame}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <StatusBadge tone={active.tone} dot>
              {active.badge}
            </StatusBadge>
            <span className="font-mono text-[0.62rem] tracking-[0.12em] text-fg-dim">
              {active.projection} · {active.theme}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[0.62rem] tracking-[0.1em] text-fg-dim sm:inline">
              {active.seed}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line bg-white/[0.04] px-3.5 py-1.5 font-mono text-[0.64rem] tracking-[0.08em] text-fg-muted outline-none transition-colors hover:border-accent-cyan/50 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
            >
              放大查看
              <span aria-hidden="true">⤢</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className={cn(styles.stageImageWrap, "block cursor-zoom-in border-0 p-0 text-left outline-none focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-accent-cyan")}
          aria-label={`放大查看：${active.title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={active.src}
            alt={active.alt}
            width={1536}
            height={864}
            decoding="async"
            className={styles.stageImage}
          />
        </button>

        <div className="grid gap-6 border-t border-line p-5 sm:p-7 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="font-mono text-[0.6rem] tracking-[0.14em] text-accent-cyan sm:hidden">
              {active.seed}
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-[-0.025em] text-white sm:text-2xl">
              {active.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-fg-muted">{active.caption}</p>
          </div>

          <ul className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
            {active.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5 text-xs text-fg-muted"
              >
                <span className="size-1.5 shrink-0 rounded-full bg-accent-cyan shadow-[0_0_8px_var(--color-accent-cyan)]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Sekai 实机截图视图切换"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
      >
        {sekaiScreenshots.map((shot, index) => {
          const isSelected = index === activeIndex;
          return (
            <button
              key={shot.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(index)}
              className={cn(styles.thumbButton, isSelected && styles.thumbButtonActive)}
            >
              <div className="relative aspect-video w-full overflow-hidden bg-[#070b1a]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={shot.src}
                  alt={shot.shortLabel}
                  width={1536}
                  height={864}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-1.5 left-1.5 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[0.52rem] tracking-[0.08em] text-white/85">
                  0{index + 1}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between gap-1 p-2.5">
                <span className="text-xs font-medium leading-snug text-white">{shot.shortLabel}</span>
                <span className="font-mono text-[0.52rem] tracking-[0.08em] text-fg-dim">{shot.theme}</span>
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
            className="relative w-full max-w-7xl overflow-hidden rounded-2xl border border-line bg-surface-strong shadow-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{active.title}</p>
                <p className="font-mono text-[0.58rem] tracking-[0.1em] text-fg-dim">
                  {active.seed} · {active.projection}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveIndex((current) => (current - 1 + sekaiScreenshots.length) % sekaiScreenshots.length)}
                  className="inline-flex min-h-9 items-center rounded-full border border-line bg-white/[0.04] px-3 text-xs text-fg-muted hover:border-accent-cyan/50 hover:text-fg focus-visible:outline-2 focus-visible:outline-accent-cyan"
                  aria-label="上一张截图"
                >
                  ← 上一张
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((current) => (current + 1) % sekaiScreenshots.length)}
                  className="inline-flex min-h-9 items-center rounded-full border border-line bg-white/[0.04] px-3 text-xs text-fg-muted hover:border-accent-cyan/50 hover:text-fg focus-visible:outline-2 focus-visible:outline-accent-cyan"
                  aria-label="下一张截图"
                >
                  下一张 →
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  className="inline-flex min-h-9 items-center rounded-full border border-white/15 bg-white/[0.08] px-3.5 text-xs font-medium text-white hover:border-accent-cyan/60 focus-visible:outline-2 focus-visible:outline-accent-cyan"
                >
                  关闭 Esc
                </button>
              </div>
            </div>
            <div className="bg-[#060916]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={active.src}
                alt={active.alt}
                width={1536}
                height={864}
                className="max-h-[78vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
