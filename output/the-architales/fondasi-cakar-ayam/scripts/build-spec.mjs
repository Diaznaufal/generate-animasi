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

// Total frames = audioDurationFrames (1579) + 24 buffer = 1603 (53.43s <= 60s hard limit).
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
    { id: "S01_Hook_LandasanRawa", words: 19, first: "Di" },
    { id: "S02_Lokasi_Ancol1961", words: 25, first: "Inilah" },
    { id: "S03_Ancaman_RawaAmbles", words: 18, first: "Tanah" },
    { id: "S04_Rahasia_AkarKelapaPipa", words: 37, first: "Rahasianya" },
    { id: "S05_Warisan_SoettaTolSedyatmo", words: 26, first: "Kini" },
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
const s01Cut = frame("S01_Hook_LandasanRawa", "bertumpu") - 4;
const s02Cut = frame("S02_Lokasi_Ancol1961", "Sistem") - 4;
const s03Cut = frame("S03_Ancaman_RawaAmbles", "Fondasi") - 4;
const s04CutB = frame("S04_Rahasia_AkarKelapaPipa", "Pelat") - 4;
const s04CutC = frame("S04_Rahasia_AkarKelapaPipa", "Saat") - 4;
const s04CutD = frame("S04_Rahasia_AkarKelapaPipa", "mengunci") - 4;
const s05Cut = frame("S05_Warisan_SoettaTolSedyatmo", "Nama") - 4;

const cues = soundCues([
  // S01 (4 cues)
  ["runway-wind-loop", 0, 0.05],
  ["jet-pass", frame("S01_Hook_LandasanRawa", "pesawat") - 10, 0.17],
  ["whoosh", s01Cut, 0.17],
  ["ping", frame("S01_Hook_LandasanRawa", "pipa"), 0.3],
  // S02 (6 cues)
  ["whoosh", times[1].startFrame + 2, 0.16],
  ["ping", frame("S02_Lokasi_Ancol1961", "Ancol"), 0.3],
  ["tap", frame("S02_Lokasi_Ancol1961", "Sedyatmo"), 0.26],
  ["whoosh", s02Cut, 0.17],
  ["tick", frame("S02_Lokasi_Ancol1961", "tujuh"), 0.28],
  ["swamp-breeze-loop", frame("S02_Lokasi_Ancol1961", "listrik") - 8, 0.05],
  // S03 (6 cues)
  ["swamp-breeze-loop", times[2].startFrame + 2, 0.07],
  ["splash", frame("S03_Ancaman_RawaAmbles", "lembek") - 4, 0.24],
  ["whoosh", s03Cut, 0.16],
  ["mud-sink-rumble", frame("S03_Ancaman_RawaAmbles", "ambles") - 6, 0.32],
  ["crack", frame("S03_Ancaman_RawaAmbles", "ambles") + 2, 0.31],
  ["pulse", frame("S03_Ancaman_RawaAmbles", "lima"), 0.29],
  // S04 (7 cues)
  ["whoosh", times[3].startFrame + 4, 0.16],
  ["palm-rustle", frame("S04_Rahasia_AkarKelapaPipa", "pohon") - 4, 0.16],
  ["whoosh", s04CutB, 0.16],
  ["tap", frame("S04_Rahasia_AkarKelapaPipa", "sentimeter"), 0.28],
  ["tick", frame("S04_Rahasia_AkarKelapaPipa", "satu"), 0.28],
  ["clunk", frame("S04_Rahasia_AkarKelapaPipa", "tekanan"), 0.29],
  ["passive-lock-chime", frame("S04_Rahasia_AkarKelapaPipa", "mengunci"), 0.34],
  // S05 (5 cues)
  ["warm-swell", times[4].startFrame + 3, 0.17],
  ["dusk-runway-loop", times[4].startFrame + 28, 0.05],
  ["ding", frame("S05_Warisan_SoettaTolSedyatmo", "dipatenkan"), 0.3],
  ["whoosh", s05Cut, 0.15],
  ["warm-swell", frame("S05_Warisan_SoettaTolSedyatmo", "Rekayasa"), 0.17],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Fondasi Cakar Ayam Prof. Sedyatmo — Pipa Pendek Penopang Landasan Pesawat di Atas Rawa",
  version: "1.0.0",
  channel: "the-architales",
  format: "kisah-sejarah",
  staging: "pov-3d",
  fps: FPS,
  composition: {
    id: "FondasiCakarAyam",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "THE ARCHITALES",
    title: "Fondasi Cakar Ayam",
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
      { words: ["dua", "meter"], text: "2 meter" },
      { words: ["sembilan", "belas", "enam", "puluh", "satu"], text: "1961" },
      { words: ["tujuh", "menara"], text: "7 menara" },
      { words: ["lima", "menara"], text: "5 menara" },
      { words: ["sepuluh", "hingga", "dua", "puluh", "sentimeter"], text: "10–20 cm" },
      { words: ["satu", "koma", "dua", "meter"], text: "1,2 meter" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "concrete-slab-pipes-and-walls", layers: ["plaster", "stone"] },
      { target: "runway-asphalt-and-swamp-soil", layers: ["patches", "sand"] },
      { target: "drafting-table-crates-and-palm-trunk", layers: ["wood", "woodV", "bark"] },
      { target: "table-cloth-and-runway-windsock", layers: ["fabric"] },
      { target: "ancol-swamp-and-palm-foliage", layers: ["leaf", "grass"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookLandasanRawa.tsx",
      beat: "Beat 1 — Inversion Hook",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:soetta-runway-and-cutaway-3d",
        "new:cakar-ayam-props-3d",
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
          drift: 2.2,
          focus: 24,
          dof: 0.18,
          keys: [
            { at: times[0].startFrame, pos: [-4.8, 1.55, -19.5], target: [2.2, 4.6, 10.0], ease: "glide" },
            { at: s01Cut, pos: [-3.6, 1.75, -15.5], target: [2.8, 4.2, 12.0], ease: "settle" },
          ],
        },
        {
          id: "S01b",
          start: sec(s01Cut),
          end: sec(sceneEnd(0)),
          drift: 2,
          focus: 14,
          dof: 0.2,
          keys: [
            { at: s01Cut, pos: [-7.5, -1.6, -10.5], target: [1.5, -0.9, 2.0], ease: "glide" },
            { at: sceneEnd(0), pos: [-5.8, -1.3, -8.2], target: [1.8, -0.8, 3.0], ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "cut",
        reason: "Potong langsung pada ketukan dari irisan pipa 2 meter di bawah landasan ke meja peta ruang gambar Ancol 1961.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "day" },
          { at: Math.max(10, s01Cut - times[0].startFrame), mood: "cold" },
        ],
        lights: [
          { x: 540, y: 240, radius: 340, color: "#FFE2A8", kind: "glow", source: "sunlight over Soekarno-Hatta runway" },
          { x: 560, y: 230, radius: 300, color: "#BAE6FD", kind: "glow", source: "subsurface cutaway inspection light" },
        ],
        rays: [
          { x: 540, y: 210, angle: 102, length: 1360, spread: 28, count: 5, color: "#FFE2A8", intensity: 0.32, source: "daylight runway rays" },
        ],
        beats: [
          { at: Math.max(10, s01Cut - times[0].startFrame + 4), kind: "sweep", color: "#BAE6FD", length: 16 },
        ],
      },
      drift: 2.2,
      impacts: [],
      ambient: ["clouds drift over Soekarno-Hatta runway", "runway windsock sway", "subsurface soil dust motes"],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02LokasiAncol1961.tsx",
      beat: "Beat 2 — Peta Ancol Jakarta Utara, 1961 & 7 Menara Listrik",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:ancol-map-swamp-and-geotech-3d",
        "new:cakar-ayam-props-3d",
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
            { at: times[1].startFrame, pos: [1.2, 2.05, -2.5], target: [3.0, 0.78, -0.4], ease: "glide" },
            { at: s02Cut, pos: [1.7, 1.82, -2.0], target: [3.0, 0.78, -0.4], ease: "settle" },
          ],
        },
        {
          id: "S02b",
          start: sec(s02Cut),
          end: sec(sceneEnd(1)),
          drift: 2,
          focus: 62,
          dof: 0.14,
          keys: [
            { at: s02Cut, pos: [-24.0, 9.5, -48.0], target: [2.0, 8.5, 14.0], ease: "glide" },
            { at: sceneEnd(1), pos: [-18.5, 11.2, -36.0], target: [2.5, 9.2, 18.0], ease: "glide" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Peralihan suasana dari ruang gambar dan tujuh menara Ancol ke ancaman tanah rawa lembek di Beat 3.",
      },
      lighting: {
        mood: [{ at: 0, mood: "day" }],
        lights: [
          { x: 480, y: 310, radius: 300, color: "#FFF3C8", kind: "glow", source: "drafting room map desk lamp" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S02_Lokasi_Ancol1961", "Ancol") - times[1].startFrame), kind: "pulse", color: "#F4B62F", length: 18 },
        ],
      },
      drift: 2,
      impacts: [],
      ambient: ["map pin pulse on Ancol Jakarta Utara", "drafting window light dust", "Ancol swamp water shimmer"],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03AncamanRawaAmbles.tsx",
      beat: "Beat 3 — Ancaman Tanah Rawa Lembek & 5 Menara Tersisa",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "new:ancol-map-swamp-and-geotech-3d",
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
          focus: 22,
          dof: 0.18,
          keys: [
            { at: times[2].startFrame, pos: [12.5, 4.2, -16.0], target: [-1.0, 1.4, 2.0], roll: -3, ease: "glide" },
            { at: s03Cut, pos: [9.8, 3.6, -12.0], target: [-0.5, 1.0, 3.0], roll: 2, ease: "snap" },
          ],
        },
        {
          id: "S03b",
          start: sec(s03Cut),
          end: sec(sceneEnd(2)),
          drift: 5.2,
          focus: 24,
          dof: 0.2,
          keys: [
            { at: s03Cut, pos: [-16.0, -1.8, -14.0], target: [0.5, 2.2, 4.0], roll: -4, ease: "glide" },
            { at: sceneEnd(2), pos: [-13.2, -1.1, -10.5], target: [0.5, 2.6, 5.5], roll: 4, ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "iris",
        origin: [0.5, 0.48],
        durationInFrames: OVERLAP_IRIS,
        reason: "Bukaan iris dari penampang lumpur rawa menuju rahasia akar pohon kelapa dan Fondasi Cakar Ayam di S04.",
      },
      lighting: {
        mood: [{ at: 0, mood: "tension" }],
        lights: [
          { x: 540, y: 250, radius: 320, color: "#93C5FD", kind: "glow", source: "overcast swamp cloud glow" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S03_Ancaman_RawaAmbles", "ambles") - times[2].startFrame), kind: "flash", color: "#EF4444", length: 14 },
        ],
      },
      drift: 5.2,
      impacts: [Math.max(10, frame("S03_Ancaman_RawaAmbles", "ambles") - times[2].startFrame)],
      ambient: ["low coastal swamp mist", "soft mud ripples", "hazard counter blink for 5 remaining towers"],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04RahasiaAkarKelapaPipa.tsx",
      beat: "Beat 4 — Akar Pohon Kelapa, Pelat 10–20 cm, Pipa 1,2 m & Tekanan Tanah Pasif",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "new:ancol-map-swamp-and-geotech-3d",
        "new:cakar-ayam-props-3d",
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
          drift: 2,
          focus: 28,
          dof: 0.16,
          keys: [
            { at: times[3].startFrame, pos: [15.0, 3.8, -24.0], target: [-1.0, 2.4, 2.0], ease: "glide" },
            { at: s04CutB, pos: [11.5, 3.2, -18.5], target: [-0.5, 1.8, 3.0], ease: "settle" },
          ],
        },
        {
          id: "S04b",
          start: sec(s04CutB),
          end: sec(s04CutC),
          drift: 1.5,
          focus: 12,
          dof: 0.24,
          keys: [
            { at: s04CutB, pos: [-7.2, 0.8, -9.8], target: [0.4, -0.5, 0.8], ease: "glide" },
            { at: s04CutC, pos: [-5.4, 0.6, -7.6], target: [0.6, -0.6, 1.2], ease: "settle" },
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
            { at: s04CutC, pos: [1.3, 1.92, -2.5], target: [3.0, 0.9, -0.4], ease: "glide" },
            { at: s04CutD, pos: [1.65, 1.78, -2.0], target: [3.0, 0.92, -0.4], ease: "settle" },
          ],
        },
        {
          id: "S04d",
          start: sec(s04CutD),
          end: sec(sceneEnd(3)),
          drift: 1.5,
          focus: 28,
          dof: 0.16,
          keys: [
            { at: s04CutD, pos: [-12.5, -1.2, -20.0], target: [1.5, 1.6, 5.0], ease: "glide" },
            { at: sceneEnd(3), pos: [-9.8, -0.5, -15.5], target: [1.8, 2.0, 7.0], ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "light-leak",
        reason: "Sapuan cahaya senja emas membawa penonton menuju warisan Bandara Soekarno-Hatta dan Tol Prof. Sedyatmo di S05.",
      },
      lighting: {
        mood: [{ at: 0, mood: "aha" }],
        lights: [
          { x: 540, y: 240, radius: 340, color: "#38BDF8", kind: "glow", source: "analytical passive earth pressure glow" },
        ],
        rays: [
          { x: 540, y: 220, angle: 96, length: 1320, spread: 26, count: 4, color: "#BAE6FD", intensity: 0.3, source: "analytical engineering key" },
        ],
        beats: [
          { at: Math.max(10, frame("S04_Rahasia_AkarKelapaPipa", "tekanan") - times[3].startFrame), kind: "pulse", color: "#38BDF8", length: 18 },
          { at: Math.max(10, frame("S04_Rahasia_AkarKelapaPipa", "mengunci") - times[3].startFrame), kind: "sweep", color: "#FFD76A", length: 18 },
        ],
      },
      drift: 1.5,
      impacts: [],
      ambient: ["coconut palm fronds swaying in wind", "monolithic concrete glint", "passive earth pressure arrow pulse"],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05WarisanSoettaTolSedyatmo.tsx",
      beat: "Beat 5 — Warisan Bandara Soekarno-Hatta, Paten & Tol Prof. Sedyatmo",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:soetta-runway-and-cutaway-3d",
        "new:cakar-ayam-props-3d",
        "kit:Person(modern-technician)",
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
          focus: 17,
          dof: 0.22,
          keys: [
            { at: times[4].startFrame, pos: [4.2, 1.75, -18.0], target: [-1.2, 2.4, -2.0], ease: "glide" },
            { at: s05Cut, pos: [3.2, 1.9, -14.8], target: [-0.8, 2.6, 0.5], ease: "settle" },
          ],
        },
        {
          id: "S05b",
          start: sec(s05Cut),
          end: sec(sceneEnd(4)),
          drift: 1.5,
          focus: 58,
          dof: 0.14,
          keys: [
            { at: s05Cut, pos: [-16.0, 7.2, -38.0], target: [2.0, 4.5, 12.0], ease: "glide" },
            { at: sceneEnd(4) - 24, pos: [-22.0, 9.6, -48.0], target: [2.0, 5.0, 16.0], ease: "settle" },
            { at: sceneEnd(4), pos: [-22.6, 9.8, -48.8], target: [2.0, 5.0, 16.4], ease: "glide" },
          ],
        },
      ],
      focusPulls: [],
      transition: null,
      lighting: {
        mood: [{ at: 0, mood: "gold" }],
        lights: [
          { x: 540, y: 230, radius: 360, color: "#FFDD8A", kind: "glow", source: "warm golden sunset over Soekarno-Hatta runway" },
        ],
        rays: [
          { x: 520, y: 205, angle: 112, length: 1420, spread: 32, count: 5, color: "#FFDD8A", intensity: 0.42, source: "golden sunset rays" },
        ],
        beats: [
          { at: Math.max(10, frame("S05_Warisan_SoettaTolSedyatmo", "Rekayasa") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 24 },
        ],
      },
      drift: 1.5,
      impacts: [],
      ambient: ["golden dust motes over runway", "warm sunset windsock sway", "calm runway edge lights"],
    },
  ],
  sfx: cues,
};

writeJson(path.join(PROJECT, ".motion/production-spec.json"), productionSpec);
writeJson(path.join(PROJECT, "src/sfx-durations.json"), sfxLengths);
console.log(`Built production-spec.json: ${totalFrames} frames (${(totalFrames / FPS).toFixed(2)}s), ${cues.length} SFX cues.`);
