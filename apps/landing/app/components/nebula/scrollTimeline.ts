import type { SceneProgress } from "./types";

export function smoothstep(value: number) {
  const progress = Math.min(1, Math.max(0, value));
  return progress * progress * (3 - 2 * progress);
}

export function resolveSceneProgress(
  centres: readonly number[],
  viewportCentre: number,
): SceneProgress {
  if (centres.length <= 1 || viewportCentre <= centres[0]) {
    return { from: 0, to: 0, progress: 0 };
  }

  const lastIndex = centres.length - 1;
  if (viewportCentre >= centres[lastIndex]) {
    return { from: lastIndex, to: lastIndex, progress: 0 };
  }

  for (let index = 0; index < lastIndex; index += 1) {
    const start = centres[index];
    const end = centres[index + 1];
    if (viewportCentre <= end) {
      const span = Math.max(1, end - start);
      return {
        from: index,
        to: index + 1,
        progress: smoothstep((viewportCentre - start) / span),
      };
    }
  }

  return { from: lastIndex, to: lastIndex, progress: 0 };
}

export function filterMeasuredScenes<T>(
  scenes: readonly T[],
  centres: readonly (number | null)[],
) {
  const filteredScenes: T[] = [];
  const filteredCentres: number[] = [];

  for (let index = 0; index < scenes.length; index += 1) {
    const centre = centres[index];
    if (centre == null || !Number.isFinite(centre)) continue;
    filteredScenes.push(scenes[index]);
    filteredCentres.push(centre);
  }

  return { scenes: filteredScenes, centres: filteredCentres };
}
