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
