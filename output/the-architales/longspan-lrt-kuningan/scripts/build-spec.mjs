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
    { id: "S01_Hook_JembatanLengkungTol", words: 18, first: "Jembatan" },
    { id: "S02_Lokasi_SimpangKuningan2019", words: 30, first: "Inilah" },
    { id: "S03_Ancaman_EmpatLapisTorsi", words: 19, first: "Persimpangan" },
    { id: "S04_Rahasia_BalancedCantileverPrategang", words: 33, first: "Rahasianya" },
    { id: "S05_Warisan_RekorMuriLrtKuningan", words: 24, first: "Jembatan" },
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
const s01Cut = frame("S01_Hook_JembatanLengkungTol", "di") - 4;
const s02Cut = frame("S02_Lokasi_SimpangKuningan2019", "bobotnya") - 4;
const s03Cut = frame("S03_Ancaman_EmpatLapisTorsi", "Tikungan") - 4;
const s04CutB = frame("S04_Rahasia_BalancedCantileverPrategang", "Segmen") - 4;
const s04CutC = frame("S04_Rahasia_BalancedCantileverPrategang", "Kabel") - 4;
const s04CutD = frame("S04_Rahasia_BalancedCantileverPrategang", "dan") - 4;
const s05Cut = frame("S05_Warisan_RekorMuriLrtKuningan", "dan") - 4;

const cues = soundCues([
  // S01 (4 cues)
  ["city-toll-traffic-loop", 0, 0.06],
  ["lrt-glide-whoosh", frame("S01_Hook_JembatanLengkungTol", "menikung") - 4, 0.17],
  ["whoosh", s01Cut, 0.16],
  ["sparkle", frame("S01_Hook_JembatanLengkungTol", "tanpa"), 0.3],
  // S02 (6 cues)
  ["whoosh", times[1].startFrame + 2, 0.16],
  ["ping", frame("S02_Lokasi_SimpangKuningan2019", "Simpang"), 0.3],
  ["tap", frame("S02_Lokasi_SimpangKuningan2019", "tahun"), 0.26],
  ["whoosh", s02Cut, 0.17],
  ["concrete-weight-swell", s02Cut + 6, 0.16],
  ["tick", frame("S02_Lokasi_SimpangKuningan2019", "radius"), 0.28],
  // S03 (5 cues)
  ["heavy-traffic-hum-loop", times[2].startFrame + 2, 0.07],
  ["whoosh", times[2].startFrame + 16, 0.16],
  ["pulse", frame("S03_Ancaman_EmpatLapisTorsi", "tiang") - 2, 0.31],
  ["whoosh", s03Cut, 0.16],
  ["torsion-creak-snap", frame("S03_Ancaman_EmpatLapisTorsi", "puntir") - 4, 0.32],
  // S04 (8 cues)
  ["whoosh", times[3].startFrame + 4, 0.16],
  ["rattle", frame("S04_Rahasia_BalancedCantileverPrategang", "ember"), 0.27],
  ["whoosh", s04CutB, 0.16],
  ["tap", frame("S04_Rahasia_BalancedCantileverPrategang", "berimbang"), 0.28],
  ["cantilever-join-chime", frame("S04_Rahasia_BalancedCantileverPrategang", "bertemu"), 0.33],
  ["whoosh", s04CutC, 0.17],
  ["tendon-pull-zing", frame("S04_Rahasia_BalancedCantileverPrategang", "prategang"), 0.32],
  ["pier-tendon-lock", frame("S04_Rahasia_BalancedCantileverPrategang", "mengunci"), 0.31],
  // S05 (5 cues)
  ["warm-swell", times[4].startFrame + 3, 0.17],
  ["golden-lrt-loop", times[4].startFrame + 28, 0.05],
  ["sparkle", frame("S05_Warisan_RekorMuriLrtKuningan", "MURI"), 0.31],
  ["whoosh", s05Cut, 0.15],
  ["warm-swell", frame("S05_Warisan_RekorMuriLrtKuningan", "bawahnya"), 0.17],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Longspan LRT Kuningan — Jembatan Kereta Beton Lengkung 148 Meter Tanpa Tiang Tengah",
  version: "1.0.0",
  channel: "the-architales",
  format: "kisah-sejarah",
  staging: "pov-3d",
  fps: FPS,
  composition: {
    id: "LongspanLrtKuningan",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "THE ARCHITALES",
    title: "Longspan LRT Kuningan",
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
      { words: ["seratus", "empat", "puluh", "delapan", "meter"], text: "148 meter" },
      { words: ["dua", "ribu", "sembilan", "belas"], text: "2019" },
      { words: ["sembilan", "ribu", "tujuh", "ratus", "ton"], text: "9.700 ton" },
      { words: ["seratus", "lima", "belas", "meter"], text: "115 meter" },
      { words: ["dua", "ember"], text: "2 ember" },
      { words: ["dua", "rekor", "MURI"], text: "2 rekor MURI" },
      { words: ["empat", "ribu", "empat", "ratus", "ton"], text: "4.400 ton" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "office-walls-and-concrete-viaduct", layers: ["plaster", "stone"] },
      { target: "toll-asphalt-and-work-floor", layers: ["patches", "sand"] },
      { target: "drafting-desk-pikulan-and-barriers", layers: ["wood", "woodV"] },
      { target: "blueprint-cloth-and-project-banners", layers: ["fabric"] },
      { target: "median-greenery-and-city-foliage", layers: ["grass", "leaf"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookJembatanLengkungTol.tsx",
      beat: "Beat 1 — Inversion Hook",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:kuningan-curved-longspan-3d",
        "new:lrt-jabodebek-train-3d",
        "kit:Person(modern-project-engineer)",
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
          focus: 36,
          dof: 0.16,
          keys: [
            { at: times[0].startFrame, pos: [-5.8, 2.0, -22.5], target: [1.5, 13.5, 12.0], ease: "glide" },
            { at: s01Cut, pos: [-4.6, 2.5, -18.5], target: [2.0, 14.5, 14.0], ease: "settle" },
          ],
        },
        {
          id: "S01b",
          start: sec(s01Cut),
          end: sec(sceneEnd(0)),
          drift: 1.8,
          focus: 45,
          dof: 0.15,
          keys: [
            { at: s01Cut, pos: [24.0, 8.2, -32.0], target: [-2.0, 11.5, 8.0], ease: "glide" },
            { at: sceneEnd(0), pos: [21.0, 9.0, -28.0], target: [-2.0, 12.0, 9.0], ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "cut",
        reason: "Potong langsung pada ketukan dari bentang kosong 148 m tanpa tiang tengah ke meja peta Simpang Kuningan S02.",
      },
      lighting: {
        mood: [{ at: 0, mood: "day" }],
        lights: [
          { x: 540, y: 240, radius: 340, color: "#FFE2A8", kind: "glow", source: "sunlight over Simpang Kuningan intersection" },
          { x: 560, y: 260, radius: 280, color: "#F4B62F", kind: "glow", source: "sunlight glint along level-4 curved concrete viaduct" },
        ],
        rays: [
          { x: 540, y: 210, angle: 102, length: 1360, spread: 28, count: 5, color: "#FFE2A8", intensity: 0.32, source: "Jakarta midday sunlight rays" },
        ],
        beats: [
          { at: Math.max(10, s01Cut - times[0].startFrame + 4), kind: "sweep", color: "#F4B62F", length: 16 },
        ],
      },
      drift: 2.2,
      impacts: [],
      ambient: ["clouds drift over Kuningan towers", "toll traffic flows beneath viaduct", "LRT Jabodebek glides along curve"],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02LokasiSimpangKuningan2019.tsx",
      beat: "Beat 2 — Peta Simpang Kuningan, Arvilla Delitriana & Skala 9.688,8 Ton",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:kuningan-map-drafting-table-3d",
        "new:longspan-curve-scale-panorama-3d",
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
            { at: times[1].startFrame, pos: [1.1, 2.15, -2.5], target: [3.0, 0.78, -0.4], ease: "glide" },
            { at: s02Cut, pos: [1.55, 1.9, -1.95], target: [3.0, 0.78, -0.4], ease: "settle" },
          ],
        },
        {
          id: "S02b",
          start: sec(s02Cut),
          end: sec(sceneEnd(1)),
          drift: 2.0,
          focus: 56,
          dof: 0.14,
          keys: [
            { at: s02Cut, pos: [-26.0, 26.0, -40.0], target: [2.0, 14.0, 10.0], ease: "glide" },
            { at: sceneEnd(1), pos: [-20.0, 27.5, -34.0], target: [2.0, 14.5, 11.0], ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Peralihan suasana dari skala 9.688,8 ton dan radius 115 m menuju ancaman kepadatan 4 lapis jalan dan gaya puntir Beat 3.",
      },
      lighting: {
        mood: [{ at: 0, mood: "day" }],
        lights: [
          { x: 480, y: 310, radius: 300, color: "#FFF3C8", kind: "glow", source: "engineering drafting room desk lamp" },
          { x: 540, y: 230, radius: 340, color: "#FFE2A8", kind: "glow", source: "midday sun over Kuningan skyline" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S02_Lokasi_SimpangKuningan2019", "Simpang") - times[1].startFrame), kind: "pulse", color: "#F4B62F", length: 18 },
        ],
      },
      drift: 2.0,
      impacts: [],
      ambient: ["map pin pulse at Simpang Kuningan", "drafting room window dust motes", "city toll cars moving beneath curve"],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03AncamanEmpatLapisTorsi.tsx",
      beat: "Beat 3 — Persimpangan 4 Lapis Padat & Gaya Puntir (Torsi)",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "new:four-level-intersection-stack-3d",
        "new:curved-box-torsion-arrows-3d",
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
          focus: 31,
          dof: 0.18,
          keys: [
            { at: times[2].startFrame, pos: [18.0, 14.5, -24.0], target: [-1.0, 7.5, 4.0], roll: -2.0, ease: "glide" },
            { at: s03Cut, pos: [15.5, 13.2, -20.0], target: [-1.0, 7.0, 4.5], roll: 1.5, ease: "snap" },
          ],
        },
        {
          id: "S03b",
          start: sec(s03Cut),
          end: sec(sceneEnd(2)),
          drift: 3.8,
          focus: 13,
          dof: 0.22,
          keys: [
            { at: s03Cut, pos: [-9.5, 17.5, -8.0], target: [1.0, 16.5, 2.5], roll: -3.2, ease: "glide" },
            { at: sceneEnd(2), pos: [-7.8, 16.8, -5.8], target: [1.0, 16.2, 3.0], roll: 2.8, ease: "snap" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "iris",
        origin: [0.5, 0.5],
        durationInFrames: OVERLAP_IRIS,
        reason: "Bukaan iris dari pusat boks beton terpuntir menuju ruang peraga pikulan dua ember S04.",
      },
      lighting: {
        mood: [{ at: 0, mood: "tension" }],
        lights: [
          { x: 540, y: 250, radius: 320, color: "#93C5FD", kind: "glow", source: "overcast dark Jakarta sky over congested intersection" },
        ],
        rays: [],
        beats: [
          { at: Math.max(10, frame("S03_Ancaman_EmpatLapisTorsi", "puntir") - times[2].startFrame), kind: "flash", color: "#EF4444", length: 14 },
        ],
      },
      drift: 3.8,
      impacts: [Math.max(10, frame("S03_Ancaman_EmpatLapisTorsi", "puntir") - times[2].startFrame)],
      ambient: ["dense toll headlights streaming across 4 levels", "red circular torsion arrows pulsing", "crossed-out center pier warning"],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04RahasiaBalancedCantileverPrategang.tsx",
      beat: "Beat 4 — Analogi Pikulan, Balanced Cantilever & Kabel Baja Prategang",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "flow-arrow-connector",
        "product-ui-panel",
        "new:pikulan-two-buckets-analogy-3d",
        "new:balanced-cantilever-casting-3d",
        "new:box-girder-prestress-tendons-cutaway-3d",
        "new:pier-vertical-tendons-lock-3d",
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
            { at: times[3].startFrame, pos: [2.8, 1.75, -4.6], target: [0.0, 1.25, 0.0], ease: "glide" },
            { at: s04CutB, pos: [2.2, 1.65, -3.8], target: [0.0, 1.25, 0.0], ease: "settle" },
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
            { at: s04CutB, pos: [-22.0, 18.5, -34.0], target: [2.0, 14.0, 8.0], ease: "glide" },
            { at: s04CutC, pos: [-17.5, 17.8, -28.0], target: [2.0, 14.5, 9.0], ease: "snap" },
          ],
        },
        {
          id: "S04c",
          start: sec(s04CutC),
          end: sec(s04CutD),
          drift: 1.6,
          focus: 6.2,
          dof: 0.24,
          keys: [
            { at: s04CutC, pos: [4.6, 2.45, -5.2], target: [0.0, 1.6, 0.0], ease: "glide" },
            { at: s04CutD, pos: [3.6, 2.25, -4.0], target: [0.0, 1.6, 0.0], ease: "snap" },
          ],
        },
        {
          id: "S04d",
          start: sec(s04CutD),
          end: sec(sceneEnd(3)),
          drift: 1.6,
          focus: 24,
          dof: 0.18,
          keys: [
            { at: s04CutD, pos: [-14.0, 10.5, -18.0], target: [1.5, 14.0, 3.0], ease: "glide" },
            { at: sceneEnd(3), pos: [-11.5, 11.2, -15.0], target: [1.5, 14.2, 3.5], ease: "settle" },
          ],
        },
      ],
      focusPulls: [],
      transition: {
        type: "light-leak",
        reason: "Sapuan cahaya senja keemasan membawa penonton menuju prestasi dua Rekor MURI dan LRT aktif di S05.",
      },
      lighting: {
        mood: [{ at: 0, mood: "aha" }],
        lights: [
          { x: 540, y: 240, radius: 340, color: "#38BDF8", kind: "glow", source: "analytical cutaway key light on prestressing cables" },
        ],
        rays: [
          { x: 540, y: 220, angle: 96, length: 1320, spread: 26, count: 4, color: "#BAE6FD", intensity: 0.3, source: "engineering cutaway inspection rays" },
        ],
        beats: [
          { at: Math.max(10, frame("S04_Rahasia_BalancedCantileverPrategang", "bertemu") - times[3].startFrame), kind: "pulse", color: "#22C55E", length: 18 },
          { at: Math.max(10, frame("S04_Rahasia_BalancedCantileverPrategang", "mengunci") - times[3].startFrame), kind: "sweep", color: "#F4B62F", length: 18 },
        ],
      },
      drift: 1.8,
      impacts: [],
      ambient: ["twin water buckets gently balancing on pikulan", "form travelers casting symmetric concrete segments over active traffic", "golden-cyan tension glow pulsing along prestressing tendons"],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05WarisanRekorMuriLrtKuningan.tsx",
      beat: "Beat 5 — Dua Rekor MURI, Uji Pondasi 4.400 Ton & Payoff Senja",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:kuningan-muri-monument-overpass-3d",
        "new:lrt-golden-hour-curve-panorama-3d",
        "kit:Person(modern-project-engineer)",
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
          focus: 25,
          dof: 0.2,
          keys: [
            { at: times[4].startFrame, pos: [8.4, 8.4, -18.5], target: [0.5, 13.5, 6.0], ease: "glide" },
            { at: s05Cut, pos: [7.2, 8.8, -16.8], target: [0.5, 14.0, 7.5], ease: "settle" },
          ],
        },
        {
          id: "S05b",
          start: sec(s05Cut),
          end: sec(sceneEnd(4)),
          drift: 1.5,
          focus: 55,
          dof: 0.14,
          keys: [
            { at: s05Cut, pos: [-20.0, 21.0, -34.0], target: [2.0, 14.5, 10.0], ease: "glide" },
            { at: sceneEnd(4) - 24, pos: [-27.5, 24.5, -44.0], target: [2.0, 15.0, 12.0], ease: "settle" },
            { at: sceneEnd(4), pos: [-28.5, 25.0, -45.5], target: [2.0, 15.2, 12.5], ease: "glide" },
          ],
        },
      ],
      focusPulls: [],
      transition: null,
      lighting: {
        mood: [{ at: 0, mood: "gold" }],
        lights: [
          { x: 540, y: 230, radius: 360, color: "#FFDD8A", kind: "glow", source: "warm Jakarta sunset light over Kuningan towers" },
        ],
        rays: [
          { x: 520, y: 205, angle: 112, length: 1420, spread: 32, count: 5, color: "#FFDD8A", intensity: 0.42, source: "golden twilight city rays" },
        ],
        beats: [
          { at: Math.max(10, frame("S05_Warisan_RekorMuriLrtKuningan", "bawahnya") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 24 },
        ],
      },
      drift: 1.5,
      impacts: [],
      ambient: ["warm golden reflections across Kuningan office glass", "LRT Jabodebek gliding smoothly over glowing evening traffic", "golden dusk dust drifting over viaduct"],
    },
  ],
  sfx: cues,
};

writeJson(path.join(PROJECT, ".motion/production-spec.json"), productionSpec);
writeJson(path.join(PROJECT, "src/sfx-durations.json"), sfxLengths);
console.log(`Built production-spec.json: ${totalFrames} frames (${(totalFrames / FPS).toFixed(2)}s), ${cues.length} SFX cues.`);
