import type React from "react";
import { Easing, interpolate } from "remotion";
import spec from "../.motion/production-spec.json";
import words from "../public/audio/narration-words.json";
import type { DepthKey, Anchor } from "./components/cinema/DepthStage";
import type { CineScene } from "./components/cinema/Cinema";

type Lighting = React.ComponentProps<typeof CineScene>["lighting"];

const FPS = spec.composition.fps;

/** Frame a spoken word starts (from narration-words.json). */
export const at = (word: string, nth = 1): number => {
  const target = word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  let seen = 0;
  for (const w of words) {
    const clean = w.text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
    if (clean === target) {
      seen += 1;
      if (seen === nth) return Math.round(w.start * FPS);
    }
  }
  return 0;
};

export interface SceneData {
  id: string;
  startFrame: number;
  durationInFrames: number;
  anchor: Anchor;
  cameraKeys: DepthKey[];
  drift: number;
  impacts: number[];
  lighting: Lighting;
}

export const sceneSpec = (id: string): SceneData => {
  const found = spec.scenes.find((s) => s.id === id);
  if (!found) throw new Error(`Unknown scene id: ${id}`);
  return {
    id: found.id,
    startFrame: found.startFrame,
    durationInFrames: found.durationInFrames,
    anchor: found.anchor,
    cameraKeys: found.cameraKeys as DepthKey[],
    drift: found.drift ?? 0,
    impacts: found.impacts ?? [],
    lighting: found.lighting as unknown as Lighting,
  };
};

export const ramp = (frame: number, from: number, len = 18): number =>
  interpolate(frame, [from, from + len], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.67, 1),
  });

export const pop = (frame: number, from: number, len = 16): number =>
  interpolate(frame, [from, from + len], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1.25, 0.36, 1),
  });
