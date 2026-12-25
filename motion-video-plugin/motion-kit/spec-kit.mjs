// Shared part of a video's scripts/build-spec.mjs: turns scenes, camera keys and sound cues that are written as
// spoken words into frames. The video's own script holds only its content.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { cleanWord, sceneWordFrame, wordFrame } from "./words.mjs";

const round2 = (value) => Math.round(value * 100) / 100;

/** Length of an audio file in seconds, from ffprobe. */
export function audioSeconds(file) {
  return Number(execFileSync(process.env.FFPROBE_BIN || "ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file], { encoding: "utf8" }));
}

/**
 * @param words narration-words.json
 * @param scenes [{ id, words, first }] in order: how many words each scene speaks, and its first word as a check
 * @param fps, overlap (fade length), lead (frames a scene starts before its first word), hold (frames after the last word),
 *        keyLead (frames a camera key arrives before its word)
 */
export function createSpec({ words, scenes, fps = 30, overlap = 20, lead = 10, hold = 30, keyLead = 8 }) {
  const count = scenes.reduce((sum, scene) => sum + scene.words, 0);
  if (count !== words.length) throw new Error(`the narration has ${words.length} words, the scenes expect ${count}`);
  let index = 0;
  const firsts = scenes.map((scene) => {
    const word = words[index];
    if (cleanWord(word.text) !== cleanWord(scene.first)) throw new Error(`${scene.id}: word ${index + 1} is "${word.text}", expected "${scene.first}"`);
    index += scene.words;
    return word.start;
  });
  const totalFrames = Math.ceil(words.at(-1).end * fps) + hold;
  const starts = firsts.map((start, i) => (i === 0 ? 0 : Math.max(0, Math.floor(start * fps) - lead)));
  const times = scenes.map(({ id }, i) => {
    const end = i === scenes.length - 1 ? totalFrames : starts[i + 1] + overlap;
    return { id, startFrame: starts[i], durationInFrames: end - starts[i], wordsFrom: Math.round(firsts[i] * fps) };
  });

  const sceneIndex = (id) => {
    const i = scenes.findIndex((scene) => scene.id === id);
    if (i < 0) throw new Error(`unknown scene ${id}`);
    return i;
  };

  /** Absolute frame of the nth `word` in scene `id`. */
  const frame = (id, word, nth = 1, edge = "start") => sceneWordFrame(words, fps, times[sceneIndex(id)], word, { nth, edge });

  /** Camera keys, local to the scene. Each is [word | "start" | "end", nth, offset, cx, cy, zoom]. */
  const cameraKeys = (id, keys) => {
    const { startFrame, durationInFrames } = times[sceneIndex(id)];
    let previous = -1;
    return keys.map(([word, nth, offset, cx, cy, zoom]) => {
      const at = word === "start" ? 0 : word === "end" ? durationInFrames : frame(id, word, nth) - startFrame - keyLead + offset;
      if (at < 0 || at > durationInFrames) throw new Error(`${id}: camera key "${word}" is at ${at}, outside the scene (0 to ${durationInFrames})`);
      if (at <= previous) throw new Error(`${id}: camera key "${word}" at ${at} is not after the key at ${previous}`);
      previous = at;
      return { at, cx, cy, zoom };
    });
  };

  // Below, a word is given as [scene id, word, nth].
  const seconds = ([id, word, nth = 1], edge = "start") => wordFrame(words, 1000, word, { nth, edge, after: firsts[sceneIndex(id)] * 1000 }) / 1000;
  /** Silence in seconds between the end of one word and the start of another. */
  const pause = (from, to) => round2(seconds(to) - seconds(from, "end"));

  return { fps, overlap, totalFrames, times, frame, cameraKeys, seconds: (at) => round2(seconds(at)), pause };
}

/** Cues in play order. Each is [sound, frame, volume]. */
export const soundCues = (cues) => cues.map(([name, atFrame, volume]) => ({ name, atFrame, volume })).sort((a, b) => a.atFrame - b.atFrame);

/** Length in frames of each sound the cues use, read from public/sfx/. */
export function soundFrames(project, cues, fps = 30) {
  const names = [...new Set(cues.map((cue) => cue.name))].sort();
  return Object.fromEntries(names.map((name) => [name, Math.ceil(audioSeconds(path.join(project, `public/sfx/${name}.mp3`)) * fps)]));
}

export const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));
export const writeJson = (file, data) => writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
