import { brand, productById } from "@skopunarverk/brand";

export type LauncherPlatformId = "windows" | "macos";

export type LauncherPlatformRelease = {
  id: LauncherPlatformId;
  name: string;
  archLabel: string;
  platform: string;
  version: string;
  channel: string;
  formatLabel: string;
  sizeLabel: string;
  fileName: string;
  downloadUrl: string;
  sha256: string;
  installStepTitle: string;
  installStepDetail: string;
  requirementDetail: string;
};

export const launcherPlatforms: readonly LauncherPlatformRelease[] = [
  {
    id: "windows",
    name: "Windows",
    archLabel: "x64 · DirectX 12",
    platform: "Windows 10 / 11（64 位）",
    version: "0.1.3",
    channel: "public",
    formatLabel: "NSIS 安装包（.exe）",
    sizeLabel: "约 3.1 MB",
    fileName: "Voxim_0.1.3_x64-setup.exe",
    downloadUrl: "https://mmo.hemifuture.cn/qinglan/download/Voxim_0.1.3_x64-setup.exe",
    sha256: "6054492a8d9d6065af1e497e36edbf6eb8d45f646aa3f3e4fcc2a9475996eee8",
    installStepTitle: "下载 Windows 启动器（约 3.1 MB）",
    installStepDetail:
      "运行小巧的 Windows 专属安装向导（无需管理员权限）。首次打开选择安装目录后，会自动拉取完整青岚客户端，之后每次更新仅下载 Ed25519 校验的块级增量文件。",
    requirementDetail:
      "支持 Windows 10 / 11（64 位）与支持 DirectX 12 的独立显卡，建议预留 2 GB 以上硬盘空间。安装包暂未购买商业数字签名，若 Windows SmartScreen 弹出提醒，选择“更多信息 → 仍要运行”即可。",
  },
  {
    id: "macos",
    name: "macOS",
    archLabel: "Apple Silicon · Metal",
    platform: "macOS 14+（Apple Silicon）",
    version: "0.1.6",
    channel: "public-macos",
    formatLabel: "磁盘映像（.dmg）",
    sizeLabel: "约 5.2 MB",
    fileName: "Voxim_0.1.6_aarch64.dmg",
    downloadUrl: "https://mmo.hemifuture.cn/qinglan/download/Voxim_0.1.6_aarch64.dmg",
    sha256: "538dcb683e12ea045e2481adae01b00048e0872724470fcccd11285204464b1b",
    installStepTitle: "下载 macOS 启动器（约 5.2 MB）",
    installStepDetail:
      "打开 .dmg 磁盘映像并将 Voxim.app 拖入「应用程序」文件夹。首次打开选择安装目录后，将通过 public-macos 频道自动下载并校验完整 Apple Silicon 原生客户端，后续游戏与启动器本体均支持自动增量更新。",
    requirementDetail:
      "支持 macOS 14 Sonoma 及以上与 Apple Silicon（M1 / M2 / M3 / M4，Metal SM6），建议预留 2 GB 以上可用空间。安装包暂未购买 Apple 开发者公证，若首次打开被系统拦截，请在「系统设置 → 隐私与安全性」点击“仍要打开”，或在终端运行 xattr -cr /Applications/Voxim.app。",
  },
] as const;

export const launcherRelease = {
  ...launcherPlatforms[0],
  accountPortalUrl: "https://account.hemifuture.cn/auth",
  inviteRequired: true,
  platforms: launcherPlatforms,
  unsupportedNote: "暂不支持 Intel Mac、Linux 客户端与移动端",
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
