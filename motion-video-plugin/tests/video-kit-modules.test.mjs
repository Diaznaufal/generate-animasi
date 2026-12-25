import test from "node:test";
import assert from "node:assert/strict";
import { createTheme, mixHex } from "../motion-kit/theme.ts";
import { createSpec, soundCues } from "../motion-kit/spec-kit.mjs";
import { cleanWord, sceneWordFrame, wordFrame } from "../motion-kit/words.mjs";

const words = ["Lalu", "Qur'an,", "itu", "Lalu", "selesai."].map((text, i) => ({ text, start: i + 0.5, end: i + 0.9 }));

test("a word is found without case or punctuation, counted from a frame", () => {
  assert.equal(cleanWord("Qur'an,"), "quran");
  assert.equal(cleanWord("اللّٰه").length > 0, true);
  assert.equal(wordFrame(words, 30, "quran"), 45);
  assert.equal(wordFrame(words, 30, "lalu", { nth: 2 }), 105);
  assert.equal(wordFrame(words, 30, "lalu", { after: 60 }), 105);
  assert.equal(wordFrame(words, 30, "itu", { edge: "end" }), 87);
  assert.throws(() => wordFrame(words, 30, "hilang"), /"hilang" #1 is not spoken/);
});

const scenes = [{ id: "A", words: 3, first: "lalu" }, { id: "B", words: 2, first: "Lalu" }];

test("scenes overlap by the fade and end after the last word", () => {
  const spec = createSpec({ words, scenes });
  assert.deepEqual(spec.times, [{ id: "A", startFrame: 0, durationInFrames: 115, wordsFrom: 15 }, { id: "B", startFrame: 95, durationInFrames: 82, wordsFrom: 105 }]);
  assert.equal(spec.totalFrames, 177);
  assert.equal(spec.frame("B", "lalu"), 105);
  assert.equal(spec.pause(["A", "itu"], ["B", "lalu"]), 0.6);
});

test("a word belongs to one scene: not the end of the scene before, not the scene after", () => {
  const close = ["a", "ya", "ya", "b", "c"].map((text, i) => ({ text, start: i * 0.2 + (i > 2 ? 3 : 0), end: i * 0.2 + 0.1 + (i > 2 ? 3 : 0) }));
  const spec = createSpec({ words: close, scenes: [{ id: "A", words: 2, first: "a" }, { id: "B", words: 2, first: "ya" }, { id: "C", words: 1, first: "c" }] });
  assert.equal(spec.times[1].startFrame, 2);
  assert.equal(spec.frame("B", "ya"), 12);
  assert.equal(sceneWordFrame(close, 30, spec.times[1], "ya"), 12);
  assert.throws(() => spec.frame("A", "b"), /A: "b" #1 is spoken at local frame 108, outside this scene/);
});

test("a changed narration stops the build with the scene and the word", () => {
  assert.throws(() => createSpec({ words: words.slice(1), scenes }), /4 words, the scenes expect 5/);
  assert.throws(() => createSpec({ words, scenes: [scenes[0], { ...scenes[1], first: "itu" }] }), /B: word 4 is "Lalu", expected "itu"/);
});

test("camera keys are local, start before their word and stay in order", () => {
  const spec = createSpec({ words, scenes });
  assert.deepEqual(spec.cameraKeys("B", [["start", 0, 0, 1, 2, 1], ["selesai", 1, 0, 3, 4, 2], ["end", 0, 0, 5, 6, 3]]).map((key) => key.at), [0, 32, 82]);
  assert.throws(() => spec.cameraKeys("B", [["selesai", 1, 0, 0, 0, 1], ["lalu", 1, 0, 0, 0, 1]]), /"lalu" at 2 is not after the key at 32/);
  assert.throws(() => spec.cameraKeys("B", [["selesai", 1, 99, 0, 0, 1]]), /outside the scene/);
});

test("cues play in order", () => {
  assert.deepEqual(soundCues([["b", 9, 0.2], ["a", 3, 0.1]]), [{ name: "a", atFrame: 3, volume: 0.1 }, { name: "b", atFrame: 9, volume: 0.2 }]);
});

const base = Object.fromEntries([
  "color.background.primary", "color.background.secondary", "color.environment.ground", "color.environment.structure", "color.accent.primary",
  "color.accent.secondary", "color.surface.panel", "color.text.primary", "color.text.secondary", "color.character.outline", "color.character.skin",
  "color.architecture.wall", "color.architecture.roof", "color.architecture.floor", "color.data.series.1", "color.data.series.2", "color.data.series.3",
  "color.status.danger", "type.family.display", "type.family.body",
].map((key) => [key, key.startsWith("color") ? "#000000" : "Inter"]));
const sizes = Object.fromEntries(["stroke.width.character", "stroke.width.environment", "stroke.width.panel", "type.size.caption", "type.size.body",
  "type.size.title", "type.size.hero", "space.panel.padding", "space.panel.radius", "space.safe.top", "space.safe.side"].map((key) => [key, 4]));
const tokens = {
  tokens: { ...base, ...sizes },
  lightStates: { day: {}, night: { "color.background.primary": "#ffffff" }, gold: { "color.background.primary": "#ff0000" } },
  projectExtensions: { "color.prop.shirt": "#123456" },
};

test("the theme blends light by frame and exposes the video's prop colours", () => {
  const { getTheme, themeTimeline } = createTheme(tokens);
  assert.equal(getTheme("day").shirt, "#123456");
  assert.equal(getTheme("day").strokePanel, 4);
  const at = themeTimeline([{ light: "day" }, { light: "night", from: 100, blend: 30 }, { light: "gold", from: 200 }]);
  assert.deepEqual([99, 100, 115, 130, 199, 230].map((frame) => at(frame).sky), ["#000000", "#000000", "#808080", "#ffffff", "#ffffff", "#ff0000"]);
  assert.throws(() => themeTimeline([{ light: "day" }, { light: "night", from: 100 }, { light: "gold", from: 110 }]), /"gold" must start after "night" is complete/);
});

test("a missing token stops with its name, and a colour that can't be mixed is kept", () => {
  assert.throws(() => createTheme({ ...tokens, tokens: { ...base } }).getTheme("day"), /no "stroke.width.character"/);
  assert.equal(mixHex("rgba(0,0,0,0.5)", "#ffffff", 0.5), "rgba(0,0,0,0.5)");
});
