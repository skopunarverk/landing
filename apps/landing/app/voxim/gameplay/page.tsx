import type { Metadata } from "next";
import { ActionLink } from "../../components/ui/ActionLink";
import { Eyebrow } from "../../components/ui/Eyebrow";
import { PageContainer } from "../../components/ui/PageContainer";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { siteConfig } from "../../lib/site";
import { VoximFrame } from "../VoximFrame";
import { gameplayHighlights } from "../voximData";
import styles from "../voxim.module.css";

export const metadata: Metadata = {
  title: `青岚玩法、法术工坊与建造｜Voxim · ${siteConfig.name}`,
  description:
    "Voxim 青岚驿公网内测（Hello 54 / r4）的核心玩法与创作工具：Sevara 原语法术工坊、Prefab 编辑器 v0.5「素石 · 玉衡」、多物理炉膛与青岚市集。",
};

export default function VoximGameplayPage() {
  return (
    <VoximFrame active="gameplay">
      <PageContainer as="section" className="pb-12 pt-16 sm:pt-20">
        <div className="max-w-3xl" data-v2-reveal>
          <Eyebrow tone="accent" dot>Voxim · 青岚驿（L_Qinglan）与玩家工具</Eyebrow>
          <h1 className="mt-6 text-[clamp(2.2rem,4.4vw,4.4rem)] font-[760] leading-[1.06] tracking-[-0.048em] text-white">
            从拼装一座庭院，
            <br />
            <span className={styles.jadeGradient}>到亲手编排一记 Sevara 法术。</span>
          </h1>
          <p className="mt-6 text-base leading-8 text-fg-muted sm:text-lg">
            青岚驿是 Voxim 当前唯一正式分发内测关卡（20261202-qinglan-r4 / 协议 Hello 54）。所有可采集、可建造、可燃烧与可施法的实体均由服务端权威确认，客户端则提供直观流畅的创作、施法与交易体验。
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <figure data-v2-reveal className={styles.stageFrame}>
            <div className={styles.stageImageWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/voxim/spell-workshop.webp"
                alt="Voxim 法术工坊界面，显示 Sevara 读法与服务端 0x83 实时报价"
                width={1536}
                height={864}
                decoding="async"
                className={styles.stageImage}
              />
            </div>
            <figcaption className="p-5 text-sm leading-7 text-fg-muted">
              <strong className="text-white">法术工坊与 Sevara 读法：</strong>拖拽或点击原语符石自由组合法术结构，实时获取服务端 `0x83` 能耗报价与走火预警。
            </figcaption>
          </figure>

          <figure data-v2-reveal className={styles.stageFrame}>
            <div className={styles.stageImageWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/voxim/prefab-editor-v05.webp"
                alt="Voxim Prefab 编辑器 v0.5 界面，含四档粒度与 17 项工具条"
                width={1536}
                height={864}
                decoding="async"
                className={styles.stageImage}
              />
            </div>
            <figcaption className="p-5 text-sm leading-7 text-fg-muted">
              <strong className="text-white">Prefab 编辑器 v0.5「素石 · 玉衡」：</strong>四档粒度、17 项线性图标工具条与底部材料快切，像体素 CAD 一样创作可复用构件。
            </figcaption>
          </figure>
        </div>
      </PageContainer>

      <PageContainer as="section" className="pb-24 pt-10 sm:pb-32">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="CORE GAMEPLAY SYSTEMS"
          title="四条已经实跑的玩法与分发闭环。"
          description="从公网 33/33 硬门禁冒烟到 Ed25519 签名块级增量更新，所有能力均在青岚公网内测版本中实际运行并持续演进。"
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {gameplayHighlights.map((item) => (
            <article key={item.title} data-v2-reveal className={`${styles.stoneCard} p-6 sm:p-7`}>
              <StatusBadge tone={item.tone} dot>{item.badge}</StatusBadge>
              <h3 className="mt-6 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-fg-muted">{item.detail}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
          <div className="flex flex-wrap gap-3">
            <ActionLink variant="secondary" shape="rounded" href="/voxim/gallery" endIcon="→" iconMotion="none">
              下一站：浏览 6 组实机图集
            </ActionLink>
            <ActionLink variant="quiet" shape="rounded" href={siteConfig.links.sevara} endIcon="→" iconMotion="none">
              了解法术语言 Sevara
            </ActionLink>
          </div>
          <ActionLink variant="quiet" shape="rounded" href={siteConfig.links.voximRepo} target="_blank" endIcon="↗">
            查看 Voxim 源码与发布记录
          </ActionLink>
        </div>
      </PageContainer>
    </VoximFrame>
  );
}
