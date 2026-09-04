# V2 Nebula Particle Scroll Design

## Goal

Add a reusable React particle-field component to the `/v2` landing page that recreates the reference interaction pattern: particles begin in a recognizable shape, disperse into a flowing full-screen nebula as the page scrolls, and later assemble into new shapes. Existing user-facing copy, cards, navigation, and the voxel-world illustration remain present and unchanged.

## Reference Behaviour

The public GPT-6 Astra page exposes a scroll-cue configuration with three notable states: a formed cursor, a fully dispersed particle field, and a formed OpenAI knot. Its published parameters use smoothstep easing, a particle disperse value of `1`, a flow speed of `0.8`, an approximately `80vh` shape stage, and a maximum formed width of `576px`.

This implementation reproduces the behaviour and visual language, not OpenAI source code or branded assets. Sköpunarverk supplies its own text, lightning symbol, palette, and brand SVG.

## Scope

- Apply the effect only to `/v2`.
- Replace the existing lightweight `MotionField` star canvas with the new particle field.
- Keep `/` unchanged.
- Keep all `/v2` content and the `VoxelWorld` illustration unchanged.
- Add only non-visible anchor identifiers where the particle timeline needs them.
- Reuse the existing animation scheduler lifecycle for visibility and reduced-motion handling.
- Do not add Three.js or another rendering framework.

## Visual Timeline

The fixed particle canvas sits behind page content and follows the viewport for the whole `/v2` document. Scrolling upward runs the same interpolation in reverse.

1. **Hero — word formation**
   - Anchor: `#v2-main`.
   - Target: the exact text `SKÖPUNARVERK`, sampled after `document.fonts.ready`.
   - Layout: horizontally centred, occupying at most `min(82vw, 1120px)` and positioned near the vertical centre of the viewport.
   - Motion: gentle three-dimensional drift and pointer rotation while the text remains legible.

2. **World blueprint — dispersion**
   - Anchor: `#blueprint`.
   - Target: a full-viewport volumetric nebula rather than a discrete silhouette.
   - Motion: particles leave the word along deterministic curved trajectories, then continue through a slow curl-like flow field. The visual flow speed matches the reference value of `0.8`.

3. **Target pipeline — lightning formation**
   - Anchor: `#pipeline`.
   - Target: a custom lightning-bolt point shape that echoes the existing “一次雷击” content.
   - Layout: centred behind the section heading and pipeline grid, with opacity limited so text remains readable.
   - Motion: particles condense from the nebula into the bolt using smoothstep interpolation, retain subtle surface shimmer, and disperse again as the section leaves the viewport.

4. **Current progress — dispersion**
   - Anchor: `#progress`.
   - Target: full-viewport nebula.

5. **Final CTA — SVG formation**
   - Anchor: `#v2-cta`, added to the existing final CTA section.
   - Target: the canonical hexagonal Sköpunarverk SVG from `@skopunarverk/brand/mark.svg`.
   - Layout: positioned toward the right side of the CTA panel on wide screens and centred behind it on narrow screens.
   - Purpose: this is the visible acceptance case for the generic SVG sampler. The final image must preserve both the outer hexagon and inner cut-out geometry.

## Public React API

The page consumes one declarative component. The scroll scene list is data, so future pages can reuse the same renderer without embedding route-specific logic in the engine.

```ts
type TextShapeSource = {
  type: "text";
  value: string;
  font: string;
  weight?: number;
  tracking?: number;
};

type SvgShapeSource = {
  type: "svg";
  src: string;
  sampling?: "fill-and-stroke" | "stroke";
};

type PointShapeSource = {
  type: "points";
  create: (count: number) => readonly NormalizedPoint[];
};

type NebulaScene = {
  anchor: string;
  shape: TextShapeSource | SvgShapeSource | PointShapeSource | "dispersed";
  position?: { x: number; y: number };
  scale?: number;
  opacity?: number;
  flowSpeed?: number;
};

type NebulaFieldProps = {
  scenes: readonly NebulaScene[];
  className?: string;
  seed?: number;
  quality?: "auto" | "low" | "high";
};
```

The primary API is declarative. A small imperative handle may expose `form(sceneIndex)` and `disperse()` for Storybook-like demos or future button-triggered interactions, but `/v2` does not depend on it.

## Module Boundaries

- `NebulaField.tsx`: the only public React component; owns the canvas, resource lifecycle, scroll listeners, pointer input, accessibility fallback, and renderer selection.
- `particleEngine.ts`: owns WebGL2 setup, buffers, shaders, adaptive particle count, frame rendering, and disposal. It contains no React or DOM querying.
- `shapeSamplers.ts`: converts text, SVG, and custom point generators into deterministic normalized point clouds. SVG parsing uses an image/canvas rasterization path so fills, strokes, holes, and gradients are sampled consistently.
- `scrollTimeline.ts`: maps anchor rectangles and viewport position to the two adjacent scenes plus eased interpolation progress. It contains pure functions suitable for unit tests.
- `nebulaScenes.ts`: `/v2`-specific scene configuration and the custom lightning point generator.
- `nebula.module.css`: canvas stacking, opacity, masks, and reduced-motion presentation.

## Rendering Model

- Use a fixed, full-viewport `<canvas aria-hidden="true">` below all semantic content.
- Prefer WebGL2 point sprites with additive alpha blending. Vertex attributes include deterministic seed, source position, target position, size, depth, colour band, and phase.
- Use a capped device-pixel ratio of `1.75` to avoid excessive fill cost on high-density displays.
- Auto quality targets approximately 14,000 particles on desktop, 7,000 on tablet, and 4,000 on small mobile viewports. A simple moving frame-time average may step quality down once if sustained rendering exceeds the frame budget.
- Use deterministic seeded variation so resize and reverse scrolling do not reshuffle particles.
- Use smoothstep for scene interpolation. A small per-particle delay and curved offset produce the “unravelling/reassembly” feel without breaking the overall scroll lock.
- Render bright white cores with cyan, violet, magenta, and occasional warm-gold fringes drawn from existing V2 tokens.
- Use fragment-shader point falloff for bloom-like halos; no post-processing pipeline or external shader library is required.

## Scroll and Input Behaviour

- Passive `scroll` and `resize` listeners only update cached measurements and target progress.
- Rendering reads the cached target in `requestAnimationFrame`; events never draw directly.
- Scene progress is derived from each anchor’s document-space centre and the viewport centre, avoiding fragile hard-coded page offsets.
- Pointer movement adds a small bounded rotation/parallax effect on fine-pointer devices only.
- The existing scheduler pauses animation when the document is hidden and when the canvas is outside the relevant document range.
- Scroll reversal is mathematically reversible because every frame is calculated from absolute document progress rather than accumulated state.

## Shape Sampling

### Text

Wait for `document.fonts.ready`, render text into an offscreen 2D canvas using the site sans stack, and sample opaque pixels with stratified jitter. Preserve `Ö` by rendering the literal Unicode string rather than constructing glyph outlines manually.

### SVG

Load the imported SVG URL, draw it into an offscreen canvas at a bounded sampling resolution, and sample its resulting alpha mask. Use `crossOrigin="anonymous"` and fail closed if the canvas becomes tainted. The canonical brand SVG is same-origin after bundling, so the normal path remains origin-safe.

### Custom points

The lightning generator returns two-dimensional normalized points distributed across a thick bolt polygon, plus a smaller population along its edges for a crisp silhouette.

All samplers return exactly the requested particle count. If a source contains fewer eligible pixels than requested, deterministic resampling with bounded jitter fills the remainder.

## Failure and Fallback Behaviour

- If WebGL2 is unavailable or context creation fails, render a low-density Canvas 2D field that supports the same scene timeline without glow-heavy effects.
- If the SVG cannot load, remain in the preceding dispersed state and report one development-only console warning; the page content remains fully usable.
- On `webglcontextlost`, stop animation and prevent the browser default. On `webglcontextrestored`, rebuild buffers and resume from current scroll progress.
- If an anchor is missing, skip that scene and continue with the remaining valid scenes.
- Before JavaScript initialises, all semantic content is visible and no element depends on the canvas for meaning.

## Accessibility and Motion Reduction

- The canvas is decorative and hidden from assistive technology.
- With `prefers-reduced-motion: reduce`, disable continuous flow, pointer response, twinkling, and delayed particle travel. Render one stable low-opacity state chosen from the nearest scene.
- Keyboard interaction and focus order remain unchanged.
- Particle opacity is capped behind body copy, and existing panels retain their current backgrounds to protect contrast.

## Testing and Acceptance

### Automated

- Unit-test smoothstep, anchor interpolation, clamping, scene reversal, and missing-anchor filtering.
- Unit-test deterministic text/point resampling helpers independently of WebGL.
- Verify that the React component accepts text, SVG, custom points, and dispersed scenes.
- Extend rendered HTML/source-contract tests to confirm `/v2` includes the new component and `#v2-cta`, `/` remains unchanged, and the old `MotionField` is no longer mounted.
- Build and lint the landing app.

### Visual

Check desktop, tablet, and 390px mobile widths in a real browser:

- Hero particles clearly read `SKÖPUNARVERK`.
- The word disperses continuously into a full-screen nebula while entering “世界蓝图”.
- The nebula reforms into a lightning bolt around “运行链路”.
- The field disperses around “当前进展”.
- The final CTA visibly reforms into both nested hexagonal structures from the canonical SVG.
- Reverse scrolling retraces every transition without jumps.
- No horizontal overflow, console errors, focus regressions, or unreadable copy.
- Reduced-motion mode is stable and non-continuous.

## Out of Scope

- Applying the effect to `/`.
- Removing or redesigning existing V2 content.
- Copying OpenAI JavaScript, shaders, particle data, or branded shapes.
- Authoring a particle editor or user-facing configuration UI.
- Persisting particle state between navigations.
