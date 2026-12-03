import type { StatusTone } from "../components/ui/StatusBadge";

export type VoximScreenshot = {
  id: string;
  title: string;
  shortLabel: string;
  badge: string;
  tone: StatusTone;
  scene: string;
  captureRef: string;
  src: string;
  alt: string;
  caption: string;
  highlights: readonly string[];
};

export const voximScreenshots: readonly VoximScreenshot[] = [
  {
    id: "qinglan-dusk",
    title: "青岚驿 · 暮色庭院与 UE 5.8 Lumen 全局光照",
    shortLabel: "青岚暮色庭院",
    badge: "LUMEN & NANITE",
    tone: "gold",
    scene: "L_Qinglan · 唯一分发关卡",
    captureRef: "UE 5.8 · DX12 / SM6",
    src: "/voxim/qinglan-dusk.webp",
    alt: "Voxim 青岚驿暮色庭院实机画面，展现微格中式飞檐、暖色灯笼 Lumen 全局光照、体素花草与远景山脊",
    caption:
      "青岚驿以山间驿站与江南庭院为主题：微格飞檐、窗格、石阶与远山均由不可变体素渲染快照送入 Nanite/ISM，完整接入 UE 5.8 Lumen 实时全局光照与 VSM 阴影。",
    highlights: [
      "Canonical Voxel → Nanite/ISM → Lumen/VSM",
      "近景微格细部与 L0–L5 远景流送同源",
      "暖色灯笼实时间接光与柔和暮色漫反射",
    ],
  },
  {
    id: "qinglan-night",
    title: "青岚夜色实机 · 传送光柱、市集与 7 层身体 HUD",
    shortLabel: "青岚夜色实机",
    badge: "PLAYTEST R4",
    tone: "cyan",
    scene: "L_Qinglan · 公网真机冒烟",
    captureRef: "20261202-qinglan-r4 · Hello 54",
    src: "/voxim/qinglan-night.webp",
    alt: "Voxim 20261202-qinglan-r4 公网实机夜色画面，包含发光传送光柱、青岚市集交互提示、7 层身体 HUD 与材料热键栏",
    caption:
      "公网内测版本（Hello 54 / r4）实机画面：左侧为接入 EyeAdaptation 曝光平衡的传送光柱，左下角为同步服务端热力学状态的 7 层人体 HUD，正前方为青岚市集区域订单簿入口。",
    highlights: [
      "实时连接 ex_mmo_cluster 公网权威服务端",
      "左下角 4 环灵能与 7 层人体状态卡",
      "地块归属保护、传送光柱与青岚市集 E2–E4",
    ],
  },
  {
    id: "spell-workshop",
    title: "法术工坊 · Sevara 读法与服务端实时报价",
    shortLabel: "法术工坊 · Sevara",
    badge: "MAGIC WORKSHOP",
    tone: "violet",
    scene: "技能与法术面板 · 0x83 实时报价",
    captureRef: "目录 v6 · 16 预设 + 24 槽云端库",
    src: "/voxim/spell-workshop.webp",
    alt: "Voxim 法术工坊界面，展示原语符石库、咒语结构序列、Sevara 读法与服务端 0x83 实时能耗报价及走火预警",
    caption:
      "玩家可在工坊中用原语符石（握、附、拟态、热、辉、容、乱、速、法术装能、投掷等）自由拼装咒语结构，右侧实时呈现 Sevara 读法、0x83 服务端能耗报价与走火校验。",
    highlights: [
      "16 套目录预设 + 24 槽云端持久化法术库",
      "直接显示 Sevara 读法与 0x83 服务端实时报价",
      "序列合法性与走火预警，支持试施放与装配技能栏",
    ],
  },
  {
    id: "prefab-editor",
    title: "Prefab 编辑器 v0.5「素石 · 玉衡」",
    shortLabel: "Prefab 编辑器 v0.5",
    badge: "VOXEL CAD",
    tone: "green",
    scene: "拼装件编辑空间（按 P 进入）",
    captureRef: "v0.5 素石 · 玉衡 UI",
    src: "/voxim/prefab-editor-v05.webp",
    alt: "Voxim Prefab 编辑器 v0.5 界面，呈现整块/小块/薄面/细线粒度栏、左侧 17 项工具条、底部材料快切与右侧图层大纲",
    caption:
      "内置体素拼装件创作工具：支持整块、小块、薄面、细线四档粒度切换、实心/空心开关、工作层步进器、17 项线性图标工具条与右侧图层/材料用量大纲，发布后可在世界付费放置。",
    highlights: [
      "四档体素粒度：整块 / 小块 / 薄面 / 细线",
      "左侧 17 项不吞快捷键工具条 + 底部材料快切",
      "右侧图层大纲、选区批量刷材与一键命名发布",
    ],
  },
  {
    id: "ruyuan-garden",
    title: "如园 · 古典园林光影与嵌套微格建筑",
    shortLabel: "如园园林光影",
    badge: "ARCHITECTURE",
    tone: "gold",
    scene: "Ruyuan · 园林建造与摄影场景",
    captureRef: "微格门廊 · VSM 硬朗日光",
    src: "/voxim/ruyuan-garden.webp",
    alt: "Voxim 如园古典园林建筑实机渲染图，展现微格石基木廊在斜射阳光下的层次光影与通透内庭",
    caption:
      "展现嵌套构件、门廊、石基与花窗的微格建筑表达能力：外露表面线框精确保留门洞、凹口与构件间隙，支持按父级与子级树状检查与替换真实材料。",
    highlights: [
      "微格建筑构件与真实材质反射层次",
      "穿透门廊的实时光影与远山层次",
      "支持嵌套父子构件选择与外露面线框预览",
    ],
  },
  {
    id: "seasons-foliage",
    title: "四季体素林木 · 5³/6³ 叶簇密度与风力摆动",
    shortLabel: "四季体素林木",
    badge: "SEASONS & WIND",
    tone: "green",
    scene: "TreeGallery · 四季树木与风力校验",
    captureRef: "5³/6³ 叶密度 · 无中心剪影",
    src: "/voxim/seasons-foliage.webp",
    alt: "Voxim 四季体素树木展示图，对比春夏秋冬四排橡树、白桦与地面花草在日光阴影下的叶色与落叶变化",
    caption:
      "元数据驱动的多档叶密度与无中心蓬松体素树冠：支持春夏秋冬四季叶色、落叶稀疏化、风力吹拂摆动及 8 种地表花草联动，在远景中保持完整树冠轮廓。",
    highlights: [
      "春 / 夏 / 秋 / 冬四季叶色与落叶密度变化",
      "5³/6³ 叶簇层次与 PreserveArea 远景保形",
      "同步配合布料风力与环境音室内外衰减",
    ],
  },
] as const;

export const voximSubpages = [
  {
    index: "01",
    badge: "RENDERING & AUDIO",
    tone: "cyan" as StatusTone,
    title: "渲染与 4D 视听架构",
    summary:
      "从 Canonical Voxel 到不可变渲染快照、Nanite/ISM 与 Lumen/VSM 的解耦链路，以及四季植被、AnimeWater v5 与 62 项 24-bit 4D 正交爆炸混音系统。",
    href: "/voxim/rendering",
    cta: "阅读渲染与视听架构",
  },
  {
    index: "02",
    badge: "QINGLAN & SYSTEMS",
    tone: "gold" as StatusTone,
    title: "青岚玩法、工坊与建造",
    summary:
      "聚焦唯一分发关卡青岚驿（r4 / Hello 54）：Prefab 编辑器 v0.5、Sevara 读法法术工坊、24 槽云端法术库、热电石炉膛与青岚市集。",
    href: "/voxim/gameplay",
    cta: "探索青岚玩法与工具",
  },
  {
    index: "03",
    badge: "IN-ENGINE CAPTURES",
    tone: "green" as StatusTone,
    title: "实机图集与青岚纪实",
    summary:
      "全屏检视 6 组来自 UE 5.8 实机与公网内测（20261202-qinglan-r4）的画面，覆盖暮色/夜色青岚、如园、法术工坊、Prefab 编辑器与四季林木。",
    href: "/voxim/gallery",
    cta: "浏览全部实机截图",
  },
] as const;

export const renderingPipeline = [
  {
    step: "01",
    name: "Canonical Voxel World",
    summary: "体素是世界真值，完全不依赖任何 UE 渲染对象；连续状态（温度/损伤/灵能/燃烧）与离散拓扑状态严格解耦。",
  },
  {
    step: "02",
    name: "Renderer-Neutral Surface",
    summary: "仅当拓扑真正变更（如 Stone → Air）时才异步重建表面表示；平时绝大多数区块保持零开销 Clean 状态。",
  },
  {
    step: "03",
    name: "Immutable Render Snapshot",
    summary: "后台构建不可变版本化快照，作为 hidden candidate 就绪后执行原子可见性切换，杜绝半成品闪烁与撕裂。",
  },
  {
    step: "04",
    name: "Nanite / ISM → Lumen / VSM",
    summary: "抛弃绕开光照管线的 DynamicMesh 路径，让体素地形与微格建筑完整进入 Nanite、Lumen 实时全局光与 VSM 阴影。",
  },
] as const;

export const audioAndAtmosphere = [
  {
    tag: "VOXIM AUDIO · 4D MIX",
    title: "62 项 48 kHz 24-bit 干声与正交爆炸音频",
    points: [
      "6 条子 Submix 汇入 SM_VoximMaster（EQ → GlueComp → Limiter），配备 1.75 s 户外空气早反与 3.65 s 峡谷爆炸长尾混响。",
      "原生 MetaSound Preset 组合 `fire.blast.implosion` 与 `VacuumGate` 前总线门控，以零图复制实现“铺垫 → 回吸 → 真空 → 爆发”。",
      "环境音随体素室内外封闭度实时衰减，逐符文施法按进度递增音阶，彻底去卡通化。",
    ],
  },
  {
    tag: "FOLIAGE, WATER & WIND",
    title: "四季林木、实时水波与布料风场",
    points: [
      "5³/6³ 元数据叶密度与无中心树冠轮廓，配合春夏秋冬四季叶色、落叶稀疏化与 8 种地表花草。",
      "AnimeWater v5 实时风浪波纹、斜坡流水/瀑布与 16 槽角色涉水动态涟漪。",
      "接入 `UVoximClothWindComponent` 实时布料风力与 UE 5.8 `EyeAdaptation` 昼夜逆曝光平衡，让法术光球与拟态护盾昼夜清晰不过曝。",
    ],
  },
] as const;

export const gameplayHighlights = [
  {
    badge: "MAGIC WORKSHOP",
    tone: "violet" as StatusTone,
    title: "法术工坊、Sevara 读法与 16 套目录预设",
    detail:
      "按 T 打开「技能与法术」统一面板，提供 24 槽云端持久化法术库与 1–9 格战斗技能栏；工坊支持原语符石自由组合并实时显示 Sevara 读法与服务端 0x83 能耗报价。目录 v6 已内置拟态护盾、形影桥、破盾石弹、黏滞减速场、爆裂与天火柱等 16 套预设。",
  },
  {
    badge: "PREFAB UI V0.5",
    tone: "green" as StatusTone,
    title: "Prefab 编辑器「素石 · 玉衡」",
    detail:
      "按 P 进入独立拼装件编辑空间：支持整块/小块/薄面/细线四档粒度、实心/空心切换、工作层步进、17 项线性图标工具条与选区批量刷材；命名发布后可在世界中消耗真实服务端材料余额付费放置。",
  },
  {
    badge: "PHYSICS & SURVIVAL",
    tone: "gold" as StatusTone,
    title: "多物理工艺、地块保护与 7 层身体反馈",
    detail:
      "支持沙子高温熔炼玻璃、温敏陶瓷热控开关与实体燃料炉膛+热电石温差发电；按 B 两点认领保护地块；左下角 4 环身体卡同步呈现服务端 7 层人体热力学、寒战代谢与灵能储备。",
  },
  {
    badge: "ECONOMY & DISTRIBUTION",
    tone: "cyan" as StatusTone,
    title: "青岚市集与 Ed25519 增量更新启动器",
    detail:
      "已接入面对面交易（E2）、青岚区域订单簿市集（E3）与声望/防谍契约（E4）；公网分发采用 HTTPS Ed25519 签名块级增量更新（如 r3 → r4 仅下载 37.64 MiB、4.92 s 完成 87 文件逐字节核验）。",
  },
] as const;
