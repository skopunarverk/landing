import type { Metadata } from "next";
import { ActionLink } from "../../components/ui/ActionLink";
import { Eyebrow } from "../../components/ui/Eyebrow";
import { PageContainer } from "../../components/ui/PageContainer";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { siteConfig } from "../../lib/site";
import { VoximFrame } from "../VoximFrame";
import { audioAndAtmosphere, renderingPipeline, stateSeparationRows } from "../voximData";
import styles from "../voxim.module.css";

export const metadata: Metadata = {
  title: `渲染与 4D 视听架构｜Voxim · ${siteConfig.name}`,
  description:
    "Voxim 的 UE 5.8 体素渲染主链路：Canonical Voxel → 不可变渲染快照 → Nanite/ISM → Lumen/VSM，离散拓扑与连续物质状态分离、四季林木、AnimeWater v5 与 24-bit 4D 正交音频。",
};

export default function VoximRenderingPage() {
  return (
    <VoximFrame active="rendering">
      <PageContainer as="section" className="pb-12 pt-16 sm:pt-20">
        <div className="max-w-3xl" data-v2-reveal>
          <Eyebrow tone="accent" dot>Voxim · 渲染与 4D 视听架构</Eyebrow>
          <h1 className="mt-6 text-[clamp(2.2rem,4.4vw,4.4rem)] font-[760] leading-[1.06] tracking-[-0.048em] text-white">
            可修改的体素世界，
            <br />
            <span className={styles.jadeGradient}>完整拥抱 Nanite 与 Lumen。</span>
          </h1>
          <p className="mt-6 text-base leading-8 text-fg-muted sm:text-lg">
            传统体素方案把地形锁死在 DynamicMesh 中，被迫绕开 UE 5 的 Lumen 全局光照、VSM 与光追可见性。Voxim 采用「版本化不可变渲染快照」与原子可见性切换，让可实时编辑的体素世界原生进入 UE 5.8 核心渲染管线。
          </p>
        </div>

        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {renderingPipeline.map((stage) => (
            <li key={stage.step} data-v2-reveal className={`${styles.stoneCard} p-6`}>
              <span className="font-mono text-xs text-[#f4b860]">STAGE {stage.step}</span>
              <h2 className="mt-4 text-lg font-semibold text-white">{stage.name}</h2>
              <p className="mt-3 text-xs leading-6 text-fg-muted">{stage.summary}</p>
            </li>
          ))}
        </ol>

        <div className={`${styles.stageFrame} mt-8 overflow-x-auto`} data-v2-reveal>
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[#5de0c0]">
                <th className="px-5 py-4">维度</th>
                <th className="px-5 py-4">典型变化</th>
                <th className="px-5 py-4">客户端呈现策略</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07] text-fg-muted">
              {stateSeparationRows.map(([dim, change, strategy]) => (
                <tr key={dim} className="hover:bg-white/[0.025]">
                  <td className="px-5 py-4 font-semibold text-white">{dim}</td>
                  <td className="px-5 py-4">{change}</td>
                  <td className="px-5 py-4 text-[#f4b860]/95">{strategy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageContainer>

      <PageContainer as="section" className="pb-24 pt-10 sm:pb-32">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="AUDIO, SEASONS & ATMOSPHERE"
          title="4D 正交音频、四季林木与实时风浪。"
          description="视觉与听觉同样遵循正交组合：62 项 24-bit 干声经 MetaSound Preset 组合出爆炸回吸真空感，四季叶簇与风浪随气候和环境自然响应。"
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <figure data-v2-reveal className={styles.stageFrame}>
            <div className={styles.stageImageWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/voxim/seasons-foliage.webp"
                alt="Voxim 四季体素树木、落叶与地面花草实机截图"
                width={1536}
                height={864}
                decoding="async"
                className={styles.stageImage}
              />
            </div>
            <figcaption className="p-5 text-sm leading-7 text-fg-muted">
              <strong className="text-white">四季林木与风力摆动：</strong>5³/6³ 叶簇密度与无中心剪影，支持春夏秋冬叶色、落叶密度与 8 种地表花草联动。
            </figcaption>
          </figure>

          <figure data-v2-reveal className={styles.stageFrame}>
            <div className={styles.stageImageWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/voxim/ruyuan-garden.webp"
                alt="Voxim 如园古典微格建筑 Lumen 实时光影截图"
                width={1536}
                height={864}
                decoding="async"
                className={styles.stageImage}
              />
            </div>
            <figcaption className="p-5 text-sm leading-7 text-fg-muted">
              <strong className="text-white">微格建筑与实时光影：</strong>石基、木廊与窗格在斜射阳光与 VSM 阴影下呈现通透空间层次，无需烘焙光照贴图。
            </figcaption>
          </figure>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {audioAndAtmosphere.map((block) => (
            <article key={block.tag} data-v2-reveal className={`${styles.stoneCard} p-6 sm:p-7`}>
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#5de0c0]">{block.tag}</p>
              <h3 className="mt-3 text-xl font-semibold text-white">{block.title}</h3>
              <ul className="mt-5 space-y-2.5 text-sm leading-7 text-fg-muted">
                {block.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#f4b860]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
          <ActionLink variant="secondary" shape="rounded" href="/voxim/magic" endIcon="→" iconMotion="none">
            下一站：魔法、动量与全体素 VFX
          </ActionLink>
          <ActionLink variant="quiet" shape="rounded" href="/runtime/architecture" endIcon="→" iconMotion="none">
            查看配套服务端 ex_mmo_cluster
          </ActionLink>
        </div>
      </PageContainer>
    </VoximFrame>
  );
}
