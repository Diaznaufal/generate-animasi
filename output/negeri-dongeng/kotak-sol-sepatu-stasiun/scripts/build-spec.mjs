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
    { id: "S01_Hook_DuaLapak", words: 28, first: "Di" },
    { id: "S02_Rutinitas_JamEnam", words: 32, first: "Tiap" },
    { id: "S03_Keraguan_TerpalBocor", words: 16, first: "Suatu" },
    { id: "S04_Lompatan_KemasKotak", words: 14, first: "Sepuluh" },
    { id: "S05_Payoff_KunciKios", words: 29, first: "Seorang" },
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

const s01Keys = withExtras("S01_Hook_DuaLapak", [
  ["start", 1, 0, 385, 855, 1.14, { ease: "glide" }],
  ["tarif", 1, 4, 400, 842, 1.36, { ease: "settle" }],
  ["kaleng", 1, 6, 685, 830, 1.32, { ease: "settle" }],
  ["cadangannya", 1, 8, 650, 818, 1.44, { ease: "snap" }],
  ["kemudian", 1, 4, 600, 835, 1.36, { ease: "glide" }],
  ["tangannya", 1, 10, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 850, 1.02, { ease: "glide" }],
]);

const s02Keys = withExtras("S02_Rutinitas_JamEnam", [
  ["start", 1, 0, 520, 848, 1.12, { ease: "glide" }],
  ["terpal", 1, 6, 495, 810, 1.36, { ease: "settle" }],
  ["Duduk", 1, 4, 560, 820, 1.24, { ease: "glide" }],
  ["menjahit", 1, 2, 410, 824, 1.22, { ease: "whip" }],
  ["Jarinya", 1, -18, 420, 834, 1.42, { ease: "settle" }],
  ["kotak", 2, 4, 680, 838, 1.26, { ease: "settle" }],
  ["tipis", 1, 4, 595, 844, 1.24, { ease: "settle" }],
  ["tipis", 1, 28, 535, 852, 1.08, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 1.04, { ease: "glide" }],
]);

const s03Keys = withExtras("S03_Keraguan_TerpalBocor", [
  ["start", 1, 0, 540, 790, 1.06, { ease: "glide", lens: 1.0, roll: 0 }],
  ["patah", 1, 6, 540, 826, 1.28, { ease: "glide", lens: 1.0, roll: -1 }],
  ["kaku", 1, 2, 515, 840, 1.36, { ease: "settle", lens: 1.0, roll: -2 }],
  ["ragu", 1, 14, 515, 840, 1.36, { ease: "glide", lens: 1.44, roll: -3 }],
  ["meneruskan", 1, 18, 548, 846, 1.22, { ease: "settle", lens: 1.2, roll: 0 }],
  ["end", 1, 0, 540, 846, 1.26, { ease: "glide", lens: 1.18, roll: 0 }],
]);

const s04Keys = withExtras("S04_Lompatan_KemasKotak", [
  ["start", 1, 0, 540, 675, 1.1, { ease: "snap" }],
  ["berlalu", 1, 8, 540, 685, 1.24, { ease: "settle" }],
  ["memutih", 1, 2, 505, 695, 1.18, { ease: "glide" }],
  ["gerimis", 1, 10, 540, 895, 1.32, { ease: "settle" }],
  ["end", 1, 0, 540, 890, 1.28, { ease: "glide" }],
]);

const s05Keys = withExtras("S05_Payoff_KunciKios", [
  ["start", 1, 0, 470, 845, 1.18, { ease: "glide" }],
  ["payung", 1, 8, 520, 822, 1.4, { ease: "settle" }],
  ["lima", 1, 8, 620, 830, 1.26, { ease: "settle" }],
  ["wawancara", 1, 8, 555, 828, 1.36, { ease: "settle" }],
  ["kunci", 1, 4, 550, 845, 1.24, { ease: "glide" }],
  ["tangannya", 1, 10, 540, 855, 1.0, { ease: "settle" }],
  ["end", 1, 0, 540, 855, 0.99, { ease: "glide" }],
]);

const cues = soundCues([
  // S01 (7 cues)
  ["station-morning-loop", 8, 0.05],
  ["train-pass-distant", frame("S01_Hook_DuaLapak", "tarif") - 4, 0.16],
  ["whoosh", frame("S01_Hook_DuaLapak", "Pak") - 4, 0.15],
  ["clunk", frame("S01_Hook_DuaLapak", "satu") - 2, 0.27],
  ["tap", frame("S01_Hook_DuaLapak", "cadangannya") - 2, 0.26],
  ["ping", frame("S01_Hook_DuaLapak", "Sepuluh") - 4, 0.26],
  ["whoosh", frame("S01_Hook_DuaLapak", "kios") - 4, 0.15],
  // S02 (9 cues)
  ["whoosh", times[1].startFrame + 2, 0.15],
  ["tarp-workbench-loop", times[1].startFrame + 10, 0.05],
  ["tick", frame("S02_Rutinitas_JamEnam", "enam") - 2, 0.27],
  ["clunk", frame("S02_Rutinitas_JamEnam", "kayunya") - 2, 0.26],
  ["tap", frame("S02_Rutinitas_JamEnam", "Duduk") - 2, 0.27],
  ["whoosh", frame("S02_Rutinitas_JamEnam", "menjahit") - 4, 0.17],
  ["cloth", frame("S02_Rutinitas_JamEnam", "sepatu") - 2, 0.27],
  ["slide", frame("S02_Rutinitas_JamEnam", "menolak") - 2, 0.16],
  ["coin", frame("S02_Rutinitas_JamEnam", "recehnya") - 2, 0.26],
  // S03 (4 cues)
  ["rain-tarp-loop", times[2].startFrame + 6, 0.06],
  ["water", frame("S03_Keraguan_TerpalBocor", "bocor") - 2, 0.26],
  ["crack", frame("S03_Keraguan_TerpalBocor", "patah") - 2, 0.28],
  ["pulse", frame("S03_Keraguan_TerpalBocor", "ragu"), 0.25],
  // S04 (6 cues)
  ["whoosh", times[3].startFrame - 6, 0.16],
  ["tick", frame("S04_Lompatan_KemasKotak", "Sepuluh") + 2, 0.26],
  ["ding", frame("S04_Lompatan_KemasKotak", "berlalu") - 4, 0.31],
  ["morning-drizzle-loop", frame("S04_Lompatan_KemasKotak", "Rambut") + 2, 0.05],
  ["clunk", frame("S04_Lompatan_KemasKotak", "mengemasi") - 2, 0.27],
  ["cloth", frame("S04_Lompatan_KemasKotak", "gerimis") - 4, 0.25],
  // S05 (8 cues)
  ["warm-swell", times[4].startFrame + 2, 0.17],
  ["golden-kiosk-loop", times[4].startFrame + 14, 0.05],
  ["umbrella-open", frame("S05_Payoff_KunciKios", "payung") - 2, 0.28],
  ["pop", frame("S05_Payoff_KunciKios", "Dulu") - 2, 0.26],
  ["ping", frame("S05_Payoff_KunciKios", "lima") - 2, 0.28],
  ["tap", frame("S05_Payoff_KunciKios", "menuntunnya") - 2, 0.27],
  ["kiosk-keys", frame("S05_Payoff_KunciKios", "kunci") - 2, 0.31],
  ["sparkle", frame("S05_Payoff_KunciKios", "tangannya"), 0.29],
]);

const sfxLengths = soundFrames(PROJECT, cues, FPS);
sfxLengths.bed = Math.ceil(audioSeconds(path.join(PROJECT, "public/sfx/bed.mp3")) * FPS);

const productionSpec = {
  project: "Kotak Sol Sepatu Stasiun — Kotak Kaleng Kecil di Lapak Pak Maman",
  version: "1.0.0",
  channel: "negeri-dongeng",
  format: "kisah-hidup",
  staging: "stage-2d",
  composition: {
    id: "KotakSolSepatuStasiun",
    fps: FPS,
    width: 1080,
    height: 1920,
    totalDurationFrames: totalFrames,
  },
  cover: {
    badge: "NEGERI DONGENG",
    title: "Kotak Sol Sepatu Stasiun",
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
      { words: ["sepuluh", "tahun"], text: "10 tahun" },
      { words: ["jam", "enam"], text: "06.00" },
      { words: ["satu", "kaleng"], text: "1 kaleng" },
      { words: ["satu", "jarumnya"], text: "1 jarumnya" },
      { words: ["lima", "menit"], text: "5 menit" },
    ],
  },
  jokeBeats: [],
  texture: {
    kit: "motion-kit/cinema/Texture.tsx",
    paper: 0.4,
    line: 0.32,
    rough: false,
    surfaces: [
      { target: "station-gate-walls-and-kiosk-facade", layers: ["plaster", "stucco"] },
      { target: "station-sidewalk-tiles-curb-and-kiosk-paving", layers: ["patches", "stone"] },
      { target: "cobbler-wood-box-low-stool-price-board-and-kiosk-bench", layers: ["wood", "woodV"] },
      { target: "blue-stall-tarp-work-mat-and-kiosk-curtains", layers: ["fabric"] },
      { target: "station-sidewalk-trees-and-grass-tufts", layers: ["leaf", "grass"] },
    ],
  },
  scenes: [
    {
      ...times[0],
      componentPath: "src/scenes/S01HookDuaLapak.tsx",
      beat: "Babak 1 — Kontras Papan Tarif vs Satu Kaleng Cadangan & Kunci Kios Baru",
      archetypeId: "comparison",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:station-stall-priceboard",
        "new:maman-tarp-stall-tin-can",
        "kit:Figure(pak-maman)",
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
        reason: "Masuk dari perbandingan dua lapak sol di trotoar stasiun ke kolong terpal Pak Maman pukul 06.00.",
      },
      lighting: {
        mood: "day",
        lights: [
          { x: 740, y: 540, radius: 280, color: "#FFE08A", kind: "glow", source: "warm morning sun highlighting Pak Maman tarp stall and spare tin can" },
          { x: 260, y: 560, radius: 260, color: "#D6E8F8", kind: "glow", source: "crisp morning daylight over first stall price board" },
        ],
        rays: [
          { x: 740, y: 470, angle: 92, length: 920, spread: 38, count: 4, color: "#FFE08A", intensity: 0.34, source: "warm slanted morning sunlight falling over Pak Maman wooden cobbler box and tin can" },
        ],
        beats: [
          { at: Math.max(10, frame("S01_Hook_DuaLapak", "kaleng") - times[0].startFrame), kind: "sweep", color: "#FFE3A0", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-morning-sky", k: 40 },
        { id: "station-gate-far", k: 5.0 },
        { id: "station-wall-pillars", k: 2.0 },
        { id: "two-stalls-mid", k: 1.25 },
        { id: "actors-sidewalk", k: 1.0 },
        { id: "foreground", k: 0.62 },
      ],
      ambient: ["station edge trees sway in morning breeze", "distant commuter train glides behind gate", "fine morning dust motes drift in slanted sunlight"],
      namedMoves: [
        {
          move: "pull-back",
          at: s01Keys[4].at,
          seconds: Number(((s01Keys[5].at - s01Keys[4].at) / FPS).toFixed(2)),
          beat: "membuka keseluruhan trotoar depan stasiun pagi saat narasi melompat sepuluh tahun",
        },
      ],
    },
    {
      ...times[1],
      componentPath: "src/scenes/S02RutinitasJamEnam.tsx",
      beat: "Babak 2 — Jam 06.00 Buka Kotak Kayu, Menjahit Cepat Sepatu Pelamar Kerja & Kotak Receh Tipis",
      archetypeId: "split-screen",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:station-clock-0600",
        "new:cobbler-box-stitching-shoe",
        "new:bandaged-fingers-thin-coinbox",
        "kit:Figure(pak-maman)",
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
        reason: "Peralihan dari kesibukan pagi di bawah terpal biru menuju sore hujan sepi saat terpal mulai bocor.",
      },
      lighting: {
        mood: [
          { at: 0, mood: "day" },
          { at: Math.max(20, frame("S02_Rutinitas_JamEnam", "Duduk") - times[1].startFrame), mood: "aha" },
          { at: Math.max(40, frame("S02_Rutinitas_JamEnam", "kotak", 2) - times[1].startFrame), mood: "cold" },
        ],
        lights: [
          { x: 520, y: 430, radius: 280, color: "#FFE099", kind: "glow", source: "warm morning light under blue tarp above Pak Maman workbench" },
          { x: 430, y: 620, radius: 240, color: "#FFD76A", kind: "glow", source: "warm focus as Pak Maman invites job applicant and stitches torn shoe", on: [70, 310] },
        ],
        rays: [
          { x: 500, y: 420, angle: 86, length: 900, spread: 38, count: 4, color: "#FFE6A8", intensity: 0.34, source: "warm morning rays spilling beneath blue tarp across wooden tool box" },
        ],
        beats: [
          { at: Math.max(8, frame("S02_Rutinitas_JamEnam", "Duduk") - times[1].startFrame), kind: "pulse", color: "#FFE296", length: 16 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-station-street", k: 40 },
        { id: "station-clock-trees", k: 4.5 },
        { id: "tarp-canopy-frame", k: 1.3 },
        { id: "actors-workbench", k: 1.0 },
        { id: "foreground", k: 0.60 },
      ],
      ambient: ["station clock 06.00 ticks steadily in background", "blue tarp edge flutters lightly in morning breeze", "distant commuters pass along station gate"],
      namedMoves: [
        {
          move: "truck",
          at: s02Keys[4].at,
          seconds: Number(((s02Keys[5].at - s02Keys[4].at) / FPS).toFixed(2)),
          beat: "kamera menyamping dari aksi menjahit sepatu gratis menuju jari berplester dan kotak receh tipis",
        },
      ],
    },
    {
      ...times[2],
      componentPath: "src/scenes/S03KeraguanTerpalBocor.tsx",
      beat: "Babak 3 — Sore Hujan, Terpal Bocor, Satu Jarum Patah & Mengurut Jari Kaku",
      archetypeId: "close-up-detail",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:leaking-tarp-broken-needle",
        "new:rainy-sidewalk-single-bulb",
        "kit:Figure(pak-maman)",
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
        move: "lingkaran menutup tepat pada Pak Maman dan kotak kayu tuanya lalu membuka ke lompatan 10 tahun",
      },
      lighting: {
        mood: [
          { at: 0, mood: "night" },
          { at: Math.max(15, frame("S03_Keraguan_TerpalBocor", "ragu") - times[2].startFrame), mood: "tension" },
        ],
        lights: [
          { x: 540, y: 420, radius: 220, color: "#E6B87A", kind: "glow", flicker: 0.08, source: "dim yellow hanging bulb beneath leaking blue tarp" },
          { x: 290, y: 610, radius: 250, color: "#7AA4D6", kind: "glow", source: "cold rainy dusk glow across empty station sidewalk" },
        ],
        rays: [
          { x: 290, y: 580, angle: 34, length: 920, spread: 26, count: 3, color: "#8FB6E0", intensity: 0.28, source: "cool rainy streetlamp sheen over wet pavement and tarp" },
        ],
        beats: [
          { at: Math.max(8, frame("S03_Keraguan_TerpalBocor", "ragu") - times[2].startFrame), kind: "pulse", color: "#8FB6E0", length: 16 },
        ],
      },
      drift: 5,
      impacts: [],
      planes: [
        { id: "outside-station-street", k: 40 },
        { id: "station-clock-trees", k: 4.5 },
        { id: "tarp-canopy-frame", k: 1.3 },
        { id: "actors-workbench", k: 1.0 },
        { id: "foreground", k: 0.60 },
      ],
      ambient: ["diagonal afternoon rain streaks fall past tarp", "leaking water drops ripple inside plastic bucket", "dim hanging bulb subtly flickers"],
      namedMoves: [
        {
          move: "dolly-zoom",
          at: s03Keys[2].at,
          seconds: Number(((s03Keys[3].at - s03Keys[2].at) / FPS).toFixed(2)),
          beat: "Pak Maman tetap ukuran sementara hujan deras dan sudut terpal bocor di belakang membesar menekan",
        },
      ],
    },
    {
      ...times[3],
      componentPath: "src/scenes/S04LompatanKemasKotak.tsx",
      beat: "Babak 4 — Kartu 10 Tahun & Pak Maman Berambut Putih Mengemasi Kotak Kayunya saat Gerimis",
      archetypeId: "cutaway",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "room-module-basic",
        "new:time-leap-card-10y",
        "new:aging-cobbler-packing-box",
        "kit:Figure(pak-maman-old)",
      ],
      light: "night",
      anchor: { x: 540, y: 820 },
      cameraPreset: "parallax-2-5d",
      objectMotionPresets: ["spring-pop", "pulse-ripple", "puppet-sway"],
      cameraKeys: s04Keys,
      focusPulls: [],
      transition: {
        type: "light-leak",
        move: "sapuan cahaya pagi keemasan membawa Pak Maman dari gerimis trotoar menuju payung yang menaunginya",
      },
      lighting: {
        mood: [
          { at: 0, mood: "cold" },
          { at: Math.max(15, frame("S04_Lompatan_KemasKotak", "mengemasi") - times[3].startFrame), mood: "day" },
        ],
        lights: [
          { x: 540, y: 500, radius: 260, color: "#E6EFEF", kind: "glow", source: "clearing morning daylight over station sidewalk" },
          { x: 240, y: 720, radius: 220, color: "#9CC4EB", kind: "glow", source: "cool light drizzle sheen over wooden cobbler box" },
        ],
        rays: [
          { x: 240, y: 700, angle: 30, length: 900, spread: 26, count: 3, color: "#D6E8F8", intensity: 0.28, source: "clearing morning light breaking across station sidewalk" },
        ],
        beats: [
          { at: Math.max(8, frame("S04_Lompatan_KemasKotak", "gerimis") - times[3].startFrame), kind: "flash", color: "#D8EEFF", length: 12 },
        ],
      },
      drift: 4,
      impacts: [],
      planes: [
        { id: "outside-station-street", k: 40 },
        { id: "station-clock-trees", k: 5.2 },
        { id: "tarp-canopy-frame", k: 1.8 },
        { id: "actors-workbench", k: 1.0 },
        { id: "foreground", k: 0.64 },
      ],
      ambient: ["light morning drizzle tapers off over sidewalk", "faded blue tarp edge sways gently in morning air"],
      namedMoves: [
        {
          move: "crane",
          at: s04Keys[2].at,
          seconds: Number(((s04Keys[3].at - s04Keys[2].at) / FPS).toFixed(2)),
          beat: "kamera turun vertikal dari kartu 10 tahun menuju Pak Maman berambut putih yang mengemasi kotak kayunya",
        },
      ],
    },
    {
      ...times[4],
      componentPath: "src/scenes/S05PayoffKunciKios.tsx",
      beat: "Babak 5 — Pria Berkemeja Rapi Membawa Payung, Kilas 5 Menit Wawancara & Kunci Kios Baru",
      archetypeId: "establishing-shot",
      rendererRequirements: ["svg", "html-css"],
      assetIds: [
        "building-shell-basic",
        "new:permanent-cobbler-kiosk-key",
        "new:memory-vignette-5min-shoe",
        "kit:Figure(pak-maman-old)",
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
          { at: Math.max(30, frame("S05_Payoff_KunciKios", "kunci") - times[4].startFrame), mood: "gold" },
        ],
        lights: [
          { x: 240, y: 470, radius: 380, color: "#FFDD8A", kind: "glow", source: "golden morning sun pouring over station exit and new kiosk roof" },
          { x: 540, y: 740, radius: 280, color: "#FFF2C8", kind: "glow", source: "warm sunlit gleam on brass kiosk keys handed to Pak Maman", on: [32, 420] },
        ],
        rays: [
          { x: 240, y: 470, angle: 28, length: 1360, spread: 38, count: 6, color: "#FFDD8A", intensity: 0.42, source: "golden morning rays sweeping across permanent kiosk, Pak Maman, and returning customers" },
        ],
        beats: [
          { at: Math.max(8, frame("S05_Payoff_KunciKios", "payung") - times[4].startFrame), kind: "sweep", color: "#FFEAB0", length: 18 },
          { at: Math.max(12, frame("S05_Payoff_KunciKios", "kunci") - times[4].startFrame), kind: "pulse", color: "#FFDD8A", length: 20 },
        ],
      },
      drift: 3,
      impacts: [],
      planes: [
        { id: "outside-golden-sky", k: 40 },
        { id: "station-exit-trees", k: 5.2 },
        { id: "permanent-kiosk-facade", k: 1.6 },
        { id: "actors-payoff", k: 1.0 },
        { id: "foreground", k: 0.64 },
      ],
      ambient: ["golden morning motes shimmer across kiosk front", "fresh wet leaves sway gently beside station exit", "occasional raindrop falls cleanly from tiled kiosk eaves"],
      namedMoves: [
        {
          move: "land",
          at: s05Keys[4].at,
          seconds: Number(((s05Keys[5].at - s05Keys[4].at) / FPS).toFixed(2)),
          beat: "mendarat lebar membuka kios beratap permanen bermandi cahaya pagi keemasan saat kunci kios baru berpindah ke tangan Pak Maman",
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
