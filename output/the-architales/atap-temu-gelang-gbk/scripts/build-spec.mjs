// Builds .motion/production-spec.json and src/sfx-durations.json from measured Edge-TTS word timings.
// Run from the project folder: node scripts/build-spec.mjs
import path from "node:path";
import { fileURLToPath } from "node:url";
import { audioSeconds, createSpec, readJson, soundCues, soundFrames, writeJson } from "../src/kit/spec-kit.mjs";

const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const words = readJson(path.join(PROJECT, "public/audio/narration-words.json"));
const manifest = readJson(path.join(PROJECT, ".motion/audio-manifest.json"));

const FPS = 30;
const OVERLAP_FADE = 14;
const OVERLAP_IRIS = 18;

// Total frames = audioDurationFrames (1560) + 24 buffer = 1584 (52.80s <= 60s hard limit).
const lastWordEndFrame = Math.ceil(words.at(-1).end * FPS);
const hold = Math.max(24, manifest.narration.recommendedFrames - lastWordEndFrame);

const specTools = createSpec({
  words,
  fps: FPS,
  overlap: OVERLAP_FADE,
  lead: 6,
  hold,
  keyLead: 6,
  scenes: [
    { id: "S01_Hook_AtapMelayang", words: 17, first: "Atap" },
    { id: "S02_Lokasi_Skala48m", words: 27, first: "Stadion" },
    { id: "S03_Ancaman_BebanPandang", words: 22, first: "Tantangannya" },
    { id: "S04_Rahasia_TemuGelang", words: 33, first: "Rahasianya" },
    { id: "S05_Warisan_CagarBudaya", words: 27, first: "Atap" },
  ],
});

const { times, frame, cameraKeys, totalFrames } = specTools;

// Adjust per-scene durations for differing transition overlaps (fade=14, iris=18, light-leak=0).
times[0].durationInFrames = times[1].startFrame - times[0].startFrame + OVERLAP_FADE;
times[1].durationInFrames = times[2].startFrame - times[1].startFrame + OVERLAP_FADE;
times[2].durationInFrames = times[3].startFrame - times[2].startFrame + OVERLAP_IRIS;
times[3].durationInFrames = times[4].startFrame - times[3].startFrame; // light-leak adds 0 overlap
times[4].durationInFrames = totalFrames - times[4].startFrame;

const withExtras = (id, keys) =>
  cameraKeys(id, keys).map((k, i) => ({ ...k, ...(keys[i][6] ?? {}) }));

const s01Keys = withExtras("S01_Hook_AtapMelayang", [
  ["start", 1, 0, 540, 760, 1.44, { ease: "glide" }],
  ["ton", 1, 4, 540, 735, 1.48, { ease: "snap" }],
  ["melayang", 1, 4, 540, 820, 1.34, { ease: "settle" }],
  ["tiang", 1, 0, 540, 835, 1.32, { ease: "glide" }],
  ["penonton", 1, 24, 540, 860, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 0.99, { ease: "glide" }],
]);

const s02Keys = withExtras("S02_Lokasi_Skala48m", [
  ["start", 1, 0, 520, 840, 1.05, { ease: "glide" }],
  ["Senayan", 1, 10, 490, 820, 1.36, { ease: "settle" }],
  ["enam", 1, 4, 525, 835, 1.24, { ease: "glide" }],
  ["seratus", 1, 8, 545, 845, 1.18, { ease: "settle" }],
  ["Atap", 1, 0, 380, 860, 1.32, { ease: "whip" }],
  ["menjulur", 1, 2, 385, 855, 1.3, { ease: "glide" }],
  ["tribun", 1, 22, 695, 830, 1.12, { ease: "settle" }],
  ["end", 1, 0, 640, 845, 1.06, { ease: "glide" }],
]);

const s03Keys = withExtras("S03_Ancaman_BebanPandang", [
  ["start", 1, 0, 520, 820, 1.12, { ease: "glide", roll: -2 }],
  ["Gravitasi", 1, 10, 555, 800, 1.34, { ease: "settle", roll: -4 }],
  ["menekuk", 1, 6, 485, 785, 1.46, { ease: "glide", roll: -3 }],
  ["patah", 1, 8, 470, 775, 1.54, { ease: "snap", roll: 3 }],
  ["Jika", 1, 4, 605, 855, 1.24, { ease: "whip", roll: 0 }],
  ["pandangan", 1, 6, 580, 845, 1.36, { ease: "snap", roll: 0 }],
  ["terhalang", 1, 24, 540, 840, 1.16, { ease: "settle", roll: 0 }],
  ["end", 1, 0, 540, 835, 1.12, { ease: "glide", roll: 0 }],
]);

const s04Keys = withExtras("S04_Rahasia_TemuGelang", [
  ["start", 1, 0, 440, 840, 1.12, { ease: "glide", lens: 1.0 }],
  ["gelang", 1, 6, 430, 830, 1.24, { ease: "glide", lens: 1.0 }],
  ["Sembilan", 1, 6, 415, 820, 1.32, { ease: "settle", lens: 1.0 }],
  ["jungkat-jungkit", 1, 10, 415, 820, 1.32, { ease: "glide", lens: 1.42 }],
  ["delapan", 1, 6, 670, 795, 1.26, { ease: "settle", lens: 1.05 }],
  ["dalam", 1, 10, 560, 860, 1.22, { ease: "glide", lens: 1.0 }],
  ["disambung", 1, 0, 540, 875, 1.2, { ease: "glide", lens: 1.0 }],
  ["cincin", 1, 18, 540, 760, 1.02, { ease: "settle", lens: 1.0 }],
  ["beban", 1, 18, 540, 775, 1.06, { ease: "glide", lens: 1.0 }],
  ["end", 1, 0, 540, 785, 1.08, { ease: "glide", lens: 1.0 }],
]);

const s05Keys = withExtras("S05_Warisan_CagarBudaya", [
  ["start", 1, 0, 540, 780, 1.4, { ease: "glide" }],
  ["berdiri", 1, 8, 560, 800, 1.3, { ease: "settle" }],
  ["Cagar", 1, 6, 525, 815, 1.22, { ease: "glide" }],
  ["tiga", 1, 12, 540, 835, 1.16, { ease: "settle" }],
  ["Menurut", 1, 0, 540, 840, 1.14, { ease: "glide" }],
  ["unik", 1, 14, 540, 860, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 0.99, { ease: "glide" }],
]);

const cues = soundCues([
  // S01 (4 cues)
  ["breeze-loop", 0, 0.05],
  ["pop", frame("S01_Hook_AtapMelayang", "ton") - 4, 0.28],
  ["clunk", frame("S01_Hook_AtapMelayang", "tiang") - 2, 0.3],
  ["whoosh", frame("S01_Hook_AtapMelayang", "penonton") - 10, 0.16],
  // S02 (6 cues)
  ["whoosh", times[1].startFrame + 4, 0.16],
  ["ping", frame("S02_Lokasi_Skala48m", "Senayan"), 0.3],
  ["tap", frame("S02_Lokasi_Skala48m", "sembilan"), 0.27],
  ["sparkle", frame("S02_Lokasi_Skala48m", "seratus"), 0.27],
  ["whoosh", frame("S02_Lokasi_Skala48m", "Atap") - 4, 0.17],
  ["tick", frame("S02_Lokasi_Skala48m", "empat"), 0.28],
  // S03 (6 cues)
  ["wind-tension-loop", times[2].startFrame + 2, 0.08],
  ["pulse", frame("S03_Ancaman_BebanPandang", "Gravitasi"), 0.28],
  ["wind-gust", frame("S03_Ancaman_BebanPandang", "angin"), 0.18],
  ["crack", frame("S03_Ancaman_BebanPandang", "patah") - 2, 0.34],
  ["whoosh", frame("S03_Ancaman_BebanPandang", "Jika") - 2, 0.17],
  ["clunk", frame("S03_Ancaman_BebanPandang", "pandangan"), 0.32],
  // S04 (7 cues)
  ["whoosh", times[3].startFrame + 2, 0.16],
  ["ding", frame("S04_Rahasia_TemuGelang", "gelang"), 0.3],
  ["slide", frame("S04_Rahasia_TemuGelang", "jungkat-jungkit") - 4, 0.16],
  ["tap", frame("S04_Rahasia_TemuGelang", "delapan"), 0.28],
  ["whoosh", frame("S04_Rahasia_TemuGelang", "disambung") - 2, 0.17],
  ["ring-chime", frame("S04_Rahasia_TemuGelang", "cincin"), 0.34],
  ["pop", frame("S04_Rahasia_TemuGelang", "beban") - 4, 0.25],
  // S05 (5 cues)
  ["warm-swell", times[4].startFrame + 4, 0.17],
  ["birds-loop", times[4].startFrame + 36, 0.04],
  ["sparkle", frame("S05_Warisan_CagarBudaya", "berdiri"), 0.27],
  ["ring-chime", frame("S05_Warisan_CagarBudaya", "Cagar"), 0.3],
  ["warm-swell", frame("S05_Warisan_CagarBudaya", "stadion"), 0.17],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Atap Temu Gelang Stadion Utama Gelora Bung Karno — Cincin Baja Tanpa Tiang Tengah",
  version: "1.0.0",
  channel: "the-architales",
  format: "kisah-sejarah",
  staging: "stage-2d",
  composition: {
    id: "AtapTemuGelangGbk",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "THE ARCHITALES",
    title: "Atap Baja GBK Tanpa Tiang",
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
      { words: ["lima", "ribu", "ton"], text: "5.000 ton" },
      { words: ["sembilan", "belas", "enam", "puluh", "dua"], text: "1962" },
      { words: ["seratus", "ribu"], text: "100.000" },
      { words: ["empat", "puluh", "delapan", "meter"], text: "48 meter" },
      { words: ["sembilan", "puluh", "enam"], text: "96" },
      { words: ["delapan", "belas", "meter"], text: "18 meter" },
      { words: ["sembilan", "belas", "sembilan", "puluh", "tiga"], text: "1993" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "stadium-concrete-walls", layers: ["plaster", "stucco", "slab"] },
      { target: "plaza-and-tribune-floor", layers: ["stone", "patches"] },
      { target: "tribune-wood-benches", layers: ["wood", "woodV"] },
      { target: "spectator-fabric-flags", layers: ["fabric"] },
      { target: "senayan-park-foliage", layers: ["leaf", "grass", "grass2"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookAtapMelayang.tsx",
      beat: "Beat 1 — Inversion Hook",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: ["new:gbk-tribune-wide", "new:gbk-steel-overhang", "kit:Figure(modern-spectator)"],
      light: "warm",
      anchor: { x: 540, y: 840 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["spring-pop", "pulse-ripple", "puppet-sway"],
      cameraKeys: s01Keys,
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Perpindahan dari ruang dalam tribun GBK menuju kartu peta lokasi Jakarta.",
      },
      lighting: {
        mood: [{ at: 0, mood: "day" }],
        lights: [
          { x: 910, y: 260, radius: 340, color: "#FFF3C8", kind: "glow", source: "midday sun over Senayan" },
        ],
        rays: [
          { x: 910, y: 260, angle: 126, length: 1320, spread: 34, count: 5, color: "#FFF3C8", intensity: 0.36, source: "sun through stadium ring opening" },
        ],
        beats: [
          { at: Math.max(10, frame("S01_Hook_AtapMelayang", "ton") - times[0].startFrame), kind: "sweep", color: "#FFF3C8", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "sky", k: 40 },
        { id: "senayan-skyline", k: 5.5 },
        { id: "stadium-far-bowl", k: 2.2 },
        { id: "truss-mid-frame", k: 1.3 },
        { id: "actors", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["clouds drift", "stadium birds", "spectator fabric flags wave", "sun dust motes"],
      namedMoves: [
        {
          move: "pull-back",
          at: s01Keys[3].at,
          seconds: Number(((s01Keys[4].at - s01Keys[3].at) / FPS).toFixed(2)),
          beat: "membuka lebar tribun lapang GBK tanpa tiang di depan penonton",
        },
      ],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02LokasiSkala48m.tsx",
      beat: "Beat 2 — Peta Senayan, 1962, 100.000 & Bentang 48 m",
      archetypeId: "split-screen",
      rendererRequirements: ["svg", "html-css"],
      assetIds: ["new:map-jakarta-senayan", "new:gbk-steel-overhang", "kit:Figure(modern-spectator)"],
      light: "warm",
      anchor: { x: 540, y: 850 },
      cameraPreset: "slow-push-in",
      objectMotionPresets: ["spring-pop", "staggered-cascade", "puppet-sway"],
      cameraKeys: s02Keys,
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Perpindahan dari pengukuran skala siang hari menuju simulasi ancaman beban gravitasi dan angin.",
      },
      lighting: {
        mood: [{ at: 0, mood: "day" }],
        lights: [
          { x: 900, y: 270, radius: 320, color: "#FFF3C8", kind: "glow", source: "midday sun" },
          { x: 490, y: 820, radius: 150, color: "#FFD76A", kind: "glow", source: "Senayan Jakarta map pin", on: [15, 110] },
        ],
        rays: [
          { x: 900, y: 270, angle: 124, length: 1240, spread: 30, count: 4, color: "#FFF3C8", intensity: 0.3, source: "midday sun" },
        ],
        beats: [
          { at: Math.max(8, frame("S02_Lokasi_Skala48m", "Senayan") - times[1].startFrame), kind: "pulse", color: "#FFD76A", length: 14 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "sky", k: 40 },
        { id: "senayan-skyline", k: 5.5 },
        { id: "stadium-far-bowl", k: 2.2 },
        { id: "truss-mid-frame", k: 1.3 },
        { id: "actors", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["map pin pulse", "clouds drift", "spectator breathes", "senayan park foliage sways"],
      namedMoves: [
        {
          move: "truck",
          at: s02Keys[5].at,
          seconds: Number(((s02Keys[6].at - s02Keys[5].at) / FPS).toFixed(2)),
          beat: "kamera menyusuri panjang bentang baja 48 meter di atas figur penonton",
        },
      ],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03AncamanBebanPandang.tsx",
      beat: "Beat 3 — Ancaman Gravitasi, Angin & Pandangan Terhalang",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: ["new:single-cantilever-stress", "flow-arrow-connector", "kit:Figure(modern-spectator)"],
      light: "night",
      anchor: { x: 540, y: 820 },
      cameraPreset: "seismic-handheld",
      objectMotionPresets: ["pulse-ripple", "kinetic-whip", "spring-pop"],
      cameraKeys: s03Keys,
      focusPulls: [],
      transition: {
        type: "iris",
        origin: [0.5, 0.5],
        durationInFrames: OVERLAP_IRIS,
        move: "lingkaran terbuka dari titik tumpu rangka baja menuju bedah sistem atap temu gelang",
      },
      lighting: {
        mood: [{ at: 0, mood: "tension" }],
        lights: [
          { x: 520, y: 420, radius: 280, color: "#FF9E75", kind: "glow", source: "stadium floodlight tension" },
          { x: 470, y: 775, radius: 180, color: "#EF4444", kind: "glow", source: "steel stress fracture highlight", on: [110, 175] },
        ],
        rays: [
          { x: 260, y: 360, angle: 44, length: 1020, spread: 28, count: 4, color: "#FFB48C", intensity: 0.3, source: "stadium roof gap floodlight" },
        ],
        beats: [
          { at: Math.max(8, frame("S03_Ancaman_BebanPandang", "patah") - times[2].startFrame), kind: "flash", color: "#FF785A", length: 14 },
        ],
      },
      drift: 5,
      impacts: [
        Math.max(8, frame("S03_Ancaman_BebanPandang", "patah") - times[2].startFrame),
        Math.max(12, frame("S03_Ancaman_BebanPandang", "pandangan") - times[2].startFrame),
      ],
      planes: [
        { id: "sky", k: 40 },
        { id: "far-senayan", k: 4.0 },
        { id: "outer-ring-back", k: 1.35 },
        { id: "actors", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["wind gusts sweep", "distant stadium lamps flicker", "falling tension dust"],
      namedMoves: [],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04RahasiaTemuGelang.tsx",
      beat: "Beat 4 — 96 Rangka Jungkat-Jungkit, Ekor 18 m & Cincin 360 Derajat",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: ["new:cantilever-seesaw-cutaway", "flow-arrow-connector"],
      light: "night",
      anchor: { x: 540, y: 820 },
      cameraPreset: "focus-dive",
      objectMotionPresets: ["spring-pop", "pulse-ripple", "staggered-cascade"],
      cameraKeys: s04Keys,
      focusPulls: [],
      transition: {
        type: "light-leak",
        move: "sapuan cahaya emas membawa diagram cincin terkunci menuju panorama senja GBK",
      },
      lighting: {
        mood: [{ at: 0, mood: "aha" }],
        lights: [
          { x: 420, y: 560, radius: 260, color: "#9CD8FF", kind: "glow", source: "structural roof truss opening" },
          { x: 540, y: 760, radius: 240, color: "#FFD76A", kind: "glow", source: "360 degree ring lock glow", on: [300, 454] },
        ],
        rays: [
          { x: 250, y: 400, angle: 40, length: 1020, spread: 26, count: 4, color: "#B8E2FF", intensity: 0.34, source: "steel truss opening" },
        ],
        beats: [
          { at: Math.max(8, frame("S04_Rahasia_TemuGelang", "jungkat-jungkit") - times[3].startFrame), kind: "pulse", color: "#9CD8FF", length: 14 },
          { at: Math.max(12, frame("S04_Rahasia_TemuGelang", "cincin") - times[3].startFrame), kind: "sweep", color: "#FFD76A", length: 18 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "sky", k: 40 },
        { id: "far-senayan", k: 4.0 },
        { id: "outer-ring-back", k: 1.35 },
        { id: "actors", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["analytical dust motes", "balanced seesaw oscillation", "360 ring force pulse"],
      namedMoves: [
        {
          move: "dolly-zoom",
          at: s04Keys[2].at,
          seconds: Number(((s04Keys[3].at - s04Keys[2].at) / FPS).toFixed(2)),
          beat: "titik tumpu kantilever tetap ukuran sementara deretan kolom luar di latar membesar",
        },
        {
          move: "crane",
          at: s04Keys[6].at,
          seconds: Number(((s04Keys[7].at - s04Keys[6].at) / FPS).toFixed(2)),
          beat: "kamera terangkat membuka 96 rangka yang menyatu menjadi cincin oval 360 derajat",
        },
      ],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05WarisanCagarBudaya.tsx",
      beat: "Beat 5 — Warisan Hari Ini, Cagar Budaya 1993 & Payoff Senja",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: ["new:gbk-steel-overhang", "new:gbk-tribune-wide", "kit:Figure(modern-spectator)"],
      light: "gold",
      anchor: { x: 540, y: 840 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["staggered-cascade", "spring-pop", "puppet-sway"],
      cameraKeys: s05Keys,
      focusPulls: [],
      lighting: {
        mood: [{ at: 0, mood: "gold" }],
        lights: [
          { x: 180, y: 500, radius: 380, color: "#FFDD8A", kind: "glow", source: "sunset sun over Senayan horizon" },
        ],
        rays: [
          { x: 180, y: 500, angle: 28, length: 1360, spread: 38, count: 6, color: "#FFDD8A", intensity: 0.42, source: "sunset sun over Senayan horizon" },
        ],
        beats: [
          { at: Math.max(8, frame("S05_Warisan_CagarBudaya", "Cagar") - times[4].startFrame), kind: "pulse", color: "#FFE8A8", length: 14 },
          { at: Math.max(16, frame("S05_Warisan_CagarBudaya", "unik") - times[4].startFrame), kind: "sweep", color: "#FFDD8A", length: 22 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "sky", k: 40 },
        { id: "senayan-skyline", k: 5.5 },
        { id: "stadium-far-bowl", k: 2.2 },
        { id: "truss-mid-frame", k: 1.3 },
        { id: "actors", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["golden sunset shimmer", "evening birds", "plaza flags wave", "senayan park grass sways"],
      namedMoves: [
        {
          move: "land",
          at: s05Keys[4].at,
          seconds: Number(((s05Keys[5].at - s05Keys[4].at) / FPS).toFixed(2)),
          beat: "mendarat lebar ke seluruh oval Stadion Utama GBK bermandikan cahaya senja emas",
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
