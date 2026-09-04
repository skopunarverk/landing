import type {
  NormalizedPoint,
  ShapeSource,
  SvgShapeSource,
  TextShapeSource,
} from "./types";

const MASK_WIDTH = 1_600;
const MASK_HEIGHT = 560;
const ALPHA_THRESHOLD = 28;

function createRandom(seed: number) {
  let state = seed >>> 0 || 0x9e3779b9;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 0x1_0000_0000;
  };
}

export function resamplePointCloud(
  points: readonly NormalizedPoint[],
  count: number,
  seed: number,
): NormalizedPoint[] {
  const population = Math.max(0, Math.floor(count));
  if (population === 0) return [];
  if (points.length === 0) throw new Error("Cannot sample an empty point cloud.");

  const random = createRandom(seed);
  const result: NormalizedPoint[] = [];
  const offset = Math.floor(random() * points.length);

  for (let index = 0; index < population; index += 1) {
    const sourceIndex = (offset + index * 7919) % points.length;
    const point = points[sourceIndex];
    const jitter = points.length < population ? 0.006 : 0;
    result.push({
      x: point.x + (random() - 0.5) * jitter,
      y: point.y + (random() - 0.5) * jitter,
    });
  }

  return result;
}

export function createDispersedPoints(count: number, seed: number): NormalizedPoint[] {
  const random = createRandom(seed);
  return Array.from({ length: Math.max(0, Math.floor(count)) }, (_, index) => {
    const arm = index % 5;
    const radius = Math.sqrt(random()) * 1.32;
    const angle = random() * Math.PI * 2 + radius * 2.4 + arm * (Math.PI * 0.4);
    return {
      x: Math.max(-1.2, Math.min(1.2, Math.cos(angle) * radius + (random() - 0.5) * 0.16)),
      y: Math.max(-1.08, Math.min(1.08, Math.sin(angle) * radius * 0.7 + (random() - 0.5) * 0.16)),
    };
  });
}

export function placePointCloud(
  points: readonly NormalizedPoint[],
  options: Readonly<{
    width: number;
    height: number;
    position?: Readonly<{ x: number; y: number }>;
    scale?: number;
  }>,
): NormalizedPoint[] {
  const width = Math.max(1, options.width);
  const height = Math.max(1, options.height);
  const position = options.position ?? { x: 0.5, y: 0.5 };
  const centreX = position.x * 2 - 1;
  const centreY = 1 - position.y * 2;
  const aspectCorrection = height / width;
  const maxX = points.reduce((maximum, point) => Math.max(maximum, Math.abs(point.x * aspectCorrection)), 0);
  const maxY = points.reduce((maximum, point) => Math.max(maximum, Math.abs(point.y)), 0);
  const availableX = Math.max(0.02, Math.min(0.92 - centreX, centreX + 0.92));
  const availableY = Math.max(0.02, Math.min(0.92 - centreY, centreY + 0.92));
  const requestedScale = options.scale ?? 0.86;
  const fittedScale = Math.min(
    requestedScale,
    maxX > 0 ? availableX / maxX : requestedScale,
    maxY > 0 ? availableY / maxY : requestedScale,
  );

  return points.map((point) => ({
    x: centreX + point.x * aspectCorrection * fittedScale,
    y: centreY + point.y * fittedScale,
  }));
}

function createMaskCanvas() {
  if (typeof document === "undefined") {
    throw new Error("Text and SVG masks can only be sampled in a browser.");
  }
  const canvas = document.createElement("canvas");
  canvas.width = MASK_WIDTH;
  canvas.height = MASK_HEIGHT;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("Canvas 2D is required to sample nebula shapes.");
  return { canvas, context };
}

function collectAlphaPoints(
  context: CanvasRenderingContext2D,
  mode: "fill-and-stroke" | "stroke" = "fill-and-stroke",
) {
  const image = context.getImageData(0, 0, MASK_WIDTH, MASK_HEIGHT);
  const points: NormalizedPoint[] = [];
  const stride = 2;

  const alphaAt = (x: number, y: number) => image.data[(y * MASK_WIDTH + x) * 4 + 3];
  for (let y = stride; y < MASK_HEIGHT - stride; y += stride) {
    for (let x = stride; x < MASK_WIDTH - stride; x += stride) {
      const alpha = alphaAt(x, y);
      if (alpha < ALPHA_THRESHOLD) continue;
      if (
        mode === "stroke"
        && alphaAt(x - stride, y) >= ALPHA_THRESHOLD
        && alphaAt(x + stride, y) >= ALPHA_THRESHOLD
        && alphaAt(x, y - stride) >= ALPHA_THRESHOLD
        && alphaAt(x, y + stride) >= ALPHA_THRESHOLD
      ) continue;
      points.push({
        x: (x - MASK_WIDTH / 2) / (MASK_HEIGHT / 2),
        y: (MASK_HEIGHT / 2 - y) / (MASK_HEIGHT / 2),
      });
    }
  }

  if (points.length === 0) throw new Error("The shape mask did not contain visible pixels.");
  return points;
}

function resolveFontFamily(font: string) {
  const customProperty = font.match(/^var\((--[^)]+)\)$/)?.[1];
  if (!customProperty || typeof getComputedStyle === "undefined") return font;
  const resolved = getComputedStyle(document.documentElement).getPropertyValue(customProperty).trim();
  return resolved || "system-ui, sans-serif";
}

function drawTrackedText(
  context: CanvasRenderingContext2D,
  source: TextShapeSource,
  size: number,
  draw: boolean,
) {
  const glyphs = Array.from(source.value);
  const tracking = (source.tracking ?? 0) * size;
  context.font = `${source.weight ?? 700} ${size}px ${resolveFontFamily(source.font)}`;
  const widths = glyphs.map((glyph) => context.measureText(glyph).width);
  const totalWidth = widths.reduce((sum, width) => sum + width, 0) + tracking * Math.max(0, glyphs.length - 1);

  if (draw) {
    let x = (MASK_WIDTH - totalWidth) / 2;
    for (let index = 0; index < glyphs.length; index += 1) {
      context.fillText(glyphs[index], x, MASK_HEIGHT / 2);
      x += widths[index] + tracking;
    }
  }
  return totalWidth;
}

async function sampleTextMask(source: TextShapeSource, count: number, seed: number) {
  if (typeof document !== "undefined" && "fonts" in document) await document.fonts.ready;
  const { context } = createMaskCanvas();
  context.clearRect(0, 0, MASK_WIDTH, MASK_HEIGHT);
  context.fillStyle = "#fff";
  context.textAlign = "left";
  context.textBaseline = "middle";

  let size = MASK_HEIGHT * 0.48;
  const width = drawTrackedText(context, source, size, false);
  size *= Math.min(1, (MASK_WIDTH * 0.88) / Math.max(1, width));
  drawTrackedText(context, source, size, true);

  return resamplePointCloud(collectAlphaPoints(context), count, seed);
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Unable to load nebula SVG: ${src}`));
    image.src = src;
  });
}

async function sampleSvgMask(source: SvgShapeSource, count: number, seed: number) {
  const { context } = createMaskCanvas();
  const image = await loadImage(source.src);
  const sourceWidth = image.naturalWidth || MASK_HEIGHT;
  const sourceHeight = image.naturalHeight || MASK_HEIGHT;
  const scale = Math.min((MASK_WIDTH * 0.72) / sourceWidth, (MASK_HEIGHT * 0.78) / sourceHeight);
  const width = sourceWidth * scale;
  const height = sourceHeight * scale;
  context.clearRect(0, 0, MASK_WIDTH, MASK_HEIGHT);
  context.drawImage(image, (MASK_WIDTH - width) / 2, (MASK_HEIGHT - height) / 2, width, height);
  return resamplePointCloud(
    collectAlphaPoints(context, source.sampling ?? "fill-and-stroke"),
    count,
    seed,
  );
}

export async function sampleShape(source: ShapeSource, count: number, seed: number) {
  if (source === "dispersed") return createDispersedPoints(count, seed);
  if (source.type === "points") return resamplePointCloud(source.create(count), count, seed);
  if (source.type === "text") return sampleTextMask(source, count, seed);
  return sampleSvgMask(source, count, seed);
}
