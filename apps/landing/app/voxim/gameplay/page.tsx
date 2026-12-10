import type { Metadata } from "next";
import { ActionLink } from "../../components/ui/ActionLink";
import { Eyebrow } from "../../components/ui/Eyebrow";
import { PageContainer } from "../../components/ui/PageContainer";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { siteConfig } from "../../lib/site";
import { VoximFrame } from "../VoximFrame";
import { gameplayHighlights, qinglanZones } from "../voximData";
import styles from "../voxim.module.css";

export const metadata: Metadata = {
  title: `青岚驿、建造工具与分发｜Voxim · ${siteConfig.name}`,
  description:
    "Voxim 唯一分发内测关卡青岚驿（20261202-qinglan-r4 / Hello 54）：四大场景分区、Prefab 编辑器 v0.5「素石 · 玉衡」、多物理工艺、青岚市集 E2–E4 与 Ed25519 增量启动器。",
};

export default function VoximGameplayPage() {
  return (
    <VoximFrame active="gameplay">
      <PageContainer as="section" className="pb-12 pt-16 sm:pt-20">
        <div className="max-w-3xl" data-v2-reveal>
          <Eyebrow tone="accent" dot>Voxim · 青岚驿（L_Qinglan）与建造经济</Eyebrow>
          <h1 className="mt-6 text-[clamp(2.2rem,4.4vw,4.4rem)] font-[760] leading-[1.06] tracking-[-0.048em] text-white">
            从山间江南庭院，
            <br />
            <span className={styles.jadeGradient}>到可真实运行的体素工坊。</span>
          </h1>
          <p className="mt-6 text-base leading-8 text-fg-muted sm:text-lg">
            青岚驿是 Voxim 当前唯一正式分发内测关卡（20261202-qinglan-r4 / 协议 Hello 54）。庭院、工坊、炉膛、地块保护与市集全部运行在服务端确认真值之上，而客户端提供流畅的体素 CAD、昼夜交互与签名增量更新体验。
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <figure data-v2-reveal className={styles.stageFrame}>
            <div className={styles.stageImageWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/voxim/qinglan-combat-day.webp"
                alt="Voxim 青岚驿白昼实机画面，展现微光法杖、传送光柱、青岚市集与 1–9 战斗栏"
                width={1536}
                height={864}
                decoding="async"
                className={styles.stageImage}
              />
            </div>
            <figcaption className="p-5 text-sm leading-7 text-fg-muted">
              <strong className="text-white">青岚驿白昼前庭：</strong>实时昼夜与天气循环、法杖战斗姿态与 9 格云端技能栏，正午日光与夜间灯火下曝光平衡自然。
            </figcaption>
          </figure>

          <figure data-v2-reveal className={styles.stageFrame}>
            <div className={styles.stageImageWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/voxim/prefab-editor-v05.webp"
                alt="Voxim Prefab 编辑器 v0.5「素石 · 玉衡」界面，含四档粒度与 17 项工具条"
                width={1536}
                height={864}
                decoding="async"
                className={styles.stageImage}
              />
            </div>
            <figcaption className="p-5 text-sm leading-7 text-fg-muted">
              <strong className="text-white">Prefab 编辑器 v0.5「素石 · 玉衡」：</strong>整块/小块/薄面/细线四档粒度、17 项线性图标工具条与底部材料快切，创作完成后一键发布并在世界付费放置。
            </figcaption>
          </figure>
        </div>
      </PageContainer>

      <PageContainer as="section" className="py-12 sm:py-20">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="QINGLAN LAYOUT · FOUR ZONES"
          title="青岚驿四大实景分区。"
          description="所有可碰撞、可挖建的建筑与花草均来自服务端权威世界，指示牌仅作动线引导，并贯穿双 Scene 边界验证。"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {qinglanZones.map((item, index) => (
            <article key={item.zone} data-v2-reveal className={`${styles.stoneCard} p-6`}>
              <span className="font-mono text-xs text-[#f4b860]">ZONE 0{index + 1}</span>
              <h3 className="mt-4 text-lg font-semibold text-white">{item.zone}</h3>
              <p className="mt-1 font-mono text-[0.62rem] text-[#5de0c0]">{item.focus}</p>
              <p className="mt-3 text-xs leading-6 text-fg-muted">{item.detail}</p>
            </article>
          ))}
        </div>
      </PageContainer>

      <PageContainer as="section" className="pb-24 pt-10 sm:pb-32">
        <SectionHeading
          appearance="voxel"
          reveal
          eyebrow="CORE TOOLS, CRAFTING & DISTRIBUTION"
          title="四条已经实跑的玩法与分发闭环。"
          description="从体素拼装与热电工艺，到公网 33/33 硬门禁冒烟与 Ed25519 块级增量热更，客户端与服务端同步演进。"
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
            <ActionLink variant="primary" shape="rounded" href="/voxim#download" endIcon="↓" iconMotion="down">
              下载青岚启动器（Windows / macOS）
            </ActionLink>
            <ActionLink variant="secondary" shape="rounded" href="/voxim/gallery" endIcon="→" iconMotion="none">
              下一站：浏览全部 10 组实机图集
            </ActionLink>
            <ActionLink variant="quiet" shape="rounded" href="/voxim/magic" endIcon="←" iconMotion="none">
              回看魔法与动量专页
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
