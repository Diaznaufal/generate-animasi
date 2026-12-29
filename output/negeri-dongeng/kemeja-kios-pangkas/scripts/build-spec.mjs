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

// Total frames = audioDurationFrames (1718) + 24 buffer = 1742 (58.07s <= 60s hard limit).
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
    { id: "S01_Hook_DuaKios", words: 26, first: "Di" },
    { id: "S02_Rutinitas_SetrikaKursi", words: 32, first: "Tiap" },
    { id: "S03_Keraguan_GantunganKosong", words: 16, first: "Suatu" },
    { id: "S04_Lompatan_SewaKardus", words: 17, first: "Sepuluh" },
    { id: "S05_Payoff_PintuKemeja", words: 28, first: "Esok" },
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

const s01Keys = withExtras("S01_Hook_DuaKios", [
  ["start", 1, 0, 365, 860, 1.2, { ease: "glide" }],
  ["rambut", 1, 8, 405, 845, 1.38, { ease: "settle" }],
  ["tiga", 1, 6, 690, 835, 1.32, { ease: "settle" }],
  ["tirai", 1, 6, 650, 810, 1.48, { ease: "snap" }],
  ["kemudian", 1, 4, 605, 835, 1.36, { ease: "glide" }],
  ["tutup", 1, 10, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 850, 1.02, { ease: "glide" }],
]);

const s02Keys = withExtras("S02_Rutinitas_SetrikaKursi", [
  ["start", 1, 0, 520, 850, 1.12, { ease: "glide" }],
  ["kemeja", 1, 6, 495, 805, 1.38, { ease: "settle" }],
  ["licin", 1, 8, 560, 815, 1.24, { ease: "glide" }],
  ["Perantau", 1, 2, 405, 815, 1.28, { ease: "whip" }],
  ["wawancara", 1, 4, 415, 830, 1.38, { ease: "settle" }],
  ["Nak", 1, 12, 680, 835, 1.26, { ease: "settle" }],
  ["kusut", 1, 10, 610, 830, 1.38, { ease: "settle" }],
  ["warga", 1, 6, 565, 845, 1.18, { ease: "glide" }],
  ["merugi", 1, 14, 520, 855, 1.06, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 1.04, { ease: "glide" }],
]);

const s03Keys = withExtras("S03_Keraguan_GantunganKosong", [
  ["start", 1, 0, 540, 790, 1.08, { ease: "glide", lens: 1.0, roll: 0 }],
  ["kosong", 1, 8, 540, 825, 1.26, { ease: "glide", lens: 1.0, roll: -1 }],
  ["dingin", 1, 4, 510, 840, 1.36, { ease: "settle", lens: 1.0, roll: -2 }],
  ["kebaikannya", 1, 10, 510, 840, 1.36, { ease: "glide", lens: 1.44, roll: -3 }],
  ["diingat", 1, 14, 550, 845, 1.22, { ease: "settle", lens: 1.2, roll: 0 }],
  ["end", 1, 0, 540, 845, 1.26, { ease: "glide", lens: 1.18, roll: 0 }],
]);

const s04Keys = withExtras("S04_Lompatan_SewaKardus", [
  ["start", 1, 0, 540, 675, 1.08, { ease: "snap" }],
  ["berlalu", 1, 8, 540, 685, 1.26, { ease: "settle" }],
  ["lipat", 1, 2, 500, 695, 1.18, { ease: "glide" }],
  ["kardus", 1, 10, 540, 900, 1.34, { ease: "settle" }],
  ["end", 1, 0, 540, 895, 1.28, { ease: "glide" }],
]);

const s05Keys = withExtras("S05_Payoff_PintuKemeja", [
  ["start", 1, 0, 470, 845, 1.2, { ease: "glide" }],
  ["terbuka", 1, 8, 520, 820, 1.42, { ease: "settle" }],
  ["rapi", 1, 8, 625, 830, 1.24, { ease: "settle" }],
  ["sewa", 1, 8, 555, 825, 1.38, { ease: "settle" }],
  ["Tiga", 1, 4, 550, 845, 1.24, { ease: "glide" }],
  ["tirai", 1, 10, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 0.99, { ease: "glide" }],
]);

const cues = soundCues([
  // S01 (7 cues)
  ["alley-morning-loop", 8, 0.05],
  ["ring", frame("S01_Hook_DuaKios", "kios", 1) - 4, 0.25],
  ["whoosh", frame("S01_Hook_DuaKios", "Karno") - 6, 0.15],
  ["slide", frame("S01_Hook_DuaKios", "menggantung") - 4, 0.17],
  ["ping", frame("S01_Hook_DuaKios", "tiga") - 2, 0.28],
  ["cloth", frame("S01_Hook_DuaKios", "tirai") - 4, 0.25],
  ["whoosh", frame("S01_Hook_DuaKios", "Sepuluh") - 4, 0.15],
  // S02 (9 cues)
  ["whoosh", times[1].startFrame + 2, 0.15],
  ["kiosk-warm-loop", times[1].startFrame + 10, 0.04],
  ["tick", frame("S02_Rutinitas_SetrikaKursi", "enam") - 2, 0.26],
  ["steam-hiss", frame("S02_Rutinitas_SetrikaKursi", "menyetrika") + 4, 0.17],
  ["whoosh", frame("S02_Rutinitas_SetrikaKursi", "Perantau") - 4, 0.17],
  ["scissors-snip", frame("S02_Rutinitas_SetrikaKursi", "potong") - 2, 0.27],
  ["cloth", frame("S02_Rutinitas_SetrikaKursi", "Pakai") - 4, 0.26],
  ["pop", frame("S02_Rutinitas_SetrikaKursi", "Nak") + 2, 0.28],
  ["clunk", frame("S02_Rutinitas_SetrikaKursi", "kusut") - 2, 0.25],
  // S03 (4 cues)
  ["night-quiet-loop", times[2].startFrame + 6, 0.04],
  ["rattle", frame("S03_Keraguan_GantunganKosong", "kosong") - 4, 0.25],
  ["tap", frame("S03_Keraguan_GantunganKosong", "setrika") + 2, 0.27],
  ["pulse", frame("S03_Keraguan_GantunganKosong", "ragu"), 0.25],
  // S04 (6 cues)
  ["whoosh", times[3].startFrame - 6, 0.16],
  ["tick", frame("S04_Lompatan_SewaKardus", "Sepuluh") + 2, 0.26],
  ["ding", frame("S04_Lompatan_SewaKardus", "berlalu") - 4, 0.31],
  ["page", frame("S04_Lompatan_SewaKardus", "Sewa") + 2, 0.27],
  ["clunk", frame("S04_Lompatan_SewaKardus", "guntingnya") - 2, 0.28],
  ["cloth", frame("S04_Lompatan_SewaKardus", "kardus") - 2, 0.25],
  // S05 (7 cues)
  ["warm-swell", times[4].startFrame + 2, 0.17],
  ["knock", frame("S05_Payoff_PintuKemeja", "pintu") - 6, 0.31],
  ["door-creak", frame("S05_Payoff_PintuKemeja", "terbuka") - 2, 0.17],
  ["morning-glow-loop", frame("S05_Payoff_PintuKemeja", "Belasan") - 4, 0.05],
  ["tap", frame("S05_Payoff_PintuKemeja", "amplop") + 2, 0.29],
  ["slide", frame("S05_Payoff_PintuKemeja", "Tiga") - 4, 0.17],
  ["sparkle", frame("S05_Payoff_PintuKemeja", "tirai"), 0.28],
  ["warm-swell", frame("S05_Payoff_PintuKemeja", "tutup") - 12, 0.17],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Kemeja Kios Pangkas — Tiga Kemeja Putih di Balik Tirai Pak Karno",
  version: "1.0.0",
  channel: "negeri-dongeng",
  format: "kisah-hidup",
  staging: "stage-2d",
  composition: {
    id: "KemejaKiosPangkas",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "NEGERI DONGENG",
    title: "3 Kemeja di Kios Pangkas",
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
      { words: ["tiga", "kemeja"], text: "3 kemeja" },
      { words: ["tiga", "gantungan"], text: "3 gantungan" },
      { words: ["sepuluh", "tahun"], text: "10 tahun" },
      { words: ["jam", "enam"], text: "06.00" },
      { words: ["dua", "kali", "lipat"], text: "2x lipat" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "alley-and-kiosk-walls", layers: ["plaster", "stucco"] },
      { target: "alley-and-kiosk-floor", layers: ["stone", "patches", "sand"] },
      { target: "kiosk-wood-furniture-door", layers: ["wood", "woodV"] },
      { target: "curtain-apron-ironing-cloth", layers: ["fabric"] },
      { target: "alley-pots-and-grass", layers: ["leaf", "grass", "grass2"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookDuaKios.tsx",
      beat: "Babak 1 — Kontras Dua Kios & Lompatan Waktu",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:alley-two-barbershops",
        "new:curtain-three-shirts",
        "kit:Figure(pak-karno)",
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
        reason: "Masuk dari gang dua tempat pangkas ke meja setrika pagi jam 06.00 di dalam kios Pak Karno.",
      },
      lighting: {
        mood: "day",
        lights: [
          { x: 750, y: 540, radius: 260, color: "#FFD98A", kind: "glow", source: "warm yellow bulb inside wooden barbershop" },
          { x: 320, y: 580, radius: 240, color: "#BEE6F0", kind: "glow", source: "bright storefront glass of modern barbershop" },
        ],
        rays: [
          { x: 750, y: 540, angle: 128, length: 940, spread: 32, count: 4, color: "#FFE8B0", intensity: 0.34, source: "kiosk lamp glowing past curtain" },
        ],
        beats: [
          { at: Math.max(10, frame("S01_Hook_DuaKios", "tiga") - times[0].startFrame), kind: "sweep", color: "#FFE3A0", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "sky", k: 40 },
        { id: "far-city-roofs", k: 5.5 },
        { id: "mid-alley-walls", k: 2.2 },
        { id: "two-shops-facade", k: 1.25 },
        { id: "actors", k: 1.0 },
        { id: "foreground", k: 0.65 },
      ],
      ambient: ["clouds drift slowly", "alley pot leaves sway", "curtain corner sways gently", "morning dust motes float"],
      namedMoves: [
        {
          move: "pull-back",
          at: s01Keys[4].at,
          seconds: Number(((s01Keys[5].at - s01Keys[4].at) / FPS).toFixed(2)),
          beat: "membuka keseluruhan gang dua kios saat narasi melompat sepuluh tahun",
        },
      ],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02RutinitasSetrikaKursi.tsx",
      beat: "Babak 2 — Setrika Jam 06.00, Meminjamkan Kemeja & Ketimpangan",
      archetypeId: "split-screen",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:kiosk-ironing-table",
        "new:wall-clock-0600",
        "new:barber-chair-station",
        "kit:Figure(pak-karno)",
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
        reason: "Peralihan waktu dari sore redup di kios menuju malam sunyi saat tiga gantungan kosong.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "day" },
          { at: Math.max(20, frame("S02_Rutinitas_SetrikaKursi", "Pakai") - times[1].startFrame), mood: "aha" },
          { at: Math.max(40, frame("S02_Rutinitas_SetrikaKursi", "warga") - times[1].startFrame), mood: "cold" },
        ],
        lights: [
          { x: 520, y: 430, radius: 280, color: "#FFE099", kind: "glow", source: "morning sunbeam and mirror bulb over ironing table" },
          { x: 650, y: 610, radius: 240, color: "#FFD76A", kind: "glow", source: "warm lamp above barber chair handover", on: [150, 440] },
        ],
        rays: [
          { x: 260, y: 520, angle: 34, length: 940, spread: 34, count: 4, color: "#FFE8B0", intensity: 0.34, source: "morning window rays" },
        ],
        beats: [
          { at: Math.max(8, frame("S02_Rutinitas_SetrikaKursi", "Pakai") - times[1].startFrame), kind: "pulse", color: "#FFE296", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "outside-alley", k: 3.5 },
        { id: "kiosk-back-wall", k: 1.25 },
        { id: "actors-station", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["iron steam wisps rise", "wall clock ticks", "dust motes under mirror lamp", "curtain gently sways"],
      namedMoves: [
        {
          move: "truck",
          at: s02Keys[4].at,
          seconds: Number(((s02Keys[5].at - s02Keys[4].at) / FPS).toFixed(2)),
          beat: "kamera menyusuri kios dari kursi pangkas ke tangan Pak Karno menyerahkan kemeja putih",
        },
      ],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03KeraguanGantunganKosong.tsx",
      beat: "Babak 3 — Keraguan Sunyi di Depan Tiga Gantungan Kosong",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:empty-hangers-3",
        "new:cold-iron-table",
        "kit:Figure(pak-karno)",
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
        move: "lingkaran menutup tepat di setrika dingin di meja lalu membuka ke lompatan 10 tahun",
      },
      lighting: {
        mood: [
          { at: 0, mood: "night" },
          { at: Math.max(15, frame("S03_Keraguan_GantunganKosong", "ragu") - times[2].startFrame), mood: "tension" },
        ],
        lights: [
          { x: 540, y: 420, radius: 220, color: "#E6B87A", kind: "glow", flicker: 0.08, source: "dim mirror lamp in quiet night kiosk" },
          { x: 290, y: 610, radius: 250, color: "#7AA4D6", kind: "glow", source: "cold night light through kiosk window" },
        ],
        rays: [
          { x: 290, y: 580, angle: 34, length: 920, spread: 26, count: 3, color: "#8FB6E0", intensity: 0.28, source: "cold night alley window" },
        ],
        beats: [
          { at: Math.max(8, frame("S03_Keraguan_GantunganKosong", "ragu") - times[2].startFrame), kind: "pulse", color: "#8FB6E0", length: 16 },
        ],
      },
      drift: 5,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "outside-alley", k: 3.5 },
        { id: "kiosk-back-wall", k: 1.25 },
        { id: "actors-station", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["empty wooden hangers sway", "dust drifts slowly under dim lamp", "distant alley light blinks"],
      namedMoves: [
        {
          move: "dolly-zoom",
          at: s03Keys[2].at,
          seconds: Number(((s03Keys[3].at - s03Keys[2].at) / FPS).toFixed(2)),
          beat: "Pak Karno dan setrika dingin tetap ukuran sementara jendela gang malam membesar menekan",
        },
      ],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04LompatanSewaKardus.tsx",
      beat: "Babak 4 — Lompatan Waktu 10 Tahun, Sewa 2x & Mengemasi Gunting",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:time-leap-card-10y",
        "new:rent-notice-2x-box",
        "kit:Figure(pak-karno-old)",
      ],
      light: "night",
      anchor: { x: 540, y: 820 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["spring-pop", "pulse-ripple", "puppet-sway"],
      cameraKeys: s04Keys,
      focusPulls: [],
      transition: {
        type: "light-leak",
        move: "sapuan cahaya pagi keemasan membawa malam pengemasan kardus menuju pintu kios yang didorong terbuka",
      },
      lighting: {
        mood: [
          { at: 0, mood: "cold" },
          { at: Math.max(15, frame("S04_Lompatan_SewaKardus", "Sewa") - times[3].startFrame), mood: "night" },
        ],
        lights: [
          { x: 540, y: 520, radius: 240, color: "#D6C49A", kind: "glow", source: "dim bulb over mirror counter while packing" },
          { x: 240, y: 740, radius: 220, color: "#7CA9DB", kind: "glow", source: "cold night window beside rent notice" },
        ],
        rays: [
          { x: 240, y: 720, angle: 30, length: 880, spread: 24, count: 3, color: "#9CC4EB", intensity: 0.26, source: "night alley window" },
        ],
        beats: [
          { at: Math.max(8, frame("S04_Lompatan_SewaKardus", "dua") - times[3].startFrame), kind: "flash", color: "#B8DBFF", length: 12 },
        ],
      },
      drift: 4,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "outside-alley", k: 3.5 },
        { id: "kiosk-cutaway-wall", k: 1.25 },
        { id: "actors-packing", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["window curtain sways in night breeze", "dust floats above open cardboard box", "scissors steel glints"],
      namedMoves: [
        {
          move: "crane",
          at: s04Keys[2].at,
          seconds: Number(((s04Keys[3].at - s04Keys[2].at) / FPS).toFixed(2)),
          beat: "kamera turun dari kartu 10 tahun dan atap kios ke surat kenaikan sewa 2x dan kardus gunting",
        },
      ],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05PayoffPintuKemeja.tsx",
      beat: "Babak 5 — Pintu Terbuka, Amplop Sewa & Tiga Kemeja Putih Baru",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:kiosk-door-morning-crowd",
        "new:rent-envelope-counter",
        "new:curtain-three-shirts",
        "kit:Figure(pak-karno-old)",
        "kit:Figure(alumni-worker)",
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
          { at: Math.max(30, frame("S05_Payoff_PintuKemeja", "Tiga") - times[4].startFrame), mood: "gold" },
        ],
        lights: [
          { x: 240, y: 470, radius: 380, color: "#FFDD8A", kind: "glow", source: "golden morning sun pouring down the alley" },
          { x: 520, y: 760, radius: 260, color: "#FFF2C8", kind: "glow", source: "sunbeam streaming through opened wooden kiosk door", on: [32, 320] },
        ],
        rays: [
          { x: 240, y: 470, angle: 28, length: 1360, spread: 38, count: 6, color: "#FFDD8A", intensity: 0.42, source: "golden morning sun through kiosk doorway" },
        ],
        beats: [
          { at: Math.max(8, frame("S05_Payoff_PintuKemeja", "terbuka") - times[4].startFrame), kind: "sweep", color: "#FFEAB0", length: 18 },
          { at: Math.max(12, frame("S05_Payoff_PintuKemeja", "Tiga") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 20 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "far-city-roofs", k: 5.5 },
        { id: "outside-alley-crowd", k: 2.2 },
        { id: "kiosk-back-wall", k: 1.25 },
        { id: "actors-envelope", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["golden morning dust sparkles in doorway", "morning birds cross far sky", "curtain gently reveals three fresh white shirts", "alley pot leaves sway"],
      namedMoves: [
        {
          move: "land",
          at: s05Keys[4].at,
          seconds: Number(((s05Keys[5].at - s05Keys[4].at) / FPS).toFixed(2)),
          beat: "mendarat lebar membuka seluruh kios keemasan dengan tiga kemeja putih baru tergantung di balik tirai",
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
