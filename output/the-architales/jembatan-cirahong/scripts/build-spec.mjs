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

// Total frames = audioDurationFrames (1564) + 24 buffer = 1588 (52.93s <= 60s hard limit).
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
    { id: "S01_Hook_KolongRel", words: 16, first: "Kereta" },
    { id: "S02_Lokasi_Skala202m", words: 26, first: "Inilah" },
    { id: "S03_Ancaman_JurangGetaran", words: 19, first: "Lembah" },
    { id: "S04_Rahasia_RangkaBusur", words: 37, first: "Rahasianya" },
    { id: "S05_Warisan_Aktif2021", words: 28, first: "Lebih" },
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
const s01Cut = frame("S01_Hook_KolongRel", "sementara") - 4;
const s02Cut = frame("S02_Lokasi_Skala202m", "panjangnya") - 4;
const s03Cut = frame("S03_Ancaman_JurangGetaran", "Beban") - 4;
const s04CutB = frame("S04_Rahasia_RangkaBusur", "Seperti") - 4;
const s04CutC = frame("S04_Rahasia_RangkaBusur", "Kolongnya") - 4;
const s04CutD = frame("S04_Rahasia_RangkaBusur", "Tahun") - 4;
const s05Cut = frame("S05_Warisan_Aktif2021", "motor") - 4;

const cues = soundCues([
  // S01 (4 cues)
  ["valley-wind-loop", 0, 0.05],
  ["train-rumble", frame("S01_Hook_KolongRel", "melaju"), 0.17],
  ["clunk", frame("S01_Hook_KolongRel", "jurang"), 0.28],
  ["whoosh", s01Cut, 0.16],
  // S02 (6 cues)
  ["whoosh", times[1].startFrame + 2, 0.16],
  ["ping", frame("S02_Lokasi_Skala202m", "Tasikmalaya"), 0.3],
  ["tap", frame("S02_Lokasi_Skala202m", "delapan"), 0.26],
  ["whoosh", s02Cut, 0.17],
  ["tick", frame("S02_Lokasi_Skala202m", "ratus"), 0.28],
  ["water", frame("S02_Lokasi_Skala202m", "Sungai"), 0.15],
  // S03 (6 cues)
  ["storm-valley-loop", times[2].startFrame + 2, 0.08],
  ["clunk", frame("S03_Ancaman_JurangGetaran", "terpisah") - 2, 0.31],
  ["wind-gust", frame("S03_Ancaman_JurangGetaran", "curam"), 0.18],
  ["whoosh", s03Cut, 0.16],
  ["pulse", frame("S03_Ancaman_JurangGetaran", "getaran"), 0.3],
  ["crack", frame("S03_Ancaman_JurangGetaran", "menekuk") - 2, 0.33],
  // S04 (7 cues)
  ["whoosh", times[3].startFrame + 4, 0.16],
  ["sparkle", frame("S04_Rahasia_RangkaBusur", "segitiga"), 0.28],
  ["tap", frame("S04_Rahasia_RangkaBusur", "rak"), 0.27],
  ["ping", frame("S04_Rahasia_RangkaBusur", "empat"), 0.3],
  ["whoosh", s04CutC, 0.15],
  ["arch-chime", frame("S04_Rahasia_RangkaBusur", "lengkung"), 0.34],
  ["train-rumble", frame("S04_Rahasia_RangkaBusur", "lokomotif") - 4, 0.16],
  // S05 (5 cues)
  ["warm-swell", times[4].startFrame + 3, 0.17],
  ["priangan-dusk-loop", times[4].startFrame + 34, 0.04],
  ["ding", frame("S05_Warisan_Aktif2021", "aktif"), 0.3],
  ["whoosh", s05Cut, 0.15],
  ["warm-swell", frame("S05_Warisan_Aktif2021", "Berani"), 0.17],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Jembatan Cirahong — Rel Kereta di Atas, Jalan Warga Tepat di Kolongnya",
  version: "1.0.0",
  channel: "the-architales",
  format: "kisah-sejarah",
  staging: "pov-3d",
  fps: FPS,
  composition: {
    id: "JembatanCirahong",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "THE ARCHITALES",
    title: "Jembatan Dua Tingkat Cirahong",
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
      { words: ["enam", "puluh", "enam", "meter"], text: "66 meter" },
      { words: ["delapan", "belas", "sembilan", "puluh", "tiga"], text: "1893" },
      { words: ["dua", "ratus", "dua", "meter"], text: "202 meter" },
      { words: ["empat", "pilar"], text: "4 pilar" },
      { words: ["sembilan", "belas", "lima", "puluh", "empat"], text: "1954" },
      { words: ["seratus", "tiga", "puluh", "tahun"], text: "130 tahun" },
      { words: ["dua", "ribu", "dua", "puluh", "satu"], text: "2021" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "stone-piers-and-guardpost-walls", layers: ["stone", "plaster"] },
      { target: "approach-road-and-valley-bed", layers: ["patches", "sand", "stone"] },
      { target: "lower-wood-deck-and-tables", layers: ["wood", "woodV"] },
      { target: "guardpost-canopy-and-table-cloth", layers: ["fabric"] },
      { target: "priangan-valley-foliage", layers: ["leaf", "grass"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookKolongRel.tsx",
      beat: "Beat 1 — Inversion Hook",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:cirahong-bridge-valley-3d",
        "new:cirahong-props-3d",
        "kit:Person(modern-rider-pedestrian)",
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
          drift: 2.5,
          focus: 16,
          dof: 0.2,
          keys: [
            { at: times[0].startFrame, pos: [-0.85, 1.35, -39.5], target: [0.35, 5.8, -24.0], ease: "glide" },
            { at: s01Cut, pos: [-0.55, 1.55, -35.0], target: [0.2, 6.6, -18.0], ease: "glide" },
          ],
        },
        {
          id: "S01b",
          start: sec(s01Cut),
          end: sec(sceneEnd(0)),
          drift: 2,
          focus: 36,
          dof: 0.14,
          keys: [
            { at: s01Cut, pos: [-24.0, 8.5, -46.0], target: [0.0, -4.5, -18.0], ease: "glide" },
            { at: sceneEnd(0), pos: [-20.5, 9.2, -40.0], target: [0.0, -2.5, -14.0], ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "cut",
        reason: "Potong langsung pada ketukan dari bentang jembatan ke meja peta gardu ujung selatan.",
      },
      lighting: {
        mood: [{ at: 0, mood: "day" }],
        lights: [
          { x: 540, y: 260, radius: 340, color: "#FFE2A8", kind: "glow", source: "sun through truss bays" },
        ],
        rays: [
          { x: 520, y: 220, angle: 106, length: 1360, spread: 26, count: 5, color: "#FFE2A8", intensity: 0.36, source: "truss deck sunbeams" },
        ],
        beats: [
          { at: Math.max(10, frame("S01_Hook_KolongRel", "jurang") - times[0].startFrame), kind: "sweep", color: "#FFE2A8", length: 16 },
        ],
      },
      drift: 2.5,
      impacts: [],
      ambient: ["clouds drift over Priangan valley", "sunbeam dust inside truss corridor", "Citanduy river shimmer"],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02LokasiSkala202m.tsx",
      beat: "Beat 2 — Peta Tasikmalaya-Ciamis, 1893 & Bentang 202 m",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:cirahong-bridge-valley-3d",
        "new:cirahong-props-3d",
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
          focus: 3.1,
          dof: 0.32,
          keys: [
            { at: times[1].startFrame, pos: [1.3, 2.05, -105.8], target: [3.2, 0.78, -103.5], ease: "glide" },
            { at: s02Cut, pos: [1.9, 1.8, -105.0], target: [3.2, 0.78, -103.5], ease: "settle" },
          ],
        },
        {
          id: "S02b",
          start: sec(s02Cut),
          end: sec(sceneEnd(1)),
          drift: 2,
          focus: 78,
          dof: 0.12,
          keys: [
            { at: s02Cut, pos: [-42.0, 14.0, -82.0], target: [0.0, -4.0, 8.0], ease: "glide" },
            { at: sceneEnd(1), pos: [-34.0, 16.5, -62.0], target: [0.0, -2.0, 14.0], ease: "glide" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Peralihan suasana dari perkenalan siang hangat ke uji ancaman jurang curam dan getaran di Beat 3.",
      },
      lighting: {
        mood: [{ at: 0, mood: "day" }],
        lights: [
          { x: 480, y: 320, radius: 300, color: "#FFF3C8", kind: "glow", source: "guardpost canopy daylight" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S02_Lokasi_Skala202m", "Tasikmalaya") - times[1].startFrame), kind: "pulse", color: "#F4B62F", length: 18 },
        ],
      },
      drift: 2,
      impacts: [],
      ambient: ["map pin pulse", "guardpost canopy fabric sway", "Citanduy river current"],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03AncamanJurangGetaran.tsx",
      beat: "Beat 3 — Ancaman Lembah Curam & Beban Getaran Kereta",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "new:cirahong-structure-cutaway-3d",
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
          focus: 65,
          dof: 0.15,
          keys: [
            { at: times[2].startFrame, pos: [22.0, 22.0, -64.0], target: [-2.0, -24.0, -12.0], roll: -3, ease: "glide" },
            { at: s03Cut, pos: [18.5, 19.5, -54.0], target: [-1.0, -18.0, -8.0], roll: 2, ease: "snap" },
          ],
        },
        {
          id: "S03b",
          start: sec(s03Cut),
          end: sec(sceneEnd(2)),
          drift: 5.5,
          focus: 20,
          dof: 0.22,
          keys: [
            { at: s03Cut, pos: [-11.5, 5.8, -14.0], target: [0.0, 4.2, 4.0], roll: -4, ease: "glide" },
            { at: sceneEnd(2), pos: [-9.2, 6.4, -8.5], target: [0.0, 3.8, 7.0], roll: 4, ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "iris",
        origin: [0.5, 0.46],
        durationInFrames: OVERLAP_IRIS,
        reason: "Bukaan iris dari pusat rangka baja untuk menyingkap mekanisme rangka segitiga di S04.",
      },
      lighting: {
        mood: [{ at: 0, mood: "tension" }],
        lights: [
          { x: 540, y: 260, radius: 320, color: "#93C5FD", kind: "glow", source: "overcast valley storm sky" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S03_Ancaman_JurangGetaran", "menekuk") - times[2].startFrame), kind: "flash", color: "#EF4444", length: 14 },
        ],
      },
      drift: 5.5,
      impacts: [Math.max(10, frame("S03_Ancaman_JurangGetaran", "menekuk") - times[2].startFrame)],
      ambient: ["valley mist drift", "steel truss vibration tremor", "locomotive headlamp haze"],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04RahasiaRangkaBusur.tsx",
      beat: "Beat 4 — Rangka Segitiga, 4 Pilar, Rak Bersilang, Dek Kayu & Busur 1954",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "new:cirahong-structure-cutaway-3d",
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
          focus: 34,
          dof: 0.16,
          keys: [
            { at: times[3].startFrame, pos: [-18.5, 2.5, -36.0], target: [0.0, 2.0, -8.0], ease: "glide" },
            { at: s04CutB, pos: [-22.0, -8.5, -18.0], target: [0.0, -16.0, 12.0], ease: "glide" },
          ],
        },
        {
          id: "S04b",
          start: sec(s04CutB),
          end: sec(s04CutC),
          drift: 1.5,
          focus: 3.4,
          dof: 0.3,
          keys: [
            { at: s04CutB, pos: [-14.2, 1.95, -20.6], target: [-12.0, 0.95, -18.0], ease: "glide" },
            { at: s04CutC, pos: [-13.4, 1.8, -19.8], target: [-12.0, 1.05, -18.0], ease: "settle" },
          ],
        },
        {
          id: "S04c",
          start: sec(s04CutC),
          end: sec(s04CutD),
          drift: 1.5,
          focus: 18,
          dof: 0.22,
          keys: [
            { at: s04CutC, pos: [0.95, 1.15, -16.0], target: [-0.2, 2.2, 4.0], ease: "glide" },
            { at: s04CutD, pos: [0.65, 1.45, -10.5], target: [0.0, 2.6, 8.0], ease: "glide" },
          ],
        },
        {
          id: "S04d",
          start: sec(s04CutD),
          end: sec(sceneEnd(3)),
          drift: 1.5,
          focus: 38,
          dof: 0.14,
          keys: [
            { at: s04CutD, pos: [-24.0, -12.5, -24.0], target: [0.0, 1.5, 4.0], ease: "glide" },
            { at: sceneEnd(3), pos: [-28.0, -9.5, -14.0], target: [0.0, 3.0, 10.0], ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "light-leak",
        reason: "Sapuan cahaya senja emas membawa penonton kembali ke Jembatan Cirahong masa kini di S05.",
      },
      lighting: {
        mood: [{ at: 0, mood: "aha" }],
        lights: [
          { x: 540, y: 240, radius: 340, color: "#38BDF8", kind: "glow", source: "analytical truss load glow" },
        ],
        rays: [
          { x: 540, y: 220, angle: 96, length: 1320, spread: 26, count: 4, color: "#BAE6FD", intensity: 0.3, source: "analytical engineering key" },
        ],
        beats: [
          { at: Math.max(10, frame("S04_Rahasia_RangkaBusur", "empat") - times[3].startFrame), kind: "pulse", color: "#38BDF8", length: 18 },
          { at: Math.max(10, frame("S04_Rahasia_RangkaBusur", "lengkung") - times[3].startFrame), kind: "sweep", color: "#FFD76A", length: 18 },
        ],
      },
      drift: 1.5,
      impacts: [],
      ambient: ["truss force pulse flow", "analytical dust motes", "Citanduy river current below"],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05WarisanAktif2021.tsx",
      beat: "Beat 5 — Warisan >130 Tahun, Aturan 2021 & Payoff Senja",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:cirahong-bridge-valley-3d",
        "new:cirahong-props-3d",
        "kit:Person(modern-rider-pedestrian)",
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
          focus: 11,
          dof: 0.22,
          keys: [
            { at: times[4].startFrame, pos: [-2.4, 2.1, -106.5], target: [0.6, 2.0, -96.0], ease: "glide" },
            { at: s05Cut, pos: [-1.8, 2.25, -104.0], target: [0.4, 2.4, -93.0], ease: "settle" },
          ],
        },
        {
          id: "S05b",
          start: sec(s05Cut),
          end: sec(sceneEnd(4)),
          drift: 1.5,
          focus: 68,
          dof: 0.12,
          keys: [
            { at: s05Cut, pos: [24.0, 9.5, -72.0], target: [0.0, -1.5, -10.0], ease: "glide" },
            { at: sceneEnd(4) - 24, pos: [32.0, 13.5, -84.0], target: [0.0, -0.5, -6.0], ease: "settle" },
            { at: sceneEnd(4), pos: [32.5, 13.7, -84.6], target: [0.0, -0.4, -5.8], ease: "glide" },
          ],
        },
      ],
      focusPulls: [],
      transition: null,
      lighting: {
        mood: [{ at: 0, mood: "gold" }],
        lights: [
          { x: 540, y: 240, radius: 360, color: "#FFDD8A", kind: "glow", source: "golden sunset over Priangan valley" },
        ],
        rays: [
          { x: 520, y: 210, angle: 112, length: 1420, spread: 32, count: 5, color: "#FFDD8A", intensity: 0.42, source: "golden truss dusk rays" },
        ],
        beats: [
          { at: Math.max(10, frame("S05_Warisan_Aktif2021", "Berani") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 24 },
        ],
      },
      drift: 1.5,
      impacts: [],
      ambient: ["golden dust motes at bridge mouth", "sunset clouds over valley", "distant birds over Citanduy"],
    },
  ],
  sfx: cues,
};

writeJson(path.join(PROJECT, ".motion/production-spec.json"), productionSpec);
writeJson(path.join(PROJECT, "src/sfx-durations.json"), sfxLengths);
console.log(`Built production-spec.json: ${totalFrames} frames (${(totalFrames / FPS).toFixed(2)}s), ${cues.length} SFX cues.`);
