import type { StatusTone } from "../components/ui/StatusBadge";

export type VoximCaptureCategory = "world" | "magic" | "craft";

export type VoximScreenshot = {
  id: string;
  category: VoximCaptureCategory;
  title: string;
  shortLabel: string;
  badge: string;
  tone: StatusTone;
  scene: string;
  captureRef: string;
  src: string;
  width: number;
  height: number;
  fit?: "cover" | "contain";
  alt: string;
  caption: string;
  highlights: readonly string[];
};

export const voximScreenshots: readonly VoximScreenshot[] = [
  {
    id: "qinglan-dusk",
    category: "world",
    title: "青岚驿 · 暮色庭院与 UE 5.8 Lumen 全局光照",
    shortLabel: "青岚暮色庭院",
    badge: "LUMEN & NANITE",
    tone: "gold",
    scene: "L_Qinglan · 唯一分发关卡",
    captureRef: "UE 5.8 · DX12 / SM6",
    src: "/voxim/qinglan-dusk.webp",
    width: 1536,
    height: 864,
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
    id: "qinglan-combat-day",
    category: "world",
    title: "青岚白昼实机 · 法杖战斗姿态与 1–9 战斗技能栏",
    shortLabel: "青岚白昼战斗态",
    badge: "DAYTIME HUD",
    tone: "cyan",
    scene: "L_Qinglan · 日间实景与战斗姿态",
    captureRef: "Hello 54 · EyeAdaptation 曝光平衡",
    src: "/voxim/qinglan-combat-day.webp",
    width: 1536,
    height: 864,
    alt: "Voxim 青岚驿白昼战斗姿态实机画面，角色手持微光法杖，下方展开点火、灭火、取能、灯、火球、爆裂 1–9 战斗技能栏",
    caption:
      "正午强光下的青岚前庭：法杖顶端微光与传送光柱接入 UE 5.8 EyeAdaptation 逆曝光补偿，下方 1–9 战斗技能栏同步云端配置（点火、灭火、降温、升温、取能、灯、火球、爆裂）。",
    highlights: [
      "昼夜自适应曝光平衡，正午与星夜皆不过曝",
      "9 格云端战斗栏实时同步服务端持久化状态",
      "左下角 7 层身体卡与右上角地块保护实时反馈",
    ],
  },
  {
    id: "qinglan-night",
    category: "world",
    title: "青岚夜色实机 · 传送光柱、青岚市集与 7 层身体 HUD",
    shortLabel: "青岚夜色实机",
    badge: "PLAYTEST R4",
    tone: "cyan",
    scene: "L_Qinglan · 公网真机冒烟",
    captureRef: "20261202-qinglan-r4 · Hello 54",
    src: "/voxim/qinglan-night.webp",
    width: 1536,
    height: 864,
    alt: "Voxim 20261202-qinglan-r4 公网实机夜色画面，包含发光传送光柱、青岚市集交互提示、7 层身体 HUD 与材料热键栏",
    caption:
      "公网内测版本（Hello 54 / r4）实机画面：左侧为一次性爆发播完的传送光柱，左下角为同步服务端热力学状态的 7 层人体 HUD，正前方为青岚市集区域订单簿入口。",
    highlights: [
      "实时连接 ex_mmo_cluster 公网权威服务端",
      "左下角 4 环灵能与 7 层人体状态卡",
      "地块归属保护、传送光柱与青岚市集 E2–E4",
    ],
  },
  {
    id: "fireblast-hot-vs-cold",
    category: "magic",
    title: "全体素 Niagara 爆裂 · 热爆（2600K）vs 正交冷爆（0K）",
    shortLabel: "热爆 vs 冷爆时间线",
    badge: "ORTHOGONAL VFX",
    tone: "gold",
    scene: "NS_FireBlast · t = 0.05s → 2.60s 六帧对照",
    captureRef: "温度与冲击波正交解耦验证",
    src: "/voxim/fireblast-hot-vs-cold.webp",
    width: 1920,
    height: 441,
    fit: "contain",
    alt: "Voxim 正式 NS_FireBlast 全体素爆炸时间线对比图，上排为 2600K 热爆火球与体素冲击波，下排为 0K 正交冷爆气浪与冷烟尘",
    caption:
      "上排 2600K 热爆与下排 0K 冷爆共用同一冲击波力学轴、独立调节热辐射色温轴——体素冲击波穹顶、白热火球冷却为余烬与冷气浪烟尘全部以纯体素粒子实时驱动。",
    highlights: [
      "力学冲击波与热辐射温度严格正交解耦",
      "t = 0.05s → 2.60s 完整体素冲击波与冷却演化",
      "配套 fire.blast.implosion + VacuumGate 4D 音频",
    ],
  },
  {
    id: "magic-aspects-12",
    category: "magic",
    title: "12 组全体素魔法视觉态矩阵（Niagara + 材质）",
    shortLabel: "12 态体素魔法矩阵",
    badge: "12 MAGIC ASPECTS",
    tone: "violet",
    scene: "MagicAspects · 全目录体素粒子与着色器",
    captureRef: "聚能 / 过载 / 乱场 / 拟态 / 咒纹",
    src: "/voxim/magic-aspects-12.webp",
    width: 1920,
    height: 897,
    fit: "contain",
    alt: "Voxim 12 组全体素魔法特效矩阵图，展示聚能螺旋、过载预警、衰竭余烬、崩解碎片、抗魔乱场、加减速、拟态体素体与咒纹连段",
    caption:
      "每个魔法原语与结构生命周期都拥有可辨识的体素视觉语言：聚能螺旋、结构过载/衰竭/崩解/有序释放、抗魔乱场、加减速场、修复晶格、冰霜与辉光、拟态体素体及咒纹连段。",
    highlights: [
      "12 套纯体素 Niagara 与表面材质覆盖全生命周期",
      "与服务端结构状态（过载/衰竭/崩解）一一对应",
      "统一遵守体素世界视觉纪律，零违和传统软烟贴片",
    ],
  },
  {
    id: "spell-workshop",
    category: "magic",
    title: "法术工坊 · Sevara 原语符石与 0x83 服务端实时报价",
    shortLabel: "法术工坊 · Sevara",
    badge: "MAGIC WORKSHOP",
    tone: "violet",
    scene: "技能与法术面板 · 自由组合工坊",
    captureRef: "Sevara 读法 + 0x83 实时能耗报价",
    src: "/voxim/spell-workshop.webp",
    width: 1536,
    height: 864,
    alt: "Voxim 法术工坊界面，展示原语符石库、咒语结构序列、Sevara 读法与服务端 0x83 实时能耗报价及走火预警",
    caption:
      "玩家可用原语符石（握、附、拟态、热、辉、容、乱、速、法术装能、投掷、读数与响应）拼装自定义咒语，右侧实时显示 Sevara 读法、0x83 服务端能耗报价与走火预警。",
    highlights: [
      "原语符石自由拼装，实时输出 Sevara 读法",
      "0x83 协议直连服务端报价总能耗、前摇与控力负荷",
      "内置序列合法性与走火校验，支持试施放与保存",
    ],
  },
  {
    id: "spell-library-16",
    category: "magic",
    title: "24 槽云端法术库与 16 套目录 v6 预设",
    shortLabel: "16 预设云端法术库",
    badge: "CATALOG V6",
    tone: "violet",
    scene: "T 技能与法术面板 · 云端持久化",
    captureRef: "Hello 54 · 含拟态护盾 / 形影桥",
    src: "/voxim/spell-library-16.webp",
    width: 1536,
    height: 864,
    alt: "Voxim 技能与法术界面，展示 16 套目录预设（含拟态护盾、破盾石弹、黏滞减速场、形影桥、爆裂、天火柱）与底部 1–9 战斗技能栏",
    caption:
      "统一管理 24 槽云端法术库、16 套目录预设与 1–9 战斗技能栏，支持拖拽装配与右键清空；Hello 54 新增拟态护盾、形影桥、破盾石弹与黏滞减速场四项动量力场预设。",
    highlights: [
      "24 槽云端落盘法术库 + 9 格云端战斗技能栏",
      "16 套目录预设覆盖照明、热能、爆裂与动量力场",
      "支持按读法或名称检索并一键进入工坊二次编排",
    ],
  },
  {
    id: "prefab-editor",
    category: "craft",
    title: "Prefab 编辑器 v0.5「素石 · 玉衡」",
    shortLabel: "Prefab 编辑器 v0.5",
    badge: "VOXEL CAD",
    tone: "green",
    scene: "拼装件编辑空间（按 P 进入）",
    captureRef: "v0.5 素石 · 玉衡 UI",
    src: "/voxim/prefab-editor-v05.webp",
    width: 1536,
    height: 864,
    alt: "Voxim Prefab 编辑器 v0.5 界面，呈现整块/小块/薄面/细线粒度栏、左侧 17 项工具条、底部材料快切与右侧图层大纲",
    caption:
      "内置体素拼装件创作工具：支持整块、小块、薄面、细线四档粒度切换、实心/空心开关、工作层步进器、17 项不吞快捷键工具条与右侧图层/材料用量大纲，发布后可在世界付费放置。",
    highlights: [
      "四档体素粒度：整块 / 小块 / 薄面 / 细线",
      "左侧 17 项分组线性图标条 + 底部 8 格快切抽屉",
      "右侧图层大纲、选区批量刷材与一键命名发布",
    ],
  },
  {
    id: "ruyuan-garden",
    category: "world",
    title: "如园 · 古典园林光影与嵌套微格建筑",
    shortLabel: "如园园林光影",
    badge: "ARCHITECTURE",
    tone: "gold",
    scene: "Ruyuan · 园林建造与摄影场景",
    captureRef: "微格门廊 · VSM 硬朗日光",
    src: "/voxim/ruyuan-garden.webp",
    width: 1536,
    height: 864,
    alt: "Voxim 如园古典园林建筑实机渲染图，展现微格石基木廊在斜射阳光下的层次光影与通透内庭",
    caption:
      "展现嵌套构件、门廊、石基与花窗的微格建筑表达能力：外露表面线框精确保留门洞、凹口与构件间隙，支持按父级与子级树状检查并按真实费用替换材料。",
    highlights: [
      "微格建筑构件与真实材质反射层次",
      "穿透门廊的实时光影与远山层次",
      "支持嵌套父子构件选择与外露面线框预览",
    ],
  },
  {
    id: "seasons-foliage",
    category: "craft",
    title: "四季体素林木 · 5³/6³ 叶簇密度与风力摆动",
    shortLabel: "四季体素林木",
    badge: "SEASONS & WIND",
    tone: "green",
    scene: "TreeGallery · 四季树木与风力校验",
    captureRef: "5³/6³ 叶密度 · 无中心剪影",
    src: "/voxim/seasons-foliage.webp",
    width: 1536,
    height: 864,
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
      "Canonical Voxel → 不可变渲染快照 → Nanite/ISM → Lumen/VSM 解耦管线，离散拓扑与连续物质状态分离、四季植被、AnimeWater v5 与 62 项 24-bit 4D 爆炸混音。",
    href: "/voxim/rendering",
    cta: "阅读渲染与视听架构",
  },
  {
    index: "02",
    badge: "MAGIC & MOMENTUM",
    tone: "violet" as StatusTone,
    title: "魔法、动量与全体素 VFX",
    summary:
      "Sevara 原语符石工坊与 0x83 实时报价、24 槽云端法术库、16 套预设（拟态护盾/形影桥）、Hello 54 动量冲量站稳体系，以及热爆/冷爆正交与 12 态体素特效。",
    href: "/voxim/magic",
    cta: "探索魔法与动量物理",
  },
  {
    index: "03",
    badge: "QINGLAN & CRAFT",
    tone: "gold" as StatusTone,
    title: "青岚驿、建造与分发",
    summary:
      "唯一分发关卡青岚驿四大分区、Prefab 编辑器 v0.5「素石 · 玉衡」、玻璃/温敏陶瓷/热电石炉膛工艺、地块保护、经济 E2–E4 与 Ed25519 块级增量启动器。",
    href: "/voxim/gameplay",
    cta: "探索青岚与建造工具",
  },
  {
    index: "04",
    badge: "10 REAL CAPTURES",
    tone: "green" as StatusTone,
    title: "实机图集与青岚纪实",
    summary:
      "分类筛选并全屏检视 10 组来自 UE 5.8 实机与公网内测（20261202-qinglan-r4）的画面，覆盖青岚昼夜、如园、热冷爆对照、12 态特效、法术工坊与四季林木。",
    href: "/voxim/gallery",
    cta: "浏览全部 10 组图集",
  },
] as const;

export const renderingPipeline = [
  {
    step: "01",
    name: "Canonical Voxel World",
    summary: "体素是世界真值，完全不依赖任何 UE 渲染对象；连续物质状态（温度/损伤/灵能/燃烧）与离散拓扑状态严格解耦。",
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
    summary: "告别绕开光照管线的 DynamicMesh 路径，让体素地形与微格建筑完整进入 Nanite、Lumen 实时全局光与 VSM 阴影。",
  },
] as const;

export const stateSeparationRows = [
  ["离散拓扑状态", "Stone → Air 采掘、微格建造、构件替换", "触发异步表面重建 → 新快照 atomic swap"],
  ["连续物质状态", "Health / Temperature / Density / Mana / Wetness / Burning", "不重建网格，直接经材质参数与体素 VFX 呈现"],
  ["远景流送 L0–L5", "±8192 m 地图尺度、近景微格与远山曲率", "Near/Far 同源版本化 Patch，跨 Scene 无缝过渡"],
  ["昼夜曝光补偿", "UE 5.8 MaterialExpressionEyeAdaptation 逆补偿", "法杖微光、护盾与光球在正午强光与星夜皆清晰不过曝"],
] as const;

export const audioAndAtmosphere = [
  {
    tag: "VOXIM AUDIO · 4D MIX",
    title: "62 项 48 kHz 24-bit 干声与正交爆炸音频",
    points: [
      "6 条子 Submix 汇入 SM_VoximMaster（SME_MasterEQ → SME_MasterGlueComp → SME_MasterLimiter），零削波且经离线 DSP 自动审计。",
      "独立配置户外空气早反 SM_OutdoorReverb（1.75 s）与爆炸总轨 SM_Blast + 峡谷长尾 SM_BlastReverb（3.65 s），环境音随体素室内外封闭度实时衰减。",
      "原生 MetaSound Preset 组合 `fire.blast.implosion` 与 `UVoxelAudioComponent` 的 `VacuumGate` 前总线门控，以零图复制实现“铺垫 → 回吸 → 真空 → 爆发”。",
      "逐符文施法按 Progress 递增音阶（`cast.glyph.lock`），配合 8 组槽位蓄力切音与 9 组动量/护盾/踩踏 MetaSound。",
    ],
  },
  {
    tag: "FOLIAGE, WATER & WIND",
    title: "四季林木、实时水波与布料风场",
    points: [
      "5³/6³ 元数据驱动多档叶密度与无中心剪影，PreserveArea 保证远景树冠不缩水，支持春夏秋冬叶色、落叶稀疏化与 8 种地表花草。",
      "AnimeWater v5 顺滑通透水体着色器，具备实时风浪波纹、斜坡流水/瀑布与 16 槽角色涉水动态涟漪。",
      "接入 `UVoximClothWindComponent` 实时布料风力响应与 53 项 `DA_VoxelGameplayConfig` 统一参数收敛。",
    ],
  },
] as const;

export const momentumPresets = [
  {
    name: "拟态护盾（contact_shield）",
    tag: "6 cm 无框六边形蜂巢微光力场",
    tone: "cyan" as StatusTone,
    detail:
      "随施法者朝向垂直展开的实体微光护盾：真实挡人与挡弹、受击显现裂纹、能量耗尽碎裂；接入 EyeAdaptation 逆曝光补偿与蜂巢面填充，昼夜皆通透可见。",
  },
  {
    name: "形影桥（semblance_bridge）",
    tag: "8 cm 实体承重光桥",
    tone: "green" as StatusTone,
    detail:
      "随角色朝向 ±X / ±Z 水平铺展的承重体素光桥，作为权威 `SolidCollider` 接入碰撞内核；角色踏上桥面时实时触发受力高亮与脚步音频反馈。",
  },
  {
    name: "破盾石弹 & 黏滞减速场",
    tag: "高动量冲击 & 范围阻滞",
    tone: "gold" as StatusTone,
    detail:
      "破盾石弹以真实动量/冲量冲击目标与护盾；黏滞减速场在范围内施加物理阻滞；配合 `IA_Brace` 站稳姿态可对抗冲量击退。",
  },
  {
    name: "爆裂（explosion）与天火柱",
    tag: "≥ 25 kJ 能量爆发 · 热/冷正交",
    tone: "pink" as StatusTone,
    detail:
      "默认装配于战斗栏第 9 格：触发全链路能量爆发、冲击波页闭包同步、全体素 `NS_FireBlast` 与 4D 回吸真空爆炸混音。",
  },
] as const;

export const momentumStats = [
  { label: "角色参考质量", value: "74.4 kg", detail: "voxim-profile-v2 动量内核常量" },
  { label: "地面滑行摩擦 / 限速", value: "μ = 0.6 · 60 m/s", detail: "真实制动 braking + μ_k·g" },
  { label: "魔法目录 v6 预设", value: "16 套 + 24 云端槽", detail: "支持原语工坊自定义落盘 PG" },
  { label: "表现原子目录", value: "67 项", detail: "DA_PresentationCatalog 统一音画驱动" },
] as const;

export const qinglanZones = [
  {
    zone: "出生前庭",
    focus: "移动、传送光柱与青岚市集",
    detail: "承载账号入场、传送光柱、地块归属提示与青岚市集区域订单簿，让玩家进入世界即可感知他人与实时昼夜天气。",
  },
  {
    zone: "西侧材料工坊",
    focus: "采掘回收、热电炉膛与建造场",
    detail: "提供木石采集回收、沙子熔炼玻璃、温敏陶瓷烧制、实体燃料炉膛+热电石发电与空白建造试验场。",
  },
  {
    zone: "北侧江南庭院",
    focus: "嵌套微格建筑、花窗与月洞门",
    detail: "展示真实可拆建的嵌套构件、花窗、月洞门、廊道与 2,388 株可采种花草，支持 E/Z 父子构件树状检查与外露面线框。",
  },
  {
    zone: "东侧观景步道",
    focus: "跨 Scene 边界互见与受控移交",
    detail: "穿越 X = 41 m 分区边界通往观景高地，真实复用服务端双 Scene 互见与受控移交，近景细部直连远山 L0–L5 视野。",
  },
] as const;

export const gameplayHighlights = [
  {
    badge: "PREFAB UI V0.5",
    tone: "green" as StatusTone,
    title: "Prefab 编辑器「素石 · 玉衡」",
    detail:
      "按 P 进入独立拼装件编辑空间：顶部粒度胶囊（整块/小块/薄面/细线）、实心/空心开关（H）、工作层步进器、左侧 17 项不吞快捷键线性工具条、底部常驻材料槽与非遮挡分类搜索抽屉、右侧图层与选区批量刷材。",
  },
  {
    badge: "THERMAL & CIRCUITRY",
    tone: "gold" as StatusTone,
    title: "多物理工艺与实体燃料发电",
    detail:
      "沙子高温熔炼透明玻璃、大理石+煤 1373 K 烧制温敏陶瓷（超过 373.15 K 自动断电实现热控开关）、点火工具点燃实体燃料炉膛驱动热电石温差发电点灯或给蓄能石充电。",
  },
  {
    badge: "ECONOMY E2–E4",
    tone: "cyan" as StatusTone,
    title: "地块保护、青岚市集与经济契约",
    detail:
      "支持按 B 两点认领保护地块（每人最多 5 块），并已接入面对面交易（E2）、青岚市集区域订单簿（E3）与声望条/防谍敌对锁/组合契约（E4），全链路经经济零和审计。",
  },
  {
    badge: "RELEASE DISCIPLINE",
    tone: "violet" as StatusTone,
    title: "零 TestOnly 打包与 Ed25519 增量热更",
    detail:
      "唯一分发关卡 `/Game/Playtest/Maps/L_Qinglan`，包边界脚本强制校验 0 TestOnly 资产与 0 PDB；上线前必过本地同镜像 33/33 硬门禁冒烟，公网启动器经 HTTPS Ed25519 签名块级增量升级（r3 → r4 仅 37.64 MiB、4.92 s 完成 87 文件逐字节核验）。",
  },
] as const;
