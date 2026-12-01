"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/app/lib/cn";

export type CopyTextButtonProps = {
  value: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
};

export function CopyTextButton({
  value,
  label = "复制群号",
  copiedLabel = "已复制",
  className,
}: CopyTextButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      aria-label={`${label} ${value}`}
      className={cn(
        "inline-flex cursor-pointer items-center gap-1 rounded-md border border-white/15 bg-white/[0.05] px-2.5 py-1 text-[0.7rem] font-medium tracking-[0.04em] text-fg-muted outline-none transition-[border-color,background-color,color] duration-200 hover:border-accent-cyan/45 hover:bg-accent-cyan/[0.08] hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan active:scale-[0.98]",
        copied && "border-positive/45 bg-positive/[0.1] text-positive",
        className,
      )}
    >
      {copied ? copiedLabel : label}
    </button>
  );
}
