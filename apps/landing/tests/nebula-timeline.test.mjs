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
