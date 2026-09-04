import type { NebulaScene, NormalizedPoint } from "../components/nebula/types";

function insidePolygon(point: NormalizedPoint, polygon: readonly NormalizedPoint[]) {
  let inside = false;
  for (let current = 0, previous = polygon.length - 1; current < polygon.length; previous = current, current += 1) {
    const a = polygon[current];
    const b = polygon[previous];
    const crosses = (a.y > point.y) !== (b.y > point.y)
      && point.x < ((b.x - a.x) * (point.y - a.y)) / (b.y - a.y) + a.x;
    if (crosses) inside = !inside;
  }
  return inside;
}

function createRandom(seed: number) {
  let state = seed >>> 0 || 0x517cc1b7;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 0x1_0000_0000;
  };
}

export function createLightningPoints(count: number): NormalizedPoint[] {
  const polygon = [
    { x: 0.12, y: 1 },
    { x: -0.48, y: 0.08 },
    { x: -0.1, y: 0.08 },
    { x: -0.3, y: -1 },
    { x: 0.5, y: -0.02 },
    { x: 0.12, y: -0.02 },
  ] as const;
  const random = createRandom(0x6a09e667);
  const points: NormalizedPoint[] = [];
  const target = Math.max(0, Math.floor(count));

  while (points.length < target) {
    const point = { x: random() - 0.5, y: random() * 2 - 1 };
    if (insidePolygon(point, polygon)) points.push(point);
  }
  return points;
}

export function v2NebulaScenes(brandMarkUrl: string): readonly NebulaScene[] {
  return [
    {
      anchor: "[data-nebula-anchor='hero']",
      shape: {
        type: "text",
        value: "SKÖPUNARVERK",
        font: "var(--font-sans)",
        weight: 760,
        tracking: 0.08,
      },
      position: { x: 0.5, y: 0.13 },
      scale: 0.3,
      opacity: 0.88,
    },
    { anchor: "#blueprint", shape: "dispersed", flowSpeed: 0.8, opacity: 0.72 },
    {
      anchor: "#pipeline",
      shape: { type: "points", create: createLightningPoints },
      scale: 0.72,
      mobilePosition: { x: 0.78, y: 0.5 },
      mobileScale: 0.34,
      opacity: 0.76,
      mobileLayer: "foreground",
    },
    { anchor: "#progress", shape: "dispersed", flowSpeed: 0.8, opacity: 0.62 },
    {
      anchor: "#v2-cta",
      shape: { type: "svg", src: brandMarkUrl, sampling: "fill-and-stroke" },
      position: { x: 0.79, y: 0.5 },
      scale: 0.58,
      mobilePosition: { x: 0.5, y: 0.11 },
      mobileScale: 0.2,
      opacity: 0.9,
      layer: "foreground",
    },
  ];
}
