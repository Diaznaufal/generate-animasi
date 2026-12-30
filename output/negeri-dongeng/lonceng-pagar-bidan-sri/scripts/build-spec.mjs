// Builds .motion/production-spec.json and src/sfx-durations.json from measured Edge-TTS word timings.
// Run from the project folder: node scripts/build-spec.mjs
import path from "node:path";
import { fileURLToPath } from "node:url";
import { audioSeconds, createSpec, readJson, soundCues, soundFrames, writeJson } from "../src/kit/spec-kit.mjs";

const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const words = readJson(path.join(PROJECT, "public/audio/narration-words.json"));
const manifest = readJson(path.join(PROJECT, ".motion/audio-manifest.json"));

const FPS = 30;
const OVERLAP_FADE = 14;
const OVERLAP_IRIS = 18;

const lastWordEndFrame = Math.ceil(words.at(-1).end * FPS);
const hold = Math.max(24, manifest.narration.recommendedFrames - lastWordEndFrame);

const specTools = createSpec({
  words,
  fps: FPS,
  overlap: OVERLAP_FADE,
  lead: 6,
  hold,
  keyLead: 6,
  scenes: [
    { id: "S01_Hook_PagarLonceng", words: 26, first: "Di" },
    { id: "S02_Rutinitas_MalamFajar", words: 34, first: "Tiap" },
    { id: "S03_Keraguan_LaciJendela", words: 18, first: "Suatu" },
    { id: "S04_Lompatan_TerasTua", words: 15, first: "Dua" },
    { id: "S05_Payoff_LoncengBaru", words: 28, first: "Suatu" },
  ],
});

const { times, frame, cameraKeys, totalFrames } = specTools;

// Adjust per-scene durations for differing transition overlaps (fade=14, iris=18, light-leak=0).
times[0].durationInFrames = times[1].startFrame - times[0].startFrame + OVERLAP_FADE;
times[1].durationInFrames = times[2].startFrame - times[1].startFrame + OVERLAP_FADE;
times[2].durationInFrames = times[3].startFrame - times[2].startFrame + OVERLAP_IRIS;
times[3].durationInFrames = times[4].startFrame - times[3].startFrame; // light-leak adds 0 overlap
times[4].durationInFrames = totalFrames - times[4].startFrame;

const withExtras = (id, keys) =>
  cameraKeys(id, keys).map((k, i) => ({ ...k, ...(keys[i][6] ?? {}) }));

const s01Keys = withExtras("S01_Hook_PagarLonceng", [
  ["start", 1, 0, 380, 858, 1.14, { ease: "glide" }],
  ["isya", 1, 4, 405, 845, 1.36, { ease: "settle" }],
  ["lonceng", 1, 6, 685, 830, 1.32, { ease: "settle" }],
  ["jalan", 1, 6, 650, 815, 1.46, { ease: "snap" }],
  ["kemudian", 1, 4, 595, 835, 1.36, { ease: "glide" }],
  ["ramai", 1, 10, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 850, 1.02, { ease: "glide" }],
]);

const s02Keys = withExtras("S02_Rutinitas_MalamFajar", [
  ["start", 1, 0, 520, 850, 1.12, { ease: "glide" }],
  ["kulit", 1, 6, 495, 808, 1.36, { ease: "settle" }],
  ["Sebentar", 1, 4, 560, 818, 1.24, { ease: "glide" }],
  ["Pulang", 1, 2, 410, 822, 1.22, { ease: "whip" }],
  ["telur", 1, 4, 420, 832, 1.44, { ease: "settle" }],
  ["sementara", 1, 4, 680, 836, 1.26, { ease: "settle" }],
  ["dibelinya", 1, 6, 605, 838, 1.34, { ease: "settle" }],
  ["sendiri", 1, 10, 535, 852, 1.08, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 1.04, { ease: "glide" }],
]);

const s03Keys = withExtras("S03_Keraguan_LaciJendela", [
  ["start", 1, 0, 540, 790, 1.06, { ease: "glide", lens: 1.0, roll: 0 }],
  ["sobek", 1, 6, 540, 825, 1.28, { ease: "glide", lens: 1.0, roll: -1 }],
  ["jendela", 1, 2, 515, 840, 1.36, { ease: "settle", lens: 1.0, roll: -2 }],
  ["ragu", 1, 14, 515, 840, 1.36, { ease: "glide", lens: 1.44, roll: -3 }],
  ["meneruskan", 1, 18, 548, 846, 1.22, { ease: "settle", lens: 1.2, roll: 0 }],
  ["end", 1, 0, 540, 846, 1.26, { ease: "glide", lens: 1.18, roll: 0 }],
]);

const s04Keys = withExtras("S04_Lompatan_TerasTua", [
  ["start", 1, 0, 540, 675, 1.1, { ease: "snap" }],
  ["berlalu", 1, 8, 540, 685, 1.24, { ease: "settle" }],
  ["memutih", 1, 2, 505, 695, 1.18, { ease: "glide" }],
  ["tua", 1, 10, 540, 900, 1.32, { ease: "settle" }],
  ["end", 1, 0, 540, 895, 1.28, { ease: "glide" }],
]);

const s05Keys = withExtras("S05_Payoff_LoncengBaru", [
  ["start", 1, 0, 470, 845, 1.18, { ease: "glide" }],
  ["lagi", 1, 8, 520, 822, 1.4, { ease: "settle" }],
  ["papan", 1, 8, 620, 830, 1.26, { ease: "settle" }],
  ["baru", 1, 8, 555, 828, 1.36, { ease: "settle" }],
  ["Lonceng", 1, 4, 550, 845, 1.24, { ease: "glide" }],
  ["ramai", 1, 10, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 0.99, { ease: "glide" }],
]);

const cues = soundCues([
  // S01 (7 cues)
  ["night-village-loop", 8, 0.05],
  ["clunk", frame("S01_Hook_PagarLonceng", "digembok") - 2, 0.27],
  ["whoosh", frame("S01_Hook_PagarLonceng", "Pagar", 2) - 4, 0.15],
  ["pop", frame("S01_Hook_PagarLonceng", "lonceng") - 2, 0.26],
  ["brass-bell", frame("S01_Hook_PagarLonceng", "bertali") - 2, 0.30],
  ["ping", frame("S01_Hook_PagarLonceng", "Dua") - 4, 0.26],
  ["whoosh", frame("S01_Hook_PagarLonceng", "berbunyi") - 4, 0.15],
  // S02 (9 cues)
  ["whoosh", times[1].startFrame + 2, 0.15],
  ["night-rain-loop", times[1].startFrame + 10, 0.06],
  ["brass-bell", frame("S02_Rutinitas_MalamFajar", "berdenting") - 2, 0.33],
  ["tick", frame("S02_Rutinitas_MalamFajar", "jam") - 2, 0.26],
  ["cloth", frame("S02_Rutinitas_MalamFajar", "kulit") - 2, 0.25],
  ["whoosh", frame("S02_Rutinitas_MalamFajar", "Pulang") - 4, 0.17],
  ["tap", frame("S02_Rutinitas_MalamFajar", "tiga") - 2, 0.27],
  ["slide", frame("S02_Rutinitas_MalamFajar", "singkong") - 2, 0.16],
  ["clunk", frame("S02_Rutinitas_MalamFajar", "obat") - 2, 0.27],
  // S03 (4 cues)
  ["rain-window-loop", times[2].startFrame + 6, 0.05],
  ["slide", frame("S03_Keraguan_LaciJendela", "lacinya") - 4, 0.16],
  ["cloth", frame("S03_Keraguan_LaciJendela", "sobek") - 2, 0.25],
  ["pulse", frame("S03_Keraguan_LaciJendela", "ragu"), 0.25],
  // S04 (6 cues)
  ["whoosh", times[3].startFrame - 6, 0.16],
  ["tick", frame("S04_Lompatan_TerasTua", "Dua") + 2, 0.26],
  ["ding", frame("S04_Lompatan_TerasTua", "berlalu") - 4, 0.31],
  ["quiet-dusk-loop", frame("S04_Lompatan_TerasTua", "Rambut") + 2, 0.04],
  ["porch-creak", frame("S04_Lompatan_TerasTua", "berkaratnya") - 4, 0.16],
  ["tap", frame("S04_Lompatan_TerasTua", "tua") - 2, 0.25],
  // S05 (8 cues)
  ["warm-swell", times[4].startFrame + 2, 0.17],
  ["morning-village-loop", times[4].startFrame + 14, 0.05],
  ["brass-bell", frame("S05_Payoff_LoncengBaru", "berdenting") - 2, 0.32],
  ["footsteps-crowd", frame("S05_Payoff_LoncengBaru", "Mereka") - 4, 0.16],
  ["knock", frame("S05_Payoff_LoncengBaru", "papan") - 2, 0.29],
  ["pop", frame("S05_Payoff_LoncengBaru", "tas") - 2, 0.28],
  ["brass-bell", frame("S05_Payoff_LoncengBaru", "Lonceng") - 2, 0.33],
  ["sparkle", frame("S05_Payoff_LoncengBaru", "ramai"), 0.28],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Lonceng Pagar Bidan Sri — Tali Kuningan di Depan Rumah Ujung Desa",
  version: "1.0.0",
  channel: "negeri-dongeng",
  format: "kisah-hidup",
  staging: "stage-2d",
  composition: {
    id: "LoncengPagarBidanSri",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "NEGERI DONGENG",
    title: "Lonceng Pagar Bidan Sri",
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
      engine: `edge-tts ${manifest.voiceId} (rate ${manifest.voiceSettings.rate})`,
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
      { words: ["dua", "puluh", "tahun"], text: "20 tahun" },
      { words: ["jam", "dua"], text: "02.00" },
      { words: ["tiga", "telur"], text: "3 telur" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "village-house-and-room-walls", layers: ["plaster", "stucco"] },
      { target: "village-road-and-room-floor", layers: ["sand", "stone", "patches"] },
      { target: "fence-porch-door-and-desk-wood", layers: ["wood", "woodV"] },
      { target: "window-curtain-and-tablecloth", layers: ["fabric"] },
      { target: "village-trees-shrubs-and-grass", layers: ["leaf", "grass", "grass2"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookPagarLonceng.tsx",
      beat: "Babak 1 — Kontras Pagar Bergembok vs Lonceng Bertali & Lompatan Waktu",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:padlocked-village-fence",
        "new:brass-bell-rope-gate",
        "kit:Figure(bidan-sri)",
      ],
      light: "warm",
      anchor: { x: 540, y: 850 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["puppet-sway", "spring-pop", "pulse-ripple"],
      cameraKeys: s01Keys,
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Masuk dari pagar luar desa ke dalam ruang rumah Bidan Sri saat lonceng berdenting jam 02.00 malam.",
      },
      lighting: {
        mood: "night",
        lights: [
          { x: 740, y: 540, radius: 280, color: "#FFE08A", kind: "glow", source: "warm yellow porch bulb above Bidan Sri wooden gate" },
          { x: 320, y: 600, radius: 230, color: "#7AA4D6", kind: "glow", source: "cool night village sky over padlocked neighbor fence" },
        ],
        rays: [
          { x: 740, y: 540, angle: 128, length: 940, spread: 32, count: 4, color: "#FFE8B0", intensity: 0.36, source: "warm porch bulb light spilling onto brass bell and hemp rope" },
        ],
        beats: [
          { at: Math.max(10, frame("S01_Hook_PagarLonceng", "lonceng") - times[0].startFrame), kind: "sweep", color: "#FFE3A0", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "sky", k: 40 },
        { id: "far-hills-roofs", k: 5.5 },
        { id: "mid-neighbor-fences", k: 2.2 },
        { id: "bidan-house-gate", k: 1.25 },
        { id: "actors", k: 1.0 },
        { id: "foreground", k: 0.64 },
      ],
      ambient: ["night clouds drift slowly", "hemp rope and brass bell sway gently", "fence shrubs sway lightly", "soft gleam on brass bell"],
      namedMoves: [
        {
          move: "pull-back",
          at: s01Keys[4].at,
          seconds: Number(((s01Keys[5].at - s01Keys[4].at) / FPS).toFixed(2)),
          beat: "membuka keseluruhan jalan desa malam dan rumah hangat Bidan Sri saat narasi melompat dua puluh tahun",
        },
      ],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02RutinitasMalamFajar.tsx",
      beat: "Babak 2 — Lonceng Jam 02.00 Hujan, Menolong Warga & Pulang Fajar",
      archetypeId: "split-screen",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:wall-clock-0200",
        "new:leather-medical-bag",
        "new:three-eggs-cassava-basket",
        "new:medicine-bottles-shelf",
        "kit:Figure(bidan-sri)",
      ],
      light: "warm",
      anchor: { x: 540, y: 840 },
      cameraPreset: "slow-push-in",
      objectMotionPresets: ["puppet-sway", "spring-pop", "staggered-cascade"],
      cameraKeys: s02Keys,
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Peralihan dari fajar dingin di meja obat menuju malam hujan sunyi saat uang laci menipis dan tas kulit sobek.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "night" },
          { at: Math.max(20, frame("S02_Rutinitas_MalamFajar", "Sebentar") - times[1].startFrame), mood: "aha" },
          { at: Math.max(40, frame("S02_Rutinitas_MalamFajar", "Pulang") - times[1].startFrame), mood: "cold" },
        ],
        lights: [
          { x: 520, y: 430, radius: 280, color: "#FFE099", kind: "glow", source: "warm porch and front-room bulb at 02.00 rain call" },
          { x: 430, y: 620, radius: 240, color: "#FFD76A", kind: "glow", source: "soft dawn glow at villager doorway with three eggs basket", on: [190, 440] },
        ],
        rays: [
          { x: 260, y: 520, angle: 34, length: 940, spread: 34, count: 4, color: "#D6E8F8", intensity: 0.34, source: "night rain sheen and cool dawn rays entering open door" },
        ],
        beats: [
          { at: Math.max(8, frame("S02_Rutinitas_MalamFajar", "Sebentar") - times[1].startFrame), kind: "pulse", color: "#FFE296", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "outside-gate-trees", k: 3.5 },
        { id: "interior-wall-shelf", k: 1.25 },
        { id: "actors-routine", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["slanted night rain streaks outside doorway", "wall clock 02.00 ticks", "brass bell rings and ripples", "window curtain sways gently"],
      namedMoves: [
        {
          move: "truck",
          at: s02Keys[4].at,
          seconds: Number(((s02Keys[5].at - s02Keys[4].at) / FPS).toFixed(2)),
          beat: "kamera menyamping dari keranjang tiga telur dan singkong ke meja botol obat yang dibeli sendiri",
        },
      ],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03KeraguanLaciJendela.tsx",
      beat: "Babak 3 — Uang Laci Tipis, Tas Kulit Sobek & Tali Lonceng di Jendela Hujan",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:thin-cash-drawer-torn-bag",
        "kit:Figure(bidan-sri)",
      ],
      light: "night",
      anchor: { x: 540, y: 830 },
      cameraPreset: "focus-dive",
      objectMotionPresets: ["puppet-sway", "pulse-ripple"],
      cameraKeys: s03Keys,
      focusPulls: [],
      transition: {
        type: "iris",
        origin: [0.5, 0.52],
        durationInFrames: OVERLAP_IRIS,
        move: "lingkaran menutup tepat pada tali lonceng basah di balik jendela lalu membuka ke lompatan 20 tahun",
      },
      lighting: {
        mood: [
          { at: 0, mood: "night" },
          { at: Math.max(15, frame("S03_Keraguan_LaciJendela", "ragu") - times[2].startFrame), mood: "tension" },
        ],
        lights: [
          { x: 540, y: 420, radius: 220, color: "#E6B87A", kind: "glow", flicker: 0.08, source: "dim yellow desk lamp over thin cash drawer and torn leather bag" },
          { x: 290, y: 610, radius: 250, color: "#7AA4D6", kind: "glow", source: "cold blue rain night light through study window" },
        ],
        rays: [
          { x: 290, y: 580, angle: 34, length: 920, spread: 26, count: 3, color: "#8FB6E0", intensity: 0.28, source: "cold night rain glow entering study window" },
        ],
        beats: [
          { at: Math.max(8, frame("S03_Keraguan_LaciJendela", "ragu") - times[2].startFrame), kind: "pulse", color: "#8FB6E0", length: 16 },
        ],
      },
      drift: 5,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "outside-gate-trees", k: 3.5 },
        { id: "interior-wall-shelf", k: 1.25 },
        { id: "actors-interior", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["rain streaks trickle down glass window", "dust motes float in dim lamp cone", "desk lamp subtly flickers"],
      namedMoves: [
        {
          move: "dolly-zoom",
          at: s03Keys[2].at,
          seconds: Number(((s03Keys[3].at - s03Keys[2].at) / FPS).toFixed(2)),
          beat: "Bidan Sri tetap ukuran sementara jendela hujan dan tali lonceng di belakang membesar menekan",
        },
      ],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04LompatanTerasTua.tsx",
      beat: "Babak 4 — Lompatan Waktu 20 Tahun & Lonceng Berkarat di Teras Tua",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:time-leap-card-20y",
        "new:rusted-bell-old-porch",
        "kit:Figure(bidan-sri-old)",
      ],
      light: "night",
      anchor: { x: 540, y: 820 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["spring-pop", "pulse-ripple", "puppet-sway"],
      cameraKeys: s04Keys,
      focusPulls: [],
      transition: {
        type: "light-leak",
        move: "sapuan cahaya pagi keemasan membawa teras tua yang sunyi menuju pagi ramai penuh suara lonceng",
      },
      lighting: {
        mood: [
          { at: 0, mood: "cold" },
          { at: Math.max(15, frame("S04_Lompatan_TerasTua", "lonceng") - times[3].startFrame), mood: "night" },
        ],
        lights: [
          { x: 540, y: 520, radius: 240, color: "#D6C49A", kind: "glow", source: "soft dim indoor glow behind aging wooden porch window" },
          { x: 240, y: 740, radius: 220, color: "#7CA9DB", kind: "glow", source: "cool dusk sky over rusted gate bell" },
        ],
        rays: [
          { x: 240, y: 720, angle: 30, length: 880, spread: 24, count: 3, color: "#9CC4EB", intensity: 0.26, source: "cool dusk light across weathered porch" },
        ],
        beats: [
          { at: Math.max(8, frame("S04_Lompatan_TerasTua", "berkaratnya") - times[3].startFrame), kind: "flash", color: "#B8DBFF", length: 12 },
        ],
      },
      drift: 4,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "far-hills-roofs", k: 5.5 },
        { id: "porch-cutaway-wall", k: 1.25 },
        { id: "actors-aged-porch", k: 1.0 },
        { id: "foreground", k: 0.64 },
      ],
      ambient: ["window curtain sways in evening air", "dust floats over quiet wooden porch", "dry leaf drifts past old gate"],
      namedMoves: [
        {
          move: "crane",
          at: s04Keys[2].at,
          seconds: Number(((s04Keys[3].at - s04Keys[2].at) / FPS).toFixed(2)),
          beat: "kamera turun vertikal dari kartu 20 tahun menuju Bidan Sri tua dan lonceng berkarat di teras",
        },
      ],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05PayoffLoncengBaru.tsx",
      beat: "Babak 5 — Lonceng Berdenting Pagi, Papan Kayu & Tas Baru, Lonceng Kuningan Baru",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:wood-planks-new-medical-bag",
        "new:brass-bell-rope-gate",
        "kit:Figure(bidan-sri-old)",
      ],
      light: "gold",
      anchor: { x: 540, y: 850 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["spring-pop", "staggered-cascade", "puppet-sway", "pulse-ripple"],
      cameraKeys: s05Keys,
      focusPulls: [],
      lighting: {
        mood: [
          { at: 0, mood: "day" },
          { at: Math.max(30, frame("S05_Payoff_LoncengBaru", "Lonceng") - times[4].startFrame), mood: "gold" },
        ],
        lights: [
          { x: 240, y: 470, radius: 380, color: "#FFDD8A", kind: "glow", source: "golden morning sun pouring over village hill and road" },
          { x: 540, y: 740, radius: 280, color: "#FFF2C8", kind: "glow", source: "warm golden highlight on new brass bell and renewed porch", on: [32, 380] },
        ],
        rays: [
          { x: 240, y: 470, angle: 28, length: 1360, spread: 38, count: 6, color: "#FFDD8A", intensity: 0.42, source: "golden morning sun sweeping across new porch planks and brass bell" },
        ],
        beats: [
          { at: Math.max(8, frame("S05_Payoff_LoncengBaru", "berdenting") - times[4].startFrame), kind: "sweep", color: "#FFEAB0", length: 18 },
          { at: Math.max(12, frame("S05_Payoff_LoncengBaru", "Lonceng") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 20 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "far-hills-roofs", k: 5.5 },
        { id: "outside-road-crowd", k: 2.2 },
        { id: "bidan-renewed-porch", k: 1.25 },
        { id: "actors-payoff", k: 1.0 },
        { id: "foreground", k: 0.64 },
      ],
      ambient: ["golden morning dust sparkles across yard", "morning birds cross far sky", "village shrubs sway gently", "bright gleam on new brass bell"],
      namedMoves: [
        {
          move: "land",
          at: s05Keys[4].at,
          seconds: Number(((s05Keys[5].at - s05Keys[4].at) / FPS).toFixed(2)),
          beat: "mendarat lebar membuka seluruh halaman terang keemasan dengan lonceng kuningan baru di pagarnya",
        },
      ],
    },
  ],
  sfx: cues,
};

writeJson(path.join(PROJECT, ".motion/production-spec.json"), productionSpec);
writeJson(path.join(PROJECT, "src/sfx-durations.json"), sfxLengths);
console.log(
  `Spec written: ${totalFrames}f (${(totalFrames / FPS).toFixed(2)}s), scenes=${productionSpec.scenes.length}, sfx=${cues.length}`
);
