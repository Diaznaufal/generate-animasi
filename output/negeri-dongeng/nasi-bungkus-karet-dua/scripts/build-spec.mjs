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
    { id: "S01_Hook_DuaTumpukan", words: 26, first: "Di" },
    { id: "S02_Rutinitas_SubuhMeja", words: 33, first: "Tiap" },
    { id: "S03_Keraguan_DapurRedup", words: 18, first: "Suatu" },
    { id: "S04_Lompatan_PintuWarung", words: 14, first: "Lima" },
    { id: "S05_Payoff_EtalaseBaru", words: 29, first: "Esok" },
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

const s01Keys = withExtras("S01_Hook_DuaTumpukan", [
  ["start", 1, 0, 380, 858, 1.2, { ease: "glide" }],
  ["kuning", 1, 4, 405, 845, 1.36, { ease: "settle" }],
  ["merah", 1, 6, 685, 835, 1.32, { ease: "settle" }],
  ["telur", 1, 6, 650, 815, 1.46, { ease: "snap" }],
  ["kemudian", 1, 4, 605, 835, 1.36, { ease: "glide" }],
  ["tutup", 1, 10, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 850, 1.02, { ease: "glide" }],
]);

const s02Keys = withExtras("S02_Rutinitas_SubuhMeja", [
  ["start", 1, 0, 520, 850, 1.14, { ease: "glide" }],
  ["nasi", 1, 6, 495, 808, 1.36, { ease: "settle" }],
  ["lima", 1, 6, 560, 818, 1.24, { ease: "glide" }],
  ["Saat", 1, 2, 410, 822, 1.28, { ease: "whip" }],
  ["receh", 1, 4, 425, 832, 1.32, { ease: "glide" }],
  ["Ambil", 1, 2, 415, 832, 1.38, { ease: "settle" }],
  ["Modalnya", 1, 4, 680, 836, 1.26, { ease: "settle" }],
  ["pedagang", 1, 6, 605, 835, 1.34, { ease: "settle" }],
  ["heran", 1, 10, 535, 852, 1.08, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 1.04, { ease: "glide" }],
]);

const s03Keys = withExtras("S03_Keraguan_DapurRedup", [
  ["start", 1, 0, 540, 790, 1.08, { ease: "glide", lens: 1.0, roll: 0 }],
  ["dua", 1, 8, 540, 825, 1.26, { ease: "glide", lens: 1.0, roll: -1 }],
  ["merah", 1, 4, 515, 840, 1.36, { ease: "settle", lens: 1.0, roll: -2 }],
  ["ragu", 1, 8, 515, 840, 1.36, { ease: "glide", lens: 1.44, roll: -3 }],
  ["meneruskan", 1, 10, 548, 846, 1.22, { ease: "settle", lens: 1.2, roll: 0 }],
  ["end", 1, 0, 540, 846, 1.26, { ease: "glide", lens: 1.18, roll: 0 }],
]);

const s04Keys = withExtras("S04_Lompatan_PintuWarung", [
  ["start", 1, 0, 540, 675, 1.1, { ease: "snap" }],
  ["berlalu", 1, 8, 540, 685, 1.24, { ease: "settle" }],
  ["gemetar", 1, 2, 505, 695, 1.18, { ease: "glide" }],
  ["kayunya", 1, 10, 540, 900, 1.32, { ease: "settle" }],
  ["end", 1, 0, 540, 895, 1.28, { ease: "glide" }],
]);

const s05Keys = withExtras("S05_Payoff_EtalaseBaru", [
  ["start", 1, 0, 470, 845, 1.22, { ease: "glide" }],
  ["ramai", 1, 8, 520, 822, 1.4, { ease: "settle" }],
  ["etalase", 1, 8, 620, 830, 1.26, { ease: "settle" }],
  ["beras", 1, 8, 555, 828, 1.36, { ease: "settle" }],
  ["Dua", 1, 4, 550, 845, 1.24, { ease: "glide" }],
  ["meja", 1, 10, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 0.99, { ease: "glide" }],
]);

const cues = soundCues([
  // S01 (7 cues)
  ["dawn-warung-loop", 8, 0.05],
  ["page", frame("S01_Hook_DuaTumpukan", "bungkus") - 4, 0.25],
  ["whoosh", frame("S01_Hook_DuaTumpukan", "Karet") - 4, 0.15],
  ["pop", frame("S01_Hook_DuaTumpukan", "merah") - 2, 0.28],
  ["tap", frame("S01_Hook_DuaTumpukan", "telur") - 2, 0.27],
  ["ping", frame("S01_Hook_DuaTumpukan", "Lima") - 4, 0.26],
  ["whoosh", frame("S01_Hook_DuaTumpukan", "warungnya") - 4, 0.15],
  // S02 (9 cues)
  ["whoosh", times[1].startFrame + 2, 0.15],
  ["kitchen-steam-loop", times[1].startFrame + 10, 0.05],
  ["tick", frame("S02_Rutinitas_SubuhMeja", "empat") - 2, 0.26],
  ["clunk", frame("S02_Rutinitas_SubuhMeja", "nasi") - 2, 0.26],
  ["pop", frame("S02_Rutinitas_SubuhMeja", "lima") - 2, 0.28],
  ["whoosh", frame("S02_Rutinitas_SubuhMeja", "Saat") - 4, 0.17],
  ["coin", frame("S02_Rutinitas_SubuhMeja", "receh") - 2, 0.28],
  ["slide", frame("S02_Rutinitas_SubuhMeja", "geser") - 2, 0.16],
  ["clunk", frame("S02_Rutinitas_SubuhMeja", "menipis") - 2, 0.26],
  // S03 (4 cues)
  ["night-kitchen-loop", times[2].startFrame + 6, 0.04],
  ["page", frame("S03_Keraguan_DapurRedup", "beras") - 4, 0.25],
  ["tap", frame("S03_Keraguan_DapurRedup", "dua") - 2, 0.26],
  ["pulse", frame("S03_Keraguan_DapurRedup", "ragu"), 0.25],
  // S04 (6 cues)
  ["whoosh", times[3].startFrame - 6, 0.16],
  ["tick", frame("S04_Lompatan_PintuWarung", "Lima") + 2, 0.26],
  ["ding", frame("S04_Lompatan_PintuWarung", "berlalu") - 4, 0.31],
  ["quiet-dusk-loop", frame("S04_Lompatan_PintuWarung", "Tangan") + 2, 0.04],
  ["door-creak", frame("S04_Lompatan_PintuWarung", "menutup") - 4, 0.16],
  ["clunk", frame("S04_Lompatan_PintuWarung", "kayunya") - 2, 0.25],
  // S05 (8 cues)
  ["warm-swell", times[4].startFrame + 2, 0.17],
  ["morning-glow-loop", times[4].startFrame + 14, 0.05],
  ["footsteps-crowd", frame("S05_Payoff_EtalaseBaru", "ramai") - 6, 0.16],
  ["slide", frame("S05_Payoff_EtalaseBaru", "etalase") - 4, 0.17],
  ["clunk", frame("S05_Payoff_EtalaseBaru", "karung") - 2, 0.28],
  ["pop", frame("S05_Payoff_EtalaseBaru", "Dua") - 2, 0.29],
  ["sparkle", frame("S05_Payoff_EtalaseBaru", "meja"), 0.28],
  ["warm-swell", frame("S05_Payoff_EtalaseBaru", "tutup") - 12, 0.17],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Nasi Bungkus Karet Dua — Porsi Rahasia di Meja Warung Bu Marni",
  version: "1.0.0",
  channel: "negeri-dongeng",
  format: "kisah-hidup",
  staging: "stage-2d",
  composition: {
    id: "NasiBungkusKaretDua",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "NEGERI DONGENG",
    title: "Nasi Bungkus Karet Dua",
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
      { words: ["jam", "empat"], text: "04.00" },
      { words: ["dua", "karet"], text: "2 karet" },
      { words: ["lima", "bungkus"], text: "5 bungkus" },
      { words: ["tinggal", "dua"], text: "tinggal 2" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "warung-and-kitchen-walls", layers: ["plaster", "stucco"] },
      { target: "alley-and-kitchen-floor", layers: ["stone", "patches", "sand"] },
      { target: "counter-door-and-bench-wood", layers: ["wood", "woodV"] },
      { target: "curtain-rag-and-rice-sacks", layers: ["fabric"] },
      { target: "alley-pots-and-grass", layers: ["leaf", "grass", "grass2"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookDuaTumpukan.tsx",
      beat: "Babak 1 — Kontras Dua Tumpukan Nasi Bungkus & Lompatan Waktu",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:wooden-warung-counter",
        "new:nasi-bungkus-yellow-stack",
        "new:nasi-bungkus-double-red-egg",
        "kit:Figure(bu-marni)",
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
        reason: "Berpindah dari meja depan warung subuh ke dapur belakang saat Bu Marni menanak nasi jam 04.00.",
      },
      lighting: {
        mood: "day",
        lights: [
          { x: 740, y: 540, radius: 260, color: "#FFD98A", kind: "glow", source: "warm yellow bulb under Bu Marni wooden warung eaves" },
          { x: 330, y: 580, radius: 240, color: "#C8E0E8", kind: "glow", source: "soft dawn sky light across left counter pile" },
        ],
        rays: [
          { x: 740, y: 540, angle: 128, length: 940, spread: 32, count: 4, color: "#FFE8B0", intensity: 0.34, source: "early morning sun across warung nasi bungkus counter" },
        ],
        beats: [
          { at: Math.max(10, frame("S01_Hook_DuaTumpukan", "merah") - times[0].startFrame), kind: "sweep", color: "#FFE3A0", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "sky", k: 40 },
        { id: "far-kampung-roofs", k: 5.5 },
        { id: "mid-alley-stalls", k: 2.2 },
        { id: "warung-facade-counter", k: 1.25 },
        { id: "actors", k: 1.0 },
        { id: "foreground", k: 0.64 },
      ],
      ambient: ["dawn clouds drift slowly", "soft steam rises from warm rice", "door curtain sways lightly", "alley pot leaves sway"],
      namedMoves: [
        {
          move: "pull-back",
          at: s01Keys[4].at,
          seconds: Number(((s01Keys[5].at - s01Keys[4].at) / FPS).toFixed(2)),
          beat: "membuka keseluruhan depan warung kayu hangat di gang saat narasi melompat lima belas tahun",
        },
      ],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02RutinitasSubuhMeja.tsx",
      beat: "Babak 2 — Subuh Jam 04.00, Lima Bungkus Khusus & Menggeser ke Perantau",
      archetypeId: "split-screen",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:kitchen-wall-clock-0400",
        "new:steaming-rice-pot",
        "new:nasi-bungkus-double-red-egg",
        "new:coin-counting-drawer",
        "kit:Figure(bu-marni)",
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
        reason: "Peralihan waktu dari siang meredup di meja warung menuju malam sunyi di dapur saat harga beras naik.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "day" },
          { at: Math.max(20, frame("S02_Rutinitas_SubuhMeja", "Ambil") - times[1].startFrame), mood: "aha" },
          { at: Math.max(40, frame("S02_Rutinitas_SubuhMeja", "Modalnya") - times[1].startFrame), mood: "cold" },
        ],
        lights: [
          { x: 520, y: 430, radius: 280, color: "#FFE099", kind: "glow", source: "warm 04.00 kitchen bulb above steaming rice pot" },
          { x: 430, y: 620, radius: 240, color: "#FFD76A", kind: "glow", source: "warm counter glow as double red band packet slides to migrant", on: [150, 410] },
        ],
        rays: [
          { x: 260, y: 520, angle: 34, length: 940, spread: 34, count: 4, color: "#FFE8B0", intensity: 0.34, source: "early light streaming through kitchen and warung window" },
        ],
        beats: [
          { at: Math.max(8, frame("S02_Rutinitas_SubuhMeja", "Ambil") - times[1].startFrame), kind: "pulse", color: "#FFE296", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "outside-alley", k: 3.5 },
        { id: "kitchen-and-warung-wall", k: 1.25 },
        { id: "actors-routine", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["steaming wisps rise from aluminum rice pot", "wall clock 04.00 ticks", "kitchen curtain sways gently", "coins glint subtly on palm"],
      namedMoves: [
        {
          move: "truck",
          at: s02Keys[5].at,
          seconds: Number(((s02Keys[6].at - s02Keys[5].at) / FPS).toFixed(2)),
          beat: "kamera menyamping dari tangan perantau ke laci uang kayu tipis dan pedagang sebelah yang heran",
        },
      ],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03KeraguanDapurRedup.tsx",
      beat: "Babak 3 — Harga Beras Naik, Sisa Dua Telur & Karet Merah di Dapur Redup",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:price-note-egg-basket-two",
        "kit:Figure(bu-marni)",
      ],
      light: "night",
      anchor: { x: 540, y: 830 },
      cameraPreset: "focus-dive",
      objectMotionPresets: ["puppet-sway", "pulse-ripple"],
      cameraKeys: s03Keys,
      focusPulls: [],
      transition: {
        type: "iris",
        origin: [0.5, 0.56],
        durationInFrames: OVERLAP_IRIS,
        move: "lingkaran menutup tepat pada dua karet merah di genggaman Bu Marni lalu membuka ke lompatan 15 tahun",
      },
      lighting: {
        mood: [
          { at: 0, mood: "night" },
          { at: Math.max(15, frame("S03_Keraguan_DapurRedup", "ragu") - times[2].startFrame), mood: "tension" },
        ],
        lights: [
          { x: 540, y: 420, radius: 220, color: "#E6B87A", kind: "glow", flicker: 0.08, source: "dim yellow kitchen bulb over egg basket and red rubber bands" },
          { x: 290, y: 610, radius: 250, color: "#7AA4D6", kind: "glow", source: "cold blue night air through kitchen window" },
        ],
        rays: [
          { x: 290, y: 580, angle: 34, length: 920, spread: 26, count: 3, color: "#8FB6E0", intensity: 0.28, source: "cold night moonlight entering kitchen window" },
        ],
        beats: [
          { at: Math.max(8, frame("S03_Keraguan_DapurRedup", "ragu") - times[2].startFrame), kind: "pulse", color: "#8FB6E0", length: 16 },
        ],
      },
      drift: 5,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "outside-alley-wall", k: 3.5 },
        { id: "kitchen-wall-shelf", k: 1.25 },
        { id: "actors-kitchen", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["dust motes float in dim bulb cone", "kitchen bulb subtly flickers", "curtain barely moves in still night air"],
      namedMoves: [
        {
          move: "dolly-zoom",
          at: s03Keys[2].at,
          seconds: Number(((s03Keys[3].at - s03Keys[2].at) / FPS).toFixed(2)),
          beat: "Bu Marni dan dua karet merah tetap ukuran sementara jendela malam dapur membesar menekan",
        },
      ],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04LompatanPintuWarung.tsx",
      beat: "Babak 4 — Lompatan Waktu 15 Tahun & Menutup Pintu Kayu Warung",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:time-leap-card-15y",
        "kit:Figure(bu-marni-old)",
      ],
      light: "night",
      anchor: { x: 540, y: 820 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["spring-pop", "pulse-ripple", "puppet-sway"],
      cameraKeys: s04Keys,
      focusPulls: [],
      transition: {
        type: "light-leak",
        move: "sapuan cahaya pagi keemasan membawa pintu warung yang hampir tertutup menuju pagi ramai",
      },
      lighting: {
        mood: [
          { at: 0, mood: "cold" },
          { at: Math.max(15, frame("S04_Lompatan_PintuWarung", "menutup") - times[3].startFrame), mood: "night" },
        ],
        lights: [
          { x: 540, y: 520, radius: 240, color: "#D6C49A", kind: "glow", source: "soft fading bulb glow inside wooden warung doorway" },
          { x: 240, y: 740, radius: 220, color: "#7CA9DB", kind: "glow", source: "cool dusk alley sky outside closing door" },
        ],
        rays: [
          { x: 240, y: 720, angle: 30, length: 880, spread: 24, count: 3, color: "#9CC4EB", intensity: 0.26, source: "dusk light across empty warung counter" },
        ],
        beats: [
          { at: Math.max(8, frame("S04_Lompatan_PintuWarung", "pintu") - times[3].startFrame), kind: "flash", color: "#B8DBFF", length: 12 },
        ],
      },
      drift: 4,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "far-kampung-roofs", k: 5.5 },
        { id: "warung-cutaway-wall", k: 1.25 },
        { id: "actors-aged-warung", k: 1.0 },
        { id: "foreground", k: 0.64 },
      ],
      ambient: ["window curtain sways in evening air", "dust floats over empty counter", "aged hand trembles gently on wooden door"],
      namedMoves: [
        {
          move: "crane",
          at: s04Keys[2].at,
          seconds: Number(((s04Keys[3].at - s04Keys[2].at) / FPS).toFixed(2)),
          beat: "kamera turun vertikal dari kartu 15 tahun menuju Bu Marni berambut putih menutup pintu kayunya",
        },
      ],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05PayoffEtalaseBaru.tsx",
      beat: "Babak 5 — Depan Warung Ramai, Etalase Baru, Karung Beras & Dua Karet Merah",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:glass-display-case-rice-sacks",
        "new:nasi-bungkus-double-red-egg",
        "kit:Figure(bu-marni-old)",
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
          { at: Math.max(30, frame("S05_Payoff_EtalaseBaru", "Dua") - times[4].startFrame), mood: "gold" },
        ],
        lights: [
          { x: 240, y: 470, radius: 380, color: "#FFDD8A", kind: "glow", source: "golden morning sun pouring down the kampung alley" },
          { x: 540, y: 740, radius: 280, color: "#FFF2C8", kind: "glow", source: "warm golden highlight on new glass display case and two red bands", on: [32, 380] },
        ],
        rays: [
          { x: 240, y: 470, angle: 28, length: 1360, spread: 38, count: 6, color: "#FFDD8A", intensity: 0.42, source: "golden morning sun sweeping across new glass case and counter" },
        ],
        beats: [
          { at: Math.max(8, frame("S05_Payoff_EtalaseBaru", "ramai") - times[4].startFrame), kind: "sweep", color: "#FFEAB0", length: 18 },
          { at: Math.max(12, frame("S05_Payoff_EtalaseBaru", "Dua") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 20 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-sky", k: 40 },
        { id: "far-kampung-roofs", k: 5.5 },
        { id: "outside-alley-crowd", k: 2.2 },
        { id: "warung-renewed-facade", k: 1.25 },
        { id: "actors-payoff", k: 1.0 },
        { id: "foreground", k: 0.64 },
      ],
      ambient: ["golden morning dust sparkles across counter", "morning birds cross far sky", "alley pot leaves sway", "soft gleam on new glass display case"],
      namedMoves: [
        {
          move: "land",
          at: s05Keys[4].at,
          seconds: Number(((s05Keys[5].at - s05Keys[4].at) / FPS).toFixed(2)),
          beat: "mendarat lebar membuka seluruh warung keemasan dengan etalase baru dan dua karet merah di meja",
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
