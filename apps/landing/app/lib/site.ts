import { brand, productById } from "@skopunarverk/brand";

export const launcherRelease = {
  platform: "Windows 10 / 11（64 位）",
  sizeLabel: "约 3 MB",
  fileName: "Voxim_0.1.2_x64-setup.exe",
  downloadUrl: "https://mmo.hemifuture.cn/qinglan/download/Voxim_0.1.2_x64-setup.exe",
  accountPortalUrl: "https://account.hemifuture.cn/auth",
  sha256: "cb88eaab8560128c5b5791ef0bef2067fa52ca5258291418e57ad160f810051e",
  inviteRequired: true,
} as const;

export const community = {
  qqGroup: "981599415",
} as const;

export const siteConfig = {
  name: brand.name,
  displayName: brand.displayName,
  tagline: "让世界被书写，也被亲历",
  description:
    "Sköpunarverk：由《世界书》世界设定、赛瓦拉魔法语言与青岚在线体素世界共同构成的生长中世界。下载 Windows 启动器，开启早期体验。",
  links: {
    github: brand.repository,
    worldBook: productById("worldbook").href,
    sevara: productById("sevara").href,
    accountPortal: launcherRelease.accountPortalUrl,
  },
  launcherRelease,
  community,
} as const;
