import type { Metadata } from "next";
import { ActionLink } from "../components/ui/ActionLink";
import { Eyebrow } from "../components/ui/Eyebrow";
import { MetricStrip } from "../components/ui/MetricStrip";
import { PageContainer } from "../components/ui/PageContainer";
import { SectionHeading } from "../components/ui/SectionHeading";
import { StatusBadge } from "../components/ui/StatusBadge";
import { siteConfig } from "../lib/site";
import { RuntimeFrame } from "./RuntimeFrame";
import { engineeringBoundaries, runtimePillars, runtimeStack } from "./runtimeData";
import styles from "./runtime.module.css";

export const metadata: Metadata = {
  title: `ex_mmo_cluster｜全服务端权威体素 MMO 世界运行时 · ${siteConfig.name}`,
  description:
    "运行在 BEAM 之上、由 Rust 加速的全服务端权威体素 MMO 世界引擎：单写者体素、多物理热网、IR 可编程魔法 v2、7 层人体热力学与人机同权常驻自治 NPC。",
};

const loopStages = [
  { step: "01", title: "玩家 / NPC 意图", detail: "QUIC 网关与 npc_server 平级接入，统一经声明式 Codec 校验。" },
  { step: "02", title: "60 Hz 权威裁决", detail: "scene_server 维护每玩家独立历史碰撞版本与 7 层人体状态。" },
  { step: "03", title: "能量与体素闭合", detail: "voxel_region 单写者运行热网、相变、魔法 v2 与 Overlay 差异。" },
  { step: "04", title: "增量快照传播", detail: "4-Worker AOI 与只读 Replica 向客户端 Voxim 推送权威结果。" },
] as const;

export default function RuntimeOverviewPage() {
  return (
    <RuntimeFrame active="overview">
      <PageContainer
        as="section"
        width="wide"
        className="grid min-h-[calc(100svh-120px)] items-center gap-12 pb-16 pt-12 lg:grid-cols-[1.02fr_0.98fr] lg:py-16"
      >
        <div className="max-w-2xl" data-v2-reveal>
          <Eyebrow tone="accent" dot>
            ex_mmo_cluster · Elixir / OTP 29 · Rust NIF · QUIC
          </Eyebrow>
          <h1 className="mt-7 text-[clamp(2.05rem,3.45vw,3.65rem)] font-[760] leading-[1.08] tracking-[-0.044em] text-white">
            每个体素皆为服务端真值，
            <br />
            <span className={styles.copperGradient}>每条法则皆有能量闭环。</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-fg-muted sm:text-[1.04rem] sm:leading-9">
            <strong className="text-white">ex_mmo_cluster</strong> 是 Sköpunarverk 的服务端权威世界引擎：8 个职责正交的 OTP 应用与 Rust 原生内核协作，驱动完整 3D 体素、多物理热网、可编程魔法、7 层人体与人机同权自治住民——无玩家在线时，世界照常演化。
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <ActionLink variant="primary" shape="rounded" href="/runtime/architecture" endIcon="→" iconMotion="none">
              查看 8-App 并发架构
            </ActionLink>
            <ActionLink variant="secondary" shape="rounded" href={siteConfig.links.voxim} endIcon="→" iconMotion="none">
              查看唯一客户端 Voxim
            </ActionLink>
            <ActionLink variant="quiet" shape="rounded" href={siteConfig.links.runtimeRepo} target="_blank" endIcon="↗">
              GitHub 源码
            </ActionLink>
          </div>

          <MetricStrip
            className="mt-12 max-w-xl"
            metrics={[
              { value: "08", label: "正交 OTP 应用" },
              { value: "60 Hz", label: "服务端移动权威" },
              { value: "7 层", label: "人体热力学模型" },
            ]}
          />
        </div>

        <aside className={styles.telemetryPanel} data-v2-reveal aria-label="权威运行时主循环示意">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 font-mono text-[0.6rem] tracking-[0.12em] text-fg-dim">
            <span className="text-[#f2a65a]">AUTHORITY LOOP · SINGLE RELEASE `voxim_server`</span>
            <span>LINUX / QUIC</span>
          </div>
          <div className="p-5 sm:p-6">
            <ol className="space-y-3">
              {loopStages.map((item) => (
                <li
                  key={item.step}
                  className="rounded-xl border border-white/[0.08] bg-black/35 p-4 transition-colors hover:border-[#f2a65a]/40"
                >
                  <div className="flex items-center justify-between gap-3">
                    <strong className="text-sm font-semibold text-white">{item.title}</strong>
                    <span className="font-mono text-[0.62rem] text-[#f2a65a]">STAGE {item.step}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-6 text-fg-muted">{item.detail}</p>
                </li>
              ))}
            </ol>
            <div className={`${styles.wireBanner} mt-4 px-4 py-3 text-[0.65rem] text-accent-cyan`}>
              WIRE FRAME · &lt;&lt;255, 1::16, domain, kind, size::32, body&gt;&gt;
            </div>
          </div>
        </aside>
      </PageContainer>

      <PageContainer as="section" className="py-16 sm:py-24">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="RUNTIME BLUEPRINT · THREE SUBSYSTEMS"
          title={
            <>
              三个工程专页，
              <br />
              拆解权威引擎的核心真相。
            </>
          }
          description="从 OTP 并发拓扑与单写者体素管道，到能量守恒的多物理/人体模型，再到与玩家严格同权的常驻自治 NPC。"
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {runtimePillars.map((pillar) => (
            <a
              key={pillar.href}
              href={pillar.href}
              data-v2-reveal
              className={`${styles.specCard} group flex flex-col p-6 outline-none focus-visible:outline-2 focus-visible:outline-accent-cyan sm:p-7`}
            >
              <div className="flex items-center justify-between gap-3">
                <StatusBadge tone={pillar.tone} dot>{pillar.badge}</StatusBadge>
                <span className="font-mono text-xs text-fg-dim">{pillar.index}</span>
              </div>
              <h3 className="mt-7 text-2xl font-semibold tracking-[-0.03em] text-white">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-7 text-fg-muted">{pillar.summary}</p>
              <span className="mt-auto inline-flex items-center gap-2 border-t border-white/10 pt-5 font-mono text-xs text-[#f2a65a] transition-colors group-hover:text-white">
                {pillar.cta} <span aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </div>
      </PageContainer>

      <PageContainer as="section" className="pb-24 pt-10 sm:pb-32">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="STACK & HONEST BOUNDARIES"
          title="技术选型与明确工程边界。"
          description="运行时不以“无限扩展”或“已全面融合”做模糊宣传，而是直接列明运行平台、拓扑定位与已知演进项。"
        />

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" data-v2-reveal>
          {runtimeStack.map((item) => (
            <div key={item.layer} className="rounded-xl border border-white/10 bg-[#101420]/80 p-5">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#f2a65a]">{item.layer}</p>
              <p className="mt-2 text-sm font-medium leading-6 text-white">{item.value}</p>
            </div>
          ))}
        </div>

        <aside className={`${styles.boundaryBox} mt-8 p-6`} data-v2-reveal>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-[#f2a65a]">
            ENGINEERING BOUNDARIES · 当前边界声明
          </p>
          <ul className="mt-4 space-y-2.5 text-sm leading-7 text-fg-muted">
            {engineeringBoundaries.map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#f2a65a]" aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </aside>
      </PageContainer>
    </RuntimeFrame>
  );
}
