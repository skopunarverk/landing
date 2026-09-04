# V2 Nebula Particle Scroll Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a reusable React/WebGL2 nebula component for `/v2` that morphs from `SKÖPUNARVERK` text into a dispersed field, a lightning bolt, another dispersed field, and the canonical SVG hexagonal brand mark as the user scrolls.

**Architecture:** A declarative React component owns browser lifecycle and delegates to pure scroll-timeline and point-cloud modules plus isolated WebGL2/Canvas renderers. Text, SVG, and custom point sources all resolve to the same normalized point-cloud contract, so the renderer contains no route- or brand-specific branches.

**Tech Stack:** React 19, TypeScript 5.9, WebGL2, Canvas 2D, CSS Modules, Node built-in test runner, Vinext/Vite 8.

**Spec:** `docs/superpowers/specs/2026-09-04-nebula-particle-scroll-design.md`

## Global Constraints

- Apply the effect only to `/v2`; `/` must remain unchanged.
- Keep all user-facing `/v2` copy, cards, navigation, and the `VoxelWorld` illustration unchanged.
- Use the exact hero text `SKÖPUNARVERK` and the canonical `@skopunarverk/brand/mark.svg` for the final shape.
- Use native WebGL2 with Canvas 2D fallback; do not add Three.js or another rendering framework.
- Use smoothstep scene interpolation, deterministic seeded particles, reference flow speed `0.8`, and reversible absolute scroll progress.
- Respect document visibility, viewport visibility, responsive sizing, and `prefers-reduced-motion`.
- Keep the canvas decorative and hidden from assistive technology.

---

## File Map

- `apps/landing/app/components/nebula/types.ts`: public shape, scene, renderer, and point-cloud contracts.
- `apps/landing/app/components/nebula/scrollTimeline.ts`: pure anchor measurement and scene interpolation.
- `apps/landing/app/components/nebula/shapeSamplers.ts`: deterministic resampling plus browser text/SVG alpha-mask sampling.
- `apps/landing/app/components/nebula/particleEngine.ts`: WebGL2 shaders, buffers, adaptive particle budgets, Canvas 2D fallback, rendering, and disposal.
- `apps/landing/app/components/nebula/NebulaField.tsx`: public React component and browser event lifecycle.
- `apps/landing/app/components/nebula/nebula.module.css`: fixed-canvas stacking and presentation.
- `apps/landing/app/v2/nebulaScenes.ts`: V2 scene declarations and lightning point generator.
- `apps/landing/app/v2/page.tsx`: mount the new component and add the final CTA anchor.
- `apps/landing/app/v2/MotionField.tsx`: remove after replacement.
- `apps/landing/tests/nebula-timeline.test.mjs`: pure timeline regression tests.
- `apps/landing/tests/nebula-shapes.test.mjs`: deterministic resampling and lightning-shape tests.
- `apps/landing/tests/rendered-html.test.mjs`: SSR integration contract.
- `apps/landing/package.json`: make the test command run all test files with TypeScript stripping enabled.

---

### Task 1: Scroll timeline core

**Files:**
- Create: `apps/landing/tests/nebula-timeline.test.mjs`
- Create: `apps/landing/app/components/nebula/types.ts`
- Create: `apps/landing/app/components/nebula/scrollTimeline.ts`

**Interfaces:**
- Produces: `smoothstep(value: number): number`
- Produces: `resolveSceneProgress(centres: readonly number[], viewportCentre: number): { from: number; to: number; progress: number }`
- Produces: `filterMeasuredScenes<T>(scenes: readonly T[], centres: readonly (number | null)[]): { scenes: T[]; centres: number[] }`

- [ ] **Step 1: Write failing timeline tests**

```js
import assert from "node:assert/strict";
import test from "node:test";
import {
  filterMeasuredScenes,
  resolveSceneProgress,
  smoothstep,
} from "../app/components/nebula/scrollTimeline.ts";

test("smoothstep clamps progress and eases the midpoint", () => {
  assert.equal(smoothstep(-1), 0);
  assert.equal(smoothstep(0), 0);
  assert.equal(smoothstep(0.5), 0.5);
  assert.equal(smoothstep(1), 1);
  assert.equal(smoothstep(2), 1);
});

test("scene progress selects adjacent anchors in either scroll direction", () => {
  assert.deepEqual(resolveSceneProgress([100, 300, 700], 200), {
    from: 0,
    to: 1,
    progress: 0.5,
  });
  assert.deepEqual(resolveSceneProgress([100, 300, 700], 500), {
    from: 1,
    to: 2,
    progress: 0.5,
  });
  assert.deepEqual(resolveSceneProgress([100, 300, 700], 50), {
    from: 0,
    to: 0,
    progress: 0,
  });
  assert.deepEqual(resolveSceneProgress([100, 300, 700], 900), {
    from: 2,
    to: 2,
    progress: 0,
  });
});

test("missing anchors are removed without breaking scene alignment", () => {
  assert.deepEqual(filterMeasuredScenes(["hero", "missing", "cta"], [100, null, 900]), {
    scenes: ["hero", "cta"],
    centres: [100, 900],
  });
});
```

- [ ] **Step 2: Run the tests and verify the missing-module failure**

Run: `node --experimental-strip-types --test apps/landing/tests/nebula-timeline.test.mjs`

Expected: FAIL because `scrollTimeline.ts` does not exist.

- [ ] **Step 3: Add public contracts and minimal pure timeline implementation**

```ts
export type NormalizedPoint = Readonly<{ x: number; y: number }>;
export type TextShapeSource = Readonly<{ type: "text"; value: string; font: string; weight?: number; tracking?: number }>;
export type SvgShapeSource = Readonly<{ type: "svg"; src: string; sampling?: "fill-and-stroke" | "stroke" }>;
export type PointShapeSource = Readonly<{ type: "points"; create: (count: number) => readonly NormalizedPoint[] }>;
export type ShapeSource = TextShapeSource | SvgShapeSource | PointShapeSource | "dispersed";
export type NebulaScene = Readonly<{
  anchor: string;
  shape: ShapeSource;
  position?: Readonly<{ x: number; y: number }>;
  scale?: number;
  opacity?: number;
  flowSpeed?: number;
}>;
export type SceneProgress = Readonly<{ from: number; to: number; progress: number }>;
export type ParticleQuality = "auto" | "low" | "high";
export type NebulaFieldProps = Readonly<{
  scenes: readonly NebulaScene[];
  className?: string;
  seed?: number;
  quality?: ParticleQuality;
}>;
```

Implement `smoothstep` as `t * t * (3 - 2 * t)` after clamping, select the enclosing pair of sorted centres, and keep each measured centre aligned with its original scene.

- [ ] **Step 4: Run the focused tests and verify they pass**

Run: `node --experimental-strip-types --test apps/landing/tests/nebula-timeline.test.mjs`

Expected: 3 tests pass, 0 fail.

- [ ] **Step 5: Commit the timeline core**

```bash
git add apps/landing/tests/nebula-timeline.test.mjs apps/landing/app/components/nebula/types.ts apps/landing/app/components/nebula/scrollTimeline.ts
git commit -m "feat: add nebula scroll timeline"
```

### Task 2: Deterministic shape generation

**Files:**
- Create: `apps/landing/tests/nebula-shapes.test.mjs`
- Create: `apps/landing/app/components/nebula/shapeSamplers.ts`
- Create: `apps/landing/app/v2/nebulaScenes.ts`

**Interfaces:**
- Consumes: `NormalizedPoint`, `ShapeSource`, and `NebulaScene` from Task 1.
- Produces: `resamplePointCloud(points, count, seed): NormalizedPoint[]`
- Produces: `sampleShape(source, count, seed): Promise<NormalizedPoint[]>`
- Produces: `createLightningPoints(count): NormalizedPoint[]`
- Produces: `v2NebulaScenes: readonly NebulaScene[]`

- [ ] **Step 1: Write failing deterministic point-cloud tests**

```js
import assert from "node:assert/strict";
import test from "node:test";
import { resamplePointCloud } from "../app/components/nebula/shapeSamplers.ts";
import { createLightningPoints } from "../app/v2/nebulaScenes.ts";

test("point resampling returns the requested deterministic population", () => {
  const source = [{ x: -1, y: -1 }, { x: 1, y: 1 }];
  const first = resamplePointCloud(source, 8, 42);
  const second = resamplePointCloud(source, 8, 42);
  assert.equal(first.length, 8);
  assert.deepEqual(first, second);
  assert.ok(first.every(({ x, y }) => Number.isFinite(x) && Number.isFinite(y)));
});

test("lightning points fill both upper and lower halves of a bounded bolt", () => {
  const points = createLightningPoints(2_000);
  assert.equal(points.length, 2_000);
  assert.ok(points.some(({ y }) => y < -0.35));
  assert.ok(points.some(({ y }) => y > 0.35));
  assert.ok(points.every(({ x, y }) => Math.abs(x) <= 1 && Math.abs(y) <= 1));
});
```

- [ ] **Step 2: Run the tests and verify the missing-module failure**

Run: `node --experimental-strip-types --test apps/landing/tests/nebula-shapes.test.mjs`

Expected: FAIL because the sampler and V2 scenes do not exist.

- [ ] **Step 3: Implement seeded resampling and browser alpha-mask samplers**

Use a deterministic xorshift generator, normalize sampled points into `[-1, 1]`, and implement this dispatch:

```ts
export async function sampleShape(source: ShapeSource, count: number, seed: number) {
  if (source === "dispersed") return createDispersedPoints(count, seed);
  if (source.type === "points") return resamplePointCloud(source.create(count), count, seed);
  if (source.type === "text") return sampleTextMask(source, count, seed);
  return sampleSvgMask(source, count, seed);
}
```

`sampleTextMask` waits for `document.fonts.ready`, renders the literal value with explicit tracking into a bounded offscreen canvas, and samples non-transparent pixels. `sampleSvgMask` loads the bundled same-origin SVG URL into an `Image`, draws it into an offscreen canvas, samples alpha, preserves holes, and rejects on load or tainted-canvas errors.

- [ ] **Step 4: Implement the V2 lightning generator and scene declarations**

Declare the exact sequence:

```ts
export const v2NebulaScenes = (brandMarkUrl: string): readonly NebulaScene[] => [
  { anchor: "#v2-main", shape: { type: "text", value: "SKÖPUNARVERK", font: "var(--font-sans)", weight: 760, tracking: 0.08 }, opacity: 0.88 },
  { anchor: "#blueprint", shape: "dispersed", flowSpeed: 0.8, opacity: 0.72 },
  { anchor: "#pipeline", shape: { type: "points", create: createLightningPoints }, scale: 0.72, opacity: 0.72 },
  { anchor: "#progress", shape: "dispersed", flowSpeed: 0.8, opacity: 0.62 },
  { anchor: "#v2-cta", shape: { type: "svg", src: brandMarkUrl, sampling: "fill-and-stroke" }, position: { x: 0.72, y: 0.5 }, scale: 0.62, opacity: 0.78 },
];
```

- [ ] **Step 5: Run both unit suites and verify they pass**

Run: `node --experimental-strip-types --test apps/landing/tests/nebula-timeline.test.mjs apps/landing/tests/nebula-shapes.test.mjs`

Expected: 5 tests pass, 0 fail.

- [ ] **Step 6: Commit deterministic shape generation**

```bash
git add apps/landing/tests/nebula-shapes.test.mjs apps/landing/app/components/nebula/shapeSamplers.ts apps/landing/app/v2/nebulaScenes.ts
git commit -m "feat: add reusable nebula shape samplers"
```

### Task 3: Particle rendering engine

**Files:**
- Modify: `apps/landing/tests/nebula-shapes.test.mjs`
- Create: `apps/landing/app/components/nebula/particleEngine.ts`

**Interfaces:**
- Consumes: normalized point clouds from Task 2.
- Produces: `chooseParticleBudget(width, height, quality): number`
- Produces: `createParticleEngine(canvas, options): ParticleEngine`
- Produces: `ParticleEngine.setScenes(pointClouds)` and `ParticleEngine.render(frame)`.

- [ ] **Step 1: Add a failing adaptive-budget test**

```js
import { chooseParticleBudget } from "../app/components/nebula/particleEngine.ts";

test("particle budgets scale by viewport and explicit quality", () => {
  assert.equal(chooseParticleBudget(390, 844, "auto"), 4_000);
  assert.equal(chooseParticleBudget(1024, 768, "auto"), 7_000);
  assert.equal(chooseParticleBudget(1920, 1080, "auto"), 14_000);
  assert.equal(chooseParticleBudget(1920, 1080, "low"), 4_000);
  assert.equal(chooseParticleBudget(390, 844, "high"), 14_000);
});
```

- [ ] **Step 2: Run the test and verify the missing-module failure**

Run: `node --experimental-strip-types --test apps/landing/tests/nebula-shapes.test.mjs`

Expected: FAIL because `particleEngine.ts` does not exist.

- [ ] **Step 3: Implement the public renderer contract and Canvas 2D fallback**

```ts
export type RenderFrame = Readonly<{
  time: number;
  progress: SceneProgress;
  reducedMotion: boolean;
  pointer: Readonly<{ x: number; y: number }>;
  opacity: number;
  flowSpeed: number;
}>;

export type ParticleEngine = {
  resize(width: number, height: number, dpr: number): void;
  setScenes(scenes: readonly (readonly NormalizedPoint[])[]): void;
  render(frame: RenderFrame): void;
  dispose(): void;
};
```

The Canvas 2D fallback interpolates the same normalized clouds, applies deterministic dispersed drift, batches points by colour, and disables continuous drift when reduced motion is enabled.

- [ ] **Step 4: Implement WebGL2 point sprites and context recovery**

Create one interleaved immutable seed buffer plus dynamic source/target buffers. The vertex shader performs smoothstep scene interpolation, per-particle delay, curved unravel offset, bounded pointer rotation, and slow dispersed flow. The fragment shader renders a bright core with radial falloff. Enable additive blending with `SRC_ALPHA, ONE`; cap DPR at `1.75`; delete shaders, programs, and buffers in `dispose()`.

`createParticleEngine` first requests `webgl2`. If unavailable, it returns the Canvas 2D implementation. Register `webglcontextlost` and `webglcontextrestored` handlers on the canvas; restoration recompiles the program and reuploads the latest scene clouds.

- [ ] **Step 5: Run unit suites, TypeScript compilation through the production build, and lint**

Run: `node --experimental-strip-types --test apps/landing/tests/nebula-timeline.test.mjs apps/landing/tests/nebula-shapes.test.mjs`

Expected: 6 tests pass, 0 fail.

Run: `pnpm --filter @skopunarverk/landing build`

Expected: build exits 0 without TypeScript or shader-module errors.

Run: `pnpm --filter @skopunarverk/landing lint`

Expected: lint exits 0 without warnings.

- [ ] **Step 6: Commit the renderer**

```bash
git add apps/landing/tests/nebula-shapes.test.mjs apps/landing/app/components/nebula/particleEngine.ts
git commit -m "feat: render adaptive nebula particles"
```

### Task 4: React component and V2 integration

**Files:**
- Modify: `apps/landing/tests/rendered-html.test.mjs`
- Modify: `apps/landing/package.json`
- Create: `apps/landing/app/components/nebula/NebulaField.tsx`
- Create: `apps/landing/app/components/nebula/nebula.module.css`
- Modify: `apps/landing/app/v2/page.tsx`
- Delete: `apps/landing/app/v2/MotionField.tsx`

**Interfaces:**
- Consumes: `v2NebulaScenes`, `sampleShape`, `resolveSceneProgress`, `createParticleEngine`, and the existing `createAnimationScheduler`.
- Produces: `<NebulaField scenes quality seed className />`.
- Defines privately: `initialiseNebulaField(options: { canvas: HTMLCanvasElement; scenes: readonly NebulaScene[]; seed: number; quality: ParticleQuality }): () => void`, which returns complete lifecycle cleanup.

- [ ] **Step 1: Add failing SSR integration expectations**

Update the V2 render test to assert real rendered output:

```js
assert.match(html, /data-nebula-field="true"/i);
assert.match(html, /id="v2-cta"/i);
assert.match(html, /aria-hidden="true"[^>]*data-nebula-field="true"|data-nebula-field="true"[^>]*aria-hidden="true"/i);
```

Update the component architecture test to read `NebulaField.tsx` instead of `MotionField.tsx`, then assert it uses `createAnimationScheduler`. Remove the obsolete `MotionField` expectation.

- [ ] **Step 2: Run the landing tests and verify the missing-nebula failure**

Run: `pnpm --filter @skopunarverk/landing test`

Expected: FAIL because `/v2` does not yet render `data-nebula-field` or `#v2-cta`.

- [ ] **Step 3: Implement the React lifecycle component**

The component renders semantic-free fallback markup on the server:

```tsx
export function NebulaField({ scenes, className, seed = 42, quality = "auto" }: NebulaFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return initialiseNebulaField({ canvas, scenes, seed, quality });
  }, [quality, scenes, seed]);

  return (
    <canvas
      ref={canvasRef}
      className={cn(styles.canvas, className)}
      data-nebula-field="true"
      aria-hidden="true"
    />
  );
}
```

Implementation requirements:

- Resolve and filter anchor elements after mount.
- Sample every valid scene to exactly the current particle budget.
- Re-sample on budget-breaking viewport breakpoint changes, not on every resize pixel.
- Compute absolute document-space anchor centres and update progress from the viewport centre.
- Use `createAnimationScheduler` for RAF, page visibility, reduced motion, and resize lifecycle.
- On SVG load failure, keep the dispersed cloud for the final scene and emit only one development warning.
- Remove every listener, observer, renderer resource, and pending async generation token during cleanup.

- [ ] **Step 4: Integrate into `/v2` and validate the real SVG route**

Import the canonical asset as a bundled URL and create scenes in the page module:

```tsx
import brandMarkUrl from "@skopunarverk/brand/mark.svg";
import { NebulaField } from "../components/nebula/NebulaField";
import { v2NebulaScenes } from "./nebulaScenes";

const nebulaScenes = v2NebulaScenes(brandMarkUrl);
```

Replace `<MotionField />` with `<NebulaField scenes={nebulaScenes} />`, add `id="v2-cta"` to the existing final CTA section, and remove `MotionField.tsx`. Keep asset normalization at this route boundary so `NebulaField` receives a plain URL string and remains unaware of brand assets.

- [ ] **Step 5: Make the package test command run every suite**

Set the landing test command to:

```json
"test": "pnpm run build && node --experimental-strip-types --test tests/*.test.mjs"
```

- [ ] **Step 6: Run focused and complete landing verification**

Run: `node --experimental-strip-types --test apps/landing/tests/nebula-timeline.test.mjs apps/landing/tests/nebula-shapes.test.mjs`

Expected: 6 tests pass, 0 fail.

Run: `pnpm --filter @skopunarverk/landing test`

Expected: production build succeeds and all landing tests pass.

Run: `pnpm --filter @skopunarverk/landing lint`

Expected: lint exits 0 without warnings.

- [ ] **Step 7: Commit the React integration**

```bash
git add apps/landing/app/components/nebula apps/landing/app/v2 apps/landing/tests apps/landing/package.json
git commit -m "feat: add scroll-driven nebula to v2"
```

### Task 5: Browser visual verification and final hardening

**Files:**
- Modify only files from Tasks 1–4 if a verified visual or runtime defect requires a fix.

**Interfaces:**
- Consumes: complete `/v2` integration.
- Produces: verified desktop, tablet, mobile, reverse-scroll, and reduced-motion behaviour.

- [ ] **Step 1: Start the landing development server**

Run: `pnpm --filter @skopunarverk/landing dev`

Expected: the server reports a local URL and remains running without startup errors.

- [ ] **Step 2: Verify desktop keyframes in a real browser**

At approximately 1440×900, capture the hero, `#blueprint`, `#pipeline`, `#progress`, and `#v2-cta`. Confirm the exact word is readable, the two dispersed states cover the viewport, the lightning silhouette is recognisable, and the final SVG preserves its outer and inner hexagonal geometry without obscuring copy.

- [ ] **Step 3: Verify scroll reversibility and console health**

Scroll from CTA back to the hero and confirm every transition reverses without popping or particle reshuffling. Check the browser console for shader compilation, context, image loading, tainted-canvas, hydration, and listener errors; accept zero errors attributable to this feature.

- [ ] **Step 4: Verify responsive and reduced-motion states**

Repeat at a tablet viewport and at 390px mobile width. Enable `prefers-reduced-motion: reduce` and confirm particles render a stable low-opacity nearest scene with no continuous flow, twinkle, or pointer response.

- [ ] **Step 5: Fix each observed defect with a regression test first**

For every defect, add the smallest unit or integration test that reproduces the wrong branch, run it to see the expected failure, implement the minimal correction, and rerun the relevant focused suite. Do not patch untested pure behaviour.

- [ ] **Step 6: Run fresh final verification**

Run: `pnpm --filter @skopunarverk/landing test`

Expected: build succeeds and all landing tests pass.

Run: `pnpm --filter @skopunarverk/landing lint`

Expected: lint exits 0 without warnings.

Run: `pnpm test`

Expected: every workspace test exits 0.

Run: `git diff --check`

Expected: no whitespace errors.

- [ ] **Step 7: Commit verified hardening if Step 5 changed files**

```bash
git add apps/landing/app/components/nebula apps/landing/app/v2 apps/landing/tests apps/landing/package.json
git commit -m "fix: harden nebula particle experience"
```
