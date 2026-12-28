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

// Total frames = audioDurationFrames (1708) + 24 buffer = 1732 (57.73s <= 60s hard limit).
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
    { id: "S01_Hook_PayungGerbang", words: 25, first: "Tiap" },
    { id: "S02_Rutinitas_LakbanGerbang", words: 31, first: "Di" },
    { id: "S03_Keraguan_PayungRobek", words: 19, first: "Suatu" },
    { id: "S04_Lompatan_AtapBocor", words: 17, first: "Lima" },
    { id: "S05_Payoff_BarisanPayung", words: 28, first: "Pagi" },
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

const s01Keys = withExtras("S01_Hook_PayungGerbang", [
  ["start", 1, 0, 360, 865, 1.2, { ease: "glide" }],
  ["berteduh", 1, 8, 410, 845, 1.38, { ease: "settle" }],
  ["dua", 1, 6, 690, 840, 1.32, { ease: "settle" }],
  ["lakban", 1, 6, 650, 810, 1.5, { ease: "snap" }],
  ["kemudian", 1, 4, 605, 835, 1.36, { ease: "glide" }],
  ["gang", 1, 14, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 850, 1.02, { ease: "glide" }],
]);

const s02Keys = withExtras("S02_Rutinitas_LakbanGerbang", [
  ["start", 1, 0, 520, 855, 1.1, { ease: "glide" }],
  ["patah", 1, 6, 495, 805, 1.38, { ease: "settle" }],
  ["hitam", 1, 8, 565, 815, 1.24, { ease: "glide" }],
  ["Tiap", 1, 4, 400, 765, 1.28, { ease: "whip" }],
  ["dua", 1, 6, 410, 825, 1.42, { ease: "settle" }],
  ["gerbang", 1, 18, 680, 840, 1.24, { ease: "settle" }],
  ["Nak", 1, 10, 610, 825, 1.42, { ease: "settle" }],
  ["basah", 1, 10, 565, 845, 1.2, { ease: "glide" }],
  ["rongsokan", 1, 16, 515, 855, 1.06, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 1.04, { ease: "glide" }],
]);

const s03Keys = withExtras("S03_Keraguan_PayungRobek", [
  ["start", 1, 0, 540, 810, 1.06, { ease: "glide", lens: 1.0, roll: 0 }],
  ["sepi", 1, 10, 540, 825, 1.24, { ease: "glide", lens: 1.0, roll: -1 }],
  ["robek", 1, 6, 505, 830, 1.38, { ease: "settle", lens: 1.0, roll: -2 }],
  ["semua", 1, 10, 505, 830, 1.38, { ease: "glide", lens: 1.44, roll: -3 }],
  ["diingat", 1, 16, 555, 840, 1.22, { ease: "settle", lens: 1.2, roll: 0 }],
  ["end", 1, 0, 540, 840, 1.26, { ease: "glide", lens: 1.18, roll: 0 }],
]);

const s04Keys = withExtras("S04_Lompatan_AtapBocor", [
  ["start", 1, 0, 540, 675, 1.08, { ease: "snap" }],
  ["berlalu", 1, 8, 540, 685, 1.26, { ease: "settle" }],
  ["membocorkan", 1, 0, 495, 695, 1.18, { ease: "glide" }],
  ["penuh", 1, 6, 540, 910, 1.34, { ease: "settle" }],
  ["end", 1, 0, 540, 905, 1.28, { ease: "glide" }],
]);

const s05Keys = withExtras("S05_Payoff_BarisanPayung", [
  ["start", 1, 0, 470, 845, 1.2, { ease: "glide" }],
  ["diketuk", 1, 10, 525, 820, 1.44, { ease: "settle" }],
  ["dewasa", 1, 8, 625, 830, 1.24, { ease: "settle" }],
  ["genteng", 1, 8, 555, 825, 1.38, { ease: "settle" }],
  ["gerimis", 1, 4, 550, 845, 1.22, { ease: "glide" }],
  ["gang", 1, 12, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 0.99, { ease: "glide" }],
]);

const cues = soundCues([
  // S01 (6 cues)
  ["ring", 6, 0.28],
  ["rain-loop", 12, 0.06],
  ["splash", frame("S01_Hook_PayungGerbang", "berteduh") - 6, 0.16],
  ["door-creak", frame("S01_Hook_PayungGerbang", "keluar") - 8, 0.16],
  ["clunk", frame("S01_Hook_PayungGerbang", "dua") - 4, 0.27],
  ["pop", frame("S01_Hook_PayungGerbang", "payung", 1) - 2, 0.28],
  ["whoosh", frame("S01_Hook_PayungGerbang", "deretan") - 8, 0.16],
  // S02 (8 cues)
  ["whoosh", times[1].startFrame + 2, 0.15],
  ["rain-shed-loop", times[1].startFrame + 10, 0.05],
  ["cloth", frame("S02_Rutinitas_LakbanGerbang", "melilit") - 2, 0.26],
  ["tap", frame("S02_Rutinitas_LakbanGerbang", "lakban"), 0.26],
  ["whoosh", frame("S02_Rutinitas_LakbanGerbang", "Tiap") - 4, 0.17],
  ["ding", frame("S02_Rutinitas_LakbanGerbang", "dua"), 0.3],
  ["pop", frame("S02_Rutinitas_LakbanGerbang", "murid") - 2, 0.29],
  ["splash", frame("S02_Rutinitas_LakbanGerbang", "basah") - 4, 0.15],
  // S03 (4 cues)
  ["rain-shed-loop", times[2].startFrame + 4, 0.04],
  ["cloth", frame("S03_Keraguan_PayungRobek", "robek") - 2, 0.25],
  ["tap", frame("S03_Keraguan_PayungRobek", "meletakkan") + 4, 0.28],
  ["pulse", frame("S03_Keraguan_PayungRobek", "ragu"), 0.25],
  // S04 (7 cues)
  ["whoosh", times[3].startFrame - 6, 0.16],
  ["tick", frame("S04_Lompatan_AtapBocor", "Lima") + 2, 0.26],
  ["ding", frame("S04_Lompatan_AtapBocor", "berlalu") - 4, 0.31],
  ["rain-roof-loop", frame("S04_Lompatan_AtapBocor", "hujan") - 4, 0.08],
  ["water", frame("S04_Lompatan_AtapBocor", "membocorkan") + 4, 0.26],
  ["water", frame("S04_Lompatan_AtapBocor", "tiga"), 0.29],
  ["water", frame("S04_Lompatan_AtapBocor", "penuh") - 2, 0.32],
  // S05 (7 cues)
  ["warm-swell", times[4].startFrame + 2, 0.17],
  ["knock", frame("S05_Payoff_BarisanPayung", "diketuk") - 6, 0.32],
  ["door-creak", frame("S05_Payoff_BarisanPayung", "Anak-anak") - 12, 0.16],
  ["clunk", frame("S05_Payoff_BarisanPayung", "tangga") - 2, 0.27],
  ["drizzle-morning-loop", frame("S05_Payoff_BarisanPayung", "Di") - 4, 0.05],
  ["pop", frame("S05_Payoff_BarisanPayung", "payung") - 2, 0.3],
  ["sparkle", frame("S05_Payoff_BarisanPayung", "gang"), 0.27],
  ["warm-swell", frame("S05_Payoff_BarisanPayung", "Yanto") - 6, 0.17],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Payung Gerbang Sekolah — Dua Puluh Payung Tambalan di Gudang Pak Yanto",
  version: "1.0.0",
  channel: "negeri-dongeng",
  format: "kisah-hidup",
  staging: "stage-2d",
  composition: {
    id: "PayungGerbangSekolah",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "NEGERI DONGENG",
    title: "20 Payung di Gerbang Sekolah",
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
      { words: ["dua", "puluh"], text: "20" },
      { words: ["lima", "belas", "tahun"], text: "15 tahun" },
      { words: ["jam", "dua"], text: "14.00" },
      { words: ["tiga", "ember"], text: "3 ember" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "school-and-alley-walls", layers: ["plaster", "stucco"] },
      { target: "schoolyard-and-alley-floor", layers: ["stone", "patches", "sand"] },
      { target: "shed-workbench-doors-ladder", layers: ["wood", "woodV"] },
      { target: "curtains-mats-stored-umbrellas", layers: ["fabric"] },
      { target: "schoolyard-trees-and-grass", layers: ["leaf", "grass", "grass2"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookPayungGerbang.tsx",
      beat: "Babak 1 — Kontras Sikap & Lompatan Waktu",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:school-gate-rain-set",
        "new:umbrella-bucket-20",
        "kit:Figure(pak-yanto)",
      ],
      light: "warm",
      anchor: { x: 540, y: 850 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["puppet-sway", "spring-pop", "pulse-ripple"],
      cameraKeys: s01Keys,
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Masuk dari halaman gerbang sekolah hujan ke ruang dalam meja kerja gudang Pak Yanto.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "cold" },
          { at: Math.max(20, frame("S01_Hook_PayungGerbang", "Pak") - times[0].startFrame), mood: "day" },
        ],
        lights: [
          { x: 760, y: 540, radius: 260, color: "#FFD98A", kind: "glow", source: "warm lamp above school shed doorway" },
        ],
        rays: [
          { x: 760, y: 540, angle: 132, length: 980, spread: 32, count: 4, color: "#FFE8B0", intensity: 0.34, source: "shed doorway lamp glow" },
        ],
        beats: [
          { at: Math.max(10, frame("S01_Hook_PayungGerbang", "dua") - times[0].startFrame), kind: "sweep", color: "#FFE3A0", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "sky", k: 40 },
        { id: "far-roofs-trees", k: 5.0 },
        { id: "school-building", k: 2.2 },
        { id: "gate-shed-wall", k: 1.25 },
        { id: "actors", k: 1.0 },
        { id: "foreground", k: 0.65 },
      ],
      ambient: ["rain streaks fall", "puddle ripples expand", "schoolyard trees sway", "clouds drift"],
      namedMoves: [
        {
          move: "pull-back",
          at: s01Keys[4].at,
          seconds: Number(((s01Keys[5].at - s01Keys[4].at) / FPS).toFixed(2)),
          beat: "membuka keseluruhan gerbang hujan saat narasi melompat 15 tahun ke deretan payung",
        },
      ],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02RutinitasLakbanGerbang.tsx",
      beat: "Babak 2 — Merawat Payung, Hujan Jam 14.00 & Ketimpangan",
      archetypeId: "split-screen",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:shed-workbench-tape",
        "new:school-clock-1400",
        "kit:Figure(pak-yanto)",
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
        reason: "Peralihan waktu dari jam pulang hujan sore menuju gerbang sepi dan gudang redup saat senja.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "day" },
          { at: Math.max(20, frame("S02_Rutinitas_LakbanGerbang", "Pakai") - times[1].startFrame), mood: "aha" },
        ],
        lights: [
          { x: 520, y: 420, radius: 280, color: "#FFE099", kind: "glow", source: "hanging yellow lamp over shed workbench" },
          { x: 640, y: 620, radius: 240, color: "#FFD76A", kind: "glow", source: "school porch lamp over gate handover", on: [130, 460] },
        ],
        rays: [
          { x: 520, y: 420, angle: 90, length: 920, spread: 36, count: 4, color: "#FFE8B0", intensity: 0.32, source: "hanging shed lamp" },
        ],
        beats: [
          { at: Math.max(8, frame("S02_Rutinitas_LakbanGerbang", "Pakai") - times[1].startFrame), kind: "pulse", color: "#FFE296", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "sky", k: 40 },
        { id: "outside-yard", k: 3.2 },
        { id: "shed-gate-wall", k: 1.25 },
        { id: "actors", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["dust motes under shed lamp", "afternoon rain outside window", "puddle ripples at gate"],
      namedMoves: [
        {
          move: "truck",
          at: s02Keys[4].at,
          seconds: Number(((s02Keys[5].at - s02Keys[4].at) / FPS).toFixed(2)),
          beat: "kamera menyusuri gerbang hujan dari jam 14.00 ke tangan Pak Yanto menyerahkan payung",
        },
      ],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03KeraguanPayungRobek.tsx",
      beat: "Babak 3 — Keraguan Sunyi di Gudang Redup",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:torn-umbrella-last",
        "new:duct-tape-roll-table",
        "kit:Figure(pak-yanto)",
      ],
      light: "night",
      anchor: { x: 540, y: 830 },
      cameraPreset: "focus-dive",
      objectMotionPresets: ["puppet-sway", "pulse-ripple"],
      cameraKeys: s03Keys,
      focusPulls: [],
      transition: {
        type: "iris",
        origin: [0.5, 0.54],
        durationInFrames: OVERLAP_IRIS,
        move: "lingkaran menutup tepat di payung robek dan lakban meja lalu membuka ke lompatan 15 tahun",
      },
      lighting: {
        mood: [
          { at: 0, mood: "night" },
          { at: Math.max(15, frame("S03_Keraguan_PayungRobek", "meletakkan") - times[2].startFrame), mood: "tension" },
        ],
        lights: [
          { x: 540, y: 420, radius: 220, color: "#E6B87A", kind: "glow", flicker: 0.08, source: "dim hanging shed bulb at dusk" },
          { x: 300, y: 620, radius: 260, color: "#7AA4D6", kind: "glow", source: "cold dusk light through shed window" },
        ],
        rays: [
          { x: 300, y: 580, angle: 34, length: 940, spread: 26, count: 3, color: "#8FB6E0", intensity: 0.28, source: "cold dusk window light" },
        ],
        beats: [
          { at: Math.max(8, frame("S03_Keraguan_PayungRobek", "meletakkan") - times[2].startFrame), kind: "pulse", color: "#8FB6E0", length: 16 },
        ],
      },
      drift: 5,
      impacts: [],
      planes: [
        { id: "window-sky", k: 40 },
        { id: "outside-yard", k: 3.2 },
        { id: "shed-back-wall", k: 1.25 },
        { id: "actors-workbench", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["slow lamp sway", "dust drifts in dim cone", "gentle rain streaks outside window"],
      namedMoves: [
        {
          move: "dolly-zoom",
          at: s03Keys[2].at,
          seconds: Number(((s03Keys[3].at - s03Keys[2].at) / FPS).toFixed(2)),
          beat: "Pak Yanto dan lakban tetap ukuran sementara jendela gerbang gelap di belakangnya membesar menekan",
        },
      ],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04LompatanAtapBocor.tsx",
      beat: "Babak 4 — Lompatan Waktu 15 Tahun & Kontrakan Bocor",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:time-leap-card-15y",
        "new:leaking-roof-buckets-3",
        "kit:Figure(pak-yanto-old)",
      ],
      light: "night",
      anchor: { x: 540, y: 820 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["spring-pop", "pulse-ripple", "puppet-sway"],
      cameraKeys: s04Keys,
      focusPulls: [],
      transition: {
        type: "light-leak",
        move: "sapuan cahaya pagi keemasan membawa malam kontrakan bocor menuju ketukan pintu pagi",
      },
      lighting: {
        mood: [
          { at: 0, mood: "cold" },
          { at: Math.max(15, frame("S04_Lompatan_AtapBocor", "hujan") - times[3].startFrame), mood: "night" },
        ],
        lights: [
          { x: 540, y: 520, radius: 240, color: "#D6C49A", kind: "glow", source: "dim ceiling bulb inside rented house" },
          { x: 240, y: 740, radius: 220, color: "#7CA9DB", kind: "glow", source: "night storm light through window curtain" },
        ],
        rays: [
          { x: 240, y: 720, angle: 30, length: 880, spread: 24, count: 3, color: "#9CC4EB", intensity: 0.26, source: "stormy night window" },
        ],
        beats: [
          { at: Math.max(8, frame("S04_Lompatan_AtapBocor", "tiga") - times[3].startFrame), kind: "flash", color: "#B8DBFF", length: 12 },
        ],
      },
      drift: 4,
      impacts: [],
      planes: [
        { id: "sky", k: 40 },
        { id: "far-alley-houses", k: 5.5 },
        { id: "kontrakan-wall", k: 1.25 },
        { id: "actors-buckets", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["raindrops drip into three buckets", "water ripples rise", "window curtain sways in night breeze"],
      namedMoves: [
        {
          move: "crane",
          at: s04Keys[2].at,
          seconds: Number(((s04Keys[3].at - s04Keys[2].at) / FPS).toFixed(2)),
          beat: "kamera turun dari atap genteng bocor mengikuti tetesan air ke tiga ember penuh di lantai",
        },
      ],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05PayoffBarisanPayung.tsx",
      beat: "Babak 5 — Pintu Diketuk, Tangga & Barisan Payung di Gang",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:kontrakan-doorway-morning",
        "new:alley-umbrella-parade",
        "kit:Figure(pak-yanto-old)",
        "kit:Figure(adult-alumni)",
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
          { at: Math.max(30, frame("S05_Payoff_BarisanPayung", "Di") - times[4].startFrame), mood: "gold" },
        ],
        lights: [
          { x: 220, y: 460, radius: 380, color: "#FFDD8A", kind: "glow", source: "golden morning sun at end of alley" },
          { x: 520, y: 760, radius: 240, color: "#FFF2C8", kind: "glow", source: "sunbeam streaming through opened kontrakan door", on: [36, 260] },
        ],
        rays: [
          { x: 220, y: 460, angle: 28, length: 1360, spread: 38, count: 6, color: "#FFDD8A", intensity: 0.42, source: "golden morning sun over alley" },
        ],
        beats: [
          { at: Math.max(8, frame("S05_Payoff_BarisanPayung", "Anak-anak") - times[4].startFrame), kind: "sweep", color: "#FFEAB0", length: 18 },
          { at: Math.max(12, frame("S05_Payoff_BarisanPayung", "deretan") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 20 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "sky", k: 40 },
        { id: "far-alley-houses", k: 5.5 },
        { id: "alley-walls-mid", k: 2.2 },
        { id: "kontrakan-door-wall", k: 1.25 },
        { id: "actors-umbrellas", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["golden morning drizzle sparkles", "morning birds cross far sky", "umbrellas bob gently", "warm dust motes in doorway"],
      namedMoves: [
        {
          move: "land",
          at: s05Keys[4].at,
          seconds: Number(((s05Keys[5].at - s05Keys[4].at) / FPS).toFixed(2)),
          beat: "mendarat lebar ke seluruh gang sempit yang dipenuhi deretan payung warna-warni di bawah gerimis emas",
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
