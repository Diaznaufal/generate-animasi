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
    { id: "S01_Hook_KapalDiAtasSungai", words: 17, first: "Di" },
    { id: "S02_Skala_Magdeburg2003", words: 22, first: "Inilah" },
    { id: "S03_Ancaman_ElbeSurutBeban", words: 24, first: "Sebelumnya" },
    { id: "S04_Rahasia_BaskomDanArchimedes", words: 34, first: "Rahasianya" },
    { id: "S05_Warisan_DuaKanalJerman", words: 25, first: "Dibangun" },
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
const s01Cut = frame("S01_Hook_KapalDiAtasSungai", "tanpa") - 4;
const s02Cut = frame("S02_Skala_Magdeburg2003", "Panjangnya") - 4;
const s03Cut = frame("S03_Ancaman_ElbeSurutBeban", "Namun") - 4;
const s04CutB = frame("S04_Rahasia_BaskomDanArchimedes", "Saat") - 4;
const s04CutC = frame("S04_Rahasia_BaskomDanArchimedes", "palung") - 6;
const s04CutD = frame("S04_Rahasia_BaskomDanArchimedes", "sehingga") - 4;
const s05Cut = frame("S05_Warisan_DuaKanalJerman", "Sungai") - 4;

const cues = soundCues([
  // S01 (4 cues)
  ["river-ambience-loop", 0, 0.05],
  ["ship-horn-soft", frame("S01_Hook_KapalDiAtasSungai", "kapal") - 4, 0.17],
  ["whoosh", s01Cut, 0.16],
  ["sparkle", frame("S01_Hook_KapalDiAtasSungai", "beban"), 0.3],
  // S02 (5 cues)
  ["whoosh", times[1].startFrame + 2, 0.16],
  ["ping", frame("S02_Skala_Magdeburg2003", "Magdeburg"), 0.3],
  ["whoosh", s02Cut, 0.17],
  ["slide", frame("S02_Skala_Magdeburg2003", "sembilan") - 2, 0.15],
  ["tick", frame("S02_Skala_Magdeburg2003", "dalamnya") + 4, 0.29],
  // S03 (5 cues)
  ["shallow-river-loop", times[2].startFrame + 2, 0.07],
  ["tap", frame("S03_Ancaman_ElbeSurutBeban", "memutar"), 0.27],
  ["hull-scrape-low", frame("S03_Ancaman_ElbeSurutBeban", "surut") - 6, 0.16],
  ["whoosh", s03Cut, 0.17],
  ["load-tension-thud", frame("S03_Ancaman_ElbeSurutBeban", "membebani") - 4, 0.33],
  // S04 (8 cues)
  ["whoosh", times[3].startFrame + 4, 0.16],
  ["pop", frame("S04_Rahasia_BaskomDanArchimedes", "baskom") + 2, 0.28],
  ["whoosh", s04CutB, 0.15],
  ["splash", frame("S04_Rahasia_BaskomDanArchimedes", "tumpah") - 2, 0.18],
  ["ping", frame("S04_Rahasia_BaskomDanArchimedes", "jarum") + 2, 0.32],
  ["whoosh", s04CutC, 0.17],
  ["water-displace-flow", frame("S04_Rahasia_BaskomDanArchimedes", "menggeser") - 2, 0.17],
  ["ding", frame("S04_Rahasia_BaskomDanArchimedes", "sama") - 4, 0.34],
  // S05 (5 cues)
  ["warm-swell", times[4].startFrame + 3, 0.17],
  ["canal-calm-loop", times[4].startFrame + 28, 0.04],
  ["ding", frame("S05_Warisan_DuaKanalJerman", "baja"), 0.3],
  ["whoosh", s05Cut, 0.15],
  ["warm-swell", frame("S05_Warisan_DuaKanalJerman", "butuh"), 0.17],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Jembatan Air Magdeburg — Kapal Kargo Berlayar di Atas Sungai Tanpa Menambah Beban Jembatan",
  version: "1.0.0",
  channel: "the-architales",
  format: "kisah-sejarah",
  staging: "pov-3d",
  fps: FPS,
  composition: {
    id: "JembatanAirMagdeburg",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "THE ARCHITALES",
    title: "Jembatan Air Magdeburg",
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
      { words: ["dua", "ribu", "tiga"], text: "2003" },
      { words: ["sembilan", "ratus", "delapan", "belas", "meter"], text: "918 meter" },
      { words: ["empat", "koma", "dua", "lima", "meter"], text: "4,25 meter" },
      { words: ["dua", "belas", "kilometer"], text: "12 km" },
      { words: ["dua", "puluh", "empat", "ribu", "ton"], text: "24.000 ton" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "room-walls-piers-and-steel-trough", layers: ["plaster", "stone"] },
      { target: "bridge-walkway-riverbank-and-sandbar", layers: ["patches", "sand"] },
      { target: "map-desk-scale-table-and-benches", layers: ["wood", "woodV"] },
      { target: "desk-cloth-and-harbor-pennant", layers: ["fabric"] },
      { target: "elbe-riverbank-grass", layers: ["grass"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookKapalDiAtasSungai.tsx",
      beat: "Beat 1 — Inversion Hook",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:magdeburg-elbe-bridge-3d",
        "new:pillar-constant-load-indicator-3d",
        "kit:Person(modern-pedestrian)",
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
          focus: 35,
          dof: 0.16,
          keys: [
            { at: times[0].startFrame, pos: [-6.5, 2.0, -24.0], target: [2.0, 8.0, 12.0], ease: "glide" },
            { at: s01Cut, pos: [-4.8, 2.2, -19.0], target: [2.0, 8.4, 14.0], ease: "settle" },
          ],
        },
        {
          id: "S01b",
          start: sec(s01Cut),
          end: sec(sceneEnd(0)),
          drift: 1.6,
          focus: 6.2,
          dof: 0.24,
          keys: [
            { at: s01Cut, pos: [5.5, 7.2, -5.0], target: [0.0, 6.4, 0.5], ease: "glide" },
            { at: sceneEnd(0), pos: [4.2, 6.8, -3.8], target: [0.0, 6.4, 0.5], ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "cut",
        reason: "Potong langsung pada ketukan dari indikator beban tetap ke meja peta Jerman di S02.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "day" },
          { at: Math.max(10, s01Cut - times[0].startFrame), mood: "aha" },
        ],
        lights: [
          { x: 540, y: 230, radius: 340, color: "#FFE2A8", kind: "glow", source: "sunlight over River Elbe valley" },
          { x: 550, y: 270, radius: 280, color: "#22C55E", kind: "glow", source: "constant pier load indicator glow" },
        ],
        rays: [
          { x: 540, y: 210, angle: 102, length: 1360, spread: 28, count: 5, color: "#FFE2A8", intensity: 0.32, source: "daylight Elbe valley rays" },
        ],
        beats: [
          { at: Math.max(10, s01Cut - times[0].startFrame + 4), kind: "sweep", color: "#B7E7F5", length: 16 },
        ],
      },
      drift: 2.0,
      impacts: [],
      ambient: ["clouds drift over Elbe valley", "two ships pass at two elevations", "harbor pennant sway"],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02SkalaMagdeburg2003.tsx",
      beat: "Beat 2 — Peta Magdeburg & Skala 918 m × 4,25 m",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:germany-canal-map-table-3d",
        "new:bridge-walkway-scale-918m-3d",
        "kit:Person(modern-pedestrian)",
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
            { at: times[1].startFrame, pos: [1.1, 2.1, -2.5], target: [3.0, 0.78, -0.4], ease: "glide" },
            { at: s02Cut, pos: [1.55, 1.85, -2.0], target: [3.0, 0.78, -0.4], ease: "settle" },
          ],
        },
        {
          id: "S02b",
          start: sec(s02Cut),
          end: sec(sceneEnd(1)),
          drift: 2.0,
          focus: 45,
          dof: 0.14,
          keys: [
            { at: s02Cut, pos: [18.5, 9.6, -32.0], target: [-1.0, 8.0, 14.0], ease: "glide" },
            { at: sceneEnd(1), pos: [14.0, 10.2, -24.5], target: [-1.0, 8.2, 16.0], ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Peralihan suasana dari skala jembatan modern ke kilas balik kendala rute memutar 12 km dan beban pilar di Beat 3.",
      },
      lighting: {
        mood: [{ at: 0, mood: "day" }],
        lights: [
          { x: 480, y: 310, radius: 300, color: "#FFF3C8", kind: "glow", source: "engineering office map desk window light" },
          { x: 540, y: 230, radius: 340, color: "#FFE2A8", kind: "glow", source: "sunlight shimmer across 918m water trough" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S02_Skala_Magdeburg2003", "Magdeburg") - times[1].startFrame), kind: "pulse", color: "#F4B62F", length: 18 },
        ],
      },
      drift: 2.0,
      impacts: [],
      ambient: ["map pin pulse on Magdeburg", "window dust in map room", "water ripple along 918m canal trough"],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03AncamanElbeSurutBeban.tsx",
      beat: "Beat 3 — Rute Memutar 12 km & Pertanyaan Beban Pilar",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "new:shallow-elbe-detour-12km-3d",
        "new:pillar-heavy-load-question-3d",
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
          focus: 31,
          dof: 0.16,
          keys: [
            { at: times[2].startFrame, pos: [-13.0, 4.4, -22.0], target: [2.0, 1.8, 8.0], roll: -2.2, ease: "glide" },
            { at: s03Cut, pos: [-9.8, 3.9, -17.0], target: [2.0, 1.9, 9.5], roll: 1.8, ease: "snap" },
          ],
        },
        {
          id: "S03b",
          start: sec(s03Cut),
          end: sec(sceneEnd(2)),
          drift: 4.0,
          focus: 21,
          dof: 0.18,
          keys: [
            { at: s03Cut, pos: [10.5, 2.0, -14.5], target: [-1.2, 5.4, 4.0], roll: -3.2, ease: "glide" },
            { at: sceneEnd(2), pos: [8.2, 2.3, -11.2], target: [-1.2, 5.6, 5.0], roll: 2.8, ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "iris",
        origin: [0.5, 0.46],
        durationInFrames: OVERLAP_IRIS,
        reason: "Bukaan iris dari pusat panah beban pilar menuju analogi baskom timbangan dan prinsip Archimedes di S04.",
      },
      lighting: {
        mood: [{ at: 0, mood: "tension" }],
        lights: [
          { x: 540, y: 250, radius: 320, color: "#93C5FD", kind: "glow", source: "overcast Elbe valley tension sky" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S03_Ancaman_ElbeSurutBeban", "membebani") - times[2].startFrame), kind: "flash", color: "#EF4444", length: 14 },
        ],
      },
      drift: 4.0,
      impacts: [Math.max(10, frame("S03_Ancaman_ElbeSurutBeban", "membebani") - times[2].startFrame)],
      ambient: ["shallow river ripples around sandbar", "red warning beacon pulse", "pulsing downward load arrows on pier"],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04RahasiaBaskomDanArchimedes.tsx",
      beat: "Beat 4 — Baskom Timbangan, Penampang Palung 4,25 m & Beban Konstan",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "product-ui-panel",
        "new:basin-scale-archimedes-table-3d",
        "new:scale-needle-steady-detail-3d",
        "new:trough-425m-displacement-cutaway-3d",
        "new:pillar-constant-meter-3d",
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
          drift: 1.4,
          focus: 2.0,
          dof: 0.3,
          keys: [
            { at: s04CutB, pos: [4.65, 1.34, -1.75], target: [3.0, 0.88, -0.4], ease: "glide" },
            { at: s04CutC, pos: [4.25, 1.3, -1.4], target: [3.0, 0.88, -0.4], ease: "snap" },
          ],
        },
        {
          id: "S04c",
          start: sec(s04CutC),
          end: sec(s04CutD),
          drift: 1.8,
          focus: 6.5,
          dof: 0.24,
          keys: [
            { at: s04CutC, pos: [-5.2, 7.6, -5.8], target: [0.0, 6.8, 0.0], ease: "glide" },
            { at: s04CutD, pos: [-3.8, 7.3, -4.4], target: [0.0, 6.8, 0.0], ease: "settle" },
          ],
        },
        {
          id: "S04d",
          start: sec(s04CutD),
          end: sec(sceneEnd(3)),
          drift: 1.6,
          focus: 28,
          dof: 0.18,
          keys: [
            { at: s04CutD, pos: [13.5, 10.8, -21.0], target: [-1.0, 6.8, 6.0], ease: "glide" },
            { at: sceneEnd(3), pos: [10.4, 10.2, -16.5], target: [-1.0, 7.0, 7.0], ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "light-leak",
        reason: "Sapuan cahaya senja emas membawa penonton menuju warisan dua kanal utama Jerman di S05.",
      },
      lighting: {
        mood: [{ at: 0, mood: "aha" }],
        lights: [
          { x: 540, y: 240, radius: 340, color: "#38BDF8", kind: "glow", source: "analytical Archimedes water cutaway glow" },
        ],
        rays: [
          { x: 540, y: 220, angle: 96, length: 1320, spread: 26, count: 4, color: "#BAE6FD", intensity: 0.3, source: "cutaway lab key rays" },
        ],
        beats: [
          { at: Math.max(10, frame("S04_Rahasia_BaskomDanArchimedes", "jarum") - times[3].startFrame), kind: "pulse", color: "#FFD166", length: 18 },
          { at: Math.max(10, frame("S04_Rahasia_BaskomDanArchimedes", "sama") - times[3].startFrame), kind: "sweep", color: "#22C55E", length: 18 },
        ],
      },
      drift: 1.8,
      impacts: [],
      ambient: ["basin overflow droplets into side tray", "steady scale needle hold", "displaced water flow arrows out of 4.25m trough", "constant green load meter pulse"],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05WarisanDuaKanalJerman.tsx",
      beat: "Beat 5 — 24.000 Ton Baja, Dua Kanal Utama & Payoff",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:golden-hour-water-bridge-panorama-3d",
        "new:material-and-canals-badges-3d",
        "kit:Person(modern-pedestrian)",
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
          dof: 0.22,
          keys: [
            { at: times[4].startFrame, pos: [-5.2, 8.6, -14.5], target: [1.2, 9.4, 2.5], ease: "glide" },
            { at: s05Cut, pos: [-3.9, 8.8, -11.5], target: [1.0, 9.5, 3.8], ease: "settle" },
          ],
        },
        {
          id: "S05b",
          start: sec(s05Cut),
          end: sec(sceneEnd(4)),
          drift: 1.5,
          focus: 54,
          dof: 0.14,
          keys: [
            { at: s05Cut, pos: [17.0, 11.4, -35.0], target: [-1.5, 6.2, 14.0], ease: "glide" },
            { at: sceneEnd(4) - 24, pos: [24.0, 13.8, -47.0], target: [-1.5, 6.6, 18.0], ease: "settle" },
            { at: sceneEnd(4), pos: [24.8, 14.1, -48.2], target: [-1.5, 6.6, 18.4], ease: "glide" },
          ],
        },
      ],
      focusPulls: [],
      transition: null,
      lighting: {
        mood: [{ at: 0, mood: "gold" }],
        lights: [
          { x: 540, y: 230, radius: 360, color: "#FFDD8A", kind: "glow", source: "warm golden twilight sun over Magdeburg water bridge" },
        ],
        rays: [
          { x: 520, y: 205, angle: 112, length: 1420, spread: 32, count: 5, color: "#FFDD8A", intensity: 0.42, source: "golden twilight Elbe crossing rays" },
        ],
        beats: [
          { at: Math.max(10, frame("S05_Warisan_DuaKanalJerman", "butuh") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 24 },
        ],
      },
      drift: 1.5,
      impacts: [],
      ambient: ["golden twilight dust over water bridge", "gentle golden ripples on canal and river", "smooth vessel passage on both levels"],
    },
  ],
  sfx: cues,
};

writeJson(path.join(PROJECT, ".motion/production-spec.json"), productionSpec);
writeJson(path.join(PROJECT, "src/sfx-durations.json"), sfxLengths);
console.log(`Built production-spec.json: ${totalFrames} frames (${(totalFrames / FPS).toFixed(2)}s), ${cues.length} SFX cues.`);
