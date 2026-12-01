import type { Metadata } from "next";
import { headers } from "next/headers";
import "@skopunarverk/brand/tokens.css";
import "@skopunarverk/ui/styles.css";
import "./globals.css";
import { siteConfig } from "./lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const forwardedProto = requestHeaders.get("x-forwarded-proto")?.split(",")[0];
  const protocol = forwardedProto ?? (host.startsWith("localhost") || host.startsWith("127.0.0.1") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);
  const title = `${siteConfig.name}｜${siteConfig.tagline}`;
  const description = siteConfig.description;
  const socialImage = new URL("/og-skopunarverk.png", metadataBase).toString();

  return {
    metadataBase,
    title,
    description,
    keywords: [siteConfig.name, "青岚", "世界书", "TheWorldBook", "赛瓦拉", "Sevara", "体素世界", "魔法语言"],
    openGraph: {
      title,
      description: "下载 Windows 启动器进入青岚在线世界，阅读《世界书》与赛瓦拉魔法语言。",
      type: "website",
      locale: "zh_CN",
      url: metadataBase,
      images: [{ url: socialImage, width: 1730, height: 909, alt: `${siteConfig.name} 漂浮体素世界` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: "下载 Windows 启动器进入青岚在线世界，阅读《世界书》与赛瓦拉魔法语言。",
      images: [socialImage],
    },
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
