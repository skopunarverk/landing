import { DownloadSection } from "./components/site/DownloadSection";
import { SiteFooter } from "./components/site/SiteFooter";
import { SiteHeader } from "./components/site/SiteHeader";
import { ActionLink } from "./components/ui/ActionLink";
import { Eyebrow } from "./components/ui/Eyebrow";
import { MetricStrip } from "./components/ui/MetricStrip";
import { PageContainer } from "./components/ui/PageContainer";
import { PrincipleList } from "./components/ui/PrincipleList";
import { SectionHeading } from "./components/ui/SectionHeading";
import { StatusBadge } from "./components/ui/StatusBadge";
import { siteConfig } from "./lib/site";

const projects = [
  {
    id: "project-worldbook",
    index: "01",
    title: "TheWorldBook",
    label: "世界设定",
    roleBrief: "写下天文、地理、魔法、文明与历史的长期真相",
    description:
      "记录天文、地理、魔法、文明与历史。初版六章与四卷 PDF 已公开出版，并持续收口底层魔法与物理边界。",
    color: "gold",
    signal: "Lore / Canon",
    tags: ["四卷目录", "在线章节", "PDF 下载"],
    href: siteConfig.links.worldBook,
    cta: "进入 TheWorldBook 主页",
  },
  {
    id: "project-sevara",
    index: "02",
    title: "Sevara",
    label: "魔法语言",
    roleBrief: "提供可吟诵、可编译为 Canonical Magic IR 的受控魔法语言",
    description:
      "Core + World Pack 架构的可吟诵魔法语言。R1–R5 语言基础与 R7 Canonical Magic IR v1 已完成参考闭环。",
    color: "violet",
    signal: "Surface / IR v1",
    tags: ["公开规范", "伴读文档", "sevara-ir-v1"],
    href: siteConfig.links.sevara,
    cta: "进入 Sevara 主页",
  },
  {
    id: "project-sekai",
    index: "03",
    title: "Sekai",
    label: "球面世界与气候生成器",
    roleBrief: "用物理守恒算出真实大洋环流、季节气候、水文与矿藏",
    description:
      "用 Rust 与 wgpu 求解大洋暖寒流、12 个月季节能量平衡、行星风带、地形雨与水文；v0.2.0 已公开体验，社会层 WIP。",
    color: "green",
    signal: "v0.2.0 · Physical Climate",
    tags: ["物理气候", "实机图集", "社会层 WIP"],
    href: siteConfig.links.sekai,
    cta: "进入 Sekai 主页",
  },
  {
    id: "project-voxim",
    index: "04",
    title: "Voxim",
    label: "UE 5.8 体素客户端",
    roleBrief: "以 Nanite/Lumen 实时呈现体素世界、青岚驿、法术工坊与 4D 音频",
    description:
      "Unreal Engine 5.8 原生体素 MMO 客户端：版本化不可变渲染快照接入 Nanite/Lumen/VSM，含青岚内测 r4、Prefab 编辑器 v0.5 与 Sevara 法术工坊。",
    color: "pink",
    signal: "UE 5.8 · 青岚 Hello 54",
    tags: ["Nanite / Lumen", "法术工坊", "Prefab v0.5"],
    href: siteConfig.links.voxim,
    cta: "进入 Voxim 主页",
  },
  {
    id: "project-runtime",
    index: "05",
    title: "ex_mmo_cluster",
    label: "权威世界运行时",
    roleBrief: "在服务端维护体素、热网、魔法、7 层人体与自治住民的唯一真值",
    description:
      "BEAM + Rust NIF + QUIC 全服务端权威体素引擎：单写者体素、多物理热网、IR 魔法、7 层人体与人机同权自治 NPC。",
    color: "cyan",
    signal: "Server Authoritative",
    tags: ["8 OTP 应用", "能量守恒", "自治住民"],
    href: siteConfig.links.runtime,
    cta: "进入 ex_mmo_cluster 主页",
  },
] as const;

const principles = [
  ["统一真相", "设定、自然生成、语言、客户端与服务端运行时通过明确契约相连，不依赖隐式猜测。"],
  ["物理与涌现优先", "气候来自守恒求解，世界行为与视听表现来自显式法则与交互，而不是一次性脚本表演。"],
  ["独立成长，诚实边界", "五个项目各自拥有独立站点、鲜明视觉特色与透明的成熟度边界，在同一方向上逐步会合。"],
] as const;

const navItems = [
  { label: "五个项目", href: "#projects" },
  { label: "下载青岚", href: "#download" },
  { label: "协作链路", href: "#system" },
  { label: "设计原则", href: "#principles" },
] as const;

const projectCardClasses = {
  gold: "project-card project-gold",
  violet: "project-card project-violet",
  green: "project-card project-green",
  pink: "project-card project-pink",
  cyan: "project-card project-cyan",
} as const;

const inlineLinkClasses = {
  gold: "font-semibold text-accent-gold underline decoration-accent-gold/45 underline-offset-4 transition-colors hover:text-white hover:decoration-accent-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan",
  violet: "font-semibold text-accent-violet underline decoration-accent-violet/50 underline-offset-4 transition-colors hover:text-white hover:decoration-accent-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan",
  green: "font-semibold text-positive underline decoration-positive/45 underline-offset-4 transition-colors hover:text-white hover:decoration-positive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan",
  pink: "font-semibold text-accent-magenta underline decoration-accent-magenta/45 underline-offset-4 transition-colors hover:text-white hover:decoration-accent-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan",
  cyan: "font-semibold text-accent-cyan underline decoration-accent-cyan/45 underline-offset-4 transition-colors hover:text-white hover:decoration-accent-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan",
} as const;

export default function Home() {
  return (
    <div data-visual="classic" className="relative min-h-screen overflow-hidden bg-canvas text-fg selection:bg-accent-violet/30 selection:text-white">
      <div className="star-field pointer-events-none fixed inset-0" aria-hidden="true" />
      <div className="nebula nebula-violet pointer-events-none fixed" aria-hidden="true" />
      <div className="nebula nebula-cyan pointer-events-none fixed" aria-hidden="true" />

      <SiteHeader visual="classic" brandHref="#top" mainHref="#top" navItems={navItems} />

      <main id="top" className="relative z-10">
        <PageContainer as="section" width="wide" className="grid min-h-[calc(100vh-8rem)] items-center gap-14 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
          <div className="relative z-20 max-w-3xl">
            <Eyebrow dot className="mb-6">Sköpunarverk Initiative · Project Constellation</Eyebrow>
            <h1 className="font-display text-[clamp(3.1rem,6vw,6.4rem)] font-medium leading-[0.95] tracking-[-0.052em] text-white">
              让世界被书写，
              <span className="title-gradient">也被运行。</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-fg-muted sm:text-[1.04rem] sm:leading-9">
              Sköpunarverk 由五个独立站点的核心项目共同组成：
              <a href={siteConfig.links.worldBook} className={inlineLinkClasses.gold}>TheWorldBook</a> 写下世界的天文、地理、魔法与文明规则；
              <a href={siteConfig.links.sekai} className={inlineLinkClasses.green}>Sekai</a> 在球面以物理守恒算出真实大洋环流、季节气候、流域与成矿带；
              <a href={siteConfig.links.sevara} className={inlineLinkClasses.violet}>Sevara</a> 把自然吟唱收束为可确定性编译的受控魔法语言；
              <a href={siteConfig.links.voxim} className={inlineLinkClasses.pink}>Voxim</a> 以 UE 5.8 Nanite/Lumen 实时呈现体素世界、法术工坊与 4D 视听体验；
              <a href={siteConfig.links.runtime} className={inlineLinkClasses.cyan}>ex_mmo_cluster</a> 则作为全服务端权威引擎，维护体素、热网、魔法、人体与自治住民的唯一真值。
            </p>

            <div className="mt-7 grid gap-2.5 sm:grid-cols-2" aria-label="五个项目主页直达与职责总览">
              {projects.map((project, index) => (
                <a
                  key={project.id}
                  href={project.href}
                  className={`group flex items-start justify-between gap-3 rounded-xl border border-line bg-white/[0.025] px-4 py-3 text-left transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-accent-cyan/45 hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan ${
                    index === projects.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[0.58rem] text-fg-dim">{project.index}</span>
                      <strong className="text-sm font-semibold text-white">{project.title}</strong>
                      <span className="font-mono text-[0.56rem] text-fg-dim">· {project.label}</span>
                    </div>
                    <p className="mt-1 text-xs leading-5 text-fg-muted">{project.roleBrief}</p>
                  </div>
                  <span aria-hidden="true" className="mt-0.5 shrink-0 font-mono text-xs text-fg-dim transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent-cyan">
                    →
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <ActionLink variant="primary" shape="rounded" href="#download" endIcon="↓" iconMotion="down">
                下载青岚启动器
              </ActionLink>
              <ActionLink variant="secondary" shape="rounded" href="#projects" endIcon="↓" iconMotion="down">
                查看五项目详情
              </ActionLink>
              <ActionLink variant="quiet" shape="rounded" href={siteConfig.links.sekai} endIcon="→" iconMotion="none">
                浏览 Sekai 物理气候
              </ActionLink>
            </div>

            <MetricStrip
              className="mt-10 max-w-xl border-b border-line pb-5"
              metrics={[
                { value: "05", label: "独立项目站点" },
                { value: "01", label: "统一世界" },
                { value: "∞", label: "演化可能" },
              ]}
            />
          </div>

          <div className="relative mx-auto flex aspect-square w-full max-w-[680px] items-center justify-center lg:translate-x-2" aria-label="Sköpunarverk 五项目轨道关系图">
            <div className="axis axis-x" aria-hidden="true" />
            <div className="axis axis-y" aria-hidden="true" />
            <span className="coordinate coordinate-top">N 00° / SKÖPUNARVERK</span>
            <span className="coordinate coordinate-side">E 120° / HEMIFUTURE</span>

            <div className="orbit orbit-outer" aria-hidden="true" />
            <div className="orbit orbit-middle" aria-hidden="true" />
            <div className="orbit orbit-inner" aria-hidden="true" />

            <div className="brand-core">
              <span className="core-halo" aria-hidden="true" />
              <span className="font-mono text-[0.58rem] tracking-[0.25em] text-star-400">ORIGIN</span>
              <strong className="mt-1 text-[0.7rem] tracking-[0.12em] text-white">SKÖPUNARVERK</strong>
            </div>

            <a className="orbit-node node-book" href={siteConfig.links.worldBook} aria-label="进入 TheWorldBook 主页">
              <span className="node-pulse node-pulse-gold" aria-hidden="true" />
              <span><small>01 · CANON</small>TheWorldBook</span>
            </a>
            <a className="orbit-node node-sevara" href={siteConfig.links.sevara} aria-label="进入 Sevara 主页">
              <span className="node-pulse node-pulse-violet" aria-hidden="true" />
              <span><small>02 · LANGUAGE</small>Sevara</span>
            </a>
            <a className="orbit-node node-sekai" href={siteConfig.links.sekai} aria-label="进入 Sekai 主页">
              <span className="node-pulse node-pulse-mint" aria-hidden="true" />
              <span><small>03 · WORLDGEN</small>Sekai</span>
            </a>
            <a className="orbit-node node-voxim" href={siteConfig.links.voxim} aria-label="进入 Voxim 主页">
              <span className="node-pulse node-pulse-magenta" aria-hidden="true" />
              <span><small>04 · CLIENT</small>Voxim</span>
            </a>
            <a className="orbit-node node-runtime" href={siteConfig.links.runtime} aria-label="进入 ex_mmo_cluster 主页">
              <span className="node-pulse node-pulse-cyan" aria-hidden="true" />
              <span><small>05 · RUNTIME</small>ex_mmo_cluster</span>
            </a>

            <div className="orbit-legend" aria-hidden="true">
              <span>LINK STATUS</span><strong>STABLE</strong><i />
            </div>
          </div>
        </PageContainer>

        <PageContainer as="section" id="projects" className="scroll-mt-24 py-24 sm:py-32">
          <SectionHeading
            eyebrow="Project Constellation / 05 Nodes"
            title="五个独立站点，构成一个世界。"
            description="每个项目都拥有独立主页、内部多页结构与贴合自身领域的设计语言，通过顶部全局导航随时互达。"
          />

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {projects.map((project, index) => (
              <article
                className={`${projectCardClasses[project.color]} ${index < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}
                id={project.id}
                key={project.title}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="project-index">{project.index}</span>
                  <StatusBadge tone={project.color} dot>{project.signal}</StatusBadge>
                </div>
                <div className="mt-16 xl:mt-20">
                  <p className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-star-500">{project.label}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white">{project.title}</h3>
                  <p className="mt-4 min-h-24 text-sm leading-7 text-star-300">{project.description}</p>
                </div>
                <div className="mt-7 flex flex-wrap gap-2">
                  {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                </div>
                <a className="card-link focus-ring" href={project.href}>
                  {project.cta} <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </PageContainer>

        <DownloadSection />

        <PageContainer as="section" id="system" className="scroll-mt-24 py-24 sm:py-32">
          <div className="system-panel">
            <div className="max-w-2xl">
              <Eyebrow>One World / Five Responsibilities</Eyebrow>
              <h2 className="mt-6 font-display text-4xl leading-tight tracking-[-0.04em] text-white sm:text-6xl">从想象到真实，沿同一条轨道运行。</h2>
              <p className="mt-6 text-base leading-8 text-star-300">
                <a href={siteConfig.links.worldBook} className={inlineLinkClasses.gold}>TheWorldBook</a> 定义边界，
                <a href={siteConfig.links.sekai} className={inlineLinkClasses.green}>Sekai</a> 算出自然与气候底座，
                <a href={siteConfig.links.sevara} className={inlineLinkClasses.violet}>Sevara</a> 提供魔法表达，
                <a href={siteConfig.links.runtime} className={inlineLinkClasses.cyan}>ex_mmo_cluster</a> 维护权威世界状态，
                <a href={siteConfig.links.voxim} className={inlineLinkClasses.pink}>Voxim</a> 则把一切以实时光影与 4D 音频呈现在玩家眼前。
              </p>
            </div>

            <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-5">
              <li className="flow-step">
                <span className="flow-index">01</span><strong>书写世界</strong><p>建立世界观、规律与文明的长期真相。</p><small><a href={siteConfig.links.worldBook} className="hover:text-white">TheWorldBook →</a></small>
              </li>
              <li className="flow-step">
                <span className="flow-index">02</span><strong>生成自然</strong><p>在球面求解洋流、季节气候、流域水文与潜在植被。</p><small><a href={siteConfig.links.sekai} className="hover:text-white">Sekai →</a></small>
              </li>
              <li className="flow-step">
                <span className="flow-index">03</span><strong>表达意图</strong><p>让魔法能够被自然吟唱，也能被确定性编译为 IR。</p><small><a href={siteConfig.links.sevara} className="hover:text-white">Sevara →</a></small>
              </li>
              <li className="flow-step">
                <span className="flow-index">04</span><strong>权威运行</strong><p>由服务端裁决体素、热量、魔法与自治住民状态。</p><small><a href={siteConfig.links.runtime} className="hover:text-white">ex_mmo_cluster →</a></small>
              </li>
              <li className="flow-step">
                <span className="flow-index">05</span><strong>沉浸呈现</strong><p>以 UE 5.8 Nanite/Lumen 与 4D 音频呈现真实世界。</p><small><a href={siteConfig.links.voxim} className="hover:text-white">Voxim →</a></small>
              </li>
            </ol>
          </div>
        </PageContainer>

        <PageContainer as="section" id="principles" className="scroll-mt-24 py-24 sm:py-32">
          <SectionHeading
            eyebrow="Design Principles"
            title="让复杂世界保持清晰。"
            description="不是把五个仓库揉成一个模板，而是让各自保有鲜明特色的同时，在同一套原则下协作。"
          />
          <div className="mt-12"><PrincipleList principles={principles} /></div>
        </PageContainer>
      </main>

      <SiteFooter
        visual="classic"
        description="一个由世界设定、球面气候生成、魔法语言、UE 5.8 客户端与权威服务端共同组成的长期项目群。"
        statusLabel="Constellation status"
        status="Five independent sites · One shared world"
      />
    </div>
  );
}
