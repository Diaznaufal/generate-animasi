export interface SpokenWord {
  text: string;
  start: number;
  end: number;
}
export interface WordQuery {
  /** Counted from 1. */
  nth?: number;
  /** Only words that start at this frame or later. */
  after?: number;
  edge?: "start" | "end";
}
export function cleanWord(text: string): string;
export function wordFrame(words: SpokenWord[], fps: number, word: string, query?: WordQuery): number;
export interface SceneTime {
  id: string;
  startFrame: number;
  durationInFrames: number;
  /** Frame of the scene's first word, written by spec-kit.mjs. */
  wordsFrom?: number;
}
export function sceneWordFrame(words: SpokenWord[], fps: number, scene: SceneTime, word: string, query?: Pick<WordQuery, "nth" | "edge">): number;
