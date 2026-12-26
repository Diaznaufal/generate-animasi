import spec from "../.motion/production-spec.json";
import words from "../public/audio/narration-words.json";
import { createTiming } from "./kit/timing";
import type { DepthKey } from "./kit/cinema/DepthStage";
import type { SceneLighting } from "./kit/cinema/Cinema";

export const { at, sceneClock, sceneKeys, pop, ramp, stride } = createTiming(spec, words);

export type SpecScene = (typeof spec.scenes)[number];

export const sceneSpec = (id: string): SpecScene => {
  const found = spec.scenes.find((s) => s.id === id);
  if (!found) throw new Error(`Unknown scene ${id}`);
  return found;
};

export const depthKeys = (id: string): DepthKey[] => sceneSpec(id).cameraKeys as DepthKey[];

export const sceneLighting = (id: string): SceneLighting => {
  const l = sceneSpec(id).lighting;
  return {
    mood: l.mood as SceneLighting["mood"],
    beats: l.beats as SceneLighting["beats"],
    lights: l.lights as SceneLighting["lights"],
    rays: l.rays as SceneLighting["rays"],
  };
};
