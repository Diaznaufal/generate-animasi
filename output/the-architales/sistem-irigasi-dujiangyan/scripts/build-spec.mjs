// Builds .motion/production-spec.json and src/sfx-durations.json from measured Edge-TTS word timings.
// Run from the project folder: node scripts/build-spec.mjs
import path from "node:path";
import { fileURLToPath } from "node:url";
import { audioSeconds, createSpec, readJson, soundCues, soundFrames, writeJson } from "../src/kit/spec-kit.mjs";

const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const words = readJson(path.join(PROJECT, "public/audio/narration-words.json"));
const manifest = readJson(path.join(PROJECT, ".motion/audio-manifest.json"));

const FPS = 30;
const OVERLAP_FADE = 12;
const OVERLAP_IRIS = 18;

// Total frames = audioDurationFrames + 24 buffer (<= 1800 frames / 60s hard limit).
const lastWordEndFrame = Math.ceil(words.at(-1).end * FPS);
const hold = Math.max(24, manifest.narration.recommendedFrames - lastWordEndFrame);

const specTools = createSpec({
  words,
  fps: FPS,
  overlap: 0,
  lead: 6,
  hold,
  keyLead: 4,
  scenes: [
    { id: "S01_Hook_SungaiTanpaBendungan", words: 16, first: "Di" },
    { id: "S02_Skala_Dujiangyan256SM", words: 25, first: "Inilah" },
    { id: "S03_Ancaman_BanjirLumpur", words: 19, first: "Dulu" },
    { id: "S04_Rahasia_LiBingYuzuiFeishayan", words: 36, first: "Rahasianya" },
    { id: "S05_Warisan_ChengduUNESCO", words: 26, first: "Tetap" },
  ],
});

const { times, frame, totalFrames } = specTools;

// Adjust per-scene durations for differing transition overlaps (cut=0, fade=12, iris=18, light-leak=0).
times[0].durationInFrames = times[1].startFrame - times[0].startFrame; // cut
times[1].durationInFrames = times[2].startFrame - times[1].startFrame + OVERLAP_FADE; // fade
times[2].durationInFrames = times[3].startFrame - times[2].startFrame + OVERLAP_IRIS; // iris
times[3].durationInFrames = times[4].startFrame - times[3].startFrame; // light-leak adds 0 overlap
times[4].durationInFrames = totalFrames - times[4].startFrame;

const sec = (f) => Number((f / FPS).toFixed(2));
const sceneEnd = (i) => times[i].startFrame + times[i].durationInFrames;

// Word-synced shot cuts (beat minus 4 frames).
const s01Cut = frame("S01_Hook_SungaiTanpaBendungan", "mengairi") - 4;
const s02Cut = frame("S02_Skala_Dujiangyan256SM", "Tanggul") - 4;
const s03Cut = frame("S03_Ancaman_BanjirLumpur", "Menutup") - 4;
const s04CutB = frame("S04_Rahasia_LiBingYuzuiFeishayan", "Insinyur") - 4;
const s04CutC = frame("S04_Rahasia_LiBingYuzuiFeishayan", "Saat") - 4;
const s04CutD = frame("S04_Rahasia_LiBingYuzuiFeishayan", "banjir") - 8;
const s05Cut = frame("S05_Warisan_ChengduUNESCO", "Sungai") - 4;

const cues = soundCues([
  // S01 (4 cues)
  ["minjiang-rush-loop", 0, 0.06],
  ["water-split-swell", frame("S01_Hook_SungaiTanpaBendungan", "banjir") - 4, 0.16],
  ["whoosh", s01Cut, 0.16],
  ["ding", frame("S01_Hook_SungaiTanpaBendungan", "bendungan") - 6, 0.3],
  // S02 (6 cues)
  ["whoosh", times[1].startFrame + 2, 0.16],
  ["ping", frame("S02_Skala_Dujiangyan256SM", "Sichuan"), 0.3],
  ["whoosh", s02Cut, 0.17],
  ["water-split-swell", frame("S02_Skala_Dujiangyan256SM", "sungai") - 2, 0.15],
  ["slide", frame("S02_Skala_Dujiangyan256SM", "celah") - 2, 0.15],
  ["tap", frame("S02_Skala_Dujiangyan256SM", "meter") - 4, 0.29],
  // S03 (5 cues)
  ["flood-rain-loop", times[2].startFrame + 2, 0.08],
  ["flood-wave-surge", frame("S03_Ancaman_BanjirLumpur", "menenggelamkan") - 2, 0.17],
  ["whoosh", s03Cut, 0.17],
  ["gravel-pile-rumble", frame("S03_Ancaman_BanjirLumpur", "tembok") - 2, 0.16],
  ["crack", frame("S03_Ancaman_BanjirLumpur", "menumpuk") - 4, 0.34],
  // S04 (10 cues)
  ["whoosh", times[3].startFrame + 4, 0.16],
  ["splash", frame("S04_Rahasia_LiBingYuzuiFeishayan", "berbibir") - 2, 0.15],
  ["whoosh", s04CutB, 0.17],
  ["tap", frame("S04_Rahasia_LiBingYuzuiFeishayan", "Li"), 0.27],
  ["zhulong-basket-drop", frame("S04_Rahasia_LiBingYuzuiFeishayan", "tanggul") - 2, 0.31],
  ["whoosh", s04CutC, 0.16],
  ["tick", frame("S04_Rahasia_LiBingYuzuiFeishayan", "enam") - 2, 0.3],
  ["whoosh", s04CutD, 0.17],
  ["vortex-gravel-flush", frame("S04_Rahasia_LiBingYuzuiFeishayan", "pusaran") - 2, 0.18],
  ["ding", frame("S04_Rahasia_LiBingYuzuiFeishayan", "pelimpah") - 4, 0.34],
  // S05 (5 cues)
  ["warm-swell", times[4].startFrame + 3, 0.17],
  ["canal-calm-loop", times[4].startFrame + 28, 0.04],
  ["wood-step-gentle", frame("S05_Warisan_ChengduUNESCO", "mengairi") - 2, 0.14],
  ["ding", frame("S05_Warisan_ChengduUNESCO", "UNESCO") - 2, 0.31],
  ["warm-swell", frame("S05_Warisan_ChengduUNESCO", "Indonesia"), 0.17],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Sistem Irigasi Dujiangyan — Pengendali Banjir Tanpa Tembok Bendungan Sejak 256 SM",
  version: "1.0.0",
  channel: "the-architales",
  format: "kisah-sejarah",
  staging: "pov-3d",
  fps: FPS,
  composition: {
    id: "SistemIrigasiDujiangyan",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "THE ARCHITALES",
    title: "Sistem Irigasi Dujiangyan",
  },
  style: {
    selectionPath: ".motion/style-selection.yaml",
    directionPath: ".motion/style-direction.md",
    tokensPath: ".motion/style-tokens.json",
    motionPackage: "explorer-2-5d",
  },
  requiredRemotionSkills: [
    "remotion-best-practices",
    "remotion-markup",
    "remotion-captions",
    "remotion-render",
  ],
  audio: {
    narration: {
      file: "public/audio/narration.mp3",
      wordTimings: "public/audio/narration-words.json",
      manifest: ".motion/audio-manifest.json",
      durationSeconds: manifest.narration.audioDurationSeconds,
      durationFrames: manifest.narration.audioDurationFrames,
      startFrame: 0,
      volume: 1,
      engine: "edge-tts id-ID-ArdiNeural (rate +0%)",
      wordTimingMethod: manifest.narration.wordTimingMethod,
    },
    music: {
      file: "public/sfx/bed.mp3",
      volume: 0.2,
    },
    sfxDir: "public/sfx",
    sfxGenerator: "scripts/make-bed.py",
  },
  captions: {
    maxWordsPerGroup: 2,
    mergeWordsUpToChars: 3,
    centerY: 1344,
    switchOn: "spoken word start",
    stripPunctuation: true,
    replacements: [
      { words: ["dua", "ratus", "lima", "puluh", "enam", "sebelum", "Masehi"], text: "256 SM" },
      { words: ["dua", "puluh", "meter"], text: "20 meter" },
      { words: ["enam", "puluh", "persen"], text: "60%" },
      { words: ["enam", "ratus", "ribu", "hektar"], text: "600.000 hektar" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "map-room-walls-and-baopingkou-cliffs", layers: ["plaster", "stone"] },
      { target: "levee-paths-dry-soil-and-river-gravel", layers: ["patches", "sand"] },
      { target: "map-desk-canal-bridge-and-bamboo-stakes", layers: ["wood", "woodV"] },
      { target: "desk-cloth-and-levee-work-cloth", layers: ["fabric"] },
      { target: "lidui-hill-foliage-and-bank-grass", layers: ["leaf", "grass"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookSungaiTanpaBendungan.tsx",
      beat: "Beat 1 — Inversion Hook",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:minjiang-yuzui-valley-3d",
        "new:open-river-no-dam-callout-3d",
        "kit:Person(modern-visitor)",
      ],
      light: "warm",
      cameraPreset: "none",
      objectMotionPresets: ["spring-pop", "puppet-sway", "pulse-ripple"],
      cameraKeys: [],
      shots: [
        {
          id: "S01a",
          start: sec(times[0].startFrame),
          end: sec(s01Cut),
          drift: 2.0,
          focus: 24,
          dof: 0.16,
          keys: [
            { at: times[0].startFrame, pos: [-4.2, 4.7, -20.0], target: [1.2, 2.8, 4.0], ease: "glide" },
            { at: s01Cut, pos: [-2.8, 4.9, -15.6], target: [1.2, 2.9, 5.5], ease: "settle" },
          ],
        },
        {
          id: "S01b",
          start: sec(s01Cut),
          end: sec(sceneEnd(0)),
          drift: 1.6,
          focus: 25,
          dof: 0.16,
          keys: [
            { at: s01Cut, pos: [12.5, 9.2, -12.0], target: [0.0, 2.2, 10.0], ease: "glide" },
            { at: sceneEnd(0), pos: [9.6, 8.6, -8.8], target: [0.0, 2.4, 11.5], ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "cut",
        reason: "Potong langsung pada ketukan dari paradoks sungai tanpa bendungan ke meja peta Sichuan 256 SM di S02.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "day" },
          { at: Math.max(10, s01Cut - times[0].startFrame), mood: "aha" },
        ],
        lights: [
          { x: 540, y: 230, radius: 340, color: "#FFE2A8", kind: "glow", source: "sunlight over Sungai Min and Yuzui levee" },
          { x: 560, y: 310, radius: 280, color: "#BCE6EA", kind: "glow", source: "split river shimmer at Yuzui nose" },
        ],
        rays: [
          { x: 540, y: 210, angle: 102, length: 1360, spread: 28, count: 5, color: "#FFE2A8", intensity: 0.32, source: "daylight Sichuan valley sun rays" },
        ],
        beats: [
          { at: Math.max(10, s01Cut - times[0].startFrame + 4), kind: "sweep", color: "#BCE6EA", length: 16 },
        ],
      },
      drift: 2.0,
      impacts: [],
      ambient: ["clouds drift over Sichuan mountains", "Min River current splits cleanly around Yuzui", "bank grass sways in valley breeze"],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02SkalaDujiangyan256SM.tsx",
      beat: "Beat 2 — Peta Sichuan 256 SM & Skala Celah Baopingkou 20 m",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:sichuan-dujiangyan-map-table-3d",
        "new:baopingkou-cliff-scale-20m-3d",
        "kit:Person(qin-pekerja-256sm)",
      ],
      light: "warm",
      cameraPreset: "none",
      objectMotionPresets: ["spring-pop", "staggered-cascade", "puppet-sway"],
      cameraKeys: [],
      shots: [
        {
          id: "S02a",
          start: sec(times[1].startFrame),
          end: sec(s02Cut),
          drift: 1.5,
          focus: 2.9,
          dof: 0.28,
          keys: [
            { at: times[1].startFrame, pos: [1.1, 2.05, -2.5], target: [3.0, 0.78, -0.4], ease: "glide" },
            { at: s02Cut, pos: [1.55, 1.82, -2.0], target: [3.0, 0.78, -0.4], ease: "settle" },
          ],
        },
        {
          id: "S02b",
          start: sec(s02Cut),
          end: sec(sceneEnd(1)),
          drift: 1.9,
          focus: 26,
          dof: 0.14,
          keys: [
            { at: s02Cut, pos: [-8.5, 6.4, 10.0], target: [11.5, 4.6, 30.0], ease: "glide" },
            { at: sceneEnd(1), pos: [-5.2, 6.9, 13.8], target: [11.5, 4.8, 30.5], ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Peralihan suasana dari skala celah tebing 20 m ke ancaman banjir dan kemarau Dataran Chengdu di S03.",
      },
      lighting: {
        mood: [{ at: 0, mood: "day" }],
        lights: [
          { x: 480, y: 310, radius: 300, color: "#FFF3C8", kind: "glow", source: "map room window light over Sichuan map" },
          { x: 540, y: 230, radius: 340, color: "#FFE2A8", kind: "glow", source: "daylight sun on carved Baopingkou rock cliff" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S02_Skala_Dujiangyan256SM", "Sichuan") - times[1].startFrame), kind: "pulse", color: "#F4B62F", length: 18 },
        ],
      },
      drift: 1.9,
      impacts: [],
      ambient: ["map pin pulse on Dujiangyan Sichuan", "window dust in map room", "river current flowing through 20m Baopingkou throat"],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03AncamanBanjirLumpur.tsx",
      beat: "Beat 3 — Banjir-Kemarau Dataran Chengdu & Tembok Tersumbat Lumpur",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "new:chengdu-flood-and-drought-3d",
        "new:silt-clogged-dam-cutaway-3d",
      ],
      light: "night",
      cameraPreset: "none",
      objectMotionPresets: ["pulse-ripple", "kinetic-whip", "spring-pop"],
      cameraKeys: [],
      shots: [
        {
          id: "S03a",
          start: sec(times[2].startFrame),
          end: sec(s03Cut),
          drift: 3.4,
          focus: 17,
          dof: 0.16,
          keys: [
            { at: times[2].startFrame, pos: [15.5, 4.8, 18.0], target: [0.0, 2.0, 28.0], roll: -2.4, ease: "glide" },
            { at: s03Cut, pos: [12.0, 4.4, 21.0], target: [0.0, 2.0, 28.5], roll: 1.8, ease: "snap" },
          ],
        },
        {
          id: "S03b",
          start: sec(s03Cut),
          end: sec(sceneEnd(2)),
          drift: 3.6,
          focus: 7.2,
          dof: 0.24,
          keys: [
            { at: s03Cut, pos: [-4.6, 4.9, -5.8], target: [0.0, 3.2, 0.0], roll: -2.8, ease: "glide" },
            { at: sceneEnd(2), pos: [-3.6, 4.5, -4.4], target: [0.0, 3.2, 0.0], roll: 2.2, ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "iris",
        origin: [0.5, 0.48],
        durationInFrames: OVERLAP_IRIS,
        reason: "Bukaan iris dari tumpukan lumpur di tembok buntu menuju meja peraga selokan berbelok berbibir rendah di S04.",
      },
      lighting: {
        mood: [{ at: 0, mood: "tension" }],
        lights: [
          { x: 540, y: 250, radius: 320, color: "#93C5FD", kind: "glow", source: "monsoon storm tension sky over Chengdu Plain" },
          { x: 520, y: 420, radius: 260, color: "#F59E0B", kind: "glow", source: "warning amber accent on silt buildup behind dam wall" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S03_Ancaman_BanjirLumpur", "menumpuk") - times[2].startFrame), kind: "flash", color: "#BAE6FD", length: 14 },
        ],
      },
      drift: 3.6,
      impacts: [Math.max(10, frame("S03_Ancaman_BanjirLumpur", "menumpuk") - times[2].startFrame)],
      ambient: ["heavy slanted monsoon rain", "surging brown floodwater against plain", "silt and gravel rising rapidly behind solid wall"],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04RahasiaLiBingYuzuiFeishayan.tsx",
      beat: "Beat 4 — Analogi Selokan Berbelok, Li Bing, Kemarau 60% & Banjir Feishayan",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "product-ui-panel",
        "new:bent-gutter-analogy-desk-3d",
        "new:li-bing-yuzui-zhulong-3d",
        "new:dujiangyan-dry-60-40-flow-3d",
        "new:feishayan-flood-sediment-spill-3d",
        "kit:Person(qin-pejabat-256sm)",
        "kit:Person(qin-pekerja-256sm)",
      ],
      light: "night",
      cameraPreset: "none",
      objectMotionPresets: ["spring-pop", "staggered-cascade", "pulse-ripple"],
      cameraKeys: [],
      shots: [
        {
          id: "S04a",
          start: sec(times[3].startFrame),
          end: sec(s04CutB),
          drift: 1.5,
          focus: 2.8,
          dof: 0.28,
          keys: [
            { at: times[3].startFrame, pos: [1.2, 1.88, -2.5], target: [3.0, 0.86, -0.4], ease: "glide" },
            { at: s04CutB, pos: [1.55, 1.72, -2.0], target: [3.0, 0.86, -0.4], ease: "settle" },
          ],
        },
        {
          id: "S04b",
          start: sec(s04CutB),
          end: sec(s04CutC),
          drift: 1.8,
          focus: 10.5,
          dof: 0.22,
          keys: [
            { at: s04CutB, pos: [-6.4, 4.9, -15.5], target: [0.6, 3.9, -6.5], ease: "glide" },
            { at: s04CutC, pos: [-4.8, 4.7, -13.2], target: [0.6, 3.9, -6.5], ease: "settle" },
          ],
        },
        {
          id: "S04c",
          start: sec(s04CutC),
          end: sec(s04CutD),
          drift: 1.5,
          focus: 24,
          dof: 0.16,
          keys: [
            { at: s04CutC, pos: [14.0, 13.5, -16.0], target: [1.5, 1.5, 4.0], ease: "glide" },
            { at: s04CutD, pos: [11.2, 12.6, -12.5], target: [1.5, 1.5, 5.0], ease: "snap" },
          ],
        },
        {
          id: "S04d",
          start: sec(s04CutD),
          end: sec(sceneEnd(3)),
          drift: 1.6,
          focus: 14.5,
          dof: 0.2,
          keys: [
            { at: s04CutD, pos: [-9.2, 7.6, 6.0], target: [1.0, 2.2, 16.5], ease: "glide" },
            { at: sceneEnd(3), pos: [-6.8, 6.9, 8.8], target: [1.0, 2.2, 16.5], ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "light-leak",
        reason: "Sapuan cahaya sore keemasan membawa penonton menuju saluran sawah Dataran Chengdu masa kini di S05.",
      },
      lighting: {
        mood: [{ at: 0, mood: "aha" }],
        lights: [
          { x: 540, y: 240, radius: 340, color: "#38BDF8", kind: "glow", source: "analytical hydraulics bend-flow highlight" },
        ],
        rays: [
          { x: 540, y: 220, angle: 96, length: 1320, spread: 26, count: 4, color: "#BAE6FD", intensity: 0.3, source: "analytical hydraulic cutaway rays" },
        ],
        beats: [
          { at: Math.max(10, frame("S04_Rahasia_LiBingYuzuiFeishayan", "enam") - times[3].startFrame), kind: "pulse", color: "#38BDF8", length: 18 },
          { at: Math.max(10, frame("S04_Rahasia_LiBingYuzuiFeishayan", "pelimpah") - times[3].startFrame), kind: "sweep", color: "#22C55E", length: 18 },
        ],
      },
      drift: 1.8,
      impacts: [],
      ambient: ["miniature gutter water spills over low lip", "workers lower stone-filled zhulong baskets", "60/40 flow arrows glide around Yuzui bend", "gravel pebbles arc cleanly over Feishayan spillway"],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05WarisanChengduUNESCO.tsx",
      beat: "Beat 5 — >2.250 Tahun Dirawat Berkala, 668.700 ha & UNESCO 2000",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:golden-hour-chengdu-canal-3d",
        "new:unesco-heritage-badges-3d",
        "kit:Person(modern-visitor)",
      ],
      light: "gold",
      cameraPreset: "none",
      objectMotionPresets: ["staggered-cascade", "spring-pop", "puppet-sway"],
      cameraKeys: [],
      shots: [
        {
          id: "S05a",
          start: sec(times[4].startFrame),
          end: sec(s05Cut),
          drift: 1.5,
          focus: 10.5,
          dof: 0.22,
          keys: [
            { at: times[4].startFrame, pos: [6.8, 4.9, 32.0], target: [11.5, 4.2, 41.0], ease: "glide" },
            { at: s05Cut, pos: [8.2, 5.1, 34.4], target: [11.5, 4.2, 41.5], ease: "settle" },
          ],
        },
        {
          id: "S05b",
          start: sec(s05Cut),
          end: sec(sceneEnd(4)),
          drift: 1.5,
          focus: 24,
          dof: 0.14,
          keys: [
            { at: s05Cut, pos: [-8.0, 10.6, 54.0], target: [10.0, 3.6, 36.0], ease: "glide" },
            { at: sceneEnd(4) - 24, pos: [-14.0, 13.4, 62.0], target: [10.0, 4.0, 35.0], ease: "settle" },
            { at: sceneEnd(4), pos: [-14.8, 13.7, 63.0], target: [10.0, 4.0, 34.8], ease: "glide" },
          ],
        },
      ],
      focusPulls: [],
      transition: null,
      lighting: {
        mood: [{ at: 0, mood: "gold" }],
        lights: [
          { x: 540, y: 230, radius: 360, color: "#FFDD8A", kind: "glow", source: "warm golden afternoon sun over Chengdu Plain" },
        ],
        rays: [
          { x: 520, y: 205, angle: 112, length: 1420, spread: 32, count: 5, color: "#FFDD8A", intensity: 0.42, source: "golden afternoon rays over Baopingkou and rice terraces" },
        ],
        beats: [
          { at: Math.max(10, frame("S05_Warisan_ChengduUNESCO", "Indonesia") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 24 },
        ],
      },
      drift: 1.5,
      impacts: [],
      ambient: ["golden afternoon dust over canal bridge", "calm irrigation water gliding out of Baopingkou", "lush Chengdu rice terraces rippling in warm breeze"],
    },
  ],
  sfx: cues,
};

writeJson(path.join(PROJECT, ".motion/production-spec.json"), productionSpec);
writeJson(path.join(PROJECT, "src/sfx-durations.json"), sfxLengths);
console.log(`Built production-spec.json: ${totalFrames} frames (${(totalFrames / FPS).toFixed(2)}s), ${cues.length} SFX cues.`);
