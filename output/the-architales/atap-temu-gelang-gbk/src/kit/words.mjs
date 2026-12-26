// Finds when a word is spoken. The scenes (timing.ts) and the spec builder (spec-kit.mjs) both use this file, so
// the same lookup always gives the same frame.

/** Lower case, letters and digits only: "Qur'an," and "quran" are the same word. */
export const cleanWord = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

/**
 * Frame where the nth (from 1) spoken `word` starts or ends, counting words that start at `after` (a frame) or later.
 * @param {{text: string, start: number, end: number}[]} words narration-words.json, in seconds
 */
export function wordFrame(words, fps, word, { nth = 1, after = 0, edge = "start" } = {}) {
  const wanted = cleanWord(word);
  const hit = words.filter((item) => item.start * fps >= after - 0.5 && cleanWord(item.text) === wanted)[nth - 1];
  if (!hit) throw new Error(`"${word}" #${nth} is not spoken after frame ${after} (narration-words.json)`);
  return Math.round(hit[edge] * fps);
}

/**
 * `wordFrame` inside one scene: counts from the scene's first word (`wordsFrom`), so the last words of the scene
 * before it, which play while this one fades in, are never matched. Throws when the word comes after the scene.
 */
export function sceneWordFrame(words, fps, scene, word, { nth = 1, edge = "start" } = {}) {
  const at = wordFrame(words, fps, word, { nth, edge, after: scene.wordsFrom ?? scene.startFrame });
  const local = at - scene.startFrame;
  if (local > scene.durationInFrames) throw new Error(`${scene.id}: "${word}" #${nth} is spoken at local frame ${local}, outside this scene`);
  return at;
}
