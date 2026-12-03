import type { Metadata } from "next";
import { ActionLink } from "../../components/ui/ActionLink";
import { Eyebrow } from "../../components/ui/Eyebrow";
import { PageContainer } from "../../components/ui/PageContainer";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { siteConfig } from "../../lib/site";
import { SekaiFrame } from "../SekaiFrame";
import { climateLedger, climatePillars, solverProfiles } from "../sekaiData";
import styles from "../sekai.module.css";

export const metadata: Metadata = {
  title: `物理气候引擎｜Sekai · ${siteConfig.name}`,
  description:
    "拆解 Sekai 的五道球面物理气候算子：Stommel 风驱大洋环流、12 月傅里叶能量平衡、三圈风带与季风、Bolton–LCL 地形雨影、Budyko–Fu 水热闭合与双档求解体系。",
};

const pillarToneClasses = {
  cyan: styles.tonecyan,
  gold: styles.tonegold,
  violet: styles.toneviolet,
  green: styles.tonegreen,
  pink: styles.tonepink,
  neutral: styles.tonecyan,
} as const;

export default function SekaiClimatePage() {
  return (
    <SekaiFrame active="climate">
      <PageContainer as="section" className="pb-14 pt-16 sm:pt-20">
        <div className="max-w-3xl" data-v2-reveal>
          <Eyebrow tone="accent" dot>Sekai · 物理气候引擎</Eyebrow>
          <h1 className="mt-6 text-[clamp(2.3rem,4.6vw,4.6rem)] font-[760] leading-[1.06] tracking-[-0.05em] text-white">
            不是按纬度涂色，
            <br />
            <span className={styles.gradientTitle}>而是五道守恒算子算出的气候。</span>
          </h1>
          <p className="mt-6 text-base leading-8 text-fg-muted sm:text-lg">
            Sekai 不使用经验纬度高斯贴片或事后直方图拉色，而是在球面 Voronoi 格网上串联海洋热输运、季节能量平衡、风带季风、水汽平流与陆面蒸散——每片雨林、荒漠、暖流与背风雨影都可追根溯源。
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <figure data-v2-reveal className={styles.stageFrame}>
            <div className={styles.stageImageWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/sekai/ocean-currents-dark.webp"
                alt="Sekai Stommel 风驱大洋环流与西边界暖流/东边界寒流实机截图"
                width={1536}
                height={864}
                decoding="async"
                className={styles.stageImage}
              />
            </div>
            <figcaption className="p-5">
              <StatusBadge tone="gold" dot>OCEAN GYRES · STOMMEL 1948</StatusBadge>
              <p className="mt-3 text-sm leading-7 text-fg-muted">
                离散无散边热通量在岸线处严格归零，自然分化暖西边界流与冷东边界流，直接决定大陆东西岸同纬度的温湿反差。
              </p>
            </figcaption>
          </figure>

          <figure data-v2-reveal className={styles.stageFrame}>
            <div className={styles.stageImageWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/sekai/climate-koppen-wind.webp"
                alt="Sekai 15 类 Peel (2007) 柯本气候带与三圈表层风场叠加图"
                width={1536}
                height={864}
                decoding="async"
                className={styles.stageImage}
              />
            </div>
            <figcaption className="p-5">
              <StatusBadge tone="cyan" dot>PEEL 2007 KÖPPEN + 3-CELL WINDS</StatusBadge>
              <p className="mt-3 text-sm leading-7 text-fg-muted">
                12 个月气温与降水闭环直接产出 15 类柯本气候分区与 9 类潜在植被带，叠加三圈表层风带与季节季风反转读数。
              </p>
            </figcaption>
          </figure>
        </div>
      </PageContainer>

      <PageContainer as="section" className="py-14 sm:py-20">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="FIVE COUPLED OPERATORS"
          title="五道正交算子，串起完整水热闭环。"
          description="全部物理常数归口单一事实源并纳入模型指纹；线性求解器强制校验真实相对残差，未收敛绝不静默发布。"
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {climatePillars.map((pillar, index) => (
            <article
              key={pillar.index}
              data-v2-reveal
              className={`${styles.surfaceCard} ${styles.pillarCard} ${pillarToneClasses[pillar.tone]} flex flex-col p-6 sm:p-7 ${
                index < 2 ? "lg:col-span-3" : "lg:col-span-2"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <StatusBadge tone={pillar.tone} dot>{pillar.tag}</StatusBadge>
                <span className="font-mono text-[0.64rem] text-fg-dim">{pillar.index}</span>
              </div>
              <h3 className="mt-7 text-xl font-semibold tracking-[-0.025em] text-white sm:text-2xl">{pillar.title}</h3>
              <p className="mt-2 font-mono text-[0.65rem] tracking-[0.06em] text-accent-cyan/90">{pillar.formulaNote}</p>
              <p className="mt-4 text-sm leading-7 text-fg-muted">{pillar.summary}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                {pillar.phenomena.map((item) => (
                  <span key={item} className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[0.7rem] text-fg-muted">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </PageContainer>

      <PageContainer as="section" className="pb-24 pt-10 sm:pb-32">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="CONSERVATION LEDGER & DUAL PROFILES"
          title="守恒账本与双档求解分工。"
          description="日常交互用来源格直算兼顾速度与精度，离线精算保留立方球流体对照；全部未满足的质量建议在左侧摘要如实报告。"
        />

        <div
          data-v2-reveal
          className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4"
        >
          {climateLedger.map((item) => (
            <div key={item.label} className="bg-[#070b1d]/92 p-5 sm:p-6">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-fg-dim">{item.label}</p>
              <p className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">{item.value}</p>
              <p className="mt-2 text-xs leading-6 text-fg-muted">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {solverProfiles.map((profile) => (
            <article key={profile.name} data-v2-reveal className={`${styles.surfaceCard} p-6 sm:p-7`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-white">{profile.name}</h3>
                <StatusBadge tone={profile.tone}>{profile.badge}</StatusBadge>
              </div>
              <p className="mt-3 font-mono text-xs text-accent-cyan">{profile.grid}</p>
              <p className="mt-1 font-mono text-[0.68rem] text-positive">{profile.speed}</p>
              <p className="mt-4 text-sm leading-7 text-fg-muted">{profile.detail}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <ActionLink variant="secondary" shape="pill" href="/sekai/gallery" endIcon="→" iconMotion="none">
            下一站：浏览 6 组实机图集
          </ActionLink>
          <ActionLink variant="primary" shape="pill" href={siteConfig.links.sekaiApp} target="_blank" endIcon="↗">
            在 WebGPU 中亲自验证
          </ActionLink>
        </div>
      </PageContainer>
    </SekaiFrame>
  );
}
