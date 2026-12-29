import { spring } from "remotion";
import { ease, type ShotKey } from "./Camera";
import { sceneWordFrame, wordFrame, type SceneTime, type SpokenWord } from "./words.mjs";

export interface TimingSpec {
  composition: { fps: number };
  scenes: (SceneTime & { cameraKeys: ShotKey[] })[];
}

/** Word and scene times of one video, read from its spec and narration-words.json. Used in src/timing.ts. */
export const createTiming = (spec: TimingSpec, words: SpokenWord[]) => {
  const { fps } = spec.composition;

  const scene = (id: string) => {
    const found = spec.scenes.find((item) => item.id === id);
    if (!found) throw new Error(`Unknown scene ${id}`);
    return found;
  };

  /** Absolute frame where the nth spoken `word` starts (or ends). */
  const at = (word: string, nth = 1, edge: "start" | "end" = "start", afterFrame = 0) =>
    wordFrame(words, fps, word, { nth, edge, after: afterFrame });

  /** A scene's local clock. `word` throws when the word is not spoken inside this scene. */
  const sceneClock = (id: string) => {
    const found = scene(id);
    return {
      start: found.startFrame,
      duration: found.durationInFrames,
      word: (word: string, nth = 1, edge: "start" | "end" = "start") => sceneWordFrame(words, fps, found, word, { nth, edge }) - found.startFrame,
    };
  };

  return {
    at,
    sceneClock,
    sceneKeys: (id: string): ShotKey[] => scene(id).cameraKeys,
    /** Springy 0..1 entrance that starts at frame `start`. */
    pop: (frame: number, start: number) => (frame < start ? 0 : spring({ frame: frame - start, fps, config: { damping: 11, stiffness: 150, mass: 0.7 } })),
    /** 0..1 over `len` frames from frame `from`. */
    ramp: (frame: number, from: number, len = 18) => ease(frame, [from, from + len], [0, 1]),
    /** Walk cycle: leg swing in degrees, only while `on` is between 0 and 1. */
    stride: (frame: number, on: number) => (on > 0 && on < 1 ? Math.sin(frame / 3) * 24 : 0),
  };
};
