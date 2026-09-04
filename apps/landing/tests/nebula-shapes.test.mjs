import assert from "node:assert/strict";
import test from "node:test";
import { chooseParticleBudget } from "../app/components/nebula/particleEngine.ts";
import { placePointCloud, resamplePointCloud } from "../app/components/nebula/shapeSamplers.ts";
import { createLightningPoints, v2NebulaScenes } from "../app/v2/nebulaScenes.ts";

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

test("the lightning scene remains visible above cards on mobile", () => {
  const lightning = v2NebulaScenes("/brand-mark.svg")[2];
  assert.equal(lightning.mobileLayer, "foreground");
  assert.ok(lightning.mobilePosition.x > 0.7);
  assert.ok(lightning.mobileScale < lightning.scale);
});

test("particle budgets scale by viewport and explicit quality", () => {
  assert.equal(chooseParticleBudget(390, 844, "auto"), 4_000);
  assert.equal(chooseParticleBudget(1024, 768, "auto"), 7_000);
  assert.equal(chooseParticleBudget(1920, 1080, "auto"), 14_000);
  assert.equal(chooseParticleBudget(1920, 1080, "low"), 4_000);
  assert.equal(chooseParticleBudget(390, 844, "high"), 14_000);
});

test("shape placement preserves pixel aspect and fits narrow viewports", () => {
  const source = [{ x: -2, y: -0.5 }, { x: 2, y: 0.5 }];
  const placed = placePointCloud(source, {
    width: 390,
    height: 844,
    position: { x: 0.5, y: 0.5 },
    scale: 1,
  });
  const pixelWidth = (placed[1].x - placed[0].x) * 390;
  const pixelHeight = (placed[1].y - placed[0].y) * 844;
  assert.ok(Math.abs(pixelWidth / pixelHeight - 4) < 0.0001);
  assert.ok(placed.every(({ x, y }) => Math.abs(x) <= 0.92 && Math.abs(y) <= 0.92));
});

test("the final SVG scene opts into foreground presentation", () => {
  const scenes = v2NebulaScenes("/brand-mark.svg");
  const finalScene = scenes.at(-1);
  assert.equal(finalScene?.shape.type, "svg");
  assert.equal(finalScene?.layer, "foreground");
  assert.ok(finalScene?.mobilePosition.y < 0.2);
  assert.ok(finalScene?.mobileScale < finalScene?.scale);
});

test("the hero wordmark occupies the clear band above the headline", () => {
  const [hero] = v2NebulaScenes("/brand-mark.svg");
  assert.equal(hero.shape.type, "text");
  assert.equal(hero.shape.value, "SKÖPUNARVERK");
  assert.ok(hero.position.y < 0.2);
  assert.ok(hero.scale <= 0.35);
});
