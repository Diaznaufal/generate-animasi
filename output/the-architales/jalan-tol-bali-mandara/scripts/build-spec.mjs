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

// Total frames = audioDurationFrames + 24 buffer (<= 1800 frames / 60s hard limit).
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
    { id: "S01_Hook_TolLautJalurMotor", words: 19, first: "Jalan" },
    { id: "S02_Lokasi_TelukBenoa2013", words: 25, first: "Inilah" },
    { id: "S03_Ancaman_TimbunanKorosiAngin", words: 20, first: "Menimbun" },
    { id: "S04_Rahasia_TiangPancangAnemometer", words: 42, first: "Rahasianya" },
    { id: "S05_Warisan_TolLautBaliMandara", words: 20, first: "Lebih" },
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
const s01Cut = frame("S01_Hook_TolLautJalurMotor", "tapi") - 4;
const s02Cut = frame("S02_Lokasi_TelukBenoa2013", "panjangnya") - 4;
const s03Cut = frame("S03_Ancaman_TimbunanKorosiAngin", "sementara") - 4;
const s04CutB = frame("S04_Rahasia_TiangPancangAnemometer", "Hampir") - 4;
const s04CutC = frame("S04_Rahasia_TiangPancangAnemometer", "berlapis") - 4;
const s04CutD = frame("S04_Rahasia_TiangPancangAnemometer", "Sensor") - 4;
const s05Cut = frame("S05_Warisan_TolLautBaliMandara", "ramai") - 4;

const cues = soundCues([
  // S01 (4 cues)
  ["sea-breeze-traffic-loop", 0, 0.045],
  ["moto-pass-whoosh", frame("S01_Hook_TolLautJalurMotor", "sepeda") - 4, 0.16],
  ["anemometer-whir", s01Cut, 0.17],
  ["clunk", frame("S01_Hook_TolLautJalurMotor", "ditutup"), 0.32],
  // S02 (5 cues)
  ["whoosh", times[1].startFrame + 2, 0.16],
  ["ping", frame("S02_Lokasi_TelukBenoa2013", "Teluk"), 0.3],
  ["tap", frame("S02_Lokasi_TelukBenoa2013", "tahun"), 0.26],
  ["whoosh", s02Cut, 0.17],
  ["sparkle", frame("S02_Lokasi_TelukBenoa2013", "kilometer"), 0.3],
  // S03 (5 cues)
  ["storm-waves-loop", times[2].startFrame + 2, 0.05],
  ["pulse", frame("S03_Ancaman_TimbunanKorosiAngin", "menyumbat") - 2, 0.32],
  ["rattle", frame("S03_Ancaman_TimbunanKorosiAngin", "garam"), 0.28],
  ["whoosh", s03Cut, 0.17],
  ["crosswind-gust-snap", frame("S03_Ancaman_TimbunanKorosiAngin", "angin") - 2, 0.33],
  // S04 (9 cues)
  ["whoosh", times[3].startFrame + 4, 0.16],
  ["water", frame("S04_Rahasia_TiangPancangAnemometer", "panggung"), 0.14],
  ["whoosh", s04CutB, 0.17],
  ["pile-drive-thud", frame("S04_Rahasia_TiangPancangAnemometer", "tiang"), 0.31],
  ["whoosh", s04CutC, 0.16],
  ["coating-shield-zing", frame("S04_Rahasia_TiangPancangAnemometer", "antikorosi"), 0.33],
  ["tick", frame("S04_Rahasia_TiangPancangAnemometer", "bulan"), 0.28],
  ["warn-beep-40", frame("S04_Rahasia_TiangPancangAnemometer", "puluh"), 0.31],
  ["stop-alarm-80", frame("S04_Rahasia_TiangPancangAnemometer", "delapan"), 0.34],
  // S05 (5 cues)
  ["warm-swell", times[4].startFrame + 3, 0.17],
  ["golden-sea-traffic-loop", times[4].startFrame + 26, 0.04],
  ["sparkle", frame("S05_Warisan_TolLautBaliMandara", "Indonesia"), 0.3],
  ["whoosh", s05Cut, 0.15],
  ["warm-swell", frame("S05_Warisan_TolLautBaliMandara", "Berani"), 0.17],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Jalan Tol Bali Mandara — Tol di Tengah Laut dengan Jalur Motor dan Sensor Angin",
  version: "1.0.0",
  channel: "the-architales",
  format: "kisah-sejarah",
  staging: "pov-3d",
  fps: FPS,
  composition: {
    id: "JalanTolBaliMandara",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "THE ARCHITALES",
    title: "Tol Laut Bali Mandara",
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
      { words: ["dua", "ribu", "tiga", "belas"], text: "2013" },
      { words: ["dua", "belas", "koma", "tujuh", "kilometer"], text: "12,7 km" },
      { words: ["empat", "belas", "ribu"], text: "14.000" },
      { words: ["empat", "belas", "bulan"], text: "14 bulan" },
      { words: ["empat", "puluh", "kilometer", "per", "jam"], text: "40 km/jam" },
      { words: ["delapan", "puluh"], text: "80 km/jam" },
      { words: ["sepuluh", "tahun"], text: "10 tahun" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "control-room-walls-and-concrete-piles", layers: ["plaster", "stone"] },
      { target: "toll-asphalt-and-seabed-sand", layers: ["patches", "sand"] },
      { target: "map-desk-stilt-house-and-gate-railings", layers: ["wood", "woodV"] },
      { target: "map-cloth-and-wind-flags", layers: ["fabric"] },
      { target: "benoa-mangrove-and-coastal-grass", layers: ["grass", "leaf"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookTolLautJalurMotor.tsx",
      beat: "Beat 1 — Inversion Hook",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:bali-mandara-sea-toll-3d",
        "new:motorcycle-lane-anemometer-gate-3d",
        "kit:Person(modern-rider)",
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
          focus: 18,
          dof: 0.16,
          keys: [
            { at: times[0].startFrame, pos: [-4.2, 1.55, -10.5], target: [0.5, 1.35, 8.0], ease: "glide" },
            { at: s01Cut, pos: [-3.6, 1.7, -8.2], target: [0.8, 1.4, 10.0], ease: "settle" },
          ],
        },
        {
          id: "S01b",
          start: sec(s01Cut),
          end: sec(sceneEnd(0)),
          drift: 2.0,
          focus: 15,
          dof: 0.18,
          keys: [
            { at: s01Cut, pos: [7.8, 4.6, -15.0], target: [0.5, 2.2, 0.0], ease: "glide" },
            { at: sceneEnd(0), pos: [6.2, 4.2, -12.0], target: [0.5, 2.1, 0.5], ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "cut",
        reason: "Potong langsung pada ketukan dari gerbang sensor angin S01 menuju meja peta Teluk Benoa di pos pantau S02.",
      },
      lighting: {
        mood: [{ at: 0, mood: "day" }],
        lights: [
          { x: 540, y: 240, radius: 340, color: "#FFE2A8", kind: "glow", source: "Bali tropical midday sunlight over Teluk Benoa" },
          { x: 580, y: 290, radius: 260, color: "#F4B62F", kind: "glow", source: "sea glare along motorcycle lane and toll gate" },
        ],
        rays: [
          { x: 540, y: 210, angle: 102, length: 1360, spread: 28, count: 5, color: "#FFE2A8", intensity: 0.32, source: "coastal midday sun rays" },
        ],
        beats: [
          { at: Math.max(10, s01Cut - times[0].startFrame + 4), kind: "sweep", color: "#F4B62F", length: 16 },
        ],
      },
      drift: 2.2,
      impacts: [],
      ambient: ["coastal clouds drifting in daySky", "Teluk Benoa waves rippling beside deck", "anemometer cups spinning and wind flag fluttering"],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02LokasiTelukBenoa2013.tsx",
      beat: "Beat 2 — Peta Teluk Benoa, Peresmian 2013 & Bentang 12,7 km",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:teluk-benoa-map-table-3d",
        "new:bali-mandara-12-7km-panorama-3d",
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
          focus: 2.8,
          dof: 0.28,
          keys: [
            { at: times[1].startFrame, pos: [1.1, 2.1, -2.4], target: [3.0, 0.78, -0.4], ease: "glide" },
            { at: s02Cut, pos: [1.55, 1.85, -1.85], target: [3.0, 0.78, -0.4], ease: "settle" },
          ],
        },
        {
          id: "S02b",
          start: sec(s02Cut),
          end: sec(sceneEnd(1)),
          drift: 2.0,
          focus: 55,
          dof: 0.14,
          keys: [
            { at: s02Cut, pos: [-24.0, 19.5, -38.0], target: [1.0, 3.0, 14.0], ease: "glide" },
            { at: sceneEnd(1), pos: [-18.5, 21.0, -32.0], target: [1.0, 3.2, 16.0], ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Peralihan suasana dari panorama laut cerah 12,7 km menuju ancaman timbunan, korosi air garam, dan angin laut Beat 3.",
      },
      lighting: {
        mood: [{ at: 0, mood: "day" }],
        lights: [
          { x: 480, y: 310, radius: 300, color: "#FFF3C8", kind: "glow", source: "control room desk lamp over Teluk Benoa map" },
          { x: 540, y: 230, radius: 340, color: "#FFE2A8", kind: "glow", source: "midday sun across Teluk Benoa bay" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S02_Lokasi_TelukBenoa2013", "Teluk") - times[1].startFrame), kind: "pulse", color: "#F4B62F", length: 18 },
        ],
      },
      drift: 2.0,
      impacts: [],
      ambient: ["map pin pulse at Teluk Benoa", "control room dust motes", "sea waves and vehicles along 12.7 km span"],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03AncamanTimbunanKorosiAngin.tsx",
      beat: "Beat 3 — Ancaman Timbunan, Korosi Air Garam & Angin Laut",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "new:reclamation-blockage-corrosion-3d",
        "new:sea-crosswind-rider-3d",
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
          drift: 3.4,
          focus: 21,
          dof: 0.18,
          keys: [
            { at: times[2].startFrame, pos: [11.5, 4.2, -16.0], target: [-1.0, 1.6, 2.0], roll: -2.0, ease: "glide" },
            { at: s03Cut, pos: [9.0, 3.6, -12.5], target: [-1.0, 1.5, 2.5], roll: 1.5, ease: "snap" },
          ],
        },
        {
          id: "S03b",
          start: sec(s03Cut),
          end: sec(sceneEnd(2)),
          drift: 3.8,
          focus: 10,
          dof: 0.22,
          keys: [
            { at: s03Cut, pos: [-6.8, 2.3, -6.5], target: [0.6, 1.5, 2.0], roll: -3.2, ease: "glide" },
            { at: sceneEnd(2), pos: [-5.2, 2.1, -4.6], target: [0.8, 1.45, 2.5], roll: 2.8, ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "iris",
        origin: [0.5, 0.5],
        durationInFrames: OVERLAP_IRIS,
        reason: "Bukaan iris dari pusat adegan terpaan angin menuju peraga rumah panggung pesisir S04.",
      },
      lighting: {
        mood: [{ at: 0, mood: "tension" }],
        lights: [
          { x: 540, y: 250, radius: 320, color: "#93C5FD", kind: "glow", source: "stormy overcast coastal sky over Teluk Benoa" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S03_Ancaman_TimbunanKorosiAngin", "angin") - times[2].startFrame), kind: "flash", color: "#EF4444", length: 14 },
        ],
      },
      drift: 3.8,
      impacts: [Math.max(10, frame("S03_Ancaman_TimbunanKorosiAngin", "angin") - times[2].startFrame)],
      ambient: ["dark churning bay waves", "salt corrosion speckles on concrete", "crosswind streaks buffeting motorcycle"],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04RahasiaTiangPancangAnemometer.tsx",
      beat: "Beat 4 — Analogi Rumah Panggung, 13.991 Tiang, Antikorosi & Anemometer",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "product-ui-panel",
        "new:coastal-stilt-house-analogy-3d",
        "new:underdeck-13991-piles-sea-3d",
        "new:pile-anticorrosion-coating-cutaway-3d",
        "new:toll-gate-anemometer-panel-3d",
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
          focus: 4.8,
          dof: 0.24,
          keys: [
            { at: times[3].startFrame, pos: [2.8, 1.8, -4.6], target: [0.0, 1.15, 0.0], ease: "glide" },
            { at: s04CutB, pos: [2.2, 1.65, -3.7], target: [0.0, 1.15, 0.0], ease: "settle" },
          ],
        },
        {
          id: "S04b",
          start: sec(s04CutB),
          end: sec(s04CutC),
          drift: 1.8,
          focus: 35,
          dof: 0.16,
          keys: [
            { at: s04CutB, pos: [-12.5, 2.4, -22.0], target: [1.5, 2.6, 12.0], ease: "glide" },
            { at: s04CutC, pos: [-9.0, 2.9, -17.5], target: [1.5, 2.8, 14.0], ease: "snap" },
          ],
        },
        {
          id: "S04c",
          start: sec(s04CutC),
          end: sec(s04CutD),
          drift: 1.6,
          focus: 5.5,
          dof: 0.24,
          keys: [
            { at: s04CutC, pos: [3.8, 2.1, -4.5], target: [0.0, 1.4, 0.0], ease: "glide" },
            { at: s04CutD, pos: [3.0, 1.95, -3.4], target: [0.0, 1.4, 0.0], ease: "snap" },
          ],
        },
        {
          id: "S04d",
          start: sec(s04CutD),
          end: sec(sceneEnd(3)),
          drift: 1.6,
          focus: 16,
          dof: 0.18,
          keys: [
            { at: s04CutD, pos: [-9.2, 3.6, -12.5], target: [1.2, 2.2, 1.5], ease: "glide" },
            { at: sceneEnd(3), pos: [-7.4, 3.8, -10.2], target: [1.2, 2.3, 1.8], ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "light-leak",
        reason: "Sapuan cahaya senja keemasan Bali membawa penonton menuju lebih dari satu dekade operasi tol di S05.",
      },
      lighting: {
        mood: [{ at: 0, mood: "aha" }],
        lights: [
          { x: 540, y: 240, radius: 340, color: "#38BDF8", kind: "glow", source: "analytical sea light under pile slab and anemometer panel" },
        ],
        rays: [
          { x: 540, y: 220, angle: 96, length: 1320, spread: 26, count: 4, color: "#BAE6FD", intensity: 0.3, source: "engineering cutaway inspection rays" },
        ],
        beats: [
          { at: Math.max(10, frame("S04_Rahasia_TiangPancangAnemometer", "antikorosi") - times[3].startFrame), kind: "pulse", color: "#22C55E", length: 18 },
          { at: Math.max(10, frame("S04_Rahasia_TiangPancangAnemometer", "delapan") - times[3].startFrame), kind: "sweep", color: "#F59E0B", length: 18 },
        ],
      },
      drift: 1.8,
      impacts: [],
      ambient: ["smooth tidal current flowing under stilt house and piles", "glowing anti-corrosion coating repelling salt", "spinning anemometer and blinking gate threshold lights"],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05WarisanTolLautBaliMandara.tsx",
      beat: "Beat 5 — Lebih dari 10 Tahun Operasi & Payoff Senja Bali",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:bali-mandara-golden-hour-traffic-3d",
        "new:teluk-benoa-sunset-panorama-3d",
        "kit:Person(modern-rider)",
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
          focus: 18,
          dof: 0.2,
          keys: [
            { at: times[4].startFrame, pos: [6.8, 2.4, -12.0], target: [-0.5, 1.7, 5.0], ease: "glide" },
            { at: s05Cut, pos: [5.6, 2.6, -10.2], target: [-0.5, 1.8, 6.0], ease: "settle" },
          ],
        },
        {
          id: "S05b",
          start: sec(s05Cut),
          end: sec(sceneEnd(4)),
          drift: 1.5,
          focus: 48,
          dof: 0.14,
          keys: [
            { at: s05Cut, pos: [-18.0, 15.5, -30.0], target: [1.0, 3.5, 12.0], ease: "glide" },
            { at: sceneEnd(4) - 24, pos: [-25.5, 19.0, -40.5], target: [1.0, 3.8, 14.0], ease: "settle" },
            { at: sceneEnd(4), pos: [-26.5, 19.5, -42.0], target: [1.0, 3.9, 14.5], ease: "glide" },
          ],
        },
      ],
      focusPulls: [],
      transition: null,
      lighting: {
        mood: [{ at: 0, mood: "gold" }],
        lights: [
          { x: 540, y: 230, radius: 360, color: "#FFDD8A", kind: "glow", source: "warm Bali sunset over Teluk Benoa" },
        ],
        rays: [
          { x: 520, y: 205, angle: 112, length: 1420, spread: 32, count: 5, color: "#FFDD8A", intensity: 0.42, source: "golden twilight coastal rays" },
        ],
        beats: [
          { at: Math.max(10, frame("S05_Warisan_TolLautBaliMandara", "Berani") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 24 },
        ],
      },
      drift: 1.5,
      impacts: [],
      ambient: ["golden sunset shimmer across Teluk Benoa", "motorcycles and cars cruising smoothly side by side", "warm sunset clouds drifting over Bali horizon"],
    },
  ],
  sfx: cues,
};

writeJson(path.join(PROJECT, ".motion/production-spec.json"), productionSpec);
writeJson(path.join(PROJECT, "src/sfx-durations.json"), sfxLengths);
console.log(`Built production-spec.json: ${totalFrames} frames (${(totalFrames / FPS).toFixed(2)}s), ${cues.length} SFX cues.`);
