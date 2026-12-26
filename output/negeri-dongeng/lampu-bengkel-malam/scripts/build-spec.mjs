// Builds .motion/production-spec.json and src/sfx-durations.json from measured Edge-TTS word timings.
// Run from the project folder: node scripts/build-spec.mjs
import path from "node:path";
import { fileURLToPath } from "node:url";
import { audioSeconds, createSpec, readJson, soundCues, soundFrames, writeJson } from "../src/kit/spec-kit.mjs";

const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const words = readJson(path.join(PROJECT, "public/audio/narration-words.json"));
const manifest = readJson(path.join(PROJECT, ".motion/audio-manifest.json"));

const FPS = 30;
const lastWordEndFrame = Math.ceil(words.at(-1).end * FPS);
const hold = Math.max(25, manifest.narration.recommendedFrames - lastWordEndFrame);

const specTools = createSpec({
  words,
  fps: FPS,
  overlap: 0, // pov-3d hard-cuts on one continuous story clock
  lead: 8,
  hold,
  keyLead: 6,
  scenes: [
    { id: "S01_Kontras_Dua_Bengkel", words: 27, first: "Dua" },
    { id: "S02_Rutinitas_Sepi", words: 27, first: "Setiap" },
    { id: "S03_Menolong_Malam", words: 31, first: "Tapi" },
    { id: "S04_Keraguan_Hujan", words: 39, first: "Suatu" },
    { id: "S05_Lompatan_12_Tahun", words: 31, first: "Dua" },
    { id: "S06_Ketukan_Pagi", words: 32, first: "Pagi" },
    { id: "S07_Lampu_Menyala_Lagi", words: 23, first: "Menjelang" },
  ],
});

const { times, frame, totalFrames } = specTools;

// Helper to build a pov-3d shot with start/end in seconds and absolute frame keys.
const makeShot = ({ id, startFrame, endFrame, drift = 2, focus = 4, dof = 2, transition, keys }) => ({
  id,
  start: Number((startFrame / FPS).toFixed(3)),
  end: Number((endFrame / FPS).toFixed(3)),
  drift,
  focus,
  dof,
  ...(transition ? { transition } : {}),
  keys: keys.map(([at, pos, target, ease = "glide", roll = 0, f = 935]) => ({
    at,
    pos,
    target,
    f,
    ease,
    roll,
  })),
});

// Exact story cut frames tied to measured spoken words (cut = beat - 4 frames).
const s01Start = times[0].startFrame;
const s01End = s01Start + times[0].durationInFrames;
const s01Cut = frame("S01_Kontras_Dua_Bengkel", "satu", 2) - 4;

const s02Start = times[1].startFrame;
const s02End = s02Start + times[1].durationInFrames;
const s02Cut = frame("S02_Rutinitas_Sepi", "Sering", 1) - 4;

const s03Start = times[2].startFrame;
const s03End = s03Start + times[2].durationInFrames;
const s03Cut1 = frame("S03_Menolong_Malam", "tangannya", 1) - 4;
const s03Cut2 = frame("S03_Menolong_Malam", "Di", 1) - 4;

const s04Start = times[3].startFrame;
const s04End = s04Start + times[3].durationInFrames;
const s04Cut = frame("S04_Keraguan_Hujan", "Tangannya", 1) - 4;

const s05Start = times[4].startFrame;
const s05End = s05Start + times[4].durationInFrames;
const s05Cut1 = frame("S05_Lompatan_12_Tahun", "Suatu", 1) - 4;
const s05Cut2 = frame("S05_Lompatan_12_Tahun", "Untuk", 1) - 4;

const s06Start = times[5].startFrame;
const s06End = s06Start + times[5].durationInFrames;
const s06Cut = frame("S06_Ketukan_Pagi", "Tak", 1) - 4;

const s07Start = times[6].startFrame;
const s07End = s07Start + times[6].durationInFrames;
const s07Cut = frame("S07_Lampu_Menyala_Lagi", "Malam", 1) - 4;

const mid = (a, b, r = 0.5) => Math.round(a + (b - a) * r);

// 44 audio cues (~2.0s per cue, matching negeri-dongeng channel-defaults.json secondsPerCue=2 and cueVolumes).
const cues = soundCues([
  // S01 (6 cues)
  ["evening-road", 0, 0.05],
  ["iron-gate", frame("S01_Kontras_Dua_Bengkel", "tutup", 1) - 4, 0.17],
  ["clunk", frame("S01_Kontras_Dua_Bengkel", "sore", 1), 0.28],
  ["switch-click", s01Cut + 6, 0.32],
  ["bulb-hum", s01Cut + 12, 0.04],
  ["ping", frame("S01_Kontras_Dua_Bengkel", "tahun", 1), 0.26],

  // S02 (6 cues)
  ["night-crickets", s02Start + 2, 0.06],
  ["tap", frame("S02_Rutinitas_Sepi", "bangku", 1), 0.25],
  ["water", frame("S02_Rutinitas_Sepi", "bak", 1), 0.24],
  ["bulb-hum", frame("S02_Rutinitas_Sepi", "bohlam", 1), 0.04],
  ["motor-pass", s02Cut + 8, 0.15],
  ["tick", frame("S02_Rutinitas_Sepi", "tiga", 1), 0.26],

  // S03 (8 cues)
  ["motor-approach", s03Start + 4, 0.18],
  ["clunk", frame("S03_Menolong_Malam", "bocor", 1), 0.30],
  ["splash", s03Cut1 + 4, 0.32],
  ["water", frame("S03_Menolong_Malam", "bekerja", 1) + 12, 0.08],
  ["tap", frame("S03_Menolong_Malam", "uang", 1), 0.28],
  ["cloth", frame("S03_Menolong_Malam", "melambai", 1), 0.24],
  ["motor-leave", frame("S03_Menolong_Malam", "dulu", 1) + 4, 0.16],
  ["whoosh", s03Cut2, 0.16],

  // S04 (8 cues)
  ["heavy-rain", s04Start + 2, 0.09],
  ["page", frame("S04_Keraguan_Hujan", "Tagihan", 1), 0.25],
  ["rattle", frame("S04_Keraguan_Hujan", "tehnya", 1), 0.26],
  ["tick", frame("S04_Keraguan_Hujan", "Jam", 1), 0.06],
  ["rain", frame("S04_Keraguan_Hujan", "kosong", 1), 0.08],
  ["switch-click", frame("S04_Keraguan_Hujan", "sakelar", 1) + 2, 0.35],
  ["power-drop", frame("S04_Keraguan_Hujan", "padam", 1), 0.17],
  ["pulse", frame("S04_Keraguan_Hujan", "sendirian", 1) - 4, 0.24],

  // S05 (6 cues)
  ["whoosh", s05Start + 2, 0.18],
  ["tick", frame("S05_Lompatan_12_Tahun", "berlalu", 1), 0.16],
  ["traffic-loop", frame("S05_Lompatan_12_Tahun", "ramai", 1), 0.07],
  ["cloth", s05Cut1 + 6, 0.24],
  ["night-crickets", s05Cut2 + 4, 0.06],
  ["crack", frame("S05_Lompatan_12_Tahun", "padam", 1), 0.24],

  // S06 (6 cues)
  ["sparkle", s06Start - 6, 0.17],
  ["knock", frame("S06_Ketukan_Pagi", "diketuk", 1) - 4, 0.33],
  ["slide", frame("S06_Ketukan_Pagi", "teras", 1) - 6, 0.16],
  ["morning-birds", frame("S06_Ketukan_Pagi", "buruh", 1), 0.06],
  ["clunk", frame("S06_Ketukan_Pagi", "termos", 1), 0.29],
  ["page", frame("S06_Ketukan_Pagi", "amplop", 1), 0.26],

  // S07 (5 cues)
  ["switch-click", frame("S07_Lampu_Menyala_Lagi", "sakelar", 1) + 2, 0.35],
  ["sparkle", frame("S07_Lampu_Menyala_Lagi", "menyala", 1), 0.30],
  ["chatter-warm", s07Cut + 4, 0.06],
  ["whoosh", frame("S07_Lampu_Menyala_Lagi", "penuh", 1) - 4, 0.14],
  ["warm-chord", frame("S07_Lampu_Menyala_Lagi", "menjaganya", 1) - 6, 0.28],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Lampu Bengkel Malam — Satu Bohlam Kuning di Pinggir Jalan Sepi",
  version: "1.0.0",
  channel: "negeri-dongeng",
  format: "kisah-hidup",
  staging: "pov-3d",
  fps: FPS,
  composition: {
    id: "LampuBengkelMalam",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "NEGERI DONGENG",
    title: "Lampu Bengkel Tengah Malam",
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
      { words: ["jam", "lima", "sore"], text: "jam 5 sore" },
      { words: ["Dua", "belas", "tahun"], text: "12 tahun" },
      { words: ["tiga", "malam"], text: "3 malam" },
      { words: ["angka", "satu"], text: "01.00" },
      { words: ["Pagi", "keempat"], text: "Pagi ke-4" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "workshop-and-interior-walls", layers: ["plaster", "stucco"] },
      { target: "road-asphalt-and-cement-floor", layers: ["stone", "patches", "sand"] },
      { target: "bench-table-door-and-bed-wood", layers: ["wood", "woodV"] },
      { target: "curtain-rag-and-blanket-cloth", layers: ["fabric"] },
      { target: "roadside-trees-and-grass", layers: ["leaf", "grass", "grass2"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/pov/LampuBengkelPov.tsx",
      beat: "Babak 1 — Kontras Dua Bengkel & Lompatan Waktu",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:workshop-roadside-3d",
        "new:folding-iron-gate",
        "new:hanging-bulb-glow",
        "kit:Person(pak-wawan)",
        "kit:Person(opposite-owner)",
      ],
      light: "warm",
      objectMotionPresets: ["puppet-sway", "spring-pop"],
      cameraKeys: [],
      shots: [
        makeShot({
          id: "S01_1_SeberangTutup",
          startFrame: s01Start,
          endFrame: s01Cut,
          drift: 2,
          focus: 7.4,
          dof: 2,
          keys: [
            [s01Start, [-4.2, 1.75, 2.2], [0.0, 1.35, 8.4], "glide", 0],
            [mid(s01Start, s01Cut, 0.62), [-3.4, 1.65, 3.0], [0.2, 1.30, 8.4], "settle", 0],
            [s01Cut, [-3.1, 1.62, 3.2], [0.3, 1.28, 8.4], "glide", 0],
          ],
        }),
        makeShot({
          id: "S01_2_BohlamWawan",
          startFrame: s01Cut,
          endFrame: s01End,
          drift: 2,
          focus: 5.5,
          dof: 2,
          keys: [
            [s01Cut, [3.6, 1.05, 3.8], [-0.2, 1.45, -1.8], "glide", 0],
            [mid(s01Cut, s01End, 0.36), [2.8, 1.18, 2.6], [-0.2, 1.40, -1.8], "snap", 0],
            [s01End, [2.1, 1.25, 1.6], [-0.2, 1.35, -1.8], "settle", 0],
          ],
        }),
      ],
      focusPulls: [],
      transition: {
        type: "cut",
        reason: "Potongan bersih dari perbandingan dua bengkel menuju rutinitas malam Pak Wawan.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "day" },
          { at: s01Cut - s01Start, mood: "night" },
        ],
        lights: [
          { x: 900, y: 260, radius: 320, color: "#F6C87A", kind: "glow", source: "dusk sun over road" },
          { x: 540, y: 520, radius: 280, color: "#FFD36E", kind: "pool", source: "Pak Wawan hanging yellow bulb" },
        ],
        rays: [
          { x: 540, y: 500, angle: 90, length: 900, spread: 42, count: 4, color: "#FFD36E", intensity: 0.32, source: "yellow bulb cone" },
        ],
        beats: [
          { at: Math.max(8, s01Cut - s01Start + 6), kind: "pulse", color: "#FFD36E", length: 16 },
        ],
      },
      drift: 2,
      impacts: [],
    },
    {
      ...times[1],
      componentPath: "src/pov/LampuBengkelPov.tsx",
      beat: "Babak 2a — Rutinitas Malam & Jalan Sepi",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "new:workshop-roadside-3d",
        "new:water-tub-tire",
        "new:wooden-bench-3d",
        "new:counter-badge-3malam",
        "kit:Person(pak-wawan)",
      ],
      light: "night",
      objectMotionPresets: ["puppet-sway", "pulse-ripple"],
      cameraKeys: [],
      shots: [
        makeShot({
          id: "S02_1_BangkuBakAir",
          startFrame: s02Start,
          endFrame: s02Cut,
          drift: 3,
          focus: 3.4,
          dof: 2.5,
          keys: [
            [s02Start, [2.4, 1.55, -0.2], [-0.5, 0.95, -2.2], "glide", 0],
            [mid(s02Start, s02Cut, 0.64), [1.9, 1.48, -0.5], [-0.4, 0.95, -2.1], "settle", 0],
            [s02Cut, [1.7, 1.45, -0.6], [-0.3, 0.96, -2.0], "glide", 0],
          ],
        }),
        makeShot({
          id: "S02_2_AspalSepi3Malam",
          startFrame: s02Cut,
          endFrame: s02End,
          drift: 3,
          focus: 6.8,
          dof: 2,
          keys: [
            [s02Cut, [-6.5, 0.72, 2.4], [0.0, 1.15, -1.4], "glide", 0],
            [mid(s02Cut, s02End, 0.6), [-5.2, 0.80, 2.1], [0.1, 1.12, -1.5], "glide", 0],
            [s02End, [-4.5, 0.85, 1.9], [0.2, 1.10, -1.6], "settle", 0],
          ],
        }),
      ],
      focusPulls: [],
      transition: {
        type: "cut",
        reason: "Sorot lampu motor memecah kesepian jalan malam menuju S03.",
      },
      lighting: {
        mood: [{ at: 0, mood: "night" }],
        lights: [
          { x: 540, y: 480, radius: 300, color: "#FFD36E", kind: "pool", source: "hanging yellow workshop bulb" },
        ],
        rays: [],
        beats: [],
      },
      drift: 3,
      impacts: [],
    },
    {
      ...times[2],
      componentPath: "src/pov/LampuBengkelPov.tsx",
      beat: "Babak 2b — Menolong Pengendara & Ketimpangan",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "new:motorcycle-flat-tire",
        "new:water-tub-tire",
        "new:inner-tube-bubbles",
        "kit:Person(pak-wawan)",
        "kit:Person(factory-worker)",
        "kit:Person(night-nurse)",
      ],
      light: "night",
      objectMotionPresets: ["puppet-sway", "spring-pop", "pulse-ripple"],
      cameraKeys: [],
      shots: [
        makeShot({
          id: "S03_1_SorotMotorMasuk",
          startFrame: s03Start,
          endFrame: s03Cut1,
          drift: 3,
          focus: 4.5,
          dof: 2,
          keys: [
            [s03Start, [-1.4, 1.42, -2.9], [1.6, 1.10, 1.2], "glide", 0],
            [mid(s03Start, s03Cut1, 0.56), [-1.1, 1.45, -2.5], [1.2, 1.05, 0.2], "settle", 0],
            [s03Cut1, [-0.9, 1.46, -2.3], [1.1, 0.95, -0.6], "glide", 0],
          ],
        }),
        makeShot({
          id: "S03_2_BakAirMelambai",
          startFrame: s03Cut1,
          endFrame: s03Cut2,
          drift: 2,
          focus: 1.8,
          dof: 3,
          transition: { type: "whip", direction: "right", durationInFrames: 14 },
          keys: [
            [s03Cut1, [2.35, 1.25, -0.35], [1.10, 0.52, -1.35], "glide", 0],
            [mid(s03Cut1, s03Cut2, 0.5), [2.05, 1.18, -0.55], [0.95, 0.72, -1.45], "snap", 0],
            [s03Cut2, [1.95, 1.22, -0.65], [0.65, 1.05, -1.65], "settle", 0],
          ],
        }),
        makeShot({
          id: "S03_3_SeberangGelap",
          startFrame: s03Cut2,
          endFrame: s03End,
          drift: 2,
          focus: 8.2,
          dof: 1.8,
          keys: [
            [s03Cut2, [-2.8, 1.85, 0.4], [0.4, 1.25, 8.4], "glide", 0],
            [mid(s03Cut2, s03End, 0.52), [-2.2, 1.78, 0.8], [0.3, 1.25, 8.4], "settle", 0],
            [s03End, [-1.8, 1.75, 1.0], [0.2, 1.25, 8.4], "glide", 0],
          ],
        }),
      ],
      focusPulls: [],
      transition: {
        type: "cut",
        reason: "Beralih ke malam hujan deras dan momen keraguan sunyi di S04.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "night" },
          { at: s03Cut1 - s03Start, mood: "aha" },
          { at: s03Cut2 - s03Start, mood: "night" },
        ],
        lights: [
          { x: 640, y: 760, radius: 260, color: "#FFF2C2", kind: "glow", source: "approaching motorcycle headlight" },
          { x: 520, y: 520, radius: 260, color: "#FFD36E", kind: "pool", source: "workshop yellow bulb" },
        ],
        rays: [
          { x: 760, y: 840, angle: 165, length: 900, spread: 24, count: 3, color: "#FFF2C2", intensity: 0.35, source: "motorcycle headlight beam" },
        ],
        beats: [
          { at: Math.max(6, frame("S03_Menolong_Malam", "mendorong", 1) - s03Start), kind: "sweep", color: "#FFF2C2", length: 16 },
          { at: Math.max(12, frame("S03_Menolong_Malam", "pulang", 1) - s03Start), kind: "pulse", color: "#FFD36E", length: 14 },
        ],
      },
      drift: 3,
      impacts: [],
    },
    {
      ...times[3],
      componentPath: "src/pov/LampuBengkelPov.tsx",
      beat: "Babak 3 — Keraguan Sunyi di Malam Hujan",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "new:corner-table-bill-tea",
        "new:wall-clock-0100",
        "new:wall-light-switch",
        "new:heavy-rain-curtain",
        "kit:Person(pak-wawan)",
      ],
      light: "night",
      objectMotionPresets: ["puppet-sway", "spring-pop"],
      cameraKeys: [],
      shots: [
        makeShot({
          id: "S04_1_TagihanJamSatu",
          startFrame: s04Start,
          endFrame: s04Cut,
          drift: 4,
          focus: 1.9,
          dof: 3,
          keys: [
            [s04Start, [0.55, 1.18, -1.25], [1.85, 0.78, -2.45], "glide", 0],
            [mid(s04Start, s04Cut, 0.55), [0.65, 1.24, -1.35], [1.75, 0.86, -2.45], "glide", 1.5],
            [s04Cut, [0.75, 1.52, -1.45], [0.70, 1.92, -3.15], "settle", 2.5],
          ],
        }),
        makeShot({
          id: "S04_2_SakelarPadam",
          startFrame: s04Cut,
          endFrame: s04End,
          drift: 4,
          focus: 1.2,
          dof: 3,
          keys: [
            [s04Cut, [1.85, 1.55, -2.35], [1.25, 1.32, -3.15], "glide", 2.5],
            [frame("S04_Keraguan_Hujan", "sakelar", 1) + 2, [1.72, 1.48, -2.48], [1.25, 1.32, -3.15], "snap", 3.5],
            [mid(frame("S04_Keraguan_Hujan", "padam", 1), s04End, 0.58), [2.45, 1.35, -1.15], [0.45, 1.25, -2.45], "settle", 2.0],
            [s04End, [2.75, 1.32, -0.75], [0.35, 1.22, -2.35], "glide", 0],
          ],
        }),
      ],
      focusPulls: [],
      transition: {
        type: "cut",
        reason: "Menutup malam keraguan dalam gelap sebelum kartu lompatan waktu 12 tahun di S05.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "cold" },
          { at: frame("S04_Keraguan_Hujan", "padam", 1) - s04Start, mood: "tension" },
        ],
        lights: [
          { x: 540, y: 420, radius: 240, color: "#E8B95B", kind: "glow", source: "dim bulb before switch-off", on: [0, frame("S04_Keraguan_Hujan", "padam", 1) - s04Start] },
          { x: 260, y: 680, radius: 320, color: "#7CA2C9", kind: "glow", source: "cold rain ambient from road" },
        ],
        rays: [],
        beats: [
          { at: Math.max(8, frame("S04_Keraguan_Hujan", "padam", 1) - s04Start), kind: "flash", color: "#9CB6D4", length: 10 },
        ],
      },
      drift: 4,
      impacts: [Math.max(8, frame("S04_Keraguan_Hujan", "padam", 1) - s04Start)],
    },
    {
      ...times[4],
      componentPath: "src/pov/LampuBengkelPov.tsx",
      beat: "Babak 4 — Lompatan Waktu 12 Tahun & Jatuh Sakit",
      archetypeId: "kinetic-interlude",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:time-leap-card-12tahun",
        "new:sick-bed-interior",
        "new:dark-bulb-3malam",
        "kit:Person(pak-wawan-older)",
      ],
      light: "night",
      objectMotionPresets: ["spring-pop", "staggered-cascade", "pulse-ripple"],
      cameraKeys: [],
      shots: [
        makeShot({
          id: "S05_1_Kartu12Tahun",
          startFrame: s05Start,
          endFrame: s05Cut1,
          drift: 2,
          focus: 6.5,
          dof: 1.8,
          keys: [
            [s05Start, [-5.4, 2.55, 3.6], [0.5, 1.25, -1.0], "glide", 0],
            [mid(s05Start, s05Cut1, 0.58), [-4.0, 2.30, 2.8], [0.3, 1.25, -1.4], "settle", 0],
            [s05Cut1, [-3.4, 2.20, 2.4], [0.2, 1.25, -1.6], "glide", 0],
          ],
        }),
        makeShot({
          id: "S05_2_DipanDemam",
          startFrame: s05Cut1,
          endFrame: s05Cut2,
          drift: 2,
          focus: 2.8,
          dof: 2.5,
          keys: [
            [s05Cut1, [1.45, 1.38, -3.85], [-1.15, 0.85, -5.20], "glide", 0],
            [s05Cut2, [1.05, 1.30, -4.05], [-1.15, 0.82, -5.20], "settle", 0],
          ],
        }),
        makeShot({
          id: "S05_3_BohlamPadam3Malam",
          startFrame: s05Cut2,
          endFrame: s05End,
          drift: 2,
          focus: 3.6,
          dof: 2,
          keys: [
            [s05Cut2, [-2.15, 0.95, 1.45], [0.0, 2.25, -1.65], "glide", 0],
            [s05End, [-1.85, 1.02, 1.05], [0.0, 2.30, -1.65], "glide", 0],
          ],
        }),
      ],
      focusPulls: [],
      transition: {
        type: "light-leak",
        move: "Sapuan cahaya fajar keemasan membawa malam ketiga yang padam menuju pagi keempat di S06.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "cold" },
          { at: s05Cut2 - s05Start, mood: "night" },
        ],
        lights: [
          { x: 780, y: 540, radius: 260, color: "#7C9BC2", kind: "glow", source: "night bedroom window gap" },
        ],
        rays: [],
        beats: [],
      },
      drift: 2,
      impacts: [],
    },
    {
      ...times[5],
      componentPath: "src/pov/LampuBengkelPov.tsx",
      beat: "Babak 5a — Ketukan Pagi Keempat & Kedatangan Warga",
      archetypeId: "split-screen",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:wooden-door-morning-ray",
        "new:porridge-thermos-steam",
        "new:medicine-bag-envelope",
        "kit:Person(factory-worker)",
        "kit:Person(night-nurse)",
      ],
      light: "warm",
      objectMotionPresets: ["spring-pop", "staggered-cascade", "puppet-sway"],
      cameraKeys: [],
      shots: [
        makeShot({
          id: "S06_1_PintuPagiBubur",
          startFrame: s06Start,
          endFrame: s06Cut,
          drift: 2,
          focus: 2.9,
          dof: 2,
          keys: [
            [s06Start, [-1.65, 1.42, -5.65], [-0.20, 1.25, -3.20], "glide", 0],
            [mid(s06Start, s06Cut, 0.48), [-1.35, 1.40, -5.20], [-0.20, 1.28, -3.05], "settle", 0],
            [s06Cut, [-1.05, 1.38, -4.85], [-0.15, 1.25, -2.95], "glide", 0],
          ],
        }),
        makeShot({
          id: "S06_2_MejaObatAmplop",
          startFrame: s06Cut,
          endFrame: s06End,
          drift: 2,
          focus: 1.7,
          dof: 2.6,
          keys: [
            [s06Cut, [2.25, 1.82, -3.65], [1.15, 0.85, -4.60], "glide", 0],
            [mid(s06Cut, s06End, 0.55), [1.95, 1.65, -3.80], [1.15, 0.82, -4.60], "settle", 0],
            [s06End, [1.75, 1.55, -3.95], [1.15, 0.82, -4.60], "glide", 0],
          ],
        }),
      ],
      focusPulls: [],
      transition: {
        type: "cut",
        reason: "Jeda singkat menuju tangan warga yang menyalakan kembali sakelar dinding teras di S07.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "day" },
          { at: s06Cut - s06Start, mood: "gold" },
        ],
        lights: [
          { x: 540, y: 660, radius: 360, color: "#FFE59E", kind: "glow", source: "morning sun through open wooden door" },
        ],
        rays: [
          { x: 540, y: 640, angle: 112, length: 1100, spread: 34, count: 5, color: "#FFE59E", intensity: 0.4, source: "morning doorway god rays" },
        ],
        beats: [
          { at: Math.max(8, frame("S06_Ketukan_Pagi", "teras", 1) - s06Start), kind: "sweep", color: "#FFE59E", length: 20 },
        ],
      },
      drift: 2,
      impacts: [],
    },
    {
      ...times[6],
      componentPath: "src/pov/LampuBengkelPov.tsx",
      beat: "Babak 5b — Lampu Menyala Lagi & Penutup Hangat",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "new:wall-light-switch",
        "new:hanging-bulb-glow",
        "new:wooden-bench-3d",
        "kit:Person(pak-wawan-older)",
        "kit:Person(factory-worker)",
        "kit:Person(night-nurse)",
        "kit:Person(neighbors)",
      ],
      light: "gold",
      objectMotionPresets: ["spring-pop", "puppet-sway", "pulse-ripple"],
      cameraKeys: [],
      shots: [
        makeShot({
          id: "S07_1_SakelarMenyala",
          startFrame: s07Start,
          endFrame: s07Cut,
          drift: 2,
          focus: 1.2,
          dof: 2.6,
          keys: [
            [s07Start, [0.55, 1.22, -2.30], [1.25, 1.32, -3.15], "glide", 0],
            [frame("S07_Lampu_Menyala_Lagi", "sakelar", 1) + 2, [0.68, 1.28, -2.42], [1.25, 1.32, -3.15], "snap", 0],
            [s07Cut, [0.62, 1.32, -2.25], [0.85, 1.75, -2.65], "settle", 0],
          ],
        }),
        makeShot({
          id: "S07_2_BangkuPenuhPayoff",
          startFrame: s07Cut,
          endFrame: s07End,
          drift: 2,
          focus: 4.5,
          dof: 1.8,
          keys: [
            [s07Cut, [2.25, 1.68, 0.85], [-0.35, 1.22, -2.05], "glide", 0],
            [mid(s07Cut, s07End, 0.62), [3.45, 1.78, 2.55], [-0.30, 1.28, -1.95], "settle", 0],
            [s07End, [3.85, 1.82, 3.05], [-0.28, 1.30, -1.90], "glide", 0],
          ],
        }),
      ],
      focusPulls: [],
      lighting: {
        mood: [{ at: 0, mood: "gold" }],
        lights: [
          { x: 540, y: 480, radius: 400, color: "#FFDD8A", kind: "pool", source: "warm yellow bulb glowing bright again" },
        ],
        rays: [
          { x: 540, y: 460, angle: 90, length: 1100, spread: 48, count: 6, color: "#FFDD8A", intensity: 0.44, source: "golden porch bulb rays" },
        ],
        beats: [
          { at: Math.max(8, frame("S07_Lampu_Menyala_Lagi", "menyala", 1) - s07Start), kind: "flash", color: "#FFF0B8", length: 16 },
          { at: Math.max(20, frame("S07_Lampu_Menyala_Lagi", "menjaganya", 1) - s07Start), kind: "sweep", color: "#FFDD8A", length: 24 },
        ],
      },
      drift: 2,
      impacts: [Math.max(8, frame("S07_Lampu_Menyala_Lagi", "sakelar", 1) - s07Start + 2)],
    },
  ],
  sfx: cues,
};

writeJson(path.join(PROJECT, ".motion/production-spec.json"), productionSpec);
writeJson(path.join(PROJECT, "src/sfx-durations.json"), sfxLengths);
console.log(
  `Spec written: ${totalFrames}f (${(totalFrames / FPS).toFixed(2)}s), scenes=${productionSpec.scenes.length}, shots=${productionSpec.scenes.reduce((n, s) => n + s.shots.length, 0)}, sfx=${cues.length}`
);
