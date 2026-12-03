import type { Metadata } from "next";
import { ActionLink } from "../../components/ui/ActionLink";
import { Eyebrow } from "../../components/ui/Eyebrow";
import { PageContainer } from "../../components/ui/PageContainer";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { siteConfig } from "../../lib/site";
import { RuntimeFrame } from "../RuntimeFrame";
import { npcPillars } from "../runtimeData";
import styles from "../runtime.module.css";

export const metadata: Metadata = {
  title: `人机同权自治住民｜ex_mmo_cluster · ${siteConfig.name}`,
  description:
    "ex_mmo_cluster 的常驻自治 NPC 运行时：与玩家共享同一会话、移动、7 层身体与世界意图裁决管道，内置密钥闭包隔离与 SpendBudget 自然日熔断护栏。",
};

const parityRows = [
  ["会话与接入", "QUIC 网关 `gate_server` → `world_server`", "`npc_server` 与网关平级 → `world_server`"],
  ["移动与碰撞", "60 Hz 移动权威 + 独立历史碰撞版本", "同一 60 Hz 移动权威与物理碰撞校验"],
  ["身体与伤害", "7 层人体热力学、寒战代谢与伤势愈合", "完全相同的 7 层身体模型与伤害结算"],
  ["世界交互与施法", "经唯一写者与能量账本裁决", "零服务端特权作弊，同走意图裁决管道"],
] as const;

export default function RuntimeNpcPage() {
  return (
    <RuntimeFrame active="npc">
      <PageContainer as="section" className="pb-12 pt-16 sm:pt-20">
        <div className="max-w-3xl" data-v2-reveal>
          <Eyebrow tone="accent" dot>ex_mmo_cluster · 人机同权共居架构</Eyebrow>
          <h1 className="mt-6 text-[clamp(2.2rem,4.4vw,4.4rem)] font-[760] leading-[1.06] tracking-[-0.048em] text-white">
            常驻自治住民，
            <br />
            <span className={styles.copperGradient}>与真实玩家遵守同一套规则。</span>
          </h1>
          <p className="mt-6 text-base leading-8 text-fg-muted sm:text-lg">
            在 ex_mmo_cluster 中，NPC 不是挂在场景里的特权木偶，而是通过与网关平级的 <code className="font-mono text-white">npc_server</code> 接入世界的常驻参与者——它们同样受寒冷、饥饿、碰撞和能量预算约束。
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {npcPillars.map((pillar) => (
            <article key={pillar.index} data-v2-reveal className={`${styles.specCard} p-6 sm:p-7`}>
              <span className="font-mono text-xs text-[#f2a65a]">{pillar.index}</span>
              <h2 className="mt-5 text-xl font-semibold text-white">{pillar.title}</h2>
              <p className="mt-3 text-sm leading-7 text-fg-muted">{pillar.detail}</p>
            </article>
          ))}
        </div>
      </PageContainer>

      <PageContainer as="section" className="pb-24 pt-10 sm:pb-32">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="PLAYER / NPC PARITY MATRIX"
          title="同一条裁决管道，两种参与者。"
          description="将 AI 代理约束在真实世界接口内，既避免特权脚本破坏平衡，也让工程测试与安全护栏具备统一边界。"
        />

        <div className={`${styles.telemetryPanel} mt-10 overflow-x-auto`} data-v2-reveal>
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-[#f2a65a]">
                <th className="px-5 py-4">能力维度</th>
                <th className="px-5 py-4">真实玩家（Voxim）</th>
                <th className="px-5 py-4">常驻自治 NPC（npc_server）</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07] text-fg-muted">
              {parityRows.map(([dim, player, npc]) => (
                <tr key={dim} className="hover:bg-white/[0.025]">
                  <td className="px-5 py-4 font-semibold text-white">{dim}</td>
                  <td className="px-5 py-4">{player}</td>
                  <td className="px-5 py-4 text-accent-cyan/95">{npc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
          <ActionLink variant="secondary" shape="rounded" href="/runtime" endIcon="←" iconMotion="none">
            返回 ex_mmo_cluster 主页
          </ActionLink>
          <ActionLink variant="primary" shape="rounded" href={siteConfig.links.runtimeRepo} target="_blank" endIcon="↗">
            查看 GitHub 源码仓库
          </ActionLink>
        </div>
      </PageContainer>
    </RuntimeFrame>
  );
}
