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
    { id: "S01_Hook_AkarMakinTebal", words: 17, first: "Di" },
    { id: "S02_Skala_BayangUtara", words: 22, first: "Inilah" },
    { id: "S03_Ancaman_Banjir1890", words: 20, first: "Sekitar" },
    { id: "S04_Rahasia_PakiahSokanInosculation", words: 38, first: "Rahasianya" },
    { id: "S05_Warisan_TitianAka", words: 27, first: "Dipakai" },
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
const s01Cut = frame("S01_Hook_AkarMakinTebal", "saat") - 4;
const s02Cut = frame("S02_Skala_BayangUtara", "Panjangnya") - 4;
const s03Cut = frame("S03_Ancaman_Banjir1890", "Warga") - 4;
const s04CutB = frame("S04_Rahasia_PakiahSokanInosculation", "Menurut") - 4;
const s04CutC = frame("S04_Rahasia_PakiahSokanInosculation", "Selama") - 4;
const s04CutD = frame("S04_Rahasia_PakiahSokanInosculation", "dan") - 4;
const s05Cut = frame("S05_Warisan_TitianAka", "Pernah") - 4;

const cues = soundCues([
  // S01 (4 cues)
  ["river-valley-loop", 0, 0.05],
  ["canopy-rustle", frame("S01_Hook_AkarMakinTebal", "jembatan") - 4, 0.15],
  ["whoosh", s01Cut, 0.16],
  ["wood-crack-contrast", frame("S01_Hook_AkarMakinTebal", "lapuk") - 8, 0.3],
  // S02 (5 cues)
  ["whoosh", times[1].startFrame + 2, 0.16],
  ["ping", frame("S02_Skala_BayangUtara", "Bayang"), 0.3],
  ["whoosh", s02Cut, 0.17],
  ["slide", frame("S02_Skala_BayangUtara", "dua") - 2, 0.15],
  ["tick", frame("S02_Skala_BayangUtara", "sepuluh"), 0.29],
  // S03 (5 cues)
  ["flood-rain-loop", times[2].startFrame + 2, 0.08],
  ["tap", frame("S03_Ancaman_Banjir1890", "delapan"), 0.27],
  ["bamboo-snap-crash", frame("S03_Ancaman_Banjir1890", "menyapu") - 2, 0.34],
  ["whoosh", s03Cut, 0.17],
  ["thunder-distant-low", frame("S03_Ancaman_Banjir1890", "terputus") - 2, 0.18],
  // S04 (9 cues)
  ["whoosh", times[3].startFrame + 4, 0.16],
  ["branch-twine-creak", frame("S04_Rahasia_PakiahSokanInosculation", "ranting") - 2, 0.15],
  ["whoosh", s04CutB, 0.17],
  ["vine-wrap-rustle", frame("S04_Rahasia_PakiahSokanInosculation", "melilitkan") - 2, 0.16],
  ["tick", frame("S04_Rahasia_PakiahSokanInosculation", "bambu") - 2, 0.28],
  ["whoosh", s04CutC, 0.17],
  ["cambium-fuse-glow", frame("S04_Rahasia_PakiahSokanInosculation", "menyatu") - 2, 0.33],
  ["whoosh", s04CutD, 0.16],
  ["ding", frame("S04_Rahasia_PakiahSokanInosculation", "beban") - 4, 0.34],
  // S05 (5 cues)
  ["warm-swell", times[4].startFrame + 3, 0.17],
  ["valley-calm-loop", times[4].startFrame + 28, 0.04],
  ["wood-step-gentle", frame("S05_Warisan_TitianAka", "Titian") - 2, 0.14],
  ["ding", frame("S05_Warisan_TitianAka", "warisan"), 0.3],
  ["warm-swell", frame("S05_Warisan_TitianAka", "melihat"), 0.17],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Jembatan Akar Bayang — Jembatan Akar Beringin Hidup yang Makin Tebal Seiring Waktu",
  version: "1.0.0",
  channel: "the-architales",
  format: "kisah-sejarah",
  staging: "pov-3d",
  fps: FPS,
  composition: {
    id: "JembatanAkarBayang",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "THE ARCHITALES",
    title: "Jembatan Akar Bayang",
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
      { words: ["dua", "puluh", "lima", "meter"], text: "25 meter" },
      { words: ["sepuluh", "meter"], text: "10 meter" },
      { words: ["delapan", "belas", "sembilan", "puluh"], text: "1890" },
      { words: ["dua", "puluh", "enam", "tahun"], text: "26 tahun" },
      { words: ["sembilan", "belas", "enam", "belas"], text: "1916" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "map-room-walls-and-river-cliffs", layers: ["plaster", "stone"] },
      { target: "cliff-paths-and-riverbank-sand", layers: ["patches", "sand"] },
      { target: "map-desk-planks-and-banyan-bark", layers: ["wood", "woodV", "bark"] },
      { target: "desk-cloth-and-village-basket-cloth", layers: ["fabric"] },
      { target: "tropical-banyan-canopy-and-ferns", layers: ["leaf", "grass"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookAkarMakinTebal.tsx",
      beat: "Beat 1 — Inversion Hook",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:batang-bayang-root-bridge-3d",
        "new:wood-rot-vs-living-root-3d",
        "kit:Person(modern-visitor)",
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
          drift: 2.0,
          focus: 24,
          dof: 0.16,
          keys: [
            { at: times[0].startFrame, pos: [-6.4, 11.4, -18.5], target: [0.5, 10.6, 6.0], ease: "glide" },
            { at: s01Cut, pos: [-4.6, 11.6, -14.2], target: [0.5, 10.8, 7.5], ease: "settle" },
          ],
        },
        {
          id: "S01b",
          start: sec(s01Cut),
          end: sec(sceneEnd(0)),
          drift: 1.6,
          focus: 5.2,
          dof: 0.24,
          keys: [
            { at: s01Cut, pos: [3.2, 12.2, -9.8], target: [0.0, 10.8, -5.5], ease: "glide" },
            { at: sceneEnd(0), pos: [2.4, 11.7, -8.6], target: [0.0, 10.8, -5.5], ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "cut",
        reason: "Potong langsung pada ketukan dari perbandingan kayu lapuk vs akar hidup ke meja peta Sumatera Barat di S02.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "day" },
          { at: Math.max(10, s01Cut - times[0].startFrame), mood: "aha" },
        ],
        lights: [
          { x: 540, y: 230, radius: 340, color: "#FFE2A8", kind: "glow", source: "sunlight over Sungai Batang Bayang valley" },
          { x: 560, y: 310, radius: 280, color: "#9AE66E", kind: "glow", source: "living banyan root vitality highlight" },
        ],
        rays: [
          { x: 540, y: 210, angle: 102, length: 1360, spread: 28, count: 5, color: "#FFE2A8", intensity: 0.32, source: "daylight tropical valley canopy rays" },
        ],
        beats: [
          { at: Math.max(10, s01Cut - times[0].startFrame + 4), kind: "sweep", color: "#BCE6EA", length: 16 },
        ],
      },
      drift: 2.0,
      impacts: [],
      ambient: ["clouds drift over Batang Bayang valley", "river foam flows beneath bridge", "banyan canopy leaves sway"],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02SkalaBayangUtara.tsx",
      beat: "Beat 2 — Peta Pesisir Selatan & Skala ~25 m × ~10 m",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:sumbar-bayang-map-table-3d",
        "new:valley-bridge-scale-25m-3d",
        "kit:Person(modern-visitor)",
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
          focus: 2.9,
          dof: 0.28,
          keys: [
            { at: times[1].startFrame, pos: [1.1, 2.05, -2.5], target: [3.0, 0.78, -0.4], ease: "glide" },
            { at: s02Cut, pos: [1.55, 1.82, -2.0], target: [3.0, 0.78, -0.4], ease: "settle" },
          ],
        },
        {
          id: "S02b",
          start: sec(s02Cut),
          end: sec(sceneEnd(1)),
          drift: 2.0,
          focus: 28,
          dof: 0.14,
          keys: [
            { at: s02Cut, pos: [22.0, 12.6, -2.5], target: [0.0, 6.2, 0.5], ease: "glide" },
            { at: sceneEnd(1), pos: [17.5, 11.8, -1.5], target: [0.0, 6.5, 0.8], ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Lompatan mundur waktu dari kondisi modern ke banjir deras era 1890 di Beat 3.",
      },
      lighting: {
        mood: [{ at: 0, mood: "day" }],
        lights: [
          { x: 480, y: 310, radius: 300, color: "#FFF3C8", kind: "glow", source: "map room window light over West Sumatra map" },
          { x: 540, y: 230, radius: 340, color: "#FFE2A8", kind: "glow", source: "daylight shimmer on Sungai Batang Bayang" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S02_Skala_BayangUtara", "Bayang") - times[1].startFrame), kind: "pulse", color: "#F4B62F", length: 18 },
        ],
      },
      drift: 2.0,
      impacts: [],
      ambient: ["map pin pulse on Bayang Utara", "window dust in map room", "valley stream ripple below 25m span"],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03AncamanBanjir1890.tsx",
      beat: "Beat 3 — Banjir Deras 1890 & Kampung Terputus",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "new:batang-bayang-flood-1890-3d",
        "new:broken-bamboo-bridge-3d",
        "kit:Person(minang-harian-1900)",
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
          drift: 3.6,
          focus: 17,
          dof: 0.16,
          keys: [
            { at: times[2].startFrame, pos: [-11.0, 5.2, -12.0], target: [0.0, 3.2, 1.5], roll: -2.4, ease: "glide" },
            { at: s03Cut, pos: [-8.6, 4.7, -9.2], target: [0.0, 3.0, 2.2], roll: 1.8, ease: "snap" },
          ],
        },
        {
          id: "S03b",
          start: sec(s03Cut),
          end: sec(sceneEnd(2)),
          drift: 3.8,
          focus: 8.5,
          dof: 0.22,
          keys: [
            { at: s03Cut, pos: [4.8, 11.3, -19.2], target: [-0.8, 10.9, -12.2], roll: -3.0, ease: "glide" },
            { at: sceneEnd(2), pos: [3.6, 11.5, -17.2], target: [-0.8, 10.9, -12.2], roll: 2.4, ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "iris",
        origin: [0.5, 0.48],
        durationInFrames: OVERLAP_IRIS,
        reason: "Bukaan iris dari pangkal pohon beringin di tebing terputus menuju analogi tali ranting hidup dan rahasia teknik di S04.",
      },
      lighting: {
        mood: [{ at: 0, mood: "tension" }],
        lights: [
          { x: 540, y: 250, radius: 320, color: "#93C5FD", kind: "glow", source: "1890 storm valley sky tension glow" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S03_Ancaman_Banjir1890", "menyapu") - times[2].startFrame), kind: "flash", color: "#BAE6FD", length: 14 },
        ],
      },
      drift: 3.8,
      impacts: [Math.max(10, frame("S03_Ancaman_Banjir1890", "menyapu") - times[2].startFrame)],
      ambient: ["heavy slanted rain streaks", "surging brown flood foam", "broken bamboo poles drifting in current"],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04RahasiaPakiahSokanInosculation.tsx",
      beat: "Beat 4 — Analogi Tali Ranting, Perajutan 26 Tahun & Inosculation",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "product-ui-panel",
        "new:living-branch-rope-analogy-3d",
        "new:pakiah-sokan-root-weaving-3d",
        "new:ficus-inosculation-cutaway-3d",
        "new:living-root-load-check-3d",
        "kit:Person(minang-ulama-1900)",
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
          focus: 2.8,
          dof: 0.28,
          keys: [
            { at: times[3].startFrame, pos: [1.2, 1.85, -2.5], target: [3.0, 0.88, -0.4], ease: "glide" },
            { at: s04CutB, pos: [1.55, 1.72, -2.0], target: [3.0, 0.88, -0.4], ease: "settle" },
          ],
        },
        {
          id: "S04b",
          start: sec(s04CutB),
          end: sec(s04CutC),
          drift: 1.8,
          focus: 9.5,
          dof: 0.22,
          keys: [
            { at: s04CutB, pos: [-5.8, 11.8, -16.8], target: [0.4, 10.9, -9.2], ease: "glide" },
            { at: s04CutC, pos: [-4.2, 11.4, -14.2], target: [0.4, 10.9, -9.2], ease: "settle" },
          ],
        },
        {
          id: "S04c",
          start: sec(s04CutC),
          end: sec(s04CutD),
          drift: 1.5,
          focus: 5.0,
          dof: 0.28,
          keys: [
            { at: s04CutC, pos: [-3.4, 4.3, -3.8], target: [0.0, 3.6, 0.0], ease: "glide" },
            { at: s04CutD, pos: [-2.6, 4.1, -3.0], target: [0.0, 3.6, 0.0], ease: "snap" },
          ],
        },
        {
          id: "S04d",
          start: sec(s04CutD),
          end: sec(sceneEnd(3)),
          drift: 1.6,
          focus: 21,
          dof: 0.18,
          keys: [
            { at: s04CutD, pos: [12.0, 12.2, -16.0], target: [0.0, 9.8, 2.0], ease: "glide" },
            { at: sceneEnd(3), pos: [9.4, 11.8, -13.0], target: [0.0, 9.8, 2.0], ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "light-leak",
        reason: "Sapuan cahaya sore keemasan membawa penonton menuju warisan Titian Aka masa kini di S05.",
      },
      lighting: {
        mood: [{ at: 0, mood: "aha" }],
        lights: [
          { x: 540, y: 240, radius: 340, color: "#9AE66E", kind: "glow", source: "analytical Ficus inosculation cutaway glow" },
        ],
        rays: [
          { x: 540, y: 220, angle: 96, length: 1320, spread: 26, count: 4, color: "#BAE6FD", intensity: 0.3, source: "botanical study key rays" },
        ],
        beats: [
          { at: Math.max(10, frame("S04_Rahasia_PakiahSokanInosculation", "menyatu") - times[3].startFrame), kind: "pulse", color: "#9AE66E", length: 18 },
          { at: Math.max(10, frame("S04_Rahasia_PakiahSokanInosculation", "beban") - times[3].startFrame), kind: "sweep", color: "#22C55E", length: 18 },
        ],
      },
      drift: 1.8,
      impacts: [],
      ambient: ["living branch shoots sway on desk", "aerial root tendrils wind onto bamboo", "nutrient pulses flow through fused cambium", "green tensile load meter pulse"],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05WarisanTitianAka.tsx",
      beat: "Beat 5 — Titian Aka Sejak 1916, Kawat Pengaman & Jembatan Permanen",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:golden-hour-titian-aka-3d",
        "new:heritage-and-permanent-bridge-badges-3d",
        "kit:Person(modern-visitor)",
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
          focus: 13,
          dof: 0.22,
          keys: [
            { at: times[4].startFrame, pos: [-4.6, 11.4, -14.8], target: [0.6, 10.9, -2.5], ease: "glide" },
            { at: s05Cut, pos: [-3.5, 11.6, -12.0], target: [0.6, 10.9, -2.5], ease: "settle" },
          ],
        },
        {
          id: "S05b",
          start: sec(s05Cut),
          end: sec(sceneEnd(4)),
          drift: 1.5,
          focus: 42,
          dof: 0.14,
          keys: [
            { at: s05Cut, pos: [18.5, 12.2, -4.5], target: [-2.0, 8.2, 1.0], ease: "glide" },
            { at: sceneEnd(4) - 24, pos: [25.5, 14.2, -6.5], target: [-2.5, 8.4, 1.2], ease: "settle" },
            { at: sceneEnd(4), pos: [26.2, 14.5, -6.8], target: [-2.6, 8.4, 1.2], ease: "glide" },
          ],
        },
      ],
      focusPulls: [],
      transition: null,
      lighting: {
        mood: [{ at: 0, mood: "gold" }],
        lights: [
          { x: 540, y: 230, radius: 360, color: "#FFDD8A", kind: "glow", source: "warm golden afternoon sun over Titian Aka" },
        ],
        rays: [
          { x: 520, y: 205, angle: 112, length: 1420, spread: 32, count: 5, color: "#FFDD8A", intensity: 0.42, source: "golden afternoon canopy rays over Batang Bayang" },
        ],
        beats: [
          { at: Math.max(10, frame("S05_Warisan_TitianAka", "melihat") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 24 },
        ],
      },
      drift: 1.5,
      impacts: [],
      ambient: ["golden afternoon dust under banyan canopy", "gentle golden ripples on Sungai Batang Bayang", "distant permanent bridge in warm haze"],
    },
  ],
  sfx: cues,
};

writeJson(path.join(PROJECT, ".motion/production-spec.json"), productionSpec);
writeJson(path.join(PROJECT, "src/sfx-durations.json"), sfxLengths);
console.log(`Built production-spec.json: ${totalFrames} frames (${(totalFrames / FPS).toFixed(2)}s), ${cues.length} SFX cues.`);
