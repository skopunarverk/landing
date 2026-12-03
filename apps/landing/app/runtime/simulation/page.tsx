import type { Metadata } from "next";
import { ActionLink } from "../../components/ui/ActionLink";
import { Eyebrow } from "../../components/ui/Eyebrow";
import { PageContainer } from "../../components/ui/PageContainer";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { siteConfig } from "../../lib/site";
import { RuntimeFrame } from "../RuntimeFrame";
import { simulationLayers } from "../runtimeData";
import styles from "../runtime.module.css";

export const metadata: Metadata = {
  title: `物理、魔法与人体热力学｜ex_mmo_cluster · ${siteConfig.name}`,
  description:
    "ex_mmo_cluster 的全链路能量守恒设计：多物理热/燃/相变/液/散体/电路、IR 可编程魔法 v2 与临床级 7 层人体热力学及代谢模型。",
};

export default function RuntimeSimulationPage() {
  return (
    <RuntimeFrame active="simulation">
      <PageContainer as="section" className="pb-12 pt-16 sm:pt-20">
        <div className="max-w-3xl" data-v2-reveal>
          <Eyebrow tone="accent" dot>ex_mmo_cluster · 全链路能量守恒</Eyebrow>
          <h1 className="mt-6 text-[clamp(2.2rem,4.4vw,4.4rem)] font-[760] leading-[1.06] tracking-[-0.048em] text-white">
            多物理、魔法与人体，
            <br />
            <span className={styles.copperGradient}>读写同一份能量账本。</span>
          </h1>
          <p className="mt-6 text-base leading-8 text-fg-muted sm:text-lg">
            从燃烧的木料、施放的魔法结构到人体在严寒中的寒战产热，热量（J）、魔力（mJ）与代谢底物在同一套显式法则下逐拍守恒，绝不靠视觉特效掩盖空洞状态。
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {simulationLayers.map((layer) => (
            <article key={layer.index} data-v2-reveal className={`${styles.specCard} flex flex-col p-6 sm:p-7`}>
              <div className="flex items-center justify-between gap-3">
                <StatusBadge tone={layer.tone} dot>{layer.badge}</StatusBadge>
                <span className="font-mono text-xs text-fg-dim">{layer.index}</span>
              </div>
              <h2 className="mt-7 text-xl font-semibold text-white">{layer.title}</h2>
              <p className="mt-3 text-sm leading-7 text-fg-muted">{layer.summary}</p>
              <ul className="mt-auto space-y-2 border-t border-white/10 pt-5 text-xs leading-6 text-fg-muted">
                {layer.facts.map((fact) => (
                  <li key={fact} className="flex items-start gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#f2a65a]" aria-hidden="true" />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </PageContainer>

      <PageContainer as="section" className="pb-24 pt-10 sm:pb-32">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="ECOSYSTEM CONTRACTS"
          title="与上游世界书、气候与语言如何对接。"
          description="运行时不反向定义世界规则或魔法语法，而是通过稳定契约接收来自其他三个项目的输入与边界约束。"
        />

        <div className="mt-10 grid gap-4 md:grid-cols-3" data-v2-reveal>
          <a href={siteConfig.links.worldBook} className={`${styles.specCard} p-6 outline-none focus-visible:outline-2 focus-visible:outline-accent-cyan`}>
            <p className="font-mono text-[0.6rem] text-accent-gold">FROM THEWORLDBOOK</p>
            <h3 className="mt-3 text-lg font-semibold text-white">世界法则与物理边界 →</h3>
            <p className="mt-2 text-xs leading-6 text-fg-muted">吸收世界书确立的穿透限制、电磁响应与魔法守恒前提作为规则上限。</p>
          </a>
          <a href={siteConfig.links.sekai} className={`${styles.specCard} p-6 outline-none focus-visible:outline-2 focus-visible:outline-accent-cyan`}>
            <p className="font-mono text-[0.6rem] text-positive">FROM SEKAI</p>
            <h3 className="mt-3 text-lg font-semibold text-white">站点气候 V2 JSON →</h3>
            <p className="mt-2 text-xs leading-6 text-fg-muted">读取球面气候产物导出的 12 个月气温、降水、风场与 Eady 风暴轴先验。</p>
          </a>
          <a href={siteConfig.links.sevara} className={`${styles.specCard} p-6 outline-none focus-visible:outline-2 focus-visible:outline-accent-cyan`}>
            <p className="font-mono text-[0.6rem] text-accent-magenta">FROM SEVARA</p>
            <h3 className="mt-3 text-lg font-semibold text-white">Canonical Magic IR →</h3>
            <p className="mt-2 text-xs leading-6 text-fg-muted">面向 Sevara R7 `sevara-ir-v1` 双执行方契约演进，把规范咒语接驳为权威机制计划。</p>
          </a>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
          <ActionLink variant="secondary" shape="rounded" href="/runtime/npc" endIcon="→" iconMotion="none">
            下一站：人机同权自治住民
          </ActionLink>
          <ActionLink variant="quiet" shape="rounded" href="/runtime/architecture" endIcon="←" iconMotion="none">
            返回架构与并发
          </ActionLink>
        </div>
      </PageContainer>
    </RuntimeFrame>
  );
}
