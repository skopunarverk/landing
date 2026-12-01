import Image from "next/image";
import { DownloadSection } from "./components/site/DownloadSection";
import { SiteFooter } from "./components/site/SiteFooter";
import { SiteHeader } from "./components/site/SiteHeader";
import { ActionLink } from "./components/ui/ActionLink";
import { Eyebrow } from "./components/ui/Eyebrow";
import { MetricStrip } from "./components/ui/MetricStrip";
import { PageContainer } from "./components/ui/PageContainer";
import { SectionHeading } from "./components/ui/SectionHeading";
import { StatusBadge } from "./components/ui/StatusBadge";
import { siteConfig } from "./lib/site";

const navItems = [
  { label: "青岚风貌", href: "#qinglan" },
  { label: "世界体验", href: "#experience" },
  { label: "世界版图", href: "#constellation" },
  { label: "下载启动器", href: "#download" },
] as const;

const galleryShots = [
  {
    src: "/media/qinglan-water-lotus.webp",
    title: "清透水体与荷池",
    caption: "清澈水面映出天光与水底光纹，涉水前行时波纹会随脚步自然荡开。",
    alt: "青岚实机画面：日光下清澈见底的荷花池与水底光纹，岸边是木构回廊与远山",
  },
  {
    src: "/media/qinglan-dusk-pavilion.webp",
    title: "暮色临水亭台",
    caption: "从晴昼、黄昏到星空，自然光影与天气随时间流转，映照临水木构楼阁。",
    alt: "青岚实机画面：黄昏暮色下的临水木构楼阁、荷叶与倒映天光的波纹水面",
  },
  {
    src: "/media/qinglan-garden-seasons.webp",
    title: "精细搭建与四季风光",
    caption: "小到轩窗格栅，大到亭台廊桥，在无缝绵延的山野与四季更替中留下持久造物。",
    alt: "青岚实机画面：覆雪山麓间由体素精细搭建的园林建筑、桥梁、池塘与竹林全景",
  },
  {
    src: "/media/qinglan-beacon-night.webp",
    title: "星夜青岚与传送信标",
    caption: "夜幕下的青岚驿与发光信标，共鸣之后即可在辽阔世界的不同区域间往来穿梭。",
    alt: "青岚实机画面：繁星夜空下的青岚驿庭院、发光传送信标、暖色灯笼与远处雪山",
  },
] as const;

const experiences = [
  {
    index: "01",
    badge: "探索与建造",
    tone: "cyan",
    accent: "accent-cyan",
    title: "自由探索与精细搭建",
    description:
      "在无缝衔接的广阔体素世界中采掘、拼装与建造，感受真实的昼夜交替与四季流转；认领属于自己的地块，从一砖一木到整座庭院，留下真正持久的造物。",
  },
  {
    index: "02",
    badge: "自然规律",
    tone: "green",
    accent: "accent-green",
    title: "遵循自然规律的物理与水体",
    description:
      "清澈流动的溪水、瀑布与涉水涟漪，会真正燃烧的炉火、热传导与温差机关——世界按连贯的自然法则运转，而不是一次性的预设脚本。",
  },
  {
    index: "03",
    badge: "符石魔法",
    tone: "violet",
    accent: "accent-violet",
    title: "能量守恒的符石魔法",
    description:
      "从环境灵炁与聚灵石中汲取能量，在编织台中组合符石，施放照明、聚气、爆裂、光柱与跨区信标传送；成型后的法术结构会在世界中真实驻留。",
  },
  {
    index: "04",
    badge: "玩家经济",
    tone: "gold",
    accent: "accent-gold",
    title: "玩家经济与青岚市集",
    description:
      "拥有独立的随身钱袋，可与身旁的旅伴面对面物物或出价交易，也能走进青岚市集挂单买卖、随时成交，让采集与手艺在玩家之间自然流通。",
  },
] as const;

const worldMap = [
  {
    index: "01",
    label: "在线体素世界",
    title: "青岚",
    badge: "早期体验开放中",
    tone: "cyan",
    accent: "accent-cyan",
    description:
      "Sköpunarverk 第一座开放探索的在线世界。下载专属启动器即可进入青岚驿与周边山野，体验自由搭建、自然水体、符石魔法与玩家市集。",
    tags: ["无缝体素", "符石魔法", "青岚市集"],
    href: "#download",
    linkLabel: "下载启动器进入",
    arrow: "↓",
  },
  {
    index: "02",
    label: "世界设定集",
    title: "《世界书》TheWorldBook",
    badge: "六章已公开",
    tone: "gold",
    accent: "accent-gold",
    description:
      "从自然法则出发，写下这个世界的天文地理、魔法体系、历史演变、宗教信仰与社会秩序。现已公开六篇正文与四卷电子书，可在线阅读或免费下载。",
    tags: ["世界基础", "文明演化", "四卷电子书"],
    href: siteConfig.links.worldBook,
    linkLabel: "阅读《世界书》",
    arrow: "→",
  },
  {
    index: "03",
    label: "魔法语言",
    title: "赛瓦拉 Sevara",
    badge: "持续演进中",
    tone: "violet",
    accent: "accent-violet",
    description:
      "一门可说、可学、持续生长的魔法语言。在这里浏览它的词汇、句法与读本，见证自然吟唱如何一步步走向清晰优雅的施法表达。",
    tags: ["魔法语言", "词汇与语法", "在线读本"],
    href: siteConfig.links.sevara,
    linkLabel: "了解赛瓦拉",
    arrow: "→",
  },
] as const;

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-canvas text-fg selection:bg-accent-violet/30 selection:text-white">
      <div className="star-field pointer-events-none fixed inset-0" aria-hidden="true" />
      <div className="nebula nebula-violet pointer-events-none fixed" aria-hidden="true" />
      <div className="nebula nebula-cyan pointer-events-none fixed" aria-hidden="true" />

      <SiteHeader brandHref="#top" mainHref="#top" navItems={navItems} />

      <main id="top" className="relative z-10">
        <PageContainer
          as="section"
          width="wide"
          className="grid min-h-[calc(100svh-5rem)] items-center gap-14 py-16 lg:grid-cols-[0.94fr_1.06fr] lg:py-14"
        >
          <div className="relative z-20 max-w-2xl">
            <Eyebrow tone="accent" dot className="mb-7">
              Sköpunarverk · 青岚早期体验开放中
            </Eyebrow>
            <h1 className="font-display text-[clamp(3rem,5.3vw,5.4rem)] font-medium leading-[1.04] tracking-[-0.04em] text-white">
              让世界被书写，
              <span className="title-gradient block">也被亲历。</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-fg-muted sm:text-[1.06rem] sm:leading-9">
              Sköpunarverk 由《世界书》世界设定、赛瓦拉魔法语言与实时体素空间共同构成。第一座开放探索的在线世界「青岚」现已开启体验——在星夜、清溪与炉火之间，走进一座会真实回应你的天地。
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ActionLink variant="primary" shape="rounded" href="#download" endIcon="↓" iconMotion="down">
                下载 Windows 启动器
              </ActionLink>
              <ActionLink
                variant="secondary"
                shape="rounded"
                href={siteConfig.links.worldBook}
                endIcon="→"
                iconMotion="none"
              >
                阅读世界设定
              </ActionLink>
            </div>

            <MetricStrip
              className="mt-12 max-w-xl border-b border-line pb-5"
              metrics={[
                { value: "青岚", label: "在线体素世界" },
                { value: "六章四卷", label: "已公开世界设定" },
                { value: "Windows", label: "专属增量启动器" },
              ]}
            />
          </div>

          <div
            className="relative mx-auto flex aspect-square w-full max-w-[660px] items-center justify-center lg:translate-x-4"
            aria-label="Sköpunarverk 世界版图轨道图"
          >
            <div className="axis axis-x" aria-hidden="true" />
            <div className="axis axis-y" aria-hidden="true" />
            <span className="coordinate coordinate-top">N 00° / SKÖPUNARVERK</span>
            <span className="coordinate coordinate-side">E 120° / QINGLAN</span>

            <div className="orbit orbit-outer" aria-hidden="true" />
            <div className="orbit orbit-middle" aria-hidden="true" />
            <div className="orbit orbit-inner" aria-hidden="true" />

            <div className="brand-core">
              <span className="core-halo" aria-hidden="true" />
              <span className="font-mono text-[0.58rem] tracking-[0.25em] text-star-400">ORIGIN</span>
              <strong className="mt-1 text-[0.7rem] tracking-[0.12em] text-white">SKÖPUNARVERK</strong>
            </div>

            <a className="orbit-node node-book" href={siteConfig.links.worldBook} aria-label="阅读《世界书》世界设定">
              <span className="node-pulse node-pulse-gold" aria-hidden="true" />
              <span>
                <small>01 · 世界设定</small>《世界书》
              </span>
            </a>
            <a className="orbit-node node-sevara" href={siteConfig.links.sevara} aria-label="了解赛瓦拉魔法语言">
              <span className="node-pulse node-pulse-violet" aria-hidden="true" />
              <span>
                <small>02 · 魔法语言</small>赛瓦拉
              </span>
            </a>
            <a className="orbit-node node-qinglan" href="#qinglan" aria-label="探索青岚在线世界">
              <span className="node-pulse node-pulse-cyan" aria-hidden="true" />
              <span>
                <small>03 · 在线世界</small>青岚
              </span>
            </a>

            <div className="orbit-legend" aria-hidden="true">
              <span>WORLD STATUS</span>
              <strong>QINGLAN LIVE</strong>
              <i />
            </div>
          </div>
        </PageContainer>

        <PageContainer as="section" id="qinglan" className="scroll-mt-24 py-20 sm:py-28">
          <SectionHeading
            eyebrow="青岚 · 实机风貌"
            title={
              <>
                清溪、星夜与庭院，
                <br />
                皆为可步入的真实画面。
              </>
            }
            description="所有画面均截取自青岚真实运行场景。没有预录播片——每一处水光倒影、亭台木构与积雪山麓，都可以亲手到达、探索与重塑。"
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {galleryShots.map((shot) => (
              <figure key={shot.src} className="gallery-card">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={1440}
                    height={810}
                    loading="lazy"
                    unoptimized
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="p-5 sm:p-6">
                  <h3 className="text-base font-semibold tracking-[-0.01em] text-white">{shot.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-fg-muted">{shot.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </PageContainer>

        <PageContainer as="section" id="experience" className="scroll-mt-24 py-20 sm:py-28">
          <SectionHeading
            eyebrow="在青岚可以做什么"
            title={
              <>
                世界会记住，
                <br />
                你的每一次触碰。
              </>
            }
            description="从采掘建造到水流炉火，从符石魔法到市集交易，每一项体验都在同一片天地里彼此相连、真实发生。"
          />

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {experiences.map((item) => (
              <article key={item.index} className={`experience-card ${item.accent}`}>
                <div className="flex items-center justify-between gap-4">
                  <span className="card-index">{item.index}</span>
                  <StatusBadge tone={item.tone} dot>
                    {item.badge}
                  </StatusBadge>
                </div>
                <h3 className="mt-8 text-xl font-semibold tracking-[-0.02em] text-white">{item.title}</h3>
                <p className="mt-3.5 text-sm leading-7 text-fg-muted">{item.description}</p>
              </article>
            ))}
          </div>

          <aside className="mt-6 flex flex-col gap-3 rounded-2xl border border-line bg-surface-strong/70 px-6 py-5 sm:flex-row sm:items-start sm:gap-5">
            <StatusBadge tone="neutral" dot className="shrink-0">
              当前阶段说明
            </StatusBadge>
            <p className="text-sm leading-7 text-fg-muted">
              青岚正处于早期体验阶段，目前以自由探索、建造、物理与魔法实验以及玩家交易为主。常驻居民（NPC）、更丰富的自然生态、赛瓦拉魔法语言的完整施法体系，以及更多世界区域，正在持续建设中。
            </p>
          </aside>
        </PageContainer>

        <PageContainer as="section" id="constellation" className="scroll-mt-24 py-20 sm:py-28">
          <SectionHeading
            eyebrow="Sköpunarverk · 世界版图"
            title={
              <>
                三处入口，
                <br />
                走进同一座生长的世界。
              </>
            }
            description="无论你是想立刻踏入青岚亲手探索，还是想翻阅这个世界的自然法则与魔法语言，都可以从这里开始。"
          />

          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {worldMap.map((node) => (
              <article className={`project-card ${node.accent}`} key={node.title}>
                <div className="flex items-start justify-between gap-6">
                  <span className="card-index">{node.index}</span>
                  <StatusBadge tone={node.tone} dot>
                    {node.badge}
                  </StatusBadge>
                </div>
                <div className="mt-14 lg:mt-16">
                  <p className="text-xs tracking-[0.14em] text-fg-dim">{node.label}</p>
                  <h3 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-white">{node.title}</h3>
                  <p className="mt-4 min-h-24 text-sm leading-7 text-fg-muted">{node.description}</p>
                </div>
                <div className="mt-6 mb-7 flex flex-wrap gap-2">
                  {node.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <a className="card-link" href={node.href}>
                  {node.linkLabel} <span aria-hidden="true">{node.arrow}</span>
                </a>
              </article>
            ))}
          </div>
        </PageContainer>

        <DownloadSection />
      </main>

      <SiteFooter
        description="由《世界书》世界设定、赛瓦拉魔法语言与青岚在线世界共同组成的长期创作计划。"
        statusLabel="World Status"
        status="青岚在线 · 早期体验开放中"
      />
    </div>
  );
}
