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
    { id: "S01_Hook_DuaLoket", words: 26, first: "Di" },
    { id: "S02_Rutinitas_JamTujuh", words: 33, first: "Tiap" },
    { id: "S03_Keraguan_SoreSepi", words: 16, first: "Suatu" },
    { id: "S04_Lompatan_GedungBaru", words: 15, first: "Lima" },
    { id: "S05_Payoff_KotakKacamata", words: 30, first: "Petugas" },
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

const s01Keys = withExtras("S01_Hook_DuaLoket", [
  ["start", 1, 0, 385, 855, 1.14, { ease: "glide" }],
  ["kosong", 1, 4, 400, 842, 1.36, { ease: "settle" }],
  ["kacamata", 1, 6, 685, 830, 1.32, { ease: "settle" }],
  ["baca", 1, 8, 650, 818, 1.44, { ease: "snap" }],
  ["kemudian", 1, 4, 600, 835, 1.36, { ease: "glide" }],
  ["meja", 1, 10, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 850, 1.02, { ease: "glide" }],
]);

const s02Keys = withExtras("S02_Rutinitas_JamTujuh", [
  ["start", 1, 0, 520, 848, 1.12, { ease: "glide" }],
  ["kacamatanya", 1, 6, 495, 810, 1.36, { ease: "settle" }],
  ["Pakai", 1, 4, 560, 820, 1.24, { ease: "glide" }],
  ["menuntun", 1, 2, 410, 824, 1.22, { ease: "whip" }],
  ["fotokopi", 1, 4, 420, 834, 1.42, { ease: "settle" }],
  ["Antreannya", 1, 6, 680, 838, 1.26, { ease: "settle" }],
  ["sementara", 1, 4, 605, 840, 1.34, { ease: "settle" }],
  ["lewat", 1, 10, 535, 852, 1.08, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 1.04, { ease: "glide" }],
]);

const s03Keys = withExtras("S03_Keraguan_SoreSepi", [
  ["start", 1, 0, 540, 790, 1.06, { ease: "glide", lens: 1.0, roll: 0 }],
  ["retak", 1, 6, 540, 826, 1.28, { ease: "glide", lens: 1.0, roll: -1 }],
  ["amplop", 1, 2, 515, 840, 1.36, { ease: "settle", lens: 1.0, roll: -2 }],
  ["ragu", 1, 14, 515, 840, 1.36, { ease: "glide", lens: 1.44, roll: -3 }],
  ["meneruskan", 1, 18, 548, 846, 1.22, { ease: "settle", lens: 1.2, roll: 0 }],
  ["end", 1, 0, 540, 846, 1.26, { ease: "glide", lens: 1.18, roll: 0 }],
]);

const s04Keys = withExtras("S04_Lompatan_GedungBaru", [
  ["start", 1, 0, 540, 675, 1.1, { ease: "snap" }],
  ["berlalu", 1, 8, 540, 685, 1.24, { ease: "settle" }],
  ["memutih", 1, 2, 505, 695, 1.18, { ease: "glide" }],
  ["kacamata", 1, 10, 540, 895, 1.32, { ease: "settle" }],
  ["end", 1, 0, 540, 890, 1.28, { ease: "glide" }],
]);

const s05Keys = withExtras("S05_Payoff_KotakKacamata", [
  ["start", 1, 0, 470, 845, 1.18, { ease: "glide" }],
  ["kaca", 1, 8, 520, 822, 1.4, { ease: "settle" }],
  ["kecil", 1, 8, 620, 830, 1.26, { ease: "settle" }],
  ["Haris", 1, 8, 555, 828, 1.36, { ease: "settle" }],
  ["namanya", 1, 4, 550, 845, 1.24, { ease: "glide" }],
  ["meja", 1, 10, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 0.99, { ease: "glide" }],
]);

const cues = soundCues([
  // S01 (7 cues)
  ["office-morning-loop", 8, 0.05],
  ["page", frame("S01_Hook_DuaLoket", "menggeser") - 2, 0.27],
  ["whoosh", frame("S01_Hook_DuaLoket", "Loket", 2) - 4, 0.15],
  ["tap", frame("S01_Hook_DuaLoket", "dua") - 2, 0.27],
  ["pop", frame("S01_Hook_DuaLoket", "kacamata") - 2, 0.26],
  ["ping", frame("S01_Hook_DuaLoket", "Lima") - 4, 0.26],
  ["whoosh", frame("S01_Hook_DuaLoket", "tiap") - 4, 0.15],
  // S02 (9 cues)
  ["whoosh", times[1].startFrame + 2, 0.15],
  ["office-queue-loop", times[1].startFrame + 10, 0.06],
  ["tick", frame("S02_Rutinitas_JamTujuh", "tujuh") - 2, 0.27],
  ["cloth", frame("S02_Rutinitas_JamTujuh", "mengelap") - 2, 0.26],
  ["tap", frame("S02_Rutinitas_JamTujuh", "Pakai") - 2, 0.27],
  ["whoosh", frame("S02_Rutinitas_JamTujuh", "menuntun") - 4, 0.17],
  ["coin", frame("S02_Rutinitas_JamTujuh", "fotokopi") - 2, 0.28],
  ["photocopier-hum", frame("S02_Rutinitas_JamTujuh", "recehnya") - 4, 0.16],
  ["clunk", frame("S02_Rutinitas_JamTujuh", "makannya") - 2, 0.26],
  // S03 (4 cues)
  ["empty-dusk-loop", times[2].startFrame + 6, 0.04],
  ["knock", frame("S03_Keraguan_SoreSepi", "menumpuk") - 4, 0.26],
  ["crack", frame("S03_Keraguan_SoreSepi", "retak") - 2, 0.26],
  ["pulse", frame("S03_Keraguan_SoreSepi", "ragu"), 0.25],
  // S04 (6 cues)
  ["whoosh", times[3].startFrame - 6, 0.16],
  ["tick", frame("S04_Lompatan_GedungBaru", "Lima") + 2, 0.26],
  ["ding", frame("S04_Lompatan_GedungBaru", "berlalu") - 4, 0.31],
  ["new-hall-loop", frame("S04_Lompatan_GedungBaru", "Rambut") + 2, 0.05],
  ["ping", frame("S04_Lompatan_GedungBaru", "mengurus") - 2, 0.27],
  ["page", frame("S04_Lompatan_GedungBaru", "kacamata") - 4, 0.25],
  // S05 (8 cues)
  ["warm-swell", times[4].startFrame + 2, 0.17],
  ["golden-hall-loop", times[4].startFrame + 14, 0.05],
  ["glass-box-clink", frame("S05_Payoff_KotakKacamata", "menyodorkan") - 2, 0.31],
  ["pop", frame("S05_Payoff_KotakKacamata", "kaca") - 2, 0.26],
  ["ping", frame("S05_Payoff_KotakKacamata", "kecil") - 2, 0.28],
  ["glass-box-clink", frame("S05_Payoff_KotakKacamata", "kotak", 2) - 2, 0.32],
  ["ding", frame("S05_Payoff_KotakKacamata", "namanya") - 2, 0.30],
  ["sparkle", frame("S05_Payoff_KotakKacamata", "meja"), 0.29],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Kacamata Loket Kelurahan — Dua Kacamata Baca di Meja Pak Haris",
  version: "1.0.0",
  channel: "negeri-dongeng",
  format: "kisah-hidup",
  staging: "stage-2d",
  composition: {
    id: "KacamataLoketKelurahan",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "NEGERI DONGENG",
    title: "Kacamata Loket Kelurahan",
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
      { words: ["jam", "tujuh"], text: "07.00" },
      { words: ["dua", "kacamata"], text: "2 kacamata" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "kelurahan-hall-and-booth-walls", layers: ["plaster", "stucco"] },
      { target: "waiting-hall-and-booth-floor", layers: ["patches", "stone"] },
      { target: "loket-counter-shelves-and-benches", layers: ["wood", "woodV"] },
      { target: "office-window-curtain-and-lens-cloth", layers: ["fabric"] },
      { target: "courtyard-trees-and-potted-plants", layers: ["leaf", "grass"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookDuaLoket.tsx",
      beat: "Babak 1 — Kontras Loket Formulir Cepat vs Dua Kacamata Baca Pak Haris",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:loket-one-forms-counter",
        "new:loket-haris-glasses-counter",
        "kit:Figure(pak-haris)",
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
        reason: "Masuk dari lorong dua loket ruang pelayanan ke dalam bilik meja Pak Haris jam 07.00 pagi.",
      },
      lighting: {
        mood: "day",
        lights: [
          { x: 740, y: 540, radius: 280, color: "#FFE08A", kind: "glow", source: "warm hanging counter lamp above Pak Haris Loket 2" },
          { x: 260, y: 560, radius: 260, color: "#E8F2F6", kind: "glow", source: "morning daylight through kelurahan waiting hall window" },
        ],
        rays: [
          { x: 240, y: 460, angle: 34, length: 1080, spread: 34, count: 4, color: "#FFF0C8", intensity: 0.34, source: "slanted morning sunbeams entering hall window across loket counters" },
        ],
        beats: [
          { at: Math.max(10, frame("S01_Hook_DuaLoket", "kacamata") - times[0].startFrame), kind: "sweep", color: "#FFE3A0", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "outside-yard-trees", k: 5.0 },
        { id: "interior-back-wall", k: 2.0 },
        { id: "loket-counters", k: 1.25 },
        { id: "actors", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["morning dust motes drift in window rays", "office curtains sway lightly", "courtyard leaves sway outside window", "soft glint on two reading glasses"],
      namedMoves: [
        {
          move: "pull-back",
          at: s01Keys[4].at,
          seconds: Number(((s01Keys[5].at - s01Keys[4].at) / FPS).toFixed(2)),
          beat: "membuka keseluruhan ruang pelayanan kelurahan saat narasi melompat lima belas tahun",
        },
      ],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02RutinitasJamTujuh.tsx",
      beat: "Babak 2 — Jam 07.00 Mengelap Kacamata, Menuntun Warga Sepuh & Antrean Panjang",
      archetypeId: "split-screen",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:wall-clock-0700",
        "new:two-reading-glasses-cloth",
        "new:form-pen-coins-photocopier",
        "new:closed-lunch-box-queue",
        "kit:Figure(pak-haris)",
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
        reason: "Peralihan dari siang yang sibuk dan jam makan lewat menuju sore sepi di kantor yang kosong.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "day" },
          { at: Math.max(20, frame("S02_Rutinitas_JamTujuh", "Pakai") - times[1].startFrame), mood: "aha" },
          { at: Math.max(40, frame("S02_Rutinitas_JamTujuh", "Antreannya") - times[1].startFrame), mood: "cold" },
        ],
        lights: [
          { x: 520, y: 430, radius: 280, color: "#FFE099", kind: "glow", source: "warm 07.00 morning window and booth lamp over glasses" },
          { x: 430, y: 620, radius: 240, color: "#FFD76A", kind: "glow", source: "warm focus highlight as Pak Haris hands reading glasses through slot", on: [80, 320] },
        ],
        rays: [
          { x: 250, y: 500, angle: 32, length: 960, spread: 34, count: 4, color: "#FFF0C8", intensity: 0.34, source: "morning rays through office window onto desk and forms" },
        ],
        beats: [
          { at: Math.max(8, frame("S02_Rutinitas_JamTujuh", "Pakai") - times[1].startFrame), kind: "pulse", color: "#FFE296", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "outside-trees", k: 4.2 },
        { id: "booth-wall-clock", k: 1.3 },
        { id: "actors-routine", k: 1.0 },
        { id: "foreground", k: 0.60 },
      ],
      ambient: ["wall clock 07.00 ticks", "lens glint flashes gently while wiped", "window curtain sways softly", "photocopier scan bar sweeps"],
      namedMoves: [
        {
          move: "truck",
          at: s02Keys[4].at,
          seconds: Number(((s02Keys[5].at - s02Keys[4].at) / FPS).toFixed(2)),
          beat: "kamera menyamping dari meja formulir dan receh fotokopi menuju antrean panjang dan kotak bekal tertutup",
        },
      ],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03KeraguanSoreSepi.tsx",
      beat: "Babak 3 — Berkas Menumpuk, Gagang Kacamata Retak & Amplop Honor Tipis",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:cracked-glasses-tape-files",
        "new:thin-honor-envelope-desk",
        "kit:Figure(pak-haris)",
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
        move: "lingkaran menutup tepat pada kacamata baca retak di meja lalu membuka ke lompatan 15 tahun",
      },
      lighting: {
        mood: [
          { at: 0, mood: "night" },
          { at: Math.max(15, frame("S03_Keraguan_SoreSepi", "ragu") - times[2].startFrame), mood: "tension" },
        ],
        lights: [
          { x: 540, y: 420, radius: 220, color: "#E6B87A", kind: "glow", flicker: 0.08, source: "dim yellow desk lamp over file stacks and cracked glasses" },
          { x: 290, y: 610, radius: 250, color: "#7AA4D6", kind: "glow", source: "cold dusk light entering empty kelurahan office window" },
        ],
        rays: [
          { x: 290, y: 580, angle: 34, length: 920, spread: 26, count: 3, color: "#8FB6E0", intensity: 0.28, source: "cool evening dusk light across empty office" },
        ],
        beats: [
          { at: Math.max(8, frame("S03_Keraguan_SoreSepi", "ragu") - times[2].startFrame), kind: "pulse", color: "#8FB6E0", length: 16 },
        ],
      },
      drift: 5,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "outside-trees", k: 4.2 },
        { id: "booth-wall-clock", k: 1.3 },
        { id: "actors-desk", k: 1.0 },
        { id: "foreground", k: 0.60 },
      ],
      ambient: ["dust motes float slowly in dim lamp cone", "desk lamp subtly flickers", "curtain barely stirs in dusk air"],
      namedMoves: [
        {
          move: "dolly-zoom",
          at: s03Keys[2].at,
          seconds: Number(((s03Keys[3].at - s03Keys[2].at) / FPS).toFixed(2)),
          beat: "Pak Haris tetap ukuran sementara bilik kantor kosong dan jendela senja di belakang membesar menekan",
        },
      ],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04LompatanGedungBaru.tsx",
      beat: "Babak 4 — Kartu 15 Tahun & Pak Haris Berambut Putih Datang Tanpa Kacamata",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:time-leap-card-15y",
        "kit:Figure(pak-haris-old)",
      ],
      light: "night",
      anchor: { x: 540, y: 820 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["spring-pop", "pulse-ripple", "puppet-sway"],
      cameraKeys: s04Keys,
      focusPulls: [],
      transition: {
        type: "light-leak",
        move: "sapuan cahaya pagi keemasan membawa Pak Haris di depan loket baru menuju sambutan hangat petugas muda",
      },
      lighting: {
        mood: [
          { at: 0, mood: "cold" },
          { at: Math.max(15, frame("S04_Lompatan_GedungBaru", "datang") - times[3].startFrame), mood: "day" },
        ],
        lights: [
          { x: 540, y: 500, radius: 260, color: "#E6EFEF", kind: "glow", source: "clean daylight inside renovated kelurahan service hall" },
          { x: 240, y: 720, radius: 220, color: "#9CC4EB", kind: "glow", source: "cool crisp morning window glow behind waiting counter" },
        ],
        rays: [
          { x: 240, y: 700, angle: 30, length: 900, spread: 26, count: 3, color: "#D6E8F8", intensity: 0.28, source: "clean morning light entering wide renovated windows" },
        ],
        beats: [
          { at: Math.max(8, frame("S04_Lompatan_GedungBaru", "kacamata") - times[3].startFrame), kind: "flash", color: "#D8EEFF", length: 12 },
        ],
      },
      drift: 4,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "outside-yard", k: 5.2 },
        { id: "new-hall-wall", k: 2.0 },
        { id: "new-counters", k: 1.25 },
        { id: "actors-new", k: 1.0 },
        { id: "foreground", k: 0.64 },
      ],
      ambient: ["bright morning dust drifts across new hall", "courtyard trees sway softly outside wide window"],
      namedMoves: [
        {
          move: "crane",
          at: s04Keys[2].at,
          seconds: Number(((s04Keys[3].at - s04Keys[2].at) / FPS).toFixed(2)),
          beat: "kamera turun vertikal dari kartu 15 tahun menuju Pak Haris tua yang menyipitkan mata memegang formulir",
        },
      ],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05PayoffKotakKacamata.tsx",
      beat: "Babak 5 — Petugas Muda, Kilas Anak Kecil & Kotak Kacamata Loket Pak Haris di Tiap Meja",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:glass-box-haris-label",
        "kit:Figure(pak-haris-old)",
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
          { at: Math.max(30, frame("S05_Payoff_KotakKacamata", "namanya") - times[4].startFrame), mood: "gold" },
        ],
        lights: [
          { x: 240, y: 470, radius: 380, color: "#FFDD8A", kind: "glow", source: "golden morning sun pouring through wide windows of renovated kelurahan hall" },
          { x: 540, y: 740, radius: 280, color: "#FFF2C8", kind: "glow", source: "warm golden glint on Kacamata Loket Pak Haris glass boxes across counters", on: [32, 420] },
        ],
        rays: [
          { x: 240, y: 470, angle: 28, length: 1360, spread: 38, count: 6, color: "#FFDD8A", intensity: 0.42, source: "golden morning sun sweeping across every service desk and glass box" },
        ],
        beats: [
          { at: Math.max(8, frame("S05_Payoff_KotakKacamata", "menyodorkan") - times[4].startFrame), kind: "sweep", color: "#FFEAB0", length: 18 },
          { at: Math.max(12, frame("S05_Payoff_KotakKacamata", "namanya") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 20 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "outside-yard", k: 5.2 },
        { id: "new-hall-wall", k: 2.0 },
        { id: "new-counters", k: 1.25 },
        { id: "actors-payoff", k: 1.0 },
        { id: "foreground", k: 0.64 },
      ],
      ambient: ["golden morning dust sparkles across service hall", "glass reading-glasses boxes catch warm morning glint", "lush courtyard trees sway gently outside"],
      namedMoves: [
        {
          move: "land",
          at: s05Keys[4].at,
          seconds: Number(((s05Keys[5].at - s05Keys[4].at) / FPS).toFixed(2)),
          beat: "mendarat lebar membuka seluruh deretan meja layanan terang keemasan dengan kotak kacamata baca di tiap meja",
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
