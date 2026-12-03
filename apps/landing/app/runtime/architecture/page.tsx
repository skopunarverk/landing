import type { Metadata } from "next";
import { ActionLink } from "../../components/ui/ActionLink";
import { Eyebrow } from "../../components/ui/Eyebrow";
import { PageContainer } from "../../components/ui/PageContainer";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { siteConfig } from "../../lib/site";
import { RuntimeFrame } from "../RuntimeFrame";
import { architectureMechanisms, otpApplications } from "../runtimeData";
import styles from "../runtime.module.css";

export const metadata: Metadata = {
  title: `架构与并发拓扑｜ex_mmo_cluster · ${siteConfig.name}`,
  description:
    "ex_mmo_cluster 的 8 个正交 OTP 应用职责矩阵、单写者「基底 ⊕ Overlay 日志」体素管道、BEAM 无锁并发 × Rust NIF 逐位一致计算与声明式二进制协议 SSOT。",
};

export default function RuntimeArchitecturePage() {
  return (
    <RuntimeFrame active="architecture">
      <PageContainer as="section" className="pb-12 pt-16 sm:pt-20">
        <div className="max-w-3xl" data-v2-reveal>
          <Eyebrow tone="accent" dot>ex_mmo_cluster · 架构与并发拓扑</Eyebrow>
          <h1 className="mt-6 text-[clamp(2.2rem,4.4vw,4.4rem)] font-[760] leading-[1.06] tracking-[-0.048em] text-white">
            8 个正交 OTP 应用，
            <br />
            <span className={styles.copperGradient}>单写者真值与零屏障并发。</span>
          </h1>
          <p className="mt-6 text-base leading-8 text-fg-muted sm:text-lg">
            整个服务端以 Mix Umbrella 组织并打包为单一生产 Release（<code className="font-mono text-white">voxim_server</code>）：传输、鉴权、全局拓扑、60 Hz 场景、体素写者、自治 NPC、持久化与纯契约各自边界分明。
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {otpApplications.map((item, index) => (
            <article key={item.app} data-v2-reveal className={`${styles.specCard} p-5`}>
              <div className="flex items-center justify-between font-mono text-[0.6rem]">
                <span className="text-[#f2a65a]">0{index + 1}</span>
                <span className="text-fg-dim">OTP APP</span>
              </div>
              <h2 className="mt-4 font-mono text-base font-semibold text-white">{item.app}</h2>
              <p className="mt-1 text-xs font-medium text-accent-cyan">{item.role}</p>
              <p className="mt-3 text-xs leading-6 text-fg-muted">{item.detail}</p>
            </article>
          ))}
        </div>
      </PageContainer>

      <PageContainer as="section" className="pb-24 pt-12 sm:pb-32">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="CORE MECHANISMS"
          title="三条关键工程机制。"
          description="高并发下维持世界真值不撕裂，依靠的不是全局大锁，而是清晰的唯一写者、非阻塞装页闸与单源契约编译。"
        />

        <div className="mt-12 space-y-4">
          {architectureMechanisms.map((mech) => (
            <article key={mech.tag} data-v2-reveal className={`${styles.telemetryPanel} p-6 sm:p-8`}>
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#f2a65a]">{mech.tag}</p>
              <h3 className="mt-3 text-xl font-semibold text-white sm:text-2xl">{mech.title}</h3>
              <ul className="mt-5 space-y-2.5 text-sm leading-7 text-fg-muted">
                {mech.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent-cyan" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
          <ActionLink variant="secondary" shape="rounded" href="/runtime/simulation" endIcon="→" iconMotion="none">
            下一站：物理、魔法与人体热力学
          </ActionLink>
          <ActionLink variant="quiet" shape="rounded" href={siteConfig.links.runtimeRepo} target="_blank" endIcon="↗">
            阅读仓库架构文档
          </ActionLink>
        </div>
      </PageContainer>
    </RuntimeFrame>
  );
}
