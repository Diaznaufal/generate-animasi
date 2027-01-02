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

// Keep total frames <= 1800 (60.0s hard cap) with at least 20-24 frames breathing buffer after last word.
const lastWordEndFrame = Math.ceil(words.at(-1).end * FPS);
const hold = Math.min(Math.max(20, manifest.narration.recommendedFrames - lastWordEndFrame), Math.max(20, 1800 - lastWordEndFrame));

const specTools = createSpec({
  words,
  fps: FPS,
  overlap: OVERLAP_FADE,
  lead: 6,
  hold,
  keyLead: 6,
  scenes: [
    { id: "S01_Hook_DuaKos", words: 26, first: "Di" },
    { id: "S02_Rutinitas_JahePintu", words: 33, first: "Tiap" },
    { id: "S03_Keraguan_EmpatKamar", words: 19, first: "Suatu" },
    { id: "S04_Lompatan_PagiLebaran", words: 14, first: "Dua" },
    { id: "S05_Payoff_TerasRamai", words: 28, first: "Tak" },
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

const s01Keys = withExtras("S01_Hook_DuaKos", [
  ["start", 1, 0, 355, 860, 1.16, { ease: "glide" }],
  ["kartu", 1, 8, 405, 845, 1.38, { ease: "settle" }],
  ["termos", 1, 6, 690, 840, 1.28, { ease: "settle" }],
  ["malam", 1, 6, 635, 810, 1.48, { ease: "snap" }],
  ["kemudian", 1, 4, 600, 840, 1.34, { ease: "glide" }],
  ["ramai", 1, 10, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 850, 1.02, { ease: "glide" }],
]);

const s02Keys = withExtras("S02_Rutinitas_JahePintu", [
  ["start", 1, 0, 535, 860, 1.1, { ease: "glide" }],
  ["jahe", 1, 6, 495, 805, 1.38, { ease: "settle" }],
  ["termos", 1, 8, 560, 815, 1.22, { ease: "glide" }],
  ["Perantau", 1, 2, 405, 815, 1.26, { ease: "whip" }],
  ["sendirian", 1, 4, 415, 830, 1.36, { ease: "settle" }],
  ["pintu", 1, 0, 420, 835, 1.16, { ease: "glide" }],
  ["hangat", 1, 12, 680, 835, 1.24, { ease: "settle" }],
  ["Tanpa", 1, 10, 610, 830, 1.34, { ease: "settle" }],
  ["tetangga", 1, 6, 565, 845, 1.18, { ease: "glide" }],
  ["merugi", 1, 14, 515, 855, 1.04, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 1.04, { ease: "glide" }],
]);

const s03Keys = withExtras("S03_Keraguan_EmpatKamar", [
  ["start", 1, 0, 540, 775, 1.06, { ease: "glide", lens: 1.0, roll: 0 }],
  ["nyeri", 1, 8, 540, 835, 1.28, { ease: "glide", lens: 1.0, roll: -1 }],
  ["termos", 1, 4, 505, 850, 1.34, { ease: "settle", lens: 1.0, roll: -2 }],
  ["redup", 1, 10, 505, 850, 1.34, { ease: "glide", lens: 1.44, roll: -3 }],
  ["meneruskan", 1, 14, 560, 850, 1.2, { ease: "settle", lens: 1.2, roll: 0 }],
  ["end", 1, 0, 540, 850, 1.24, { ease: "glide", lens: 1.18, roll: 0 }],
]);

const s04Keys = withExtras("S04_Lompatan_PagiLebaran", [
  ["start", 1, 0, 540, 675, 1.06, { ease: "snap" }],
  ["berlalu", 1, 8, 540, 685, 1.28, { ease: "settle" }],
  ["memutih", 1, 2, 500, 695, 1.18, { ease: "glide" }],
  ["Lebaran", 1, 10, 540, 900, 1.32, { ease: "settle" }],
  ["end", 1, 0, 540, 895, 1.28, { ease: "glide" }],
]);

const s05Keys = withExtras("S05_Payoff_TerasRamai", [
  ["start", 1, 0, 465, 845, 1.18, { ease: "glide" }],
  ["ramai", 1, 8, 520, 815, 1.42, { ease: "settle" }],
  ["datang", 1, 8, 625, 830, 1.24, { ease: "settle" }],
  ["baru", 1, 8, 555, 825, 1.38, { ease: "settle" }],
  ["Tiga", 1, 4, 550, 845, 1.24, { ease: "glide" }],
  ["terasnya", 1, 10, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 0.99, { ease: "glide" }],
]);

const cues = soundCues([
  // S01 (7 cues)
  ["alley-rain-loop", 8, 0.05],
  ["keycard-beep", frame("S01_Hook_DuaKos", "kunci") - 2, 0.26],
  ["whoosh", frame("S01_Hook_DuaKos", "Ratna") - 6, 0.15],
  ["thermos-clink", frame("S01_Hook_DuaKos", "termos") - 2, 0.28],
  ["water", frame("S01_Hook_DuaKos", "merah") + 4, 0.14],
  ["pop", frame("S01_Hook_DuaKos", "malam") - 2, 0.27],
  ["whoosh", frame("S01_Hook_DuaKos", "Dua") - 4, 0.15],
  // S02 (9 cues)
  ["whoosh", times[1].startFrame + 2, 0.15],
  ["kitchen-warm-loop", times[1].startFrame + 10, 0.04],
  ["tick", frame("S02_Rutinitas_JahePintu", "sepuluh") - 2, 0.26],
  ["kettle-pour", frame("S02_Rutinitas_JahePintu", "menyeduh") + 2, 0.17],
  ["whoosh", frame("S02_Rutinitas_JahePintu", "Perantau") - 4, 0.17],
  ["door-creak", frame("S02_Rutinitas_JahePintu", "pintu") - 4, 0.16],
  ["thermos-clink", frame("S02_Rutinitas_JahePintu", "Minum") - 2, 0.28],
  ["pop", frame("S02_Rutinitas_JahePintu", "hangat") + 2, 0.27],
  ["tap", frame("S02_Rutinitas_JahePintu", "Tanpa") - 2, 0.26],
  // S03 (5 cues)
  ["night-rain-loop", times[2].startFrame + 6, 0.05],
  ["rain", times[2].startFrame + 20, 0.06],
  ["padlock-clink", frame("S03_Keraguan_EmpatKamar", "empat") - 2, 0.27],
  ["clunk", frame("S03_Keraguan_EmpatKamar", "termos") + 2, 0.26],
  ["pulse", frame("S03_Keraguan_EmpatKamar", "ragu"), 0.25],
  // S04 (6 cues)
  ["whoosh", times[3].startFrame - 6, 0.16],
  ["tick", frame("S04_Lompatan_PagiLebaran", "Dua") + 2, 0.26],
  ["ding", frame("S04_Lompatan_PagiLebaran", "berlalu") - 4, 0.31],
  ["slide", frame("S04_Lompatan_PagiLebaran", "memutih") + 2, 0.16],
  ["lebaran-morning-loop", frame("S04_Lompatan_PagiLebaran", "duduk") - 4, 0.05],
  ["rattle", frame("S04_Lompatan_PagiLebaran", "Lebaran") - 6, 0.24],
  // S05 (8 cues)
  ["warm-swell", times[4].startFrame + 2, 0.17],
  ["knock", frame("S05_Payoff_TerasRamai", "gang") - 4, 0.29],
  ["door-creak", frame("S05_Payoff_TerasRamai", "ramai") - 4, 0.17],
  ["lebaran-morning-loop", frame("S05_Payoff_TerasRamai", "Belasan") - 4, 0.05],
  ["clunk", frame("S05_Payoff_TerasRamai", "rantang") + 2, 0.28],
  ["thermos-clink", frame("S05_Payoff_TerasRamai", "Tiga") - 2, 0.29],
  ["sparkle", frame("S05_Payoff_TerasRamai", "terasnya"), 0.28],
  ["warm-swell", frame("S05_Payoff_TerasRamai", "Lebaran") - 12, 0.17],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Termos Merah Ibu Kos — Tiga Termos Jahe di Teras Bu Ratna",
  version: "1.0.0",
  channel: "negeri-dongeng",
  format: "kisah-hidup",
  staging: "stage-2d",
  composition: {
    id: "TermosMerahIbuKos",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "NEGERI DONGENG",
    title: "Termos Merah Ibu Kos",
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
      engine: `edge-tts id-ID-ArdiNeural (rate ${manifest.voiceSettings.rate})`,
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
      { words: ["dua", "belas", "tahun"], text: "12 tahun" },
      { words: ["jam", "sepuluh"], text: "22.00" },
      { words: ["empat", "kamar"], text: "4 kamar" },
      { words: ["tiga", "termos"], text: "3 termos" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "alley-and-kos-walls", layers: ["plaster", "stucco"] },
      { target: "alley-paving-and-porch-floor", layers: ["stone", "patches", "sand"] },
      { target: "porch-bench-doors-and-kitchen-table", layers: ["wood", "woodV"] },
      { target: "curtains-doormat-and-tablecloth", layers: ["fabric"] },
      { target: "porch-pots-and-alley-grass", layers: ["leaf", "grass", "grass2"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookDuaKos.tsx",
      beat: "Babak 1 — Kontras Dua Rumah Kos & Lompatan Waktu",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:alley-two-kos-houses",
        "new:three-red-thermoses-bench",
        "kit:Figure(bu-ratna)",
      ],
      light: "night",
      anchor: { x: 540, y: 850 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["puppet-sway", "spring-pop", "pulse-ripple"],
      cameraKeys: s01Keys,
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Berpindah dari gang malam dua rumah kos menuju dapur kecil tempat Bu Ratna menyeduh air jahe jam 22.00.",
      },
      lighting: {
        mood: "night",
        lights: [
          { x: 740, y: 540, radius: 270, color: "#FFD978", kind: "glow", source: "warm yellow bulb over wooden kos terrace and three red thermoses" },
          { x: 310, y: 580, radius: 240, color: "#9CCCE0", kind: "glow", source: "cool glass entrance and keycard reader of modern kos" },
        ],
        rays: [
          { x: 740, y: 540, angle: 126, length: 940, spread: 32, count: 4, color: "#FFE6A8", intensity: 0.34, source: "terrace lamp cone over red thermoses" },
        ],
        beats: [
          { at: Math.max(10, frame("S01_Hook_DuaKos", "termos") - times[0].startFrame), kind: "sweep", color: "#FFE3A0", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "sky", k: 40 },
        { id: "far-kampung-roofs", k: 5.5 },
        { id: "mid-alley-walls", k: 2.2 },
        { id: "two-kos-facade", k: 1.25 },
        { id: "actors", k: 1.0 },
        { id: "foreground", k: 0.64 },
      ],
      ambient: ["light night rain streaks", "steam rises softly from red thermoses", "porch pot leaves sway", "wet paving glints softly"],
      namedMoves: [
        {
          move: "pull-back",
          at: s01Keys[4].at,
          seconds: Number(((s01Keys[5].at - s01Keys[4].at) / FPS).toFixed(2)),
          beat: "membuka keseluruhan gang dua rumah kos saat narasi melompat dua belas tahun",
        },
      ],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02RutinitasJahePintu.tsx",
      beat: "Babak 2 — Air Jahe Jam 22.00, Mengantar ke Pintu & Ketimpangan",
      archetypeId: "split-screen",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:kitchen-ginger-pot",
        "new:wall-clock-2200",
        "new:three-red-thermoses-bench",
        "kit:Figure(bu-ratna)",
      ],
      light: "warm",
      anchor: { x: 540, y: 840 },
      cameraPreset: "slow-push-in",
      objectMotionPresets: ["puppet-sway", "spring-pop", "staggered-cascade"],
      cameraKeys: s02Keys,
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Peralihan waktu dari rutinitas malam hangat menuju malam hujan sunyi ketika empat kamar mulai kosong.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "day" },
          { at: Math.max(20, frame("S02_Rutinitas_JahePintu", "Minum") - times[1].startFrame), mood: "aha" },
          { at: Math.max(40, frame("S02_Rutinitas_JahePintu", "tetangga") - times[1].startFrame), mood: "cold" },
        ],
        lights: [
          { x: 510, y: 430, radius: 280, color: "#FFE099", kind: "glow", source: "warm hanging kitchen bulb over ginger pot and thermoses" },
          { x: 645, y: 610, radius: 240, color: "#FFD76A", kind: "glow", source: "warm doorway glow during thermos handover", on: [150, 440] },
        ],
        rays: [
          { x: 260, y: 520, angle: 34, length: 940, spread: 34, count: 4, color: "#FFE8B0", intensity: 0.34, source: "corridor doorway warm light" },
        ],
        beats: [
          { at: Math.max(8, frame("S02_Rutinitas_JahePintu", "Minum") - times[1].startFrame), kind: "pulse", color: "#FFE296", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-night-sky", k: 40 },
        { id: "outside-neighbor-fence", k: 3.4 },
        { id: "interior-back-wall", k: 1.25 },
        { id: "actors-action", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["ginger tea steam rises", "wall clock 22.00 ticks", "rain falls at corridor end", "dust motes glow under bulb"],
      namedMoves: [
        {
          move: "truck",
          at: s02Keys[5].at,
          seconds: Number(((s02Keys[6].at - s02Keys[5].at) / FPS).toFixed(2)),
          beat: "kamera menyusuri koridor mengikuti Bu Ratna menyerahkan termos merah di depan pintu kamar",
        },
      ],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03KeraguanEmpatKamar.tsx",
      beat: "Babak 3 — Keraguan Sunyi di Malam Hujan",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:four-padlocked-rooms",
        "new:faded-red-thermoses",
        "kit:Figure(bu-ratna)",
      ],
      light: "night",
      anchor: { x: 540, y: 830 },
      cameraPreset: "focus-dive",
      objectMotionPresets: ["puppet-sway", "pulse-ripple"],
      cameraKeys: s03Keys,
      focusPulls: [],
      transition: {
        type: "iris",
        origin: [0.5, 0.56],
        durationInFrames: OVERLAP_IRIS,
        move: "lingkaran menutup tepat pada termos merah pudar di bangku teras lalu membuka ke lompatan 12 tahun",
      },
      lighting: {
        mood: [
          { at: 0, mood: "night" },
          { at: Math.max(15, frame("S03_Keraguan_EmpatKamar", "ragu") - times[2].startFrame), mood: "tension" },
        ],
        lights: [
          { x: 540, y: 420, radius: 220, color: "#E6B87A", kind: "glow", flicker: 0.08, source: "dim porch bulb on rainy night" },
          { x: 290, y: 610, radius: 250, color: "#7AA4D6", kind: "glow", source: "cold blue rainy alley spill onto locked rooms" },
        ],
        rays: [
          { x: 290, y: 580, angle: 34, length: 920, spread: 26, count: 3, color: "#8FB6E0", intensity: 0.28, source: "rainy night terrace opening" },
        ],
        beats: [
          { at: Math.max(8, frame("S03_Keraguan_EmpatKamar", "ragu") - times[2].startFrame), kind: "pulse", color: "#8FB6E0", length: 16 },
        ],
      },
      drift: 5,
      impacts: [],
      planes: [
        { id: "outside-night-sky", k: 40 },
        { id: "outside-neighbor-fence", k: 3.4 },
        { id: "interior-back-wall", k: 1.25 },
        { id: "actors-action", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["rain streaks fall outside porch", "puddle ripples softly", "dim porch lamp flickers subtly"],
      namedMoves: [
        {
          move: "dolly-zoom",
          at: s03Keys[2].at,
          seconds: Number(((s03Keys[3].at - s03Keys[2].at) / FPS).toFixed(2)),
          beat: "Bu Ratna dan termos merah pudar tetap ukuran sementara deretan empat kamar kosong menekan mendekat",
        },
      ],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04LompatanPagiLebaran.tsx",
      beat: "Babak 4 — Lompatan Waktu 12 Tahun & Duduk Sendiri di Pagi Lebaran",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:time-leap-card-12y",
        "new:quiet-lebaran-terrace",
        "kit:Figure(bu-ratna-old)",
      ],
      light: "night",
      anchor: { x: 540, y: 820 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["spring-pop", "pulse-ripple", "puppet-sway"],
      cameraKeys: s04Keys,
      focusPulls: [],
      transition: {
        type: "light-leak",
        move: "sapuan cahaya pagi Lebaran keemasan membawa teras lengang menuju gang depan yang ramai",
      },
      lighting: {
        mood: [
          { at: 0, mood: "cold" },
          { at: Math.max(15, frame("S04_Lompatan_PagiLebaran", "duduk") - times[3].startFrame), mood: "day" },
        ],
        lights: [
          { x: 540, y: 520, radius: 240, color: "#D6C49A", kind: "glow", source: "soft quiet Lebaran morning bounce over wooden bench" },
          { x: 240, y: 740, radius: 220, color: "#9CC4EB", kind: "glow", source: "calm morning sky glow from alley opening" },
        ],
        rays: [
          { x: 240, y: 720, angle: 30, length: 880, spread: 24, count: 3, color: "#CFE2F5", intensity: 0.26, source: "calm Lebaran morning breeze" },
        ],
        beats: [
          { at: Math.max(8, frame("S04_Lompatan_PagiLebaran", "duduk") - times[3].startFrame), kind: "flash", color: "#DCEBFF", length: 12 },
        ],
      },
      drift: 4,
      impacts: [],
      planes: [
        { id: "sky", k: 40 },
        { id: "far-kampung-roofs", k: 5.5 },
        { id: "mid-alley-walls", k: 2.2 },
        { id: "terrace-cutaway-wall", k: 1.25 },
        { id: "actors-alone", k: 1.0 },
        { id: "foreground", k: 0.64 },
      ],
      ambient: ["window curtain sways in morning breeze", "thin morning clouds drift", "porch pot leaves move gently"],
      namedMoves: [
        {
          move: "crane",
          at: s04Keys[2].at,
          seconds: Number(((s04Keys[3].at - s04Keys[2].at) / FPS).toFixed(2)),
          beat: "kamera turun dari kartu 12 tahun dan atap teras ke Bu Ratna tua duduk sendiri di pagi Lebaran",
        },
      ],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05PayoffTerasRamai.tsx",
      beat: "Babak 5 — Gang Depan Ramai, Rantang Hangat & Tiga Termos Merah Baru",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:alley-lebaran-crowd",
        "new:rantang-and-new-thermoses",
        "new:three-red-thermoses-bench",
        "kit:Figure(bu-ratna-old)",
        "kit:Figure(alumni-lebaran)",
      ],
      light: "gold",
      anchor: { x: 540, y: 850 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["spring-pop", "staggered-cascade", "puppet-sway", "pulse-ripple"],
      cameraKeys: s05Keys,
      focusPulls: [],
      lighting: {
        mood: [
          { at: 0, mood: "day" },
          { at: Math.max(30, frame("S05_Payoff_TerasRamai", "Tiga") - times[4].startFrame), mood: "gold" },
        ],
        lights: [
          { x: 240, y: 470, radius: 380, color: "#FFDD8A", kind: "glow", source: "golden Lebaran morning sun pouring down campus alley" },
          { x: 520, y: 760, radius: 260, color: "#FFF2C8", kind: "glow", source: "warm sunlight glowing over three new red thermoses on wooden bench", on: [32, 340] },
        ],
        rays: [
          { x: 240, y: 470, angle: 28, length: 1360, spread: 38, count: 6, color: "#FFDD8A", intensity: 0.42, source: "golden Lebaran morning rays down alley" },
        ],
        beats: [
          { at: Math.max(8, frame("S05_Payoff_TerasRamai", "ramai") - times[4].startFrame), kind: "sweep", color: "#FFEAB0", length: 18 },
          { at: Math.max(12, frame("S05_Payoff_TerasRamai", "Tiga") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 20 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "sky", k: 40 },
        { id: "far-kampung-roofs", k: 5.5 },
        { id: "mid-alley-crowd", k: 2.2 },
        { id: "kos-terrace-wall", k: 1.25 },
        { id: "actors-payoff", k: 1.0 },
        { id: "foreground", k: 0.64 },
      ],
      ambient: ["golden morning dust sparkles in alley", "morning birds cross far sky", "steam rises from three new red thermoses", "porch pot leaves sway"],
      namedMoves: [
        {
          move: "land",
          at: s05Keys[4].at,
          seconds: Number(((s05Keys[5].at - s05Keys[4].at) / FPS).toFixed(2)),
          beat: "mendarat lebar membuka seluruh teras keemasan dengan tiga termos merah baru dan tamu Lebaran",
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
