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

// Total frames = audioDurationFrames (1603) + 24 buffer = 1627 (54.23s <= 60s hard limit).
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
    { id: "S01_Hook_KubahTerbuka", words: 15, first: "Kubah" },
    { id: "S02_Lokasi_Skala43m", words: 25, first: "Inilah" },
    { id: "S03_Ancaman_RetakHujan", words: 19, first: "Tanpa" },
    { id: "S04_Rahasia_SusunanBeton", words: 40, first: "Rahasianya" },
    { id: "S05_Warisan_Unesco", words: 28, first: "Hampir" },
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
const s01Cut = frame("S01_Hook_KubahTerbuka", "dengan") - 4;
const s02Cut = frame("S02_Lokasi_Skala43m", "Lebar") - 4;
const s03Cut = frame("S03_Ancaman_RetakHujan", "Hujan") - 4;
const s04CutB = frame("S04_Rahasia_SusunanBeton", "Seperti") - 4;
const s04CutC = frame("S04_Rahasia_SusunanBeton", "Cincin") - 4;
const s04CutD = frame("S04_Rahasia_SusunanBeton", "lalu") - 4;
const s05Cut = frame("S05_Warisan_Unesco", "Menurut") - 4;

const cues = soundCues([
  // S01 (4 cues)
  ["rotunda-air-loop", 0, 0.05],
  ["warm-swell", frame("S01_Hook_KubahTerbuka", "Roma") + 6, 0.15],
  ["clunk", frame("S01_Hook_KubahTerbuka", "besi"), 0.3],
  ["whoosh", s01Cut, 0.16],
  // S02 (6 cues)
  ["whoosh", times[1].startFrame + 2, 0.16],
  ["ping", frame("S02_Lokasi_Skala43m", "Roma"), 0.3],
  ["tap", frame("S02_Lokasi_Skala43m", "seratus"), 0.26],
  ["whoosh", s02Cut, 0.17],
  ["tick", frame("S02_Lokasi_Skala43m", "empat"), 0.28],
  ["sparkle", frame("S02_Lokasi_Skala43m", "sembilan"), 0.27],
  // S03 (6 cues)
  ["rain-storm-loop", times[2].startFrame + 2, 0.08],
  ["pulse", frame("S03_Ancaman_RetakHujan", "mendorong"), 0.29],
  ["crack", frame("S03_Ancaman_RetakHujan", "retak") - 2, 0.34],
  ["wind-gust", frame("S03_Ancaman_RetakHujan", "runtuh") + 4, 0.18],
  ["whoosh", s03Cut, 0.16],
  ["splash", frame("S03_Ancaman_RetakHujan", "jatuh") + 2, 0.27],
  // S04 (7 cues)
  ["whoosh", times[3].startFrame + 4, 0.16],
  ["tap", frame("S04_Rahasia_SusunanBeton", "enam"), 0.28],
  ["sparkle", frame("S04_Rahasia_SusunanBeton", "apung"), 0.28],
  ["clunk", frame("S04_Rahasia_SusunanBeton", "mangkuk"), 0.27],
  ["tick", frame("S04_Rahasia_SusunanBeton", "cekungan"), 0.26],
  ["ring-chime", frame("S04_Rahasia_SusunanBeton", "Cincin") + 4, 0.34],
  ["water", frame("S04_Rahasia_SusunanBeton", "mengalirkan") - 4, 0.16],
  // S05 (5 cues)
  ["warm-swell", times[4].startFrame + 3, 0.17],
  ["rome-dusk-loop", times[4].startFrame + 36, 0.04],
  ["ring-chime", frame("S05_Warisan_Unesco", "UNESCO") - 4, 0.31],
  ["whoosh", s05Cut, 0.15],
  ["warm-swell", frame("S05_Warisan_Unesco", "kuno"), 0.17],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Kubah Pantheon Roma — Kubah Beton Tanpa Besi Berlubang di Puncaknya",
  version: "1.0.0",
  channel: "the-architales",
  format: "kisah-sejarah",
  staging: "pov-3d",
  fps: FPS,
  composition: {
    id: "KubahPantheonRoma",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "THE ARCHITALES",
    title: "Kubah Beton Roma Tanpa Besi",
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
      { words: ["seratus", "dua", "puluh", "enam", "Masehi"], text: "126 M" },
      { words: ["empat", "puluh", "tiga", "meter"], text: "43,3 meter" },
      { words: ["sembilan", "meter"], text: "9 meter" },
      { words: ["enam", "meter"], text: "6 meter" },
      { words: ["satu", "setengah", "meter"], text: "1,5 meter" },
      { words: ["seratus", "empat", "puluh"], text: "140" },
      { words: ["seribu", "sembilan", "ratus", "tahun"], text: "1.900 tahun" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "rotunda-walls-dome-brick", layers: ["plaster", "stucco", "stone"] },
      { target: "convex-marble-floor-plaza", layers: ["stone", "patches"] },
      { target: "museum-benches-and-workbench", layers: ["wood", "woodV"] },
      { target: "museum-drapes-and-cloth-runner", layers: ["fabric"] },
      { target: "mediterranean-cypress-foliage", layers: ["leaf", "grass"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookKubahTerbuka.tsx",
      beat: "Beat 1 — Inversion Hook",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: ["building-shell-basic", "new:pantheon-rotunda-3d", "new:italy-rome-map-table-3d", "kit:Person(modern-visitor)"],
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
          focus: 16,
          dof: 0.2,
          keys: [
            { at: times[0].startFrame, pos: [-2.6, 1.35, -7.2], target: [0.6, 14.5, 8.5], ease: "glide" },
            { at: s01Cut, pos: [-1.4, 1.55, -5.8], target: [0.2, 22.0, 6.0], ease: "glide" },
          ],
        },
        {
          id: "S01b",
          start: sec(s01Cut),
          end: sec(sceneEnd(0)),
          drift: 2,
          focus: 18,
          dof: 0.15,
          keys: [
            { at: s01Cut, pos: [12.5, 4.8, 9.5], target: [-0.8, 12.0, -3.5], ease: "glide" },
            { at: sceneEnd(0), pos: [10.2, 5.4, 8.2], target: [0.0, 15.5, -2.0], ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "cut",
        reason: "Potong langsung pada ketukan dari ruang rotunda ke meja peta lokasi serambi Pantheon.",
      },
      lighting: {
        mood: [{ at: 0, mood: "day" }],
        lights: [
          { x: 540, y: 260, radius: 340, color: "#FFE2A8", kind: "glow", source: "sun through oculus" },
        ],
        rays: [
          { x: 540, y: 210, angle: 102, length: 1380, spread: 28, count: 5, color: "#FFE2A8", intensity: 0.38, source: "oculus sunbeam" },
        ],
        beats: [
          { at: Math.max(10, frame("S01_Hook_KubahTerbuka", "Roma") - times[0].startFrame), kind: "sweep", color: "#FFE2A8", length: 16 },
        ],
      },
      drift: 2,
      impacts: [],
      ambient: ["clouds drift through oculus", "sunbeam dust motes", "visitor subtle breath"],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02LokasiSkala43m.tsx",
      beat: "Beat 2 — Peta Roma, 126 M & Skala 43,3 m",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: ["room-module-basic", "new:pantheon-rotunda-3d", "new:italy-rome-map-table-3d", "kit:Person(modern-visitor)"],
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
          focus: 3.1,
          dof: 0.35,
          keys: [
            { at: times[1].startFrame, pos: [-4.2, 2.15, -16.8], target: [-2.2, 0.78, -14.5], ease: "glide" },
            { at: s02Cut, pos: [-3.5, 1.85, -15.9], target: [-2.2, 0.78, -14.5], ease: "settle" },
          ],
        },
        {
          id: "S02b",
          start: sec(s02Cut),
          end: sec(sceneEnd(1)),
          drift: 2,
          focus: 21,
          dof: 0.15,
          keys: [
            { at: s02Cut, pos: [-13.5, 3.2, -13.0], target: [2.5, 9.5, 6.0], ease: "glide" },
            { at: sceneEnd(1), pos: [-9.5, 4.2, -11.5], target: [1.0, 14.0, 4.5], ease: "glide" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Peralihan suasana dari ruang rotunda siang cerah ke irisan dinding gelap untuk uji ancaman.",
      },
      lighting: {
        mood: [{ at: 0, mood: "day" }],
        lights: [
          { x: 460, y: 340, radius: 300, color: "#FFF3C8", kind: "glow", source: "portico daylight" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S02_Lokasi_Skala43m", "Roma") - times[1].startFrame), kind: "pulse", color: "#F4B62F", length: 18 },
        ],
      },
      drift: 2,
      impacts: [],
      ambient: ["map pin pulse", "portico dust motes", "clouds drift through oculus"],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03AncamanRetakHujan.tsx",
      beat: "Beat 3 — Ancaman Dorongan Melebar, Retak & Hujan",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: ["building-shell-basic", "flow-arrow-connector", "new:pantheon-cutaway-3d"],
      light: "night",
      cameraPreset: "none",
      objectMotionPresets: ["pulse-ripple", "kinetic-whip", "spring-pop"],
      cameraKeys: [],
      shots: [
        {
          id: "S03a",
          start: sec(times[2].startFrame),
          end: sec(s03Cut),
          drift: 5,
          focus: 18,
          dof: 0.2,
          keys: [
            { at: times[2].startFrame, pos: [16.5, 13.5, -18.5], target: [18.5, 19.5, 0.5], roll: -4, ease: "glide" },
            { at: s03Cut, pos: [13.0, 15.0, -14.8], target: [17.5, 20.5, 1.0], roll: 3, ease: "snap" },
          ],
        },
        {
          id: "S03b",
          start: sec(s03Cut),
          end: sec(sceneEnd(2)),
          drift: 4,
          focus: 11,
          dof: 0.25,
          keys: [
            { at: s03Cut, pos: [-6.5, 0.95, -9.5], target: [0.5, 2.8, 1.5], roll: 0, ease: "glide" },
            { at: sceneEnd(2), pos: [-4.8, 1.15, -7.8], target: [0.0, 1.6, 0.5], roll: 0, ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "iris",
        origin: [0.5, 0.45],
        durationInFrames: OVERLAP_IRIS,
        reason: "Bukaan lingkaran dari pusat ruang irisan untuk menyingkap susunan gradasi beton di S04.",
      },
      lighting: {
        mood: [{ at: 0, mood: "tension" }],
        lights: [
          { x: 540, y: 240, radius: 320, color: "#93C5FD", kind: "glow", source: "storm overcast oculus" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S03_Ancaman_RetakHujan", "retak") - times[2].startFrame), kind: "flash", color: "#EF4444", length: 14 },
        ],
      },
      drift: 5,
      impacts: [Math.max(10, frame("S03_Ancaman_RetakHujan", "retak") - times[2].startFrame)],
      ambient: ["rain streaks through oculus", "floor water splashes", "handheld stress tremor"],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04RahasiaSusunanBeton.tsx",
      beat: "Beat 4 — Beton 6 m ke 1,5 m, 140 Cekungan, Cincin Bata & Lantai Cembung",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: ["building-shell-basic", "flow-arrow-connector", "new:pantheon-cutaway-3d"],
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
          focus: 23,
          dof: 0.15,
          keys: [
            { at: times[3].startFrame, pos: [-12.0, 12.0, -24.0], target: [-20.5, 16.5, 0.5], ease: "glide" },
            { at: s04CutB, pos: [-9.5, 29.5, -19.5], target: [-16.0, 34.5, 0.5], ease: "glide" },
          ],
        },
        {
          id: "S04b",
          start: sec(s04CutB),
          end: sec(s04CutC),
          drift: 1.5,
          focus: 3.5,
          dof: 0.3,
          keys: [
            { at: s04CutB, pos: [4.2, 2.05, -11.4], target: [6.5, 1.05, -8.5], ease: "glide" },
            { at: s04CutC, pos: [4.9, 1.95, -10.6], target: [6.5, 1.35, -8.2], ease: "settle" },
          ],
        },
        {
          id: "S04c",
          start: sec(s04CutC),
          end: sec(s04CutD),
          drift: 1.5,
          focus: 20,
          dof: 0.15,
          keys: [
            { at: s04CutC, pos: [10.5, 31.0, -16.5], target: [0.0, 41.5, 0.0], ease: "glide" },
            { at: s04CutD, pos: [9.2, 27.5, -14.5], target: [0.0, 38.0, 0.0], ease: "snap" },
          ],
        },
        {
          id: "S04d",
          start: sec(s04CutD),
          end: sec(sceneEnd(3)),
          drift: 1.5,
          focus: 12,
          dof: 0.25,
          keys: [
            { at: s04CutD, pos: [-7.5, 1.05, -8.0], target: [2.5, 0.15, 2.0], ease: "glide" },
            { at: sceneEnd(3), pos: [-5.2, 1.25, -6.5], target: [4.0, 0.1, 3.0], ease: "glide" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "light-leak",
        reason: "Sapuan cahaya senja emas membawa penonton kembali ke ruang rotunda Pantheon hari ini di S05.",
      },
      lighting: {
        mood: [{ at: 0, mood: "aha" }],
        lights: [
          { x: 540, y: 240, radius: 340, color: "#38BDF8", kind: "glow", source: "analytical compression ring glow" },
        ],
        rays: [
          { x: 540, y: 220, angle: 96, length: 1320, spread: 26, count: 4, color: "#BAE6FD", intensity: 0.3, source: "analytical section key" },
        ],
        beats: [
          { at: Math.max(10, frame("S04_Rahasia_SusunanBeton", "apung") - times[3].startFrame), kind: "pulse", color: "#FFD76A", length: 18 },
          { at: Math.max(10, frame("S04_Rahasia_SusunanBeton", "Cincin") - times[3].startFrame), kind: "sweep", color: "#38BDF8", length: 18 },
        ],
      },
      drift: 1.5,
      impacts: [],
      ambient: ["analytical dust motes", "compression ring force pulse", "convex floor rainwater runoff"],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05WarisanUnesco.tsx",
      beat: "Beat 5 — Warisan ~1.900 Tahun, UNESCO & Payoff Senja",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: ["building-shell-basic", "new:pantheon-rotunda-3d", "new:italy-rome-map-table-3d", "kit:Person(modern-visitor)"],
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
          focus: 9.2,
          dof: 0.2,
          keys: [
            { at: times[4].startFrame, pos: [-1.2, 2.3, 6.2], target: [-5.5, 4.2, 14.0], ease: "glide" },
            { at: s05Cut, pos: [-2.4, 2.6, 5.2], target: [-5.5, 4.5, 14.0], ease: "settle" },
          ],
        },
        {
          id: "S05b",
          start: sec(s05Cut),
          end: sec(sceneEnd(4)),
          drift: 1.5,
          focus: 20,
          dof: 0.12,
          keys: [
            { at: s05Cut, pos: [-9.2, 3.6, -11.4], target: [1.2, 14.5, 6.0], ease: "glide" },
            { at: sceneEnd(4) - 24, pos: [-11.8, 4.4, -14.0], target: [0.0, 16.5, 6.5], ease: "settle" },
            { at: sceneEnd(4), pos: [-12.0, 4.45, -14.2], target: [0.0, 16.6, 6.5], ease: "glide" },
          ],
        },
      ],
      focusPulls: [],
      transition: null,
      lighting: {
        mood: [{ at: 0, mood: "gold" }],
        lights: [
          { x: 540, y: 240, radius: 360, color: "#FFDD8A", kind: "glow", source: "low golden sunset through oculus" },
        ],
        rays: [
          { x: 520, y: 210, angle: 112, length: 1420, spread: 32, count: 5, color: "#FFDD8A", intensity: 0.42, source: "golden dusk oculus shaft" },
        ],
        beats: [
          { at: Math.max(10, frame("S05_Warisan_Unesco", "kuno") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 24 },
        ],
      },
      drift: 1.5,
      impacts: [],
      ambient: ["golden dust motes in dusk beam", "warm sunset clouds through oculus", "distant birds outside portico"],
    },
  ],
  sfx: cues,
};

writeJson(path.join(PROJECT, ".motion/production-spec.json"), productionSpec);
writeJson(path.join(PROJECT, "src/sfx-durations.json"), sfxLengths);
console.log(`Built production-spec.json: ${totalFrames} frames (${(totalFrames / FPS).toFixed(2)}s), ${cues.length} SFX cues.`);
