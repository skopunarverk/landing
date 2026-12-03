import type { SiteVisual } from "./types";

export const chromeStyles: Record<SiteVisual, {
  header: string;
  inner: string;
  desktopNav: string;
  desktopVersion: string;
  github: string;
  mobilePanel: string;
}> = {
  classic: {
    header: "relative z-40 border-b border-line bg-canvas/65 backdrop-blur-xl",
    inner: "min-h-14 justify-between gap-4 py-2",
    desktopNav: "hidden items-center gap-1 md:flex",
    desktopVersion: "hidden md:flex",
    github: "hidden xl:inline-flex",
    mobilePanel: "w-56 bg-surface-strong/95",
  },
  voxel: {
    header: "sticky top-0 z-40 border-b border-line bg-canvas/78 backdrop-blur-2xl",
    inner: "min-h-14 gap-4 py-2",
    desktopNav: "hidden items-center gap-1 lg:flex",
    desktopVersion: "ml-auto hidden md:flex",
    github: "hidden sm:inline-flex",
    mobilePanel: "w-64 bg-surface-strong/95",
  },
};
