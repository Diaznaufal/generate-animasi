# Storyboard: Jembatan Ampera Palembang — Jembatan Raksasa yang Dulunya Bisa Terangkat

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `stage-2d` (`motion-kit/cinema/Cinema.tsx`, `DepthStage.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) `storybook-paper` aktif di semua set + 5–6 bidang `DepthStage`, (2) menara baja 63 m di atas Sungai Musi & potongan mekanisme bandul 500 ton menggantikan interior kabin mobil, (3) properti peta Sumatera Selatan, mistar `63 m`, inset analogi `Lift`, dan papan `1970` menggantikan timer HP/cangkir kopi, (4) lengkung cahaya bermotivasi fisik lintas 3 suasana (`day`, `aha`/`cold`, `gold`).
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `THE ARCHITALES` & kartu atas), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga pada `y 240–1220` agar tidak bertabrakan dengan caption atau badge atas.
- **Stand-in, label dunia, dan kostum:**
  - Figur pengamat masa kini tanpa nama di dermaga tepi Sungai Musi (S02, S04): rig `Figure` pakaian kasual modern polos (disetujui pada Gate 3). Tidak ada tokoh sejarah bernama.
  - Label dunia di koordinat set: `Palembang, Sumsel`, `63 m`, `2 x 500 ton`, `Lift`, `1970`.

---

## Ringkasan 4 Adegan (Estimasi 18,0 dtk / 540 frame @ 30fps — Maksimal 20 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5.

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Kamera | Named Move | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_Angkat` | 1 | 0,0–4,0 | 0–120 | `establishing-shot` | `parallax-2-5d` | `pull-back` | `day` (`warm`) |
| `S02_Lokasi_Skala` | 2 | 4,0–8,8 | 120–265 | `split-screen` | `slow-push-in` | `crane` | `day` (`warm`) |
| `S03_Bandul_Lift` | 3 | 8,8–13,7 | 265–410 | `cutaway` | `focus-dive` | `dolly-zoom` | `aha` (`night`) |
| `S04_Kunci_1970` | 4 | 13,7–18,0 | 410–540 | `close-up-detail` | `parallax-2-5d` | `land` | `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_Angkat` (Beat 1 — Inversion Hook)
- **Frame range:** `0–120` (est. 4,0 dtk; 10 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `new:ampera-bridge-lift`, `new:musi-river-landscape`, `flow-arrow-connector`
- **Cerita terbaca tanpa suara:** Di atas Sungai Musi yang cerah, bagian jalan di tengah jembatan merah raksasa bergerak naik ke udara di antara dua menara tinggi, disertai panah arah vertikal naik.
- **Composition intent:** Langsung membuka visual paradoks pada detik pertama: jalan raya di atas sungai terangkat ke udara. `CoverBadge` `THE ARCHITALES` dan judul cover tampil sejak frame 0.
- **Focal point:** Bentang tengah Jembatan Ampera yang naik perlahan di antara dua menara merah (`x ≈ 540, y ≈ 740`).
- **Environment and subject arrangement:** Set A (Lanskap Sungai Musi & Jembatan Ampera). Mulai dekat di bentang tengah jembatan lalu mundur membuka kedua menara dan aliran Sungai Musi di bawahnya. Panah tipis (`flow-arrow-connector`) muncul singkat di sisi bentang saat bagian tengah terangkat naik.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit siang tropis teal-krem dengan matahari kanan-atas dan awan bergerak.
  2. `far-city` (`k: 5.5`): siluet cakrawala kota Palembang di kejauhan.
  3. `musi-river-far` (`k: 2.2`): bentangan Sungai Musi dengan riak air mengalir.
  4. `bridge-back` (`k: 1.3`): rangka baja belakang menara dengan bukaan antar-tiang.
  5. `actors` (`k: 1.0`): dua menara Jembatan Ampera, bentang tengah yang terangkat naik, kabel tegang, dan panah arah vertikal.
  6. `foreground` (`k: 0.62`): pita dermaga kayu/beton tepi sungai, kain peneduh dermaga, dan rumpun `GrassTuft` di sepertiga bawah.
- **Lighting & ambient:** Mood `day`; motivated light: matahari kanan-atas menyinari rangka merah menara + `lightBeat` sweep hangat (f=58 saat "terangkat"); ambient: awan meluncur, riak Sungai Musi mengalir, burung sungai melintas, rumput dermaga bergoyang.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `pulse-ripple`
- **Shots:**
  1. Buka dekat di bentang tengah yang mulai bergerak naik (`snap` ringan pada sambungan baja yang terlepas).
  2. **`pull-back`** (1,6 dtk, f=42–90, jatuh di kata "terangkat ke udara") menarik kamera mundur membuka keseluruhan dua menara dan Sungai Musi.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 860, zoom: 1.48, ease: "glide" }, { at: 32, cx: 540, cy: 810, zoom: 1.44, ease: "snap" }, { at: 42, cx: 540, cy: 800, zoom: 1.42, ease: "glide" }, { at: 90, cx: 540, cy: 840, zoom: 1.02, ease: "settle" }, { at: 120, cx: 540, cy: 835, zoom: 1.0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade halus 12 frame ke peta Sumatera Selatan (`reason`: perpindahan dari pemandangan sungai menuju kartu lokasi geografi Beat 2).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Lokasi_Skala` (Beat 2 — Lokasi Palembang & Skala Menara 63 m)
- **Frame range:** `120–265` (est. 4,8 dtk; 12 kata)
- **archetypeId:** `split-screen` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `new:map-sumsel-palembang`, `new:ampera-tower-scale-63m`, `kit:Figure(modern-observer)`
- **Cerita terbaca tanpa suara:** Peta Sumatera Selatan menyorot pin `Palembang, Sumsel`, lalu kamera naik dari figur manusia kecil di dermaga menyusuri seluruh tinggi menara hingga mistar `63 m`.
- **Composition intent:** Memenuhi dua syarat profil The Architales sekaligus dalam ritme singkat: peta lokasi di awal dan perbandingan skala bangunan nyata terhadap tinggi manusia.
- **Focal point:** Pin `Palembang, Sumsel` di paruh awal, lalu figur pengamat di dermaga bawah yang naik mengikuti mistar tinggi `63 m` sampai puncak menara.
- **Environment and subject arrangement:** Paruh awal (f=0–65): kartu peta Sumatera Selatan di sisi kiri-tengah dengan cincin denyut pada pin `Palembang, Sumsel` dan garis Sungai Musi. Paruh kedua (f=65–145): tampilan vertikal terbelah rapi di Set A — kiri menara Ampera penuh dari permukaan air ke puncak, kanan mistar skala `63 m` naik bertahap dengan figur pengamat modern berdiri di dermaga bawah sebagai pembanding proporsi nyata.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit siang cerah berawan.
  2. `far-city` (`k: 5.5`): siluet kota dan pepohonan tepi sungai jauh.
  3. `musi-river-far` (`k: 2.2`): permukaan Sungai Musi dengan perahu kayu melaju pelan.
  4. `bridge-back` (`k: 1.3`): struktur belakang menara dan bentang jalan.
  5. `actors` (`k: 1.0`): kartu peta Sumatera Selatan (awal), menara Ampera penuh, figur pengamat modern di dermaga, dan mistar skala `63 m`.
  6. `foreground` (`k: 0.62`): papan dermaga kayu dekat, tiang tambat, dan rumpun rumput `GrassTuft` di sepertiga bawah.
- **Lighting & ambient:** Mood `day`; motivated light: matahari siang + pendar pin peta Palembang (`lightBeat` pulse di f=30); ambient: denyut cincin peta, riak sungai, napas ringan pada figur pengamat, perahu bergerak.
- **cameraPreset:** `slow-push-in`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`
- **Shots:**
  1. Mendorong ke kartu peta Sumatera Selatan dan mengunci pin `Palembang, Sumsel` (`settle`).
  2. **`crane`** vertikal naik (1,5 dtk, f=75–120, pan vertikal **320 px** dari `cy: 1120` ke `cy: 800`, jatuh di kata "menjulang enam puluh tiga meter") menyusuri tinggi menara dari figur pengamat ke puncak `63 m`.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 480, cy: 860, zoom: 1.05, ease: "glide" }, { at: 45, cx: 450, cy: 840, zoom: 1.36, ease: "settle" }, { at: 75, cx: 540, cy: 1120, zoom: 1.32, ease: "whip" }, { at: 120, cx: 540, cy: 800, zoom: 1.08, ease: "settle" }, { at: 145, cx: 540, cy: 785, zoom: 1.06, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.52]`, 16 frame) — lingkaran terbuka dari bagian tengah menara untuk menyingkap irisan dalam ruang bandul pemberat di S03.
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Bandul_Lift` (Beat 3 — Irisan Mekanisme Bandul 500 Ton & Analogi Lift)
- **Frame range:** `265–410` (est. 4,8 dtk; 12 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `new:tower-counterweight-cutaway`, `new:lift-analogy-inset`, `new:cargo-ship-musi`, `flow-arrow-connector`
- **Cerita terbaca tanpa suara:** Irisan menara menampakkan dua bandul `500 ton` turun menarik kabel katrol agar bentang jembatan naik di atas kapal besar yang lewat, sejajar dengan inset cara kerja `Lift`.
- **Composition intent:** Titik "aha!" rekayasa: memperlihatkan sebab-akibat mekanis secara jelas dalam satu pandangan (bandul turun = jalan naik = kapal besar lewat) dengan analogi sehari-hari Indonesia.
- **Focal point:** Blok bandul pemberat `2 x 500 ton` yang meluncur turun di dalam menara dan roda katrol berputar, lalu panel inset `Lift` dan kapal melintas di bawah bentang.
- **Environment and subject arrangement:** Set B (Irisan Mekanisme Menara & Bandul Pemberat). Kiri-tengah (`x ≈ 420, y ≈ 780`): potongan menara memperlihatkan dua bandul `500 ton` turun perlahan saat katrol berputar menarik kabel baja dan mengangkat bentang tengah di atas kapal barang. Kanan atas-tengah (`x ≈ 760, y ≈ 640`): panel inset sederhana menampilkan kabin dan bandul `Lift` yang bergerak seirama.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit biru analitis (`aha` / `cold`) terlihat lewat jendela dan celah menara.
  2. `far-river` (`k: 3.8`): garis permukaan Sungai Musi jauh dan siluet kapal kargo yang melintas di bawah bentang tengah.
  3. `tower-shaft-back` (`k: 1.3`): dinding dan rangka baja bagian dalam menara berbukaan nyata untuk efek `dolly-zoom`.
  4. `actors` (`k: 1.0`): irisan dua bandul `500 ton`, roda katrol, kabel baja, panah arah beban (`flow-arrow-connector`), bentang tengah terangkat, kapal barang, dan inset analogi `Lift`.
  5. `foreground` (`k: 0.62`): balok baja dekat dan tepi lantai ruang mesin di sepertiga bawah 9:16.
- **Lighting & ambient:** Mood `aha`; motivated light: berkas cahaya miring dari celah menara + pendar roda katrol (`lightBeat` pulse hangat di f=52 saat "lima ratus ton"); ambient: partikel debu halus di berkas cahaya, roda katrol berputar, kapal kargo meluncur di bawah jembatan.
- **cameraPreset:** `focus-dive`
- **objectMotionPresets:** `spring-pop`, `pulse-ripple`
- **Shots:**
  1. `focus-dive` ke potongan menara dan bandul `500 ton` saat katrol mulai berputar.
  2. **`dolly-zoom`** (1,4 dtk, f=38–80, `zoom` tetap `1.32` sementara `lens` naik `1.0 -> 1.42`, jatuh di kata "mengangkatnya seperti lift") — potongan bandul tetap ukuran sementara latar sungai di bukaan menara membesar.
  3. Geser cepat (`snap`, pan horizontal **260 px** dari `cx: 430` ke `cx: 690`) menyorot inset analogi `Lift` dan kapal besar yang lolos di bawah bentang.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 430, cy: 820, zoom: 1.12, lens: 1.0, ease: "glide" }, { at: 38, cx: 430, cy: 790, zoom: 1.32, lens: 1.0, ease: "settle" }, { at: 80, cx: 430, cy: 790, zoom: 1.32, lens: 1.42, ease: "glide" }, { at: 112, cx: 690, cy: 760, zoom: 1.24, lens: 1.05, ease: "snap" }, { at: 145, cx: 560, cy: 820, zoom: 1.08, lens: 1.0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (overlay cahaya keemasan 36 frame, tidak memendekkan timeline) menyapu layar menuju suasana sore Sungai Musi di S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Kunci_1970` (Beat 4 — Dikunci Sejak 1970 & Payoff Sore Palembang)
- **Frame range:** `410–540` (est. 4,3 dtk termasuk buffer akhir 20 frame; 11 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `new:ampera-bridge-locked`, `new:year-plate-1970`, `new:musi-sunset-vehicles`, `kit:Figure(modern-observer)`
- **Cerita terbaca tanpa suara:** Bentang tengah turun dan terkunci dengan papan `1970` serta ikon gembok, lalu kamera mundur memperlihatkan kendaraan melintas lancar di atas Jembatan Ampera bermandikan cahaya sore emas Sungai Musi.
- **Composition intent:** Menjawab "kenapa tidak naik lagi?" secara visual sekaligus menggemakan hook dan berhenti tenang di siluet ikonik Jembatan Ampera sore hari tanpa outro atau ajakan follow.
- **Focal point:** Sambungan bentang tengah yang turun terkunci bersama papan `1970`, lalu panorama utuh Jembatan Ampera dan Sungai Musi sore hari.
- **Environment and subject arrangement:** Kembali ke Set A (Lanskap Sungai Musi) dalam state `gold`. Mulai dekat di bentang tengah yang merapat dan terkunci (papan `1970` + ikon kunci muncul di atas sambungan), mobil dan motor siluet mulai melintas lancar. Kamera mendarat lebar menampilkan kedua menara merah bermandikan cahaya sore emas dengan figur pengamat modern memandang jembatan dari dermaga.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit sore keemasan dengan matahari rendah di ufuk Sungai Musi.
  2. `far-city` (`k: 5.5`): siluet kota Palembang hangat tersapu kabut emas.
  3. `musi-river-far` (`k: 2.2`): permukaan Sungai Musi memantulkan kilau emas matahari.
  4. `bridge-back` (`k: 1.3`): rangka baja belakang menara dan tiang lampu jembatan.
  5. `actors` (`k: 1.0`): Jembatan Ampera dalam posisi terkunci, kendaraan melintas lancar, papan `1970` + ikon kunci, dan figur pengamat modern di dermaga.
  6. `foreground` (`k: 0.62`): papan dermaga kayu dekat, kain peneduh, dan rumpun `GrassTuft` menyala emas di sepertiga bawah.
- **Lighting & ambient:** Mood `gold`; motivated light: sinar matahari sore rendah dari kiri belakang + `lightBeat` bloom emas (f=85 saat **`land`**); ambient: pantulan riak emas Sungai Musi, arus kendaraan melintas, burung sore terbang, rumput dermaga bergoyang.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`
- **Shots:**
  1. Buka dekat di bentang tengah yang turun dan terkunci bersamaan dengan munculnya papan `1970` (`snap` kunci merapat).
  2. **`land`** (1,5 dtk, f=55–100, jatuh di kata "Pernah melintasi Ampera?") mendarat lebar dengan bloom cahaya emas, lalu tahan 20–30 frame pada gambar payoff hingga video selesai.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 840, zoom: 1.44, ease: "glide" }, { at: 36, cx: 540, cy: 830, zoom: 1.36, ease: "snap" }, { at: 55, cx: 540, cy: 840, zoom: 1.28, ease: "glide" }, { at: 100, cx: 540, cy: 860, zoom: 1.0, ease: "settle" }, { at: 130, cx: 540, cy: 855, zoom: 0.99, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Tidak ada (berhenti bersih pada gambar payoff setelah buffer 20 frame; tanpa outro).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit

Setiap pasangan adegan berurutan mengubah minimal 2 dimensi komposisi:
1. **S01 -> S02:** Skala & tata letak (establishing lebar horizontal di sungai -> split-screen peta lokasi lalu perbandingan vertikal tinggi menara `63 m`), arah gerak (`pull-back` mundur -> `crane` naik vertikal).
2. **S02 -> S03:** Ruang & suasana cahaya (luar ruangan siang cerah -> irisan dalam menara biru analitis `aha`), transisi & optik (`crane` vertikal -> kit transition `iris` + `dolly-zoom` lensa).
3. **S03 -> S04:** Cahaya & skala (irisan teknik dekat gelap-biru -> `light-leak` hangat menuju detail kunci `1970` lalu `land` lebar sore keemasan di atas sungai).

---

## Texture Plan (untuk Gate 5 `production-spec.json`)
Mengikuti `style-direction.md` & `channel-defaults.json` (`motion-kit/cinema/Texture.tsx`, `paper: 0.4`, `line: 0.32`):
1. `bridge-piers-and-city` (`wall`, S01, S02, S03, S04): `["plaster", "stucco", "slab"]`
2. `dock-and-roadway` (`floor`, S01, S02, S04): `["stone", "patches", "sand"]`
3. `wooden-dock-and-boats` (`wood`, S01, S02, S04): `["wood", "woodV"]`
4. `dock-canopy-and-flag` (`fabric`, S01, S02, S04): `["fabric"]`
5. `riverbank-foliage` (S01, S02, S04): `["leaf", "grass", "grass2"]`

**Bebas tekstur:** `NarrationCaptions`, `CoverBadge`, kartu peta inset, mistar `63 m`, inset `Lift`, papan `1970`, label properti, dan figur pengamat modern.

---

## Audio Plan (Target ~1,5–2 dtk/cue, 12 cue pada ~18 dtk)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik (S03) dan payoff (S04). SFX di tiap aksi fisik, semua dibuat lokal via generator SFX (`generate-sfx.py`).
- **Narasi:** Satu trek utuh Edge-TTS `id-ID-ArdiNeural`, buffer akhir 20 frame pada gambar payoff.
- **Planned cues (12 cue lintas 4 adegan, mengikuti rentang volume `channel-defaults.json`):**
  - **S01 (3 cue):** `river-ambient-loop` (loop `0.06`, f=0), `steel-lift-whir` saat bentang naik (movement `0.17`, f=24), `whoosh` pull-back membuka menara (movement `0.16`, f=52).
  - **S02 (3 cue):** `whoosh` masuk peta Sumsel (movement `0.16`, f=122), `ping` pin Palembang (accent `0.30`, f=152), `tick-scale` crane mistar 63 m (accent `0.26`, f=210).
  - **S03 (3 cue):** `iris-whoosh` masuk irisan menara (movement `0.16`, f=268), `pulley-cable-drop` bandul 500 ton turun (movement `0.18`, f=302), `ding` analogi lift & kapal lewat (accent `0.32`, f=365).
  - **S04 (3 cue):** `light-leak-swell` sapuan cahaya sore (movement `0.17`, f=412), `metal-lock-clunk` bentang terkunci 1970 (accent `0.34`, f=442), `warm-land-swell` penutup sore emas (accent `0.26`, f=492).

---

## Motion & Timing
- **Frame rate:** `30 fps`
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.*`, `motion.duration.*`, `motion.transition.overlapFrames: 20`).
- **Safe zones:** Dibaca dari `.motion/creative-brief.md` (`top >= 220px`, `bottom >= 320px`, `side >= 40px`).

## Sign-Off
- **Status:** APPROVED (Gate 4)
- **Date:** 2026-12-25
