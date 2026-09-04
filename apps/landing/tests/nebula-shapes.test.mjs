import assert from "node:assert/strict";
import test from "node:test";
import { chooseParticleBudget } from "../app/components/nebula/particleEngine.ts";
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

test("particle budgets scale by viewport and explicit quality", () => {
  assert.equal(chooseParticleBudget(390, 844, "auto"), 4_000);
  assert.equal(chooseParticleBudget(1024, 768, "auto"), 7_000);
  assert.equal(chooseParticleBudget(1920, 1080, "auto"), 14_000);
  assert.equal(chooseParticleBudget(1920, 1080, "low"), 4_000);
  assert.equal(chooseParticleBudget(390, 844, "high"), 14_000);
});
