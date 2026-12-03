import type { StatusTone } from "../components/ui/StatusBadge";

export type SekaiScreenshot = {
  id: string;
  title: string;
  shortLabel: string;
  badge: string;
  tone: StatusTone;
  theme: "深色主题" | "浅色主题";
  projection: string;
  seed: string;
  src: string;
  alt: string;
  caption: string;
  highlights: readonly string[];
};

export const sekaiScreenshots: readonly SekaiScreenshot[] = [
  {
    id: "climate-koppen",
    title: "15 类 Peel (2007) 柯本气候带与行星风场",
    shortLabel: "柯本气候 + 风场",
    badge: "CLIMATE & WINDS",
    tone: "cyan",
    theme: "浅色主题",
    projection: "Equal Earth 等面积",
    seed: "Seed 42 · 34,031 格",
    src: "/sekai/climate-koppen-wind.webp",
    alt: "Sekai 15 类 Peel (2007) 柯本气候带与三圈表层风场矢量叠加图及右侧实时气候水文检视栏",
    caption:
      "同一张球面地图上同时读取 15 类柯本气候带、三圈行星表层风场矢量与实时气候水文指标——图示悬停点为 Cw 亚热带季风、季风反转度 12.0 m/s、水分平衡 P−E +1922 mm/年。",
    highlights: [
      "15 类 Peel (2007) 柯本分区",
      "三圈风带与季节季风反转",
      "右侧实时气温 / 降水 / 干燥度读数",
    ],
  },
  {
    id: "ocean-currents",
    title: "Stommel 风驱大洋环流与暖／寒流",
    shortLabel: "大洋环流 + 暖寒流",
    badge: "OCEAN GYRES",
    tone: "gold",
    theme: "深色主题",
    projection: "Equal Earth 等面积",
    seed: "Seed 42 · 34,031 格",
    src: "/sekai/ocean-currents-dark.webp",
    alt: "Sekai 深色主题下的 Stommel 风驱大洋环流、海温纬向异常暖寒流与表层洋流矢量图",
    caption:
      "基于 Stommel 正压涡度方程与离散无散海洋热通量求解海温纬向异常（−8 °C 至 +8 °C）与表层 Ekman 洋流：西边界暖流与东边界寒流自然分化，不再依赖手工绘制。",
    highlights: [
      "西边界暖流与东边界寒流自然形成",
      "地转 SSH 与表层洋流流场",
      "悬停即读海温纬向异常与洋流方向",
    ],
  },
  {
    id: "globe-3d",
    title: "3D 球体视图与 2D 同源实时检视",
    shortLabel: "3D 球体实机",
    badge: "3D GLOBE",
    tone: "violet",
    theme: "深色主题",
    projection: "3D 球体 · wgpu",
    seed: "Seed 42 · 34,031 格",
    src: "/sekai/globe-3d-dark.webp",
    alt: "Sekai 深色主题 3D 球体视图，展示 Imhof 山体阴影、0 °C 冰冻线、河网与右侧半干旱草原气候检视",
    caption:
      "2D 投影与 3D 球体读取同一份已验证球面产物：旋转球体即可查看高纬 0 °C 冰冻线、陆架水深、全流域河网，并在右侧同步读取短波/长波辐射、Budyko 径流与 Eady 风暴轴。",
    highlights: [
      "2D / 3D 零漂移共享同一产物",
      "0 °C 冰冻线与高原等高线",
      "辐射、径流与风暴轴 Eady 实时检视",
    ],
  },
  {
    id: "equal-earth",
    title: "Equal Earth 等面积地形与流域水系",
    shortLabel: "等面积地形 + 河网",
    badge: "RELIEF & RIVERS",
    tone: "green",
    theme: "浅色主题",
    projection: "Equal Earth 等面积",
    seed: "Seed 42 · 4,750 河段 / 13 湖泊",
    src: "/sekai/equal-earth-relief.webp",
    alt: "Sekai 浅色主题 Equal Earth 全球地形图，呈现 Imhof 山体阴影、大陆架海深与 4,750 条流域河网",
    caption:
      "采用等面积投影与 Imhof 风格山体阴影，避免高纬面积夸张；沿真实地形与气候产流汇出 4,750 条河段与 13 处湖泊，并可在左侧对照全球 1–12 月逐月汇流量（m³/s）。",
    highlights: [
      "Imhof 山体阴影与低饱和制图色系",
      "由 P−E 产流驱动的完整流域水系",
      "支持 1–12 月季节滑块与自动播放",
    ],
  },
  {
    id: "coastline-lod",
    title: "海岸线连续 LOD 细化与陆架细节",
    shortLabel: "海岸 LOD 细化",
    badge: "CONTINUOUS LOD",
    tone: "cyan",
    theme: "浅色主题",
    projection: "局部放大 · 细床连通查询",
    seed: "Seed 42 · 真实床面连通",
    src: "/sekai/coastline-lod.webp",
    alt: "Sekai 放大海岸线连续 LOD 细化视图，清晰展示峡湾、岛链、入海河口与寒流实时读数",
    caption:
      "放大视图时，海岸线、峡湾、岛链与入海河口按真实床面高程与海洋连通查询连续细化；着色、地形拾取与河口落位共用同一真值源，避免网格锯齿与假海湾。",
    highlights: [
      "按真实床面与海洋连通细化岸线",
      "封闭低洼内陆不误判为海洋",
      "河口落位与地形拾取同源一致",
    ],
  },
  {
    id: "minerals-dark",
    title: "构造板块与 13 类主导成矿带（v0.2.0）",
    shortLabel: "构造 + 13 类矿藏",
    badge: "TECTONICS & MINERALS",
    tone: "pink",
    theme: "深色主题",
    projection: "Equal Earth · 30 板块",
    seed: "Seed 27276201 · 标准档 · 254 矿点",
    src: "/sekai/minerals-dark.webp",
    alt: "Sekai v0.2.0 深色主题主导成矿带与矿藏分布图，展示 30 板块基底与 13 类 254 处金属、能源与奇幻矿点",
    caption:
      "v0.2.0 新增可配置成矿模型与侧栏数据面板：环大陆架油气带、造山带铁铜金属带与高山奇幻矿脉（秘银、以太晶石、星铁等）随构造与地形格局自然落位。",
    highlights: [
      "30 板块构造与火山成矿背景",
      "支持金属、能源、化工与奇幻矿藏预设",
      "内置可隐藏的右下角制图署名角标",
    ],
  },
] as const;

export type ClimatePillar = {
  index: string;
  tag: string;
  title: string;
  formulaNote: string;
  summary: string;
  phenomena: readonly string[];
  tone: StatusTone;
};

export const climatePillars: readonly ClimatePillar[] = [
  {
    index: "01",
    tag: "OCEAN GYRES",
    title: "Stommel 风驱大洋环流与热输运",
    formulaNote: "正压涡度方程 + 离散无散边热通量",
    summary:
      "在球面海洋单元上求解 Stommel (1948) 环流并在岸线严格封闭通量，让大洋向极输送热量而不破坏全球能量守恒，同时输出地转海面高度异常与表层 Ekman 漂流。",
    phenomena: ["西边界暖流增温", "东边界寒流致旱", "可推演航海航线与渔场"],
    tone: "gold",
  },
  {
    index: "02",
    tag: "SEASONAL EBM",
    title: "12 个月傅里叶季节能量平衡",
    formulaNote: "North EBM · 3 轮冰雪反照率反馈",
    summary:
      "求解二维周期海平面等效温度的年均与季节谐波，计入海陆热容差异、海冰隔热与冰雪反照率反馈；线性求解器强制校验真实相对残差 ≤ 10⁻⁷，未收敛即拒发。",
    phenomena: ["大陆冬寒夏热反差", "极地 0 °C 冰冻线", "大气顶净辐射闭合 < 10⁻⁷ W/m²"],
    tone: "cyan",
  },
  {
    index: "03",
    tag: "WINDS & MONSOON",
    title: "三圈行星风带与海陆热力季风",
    formulaNote: "ITCZ 季节摆动 + Lindzen–Nigam 季风",
    summary:
      "三圈风带随太阳直射点季节摆动并锚定两极；叠加由季节海陆热力反差驱动的季风反转，以及赤道连续正则化的热成风垂直切变，供 Eady 斜压风暴轴分析。",
    phenomena: ["信风 / 西风 / 极地东风", "海陆热力季风反转", "中纬风暴轴与急流切变"],
    tone: "violet",
  },
  {
    index: "04",
    tag: "MOISTURE & OROGRAPHY",
    title: "保守水汽输运、地形雨与背风雨影",
    formulaNote: "Semismooth Newton + 海平面 Bolton–LCL",
    summary:
      "移除经验纬度高斯贴片，以保守有限体积求解水汽平流与地形阻隔涡动扩散；结合海平面基准 Bolton–LCL 抬升凝结与 Smith–Barstad 水凝物漂移，刻画山脉迎风坡多雨与背风坡雨影。",
    phenomena: ["迎风坡地形抬升暴雨", "山脉背风面雨影荒漠", "ITCZ 辐合带充沛降水"],
    tone: "green",
  },
  {
    index: "05",
    tag: "HYDROLOGY & BIOMES",
    title: "Budyko–Fu 陆面水热闭合与生态分区",
    formulaNote: "Priestley–Taylor 辐射上限 · E + R = P",
    summary:
      "海洋蒸发受地表净辐射约束，陆面蒸散与产流沿 Budyko–Fu 曲线逐格精确闭合，进而沿真实地形汇流成河段与湖泊，并直接判定 15 类柯本气候与 9 类潜在植被带。",
    phenomena: ["全球 E = P 闭合至 ~10⁻⁹", "15 类 Peel (2007) 柯本气候", "9 类 Whittaker 潜在植被"],
    tone: "pink",
  },
] as const;

export const climateLedger = [
  { label: "大气顶净辐射闭合", value: "< 10⁻⁷ W/m²", detail: "线性求解器强制校验真实相对残差" },
  { label: "全球水汽收支 E/P", value: "~10⁻⁹", detail: "保守有限体积 + 净辐射上限约束" },
  { label: "气候–径流陆地账本", value: "~10⁻¹⁰", detail: "陆面蒸散与汇流产流同源闭环" },
  { label: "内置气候质量体检", value: "23 项", detail: "自动核查环流、季风、雨影与植被带" },
] as const;

export const solverProfiles = [
  {
    name: "草稿档 / 标准档 · DiagnosticSeasonalV1",
    badge: "日常交互与成品出图",
    tone: "cyan" as const,
    grid: "约 34,031 来源 Voronoi 格直算（均距 ~122 km）",
    speed: "本地 Release 实测约 2.2–2.6 秒完成整球发布",
    detail:
      "跳过立方球插值转换，直接在来源地形网格上跑完 Stommel 环流、12 月 EBM、行星风带、季风、地形雨与 Budyko 水文闭合；支持实时调整种子、板块、大陆度与造山参数快速迭代。",
  },
  {
    name: "高档 · C2LayeredV1 流体精算",
    badge: "离线精算与站点对照",
    tone: "violet" as const,
    grid: "立方球面每面 48 × 48（13,824 格）流体网格",
    speed: "离线高精度求解，保留完整质量建议透明报告",
    detail:
      "面向需要更高阶气候对照或站点气候 V2 JSON 精算导出的场景；与快速诊断档共享同一份地形真值、产物指纹与站点导出接口，所有未达标的质量建议均在摘要中如实报告。",
  },
] as const;

export const naturalCapabilities = [
  {
    index: "01",
    title: "2D / 3D 同源制图与 16 项叠加层",
    detail:
      "Equal Earth、等距圆柱与 3D 球体共享同一产物；支持 16 项可多选半透明叠加层、不透明度调节、浅/深双主题、经纬网与 1–12 月季节动画播放。",
  },
  {
    index: "02",
    title: "连续海岸 LOD 与真值一致拾取",
    detail:
      "放大地图时按细床高程与海洋连通查询连续细化峡湾、岛链与河口；画面着色、悬停检视与水文拓扑共用同一数据源，拒绝“画一套、算一套”。",
  },
  {
    index: "03",
    title: "作者配方闭环与原子发布",
    detail:
      "生成途中可随时取消而不丢失旧地图；原生桌面版支持撤销/重做与轻量化 .sekai.json 配方保存（仅存输入与版本身份，不存庞大快照）。",
  },
  {
    index: "04",
    title: "站点气候导出 V2（衔接运行时）",
    detail:
      "在地图或球体上任选地点或使用推荐锚点，预览采样足迹与 12 个月气候表，并导出带产物指纹的 V2 JSON，直接供给世界观文档或游戏运行时。",
  },
] as const;

export type SocietyStage = {
  code: string;
  title: string;
  status: string;
  tone: StatusTone;
  dependsOn: string;
  description: string;
};

export const societyRoadmap: readonly SocietyStage[] = [
  {
    code: "M1",
    title: "地理承载与通行底座",
    status: "WIP · 推进中",
    tone: "green",
    dependsOn: "读取：潜在植被带 · 年降水 · 大河流量 · 柯本冰盖否决",
    description:
      "把已验证的自然气候与水文直接翻译为物理宜居度、陆路地形通行代价与山脉关隘——肥沃河谷与温带森林成为天然承载区，极地冰盖与高山峭壁自然形成地理阻隔。",
  },
  {
    code: "M2",
    title: "聚落网络与球面陆路骨架",
    status: "WIP · 规格已冻结",
    tone: "cyan",
    dependsOn: "读取：M1 宜居度 · 流域载荷 · 地形代价图 · 关隘",
    description:
      "按地理承载与流域载荷生长都市、区域中心与城镇，并通过球面地形代价图、Spanner 与引力客流分级生成主干大道、区域干道与地方支路，严格单向无环。",
  },
  {
    code: "M3",
    title: "海运航道、通航内河与矿产贸易",
    status: "规划中",
    tone: "violet",
    dependsOn: "读取：Stommel 洋流 · 天然良港 · 河段流量 · 13 类成矿带",
    description:
      "把风带、暖寒流、通航大河与成矿带接入区域连通：港口自然落于良港与河口，资源型城镇沿金属、能源与奇幻成矿带生长并驱动远洋与内河航路。",
  },
  {
    code: "M4",
    title: "自然地理州、文化区与政权格局",
    status: "规划中",
    tone: "gold",
    dependsOn: "读取：山海阻隔 · 交通骨架 · 气候与生计带",
    description:
      "在自然地理边界与陆海路网之上聚合自然地理州，演化文化圈、政体疆域与地缘走廊——让国家与文化从气候、山河和商路中长出来，而不是随机切饼。",
  },
] as const;

export const platformComparison = [
  {
    platform: "网页公开预览版（WebGPU + WASM）",
    badge: "浏览器即开即用",
    tone: "cyan" as const,
    points: [
      "Chrome / Edge 113+ 桌面端浏览器通过 HTTPS 直接体验",
      "多线程 WebAssembly（Web Workers + Rayon）与 WebGPU 渲染",
      "完整 2D / 3D 视图、16 项叠加层、1–12 月季节播放与实时检视",
      "站点气候 V2 JSON 支持一键复制到剪贴板",
    ],
  },
  {
    platform: "原生桌面版（Windows / macOS / Linux）",
    badge: "更高性能 · 完整工作流",
    tone: "green" as const,
    points: [
      "通过 GitHub Releases 下载 Nightly 构建或本地 cargo run --release",
      "原生多线程与 wgpu，2–3 秒级本地交互重建与更高档流体精算",
      "支持 .sekai.json 配方保存/打开、撤销/重做与旧配方显式升级",
      "站点气候 V2 JSON 直接导出至本地 site-climatology/ 目录",
    ],
  },
] as const;
