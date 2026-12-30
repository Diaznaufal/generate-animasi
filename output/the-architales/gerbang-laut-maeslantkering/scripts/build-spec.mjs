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

// Total frames = audioDurationFrames (1584) + 24 buffer = 1608 (53.60s <= 60s hard limit).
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
    { id: "S01_Hook_GerbangBerongga", words: 18, first: "Di" },
    { id: "S02_Lokasi_HoekVanHolland1997", words: 26, first: "Inilah" },
    { id: "S03_Ancaman_Badai1953Blokade", words: 21, first: "Badai" },
    { id: "S04_Rahasia_BotolBOSBallJoint", words: 35, first: "Rahasianya" },
    { id: "S05_Warisan_BadaiPia2023", words: 25, first: "Pada" },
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
const s01Cut = frame("S01_Hook_GerbangBerongga", "sengaja") - 4;
const s02Cut = frame("S02_Lokasi_HoekVanHolland1997", "Dua") - 4;
const s03Cut = frame("S03_Ancaman_Badai1953Blokade", "Namun") - 4;
const s04CutB = frame("S04_Rahasia_BotolBOSBallJoint", "Saat") - 4;
const s04CutC = frame("S04_Rahasia_BotolBOSBallJoint", "Katup") - 4;
const s04CutD = frame("S04_Rahasia_BotolBOSBallJoint", "sementara") - 4;
const s05Cut = frame("S05_Warisan_BadaiPia2023", "lalu") - 4;

const cues = soundCues([
  // S01 (4 cues)
  ["harbor-wind-loop", 0, 0.05],
  ["gate-swing-hum", frame("S01_Hook_GerbangBerongga", "gerbang") - 6, 0.17],
  ["whoosh", s01Cut, 0.17],
  ["ballast-fill-rush", frame("S01_Hook_GerbangBerongga", "diisi") - 2, 0.18],
  // S02 (6 cues)
  ["whoosh", times[1].startFrame + 2, 0.16],
  ["ping", frame("S02_Lokasi_HoekVanHolland1997", "Hoek"), 0.3],
  ["tap", frame("S02_Lokasi_HoekVanHolland1997", "sembilan"), 0.26],
  ["whoosh", s02Cut, 0.17],
  ["blare", frame("S02_Lokasi_HoekVanHolland1997", "kanal") - 6, 0.15],
  ["tick", frame("S02_Lokasi_HoekVanHolland1997", "tiga"), 0.28],
  // S03 (6 cues)
  ["rain", times[2].startFrame + 2, 0.08],
  ["wave-crash-dike", frame("S03_Ancaman_Badai1953Blokade", "merendam") - 4, 0.18],
  ["thunder-distant", frame("S03_Ancaman_Badai1953Blokade", "lima") - 6, 0.31],
  ["whoosh", s03Cut, 0.16],
  ["wall-slam-thud", frame("S03_Ancaman_Badai1953Blokade", "permanen") - 4, 0.33],
  ["pulse", frame("S03_Ancaman_Badai1953Blokade", "kapal"), 0.29],
  // S04 (7 cues)
  ["whoosh", times[3].startFrame + 4, 0.16],
  ["splash", frame("S04_Rahasia_BotolBOSBallJoint", "botol") + 4, 0.28],
  ["ping", frame("S04_Rahasia_BotolBOSBallJoint", "komputer"), 0.31],
  ["water", frame("S04_Rahasia_BotolBOSBallJoint", "mengapung") - 4, 0.16],
  ["ballast-fill-rush", frame("S04_Rahasia_BotolBOSBallJoint", "Katup") + 2, 0.18],
  ["clunk", frame("S04_Rahasia_BotolBOSBallJoint", "mengunci"), 0.33],
  ["balljoint-lock-chime", frame("S04_Rahasia_BotolBOSBallJoint", "engsel"), 0.34],
  // S05 (5 cues)
  ["warm-swell", times[4].startFrame + 3, 0.17],
  ["morning-harbor-loop", times[4].startFrame + 28, 0.04],
  ["ding", frame("S05_Warisan_BadaiPia2023", "otomatis"), 0.3],
  ["whoosh", s05Cut, 0.15],
  ["warm-swell", frame("S05_Warisan_BadaiPia2023", "Pesisir"), 0.17],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Gerbang Laut Maeslantkering — Gerbang Baja Berongga yang Sengaja Ditenggelamkan",
  version: "1.0.0",
  channel: "the-architales",
  format: "kisah-sejarah",
  staging: "pov-3d",
  fps: FPS,
  composition: {
    id: "GerbangLautMaeslantkering",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "THE ARCHITALES",
    title: "Gerbang Laut Maeslantkering",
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
      { words: ["tujuh", "lantai"], text: "7 lantai" },
      { words: ["sembilan", "belas", "sembilan", "puluh", "tujuh"], text: "1997" },
      { words: ["tiga", "ratus", "enam", "puluh", "meter"], text: "360 meter" },
      { words: ["sembilan", "belas", "lima", "puluh", "tiga"], text: "1953" },
      { words: ["tiga", "meter"], text: "3 meter" },
      { words: ["sepuluh", "meter"], text: "10 meter" },
      { words: ["dua", "ribu", "dua", "puluh", "tiga"], text: "2023" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "concrete-docks-pivot-chamber-and-walls", layers: ["plaster", "stone"] },
      { target: "quay-pavement-canal-sill-and-dike", layers: ["patches", "sand"] },
      { target: "control-desk-demo-table-and-crates", layers: ["wood", "woodV"] },
      { target: "table-cloth-and-harbor-windsock", layers: ["fabric"] },
      { target: "dutch-dike-grass", layers: ["grass"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookGerbangBerongga.tsx",
      beat: "Beat 1 — Inversion Hook",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:maeslantkering-canal-gates-3d",
        "new:ballast-chamber-cutaway-3d",
        "kit:Person(modern-port-technician)",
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
          focus: 38,
          dof: 0.16,
          keys: [
            { at: times[0].startFrame, pos: [-5.2, 4.2, -24.0], target: [2.0, 11.8, 16.0], ease: "glide" },
            { at: s01Cut, pos: [-3.8, 4.4, -19.5], target: [2.5, 12.2, 18.0], ease: "settle" },
          ],
        },
        {
          id: "S01b",
          start: sec(s01Cut),
          end: sec(sceneEnd(0)),
          drift: 2,
          focus: 18,
          dof: 0.2,
          keys: [
            { at: s01Cut, pos: [-9.5, -2.4, -14.0], target: [1.5, -1.2, 3.0], ease: "glide" },
            { at: sceneEnd(0), pos: [-7.4, -1.9, -11.0], target: [1.8, -1.0, 4.0], ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "cut",
        reason: "Potong langsung pada ketukan dari irisan tangki pemberat ke meja peta ruang kontrol Hoek van Holland.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "day" },
          { at: Math.max(10, s01Cut - times[0].startFrame), mood: "cold" },
        ],
        lights: [
          { x: 540, y: 240, radius: 340, color: "#FFE2A8", kind: "glow", source: "sunlight over Nieuwe Waterweg canal" },
          { x: 560, y: 230, radius: 300, color: "#BAE6FD", kind: "glow", source: "underwater ballast cutaway key light" },
        ],
        rays: [
          { x: 540, y: 210, angle: 102, length: 1360, spread: 28, count: 5, color: "#FFE2A8", intensity: 0.32, source: "daylight coastal harbor rays" },
        ],
        beats: [
          { at: Math.max(10, s01Cut - times[0].startFrame + 4), kind: "sweep", color: "#BAE6FD", length: 16 },
        ],
      },
      drift: 2.2,
      impacts: [],
      ambient: ["clouds drift over Rotterdam canal", "harbor windsock sway", "ballast intake water bubbles"],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02LokasiHoekVanHolland1997.tsx",
      beat: "Beat 2 — Peta Hoek van Holland 1997 & Kanal 360 Meter",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:netherlands-rotterdam-map-table-3d",
        "new:nieuwe-waterweg-360m-canal-3d",
        "new:cargo-container-ship-3d",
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
            { at: s02Cut, pos: [1.65, 1.82, -2.0], target: [3.0, 0.78, -0.4], ease: "settle" },
          ],
        },
        {
          id: "S02b",
          start: sec(s02Cut),
          end: sec(sceneEnd(1)),
          drift: 2,
          focus: 68,
          dof: 0.14,
          keys: [
            { at: s02Cut, pos: [-26.0, 11.5, -52.0], target: [2.0, 5.0, 18.0], ease: "glide" },
            { at: sceneEnd(1), pos: [-20.0, 13.0, -40.0], target: [2.5, 5.5, 22.0], ease: "glide" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Peralihan suasana dari ruang kontrol dan panorama kanal 360 meter ke kilas balik badai Laut Utara 1953 di Beat 3.",
      },
      lighting: {
        mood: [{ at: 0, mood: "day" }],
        lights: [
          { x: 480, y: 310, radius: 300, color: "#FFF3C8", kind: "glow", source: "control room map desk lamp" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S02_Lokasi_HoekVanHolland1997", "Hoek") - times[1].startFrame), kind: "pulse", color: "#F4B62F", length: 18 },
        ],
      },
      drift: 2,
      impacts: [],
      ambient: ["map pin pulse on Hoek van Holland", "control room window light dust", "cargo ship wake ripples"],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03AncamanBadai1953Blokade.tsx",
      beat: "Beat 3 — Ancaman Badai Laut Utara 1953 & Blokade Kapal Kargo",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "new:north-sea-1953-dike-storm-3d",
        "new:permanent-dam-ship-blockade-3d",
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
          drift: 4.2,
          focus: 28,
          dof: 0.16,
          keys: [
            { at: times[2].startFrame, pos: [14.5, 6.4, -22.0], target: [-2.0, 1.8, 4.0], roll: -3, ease: "glide" },
            { at: s03Cut, pos: [11.2, 5.5, -17.0], target: [-1.5, 1.6, 5.5], roll: 2, ease: "snap" },
          ],
        },
        {
          id: "S03b",
          start: sec(s03Cut),
          end: sec(sceneEnd(2)),
          drift: 4.8,
          focus: 34,
          dof: 0.18,
          keys: [
            { at: s03Cut, pos: [-14.0, 2.65, -26.0], target: [2.0, 4.2, 8.0], roll: -4, ease: "glide" },
            { at: sceneEnd(2), pos: [-11.0, 3.1, -20.5], target: [2.0, 4.5, 9.5], roll: 3.5, ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "iris",
        origin: [0.5, 0.48],
        durationInFrames: OVERLAP_IRIS,
        reason: "Bukaan iris dari kanal terblokir menuju peraga botol kosong dan rahasia rekayasa Maeslantkering di S04.",
      },
      lighting: {
        mood: [{ at: 0, mood: "tension" }],
        lights: [
          { x: 540, y: 250, radius: 320, color: "#93C5FD", kind: "glow", source: "North Sea storm cloud lightning glow" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S03_Ancaman_Badai1953Blokade", "permanen") - times[2].startFrame), kind: "flash", color: "#EF4444", length: 14 },
        ],
      },
      drift: 4.8,
      impacts: [Math.max(10, frame("S03_Ancaman_Badai1953Blokade", "permanen") - times[2].startFrame)],
      ambient: ["slanted North Sea storm rain", "high surge foam against dike", "red blockade cross blink"],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04RahasiaBotolBOSBallJoint.tsx",
      beat: "Beat 4 — Analogi Botol, Komputer BOS +3 m, Tangki Pemberat & Engsel Bola 10 m",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "product-ui-panel",
        "new:bottle-buoyancy-table-3d",
        "new:bos-console-floating-gates-3d",
        "new:ballast-valve-sinking-cutaway-3d",
        "new:ball-joint-10m-chamber-3d",
        "kit:Person(modern-port-technician)",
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
          focus: 2.9,
          dof: 0.3,
          keys: [
            { at: times[3].startFrame, pos: [1.25, 1.95, -2.5], target: [3.0, 0.92, -0.4], ease: "glide" },
            { at: s04CutB, pos: [1.6, 1.8, -2.0], target: [3.0, 0.92, -0.4], ease: "settle" },
          ],
        },
        {
          id: "S04b",
          start: sec(s04CutB),
          end: sec(s04CutC),
          drift: 1.8,
          focus: 44,
          dof: 0.16,
          keys: [
            { at: s04CutB, pos: [-16.0, 9.2, -32.0], target: [3.0, 4.0, 12.0], ease: "glide" },
            { at: s04CutC, pos: [-12.0, 8.6, -25.0], target: [3.5, 4.2, 14.0], ease: "settle" },
          ],
        },
        {
          id: "S04c",
          start: sec(s04CutC),
          end: sec(s04CutD),
          drift: 2,
          focus: 18,
          dof: 0.22,
          keys: [
            { at: s04CutC, pos: [10.5, -1.8, -14.0], target: [-1.0, -0.6, 2.5], ease: "glide" },
            { at: s04CutD, pos: [8.2, -1.2, -10.5], target: [-0.8, -0.5, 3.2], ease: "snap" },
          ],
        },
        {
          id: "S04d",
          start: sec(s04CutD),
          end: sec(sceneEnd(3)),
          drift: 1.5,
          focus: 20,
          dof: 0.2,
          keys: [
            { at: s04CutD, pos: [-7.8, 1.6, -15.5], target: [1.5, 5.2, 3.0], ease: "glide" },
            { at: sceneEnd(3), pos: [-6.0, 2.1, -12.0], target: [1.5, 5.5, 4.0], ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "light-leak",
        reason: "Sapuan cahaya pagi emas membawa penonton menuju penutupan darurat Desember 2023 di S05.",
      },
      lighting: {
        mood: [{ at: 0, mood: "aha" }],
        lights: [
          { x: 540, y: 240, radius: 340, color: "#38BDF8", kind: "glow", source: "BOS console & analytical hydraulic glow" },
        ],
        rays: [
          { x: 540, y: 220, angle: 96, length: 1320, spread: 26, count: 4, color: "#BAE6FD", intensity: 0.3, source: "ball joint chamber key rays" },
        ],
        beats: [
          { at: Math.max(10, frame("S04_Rahasia_BotolBOSBallJoint", "komputer") - times[3].startFrame), kind: "pulse", color: "#38BDF8", length: 18 },
          { at: Math.max(10, frame("S04_Rahasia_BotolBOSBallJoint", "engsel") - times[3].startFrame), kind: "sweep", color: "#FFD76A", length: 18 },
        ],
      },
      drift: 1.8,
      impacts: [],
      ambient: ["aquarium bottle water ripples", "BOS console telemetry blink", "ballast intake bubbles", "ball joint force arrow pulse"],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05WarisanBadaiPia2023.tsx",
      beat: "Beat 5 — Desember 2023 Badai Pia, Gerbang Mengapung Kembali & Payoff",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:maeslantkering-canal-gates-3d",
        "new:cargo-container-ship-3d",
        "kit:Person(modern-port-technician)",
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
          focus: 23,
          dof: 0.22,
          keys: [
            { at: times[4].startFrame, pos: [6.2, 2.35, -25.5], target: [-1.5, 3.6, 0.5], ease: "glide" },
            { at: s05Cut, pos: [4.8, 2.55, -20.5], target: [-1.0, 3.8, 2.5], ease: "settle" },
          ],
        },
        {
          id: "S05b",
          start: sec(s05Cut),
          end: sec(sceneEnd(4)),
          drift: 1.5,
          focus: 60,
          dof: 0.14,
          keys: [
            { at: s05Cut, pos: [-18.0, 8.2, -42.0], target: [2.0, 4.8, 14.0], ease: "glide" },
            { at: sceneEnd(4) - 24, pos: [-24.5, 10.6, -53.0], target: [2.0, 5.2, 18.0], ease: "settle" },
            { at: sceneEnd(4), pos: [-25.2, 10.9, -54.0], target: [2.0, 5.2, 18.4], ease: "glide" },
          ],
        },
      ],
      focusPulls: [],
      transition: null,
      lighting: {
        mood: [{ at: 0, mood: "gold" }],
        lights: [
          { x: 540, y: 230, radius: 360, color: "#FFDD8A", kind: "glow", source: "warm golden morning sun over Rotterdam harbor" },
        ],
        rays: [
          { x: 520, y: 205, angle: 112, length: 1420, spread: 32, count: 5, color: "#FFDD8A", intensity: 0.42, source: "golden morning harbor rays" },
        ],
        beats: [
          { at: Math.max(10, frame("S05_Warisan_BadaiPia2023", "Pesisir") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 24 },
        ],
      },
      drift: 1.5,
      impacts: [],
      ambient: ["golden morning mist over canal", "gentle windsock sway", "calm harbor water shimmer"],
    },
  ],
  sfx: cues,
};

writeJson(path.join(PROJECT, ".motion/production-spec.json"), productionSpec);
writeJson(path.join(PROJECT, "src/sfx-durations.json"), sfxLengths);
console.log(`Built production-spec.json: ${totalFrames} frames (${(totalFrames / FPS).toFixed(2)}s), ${cues.length} SFX cues.`);
