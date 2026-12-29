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
    { id: "S01_Hook_DuaLapak", words: 26, first: "Di" },
    { id: "S02_Rutinitas_GerobakTeras", words: 29, first: "Tiap" },
    { id: "S03_Keraguan_MalamHujan", words: 18, first: "Suatu" },
    { id: "S04_Lompatan_TerasSepi", words: 15, first: "Delapan" },
    { id: "S05_Payoff_TamanBaca", words: 31, first: "Esok" },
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

const s01Keys = withExtras("S01_Hook_DuaLapak", [
  ["start", 1, 0, 365, 860, 1.2, { ease: "glide" }],
  ["bekas", 1, 6, 405, 845, 1.38, { ease: "settle" }],
  ["utuh", 1, 6, 690, 835, 1.32, { ease: "settle" }],
  ["terasnya", 1, 6, 650, 810, 1.48, { ease: "snap" }],
  ["kemudian", 1, 4, 605, 835, 1.36, { ease: "glide" }],
  ["sepi", 1, 10, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 850, 1.02, { ease: "glide" }],
]);

const s02Keys = withExtras("S02_Rutinitas_GerobakTeras", [
  ["start", 1, 0, 520, 850, 1.12, { ease: "glide" }],
  ["gerobak", 1, 6, 495, 805, 1.38, { ease: "settle" }],
  ["teras", 1, 8, 560, 815, 1.24, { ease: "glide" }],
  ["Anak", 1, 2, 405, 815, 1.28, { ease: "whip" }],
  ["bersila", 1, 4, 425, 828, 1.32, { ease: "glide" }],
  ["sini", 1, 2, 415, 830, 1.38, { ease: "settle" }],
  ["timbangannya", 1, 4, 680, 835, 1.26, { ease: "settle" }],
  ["berkurang", 1, 10, 610, 830, 1.38, { ease: "settle" }],
  ["tetangga", 1, 6, 565, 845, 1.18, { ease: "glide" }],
  ["sendiri", 1, 14, 520, 855, 1.06, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 1.04, { ease: "glide" }],
]);

const s03Keys = withExtras("S03_Keraguan_MalamHujan", [
  ["start", 1, 0, 540, 790, 1.08, { ease: "glide", lens: 1.0, roll: 0 }],
  ["sobek", 1, 8, 540, 825, 1.26, { ease: "glide", lens: 1.0, roll: -1 }],
  ["timbangan", 1, 4, 510, 840, 1.36, { ease: "settle", lens: 1.0, roll: -2 }],
  ["satu", 1, 8, 510, 840, 1.36, { ease: "glide", lens: 1.44, roll: -3 }],
  ["buku", 2, 14, 550, 845, 1.22, { ease: "settle", lens: 1.2, roll: 0 }],
  ["end", 1, 0, 540, 845, 1.26, { ease: "glide", lens: 1.18, roll: 0 }],
]);

const s04Keys = withExtras("S04_Lompatan_TerasSepi", [
  ["start", 1, 0, 540, 675, 1.08, { ease: "snap" }],
  ["berlalu", 1, 8, 540, 685, 1.26, { ease: "settle" }],
  ["memutih", 1, 2, 500, 695, 1.18, { ease: "glide" }],
  ["sepi", 1, 10, 540, 900, 1.34, { ease: "settle" }],
  ["end", 1, 0, 540, 895, 1.28, { ease: "glide" }],
]);

const s05Keys = withExtras("S05_Payoff_TamanBaca", [
  ["start", 1, 0, 470, 845, 1.2, { ease: "glide" }],
  ["gang", 1, 8, 520, 820, 1.42, { ease: "settle" }],
  ["ubinnya", 1, 8, 625, 830, 1.24, { ease: "settle" }],
  ["buku", 1, 8, 555, 825, 1.38, { ease: "settle" }],
  ["Papan", 1, 4, 550, 845, 1.24, { ease: "glide" }],
  ["terpasang", 1, 10, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 0.99, { ease: "glide" }],
]);

const cues = soundCues([
  // S01 (7 cues)
  ["alley-morning-loop", 8, 0.05],
  ["rattle", frame("S01_Hook_DuaLapak", "menimbang") - 4, 0.27],
  ["whoosh", frame("S01_Hook_DuaLapak", "Darman") - 6, 0.15],
  ["page", frame("S01_Hook_DuaLapak", "menyisihkan") - 4, 0.25],
  ["tap", frame("S01_Hook_DuaLapak", "rak") - 2, 0.28],
  ["ping", frame("S01_Hook_DuaLapak", "terasnya") - 2, 0.26],
  ["whoosh", frame("S01_Hook_DuaLapak", "Delapan") - 4, 0.15],
  // S02 (9 cues)
  ["whoosh", times[1].startFrame + 2, 0.15],
  ["porch-afternoon-loop", times[1].startFrame + 10, 0.04],
  ["tick", frame("S02_Rutinitas_GerobakTeras", "lima") - 2, 0.26],
  ["cart-creak", frame("S02_Rutinitas_GerobakTeras", "gerobak") - 4, 0.17],
  ["cloth", frame("S02_Rutinitas_GerobakTeras", "mengelap") + 2, 0.25],
  ["whoosh", frame("S02_Rutinitas_GerobakTeras", "Anak") - 4, 0.17],
  ["page", frame("S02_Rutinitas_GerobakTeras", "bersila") - 2, 0.26],
  ["pop", frame("S02_Rutinitas_GerobakTeras", "Nak") + 2, 0.28],
  ["clunk", frame("S02_Rutinitas_GerobakTeras", "berkurang") - 2, 0.26],
  // S03 (4 cues)
  ["rain", times[2].startFrame + 6, 0.06],
  ["page", frame("S03_Keraguan_MalamHujan", "sobek") - 4, 0.26],
  ["rattle", frame("S03_Keraguan_MalamHujan", "timbangan") - 2, 0.27],
  ["pulse", frame("S03_Keraguan_MalamHujan", "ragu"), 0.25],
  // S04 (6 cues)
  ["whoosh", times[3].startFrame - 6, 0.16],
  ["tick", frame("S04_Lompatan_TerasSepi", "Delapan") + 2, 0.26],
  ["ding", frame("S04_Lompatan_TerasSepi", "berlalu") - 4, 0.31],
  ["quiet-dusk-loop", frame("S04_Lompatan_TerasSepi", "Rambut") + 2, 0.04],
  ["cart-creak", frame("S04_Lompatan_TerasSepi", "gerobaknya") - 2, 0.15],
  ["clunk", frame("S04_Lompatan_TerasSepi", "diam") - 2, 0.25],
  // S05 (8 cues)
  ["warm-swell", times[4].startFrame + 2, 0.17],
  ["morning-glow-loop", times[4].startFrame + 14, 0.05],
  ["footsteps-crowd", frame("S05_Payoff_TamanBaca", "langkah") - 4, 0.16],
  ["slide", frame("S05_Payoff_TamanBaca", "rak") - 4, 0.17],
  ["clunk", frame("S05_Payoff_TamanBaca", "kardus") - 2, 0.27],
  ["knock", frame("S05_Payoff_TamanBaca", "Papan") - 2, 0.31],
  ["sparkle", frame("S05_Payoff_TamanBaca", "terpasang"), 0.28],
  ["warm-swell", frame("S05_Payoff_TamanBaca", "sepi") - 12, 0.17],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Rak Buku Tukang Loak — Tumpukan Buku yang Tak Pernah Ditimbang Pak Darman",
  version: "1.0.0",
  channel: "negeri-dongeng",
  format: "kisah-hidup",
  staging: "stage-2d",
  composition: {
    id: "RakBukuTukangLoak",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "NEGERI DONGENG",
    title: "Rak Buku di Teras Pak Darman",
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
      engine: `edge-tts ${manifest.voiceId} (rate ${manifest.voiceSettings.rate})`,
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
      { words: ["delapan", "belas", "tahun"], text: "18 tahun" },
      { words: ["jam", "lima"], text: "17.00" },
      { words: ["dua", "buku"], text: "2 buku" },
      { words: ["satu", "buku"], text: "1 buku" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "alley-and-porch-walls", layers: ["plaster", "stucco"] },
      { target: "alley-and-porch-floor", layers: ["stone", "patches", "sand"] },
      { target: "handcart-shelf-porch-wood", layers: ["wood", "woodV"] },
      { target: "mat-rag-and-scale-sack", layers: ["fabric"] },
      { target: "alley-pots-and-grass", layers: ["leaf", "grass", "grass2"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookDuaLapak.tsx",
      beat: "Babak 1 — Kontras Dua Lapak & Lompatan Waktu",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:alley-two-scrap-stalls",
        "new:hanging-scale-sack",
        "new:porch-book-shelf",
        "kit:Figure(pak-darman)",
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
        reason: "Berpindah dari pandangan luar gang dua lapak ke rutinitas sore jam 17.00 di teras Pak Darman.",
      },
      lighting: {
        mood: "day",
        lights: [
          { x: 750, y: 540, radius: 260, color: "#FFD98A", kind: "glow", source: "warm yellow bulb under Pak Darman wooden porch" },
          { x: 320, y: 580, radius: 240, color: "#C6DFE8", kind: "glow", source: "bright morning sky reflection on neighbor zinc stall" },
        ],
        rays: [
          { x: 750, y: 540, angle: 128, length: 940, spread: 32, count: 4, color: "#FFE8B0", intensity: 0.34, source: "morning sun across kampung porch bookshelf" },
        ],
        beats: [
          { at: Math.max(10, frame("S01_Hook_DuaLapak", "rak") - times[0].startFrame), kind: "sweep", color: "#FFE3A0", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "sky", k: 40 },
        { id: "far-kampung-roofs", k: 5.5 },
        { id: "mid-alley-houses", k: 2.2 },
        { id: "two-stalls-facade", k: 1.25 },
        { id: "actors", k: 1.0 },
        { id: "foreground", k: 0.65 },
      ],
      ambient: ["clouds drift slowly", "alley pot leaves sway", "clothesline gently sways", "hanging scale gently swings"],
      namedMoves: [
        {
          move: "pull-back",
          at: s01Keys[4].at,
          seconds: Number(((s01Keys[5].at - s01Keys[4].at) / FPS).toFixed(2)),
          beat: "membuka keseluruhan gang kampung dan teras rak buku saat narasi melompat delapan belas tahun",
        },
      ],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02RutinitasGerobakTeras.tsx",
      beat: "Babak 2 — Mengelap Buku Jam 17.00, Anak Bersila & Ketimpangan",
      archetypeId: "split-screen",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:wooden-handcart-cardboard",
        "new:wall-clock-1700",
        "new:porch-book-shelf",
        "kit:Figure(pak-darman)",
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
        reason: "Peralihan waktu dari senja meredup di teras menuju malam hujan sunyi saat keraguan datang.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "day" },
          { at: Math.max(20, frame("S02_Rutinitas_GerobakTeras", "Baca") - times[1].startFrame), mood: "aha" },
          { at: Math.max(40, frame("S02_Rutinitas_GerobakTeras", "tetangga") - times[1].startFrame), mood: "cold" },
        ],
        lights: [
          { x: 520, y: 430, radius: 280, color: "#FFE099", kind: "glow", source: "warm 17.00 afternoon sun over handcart and bookshelf" },
          { x: 430, y: 620, radius: 240, color: "#FFD76A", kind: "glow", source: "warm porch glow over children sitting on woven mat", on: [150, 380] },
        ],
        rays: [
          { x: 260, y: 520, angle: 34, length: 940, spread: 34, count: 4, color: "#FFE8B0", intensity: 0.34, source: "low afternoon sun rays across kampung porch" },
        ],
        beats: [
          { at: Math.max(8, frame("S02_Rutinitas_GerobakTeras", "Baca") - times[1].startFrame), kind: "pulse", color: "#FFE296", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "outside-alley", k: 3.5 },
        { id: "porch-wall-shelf", k: 1.25 },
        { id: "actors-porch", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["dust motes rise as cloth wipes cover", "wall clock 17.00 ticks", "scale needle subtly sways", "porch pot leaves sway"],
      namedMoves: [
        {
          move: "truck",
          at: s02Keys[5].at,
          seconds: Number(((s02Keys[6].at - s02Keys[5].at) / FPS).toFixed(2)),
          beat: "kamera menyamping dari anak-anak membaca di tikar ke karung timbangan rendah dan tetangga di gang",
        },
      ],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03KeraguanMalamHujan.tsx",
      beat: "Babak 3 — Malam Hujan, Dua Buku Sobek & Ragu di Depan Timbangan",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:torn-books-money-bench",
        "new:hanging-scale-sack",
        "kit:Figure(pak-darman)",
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
        move: "lingkaran menutup tepat di satu buku di tangan Pak Darman lalu membuka ke lompatan 18 tahun",
      },
      lighting: {
        mood: [
          { at: 0, mood: "night" },
          { at: Math.max(15, frame("S03_Keraguan_MalamHujan", "ragu") - times[2].startFrame), mood: "tension" },
        ],
        lights: [
          { x: 540, y: 420, radius: 220, color: "#E6B87A", kind: "glow", flicker: 0.08, source: "dim yellow porch bulb over rainy night bench" },
          { x: 290, y: 610, radius: 250, color: "#7AA4D6", kind: "glow", source: "cold blue rainlight from dark kampung alley" },
        ],
        rays: [
          { x: 290, y: 580, angle: 34, length: 920, spread: 26, count: 3, color: "#8FB6E0", intensity: 0.28, source: "cold rain curtain along porch eaves" },
        ],
        beats: [
          { at: Math.max(8, frame("S03_Keraguan_MalamHujan", "ragu") - times[2].startFrame), kind: "pulse", color: "#8FB6E0", length: 16 },
        ],
      },
      drift: 5,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "outside-alley", k: 3.5 },
        { id: "porch-wall-shelf", k: 1.25 },
        { id: "actors-porch", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["night rain streaks outside porch", "roof eaves drip slowly", "hanging scale sack sways gently"],
      namedMoves: [
        {
          move: "dolly-zoom",
          at: s03Keys[2].at,
          seconds: Number(((s03Keys[3].at - s03Keys[2].at) / FPS).toFixed(2)),
          beat: "Pak Darman dan satu buku di atas timbangan tetap ukuran sementara tirai hujan gang membesar menekan",
        },
      ],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04LompatanTerasSepi.tsx",
      beat: "Babak 4 — Lompatan Waktu 18 Tahun & Gerobak Terparkir Diam",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:time-leap-card-18y",
        "new:wooden-handcart-cardboard",
        "kit:Figure(pak-darman-old)",
      ],
      light: "night",
      anchor: { x: 540, y: 820 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["spring-pop", "pulse-ripple", "puppet-sway"],
      cameraKeys: s04Keys,
      focusPulls: [],
      transition: {
        type: "light-leak",
        move: "sapuan cahaya pagi keemasan membawa teras sepi menuju gang ramai penuh langkah kaki",
      },
      lighting: {
        mood: [
          { at: 0, mood: "cold" },
          { at: Math.max(15, frame("S04_Lompatan_TerasSepi", "gerobaknya") - times[3].startFrame), mood: "night" },
        ],
        lights: [
          { x: 540, y: 520, radius: 240, color: "#D6C49A", kind: "glow", source: "soft evening porch bulb above aged Pak Darman" },
          { x: 240, y: 740, radius: 220, color: "#7CA9DB", kind: "glow", source: "cool dusk sky beside still parked handcart" },
        ],
        rays: [
          { x: 240, y: 720, angle: 30, length: 880, spread: 24, count: 3, color: "#9CC4EB", intensity: 0.26, source: "dusk light across empty porch" },
        ],
        beats: [
          { at: Math.max(8, frame("S04_Lompatan_TerasSepi", "diam") - times[3].startFrame), kind: "flash", color: "#B8DBFF", length: 12 },
        ],
      },
      drift: 4,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "outside-alley", k: 3.5 },
        { id: "porch-cutaway-wall", k: 1.25 },
        { id: "actors-aged-porch", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["window curtain sways in evening air", "dust floats over parked wooden cart", "single dry leaf drifts past porch"],
      namedMoves: [
        {
          move: "crane",
          at: s04Keys[2].at,
          seconds: Number(((s04Keys[3].at - s04Keys[2].at) / FPS).toFixed(2)),
          beat: "kamera turun vertikal dari kartu 18 tahun menuju Pak Darman berambut putih dan gerobak diam",
        },
      ],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05PayoffTamanBaca.tsx",
      beat: "Babak 5 — Gang Ramai, Rak Baru & Papan Taman Baca Pak Darman",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:porch-book-shelf",
        "new:taman-baca-signboard",
        "kit:Figure(pak-darman-old)",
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
          { at: Math.max(30, frame("S05_Payoff_TamanBaca", "Papan") - times[4].startFrame), mood: "gold" },
        ],
        lights: [
          { x: 240, y: 470, radius: 380, color: "#FFDD8A", kind: "glow", source: "golden morning sun pouring down the kampung alley" },
          { x: 540, y: 740, radius: 280, color: "#FFF2C8", kind: "glow", source: "warm golden highlight on Taman Baca Pak Darman signboard", on: [32, 360] },
        ],
        rays: [
          { x: 240, y: 470, angle: 28, length: 1360, spread: 38, count: 6, color: "#FFDD8A", intensity: 0.42, source: "golden morning sun sweeping across new bookshelf" },
        ],
        beats: [
          { at: Math.max(8, frame("S05_Payoff_TamanBaca", "gang") - times[4].startFrame), kind: "sweep", color: "#FFEAB0", length: 18 },
          { at: Math.max(12, frame("S05_Payoff_TamanBaca", "Papan") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 20 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "far-kampung-roofs", k: 5.5 },
        { id: "outside-alley-crowd", k: 2.2 },
        { id: "porch-wall-new-shelf", k: 1.25 },
        { id: "actors-taman-baca", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["golden morning dust sparkles across porch", "morning birds cross far sky", "alley pot leaves sway", "soft gleam on wooden signboard"],
      namedMoves: [
        {
          move: "land",
          at: s05Keys[4].at,
          seconds: Number(((s05Keys[5].at - s05Keys[4].at) / FPS).toFixed(2)),
          beat: "mendarat lebar membuka seluruh teras keemasan dengan rak baru dan papan Taman Baca Pak Darman",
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
