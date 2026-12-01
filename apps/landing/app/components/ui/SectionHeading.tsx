import type { ReactNode } from "react";
import { cn } from "@/app/lib/cn";
import { Eyebrow } from "./Eyebrow";

export type SectionHeadingProps = {
  eyebrow: ReactNode;
  title: ReactNode;
  description: ReactNode;
  align?: "split" | "center";
  className?: string;
};

const headingLayouts = {
  split: "grid items-end gap-6 md:grid-cols-[1.2fr_.8fr] md:gap-14",
  center: "mx-auto max-w-[55rem] text-center",
} as const;

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "split",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(headingLayouts[align], className)}>
      <div>
        <Eyebrow tone="accent" className={cn(align === "center" && "justify-center")}>
          {eyebrow}
        </Eyebrow>
        <h2 className="mt-5 font-display text-[clamp(2.15rem,4.4vw,4.1rem)] font-medium leading-[1.08] tracking-[-0.035em] text-fg">
          {title}
        </h2>
      </div>
      <p className={cn("text-[0.95rem] leading-[1.9] text-fg-muted", align === "center" && "mx-auto mt-6 max-w-[45rem]")}>
        {description}
      </p>
    </div>
  );
}
