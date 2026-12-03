import type { Metadata } from "next";
import { ActionLink } from "../../components/ui/ActionLink";
import { Eyebrow } from "../../components/ui/Eyebrow";
import { PageContainer } from "../../components/ui/PageContainer";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { siteConfig } from "../../lib/site";
import { VoximFrame } from "../VoximFrame";
import { momentumPresets, momentumStats } from "../voximData";
import styles from "../voxim.module.css";

export const metadata: Metadata = {
  title: `魔法、动量与全体素 VFX｜Voxim · ${siteConfig.name}`,
  description:
    "Voxim 的可编程魔法与 Hello 54 动量物理体系：Sevara 原语符石工坊、24 槽云端法术库、16 套预设（拟态护盾/形影桥/爆裂）、12 态全体素 Niagara 与热/冷爆正交对照。",
};

export default function VoximMagicPage() {
  return (
    <VoximFrame active="magic">
      <PageContainer as="section" className="pb-12 pt-16 sm:pt-20">
        <div className="max-w-3xl" data-v2-reveal>
          <Eyebrow tone="accent" dot>Voxim · 魔法工坊、Hello 54 动量物理与全体素 VFX</Eyebrow>
          <h1 className="mt-6 text-[clamp(2.2rem,4.4vw,4.4rem)] font-[760] leading-[1.06] tracking-[-0.048em] text-white">
            物理正交的魔法，
            <br />
            <span className={styles.jadeGradient}>全体素可见的力场与爆裂。</span>
          </h1>
          <p className="mt-6 text-base leading-8 text-fg-muted sm:text-lg">
            Voxim 中的法术不是固定技能图标，而是由原语符石拼装、经{" "}
            <a href={siteConfig.links.sevara} className="font-semibold text-accent-magenta underline decoration-accent-magenta/45 underline-offset-4 hover:text-white">Sevara</a>{" "}
            读法表达并由{" "}
            <a href={siteConfig.links.runtime} className="font-semibold text-accent-cyan underline decoration-accent-cyan/45 underline-offset-4 hover:text-white">ex_mmo_cluster</a>{" "}
            实时报价裁决的物理结构；客户端以纯体素 Niagara 与昼夜自适应微光把每一焦耳变化呈现在眼前。
          </p>
        </div>

        <div className="mt-12 space-y-6">
          <figure data-v2-reveal className={styles.stageFrame}>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3 font-mono text-[0.62rem]">
              <span className="text-[#f4b860]">NS_FIREBLAST · 2600K HOT BLAST VS 0K ORTHOGONAL COLD BLAST</span>
              <span className="text-fg-dim">t = 0.05s → 2.60s</span>
            </div>
            <div className="bg-[#06090c] p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/voxim/fireblast-hot-vs-cold.webp"
                alt="Voxim 正式 NS_FireBlast 热爆 2600K 与冷爆 0K 六帧时间线对比图"
                width={1920}
                height={441}
                decoding="async"
                className="h-auto w-full rounded-lg"
              />
            </div>
            <figcaption className="border-t border-white/10 p-5 text-sm leading-7 text-fg-muted">
              <strong className="text-white">温度轴与冲击波轴正交验证：</strong>相同冲击波力学下，2600K 热爆演化为白热火球与冷却余烬，0K 冷爆仅激发体素气浪穹顶与冷烟尘，证明 VFX 直接响应物理参数而非写死特效贴片。
            </figcaption>
          </figure>

          <figure data-v2-reveal className={styles.stageFrame}>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3 font-mono text-[0.62rem]">
              <span className="text-[#5de0c0]">MAGIC ASPECTS · 12-STATE ALL-VOXEL NIAGARA &amp; SHADER MATRIX</span>
              <span className="text-fg-dim">DA_PresentationCatalog · 67 ATOMS</span>
            </div>
            <div className="bg-[#06090c] p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/voxim/magic-aspects-12.webp"
                alt="Voxim 12 组全体素魔法特效矩阵，涵盖聚能、过载、衰竭、崩解、乱场、加减速、修复晶格、冰霜辉光、拟态体素与咒纹连段"
                width={1920}
                height={897}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-lg"
              />
            </div>
            <figcaption className="border-t border-white/10 p-5 text-sm leading-7 text-fg-muted">
              <strong className="text-white">12 组全体素魔法状态：</strong>覆盖聚能螺旋、过载预警、衰竭余烬、过载崩解、有序释放、抗魔乱场、加速/减速、修复晶格、冰霜与光学辉光、拟态体素体、咒纹连段与确认火焰。
            </figcaption>
          </figure>
        </div>
      </PageContainer>

      <PageContainer as="section" className="py-12 sm:py-20">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="SEVARA WORKSHOP & CLOUD SPELL BOOK"
          title="原语符石工坊与 24 槽云端法术库。"
          description="在游戏内按 T 即可打开技能与法术面板，自由装配 16 套目录预设或进入工坊组合新咒语，通过 0x83 协议实时获取服务端能耗、前摇与走火校验。"
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <figure data-v2-reveal className={styles.stageFrame}>
            <div className={styles.stageImageWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/voxim/spell-workshop.webp"
                alt="Voxim 法术工坊界面，呈现原语符石库、Sevara 读法与服务端 0x83 实时报价"
                width={1536}
                height={864}
                loading="lazy"
                decoding="async"
                className={styles.stageImage}
              />
            </div>
            <figcaption className="p-5 text-sm leading-7 text-fg-muted">
              <strong className="text-white">原语符石工坊：</strong>按形成锚（握/附）、形（拟态）、质（热/辉/容/乱/速/接触）、能（法术装能）、动（投掷）、读数与响应自由组合，并即时读出 Sevara 表达与走火预警。
            </figcaption>
          </figure>

          <figure data-v2-reveal className={styles.stageFrame}>
            <div className={styles.stageImageWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/voxim/spell-library-16.webp"
                alt="Voxim 24 槽云端法术库与 16 套目录预设界面"
                width={1536}
                height={864}
                loading="lazy"
                decoding="async"
                className={styles.stageImage}
              />
            </div>
            <figcaption className="p-5 text-sm leading-7 text-fg-muted">
              <strong className="text-white">24 槽云端法术库与 1–9 战斗栏：</strong>自定义法术与技能栏落盘至服务端数据库（`character_spells` / `character_skill_bars`），跨端重登完整保留。
            </figcaption>
          </figure>
        </div>
      </PageContainer>

      <PageContainer as="section" className="pb-24 pt-10 sm:pb-32">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="HELLO 54 · MOMENTUM, IMPULSE & SOLID COLLIDERS"
          title="动量、冲量、站稳与实体化魔法造物。"
          description="Hello 54 双端合入完整动量与冲量物理体系：法术既可构筑实体护盾与承重光桥，也能产生真实击退冲量，与站稳姿态（Brace）形成对抗。"
        />

        <div
          data-v2-reveal
          className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4"
        >
          {momentumStats.map((stat) => (
            <div key={stat.label} className="bg-[#0a1113]/95 p-5 sm:p-6">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-fg-dim">{stat.label}</p>
              <p className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white">{stat.value}</p>
              <p className="mt-2 text-xs leading-6 text-fg-muted">{stat.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {momentumPresets.map((preset) => (
            <article key={preset.name} data-v2-reveal className={`${styles.stoneCard} p-6 sm:p-7`}>
              <StatusBadge tone={preset.tone} dot>{preset.tag}</StatusBadge>
              <h3 className="mt-5 text-xl font-semibold text-white">{preset.name}</h3>
              <p className="mt-3 text-sm leading-7 text-fg-muted">{preset.detail}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
          <div className="flex flex-wrap gap-3">
            <ActionLink variant="secondary" shape="rounded" href="/voxim/gameplay" endIcon="→" iconMotion="none">
              下一站：青岚驿、Prefab 建造与分发
            </ActionLink>
            <ActionLink variant="quiet" shape="rounded" href={siteConfig.links.sevara} endIcon="→" iconMotion="none">
              阅读 Sevara 魔法语言规范
            </ActionLink>
          </div>
          <ActionLink variant="quiet" shape="rounded" href="/runtime/simulation" endIcon="→" iconMotion="none">
            查看服务端能量与人体模型
          </ActionLink>
        </div>
      </PageContainer>
    </VoximFrame>
  );
}
