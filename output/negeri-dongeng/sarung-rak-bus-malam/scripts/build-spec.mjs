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
    { id: "S01_Hook_DuaBus", words: 30, first: "Di" },
    { id: "S02_Rutinitas_JamSepuluh", words: 33, first: "Tiap" },
    { id: "S03_Keraguan_SubuhSepi", words: 17, first: "Suatu" },
    { id: "S04_Lompatan_NaikBus", words: 15, first: "Lima" },
    { id: "S05_Payoff_KursiDepan", words: 25, first: "Kondektur" },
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

const s01Keys = withExtras("S01_Hook_DuaBus", [
  ["start", 1, 0, 385, 855, 1.14, { ease: "glide" }],
  ["lorong", 1, 4, 400, 842, 1.36, { ease: "settle" }],
  ["rak", 1, 6, 685, 830, 1.32, { ease: "settle" }],
  ["kursi", 1, 8, 650, 818, 1.44, { ease: "snap" }],
  ["kemudian", 1, 4, 600, 835, 1.36, { ease: "glide" }],
  ["untuknya", 1, 10, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 850, 1.02, { ease: "glide" }],
]);

const s02Keys = withExtras("S02_Rutinitas_JamSepuluh", [
  ["start", 1, 0, 520, 848, 1.12, { ease: "glide" }],
  ["jalan", 1, 6, 495, 810, 1.36, { ease: "settle" }],
  ["Selimuti", 1, 4, 560, 820, 1.24, { ease: "glide" }],
  ["Kursi", 1, 2, 410, 824, 1.22, { ease: "whip" }],
  ["hujan", 1, 4, 420, 834, 1.42, { ease: "settle" }],
  ["tangga", 1, 6, 680, 838, 1.26, { ease: "settle" }],
  ["karcis", 1, 4, 605, 840, 1.34, { ease: "settle" }],
  ["tipis", 1, 10, 535, 852, 1.08, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 1.04, { ease: "glide" }],
]);

const s03Keys = withExtras("S03_Keraguan_SubuhSepi", [
  ["start", 1, 0, 540, 790, 1.06, { ease: "glide", lens: 1.0, roll: 0 }],
  ["robek", 1, 6, 540, 826, 1.28, { ease: "glide", lens: 1.0, roll: -1 }],
  ["lutut", 1, 2, 515, 840, 1.36, { ease: "settle", lens: 1.0, roll: -2 }],
  ["ragu", 1, 14, 515, 840, 1.36, { ease: "glide", lens: 1.44, roll: -3 }],
  ["meneruskan", 1, 18, 548, 846, 1.22, { ease: "settle", lens: 1.2, roll: 0 }],
  ["end", 1, 0, 540, 846, 1.26, { ease: "glide", lens: 1.18, roll: 0 }],
]);

const s04Keys = withExtras("S04_Lompatan_NaikBus", [
  ["start", 1, 0, 540, 675, 1.1, { ease: "snap" }],
  ["berlalu", 1, 8, 540, 685, 1.24, { ease: "settle" }],
  ["memutih", 1, 2, 505, 695, 1.18, { ease: "glide" }],
  ["biasa", 1, 10, 540, 895, 1.32, { ease: "settle" }],
  ["end", 1, 0, 540, 890, 1.28, { ease: "glide" }],
]);

const s05Keys = withExtras("S05_Payoff_KursiDepan", [
  ["start", 1, 0, 470, 845, 1.18, { ease: "glide" }],
  ["pintu", 1, 8, 520, 822, 1.4, { ease: "settle" }],
  ["kecil", 1, 8, 620, 830, 1.26, { ease: "settle" }],
  ["Tarno", 1, 8, 555, 828, 1.36, { ease: "settle" }],
  ["depan", 1, 4, 550, 845, 1.24, { ease: "glide" }],
  ["untuknya", 1, 10, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 0.99, { ease: "glide" }],
]);

const cues = soundCues([
  // S01 (7 cues)
  ["terminal-night-loop", 8, 0.05],
  ["air-brake-hiss", frame("S01_Hook_DuaBus", "lorong") - 4, 0.16],
  ["whoosh", frame("S01_Hook_DuaBus", "Pak") - 4, 0.15],
  ["cloth", frame("S01_Hook_DuaBus", "empat") - 2, 0.27],
  ["tap", frame("S01_Hook_DuaBus", "dua") - 2, 0.26],
  ["ping", frame("S01_Hook_DuaBus", "Lima") - 4, 0.26],
  ["whoosh", frame("S01_Hook_DuaBus", "depan") - 4, 0.15],
  // S02 (9 cues)
  ["whoosh", times[1].startFrame + 2, 0.15],
  ["bus-rain-loop", times[1].startFrame + 10, 0.06],
  ["tick", frame("S02_Rutinitas_JamSepuluh", "sepuluh") - 2, 0.27],
  ["cloth", frame("S02_Rutinitas_JamSepuluh", "melipat") - 2, 0.26],
  ["tap", frame("S02_Rutinitas_JamSepuluh", "Selimuti") - 2, 0.27],
  ["whoosh", frame("S02_Rutinitas_JamSepuluh", "Kursi") - 4, 0.17],
  ["rain", frame("S02_Rutinitas_JamSepuluh", "hujan") - 4, 0.16],
  ["clunk", frame("S02_Rutinitas_JamSepuluh", "tangga") - 2, 0.26],
  ["slide", frame("S02_Rutinitas_JamSepuluh", "karcis") - 2, 0.26],
  // S03 (4 cues)
  ["dawn-drizzle-loop", times[2].startFrame + 6, 0.05],
  ["rain", frame("S03_Keraguan_SubuhSepi", "basah") - 4, 0.15],
  ["crack", frame("S03_Keraguan_SubuhSepi", "robek") - 2, 0.26],
  ["pulse", frame("S03_Keraguan_SubuhSepi", "ragu"), 0.25],
  // S04 (6 cues)
  ["whoosh", times[3].startFrame - 6, 0.16],
  ["tick", frame("S04_Lompatan_NaikBus", "Lima") + 2, 0.26],
  ["ding", frame("S04_Lompatan_NaikBus", "berlalu") - 4, 0.31],
  ["morning-terminal-loop", frame("S04_Lompatan_NaikBus", "Rambut") + 2, 0.05],
  ["tap", frame("S04_Lompatan_NaikBus", "naik") - 2, 0.27],
  ["cloth", frame("S04_Lompatan_NaikBus", "biasa") - 4, 0.25],
  // S05 (8 cues)
  ["warm-swell", times[4].startFrame + 2, 0.17],
  ["golden-cabin-loop", times[4].startFrame + 14, 0.05],
  ["tap", frame("S05_Payoff_KursiDepan", "pintu") - 2, 0.27],
  ["pop", frame("S05_Payoff_KursiDepan", "kecil") - 2, 0.26],
  ["ping", frame("S05_Payoff_KursiDepan", "tidur") - 2, 0.28],
  ["cloth", frame("S05_Payoff_KursiDepan", "menuntunnya") - 2, 0.27],
  ["ding", frame("S05_Payoff_KursiDepan", "bersih") - 2, 0.30],
  ["sparkle", frame("S05_Payoff_KursiDepan", "untuknya"), 0.29],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Sarung Rak Bus Malam — Empat Kain Sarung di Rak Atas Pak Tarno",
  version: "1.0.0",
  channel: "negeri-dongeng",
  format: "kisah-hidup",
  staging: "stage-2d",
  composition: {
    id: "SarungRakBusMalam",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "NEGERI DONGENG",
    title: "Sarung Rak Bus Malam",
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
      { words: ["lima", "belas", "tahun"], text: "15 tahun" },
      { words: ["jam", "sepuluh"], text: "22.00" },
      { words: ["empat", "sarung"], text: "4 sarung" },
      { words: ["dua", "kursi"], text: "2 kursi" },
      { words: ["satu", "sarungnya"], text: "1 sarungnya" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "terminal-pillars-canopy-and-bus-interior-walls", layers: ["plaster", "stucco"] },
      { target: "terminal-asphalt-curb-and-bus-cabin-floor", layers: ["patches", "stone"] },
      { target: "terminal-bench-overhead-rack-slats-and-dash-trim", layers: ["wood", "woodV"] },
      { target: "bus-window-curtains-and-plaid-sarungs", layers: ["fabric"] },
      { target: "terminal-and-roadside-trees", layers: ["leaf", "grass"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookDuaBus.tsx",
      beat: "Babak 1 — Kontras Bus Penuh Lorong vs Empat Sarung di Rak & Dua Kursi Pak Tarno",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:terminal-bus-one-packed",
        "new:terminal-bus-tarno-sarung-rack",
        "kit:Figure(pak-tarno)",
      ],
      light: "night",
      anchor: { x: 540, y: 850 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["puppet-sway", "spring-pop", "pulse-ripple"],
      cameraKeys: s01Keys,
      focusPulls: [],
      transition: {
        type: "fade",
        durationInFrames: OVERLAP_FADE,
        reason: "Masuk dari perbandingan dua bus malam di terminal ke dalam kabin Pak Tarno pukul 22.00.",
      },
      lighting: {
        mood: "night",
        lights: [
          { x: 740, y: 540, radius: 280, color: "#FFE08A", kind: "glow", source: "warm yellow cabin light shining from Pak Tarno bus windows and door" },
          { x: 260, y: 560, radius: 260, color: "#9CC4EB", kind: "glow", source: "cool terminal canopy lamp over crowded Bus 1" },
        ],
        rays: [
          { x: 740, y: 470, angle: 92, length: 920, spread: 38, count: 4, color: "#FFE08A", intensity: 0.34, source: "warm cabin light illuminating four folded sarungs on upper rack and two door seats" },
        ],
        beats: [
          { at: Math.max(10, frame("S01_Hook_DuaBus", "rak") - times[0].startFrame), kind: "sweep", color: "#FFE3A0", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-night-sky", k: 40 },
        { id: "terminal-canopy-far", k: 5.0 },
        { id: "terminal-pillars-wall", k: 2.0 },
        { id: "two-buses-body", k: 1.25 },
        { id: "actors-terminal", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["soft bus turn signals blink slowly", "tiny night moths circle terminal lamps", "terminal edge trees sway in night breeze", "thin exhaust wisp drifts across tarmac"],
      namedMoves: [
        {
          move: "pull-back",
          at: s01Keys[4].at,
          seconds: Number(((s01Keys[5].at - s01Keys[4].at) / FPS).toFixed(2)),
          beat: "membuka keseluruhan pelataran terminal malam saat narasi melompat lima belas tahun",
        },
      ],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02RutinitasJamSepuluh.tsx",
      beat: "Babak 2 — Jam 22.00 Melipat Sarung, Menyelimuti Ibu & Anak di Hujan Malam, Berdiri di Tangga Pintu",
      archetypeId: "split-screen",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:terminal-clock-2200",
        "new:overhead-rack-folded-sarungs",
        "new:bus-door-stairs-rain-tickets",
        "kit:Figure(pak-tarno)",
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
        reason: "Peralihan dari kabin bus malam melaju menembus hujan menuju keheningan kabin kosong saat subuh sepi.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "night" },
          { at: Math.max(20, frame("S02_Rutinitas_JamSepuluh", "Selimuti") - times[1].startFrame), mood: "aha" },
          { at: Math.max(40, frame("S02_Rutinitas_JamSepuluh", "tangga") - times[1].startFrame), mood: "cold" },
        ],
        lights: [
          { x: 520, y: 430, radius: 280, color: "#FFE099", kind: "glow", source: "warm overhead cabin bulb above sarung rack and door seats" },
          { x: 430, y: 620, radius: 240, color: "#FFD76A", kind: "glow", source: "warm highlight as Pak Tarno hands sarung to mother and small child", on: [80, 320] },
        ],
        rays: [
          { x: 500, y: 420, angle: 86, length: 900, spread: 38, count: 4, color: "#FFE6A8", intensity: 0.34, source: "warm cabin light spilling onto door seats and rain-streaked doorway" },
        ],
        beats: [
          { at: Math.max(8, frame("S02_Rutinitas_JamSepuluh", "Selimuti") - times[1].startFrame), kind: "pulse", color: "#FFE296", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-road-night", k: 40 },
        { id: "roadside-trees-lamps", k: 4.5 },
        { id: "bus-cabin-shell", k: 1.3 },
        { id: "actors-cabin", k: 1.0 },
        { id: "foreground", k: 0.60 },
      ],
      ambient: ["terminal clock 22.00 ticks before departure", "diagonal night rain streaks pass bus windows", "fabric window curtains sway gently from door breeze", "roadside streetlamps glide past outside"],
      namedMoves: [
        {
          move: "truck",
          at: s02Keys[4].at,
          seconds: Number(((s02Keys[5].at - s02Keys[4].at) / FPS).toFixed(2)),
          beat: "kamera menyamping dari ibu dan anak berselimut sarung menuju Pak Tarno yang berdiri di tangga pintu berangin memegang karcis tipis",
        },
      ],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03KeraguanSubuhSepi.tsx",
      beat: "Babak 3 — Subuh Sepi, Kemeja Basah, Satu Sarung Robek & Memijat Lutut di Bangku Kosong",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:torn-sarung-wet-shirt-bench",
        "new:empty-cabin-dawn-drizzle",
        "kit:Figure(pak-tarno)",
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
        move: "lingkaran menutup tepat pada Pak Tarno dan sarung robek di bangku bus kosong lalu membuka ke lompatan 15 tahun",
      },
      lighting: {
        mood: [
          { at: 0, mood: "night" },
          { at: Math.max(15, frame("S03_Keraguan_SubuhSepi", "ragu") - times[2].startFrame), mood: "tension" },
        ],
        lights: [
          { x: 540, y: 420, radius: 220, color: "#E6B87A", kind: "glow", flicker: 0.08, source: "dim yellow ceiling bulb inside empty bus cabin over bench" },
          { x: 290, y: 610, radius: 250, color: "#7AA4D6", kind: "glow", source: "cold pre-dawn drizzle glow through rain-streaked bus windows" },
        ],
        rays: [
          { x: 290, y: 580, angle: 34, length: 920, spread: 26, count: 3, color: "#8FB6E0", intensity: 0.28, source: "cool pre-dawn glare across wet cabin glass" },
        ],
        beats: [
          { at: Math.max(8, frame("S03_Keraguan_SubuhSepi", "ragu") - times[2].startFrame), kind: "pulse", color: "#8FB6E0", length: 16 },
        ],
      },
      drift: 5,
      impacts: [],
      planes: [
        { id: "outside-road-night", k: 40 },
        { id: "roadside-trees-lamps", k: 4.5 },
        { id: "bus-cabin-shell", k: 1.3 },
        { id: "actors-cabin", k: 1.0 },
        { id: "foreground", k: 0.60 },
      ],
      ambient: ["fine pre-dawn rain streaks fall outside bus window", "water droplets slide down cabin glass", "dim ceiling bulb subtly flickers"],
      namedMoves: [
        {
          move: "dolly-zoom",
          at: s03Keys[2].at,
          seconds: Number(((s03Keys[3].at - s03Keys[2].at) / FPS).toFixed(2)),
          beat: "Pak Tarno tetap ukuran sementara lorong bangku kosong dan jendela gerimis di belakang membesar menekan",
        },
      ],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04LompatanNaikBus.tsx",
      beat: "Babak 4 — Kartu 15 Tahun & Pak Tarno Berambut Putih Naik Bus sebagai Penumpang Biasa",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:time-leap-card-15y",
        "new:morning-bus-door-stairs",
        "kit:Figure(pak-tarno-old)",
      ],
      light: "night",
      anchor: { x: 540, y: 820 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["spring-pop", "pulse-ripple", "puppet-sway"],
      cameraKeys: s04Keys,
      focusPulls: [],
      transition: {
        type: "light-leak",
        move: "sapuan cahaya pagi keemasan membawa langkah Pak Tarno di pintu bus menuju sambutan hangat kondektur muda",
      },
      lighting: {
        mood: [
          { at: 0, mood: "cold" },
          { at: Math.max(15, frame("S04_Lompatan_NaikBus", "naik") - times[3].startFrame), mood: "day" },
        ],
        lights: [
          { x: 540, y: 500, radius: 260, color: "#E6EFEF", kind: "glow", source: "clean calm morning daylight across bus terminal doorway" },
          { x: 240, y: 720, radius: 220, color: "#9CC4EB", kind: "glow", source: "cool early morning sunlight over bus boarding steps" },
        ],
        rays: [
          { x: 240, y: 700, angle: 30, length: 900, spread: 26, count: 3, color: "#D6E8F8", intensity: 0.28, source: "clean morning light entering wide bus doorway and windshield" },
        ],
        beats: [
          { at: Math.max(8, frame("S04_Lompatan_NaikBus", "biasa") - times[3].startFrame), kind: "flash", color: "#D8EEFF", length: 12 },
        ],
      },
      drift: 4,
      impacts: [],
      planes: [
        { id: "outside-morning-sky", k: 40 },
        { id: "outside-terminal-trees", k: 5.2 },
        { id: "new-bus-interior-wall", k: 1.8 },
        { id: "front-seat-sarung", k: 1.25 },
        { id: "actors-morning-bus", k: 1.0 },
        { id: "foreground", k: 0.64 },
      ],
      ambient: ["bus window curtain sways gently in morning breeze", "terminal trees sway softly outside"],
      namedMoves: [
        {
          move: "crane",
          at: s04Keys[2].at,
          seconds: Number(((s04Keys[3].at - s04Keys[2].at) / FPS).toFixed(2)),
          beat: "kamera turun vertikal dari kartu 15 tahun menuju Pak Tarno berambut putih yang melangkah naik tangga bus",
        },
      ],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05PayoffKursiDepan.tsx",
      beat: "Babak 5 — Kondektur Muda Menahan di Pintu, Kilas Anak Kecil & Kursi Depan Bersarung Bersih",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:front-seat-clean-folded-sarung",
        "new:memory-vignette-child-sarung",
        "kit:Figure(pak-tarno-old)",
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
          { at: Math.max(30, frame("S05_Payoff_KursiDepan", "depan") - times[4].startFrame), mood: "gold" },
        ],
        lights: [
          { x: 240, y: 470, radius: 380, color: "#FFDD8A", kind: "glow", source: "golden morning sun pouring through wide bus windshield" },
          { x: 540, y: 740, radius: 280, color: "#FFF2C8", kind: "glow", source: "warm sunlit glow over front bus seat and neatly folded clean sarung", on: [32, 420] },
        ],
        rays: [
          { x: 240, y: 470, angle: 28, length: 1360, spread: 38, count: 6, color: "#FFDD8A", intensity: 0.42, source: "golden morning rays sweeping across front seat, Pak Tarno, and young conductor" },
        ],
        beats: [
          { at: Math.max(8, frame("S05_Payoff_KursiDepan", "pintu") - times[4].startFrame), kind: "sweep", color: "#FFEAB0", length: 18 },
          { at: Math.max(12, frame("S05_Payoff_KursiDepan", "depan") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 20 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-morning-sky", k: 40 },
        { id: "outside-terminal-trees", k: 5.2 },
        { id: "new-bus-interior-wall", k: 1.8 },
        { id: "front-seat-sarung", k: 1.25 },
        { id: "actors-payoff", k: 1.0 },
        { id: "foreground", k: 0.64 },
      ],
      ambient: ["golden morning dust sparkles across front cabin", "cream window curtain drifts gently", "lush terminal trees sway softly outside windshield"],
      namedMoves: [
        {
          move: "land",
          at: s05Keys[4].at,
          seconds: Number(((s05Keys[5].at - s05Keys[4].at) / FPS).toFixed(2)),
          beat: "mendarat lebar membuka kabin depan bus terang keemasan saat Pak Tarno duduk di kursi paling depan dengan kain sarung bersih terlipat rapi",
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
