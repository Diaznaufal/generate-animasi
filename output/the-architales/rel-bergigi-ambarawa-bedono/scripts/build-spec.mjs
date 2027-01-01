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
    { id: "S01_Hook_LokomotifMendaki", words: 17, first: "Lokomotif" },
    { id: "S02_Lokasi_AmbarawaBedono1905", words: 29, first: "Inilah" },
    { id: "S03_Ancaman_RodaSelipLereng", words: 21, first: "Kereta" },
    { id: "S04_Rahasia_RelTanggaRiggenbach", words: 33, first: "Rahasianya" },
    { id: "S05_Warisan_KeretaWisataAmbarawa", words: 24, first: "Lebih" },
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
const s01Cut = frame("S01_Hook_LokomotifMendaki", "lewat") - 4;
const s02Cut = frame("S02_Lokasi_AmbarawaBedono1905", "relnya") - 4;
const s03Cut = frame("S03_Ancaman_RodaSelipLereng", "Di") - 4;
const s04CutB = frame("S04_Rahasia_RelTanggaRiggenbach", "Di") - 4;
const s04CutC = frame("S04_Rahasia_RelTanggaRiggenbach", "Dua") - 4;
const s04CutD = frame("S04_Rahasia_RelTanggaRiggenbach", "dan") - 4;
const s05Cut = frame("S05_Warisan_KeretaWisataAmbarawa", "Berani") - 4;

const cues = soundCues([
  // S01 (4 cues)
  ["steam-chug-loop", 0, 0.06],
  ["steam-hiss-climb", frame("S01_Hook_LokomotifMendaki", "mendaki") - 4, 0.17],
  ["whoosh", s01Cut, 0.16],
  ["sparkle", frame("S01_Hook_LokomotifMendaki", "bergigi"), 0.3],
  // S02 (6 cues)
  ["whoosh", times[1].startFrame + 2, 0.16],
  ["ping", frame("S02_Lokasi_AmbarawaBedono1905", "Ambarawa"), 0.3],
  ["tap", frame("S02_Lokasi_AmbarawaBedono1905", "tahun"), 0.26],
  ["whoosh", s02Cut, 0.17],
  ["slope-wind-rise", s02Cut + 6, 0.15],
  ["tick", frame("S02_Lokasi_AmbarawaBedono1905", "enam"), 0.28],
  // S03 (5 cues)
  ["mountain-fog-wind-loop", times[2].startFrame + 2, 0.07],
  ["wheel-spin-screech", frame("S03_Ancaman_RodaSelipLereng", "gesekan") - 4, 0.18],
  ["whoosh", s03Cut, 0.16],
  ["pulse", frame("S03_Ancaman_RodaSelipLereng", "selip") - 2, 0.31],
  ["slide", frame("S03_Ancaman_RodaSelipLereng", "merosot") - 4, 0.28],
  // S04 (8 cues)
  ["whoosh", times[3].startFrame + 4, 0.16],
  ["rattle", frame("S04_Rahasia_RelTanggaRiggenbach", "rantai"), 0.27],
  ["whoosh", s04CutB, 0.16],
  ["tap", frame("S04_Rahasia_RelTanggaRiggenbach", "tangga"), 0.27],
  ["whoosh", s04CutC, 0.17],
  ["piston-steam-drive", s04CutC + 4, 0.18],
  ["clunk", frame("S04_Rahasia_RelTanggaRiggenbach", "mengait"), 0.34],
  ["mech-brake-hold", frame("S04_Rahasia_RelTanggaRiggenbach", "menahan"), 0.3],
  // S05 (5 cues)
  ["warm-swell", times[4].startFrame + 3, 0.17],
  ["heritage-train-loop", times[4].startFrame + 28, 0.05],
  ["whistle-warm-chime", frame("S05_Warisan_KeretaWisataAmbarawa", "Ambarawa"), 0.3],
  ["whoosh", s05Cut, 0.15],
  ["warm-swell", frame("S05_Warisan_KeretaWisataAmbarawa", "gunung"), 0.17],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Rel Kereta Bergigi Ambarawa–Bedono — Kereta Uap Pendaki Tanjakan Curam Lewat Rel Ketiga",
  version: "1.0.0",
  channel: "the-architales",
  format: "kisah-sejarah",
  staging: "pov-3d",
  fps: FPS,
  composition: {
    id: "RelBergigiAmbarawaBedono",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "THE ARCHITALES",
    title: "Rel Bergigi Ambarawa",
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
      { words: ["tiga", "puluh", "satu", "ton"], text: "31 ton" },
      { words: ["sembilan", "belas", "nol", "lima"], text: "1905" },
      { words: ["dua", "ratus", "meter"], text: "200 meter" },
      { words: ["enam", "koma", "lima", "persen"], text: "6,5%" },
      { words: ["Dua", "silinder"], text: "2 silinder" },
      { words: ["seratus", "dua", "puluh", "tahun"], text: "120 tahun" },
      { words: ["dua", "lokomotif"], text: "2 lokomotif" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "station-walls-and-mountain-cliff", layers: ["plaster", "stone"] },
      { target: "rail-ballast-and-station-platform", layers: ["patches", "sand"] },
      { target: "rail-sleepers-map-desk-and-coach-wood", layers: ["wood", "woodV"] },
      { target: "station-desk-cloth-and-signal-flag", layers: ["fabric"] },
      { target: "mountain-slope-grass-and-foliage", layers: ["grass", "leaf"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookLokomotifMendaki.tsx",
      beat: "Beat 1 — Inversion Hook",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:b25-steam-loco-climbing-slope-3d",
        "new:riggenbach-center-rack-detail-3d",
        "kit:Person(modern-rail-inspector)",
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
          dof: 0.16,
          keys: [
            { at: times[0].startFrame, pos: [-4.6, 1.9, -15.5], target: [0.8, 3.8, 9.0], ease: "glide" },
            { at: s01Cut, pos: [-3.4, 2.3, -12.0], target: [0.8, 4.4, 11.0], ease: "settle" },
          ],
        },
        {
          id: "S01b",
          start: sec(s01Cut),
          end: sec(sceneEnd(0)),
          drift: 1.8,
          focus: 5.2,
          dof: 0.24,
          keys: [
            { at: s01Cut, pos: [2.8, 1.15, -3.2], target: [0.0, 0.35, 1.8], ease: "glide" },
            { at: sceneEnd(0), pos: [2.1, 1.05, -2.2], target: [0.0, 0.35, 2.4], ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "cut",
        reason: "Potong langsung pada ketukan dari detail rel ketiga bergigi ke meja peta Jawa Tengah di ruang stasiun S02.",
      },
      lighting: {
        mood: [{ at: 0, mood: "day" }],
        lights: [
          { x: 540, y: 240, radius: 340, color: "#FFE2A8", kind: "glow", source: "sunlight over Ambarawa-Bedono mountain slope" },
          { x: 560, y: 260, radius: 280, color: "#FFD166", kind: "glow", source: "glint along central Riggenbach steel rack" },
        ],
        rays: [
          { x: 540, y: 210, angle: 102, length: 1360, spread: 28, count: 5, color: "#FFE2A8", intensity: 0.32, source: "mountain morning sun rays" },
        ],
        beats: [
          { at: Math.max(10, s01Cut - times[0].startFrame + 4), kind: "sweep", color: "#FFD166", length: 16 },
        ],
      },
      drift: 2.2,
      impacts: [],
      ambient: ["clouds drift over Central Java mountain ridge", "B25 chimney steam puffs", "signal flag gentle sway"],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02LokasiAmbarawaBedono1905.tsx",
      beat: "Beat 2 — Peta Jawa Tengah & Profil Tanjakan 6,5%",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:central-java-rail-map-table-3d",
        "new:ambarawa-bedono-elevation-slope-3d",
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
            { at: times[1].startFrame, pos: [1.1, 2.15, -2.6], target: [3.0, 0.78, -0.4], ease: "glide" },
            { at: s02Cut, pos: [1.55, 1.9, -2.05], target: [3.0, 0.78, -0.4], ease: "settle" },
          ],
        },
        {
          id: "S02b",
          start: sec(s02Cut),
          end: sec(sceneEnd(1)),
          drift: 2.0,
          focus: 42,
          dof: 0.14,
          keys: [
            { at: s02Cut, pos: [16.5, 8.6, -28.0], target: [-1.5, 5.2, 12.0], ease: "glide" },
            { at: sceneEnd(1), pos: [11.5, 9.4, -20.5], target: [-1.0, 6.2, 15.0], ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Peralihan suasana dari profil tanjakan 6,5% ke ancaman roda besi selip di lereng berkabut Beat 3.",
      },
      lighting: {
        mood: [{ at: 0, mood: "day" }],
        lights: [
          { x: 480, y: 310, radius: 300, color: "#FFF3C8", kind: "glow", source: "colonial station map desk lamp" },
          { x: 540, y: 230, radius: 340, color: "#FFE2A8", kind: "glow", source: "daylight sun over Jambu-Bedono ridge" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S02_Lokasi_AmbarawaBedono1905", "Ambarawa") - times[1].startFrame), kind: "pulse", color: "#F4B62F", length: 18 },
        ],
      },
      drift: 2.0,
      impacts: [],
      ambient: ["map route pulse between Ambarawa and Bedono", "station window dust motes", "valley mist drift across +711 mdpl ridge"],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03AncamanRodaSelipLereng.tsx",
      beat: "Beat 3 — Gesekan Rel Licin, Roda Selip & Ancaman Merosot",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "new:adhesion-wheel-slip-sparks-3d",
        "new:gravity-slide-back-slope-3d",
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
          focus: 11.5,
          dof: 0.2,
          keys: [
            { at: times[2].startFrame, pos: [-5.8, 1.6, -8.5], target: [0.2, 1.4, 2.5], roll: -2.5, ease: "glide" },
            { at: s03Cut, pos: [-4.2, 1.5, -6.2], target: [0.2, 1.5, 3.0], roll: 2.0, ease: "snap" },
          ],
        },
        {
          id: "S03b",
          start: sec(s03Cut),
          end: sec(sceneEnd(2)),
          drift: 4.0,
          focus: 18,
          dof: 0.18,
          keys: [
            { at: s03Cut, pos: [8.8, 4.4, -14.0], target: [-0.8, 2.4, 4.5], roll: -3.5, ease: "glide" },
            { at: sceneEnd(2), pos: [6.6, 3.6, -10.5], target: [-0.8, 2.1, 3.0], roll: 3.0, ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "iris",
        origin: [0.5, 0.5],
        durationInFrames: OVERLAP_IRIS,
        reason: "Bukaan iris dari pusat roda selip menuju peraga gir dan rantai sepeda di S04.",
      },
      lighting: {
        mood: [{ at: 0, mood: "tension" }],
        lights: [
          { x: 540, y: 250, radius: 320, color: "#93C5FD", kind: "glow", source: "overcast mountain fog sky glow" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S03_Ancaman_RodaSelipLereng", "selip") - times[2].startFrame), kind: "flash", color: "#EF4444", length: 14 },
        ],
      },
      drift: 4.0,
      impacts: [Math.max(10, frame("S03_Ancaman_RodaSelipLereng", "selip") - times[2].startFrame)],
      ambient: ["metallic sparks erupting from slipping iron wheel", "drifting mountain fog", "red gravity arrow pulse"],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04RahasiaRelTanggaRiggenbach.tsx",
      beat: "Beat 4 — Analogi Gir Sepeda, Rel Tangga Riggenbach & Roda Gigi Kolong B25",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "product-ui-panel",
        "new:bicycle-chain-gear-analogy-3d",
        "new:riggenbach-ladder-track-3d",
        "new:b25-underbody-pinion-cutaway-3d",
        "new:rack-braking-descent-3d",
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
            { at: times[3].startFrame, pos: [1.2, 1.95, -2.5], target: [3.0, 0.9, -0.4], ease: "glide" },
            { at: s04CutB, pos: [1.55, 1.8, -2.0], target: [3.0, 0.9, -0.4], ease: "settle" },
          ],
        },
        {
          id: "S04b",
          start: sec(s04CutB),
          end: sec(s04CutC),
          drift: 1.8,
          focus: 13,
          dof: 0.18,
          keys: [
            { at: s04CutB, pos: [-4.6, 3.1, -9.8], target: [0.2, 0.7, 3.5], ease: "glide" },
            { at: s04CutC, pos: [-3.4, 2.7, -7.2], target: [0.2, 0.7, 4.5], ease: "settle" },
          ],
        },
        {
          id: "S04c",
          start: sec(s04CutC),
          end: sec(s04CutD),
          drift: 1.8,
          focus: 5.5,
          dof: 0.24,
          keys: [
            { at: s04CutC, pos: [4.2, 1.75, -4.6], target: [0.0, 1.05, 0.0], ease: "glide" },
            { at: s04CutD, pos: [3.1, 1.65, -3.5], target: [0.0, 1.05, 0.0], ease: "snap" },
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
            { at: s04CutD, pos: [-9.8, 5.4, -15.5], target: [0.6, 2.2, 4.5], ease: "glide" },
            { at: sceneEnd(3), pos: [-7.6, 4.8, -12.0], target: [0.6, 2.4, 5.5], ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "light-leak",
        reason: "Sapuan cahaya sore keemasan membawa penonton menuju warisan kereta wisata Ambarawa di S05.",
      },
      lighting: {
        mood: [{ at: 0, mood: "aha" }],
        lights: [
          { x: 540, y: 240, radius: 340, color: "#38BDF8", kind: "glow", source: "analytical B25 pinion cutaway key light" },
        ],
        rays: [
          { x: 540, y: 220, angle: 96, length: 1320, spread: 26, count: 4, color: "#BAE6FD", intensity: 0.3, source: "underbody cutaway inspection rays" },
        ],
        beats: [
          { at: Math.max(10, frame("S04_Rahasia_RelTanggaRiggenbach", "mengait") - times[3].startFrame), kind: "pulse", color: "#FFD166", length: 18 },
          { at: Math.max(10, frame("S04_Rahasia_RelTanggaRiggenbach", "menahan") - times[3].startFrame), kind: "sweep", color: "#38BDF8", length: 18 },
        ],
      },
      drift: 1.8,
      impacts: [],
      ambient: ["bicycle chain links engaging sprocket teeth", "B25 twin steam cylinder rod motion", "golden tooth-lock highlight along Riggenbach rack", "steady 10 km/h braking steam vent"],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05WarisanKeretaWisataAmbarawa.tsx",
      beat: "Beat 5 — Warisan >120 Tahun, B25 02 & B25 03 & Payoff",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:ambarawa-heritage-station-platform-3d",
        "new:b25-tourist-train-golden-climb-3d",
        "kit:Person(modern-tourist)",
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
          focus: 15.5,
          dof: 0.22,
          keys: [
            { at: times[4].startFrame, pos: [5.2, 2.1, -11.2], target: [-1.2, 2.5, 2.2], ease: "glide" },
            { at: s05Cut, pos: [4.2, 2.25, -10.5], target: [-1.0, 2.6, 4.0], ease: "settle" },
          ],
        },
        {
          id: "S05b",
          start: sec(s05Cut),
          end: sec(sceneEnd(4)),
          drift: 1.5,
          focus: 45,
          dof: 0.14,
          keys: [
            { at: s05Cut, pos: [-13.5, 7.6, -24.0], target: [1.5, 4.2, 12.0], ease: "glide" },
            { at: sceneEnd(4) - 24, pos: [-19.5, 9.8, -33.5], target: [1.5, 4.6, 15.0], ease: "settle" },
            { at: sceneEnd(4), pos: [-20.1, 10.0, -34.4], target: [1.5, 4.6, 15.3], ease: "glide" },
          ],
        },
      ],
      focusPulls: [],
      transition: null,
      lighting: {
        mood: [{ at: 0, mood: "gold" }],
        lights: [
          { x: 540, y: 230, radius: 360, color: "#FFDD8A", kind: "glow", source: "warm golden afternoon sun over Ambarawa hills" },
        ],
        rays: [
          { x: 520, y: 205, angle: 112, length: 1420, spread: 32, count: 5, color: "#FFDD8A", intensity: 0.42, source: "golden twilight mountain rays" },
        ],
        beats: [
          { at: Math.max(10, frame("S05_Warisan_KeretaWisataAmbarawa", "gunung") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 24 },
        ],
      },
      drift: 1.5,
      impacts: [],
      ambient: ["warm golden steam clouds rising from B25", "station pennant gentle sway", "golden twilight dust over mountain track"],
    },
  ],
  sfx: cues,
};

writeJson(path.join(PROJECT, ".motion/production-spec.json"), productionSpec);
writeJson(path.join(PROJECT, "src/sfx-durations.json"), sfxLengths);
console.log(`Built production-spec.json: ${totalFrames} frames (${(totalFrames / FPS).toFixed(2)}s), ${cues.length} SFX cues.`);
