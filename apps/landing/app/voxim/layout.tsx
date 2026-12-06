import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  icons: {
    icon: [{ url: "/voxim/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/voxim/favicon.svg",
    apple: [{ url: "/voxim/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function VoximLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children;
}
