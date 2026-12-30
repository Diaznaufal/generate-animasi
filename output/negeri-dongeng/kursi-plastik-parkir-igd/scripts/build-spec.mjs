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
    { id: "S01_Hook_DuaPos", words: 28, first: "Di" },
    { id: "S02_Rutinitas_JamDua", words: 31, first: "Tiap" },
    { id: "S03_Keraguan_Gerimis", words: 16, first: "Suatu" },
    { id: "S04_Lompatan_RuangRawat", words: 15, first: "Lima" },
    { id: "S05_Payoff_KursiTerisi", words: 30, first: "Pagi" },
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

const s01Keys = withExtras("S01_Hook_DuaPos", [
  ["start", 1, 0, 385, 855, 1.14, { ease: "glide" }],
  ["palang", 1, 4, 400, 842, 1.36, { ease: "settle" }],
  ["merah", 1, 6, 685, 830, 1.32, { ease: "settle" }],
  ["panas", 1, 8, 650, 818, 1.44, { ease: "snap" }],
  ["kemudian", 1, 4, 600, 835, 1.36, { ease: "glide" }],
  ["kosong", 1, 10, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 850, 1.02, { ease: "glide" }],
]);

const s02Keys = withExtras("S02_Rutinitas_JamDua", [
  ["start", 1, 0, 520, 848, 1.12, { ease: "glide" }],
  ["trotoar", 1, 6, 495, 810, 1.36, { ease: "settle" }],
  ["Duduk", 1, 4, 560, 820, 1.24, { ease: "glide" }],
  ["menuang", 1, 2, 410, 824, 1.22, { ease: "whip" }],
  ["pasien", 1, 4, 420, 834, 1.42, { ease: "settle" }],
  ["mengikhlaskan", 1, 6, 680, 838, 1.26, { ease: "settle" }],
  ["saat", 1, 4, 605, 840, 1.34, { ease: "settle" }],
  ["obat", 1, 10, 535, 852, 1.08, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 1.04, { ease: "glide" }],
]);

const s03Keys = withExtras("S03_Keraguan_Gerimis", [
  ["start", 1, 0, 540, 790, 1.06, { ease: "glide", lens: 1.0, roll: 0 }],
  ["retak", 1, 6, 540, 826, 1.28, { ease: "glide", lens: 1.0, roll: -1 }],
  ["laci", 1, 2, 515, 840, 1.36, { ease: "settle", lens: 1.0, roll: -2 }],
  ["ragu", 1, 14, 515, 840, 1.36, { ease: "glide", lens: 1.44, roll: -3 }],
  ["meneruskan", 1, 18, 548, 846, 1.22, { ease: "settle", lens: 1.2, roll: 0 }],
  ["end", 1, 0, 540, 846, 1.26, { ease: "glide", lens: 1.18, roll: 0 }],
]);

const s04Keys = withExtras("S04_Lompatan_RuangRawat", [
  ["start", 1, 0, 540, 675, 1.1, { ease: "snap" }],
  ["berlalu", 1, 8, 540, 685, 1.24, { ease: "settle" }],
  ["memutih", 1, 2, 505, 695, 1.18, { ease: "glide" }],
  ["sakit", 1, 10, 540, 895, 1.32, { ease: "settle" }],
  ["end", 1, 0, 540, 890, 1.28, { ease: "glide" }],
]);

const s05Keys = withExtras("S05_Payoff_KursiTerisi", [
  ["start", 1, 0, 470, 845, 1.18, { ease: "glide" }],
  ["hangat", 1, 8, 520, 822, 1.4, { ease: "settle" }],
  ["kecil", 1, 8, 620, 830, 1.26, { ease: "settle" }],
  ["merahnya", 1, 8, 555, 828, 1.36, { ease: "settle" }],
  ["bergantian", 1, 4, 550, 845, 1.24, { ease: "glide" }],
  ["kosong", 1, 10, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 0.99, { ease: "glide" }],
]);

const cues = soundCues([
  // S01 (7 cues)
  ["parking-night-loop", 8, 0.05],
  ["clunk", frame("S01_Hook_DuaPos", "palang") - 2, 0.27],
  ["whoosh", frame("S01_Hook_DuaPos", "Pos", 2) - 4, 0.15],
  ["slide", frame("S01_Hook_DuaPos", "enam") - 2, 0.27],
  ["tap", frame("S01_Hook_DuaPos", "termos") - 2, 0.26],
  ["ping", frame("S01_Hook_DuaPos", "Lima") - 4, 0.26],
  ["whoosh", frame("S01_Hook_DuaPos", "ranjangnya") - 4, 0.15],
  // S02 (9 cues)
  ["whoosh", times[1].startFrame + 2, 0.15],
  ["booth-midnight-loop", times[1].startFrame + 10, 0.06],
  ["tick", frame("S02_Rutinitas_JamDua", "dua") - 2, 0.27],
  ["slide", frame("S02_Rutinitas_JamDua", "trotoar") - 2, 0.26],
  ["tap", frame("S02_Rutinitas_JamDua", "Duduk") - 2, 0.27],
  ["whoosh", frame("S02_Rutinitas_JamDua", "menuang") - 4, 0.17],
  ["thermos-pour", frame("S02_Rutinitas_JamDua", "hangat") - 4, 0.16],
  ["cloth", frame("S02_Rutinitas_JamDua", "ongkos") - 2, 0.26],
  ["coin", frame("S02_Rutinitas_JamDua", "obat") - 2, 0.26],
  // S03 (4 cues)
  ["drizzle-dusk-loop", times[2].startFrame + 6, 0.05],
  ["rain", frame("S03_Keraguan_Gerimis", "basah") - 4, 0.15],
  ["crack", frame("S03_Keraguan_Gerimis", "retak") - 2, 0.26],
  ["pulse", frame("S03_Keraguan_Gerimis", "ragu"), 0.25],
  // S04 (6 cues)
  ["whoosh", times[3].startFrame - 6, 0.16],
  ["tick", frame("S04_Lompatan_RuangRawat", "Lima") + 2, 0.26],
  ["ding", frame("S04_Lompatan_RuangRawat", "berlalu") - 4, 0.31],
  ["ward-morning-loop", frame("S04_Lompatan_RuangRawat", "Rambut") + 2, 0.05],
  ["cloth", frame("S04_Lompatan_RuangRawat", "dirawat") - 2, 0.25],
  ["ping", frame("S04_Lompatan_RuangRawat", "sakit") - 4, 0.25],
  // S05 (8 cues)
  ["warm-swell", times[4].startFrame + 2, 0.17],
  ["golden-ward-loop", times[4].startFrame + 14, 0.05],
  ["clunk", frame("S05_Payoff_KursiTerisi", "termos") - 2, 0.28],
  ["pop", frame("S05_Payoff_KursiTerisi", "hangat") - 2, 0.26],
  ["ping", frame("S05_Payoff_KursiTerisi", "kecil") - 2, 0.28],
  ["tap", frame("S05_Payoff_KursiTerisi", "Warga") - 2, 0.27],
  ["ding", frame("S05_Payoff_KursiTerisi", "bergantian") - 2, 0.30],
  ["sparkle", frame("S05_Payoff_KursiTerisi", "kosong"), 0.29],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Kursi Plastik Parkir IGD — Enam Kursi Merah di Depan Pos Pak Soleh",
  version: "1.0.0",
  channel: "negeri-dongeng",
  format: "kisah-hidup",
  staging: "stage-2d",
  composition: {
    id: "KursiPlastikParkirIgd",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "NEGERI DONGENG",
    title: "Kursi Plastik Parkir IGD",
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
      { words: ["jam", "dua"], text: "02.00" },
      { words: ["enam", "kursi"], text: "6 kursi" },
      { words: ["satu", "kursinya"], text: "1 kursinya" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "hospital-facade-yard-and-ward-walls", layers: ["plaster", "stucco"] },
      { target: "parking-asphalt-curb-and-ward-floor", layers: ["patches", "stone"] },
      { target: "wooden-parking-booth-counter-and-nightstand", layers: ["wood", "woodV"] },
      { target: "booth-and-hospital-ward-curtains", layers: ["fabric"] },
      { target: "hospital-courtyard-trees-and-potted-plants", layers: ["leaf", "grass"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookDuaPos.tsx",
      beat: "Babak 1 — Kontras Pos Palang Biasa vs Enam Kursi Merah & Termos Pak Soleh",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:pos-one-barrier-booth",
        "new:pos-soleh-six-red-chairs-thermos",
        "kit:Figure(pak-soleh)",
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
        reason: "Masuk dari perbandingan dua pos parkir malam ke dalam pos kayu Pak Soleh pukul 02.00 pagi.",
      },
      lighting: {
        mood: "night",
        lights: [
          { x: 740, y: 540, radius: 280, color: "#FFE08A", kind: "glow", source: "warm yellow bulb hanging above Pak Soleh wooden booth and six red chairs" },
          { x: 260, y: 560, radius: 260, color: "#9CC4EB", kind: "glow", source: "cool parking lot lamp above Pos 1 barrier gate" },
        ],
        rays: [
          { x: 740, y: 470, angle: 92, length: 920, spread: 38, count: 4, color: "#FFE08A", intensity: 0.34, source: "warm booth bulb cone illuminating six red plastic chairs and thermos" },
        ],
        beats: [
          { at: Math.max(10, frame("S01_Hook_DuaPos", "merah") - times[0].startFrame), kind: "sweep", color: "#FFE3A0", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-night-sky", k: 40 },
        { id: "hospital-igd-facade", k: 5.0 },
        { id: "parking-yard-wall", k: 2.0 },
        { id: "two-booths-props", k: 1.25 },
        { id: "actors-parking", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["soft warm glow from distant IGD sign", "tiny night moths circle yellow booth bulb", "courtyard trees sway in night breeze", "gentle steam rises from thermos"],
      namedMoves: [
        {
          move: "pull-back",
          at: s01Keys[4].at,
          seconds: Number(((s01Keys[5].at - s01Keys[4].at) / FPS).toFixed(2)),
          beat: "membuka keseluruhan pelataran parkir malam depan IGD saat narasi melompat lima belas tahun",
        },
      ],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02RutinitasJamDua.tsx",
      beat: "Babak 2 — Jam 02.00 Menata Kursi di Trotoar, Menuang Air Hangat & Mengikhlaskan Ongkos Parkir",
      archetypeId: "split-screen",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:wall-clock-0200",
        "new:red-chairs-thermos-pour",
        "new:pharmacy-bag-ticket-hand",
        "kit:Figure(pak-soleh)",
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
        reason: "Peralihan dari kesibukan malam membantu keluarga pasien menuju keheningan gerimis dini hari di dalam pos.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "night" },
          { at: Math.max(20, frame("S02_Rutinitas_JamDua", "Duduk") - times[1].startFrame), mood: "aha" },
          { at: Math.max(40, frame("S02_Rutinitas_JamDua", "mengikhlaskan") - times[1].startFrame), mood: "cold" },
        ],
        lights: [
          { x: 520, y: 430, radius: 280, color: "#FFE099", kind: "glow", source: "warm 02.00 wooden booth bulb over sidewalk chairs and thermos" },
          { x: 430, y: 620, radius: 240, color: "#FFD76A", kind: "glow", source: "warm highlight as Pak Soleh pours hot water for mother and child", on: [80, 320] },
        ],
        rays: [
          { x: 500, y: 420, angle: 86, length: 900, spread: 38, count: 4, color: "#FFE6A8", intensity: 0.34, source: "warm booth light spilling onto sidewalk curb and steaming cup" },
        ],
        beats: [
          { at: Math.max(8, frame("S02_Rutinitas_JamDua", "Duduk") - times[1].startFrame), kind: "pulse", color: "#FFE296", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-night-sky", k: 40 },
        { id: "distant-igd-glow", k: 4.2 },
        { id: "booth-interior-wall", k: 1.3 },
        { id: "actors-routine", k: 1.0 },
        { id: "foreground", k: 0.60 },
      ],
      ambient: ["wall clock 02.00 ticks", "warm steam drifts from paper cup", "small booth curtain sways softly", "distant IGD canopy glows gently"],
      namedMoves: [
        {
          move: "truck",
          at: s02Keys[4].at,
          seconds: Number(((s02Keys[5].at - s02Keys[4].at) / FPS).toFixed(2)),
          beat: "kamera menyamping dari tuangan air hangat menuju ayah pasien berkantong obat saat Pak Soleh menolak pelan ongkos parkir",
        },
      ],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03KeraguanGerimis.tsx",
      beat: "Babak 3 — Malam Gerimis, Rompi Basah, Satu Kursi Retak & Laci Receh Tipis",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:wet-vest-cracked-chair-rain",
        "new:thin-coin-drawer-booth",
        "kit:Figure(pak-soleh)",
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
        move: "lingkaran menutup tepat pada Pak Soleh dan laci receh di pos parkir lalu membuka ke lompatan 15 tahun",
      },
      lighting: {
        mood: [
          { at: 0, mood: "night" },
          { at: Math.max(15, frame("S03_Keraguan_Gerimis", "ragu") - times[2].startFrame), mood: "tension" },
        ],
        lights: [
          { x: 540, y: 420, radius: 220, color: "#E6B87A", kind: "glow", flicker: 0.08, source: "dim yellow hanging bulb inside wooden booth over coin drawer" },
          { x: 290, y: 610, radius: 250, color: "#7AA4D6", kind: "glow", source: "cold pre-dawn drizzle glow through rain-streaked booth window" },
        ],
        rays: [
          { x: 290, y: 580, angle: 34, length: 920, spread: 26, count: 3, color: "#8FB6E0", intensity: 0.28, source: "cool drizzle night glare across wet booth glass" },
        ],
        beats: [
          { at: Math.max(8, frame("S03_Keraguan_Gerimis", "ragu") - times[2].startFrame), kind: "pulse", color: "#8FB6E0", length: 16 },
        ],
      },
      drift: 5,
      impacts: [],
      planes: [
        { id: "outside-night-sky", k: 40 },
        { id: "distant-igd-glow", k: 4.2 },
        { id: "booth-interior-wall", k: 1.3 },
        { id: "actors-booth", k: 1.0 },
        { id: "foreground", k: 0.60 },
      ],
      ambient: ["fine rain streaks fall outside window", "water drops drip slowly from wet vest", "booth bulb subtly flickers"],
      namedMoves: [
        {
          move: "dolly-zoom",
          at: s03Keys[2].at,
          seconds: Number(((s03Keys[3].at - s03Keys[2].at) / FPS).toFixed(2)),
          beat: "Pak Soleh tetap ukuran sementara dinding pos sempit dan jendela gerimis di belakang membesar menekan",
        },
      ],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04LompatanRuangRawat.tsx",
      beat: "Babak 4 — Kartu 15 Tahun & Pak Soleh Berambut Putih Dirawat Sendirian",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:time-leap-card-15y",
        "new:hospital-ward-bed-empty-chair",
        "kit:Figure(pak-soleh-old)",
      ],
      light: "night",
      anchor: { x: 540, y: 820 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["spring-pop", "pulse-ripple", "puppet-sway"],
      cameraKeys: s04Keys,
      focusPulls: [],
      transition: {
        type: "light-leak",
        move: "sapuan cahaya pagi keemasan membawa ruang rawat yang sepi menuju kedatangan perawat muda membawa termos hangat",
      },
      lighting: {
        mood: [
          { at: 0, mood: "cold" },
          { at: Math.max(15, frame("S04_Lompatan_RuangRawat", "dirawat") - times[3].startFrame), mood: "day" },
        ],
        lights: [
          { x: 540, y: 500, radius: 260, color: "#E6EFEF", kind: "glow", source: "clean calm morning daylight inside hospital ward" },
          { x: 240, y: 720, radius: 220, color: "#9CC4EB", kind: "glow", source: "cool early morning window light beside empty visitor chair" },
        ],
        rays: [
          { x: 240, y: 700, angle: 30, length: 900, spread: 26, count: 3, color: "#D6E8F8", intensity: 0.28, source: "clean morning light entering wide hospital ward window" },
        ],
        beats: [
          { at: Math.max(8, frame("S04_Lompatan_RuangRawat", "sakit") - times[3].startFrame), kind: "flash", color: "#D8EEFF", length: 12 },
        ],
      },
      drift: 4,
      impacts: [],
      planes: [
        { id: "outside-morning-sky", k: 40 },
        { id: "outside-trees-yard", k: 5.2 },
        { id: "ward-back-wall", k: 2.0 },
        { id: "ward-bed-furniture", k: 1.25 },
        { id: "actors-ward", k: 1.0 },
        { id: "foreground", k: 0.64 },
      ],
      ambient: ["ward window curtain sways gently in morning breeze", "courtyard trees sway softly outside window"],
      namedMoves: [
        {
          move: "crane",
          at: s04Keys[2].at,
          seconds: Number(((s04Keys[3].at - s04Keys[2].at) / FPS).toFixed(2)),
          beat: "kamera turun vertikal dari kartu 15 tahun menuju Pak Soleh berambut putih yang terbaring tenang di samping kursi kosong",
        },
      ],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05PayoffKursiTerisi.tsx",
      beat: "Babak 5 — Perawat Muda Membawa Termos, Kilas Anak Kecil & Kursi Samping Ranjang Tak Pernah Kosong",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:ward-thermos-warm-cup",
        "new:ward-visitors-full-chair",
        "kit:Figure(pak-soleh-old)",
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
          { at: Math.max(30, frame("S05_Payoff_KursiTerisi", "bergantian") - times[4].startFrame), mood: "gold" },
        ],
        lights: [
          { x: 240, y: 470, radius: 380, color: "#FFDD8A", kind: "glow", source: "golden morning sun pouring through wide hospital ward window" },
          { x: 540, y: 740, radius: 280, color: "#FFF2C8", kind: "glow", source: "warm sunlit glow around thermos and filled bedside chair", on: [32, 420] },
        ],
        rays: [
          { x: 240, y: 470, angle: 28, length: 1360, spread: 38, count: 6, color: "#FFDD8A", intensity: 0.42, source: "golden morning rays sweeping across Pak Soleh bed, nurse, and visitors" },
        ],
        beats: [
          { at: Math.max(8, frame("S05_Payoff_KursiTerisi", "termos") - times[4].startFrame), kind: "sweep", color: "#FFEAB0", length: 18 },
          { at: Math.max(12, frame("S05_Payoff_KursiTerisi", "bergantian") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 20 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-morning-sky", k: 40 },
        { id: "outside-trees-yard", k: 5.2 },
        { id: "ward-back-wall", k: 2.0 },
        { id: "ward-bed-furniture", k: 1.25 },
        { id: "actors-payoff", k: 1.0 },
        { id: "foreground", k: 0.64 },
      ],
      ambient: ["golden morning dust sparkles across ward", "soft steam rises from warm cup on nightstand", "lush courtyard trees sway gently outside"],
      namedMoves: [
        {
          move: "land",
          at: s05Keys[4].at,
          seconds: Number(((s05Keys[5].at - s05Keys[4].at) / FPS).toFixed(2)),
          beat: "mendarat lebar membuka ruang rawat terang keemasan saat warga datang bergantian mengisi kursi di samping ranjang Pak Soleh",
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
