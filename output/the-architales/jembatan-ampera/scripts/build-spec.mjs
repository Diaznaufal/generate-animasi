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
const OVERLAP_IRIS = 16;

// Total frames = audioDurationFrames (557) + 20 buffer = 577 (19.23s <= 20s hard limit).
const lastWordEndFrame = Math.ceil(words.at(-1).end * FPS);
const hold = Math.max(25, manifest.narration.recommendedFrames - lastWordEndFrame);

const specTools = createSpec({
  words,
  fps: FPS,
  overlap: OVERLAP_FADE,
  lead: 6,
  hold,
  keyLead: 6,
  scenes: [
    { id: "S01_Hook_Angkat", words: 10, first: "Jalan" },
    { id: "S02_Lokasi_Skala", words: 12, first: "Berdiri" },
    { id: "S03_Bandul_Lift", words: 12, first: "Dua" },
    { id: "S04_Kunci_1970", words: 11, first: "Sejak" },
  ],
});

const { times, frame, cameraKeys, totalFrames } = specTools;

// Adjust per-scene durations for differing transition overlaps (fade=12, iris=16, light-leak=0).
times[0].durationInFrames = times[1].startFrame - times[0].startFrame + OVERLAP_FADE;
times[1].durationInFrames = times[2].startFrame - times[1].startFrame + OVERLAP_IRIS;
times[2].durationInFrames = times[3].startFrame - times[2].startFrame; // light-leak adds 0 overlap
times[3].durationInFrames = totalFrames - times[3].startFrame;

const withExtras = (id, keys) =>
  cameraKeys(id, keys).map((k, i) => ({ ...k, ...(keys[i][6] ?? {}) }));

const s01Keys = withExtras("S01_Hook_Angkat", [
  ["start", 1, 0, 540, 860, 1.44, { ease: "glide" }],
  ["Jembatan", 1, 4, 540, 825, 1.42, { ease: "snap" }],
  ["dulu", 1, 4, 540, 815, 1.38, { ease: "glide" }],
  ["ke", 1, 22, 540, 840, 1.02, { ease: "settle" }],
  ["end", 1, 0, 540, 835, 1.0, { ease: "glide" }],
]);

const s02Keys = withExtras("S02_Lokasi_Skala", [
  ["start", 1, 0, 480, 860, 1.06, { ease: "glide" }],
  ["Palembang", 1, 14, 460, 845, 1.32, { ease: "settle" }],
  ["menaranya", 1, -6, 540, 1110, 1.28, { ease: "whip" }],
  ["tiga", 1, 12, 540, 800, 1.08, { ease: "settle" }],
  ["end", 1, 0, 540, 785, 1.05, { ease: "glide" }],
]);

const s03Keys = withExtras("S03_Bandul_Lift", [
  ["start", 1, 0, 440, 820, 1.12, { ease: "glide", lens: 1.0 }],
  ["lima", 1, 6, 440, 795, 1.28, { ease: "settle", lens: 1.0 }],
  ["lift", 1, 6, 440, 795, 1.28, { ease: "glide", lens: 1.42 }],
  ["kapal", 1, 16, 680, 770, 1.2, { ease: "snap", lens: 1.05 }],
  ["end", 1, 0, 560, 815, 1.08, { ease: "glide", lens: 1.0 }],
]);

const s04Keys = withExtras("S04_Kunci_1970", [
  ["start", 1, 0, 540, 840, 1.4, { ease: "glide" }],
  ["tujuh", 1, 8, 540, 830, 1.34, { ease: "snap" }],
  ["dikunci", 1, 6, 540, 840, 1.28, { ease: "glide" }],
  ["Ampera", 1, 18, 540, 860, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 0.99, { ease: "glide" }],
]);

const cues = soundCues([
  ["river-loop", 0, 0.06],
  ["steel-lift", frame("S01_Hook_Angkat", "Ampera") - 4, 0.17],
  ["whoosh", frame("S01_Hook_Angkat", "terangkat") - 2, 0.16],
  ["whoosh", times[1].startFrame + 2, 0.16],
  ["ping", frame("S02_Lokasi_Skala", "Palembang"), 0.3],
  ["tick", frame("S02_Lokasi_Skala", "menjulang"), 0.26],
  ["whoosh", times[2].startFrame + 2, 0.16],
  ["steel-lift", frame("S03_Bandul_Lift", "bandul"), 0.18],
  ["ding", frame("S03_Bandul_Lift", "lift"), 0.32],
  ["sparkle", times[3].startFrame + 2, 0.26],
  ["clunk", frame("S04_Kunci_1970", "dikunci"), 0.34],
  ["warm-swell", frame("S04_Kunci_1970", "Pernah"), 0.26],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Jembatan Ampera Palembang — Jembatan Raksasa yang Dulunya Bisa Terangkat",
  version: "1.0.0",
  channel: "the-architales",
  format: "kisah-sejarah",
  staging: "stage-2d",
  composition: {
    id: "JembatanAmpera",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "THE ARCHITALES",
    title: "Jembatan Ampera Pernah Terangkat",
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
      engine: "edge-tts id-ID-ArdiNeural (rate +10%)",
      wordTimingMethod: "edge-tts-word-boundary",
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
      { words: ["enam", "puluh", "tiga", "meter"], text: "63 meter" },
      { words: ["lima", "ratus", "ton"], text: "500 ton" },
      { words: ["sembilan", "belas", "tujuh", "puluh"], text: "1970" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "bridge-piers-and-city-wall", layers: ["plaster", "stucco", "slab"] },
      { target: "musi-dock-and-roadway-floor", layers: ["stone", "patches", "sand"] },
      { target: "wooden-dock-and-river-boats", layers: ["wood", "woodV"] },
      { target: "dock-canopy-and-flag-fabric", layers: ["fabric"] },
      { target: "riverbank-foliage-and-grass", layers: ["leaf", "grass", "grass2"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookAngkat.tsx",
      beat: "Beat 1 — Inversion Hook",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: ["new:ampera-bridge-lift", "new:musi-river-landscape", "flow-arrow-connector"],
      light: "warm",
      anchor: { x: 540, y: 840 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["spring-pop", "pulse-ripple"],
      cameraKeys: s01Keys,
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Perpindahan dari panorama Jembatan Ampera terangkat ke kartu peta lokasi Sumatera Selatan.",
      },
      lighting: {
        mood: [{ at: 0, mood: "day" }],
        lights: [
          { x: 920, y: 260, radius: 340, color: "#FFF3C8", kind: "glow", source: "sun over Sungai Musi" },
        ],
        rays: [
          { x: 920, y: 260, angle: 128, length: 1300, spread: 34, count: 5, color: "#FFF3C8", intensity: 0.36, source: "sun over Sungai Musi" },
        ],
        beats: [
          { at: Math.max(10, frame("S01_Hook_Angkat", "terangkat") - times[0].startFrame), kind: "sweep", color: "#FFF3C8", length: 18 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "sky", k: 40 },
        { id: "far-city", k: 5.5 },
        { id: "musi-river-far", k: 2.2 },
        { id: "bridge-back", k: 1.3 },
        { id: "actors", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["clouds drift", "river ripples", "river birds", "dock grass sways"],
      namedMoves: [
        {
          move: "pull-back",
          at: s01Keys[2].at,
          seconds: Number(((s01Keys[3].at - s01Keys[2].at) / FPS).toFixed(2)),
          beat: "membuka kedua menara Ampera di atas Sungai Musi saat bentang terangkat",
        },
      ],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02LokasiSkala.tsx",
      beat: "Beat 2 — Lokasi Palembang & Skala Menara 63 m",
      archetypeId: "split-screen",
      rendererRequirements: ["svg", "html-css"],
      assetIds: ["new:map-sumsel-palembang", "new:ampera-bridge-lift", "kit:Figure(modern-observer)"],
      light: "warm",
      anchor: { x: 540, y: 900 },
      cameraPreset: "slow-push-in",
      objectMotionPresets: ["spring-pop", "staggered-cascade", "puppet-sway"],
      cameraKeys: s02Keys,
      focusPulls: [],
      transition: {
        type: "iris",
        origin: [0.5, 0.52],
        durationInFrames: OVERLAP_IRIS,
        move: "lingkaran terbuka dari tengah rangka menara masuk ke irisan ruang bandul pemberat",
      },
      lighting: {
        mood: [{ at: 0, mood: "day" }],
        lights: [
          { x: 900, y: 270, radius: 320, color: "#FFF3C8", kind: "glow", source: "midday sun" },
          { x: 460, y: 840, radius: 150, color: "#FFD76A", kind: "glow", source: "Palembang map pin", on: [15, 72] },
        ],
        rays: [
          { x: 900, y: 270, angle: 125, length: 1250, spread: 30, count: 4, color: "#FFF3C8", intensity: 0.3, source: "midday sun" },
        ],
        beats: [
          { at: Math.max(8, frame("S02_Lokasi_Skala", "Palembang") - times[1].startFrame), kind: "pulse", color: "#FFD76A", length: 14 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "sky", k: 40 },
        { id: "far-city", k: 5.5 },
        { id: "musi-river-far", k: 2.2 },
        { id: "bridge-back", k: 1.3 },
        { id: "actors", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["map pin pulse", "river ripples", "observer breathes", "dock grass sways"],
      namedMoves: [
        {
          move: "crane",
          at: s02Keys[2].at,
          seconds: Number(((s02Keys[3].at - s02Keys[2].at) / FPS).toFixed(2)),
          beat: "kamera naik dari figur pengamat di dermaga menuju puncak menara 63 meter",
        },
      ],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03BandulLift.tsx",
      beat: "Beat 3 — Irisan Mekanisme Bandul 500 Ton & Analogi Lift",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: ["new:tower-counterweight-cutaway", "new:lift-analogy-inset", "flow-arrow-connector"],
      light: "night",
      anchor: { x: 540, y: 820 },
      cameraPreset: "focus-dive",
      objectMotionPresets: ["spring-pop", "pulse-ripple"],
      cameraKeys: s03Keys,
      focusPulls: [],
      transition: {
        type: "light-leak",
        move: "sapuan cahaya emas membawa potongan teknis menara menuju suasana sore 1970",
      },
      lighting: {
        mood: [{ at: 0, mood: "aha" }],
        lights: [
          { x: 420, y: 520, radius: 260, color: "#9CD8FF", kind: "glow", source: "tower shaft opening" },
          { x: 440, y: 780, radius: 190, color: "#FFD76A", kind: "glow", source: "pulley gear spotlight" },
        ],
        rays: [
          { x: 260, y: 420, angle: 42, length: 980, spread: 26, count: 4, color: "#B8E2FF", intensity: 0.34, source: "tower steel lattice opening" },
        ],
        beats: [
          { at: Math.max(8, frame("S03_Bandul_Lift", "ton") - times[2].startFrame), kind: "pulse", color: "#FFD76A", length: 14 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "sky", k: 40 },
        { id: "far-river", k: 3.8 },
        { id: "tower-shaft-back", k: 1.3 },
        { id: "actors", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["shaft dust motes", "pulley rotates", "cargo ship passes below"],
      namedMoves: [
        {
          move: "dolly-zoom",
          at: s03Keys[1].at,
          seconds: Number(((s03Keys[2].at - s03Keys[1].at) / FPS).toFixed(2)),
          beat: "irisan bandul 500 ton tetap ukuran sementara Sungai Musi di celah menara membesar",
        },
      ],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04Kunci1970.tsx",
      beat: "Beat 4 — Dikunci Sejak 1970 & Payoff Sore Palembang",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: ["new:ampera-bridge-lift", "new:musi-river-landscape", "kit:Figure(modern-observer)"],
      light: "gold",
      anchor: { x: 540, y: 860 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["spring-pop", "staggered-cascade", "puppet-sway"],
      cameraKeys: s04Keys,
      focusPulls: [],
      lighting: {
        mood: [{ at: 0, mood: "gold" }],
        lights: [
          { x: 180, y: 520, radius: 380, color: "#FFDD8A", kind: "glow", source: "sunset sun over Musi horizon" },
        ],
        rays: [
          { x: 180, y: 520, angle: 28, length: 1350, spread: 38, count: 6, color: "#FFDD8A", intensity: 0.42, source: "sunset sun over Musi horizon" },
        ],
        beats: [
          { at: Math.max(8, frame("S04_Kunci_1970", "dikunci") - times[3].startFrame), kind: "flash", color: "#FFE8A8", length: 12 },
          { at: Math.max(20, frame("S04_Kunci_1970", "Ampera") - times[3].startFrame), kind: "sweep", color: "#FFDD8A", length: 22 },
        ],
      },
      drift: 3,
      impacts: [Math.max(8, frame("S04_Kunci_1970", "dikunci") - times[3].startFrame)],
      planes: [
        { id: "sky", k: 40 },
        { id: "far-city", k: 5.5 },
        { id: "musi-river-far", k: 2.2 },
        { id: "bridge-back", k: 1.3 },
        { id: "actors", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["golden river shimmer", "vehicles cross bridge", "evening birds", "dock grass sways"],
      namedMoves: [
        {
          move: "land",
          at: s04Keys[2].at,
          seconds: Number(((s04Keys[3].at - s04Keys[2].at) / FPS).toFixed(2)),
          beat: "mendarat lebar ke Jembatan Ampera bermandikan cahaya sore emas Sungai Musi",
        },
      ],
    },
  ],
  sfx: cues,
};

writeJson(path.join(PROJECT, ".motion/production-spec.json"), productionSpec);
writeJson(path.join(PROJECT, "src/sfx-durations.json"), sfxLengths);
console.log(
  `Spec written: ${totalFrames}f (${(totalFrames / FPS).toFixed(2)}s), scenes=${productionSpec.scenes.length}, sfx=${cues.length}`
);
