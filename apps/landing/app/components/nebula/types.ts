export type NormalizedPoint = Readonly<{ x: number; y: number }>;

export type TextShapeSource = Readonly<{
  type: "text";
  value: string;
  font: string;
  weight?: number;
  tracking?: number;
}>;

export type SvgShapeSource = Readonly<{
  type: "svg";
  src: string;
  sampling?: "fill-and-stroke" | "stroke";
}>;

export type PointShapeSource = Readonly<{
  type: "points";
  create: (count: number) => readonly NormalizedPoint[];
}>;

export type ShapeSource = TextShapeSource | SvgShapeSource | PointShapeSource | "dispersed";

export type NebulaScene = Readonly<{
  anchor: string;
  shape: ShapeSource;
  position?: Readonly<{ x: number; y: number }>;
  scale?: number;
  mobilePosition?: Readonly<{ x: number; y: number }>;
  mobileScale?: number;
  opacity?: number;
  flowSpeed?: number;
  layer?: "background" | "foreground";
  mobileLayer?: "background" | "foreground";
}>;

export type SceneProgress = Readonly<{
  from: number;
  to: number;
  progress: number;
}>;

export type ParticleQuality = "auto" | "low" | "high";

export type NebulaFieldProps = Readonly<{
  scenes: readonly NebulaScene[];
  className?: string;
  seed?: number;
  quality?: ParticleQuality;
}>;
