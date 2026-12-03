import type { StatusTone } from "../components/ui/StatusBadge";

export const runtimeStack = [
  { layer: "并发运行时", value: "Elixir 1.20.5 · Erlang/OTP 29.1.2" },
  { layer: "原生加速内核", value: "Rustler NIF 0.37.3（movement / thermal / worldgen / m0）" },
  { layer: "传输与协议", value: "QUIC Stream + Datagram · mmo_contracts 声明式 Codec" },
  { layer: "存储与门户", value: "PostgreSQL 16 + Ecto · Phoenix 1.8 + Bandit" },
  { layer: "唯一客户端", value: "Voxim（Unreal Engine 5.8）· 双端空间常量单源编译" },
  { layer: "记忆与心智", value: "MindCore / 行为树 / LLM · 可选离线 ONNX Hindsight" },
] as const;

export const runtimePillars = [
  {
    index: "01",
    badge: "8 OTP APPS · BEAM + RUST",
    tone: "gold" as StatusTone,
    title: "架构与并发拓扑",
    summary:
      "8 个职责正交的 OTP 应用打包为单一生产 Release：单写者「基底 ⊕ Overlay 日志」分页体素引擎、BEAM 无锁并发 × Rust 逐位一致计算与 `:peer` 多 Scene 受控移交。",
    href: "/runtime/architecture",
    cta: "进入架构与并发页",
  },
  {
    index: "02",
    badge: "ENERGY CONSERVATION",
    tone: "cyan" as StatusTone,
    title: "多物理、魔法与人体",
    summary:
      "体素热/燃/相变/液/散体/电路与可编程魔法 v2 共享同一热网络，并直连临床级 7 层人体热力学与代谢底物账本，每步变化均可闭合审计。",
    href: "/runtime/simulation",
    cta: "进入物理与人体页",
  },
  {
    index: "03",
    badge: "PLAYER-NPC PARITY",
    tone: "green" as StatusTone,
    title: "人机同权自治住民",
    summary:
      "常驻自治 NPC 不走服务端特权脚本，与真实玩家共用同一会话、60 Hz 移动、7 层身体、公开对话与世界意图裁决管道，无玩家在线时世界照常演化。",
    href: "/runtime/npc",
    cta: "进入自治住民页",
  },
] as const;

export const otpApplications = [
  {
    app: "gate_server",
    role: "QUIC 网关",
    detail: "负责握手校验、二进制分帧、流控与消息转发，保持零玩法逻辑。",
  },
  {
    app: "auth_server",
    role: "账号与门户",
    detail: "基于 Phoenix 1.8 + Bandit，处理账号门户、签发令牌、邀请码与 HTTP 载荷。",
  },
  {
    app: "world_server",
    role: "全局会话与拓扑",
    detail: "管理玩家与 NPC 共享会话、跨区路由、受控移交与同机 `:peer` 多 Scene 拓扑。",
  },
  {
    app: "scene_server",
    role: "60 Hz 移动与 7 层人体",
    detail: "维护 60 Hz 移动权威、每玩家独立历史碰撞版本、4-Worker AOI、公开对话与 7 层 Body。",
  },
  {
    app: "voxel_region",
    role: "单写者世界引擎",
    detail: "唯一写者 World、分页装页闸、多物理/魔法运行时以及面向查询的只读 Replica。",
  },
  {
    app: "npc_server",
    role: "常驻自治住民运行时",
    detail: "与 Gate 平级接入 World，以行为树、LLM 与 MindCore 驱动长驻自治 NPC。",
  },
  {
    app: "data_service",
    role: "权威持久化存储",
    detail: "基于 PostgreSQL 16 与 Ecto 承载账号、世界状态与分页体素 Overlay 日志。",
  },
  {
    app: "mmo_contracts",
    role: "无进程纯契约 SSOT",
    detail: "用声明式字段表统一生成 Session / Movement / Voxel 三域双向二进制 Codec。",
  },
] as const;

export const architectureMechanisms = [
  {
    tag: "SINGLE WRITER VOXEL",
    title: "「基底 ⊕ Overlay 日志」+ 非阻塞分页装页闸",
    points: [
      "世界基线保持确定性生成，持久化层只记录真实发生的差异日志，体素编辑零客户端假写。",
      "World 主循环永不阻塞等待读库：命中冷页时自动挂起并在装页完成后按序重放，绝不把冷页静默当空气。",
      "测试守门登记制：新增 World 消息若漏写 Access 权限或 Closure 读闭包，单元测试直接变红。",
    ],
  },
  {
    tag: "BEAM × RUST NIF",
    title: "BEAM 无锁并发编排 × Rust 逐位一致计算",
    points: [
      "零跨玩家物理屏障：每名玩家独占历史碰撞版本，慢玩家不会拖慢整张地图的 60 Hz 权威推进。",
      "原生计算内核（movement / thermal / worldgen / m0）仅做纯确定性计算，永不绕过唯一写者直接修改世界状态。",
      "双端空间常量单源编译：宏格、微格与 Region 尺寸在编译期直接读取客户端空间常量头文件。",
    ],
  },
  {
    tag: "WIRE PROTOCOL SSOT",
    title: "声明式二进制线协议与受控多 Scene 移交",
    points: [
      "一张声明式字段表同时生成 Session / Movement / Voxel 三域双向编解码，握手强校验协议版本、kernel_id 与 profile_id。",
      "同机 `:peer` 多 Scene 拓扑隔离不同区域负载，跨区移动经 `world_server` 执行受控移交，时间性不变量由承诺方自维护。",
    ],
  },
] as const;

export const simulationLayers = [
  {
    index: "01",
    badge: "COUPLED MULTIPHYSICS",
    tone: "gold" as StatusTone,
    title: "统一热网络上的多物理耦合",
    summary:
      "热传导、燃烧、相变、流体、散体与电路不是彼此孤立的假动画，而是读写同一套体素与热量账本。无玩家在线时，燃烧与冷却依然在活跃区域中按物理时间演进。",
    facts: ["每焦耳热量逐拍闭合审计", "体素状态变更直接写回唯一写者 Overlay", "支持从 Sekai 站点气候 V2 JSON 读取区域气候先验"],
  },
  {
    index: "02",
    badge: "PROGRAMMABLE MAGIC V2",
    tone: "violet" as StatusTone,
    title: "IR 可编程魔法 v2 与 Sevara 语义对齐",
    summary:
      "魔法结构可真实落地接入热网络、沿弹道飞行求交，或在阈值条件下触发 ≥ 25 kJ 的能量爆发；魔力 mJ 消耗与热能释放统一计入守恒账本。",
    facts: ["结构化魔法 IR 执行，而非一次性特效脚本", "与 Sevara R7 sevara-ir-v1 双执行方契约保持演进对齐", "受控资源预算与权限裁决全部发生在服务端"],
  },
  {
    index: "03",
    badge: "7-LAYER BODY THERMODYNAMICS",
    tone: "cyan" as StatusTone,
    title: "临床级 7 层人体热力学与代谢模型",
    summary:
      "角色不是单一血条，而是与环境热交换耦合的 7 层身体模型：暴露于严寒或高温时，体温、寒战供能与组织损伤/愈合全部遵循实测生理比例与底物账本。",
    facts: ["寒战按实测 27% 糖原 / 73% 脂肪供能校准", "烧伤与冻伤消耗代谢底物逐步愈合", "每步代谢与热交换账目由单元测试断言闭合"],
  },
] as const;

export const npcPillars = [
  {
    index: "01",
    title: "严格人机同权，零服务端特权脚本",
    detail:
      "`npc_server` 与 QUIC 网关 `gate_server` 处于平级位置，通过同一套 `world_server` 会话进入世界。自治住民与真实玩家共用 60 Hz 移动权威、7 层人体伤害、公开对话和施法裁决管道。",
  },
  {
    index: "02",
    title: "MindCore 统一心智与多策略编排",
    detail:
      "支持行为树、LLM 决策与统一心智 MindCore 协作，可结合可选离线烘入 ONNX 的 Hindsight 记忆模块，让常驻住民在长期世界中形成连贯行为与建造意图。",
  },
  {
    index: "03",
    title: "生产级 AI 工程护栏",
    detail:
      "模型密钥以闭包隔离，绝不落入结构化日志；`SpendBudget` 按自然日统计开销，超限自动熔断降级；记忆任务按角色 ID 施加抖动指数退避自愈，避免雪崩重试。",
  },
] as const;

export const engineeringBoundaries = [
  "服务端当前仅支持 Linux 运行（Windows 开发侧通过 WSL2 运行服务端，原生侧运行 Unreal Engine 5.8 客户端 Voxim）。",
  "同机 `:peer` 多 Scene 拓扑用于职责隔离与多区并发，不等价于跨主机任意节点宕机的自动高可用（HA）。",
  "魔法高密度压测优化、天然活动热页退休等演进项已在仓库 `known_gaps.md` 中透明登记，不将演进中能力包装为已定型生产 SLA。",
] as const;
