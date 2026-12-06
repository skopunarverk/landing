import { brand, productById } from "@skopunarverk/brand";

export const launcherRelease = {
  platform: "Windows 10 / 11（64 位）",
  sizeLabel: "约 3 MB",
  fileName: "Voxim_0.1.3_x64-setup.exe",
  downloadUrl: "https://mmo.hemifuture.cn/qinglan/download/Voxim_0.1.3_x64-setup.exe",
  accountPortalUrl: "https://account.hemifuture.cn/auth",
  sha256: "6054492a8d9d6065af1e497e36edbf6eb8d45f646aa3f3e4fcc2a9475996eee8",
  inviteRequired: true,
} as const;

export const community = {
  qqGroup: "981599415",
} as const;

export const siteConfig = {
  name: brand.name,
  displayName: brand.displayName,
  tagline: brand.tagline,
  description:
    "Sköpunarverk 项目群：由 TheWorldBook 世界设定、Sevara 魔法语言、Sekai 物理气候世界生成、Voxim UE 5.8 体素客户端与 ex_mmo_cluster 权威服务端共同构成。",
  links: {
    github: brand.repository,
    worldBook: productById("worldbook").href,
    sevara: productById("sevara").href,
    sekai: productById("sekai").href,
    sekaiApp: "https://hemifuture.github.io/sekai/",
    sekaiRepo: "https://github.com/Hemifuture/sekai",
    sekaiReleases: "https://github.com/Hemifuture/sekai/releases",
    sekaiShowcase: "https://github.com/Hemifuture/sekai/blob/main/docs/SHOWCASE.md",
    voxim: productById("voxim").href,
    voximRepo: "https://github.com/dyzdyz010/Voxim",
    runtime: productById("runtime").href,
    runtimeRepo: "https://github.com/dyzdyz010/ex_mmo_cluster",
    accountPortal: launcherRelease.accountPortalUrl,
  },
  launcherRelease,
  community,
} as const;
