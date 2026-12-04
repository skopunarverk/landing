import { siteConfig } from "@/app/lib/site";
import { ActionLink } from "../ui/ActionLink";
import { CopyTextButton } from "../ui/CopyTextButton";
import { Eyebrow } from "../ui/Eyebrow";
import { PageContainer } from "../ui/PageContainer";
import { StatusBadge } from "../ui/StatusBadge";

const guideSteps = [
  {
    index: "01",
    title: "下载启动器（约 3 MB）",
    detail:
      "安装小巧的 Windows 专属启动器（无需管理员权限）。首次打开选择安装目录后，会自动下载完整青岚客户端，之后每次更新仅拉取 Ed25519 校验的块级增量文件。",
  },
  {
    index: "02",
    title: "登录或注册账号",
    detail: siteConfig.launcherRelease.inviteRequired
      ? `前往账号中心登录或注册账号；当前处于内测阶段，新账号注册需要邀请码（可加入玩家交流 QQ 群 ${siteConfig.community.qqGroup} 获取），已有账号可直接登录。`
      : "前往账号中心完成邮箱验证与注册，随后即可在游戏内直接登录进入青岚。",
  },
  {
    index: "03",
    title: "配置要求与安全提示",
    detail:
      "支持 Windows 10 / 11（64 位）与支持 DirectX 12 的独立显卡，建议预留 2 GB 以上硬盘空间。安装包暂未购买商业数字签名，若 Windows 弹出安全提醒，选择“更多信息 → 仍要运行”即可。",
  },
] as const;

const panelToneClasses = {
  classic: "download-panel",
  voxim: "download-panel download-panel-voxim",
} as const;

export type DownloadSectionProps = {
  tone?: keyof typeof panelToneClasses;
  id?: string;
};

export function DownloadSection({ tone = "classic", id = "download" }: DownloadSectionProps) {
  const { launcherRelease, community } = siteConfig;

  return (
    <PageContainer as="section" id={id} className="scroll-mt-24 py-16 sm:py-24">
      <div className={panelToneClasses[tone]}>
        <div className="relative z-10 grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <Eyebrow tone="accent" dot>
                进入青岚 · Voxim 客户端
              </Eyebrow>
              <StatusBadge tone="cyan">{launcherRelease.platform}</StatusBadge>
            </div>

            <h2 className="mt-6 font-display text-[clamp(2.1rem,4.1vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.035em] text-white">
              下载启动器，
              <span className="title-gradient block">踏入青岚世界。</span>
            </h2>

            <p className="mt-6 max-w-xl text-[0.96rem] leading-8 text-fg-muted">
              通过专属桌面启动器获取并自动保持 Voxim 青岚内测版为最新状态。安装完成后即可登录进入世界，在清溪、庭院、法术工坊与群山之间开始探索。
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ActionLink
                variant="primary"
                shape="rounded"
                href={launcherRelease.downloadUrl}
                download={launcherRelease.fileName}
                endIcon="↓"
                iconMotion="down"
              >
                下载 Windows 启动器（{launcherRelease.sizeLabel}）
              </ActionLink>
              <ActionLink
                variant="secondary"
                shape="rounded"
                href={launcherRelease.accountPortalUrl}
                target="_blank"
                endIcon="↗"
              >
                前往账号中心
              </ActionLink>
            </div>

            {launcherRelease.inviteRequired ? (
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-accent-gold/25 bg-accent-gold/[0.06] px-4 py-3 text-xs leading-6 text-accent-gold">
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 shrink-0 rounded-full bg-accent-gold" aria-hidden="true" />
                  <span>
                    测试阶段新注册需邀请码 · 玩家交流 / 获取邀请码 QQ 群：
                    <strong className="ml-1 font-mono text-[0.8rem] tracking-[0.06em] text-white select-all">
                      {community.qqGroup}
                    </strong>
                  </span>
                </span>
                <CopyTextButton value={community.qqGroup} label="复制群号" />
              </div>
            ) : null}

            <details className="group mt-7 rounded-xl border border-white/[0.08] bg-canvas/55 px-4 py-3 text-xs text-fg-dim">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium tracking-[0.04em] text-fg-muted outline-none marker:hidden hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan">
                <span>校验与安装说明</span>
                <span className="font-mono text-[0.7rem] text-fg-dim transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <dl className="mt-3 space-y-2 border-t border-white/[0.08] pt-3 font-mono text-[0.7rem] leading-6 text-fg-dim">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                  <dt className="shrink-0 text-fg-muted">安装包文件</dt>
                  <dd className="break-all">{launcherRelease.fileName}</dd>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                  <dt className="shrink-0 text-fg-muted">SHA-256</dt>
                  <dd className="break-all select-all">{launcherRelease.sha256}</dd>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                  <dt className="shrink-0 text-fg-muted">支持系统</dt>
                  <dd>{launcherRelease.platform}（暂不支持 macOS、Linux 与移动端）</dd>
                </div>
              </dl>
            </details>
          </div>

          <ol className="grid gap-4">
            {guideSteps.map((step) => (
              <li
                key={step.index}
                className="rounded-2xl border border-white/[0.08] bg-canvas/70 p-6 backdrop-blur-sm transition-colors duration-200 hover:border-accent-cyan/30"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs tracking-[0.14em] text-accent-cyan">{step.index}</span>
                  <h3 className="text-base font-semibold tracking-[-0.01em] text-white">{step.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-fg-muted">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </PageContainer>
  );
}
