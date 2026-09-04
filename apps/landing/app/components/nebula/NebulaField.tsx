"use client";

import { useEffect, useRef } from "react";
import { createAnimationScheduler } from "../motion/animationScheduler";
import { cn } from "../../lib/cn";
import {
  chooseParticleBudget,
  createParticleEngine,
  type ParticleEngine,
} from "./particleEngine";
import { filterMeasuredScenes, resolveSceneProgress } from "./scrollTimeline";
import {
  createDispersedPoints,
  placePointCloud,
  sampleShape,
} from "./shapeSamplers";
import type {
  NebulaFieldProps,
  NebulaScene,
  NormalizedPoint,
  ParticleQuality,
} from "./types";
import styles from "./nebula.module.css";

type InitialiseOptions = Readonly<{
  canvas: HTMLCanvasElement;
  scenes: readonly NebulaScene[];
  seed: number;
  quality: ParticleQuality;
}>;

function mix(from: number | undefined, to: number | undefined, progress: number, fallback: number) {
  return (from ?? fallback) + ((to ?? fallback) - (from ?? fallback)) * progress;
}

function measureAnchors(scenes: readonly NebulaScene[]) {
  return scenes.map((scene) => {
    const element = document.querySelector(scene.anchor);
    if (!element) return null;
    const bounds = element.getBoundingClientRect();
    return window.scrollY + bounds.top + bounds.height / 2;
  });
}

function placeScene(
  points: readonly NormalizedPoint[],
  scene: NebulaScene,
  width: number,
  height: number,
) {
  if (scene.shape === "dispersed") return points.slice();
  const mobile = width < 768;
  const position = mobile
    ? (scene.mobilePosition ?? (scene.position ? { ...scene.position, x: 0.5 } : undefined))
    : scene.position;
  return placePointCloud(points, {
    width,
    height,
    position,
    scale: mobile ? (scene.mobileScale ?? scene.scale) : scene.scale,
  });
}

function warnSvgFallback(error: unknown) {
  if (process.env.NODE_ENV === "production") return;
  console.warn("NebulaField could not sample an SVG; using a dispersed fallback.", error);
}

function initialiseNebulaField({ canvas, scenes, seed, quality }: InitialiseOptions) {
  const engine: ParticleEngine = createParticleEngine(canvas, { seed });
  let measuredScenes: NebulaScene[] = [];
  let centres: number[] = [];
  let rawClouds: NormalizedPoint[][] = [];
  let particleBudget = 0;
  let generation = 0;
  let disposed = false;
  let warnedAboutSvg = false;
  let pointer = { x: 0, y: 0 };
  let reducedMotion = false;

  const applyPlacedClouds = () => {
    if (rawClouds.length !== measuredScenes.length) return;
    engine.setScenes(rawClouds.map((cloud, index) => (
      placeScene(cloud, measuredScenes[index], window.innerWidth, window.innerHeight)
    )));
  };

  const rebuildClouds = () => {
    const measured = filterMeasuredScenes(scenes, measureAnchors(scenes));
    measuredScenes = measured.scenes;
    centres = measured.centres;
    if (measuredScenes.length === 0) {
      rawClouds = [];
      engine.setScenes([]);
      return;
    }

    const nextBudget = chooseParticleBudget(window.innerWidth, window.innerHeight, quality);
    const scenesChanged = rawClouds.length !== measuredScenes.length;
    if (nextBudget === particleBudget && !scenesChanged) {
      applyPlacedClouds();
      return;
    }

    particleBudget = nextBudget;
    const currentGeneration = ++generation;
    Promise.all(measuredScenes.map(async (scene, index) => {
      try {
        return await sampleShape(scene.shape, particleBudget, seed + index * 10_007);
      } catch (error) {
        if (scene.shape !== "dispersed" && scene.shape.type === "svg" && !warnedAboutSvg) {
          warnedAboutSvg = true;
          warnSvgFallback(error);
        }
        return createDispersedPoints(particleBudget, seed + index * 10_007);
      }
    })).then((clouds) => {
      if (disposed || currentGeneration !== generation) return;
      rawClouds = clouds;
      applyPlacedClouds();
      render(performance.now(), reducedMotion);
    });
  };

  const resize = () => {
    engine.resize(window.innerWidth, window.innerHeight, window.devicePixelRatio || 1);
    rebuildClouds();
  };

  const render = (time = 0, nextReducedMotion = false) => {
    reducedMotion = nextReducedMotion;
    if (measuredScenes.length === 0 || centres.length === 0) return;
    const resolved = resolveSceneProgress(centres, window.scrollY + window.innerHeight / 2);
    const progress = reducedMotion
      ? {
          from: resolved.progress >= 0.5 ? resolved.to : resolved.from,
          to: resolved.progress >= 0.5 ? resolved.to : resolved.from,
          progress: 0,
        }
      : resolved;
    const fromScene = measuredScenes[progress.from];
    const toScene = measuredScenes[progress.to];
    const layerFor = (scene: NebulaScene | undefined) => (
      window.innerWidth < 768 ? (scene?.mobileLayer ?? scene?.layer) : scene?.layer
    );
    const foreground = layerFor(fromScene) === "foreground"
      || (layerFor(toScene) === "foreground" && progress.progress >= 0.55);
    canvas.dataset.nebulaLayer = foreground ? "foreground" : "background";
    engine.render({
      time,
      progress,
      reducedMotion,
      pointer: reducedMotion ? { x: 0, y: 0 } : pointer,
      opacity: mix(fromScene?.opacity, toScene?.opacity, progress.progress, 0.72),
      flowSpeed: reducedMotion ? 0 : mix(fromScene?.flowSpeed, toScene?.flowSpeed, progress.progress, 0.18),
    });
  };

  const onPointerMove = (event: PointerEvent) => {
    pointer = {
      x: event.clientX / window.innerWidth * 2 - 1,
      y: 1 - event.clientY / window.innerHeight * 2,
    };
  };
  const onPointerLeave = () => { pointer = { x: 0, y: 0 }; };
  const onScroll = () => render(performance.now(), reducedMotion);

  const disposeScheduler = createAnimationScheduler({
    render,
    resize,
    observe: canvas,
    viewportMargin: "100% 0px",
  });
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onPointerLeave);
  window.addEventListener("scroll", onScroll, { passive: true });

  return () => {
    disposed = true;
    generation += 1;
    disposeScheduler();
    window.removeEventListener("pointermove", onPointerMove);
    document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    window.removeEventListener("scroll", onScroll);
    engine.dispose();
  };
}

export function NebulaField({
  scenes,
  className,
  seed = 42,
  quality = "auto",
}: NebulaFieldProps) {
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
      data-nebula-layer="background"
      aria-hidden="true"
    />
  );
}
