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

// Total frames = audioDurationFrames (1545) + 24 buffer = 1569 (52.30s <= 60s hard limit).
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
    { id: "S01_Hook_AulaLapangan", words: 18, first: "Di" },
    { id: "S02_Lokasi_SkalaKasukabe", words: 26, first: "Inilah" },
    { id: "S03_Ancaman_TopanUplift", words: 19, first: "Saat" },
    { id: "S04_Rahasia_AlurPemberat", words: 40, first: "Rahasianya" },
    { id: "S05_Warisan_WisataKering", words: 22, first: "Hingga" },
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
const s01Cut = frame("S01_Hook_AulaLapangan", "tersembunyi") - 4;
const s02Cut = frame("S02_Lokasi_SkalaKasukabe", "Aulanya") - 4;
const s03Cut = frame("S03_Ancaman_TopanUplift", "Saat", 2) - 4;
const s04CutB = frame("S04_Rahasia_AlurPemberat", "lalu") - 4;
const s04CutC = frame("S04_Rahasia_AlurPemberat", "Seperti") - 4;
const s04CutD = frame("S04_Rahasia_AlurPemberat", "deretan") - 4;
const s05Cut = frame("S05_Warisan_WisataKering", "terbuka") - 4;

const cues = soundCues([
  // S01 (4 cues)
  ["field-breeze-loop", 0, 0.05],
  ["whoosh", s01Cut, 0.17],
  ["cavern-hum-loop", s01Cut + 8, 0.06],
  ["ping", frame("S01_Hook_AulaLapangan", "pilar"), 0.3],
  // S02 (6 cues)
  ["whoosh", times[1].startFrame + 2, 0.16],
  ["ping", frame("S02_Lokasi_SkalaKasukabe", "Kasukabe"), 0.3],
  ["tap", frame("S02_Lokasi_SkalaKasukabe", "dua"), 0.26],
  ["whoosh", s02Cut, 0.17],
  ["tick", frame("S02_Lokasi_SkalaKasukabe", "seratus"), 0.28],
  ["water", frame("S02_Lokasi_SkalaKasukabe", "terowongan"), 0.15],
  // S03 (6 cues)
  ["rain", times[2].startFrame + 2, 0.08],
  ["water", frame("S03_Ancaman_TopanUplift", "luapan"), 0.18],
  ["clunk", frame("S03_Ancaman_TopanUplift", "permukiman"), 0.3],
  ["whoosh", s03Cut, 0.16],
  ["uplift-rumble", frame("S03_Ancaman_TopanUplift", "tekanan"), 0.32],
  ["crack", frame("S03_Ancaman_TopanUplift", "terangkat") - 2, 0.32],
  // S04 (7 cues)
  ["whoosh", times[3].startFrame + 4, 0.16],
  ["water", frame("S04_Rahasia_AlurPemberat", "sumur"), 0.17],
  ["whoosh", s04CutB, 0.16],
  ["turbine-blast", frame("S04_Rahasia_AlurPemberat", "pompa"), 0.32],
  ["splash", frame("S04_Rahasia_AlurPemberat", "ember"), 0.28],
  ["tap", frame("S04_Rahasia_AlurPemberat", "bak"), 0.27],
  ["ballast-chime", frame("S04_Rahasia_AlurPemberat", "pemberat"), 0.34],
  // S05 (5 cues)
  ["warm-swell", times[4].startFrame + 3, 0.17],
  ["warm-hall-loop", times[4].startFrame + 28, 0.05],
  ["ding", frame("S05_Warisan_WisataKering", "aktif"), 0.3],
  ["whoosh", s05Cut, 0.15],
  ["warm-swell", frame("S05_Warisan_WisataKering", "Kota"), 0.17],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Kuil Bawah Tanah Tokyo — Aula 59 Pilar Penelan Banjir di Bawah Lapangan Bola",
  version: "1.0.0",
  channel: "the-architales",
  format: "kisah-sejarah",
  staging: "pov-3d",
  fps: FPS,
  composition: {
    id: "KuilBawahTanahTokyo",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "THE ARCHITALES",
    title: "Kuil Bawah Tanah Tokyo",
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
      { words: ["lima", "puluh", "sembilan", "pilar"], text: "59 pilar" },
      { words: ["lima", "ratus", "ton"], text: "500 ton" },
      { words: ["dua", "ribu", "enam"], text: "2006" },
      { words: ["seratus", "tujuh", "puluh", "tujuh", "meter"], text: "177 meter" },
      { words: ["enam", "koma", "tiga", "kilometer"], text: "6,3 kilometer" },
      { words: ["lima", "sumur"], text: "5 sumur" },
      { words: ["empat", "pompa"], text: "4 pompa" },
      { words: ["dua", "ratus", "ton"], text: "200 ton" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "concrete-pillars-and-control-walls", layers: ["plaster", "stone"] },
      { target: "hall-floor-levee-and-soil-cutaway", layers: ["patches", "sand", "stone"] },
      { target: "control-desk-and-pitch-bench", layers: ["wood", "woodV"] },
      { target: "table-cloth-and-pitch-flag", layers: ["fabric"] },
      { target: "kasukabe-pitch-foliage", layers: ["leaf", "grass"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookAulaLapangan.tsx",
      beat: "Beat 1 — Inversion Hook",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:kasukabe-field-and-temple-3d",
        "new:tokyo-flood-props-3d",
        "kit:Person(modern-technician)",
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
          drift: 2,
          focus: 20,
          dof: 0.16,
          keys: [
            { at: times[0].startFrame, pos: [-8.0, 23.6, -6.0], target: [2.0, 23.2, 12.0], ease: "glide" },
            { at: s01Cut, pos: [-5.5, 23.4, -1.5], target: [2.5, 22.8, 13.0], ease: "settle" },
          ],
        },
        {
          id: "S01b",
          start: sec(s01Cut),
          end: sec(sceneEnd(0)),
          drift: 2.5,
          focus: 24,
          dof: 0.2,
          keys: [
            { at: s01Cut, pos: [-3.2, 1.5, -18.5], target: [1.2, 9.2, 6.0], ease: "glide" },
            { at: sceneEnd(0), pos: [-2.4, 1.8, -14.5], target: [1.6, 10.0, 10.0], ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "cut",
        reason: "Potong langsung pada ketukan dari lantai aula 59 pilar ke meja peta ruang kendali Kasukabe.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "day" },
          { at: Math.max(10, s01Cut - times[0].startFrame), mood: "cold" },
        ],
        lights: [
          { x: 540, y: 240, radius: 340, color: "#FFE2A8", kind: "glow", source: "sunlight over Kasukabe soccer pitch" },
          { x: 560, y: 220, radius: 300, color: "#BAE6FD", kind: "glow", source: "overhead concrete access shaft light" },
        ],
        rays: [
          { x: 540, y: 210, angle: 102, length: 1380, spread: 28, count: 5, color: "#BAE6FD", intensity: 0.34, source: "underground hall shaft rays" },
        ],
        beats: [
          { at: Math.max(10, s01Cut - times[0].startFrame + 4), kind: "sweep", color: "#BAE6FD", length: 16 },
        ],
      },
      drift: 2.5,
      impacts: [],
      ambient: ["clouds drift over Kasukabe soccer pitch", "mist dust in shaft light rays", "wet floor channel shimmer"],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02LokasiSkalaKasukabe.tsx",
      beat: "Beat 2 — Peta Kasukabe Saitama, 2006 & Skala 177 m / 6,3 km",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:control-room-and-hydraulic-cutaway-3d",
        "new:tokyo-flood-props-3d",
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
          focus: 3.0,
          dof: 0.3,
          keys: [
            { at: times[1].startFrame, pos: [1.2, 2.05, -2.6], target: [3.0, 0.78, -0.4], ease: "glide" },
            { at: s02Cut, pos: [1.65, 1.85, -2.1], target: [3.0, 0.78, -0.4], ease: "settle" },
          ],
        },
        {
          id: "S02b",
          start: sec(s02Cut),
          end: sec(sceneEnd(1)),
          drift: 2,
          focus: 72,
          dof: 0.14,
          keys: [
            { at: s02Cut, pos: [-16.0, 7.5, -56.0], target: [4.0, 6.2, 18.0], ease: "glide" },
            { at: sceneEnd(1), pos: [-12.0, 8.2, -40.0], target: [4.0, 5.8, 28.0], ease: "glide" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Peralihan suasana dari ruang kendali dan skala aula ke ancaman hujan topan serta tekanan air tanah di Beat 3.",
      },
      lighting: {
        mood: [{ at: 0, mood: "day" }],
        lights: [
          { x: 480, y: 310, radius: 300, color: "#FFF3C8", kind: "glow", source: "control room map table lamp" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S02_Lokasi_SkalaKasukabe", "Kasukabe") - times[1].startFrame), kind: "pulse", color: "#F4B62F", length: 18 },
        ],
      },
      drift: 2,
      impacts: [],
      ambient: ["map pin pulse on Saitama", "control room window light dust", "distant damp concrete shimmer"],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03AncamanTopanUplift.tsx",
      beat: "Beat 3 — Ancaman Banjir Topan & Tekanan Air Tanah",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "new:control-room-and-hydraulic-cutaway-3d",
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
          drift: 4,
          focus: 35,
          dof: 0.16,
          keys: [
            { at: times[2].startFrame, pos: [14.0, 9.5, -28.0], target: [-2.0, 2.0, 4.0], roll: -3, ease: "glide" },
            { at: s03Cut, pos: [11.0, 8.4, -22.0], target: [-1.5, 1.8, 6.0], roll: 2, ease: "snap" },
          ],
        },
        {
          id: "S03b",
          start: sec(s03Cut),
          end: sec(sceneEnd(2)),
          drift: 5.5,
          focus: 34,
          dof: 0.2,
          keys: [
            { at: s03Cut, pos: [-26.0, -3.5, -22.0], target: [0.0, 4.5, 4.0], roll: -4, ease: "glide" },
            { at: sceneEnd(2), pos: [-22.0, -2.2, -16.0], target: [0.0, 5.2, 6.0], roll: 4, ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "iris",
        origin: [0.5, 0.48],
        durationInFrames: OVERLAP_IRIS,
        reason: "Bukaan iris dari pusat aula bawah tanah untuk menyingkap sistem 5 sumur, 4 pompa turbin, dan pemberat pilar di S04.",
      },
      lighting: {
        mood: [{ at: 0, mood: "tension" }],
        lights: [
          { x: 540, y: 250, radius: 320, color: "#93C5FD", kind: "glow", source: "typhoon storm sky glow" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S03_Ancaman_TopanUplift", "terangkat") - times[2].startFrame), kind: "flash", color: "#EF4444", length: 14 },
        ],
      },
      drift: 5.5,
      impacts: [Math.max(10, frame("S03_Ancaman_TopanUplift", "terangkat") - times[2].startFrame)],
      ambient: ["slanted typhoon rainfall", "rising river waves at levee", "groundwater uplift tremor"],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04RahasiaAlurPemberat.tsx",
      beat: "Beat 4 — 5 Sumur, 4 Pompa 200 ton/dtk, Ember Pemberat & 59 Pilar 500 Ton",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "new:control-room-and-hydraulic-cutaway-3d",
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
          focus: 62,
          dof: 0.14,
          keys: [
            { at: times[3].startFrame, pos: [28.0, 14.0, -48.0], target: [-2.0, -8.0, 8.0], ease: "glide" },
            { at: s04CutB, pos: [22.0, 10.5, -36.0], target: [-1.0, -5.0, 14.0], ease: "glide" },
          ],
        },
        {
          id: "S04b",
          start: sec(s04CutB),
          end: sec(s04CutC),
          drift: 2,
          focus: 20,
          dof: 0.2,
          keys: [
            { at: s04CutB, pos: [-9.5, 3.2, -16.0], target: [3.5, 2.8, 2.0], ease: "glide" },
            { at: s04CutC, pos: [-7.2, 3.6, -11.5], target: [4.0, 2.9, 4.0], ease: "snap" },
          ],
        },
        {
          id: "S04c",
          start: sec(s04CutC),
          end: sec(s04CutD),
          drift: 1.5,
          focus: 2.9,
          dof: 0.3,
          keys: [
            { at: s04CutC, pos: [1.3, 1.95, -2.5], target: [3.0, 0.92, -0.4], ease: "glide" },
            { at: s04CutD, pos: [1.65, 1.8, -2.0], target: [3.0, 0.92, -0.4], ease: "settle" },
          ],
        },
        {
          id: "S04d",
          start: sec(s04CutD),
          end: sec(sceneEnd(3)),
          drift: 1.5,
          focus: 32,
          dof: 0.16,
          keys: [
            { at: s04CutD, pos: [-8.5, 1.4, -26.0], target: [1.5, 8.2, 6.0], ease: "glide" },
            { at: sceneEnd(3), pos: [-6.5, 2.2, -20.0], target: [1.5, 7.6, 10.0], ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "light-leak",
        reason: "Sapuan cahaya hangat keemasan membawa penonton menuju kunjungan musim kering di S05.",
      },
      lighting: {
        mood: [{ at: 0, mood: "aha" }],
        lights: [
          { x: 540, y: 240, radius: 340, color: "#38BDF8", kind: "glow", source: "analytical hydraulic flow glow" },
        ],
        rays: [
          { x: 540, y: 220, angle: 96, length: 1320, spread: 26, count: 4, color: "#BAE6FD", intensity: 0.3, source: "analytical engineering key" },
        ],
        beats: [
          { at: Math.max(10, frame("S04_Rahasia_AlurPemberat", "pompa") - times[3].startFrame), kind: "pulse", color: "#38BDF8", length: 18 },
          { at: Math.max(10, frame("S04_Rahasia_AlurPemberat", "pemberat") - times[3].startFrame), kind: "sweep", color: "#FFD76A", length: 18 },
        ],
      },
      drift: 1.5,
      impacts: [],
      ambient: ["silo water vortex flow", "turbine impeller spin", "bucket basin water ripple", "pillar ballast pulse"],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05WarisanWisataKering.tsx",
      beat: "Beat 5 — Warisan Aktif Sejak 2006, Kunjungan Kering & Payoff",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:kasukabe-field-and-temple-3d",
        "new:tokyo-flood-props-3d",
        "kit:Person(modern-visitors)",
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
          focus: 15,
          dof: 0.22,
          keys: [
            { at: times[4].startFrame, pos: [3.4, 1.65, -24.5], target: [-1.2, 2.2, -10.0], ease: "glide" },
            { at: s05Cut, pos: [2.6, 1.85, -21.5], target: [-0.8, 2.5, -8.5], ease: "settle" },
          ],
        },
        {
          id: "S05b",
          start: sec(s05Cut),
          end: sec(sceneEnd(4)),
          drift: 1.5,
          focus: 64,
          dof: 0.14,
          keys: [
            { at: s05Cut, pos: [-12.0, 6.8, -44.0], target: [2.0, 7.5, 18.0], ease: "glide" },
            { at: sceneEnd(4) - 24, pos: [-16.2, 8.5, -53.5], target: [2.0, 7.8, 22.0], ease: "settle" },
            { at: sceneEnd(4), pos: [-16.5, 8.6, -54.0], target: [2.0, 7.8, 22.2], ease: "glide" },
          ],
        },
      ],
      focusPulls: [],
      transition: null,
      lighting: {
        mood: [{ at: 0, mood: "gold" }],
        lights: [
          { x: 540, y: 230, radius: 360, color: "#FFDD8A", kind: "glow", source: "warm golden sunlight through overhead access shaft" },
        ],
        rays: [
          { x: 520, y: 205, angle: 112, length: 1420, spread: 32, count: 5, color: "#FFDD8A", intensity: 0.42, source: "golden access shaft rays" },
        ],
        beats: [
          { at: Math.max(10, frame("S05_Warisan_WisataKering", "Kota") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 24 },
        ],
      },
      drift: 1.5,
      impacts: [],
      ambient: ["golden dust motes in access shaft beam", "calm dry concrete hall gleam", "subtle visitor silhouettes"],
    },
  ],
  sfx: cues,
};

writeJson(path.join(PROJECT, ".motion/production-spec.json"), productionSpec);
writeJson(path.join(PROJECT, "src/sfx-durations.json"), sfxLengths);
console.log(`Built production-spec.json: ${totalFrames} frames (${(totalFrames / FPS).toFixed(2)}s), ${cues.length} SFX cues.`);
