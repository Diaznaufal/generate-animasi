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
    { id: "S01_Hook_DuaKios", words: 26, first: "Di" },
    { id: "S02_Rutinitas_PercaSeragam", words: 32, first: "Tiap" },
    { id: "S03_Keraguan_DuaBenang", words: 19, first: "Suatu" },
    { id: "S04_Lompatan_TutupMesin", words: 15, first: "Lima" },
    { id: "S05_Payoff_BarisanSeragam", words: 29, first: "Esok" },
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
  ["pesta", 1, 8, 405, 845, 1.38, { ease: "settle" }],
  ["peti", 1, 6, 690, 840, 1.32, { ease: "settle" }],
  ["putih", 1, 6, 650, 815, 1.48, { ease: "snap" }],
  ["kemudian", 1, 4, 605, 840, 1.36, { ease: "glide" }],
  ["rapi", 1, 10, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 850, 1.02, { ease: "glide" }],
]);

const s02Keys = withExtras("S02_Rutinitas_PercaSeragam", [
  ["start", 1, 0, 520, 850, 1.12, { ease: "glide" }],
  ["kain", 1, 6, 495, 805, 1.38, { ease: "settle" }],
  ["kayunya", 1, 8, 560, 815, 1.24, { ease: "glide" }],
  ["Keluarga", 1, 2, 405, 815, 1.28, { ease: "whip" }],
  ["robek", 1, 4, 415, 830, 1.38, { ease: "settle" }],
  ["rapi", 1, 0, 420, 835, 1.16, { ease: "glide" }],
  ["Nak", 1, 12, 680, 835, 1.26, { ease: "settle" }],
  ["Upahnya", 1, 10, 610, 830, 1.38, { ease: "settle" }],
  ["sebelah", 1, 6, 565, 845, 1.18, { ease: "glide" }],
  ["rugi", 1, 14, 520, 855, 1.06, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 1.04, { ease: "glide" }],
]);

const s03Keys = withExtras("S03_Keraguan_DuaBenang", [
  ["start", 1, 0, 540, 790, 1.08, { ease: "glide", lens: 1.0, roll: 0 }],
  ["sepi", 1, 8, 540, 825, 1.26, { ease: "glide", lens: 1.0, roll: -1 }],
  ["perca", 1, 4, 510, 845, 1.36, { ease: "settle", lens: 1.0, roll: -2 }],
  ["redup", 1, 10, 510, 845, 1.36, { ease: "glide", lens: 1.44, roll: -3 }],
  ["meneruskan", 1, 14, 550, 850, 1.22, { ease: "settle", lens: 1.2, roll: 0 }],
  ["end", 1, 0, 540, 850, 1.26, { ease: "glide", lens: 1.18, roll: 0 }],
]);

const s04Keys = withExtras("S04_Lompatan_TutupMesin", [
  ["start", 1, 0, 540, 675, 1.08, { ease: "snap" }],
  ["berlalu", 1, 8, 540, 685, 1.26, { ease: "settle" }],
  ["kabur", 1, 2, 500, 695, 1.18, { ease: "glide" }],
  ["tuanya", 1, 10, 540, 900, 1.34, { ease: "settle" }],
  ["end", 1, 0, 540, 895, 1.28, { ease: "glide" }],
]);

const s05Keys = withExtras("S05_Payoff_BarisanSeragam", [
  ["start", 1, 0, 470, 845, 1.2, { ease: "glide" }],
  ["ramai", 1, 8, 520, 820, 1.42, { ease: "settle" }],
  ["kerja", 1, 8, 625, 830, 1.24, { ease: "settle" }],
  ["baru", 1, 8, 555, 825, 1.38, { ease: "settle" }],
  ["Peti", 1, 4, 550, 845, 1.24, { ease: "glide" }],
  ["barisan", 1, 10, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 0.99, { ease: "glide" }],
]);

const cues = soundCues([
  // S01 (7 cues)
  ["market-morning-loop", 8, 0.05],
  ["ring", frame("S01_Hook_DuaKios", "kios", 1) - 4, 0.25],
  ["whoosh", frame("S01_Hook_DuaKios", "Lastri") - 6, 0.15],
  ["chest-lid", frame("S01_Hook_DuaKios", "peti") - 4, 0.17],
  ["cloth", frame("S01_Hook_DuaKios", "perca") - 2, 0.26],
  ["pop", frame("S01_Hook_DuaKios", "putih") - 2, 0.27],
  ["whoosh", frame("S01_Hook_DuaKios", "Lima") - 4, 0.15],
  // S02 (9 cues)
  ["whoosh", times[1].startFrame + 2, 0.15],
  ["kiosk-warm-loop", times[1].startFrame + 10, 0.04],
  ["tick", frame("S02_Rutinitas_PercaSeragam", "tujuh") - 2, 0.26],
  ["scissors-snip", frame("S02_Rutinitas_PercaSeragam", "potongan") + 2, 0.28],
  ["whoosh", frame("S02_Rutinitas_PercaSeragam", "Keluarga") - 4, 0.17],
  ["sewing-pedal", frame("S02_Rutinitas_PercaSeragam", "menyambungnya") - 2, 0.17],
  ["cloth", frame("S02_Rutinitas_PercaSeragam", "Coba") - 4, 0.26],
  ["pop", frame("S02_Rutinitas_PercaSeragam", "Nak") + 2, 0.28],
  ["coin", frame("S02_Rutinitas_PercaSeragam", "Upahnya") - 2, 0.27],
  // S03 (5 cues)
  ["night-rain-loop", times[2].startFrame + 6, 0.05],
  ["rain", times[2].startFrame + 20, 0.06],
  ["tap", frame("S03_Keraguan_DuaBenang", "dua") - 2, 0.26],
  ["clunk", frame("S03_Keraguan_DuaBenang", "perca") + 2, 0.26],
  ["pulse", frame("S03_Keraguan_DuaBenang", "ragu"), 0.25],
  // S04 (6 cues)
  ["whoosh", times[3].startFrame - 6, 0.16],
  ["tick", frame("S04_Lompatan_TutupMesin", "Lima") + 2, 0.26],
  ["ding", frame("S04_Lompatan_TutupMesin", "berlalu") - 4, 0.31],
  ["slide", frame("S04_Lompatan_TutupMesin", "kabur") + 2, 0.16],
  ["cloth", frame("S04_Lompatan_TutupMesin", "menyelimuti") - 2, 0.27],
  ["rattle", frame("S04_Lompatan_TutupMesin", "tuanya") - 4, 0.25],
  // S05 (7 cues)
  ["warm-swell", times[4].startFrame + 2, 0.17],
  ["knock", frame("S05_Payoff_BarisanSeragam", "depan") - 6, 0.3],
  ["door-creak", frame("S05_Payoff_BarisanSeragam", "ramai") - 4, 0.17],
  ["morning-glow-loop", frame("S05_Payoff_BarisanSeragam", "Mereka") - 4, 0.05],
  ["clunk", frame("S05_Payoff_BarisanSeragam", "mesin") + 2, 0.28],
  ["cloth", frame("S05_Payoff_BarisanSeragam", "Peti") - 2, 0.27],
  ["sparkle", frame("S05_Payoff_BarisanSeragam", "barisan"), 0.28],
  ["warm-swell", frame("S05_Payoff_BarisanSeragam", "rapi") - 12, 0.17],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Peti Perca Bu Lastri — Potongan Kain Merah Putih di Bawah Meja Penjahit",
  version: "1.0.0",
  channel: "negeri-dongeng",
  format: "kisah-hidup",
  staging: "stage-2d",
  composition: {
    id: "PetiPercaBuLastri",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "NEGERI DONGENG",
    title: "Peti Perca Bu Lastri",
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
      { words: ["lima", "belas", "tahun"], text: "15 tahun" },
      { words: ["jam", "tujuh"], text: "07.00" },
      { words: ["dua", "gulung"], text: "2 gulung" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "market-alley-and-kiosk-walls", layers: ["plaster", "stucco"] },
      { target: "market-alley-and-kiosk-floor", layers: ["stone", "patches", "sand"] },
      { target: "kiosk-wood-table-chest-door", layers: ["wood", "woodV"] },
      { target: "scrap-fabrics-cover-canopy", layers: ["fabric"] },
      { target: "market-pots-and-grass", layers: ["leaf", "grass", "grass2"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookDuaKios.tsx",
      beat: "Babak 1 — Kontras Dua Kios Pasar & Lompatan Waktu",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:market-two-tailor-shops",
        "new:red-white-scrap-chest",
        "kit:Figure(bu-lastri)",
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
        reason: "Berpindah dari lorong pasar dua kios ke meja mesin jahit pagi jam 07.00 di dalam kios Bu Lastri.",
      },
      lighting: {
        mood: "day",
        lights: [
          { x: 750, y: 540, radius: 260, color: "#FFD98A", kind: "glow", source: "warm yellow bulb inside wooden tailor kiosk" },
          { x: 320, y: 580, radius: 240, color: "#BEE6F0", kind: "glow", source: "bright storefront glass of party gown boutique" },
        ],
        rays: [
          { x: 750, y: 540, angle: 128, length: 940, spread: 32, count: 4, color: "#FFE8B0", intensity: 0.34, source: "kiosk lamp glowing over scrap chest" },
        ],
        beats: [
          { at: Math.max(10, frame("S01_Hook_DuaKios", "peti") - times[0].startFrame), kind: "sweep", color: "#FFE3A0", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "sky", k: 40 },
        { id: "far-market-roofs", k: 5.5 },
        { id: "mid-alley-walls", k: 2.2 },
        { id: "two-shops-facade", k: 1.25 },
        { id: "actors", k: 1.0 },
        { id: "foreground", k: 0.65 },
      ],
      ambient: ["clouds drift slowly", "market pot leaves sway", "glass showcase glints softly", "morning dust motes float"],
      namedMoves: [
        {
          move: "pull-back",
          at: s01Keys[4].at,
          seconds: Number(((s01Keys[5].at - s01Keys[4].at) / FPS).toFixed(2)),
          beat: "membuka keseluruhan lorong pasar dua kios saat narasi melompat lima belas tahun",
        },
      ],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02RutinitasPercaSeragam.tsx",
      beat: "Babak 2 — Perca Jam 07.00, Menyambung Seragam & Ketimpangan",
      archetypeId: "split-screen",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:sewing-machine-vintage",
        "new:wall-clock-0700",
        "new:red-white-scrap-chest",
        "kit:Figure(bu-lastri)",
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
        reason: "Peralihan waktu dari sore meredup di kios menuju malam hujan sunyi saat benang tinggal dua gulung.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "day" },
          { at: Math.max(20, frame("S02_Rutinitas_PercaSeragam", "Coba") - times[1].startFrame), mood: "aha" },
          { at: Math.max(40, frame("S02_Rutinitas_PercaSeragam", "sebelah") - times[1].startFrame), mood: "cold" },
        ],
        lights: [
          { x: 520, y: 430, radius: 280, color: "#FFE099", kind: "glow", source: "morning sunbeam and hanging bulb over sewing table" },
          { x: 650, y: 610, radius: 240, color: "#FFD76A", kind: "glow", source: "warm lamp above uniform handover", on: [150, 440] },
        ],
        rays: [
          { x: 260, y: 520, angle: 34, length: 940, spread: 34, count: 4, color: "#FFE8B0", intensity: 0.34, source: "morning window rays" },
        ],
        beats: [
          { at: Math.max(8, frame("S02_Rutinitas_PercaSeragam", "Coba") - times[1].startFrame), kind: "pulse", color: "#FFE296", length: 16 },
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
      ambient: ["wall clock ticks", "treadle wheel turns steadily", "cloth dust motes under lamp", "hanging patterns sway gently"],
      namedMoves: [
        {
          move: "truck",
          at: s02Keys[5].at,
          seconds: Number(((s02Keys[6].at - s02Keys[5].at) / FPS).toFixed(2)),
          beat: "kamera menyusuri meja jahit ke tangan Bu Lastri menyerahkan seragam merah putih rapi ke anak",
        },
      ],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03KeraguanDuaBenang.tsx",
      beat: "Babak 3 — Keraguan Sunyi di Malam Hujan",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:thread-rack-two-spools",
        "new:red-white-scrap-chest",
        "kit:Figure(bu-lastri)",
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
        move: "lingkaran menutup tepat di peti kain perca di bawah lampu redup lalu membuka ke lompatan 15 tahun",
      },
      lighting: {
        mood: [
          { at: 0, mood: "night" },
          { at: Math.max(15, frame("S03_Keraguan_DuaBenang", "ragu") - times[2].startFrame), mood: "tension" },
        ],
        lights: [
          { x: 540, y: 420, radius: 220, color: "#E6B87A", kind: "glow", flicker: 0.08, source: "dim sewing lamp in rainy night kiosk" },
          { x: 290, y: 610, radius: 250, color: "#7AA4D6", kind: "glow", source: "cold rainy night light through kiosk window" },
        ],
        rays: [
          { x: 290, y: 580, angle: 34, length: 920, spread: 26, count: 3, color: "#8FB6E0", intensity: 0.28, source: "cold rainy night alley window" },
        ],
        beats: [
          { at: Math.max(8, frame("S03_Keraguan_DuaBenang", "ragu") - times[2].startFrame), kind: "pulse", color: "#8FB6E0", length: 16 },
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
      ambient: ["rain streaks fall outside window", "dust drifts slowly under dim lamp", "empty hangers sway faintly"],
      namedMoves: [
        {
          move: "dolly-zoom",
          at: s03Keys[2].at,
          seconds: Number(((s03Keys[3].at - s03Keys[2].at) / FPS).toFixed(2)),
          beat: "Bu Lastri dan peti perca tetap ukuran sementara jendela hujan malam membesar menekan",
        },
      ],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04LompatanTutupMesin.tsx",
      beat: "Babak 4 — Lompatan Waktu 15 Tahun & Menyelimuti Mesin Jahit Tua",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:time-leap-card-15y",
        "new:covered-sewing-machine",
        "kit:Figure(bu-lastri-old)",
      ],
      light: "night",
      anchor: { x: 540, y: 820 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["spring-pop", "pulse-ripple", "puppet-sway"],
      cameraKeys: s04Keys,
      focusPulls: [],
      transition: {
        type: "light-leak",
        move: "sapuan cahaya pagi keemasan membawa penutupan mesin jahit tua menuju pagi ramai di depan kios",
      },
      lighting: {
        mood: [
          { at: 0, mood: "cold" },
          { at: Math.max(15, frame("S04_Lompatan_TutupMesin", "Mata") - times[3].startFrame), mood: "night" },
        ],
        lights: [
          { x: 540, y: 520, radius: 240, color: "#D6C49A", kind: "glow", source: "dim bulb over covered vintage sewing machine" },
          { x: 240, y: 740, radius: 220, color: "#7CA9DB", kind: "glow", source: "cold dusk window beside sewing table" },
        ],
        rays: [
          { x: 240, y: 720, angle: 30, length: 880, spread: 24, count: 3, color: "#9CC4EB", intensity: 0.26, source: "dusk market window" },
        ],
        beats: [
          { at: Math.max(8, frame("S04_Lompatan_TutupMesin", "menyelimuti") - times[3].startFrame), kind: "flash", color: "#B8DBFF", length: 12 },
        ],
      },
      drift: 4,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "outside-alley", k: 3.5 },
        { id: "kiosk-cutaway-wall", k: 1.25 },
        { id: "actors-covering", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["window curtain sways in dusk breeze", "dust floats over vintage sewing machine", "dust cover cloth settles"],
      namedMoves: [
        {
          move: "crane",
          at: s04Keys[2].at,
          seconds: Number(((s04Keys[3].at - s04Keys[2].at) / FPS).toFixed(2)),
          beat: "kamera turun dari kartu 15 tahun dan atap kios ke tangan Bu Lastri tua menyelimuti mesin jahit",
        },
      ],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05PayoffBarisanSeragam.tsx",
      beat: "Babak 5 — Depan Kios Ramai, Mesin Jahit Baru & Barisan Seragam Rapi",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:kiosk-door-uniform-crowd",
        "new:new-sewing-machine-counter",
        "new:chest-new-fabrics",
        "kit:Figure(bu-lastri-old)",
        "kit:Figure(alumni-uniforms)",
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
          { at: Math.max(30, frame("S05_Payoff_BarisanSeragam", "Peti") - times[4].startFrame), mood: "gold" },
        ],
        lights: [
          { x: 240, y: 470, radius: 380, color: "#FFDD8A", kind: "glow", source: "golden morning sun pouring down market alley" },
          { x: 520, y: 760, radius: 260, color: "#FFF2C8", kind: "glow", source: "sunbeam streaming through opened wooden kiosk door", on: [32, 340] },
        ],
        rays: [
          { x: 240, y: 470, angle: 28, length: 1360, spread: 38, count: 6, color: "#FFDD8A", intensity: 0.42, source: "golden morning sun through kiosk doorway" },
        ],
        beats: [
          { at: Math.max(8, frame("S05_Payoff_BarisanSeragam", "ramai") - times[4].startFrame), kind: "sweep", color: "#FFEAB0", length: 18 },
          { at: Math.max(12, frame("S05_Payoff_BarisanSeragam", "Peti") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 20 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "far-market-roofs", k: 5.5 },
        { id: "outside-alley-crowd", k: 2.2 },
        { id: "kiosk-back-wall", k: 1.25 },
        { id: "actors-payoff", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["golden morning dust sparkles in doorway", "morning birds cross far sky", "new fabric rolls gleam in chest", "market pot leaves sway"],
      namedMoves: [
        {
          move: "land",
          at: s05Keys[4].at,
          seconds: Number(((s05Keys[5].at - s05Keys[4].at) / FPS).toFixed(2)),
          beat: "mendarat lebar membuka seluruh kios keemasan dengan peti berisi kain baru dan barisan seragam rapi",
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
