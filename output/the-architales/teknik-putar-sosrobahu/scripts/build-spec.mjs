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
    { id: "S01_Hook_BalokBerputar", words: 18, first: "Di" },
    { id: "S02_Lokasi_AhmadYani1988", words: 33, first: "Inilah" },
    { id: "S03_Ancaman_MacetTanjungPriok", words: 17, first: "Jalur" },
    { id: "S04_Rahasia_PiringanOli80cm", words: 33, first: "Rahasianya" },
    { id: "S05_Warisan_PatenSosrobahu", words: 24, first: "Sosrobahu" },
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
const s01Cut = frame("S01_Hook_BalokBerputar", "diputar") - 4;
const s02Cut = frame("S02_Lokasi_AhmadYani1988", "Tahun") - 4;
const s03Cut = frame("S03_Ancaman_MacetTanjungPriok", "Pengecoran") - 4;
const s04CutB = frame("S04_Rahasia_PiringanOli80cm", "Balok", 1) - 4;
const s04CutC = frame("S04_Rahasia_PiringanOli80cm", "Oli") - 4;
const s04CutD = frame("S04_Rahasia_PiringanOli80cm", "sehingga") - 4;
const s05Cut = frame("S05_Warisan_PatenSosrobahu", "Ruas") - 4;

const cues = soundCues([
  // S01 (4 cues)
  ["city-traffic-loop", 0, 0.05],
  ["beam-rotate-hum", frame("S01_Hook_BalokBerputar", "kepala") - 4, 0.17],
  ["whoosh", s01Cut, 0.16],
  ["sparkle", frame("S01_Hook_BalokBerputar", "lapisan"), 0.3],
  // S02 (6 cues)
  ["whoosh", times[1].startFrame + 2, 0.16],
  ["ping", frame("S02_Lokasi_AhmadYani1988", "Ahmad"), 0.3],
  ["tap", frame("S02_Lokasi_AhmadYani1988", "Cokorda"), 0.26],
  ["whoosh", s02Cut, 0.17],
  ["floodlight-hum", s02Cut + 6, 0.15],
  ["tick", frame("S02_Lokasi_AhmadYani1988", "meter"), 0.28],
  // S03 (5 cues)
  ["heavy-traffic-loop", times[2].startFrame + 2, 0.08],
  ["blare", frame("S03_Ancaman_MacetTanjungPriok", "Priok") - 4, 0.15],
  ["whoosh", s03Cut, 0.16],
  ["scaffold-slam-thud", frame("S03_Ancaman_MacetTanjungPriok", "penutupan") - 4, 0.33],
  ["pulse", frame("S03_Ancaman_MacetTanjungPriok", "macet") - 2, 0.29],
  // S04 (8 cues)
  ["whoosh", times[3].startFrame + 4, 0.16],
  ["slide", frame("S04_Rahasia_PiringanOli80cm", "piring") + 2, 0.28],
  ["whoosh", s04CutB, 0.16],
  ["tap", frame("S04_Rahasia_PiringanOli80cm", "piringan"), 0.27],
  ["whoosh", s04CutC, 0.17],
  ["hydraulic-pump-rise", s04CutC + 4, 0.18],
  ["ping", frame("S04_Rahasia_PiringanOli80cm", "gesekan"), 0.33],
  ["smooth-turn-lock", frame("S04_Rahasia_PiringanOli80cm", "berputar"), 0.32],
  // S05 (5 cues)
  ["warm-swell", times[4].startFrame + 3, 0.17],
  ["highway-flow-loop", times[4].startFrame + 28, 0.04],
  ["ding", frame("S05_Warisan_PatenSosrobahu", "Jepang"), 0.3],
  ["whoosh", s05Cut, 0.15],
  ["warm-swell", frame("S05_Warisan_PatenSosrobahu", "putar"), 0.17],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Teknik Putar Sosrobahu — Balok Beton 480 Ton yang Diputar 90 Derajat di Atas Lapisan Oli",
  version: "1.0.0",
  channel: "the-architales",
  format: "kisah-sejarah",
  staging: "pov-3d",
  fps: FPS,
  composition: {
    id: "TeknikPutarSosrobahu",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "THE ARCHITALES",
    title: "Teknik Putar Sosrobahu",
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
      { words: ["sembilan", "puluh", "derajat"], text: "90 derajat" },
      { words: ["Cokorda"], text: "Tjokorda" },
      { words: ["sembilan", "belas", "delapan", "puluh", "delapan"], text: "1988" },
      { words: ["dua", "puluh", "dua", "meter"], text: "22 meter" },
      { words: ["empat", "ratus", "delapan", "puluh", "ton"], text: "480 ton" },
      { words: ["delapan", "puluh", "sentimeter"], text: "80 cm" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "office-walls-piers-and-pier-heads", layers: ["plaster", "stone"] },
      { target: "ahmad-yani-asphalt-and-sidewalks", layers: ["patches", "sand"] },
      { target: "map-desk-analogy-table-and-crates", layers: ["wood", "woodV"] },
      { target: "desk-cloth-and-safety-pennant", layers: ["fabric"] },
      { target: "median-corridor-grass", layers: ["grass"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookBalokBerputar.tsx",
      beat: "Beat 1 — Inversion Hook",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:ahmad-yani-pillar-rotating-beam-3d",
        "new:lpbh-oil-sheen-detail-3d",
        "kit:Person(modern-road-technician)",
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
          focus: 30,
          dof: 0.16,
          keys: [
            { at: times[0].startFrame, pos: [-5.2, 2.1, -20.5], target: [1.5, 7.8, 10.0], ease: "glide" },
            { at: s01Cut, pos: [-4.0, 2.2, -16.5], target: [1.5, 8.2, 12.0], ease: "settle" },
          ],
        },
        {
          id: "S01b",
          start: sec(s01Cut),
          end: sec(sceneEnd(0)),
          drift: 1.8,
          focus: 5.5,
          dof: 0.24,
          keys: [
            { at: s01Cut, pos: [4.2, 7.6, -4.5], target: [0.0, 6.8, 0.0], ease: "glide" },
            { at: sceneEnd(0), pos: [3.2, 7.4, -3.4], target: [0.0, 6.8, 0.0], ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "cut",
        reason: "Potong langsung pada ketukan dari kilau celah piringan oli ke meja peta ruang gambar Jalan Ahmad Yani.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "day" },
          { at: Math.max(10, s01Cut - times[0].startFrame), mood: "aha" },
        ],
        lights: [
          { x: 540, y: 240, radius: 340, color: "#FFE2A8", kind: "glow", source: "sunlight over Jalan Ahmad Yani corridor" },
          { x: 560, y: 260, radius: 290, color: "#FFD166", kind: "glow", source: "hydraulic oil gap shimmer key light" },
        ],
        rays: [
          { x: 540, y: 210, angle: 102, length: 1360, spread: 28, count: 5, color: "#FFE2A8", intensity: 0.32, source: "daylight Jakarta corridor rays" },
        ],
        beats: [
          { at: Math.max(10, s01Cut - times[0].startFrame + 4), kind: "sweep", color: "#FFD166", length: 16 },
        ],
      },
      drift: 2.2,
      impacts: [],
      ambient: ["clouds drift over Jakarta corridor", "safety pennant sway", "oil film shimmer in steel gap"],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02LokasiAhmadYani1988.tsx",
      beat: "Beat 2 — Peta Jalan Ahmad Yani & Uji Malam 27 Juli 1988",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:jakarta-bypass-map-table-3d",
        "new:night-floodlight-pier-rotation-3d",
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
          drift: 2.0,
          focus: 48,
          dof: 0.14,
          keys: [
            { at: s02Cut, pos: [19.0, 8.4, -34.0], target: [-1.0, 7.2, 14.0], ease: "glide" },
            { at: sceneEnd(1), pos: [14.0, 9.2, -26.0], target: [-1.0, 7.6, 16.0], ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Peralihan suasana dari malam sorot uji 1988 ke kepadatan lalu lintas jalur Tanjung Priok di Beat 3.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "day" },
          { at: Math.max(10, s02Cut - times[1].startFrame), mood: "night" },
        ],
        lights: [
          { x: 480, y: 310, radius: 300, color: "#FFF3C8", kind: "glow", source: "project drafting room map desk lamp" },
          { x: 540, y: 230, radius: 340, color: "#FFF2C6", kind: "glow", source: "27 July 1988 night site floodlight tower" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S02_Lokasi_AhmadYani1988", "Ahmad") - times[1].startFrame), kind: "pulse", color: "#F4B62F", length: 18 },
        ],
      },
      drift: 2.0,
      impacts: [],
      ambient: ["map pin pulse on Jalan Ahmad Yani", "window dust in drafting room", "floodlight beam dust over rotating beam"],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03AncamanMacetTanjungPriok.tsx",
      beat: "Beat 3 — Jalur Padat Tanjung Priok & Blokade Perancah",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "new:tanjung-priok-traffic-corridor-3d",
        "new:conventional-scaffolding-blockade-3d",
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
          drift: 3.8,
          focus: 34,
          dof: 0.16,
          keys: [
            { at: times[2].startFrame, pos: [-12.5, 4.6, -24.0], target: [2.0, 2.6, 10.0], roll: -2.5, ease: "glide" },
            { at: s03Cut, pos: [-9.5, 4.1, -18.5], target: [2.0, 2.5, 11.5], roll: 2.0, ease: "snap" },
          ],
        },
        {
          id: "S03b",
          start: sec(s03Cut),
          end: sec(sceneEnd(2)),
          drift: 4.2,
          focus: 24,
          dof: 0.18,
          keys: [
            { at: s03Cut, pos: [11.5, 2.1, -16.5], target: [-1.5, 3.6, 6.0], roll: -3.5, ease: "glide" },
            { at: sceneEnd(2), pos: [9.0, 2.4, -13.0], target: [-1.5, 3.8, 7.0], roll: 3.0, ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "iris",
        origin: [0.5, 0.48],
        durationInFrames: OVERLAP_IRIS,
        reason: "Bukaan iris dari barikade perancah menuju peraga piring berminyak dan rahasia LPBH di S04.",
      },
      lighting: {
        mood: [{ at: 0, mood: "tension" }],
        lights: [
          { x: 540, y: 250, radius: 320, color: "#93C5FD", kind: "glow", source: "overcast Tanjung Priok corridor sky glow" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S03_Ancaman_MacetTanjungPriok", "penutupan") - times[2].startFrame), kind: "flash", color: "#EF4444", length: 14 },
        ],
      },
      drift: 4.2,
      impacts: [Math.max(10, frame("S03_Ancaman_MacetTanjungPriok", "penutupan") - times[2].startFrame)],
      ambient: ["red brake light pulse along traffic queue", "exhaust haze over corridor", "barricade warning beacon blink"],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04RahasiaPiringanOli80cm.tsx",
      beat: "Beat 4 — Analogi Piring Berminyak, Cor Sejajar, LPBH 80 cm & Putar 90° Mulus",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "product-ui-panel",
        "new:oiled-plate-analogy-table-3d",
        "new:parallel-cast-pier-head-3d",
        "new:lpbh-80cm-cutaway-gauge-3d",
        "new:smooth-90deg-rotation-over-traffic-3d",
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
          dof: 0.3,
          keys: [
            { at: times[3].startFrame, pos: [1.25, 1.95, -2.5], target: [3.0, 0.9, -0.4], ease: "glide" },
            { at: s04CutB, pos: [1.6, 1.8, -2.0], target: [3.0, 0.9, -0.4], ease: "settle" },
          ],
        },
        {
          id: "S04b",
          start: sec(s04CutB),
          end: sec(s04CutC),
          drift: 1.8,
          focus: 33,
          dof: 0.16,
          keys: [
            { at: s04CutB, pos: [14.0, 10.2, -24.0], target: [-1.5, 7.2, 8.0], ease: "glide" },
            { at: s04CutC, pos: [10.5, 9.6, -18.5], target: [-1.5, 7.4, 9.0], ease: "settle" },
          ],
        },
        {
          id: "S04c",
          start: sec(s04CutC),
          end: sec(s04CutD),
          drift: 1.8,
          focus: 6.2,
          dof: 0.24,
          keys: [
            { at: s04CutC, pos: [-4.8, 7.1, -5.2], target: [0.0, 6.4, 0.0], ease: "glide" },
            { at: s04CutD, pos: [-3.6, 6.9, -4.0], target: [0.0, 6.4, 0.0], ease: "snap" },
          ],
        },
        {
          id: "S04d",
          start: sec(s04CutD),
          end: sec(sceneEnd(3)),
          drift: 1.6,
          focus: 29,
          dof: 0.18,
          keys: [
            { at: s04CutD, pos: [13.5, 11.4, -22.0], target: [-1.0, 6.4, 6.0], ease: "glide" },
            { at: sceneEnd(3), pos: [10.2, 10.6, -17.0], target: [-1.0, 6.6, 7.5], ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "light-leak",
        reason: "Sapuan cahaya senja emas membawa penonton menuju warisan Tol Wiyoto Wiyono dan paten internasional di S05.",
      },
      lighting: {
        mood: [{ at: 0, mood: "aha" }],
        lights: [
          { x: 540, y: 240, radius: 340, color: "#38BDF8", kind: "glow", source: "analytical LPBH hydraulic pressure glow" },
        ],
        rays: [
          { x: 540, y: 220, angle: 96, length: 1320, spread: 26, count: 4, color: "#BAE6FD", intensity: 0.3, source: "cutaway chamber key rays" },
        ],
        beats: [
          { at: Math.max(10, frame("S04_Rahasia_PiringanOli80cm", "gesekan") - times[3].startFrame), kind: "pulse", color: "#FFD166", length: 18 },
          { at: Math.max(10, frame("S04_Rahasia_PiringanOli80cm", "berputar") - times[3].startFrame), kind: "sweep", color: "#38BDF8", length: 18 },
        ],
      },
      drift: 1.8,
      impacts: [],
      ambient: ["oil sheen under sliding ceramic plate", "pressurized oil flow inside 80cm discs", "gauge needle settle at 78 kg/cm2", "smooth traffic flow under turning beam"],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05WarisanPatenSosrobahu.tsx",
      beat: "Beat 5 — Paten Jepang–Indonesia, Manila–Kuala Lumpur & Payoff",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:completed-flyover-corridor-3d",
        "new:patent-and-cities-badges-3d",
        "kit:Person(modern-road-technician)",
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
          focus: 24,
          dof: 0.22,
          keys: [
            { at: times[4].startFrame, pos: [-6.4, 2.2, -22.0], target: [1.5, 4.4, 2.0], ease: "glide" },
            { at: s05Cut, pos: [-4.8, 2.4, -17.5], target: [1.2, 4.6, 3.5], ease: "settle" },
          ],
        },
        {
          id: "S05b",
          start: sec(s05Cut),
          end: sec(sceneEnd(4)),
          drift: 1.5,
          focus: 56,
          dof: 0.14,
          keys: [
            { at: s05Cut, pos: [16.5, 8.8, -36.0], target: [-1.5, 5.2, 14.0], ease: "glide" },
            { at: sceneEnd(4) - 24, pos: [23.5, 11.2, -48.0], target: [-1.5, 5.6, 18.0], ease: "settle" },
            { at: sceneEnd(4), pos: [24.2, 11.5, -49.2], target: [-1.5, 5.6, 18.4], ease: "glide" },
          ],
        },
      ],
      focusPulls: [],
      transition: null,
      lighting: {
        mood: [{ at: 0, mood: "gold" }],
        lights: [
          { x: 540, y: 230, radius: 360, color: "#FFDD8A", kind: "glow", source: "warm golden twilight sun over Jakarta flyover" },
        ],
        rays: [
          { x: 520, y: 205, angle: 112, length: 1420, spread: 32, count: 5, color: "#FFDD8A", intensity: 0.42, source: "golden twilight flyover rays" },
        ],
        beats: [
          { at: Math.max(10, frame("S05_Warisan_PatenSosrobahu", "putar") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 24 },
        ],
      },
      drift: 1.5,
      impacts: [],
      ambient: ["golden twilight dust over flyover", "gentle safety pennant sway", "smooth multi-level traffic flow"],
    },
  ],
  sfx: cues,
};

writeJson(path.join(PROJECT, ".motion/production-spec.json"), productionSpec);
writeJson(path.join(PROJECT, "src/sfx-durations.json"), sfxLengths);
console.log(`Built production-spec.json: ${totalFrames} frames (${(totalFrames / FPS).toFixed(2)}s), ${cues.length} SFX cues.`);
