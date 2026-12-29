# Storyboard: Jembatan Cirahong — Rel Kereta di Atas, Jalan Warga Tepat di Kolongnya

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `pov-3d` (`motion-kit/pov/` + `motion-kit/cinema/Cinema.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) kamera 3D POV nyata di dalam lorong kolong jembatan dan tepi lembah Citanduy (bukan bidang 2D datar kabin mobil), (2) tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dengan langit siang `daySky` di balik celah rangka baja, (3) meja peta Jawa Barat (`affineTo`), bentang rangka segitiga baja 202 m di atas 4 pilar, model 3D analogi rak besi bersilang, busur baja penguat 1954, dan rambu khusus motor 2021 menggantikan cangkir kopi/timer HP, (4) koreografi cahaya menembus celah rangka baja lintas 4 suasana (`day`, `tension`, `aha`, `gold`).
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `THE ARCHITALES` & judul cover dari frame 0), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga bebas dari pita caption dan sudut lencana atas.
- **Stand-in, label dunia (`affineTo`), dan kostum:**
  - Figur `Pengendara Motor` dan `Pejalan Kaki` modern tanpa nama di dek bawah jembatan (S01, S05): rig `Person` (`motion-kit/pov/person.tsx`, tinggi `1,72 m`) dengan tampak depan, samping, dan belakang (`actor()`, `sitFor` untuk posisi duduk di jok motor, `faceTurn` >= 8 frame), berpakaian kasual modern polos sesuai latar Jembatan Cirahong hari ini (disetujui pada Gate 3). Tidak ada tokoh sejarah bernama dan tidak ada wajah karikatur tokoh nyata.
  - Label dunia dipetakan ke permukaan papan/meja/rambu 3D memakai `affineTo`: mistar `66 m`, peta Jawa Barat + pin `Tasikmalaya–Ciamis`, `1893`, pelat `BH 1290`, mistar `202 m`, tanda silang `2 Jembatan Terpisah`, `Beban & Getaran`, `4 Pilar Batu & Besi`, `Rak Besi Bersilang`, kartu sumber kecil (`KAI Heritage; Kemdiktisaintek; Kompas`), `Dek Kayu Warga`, `1954 · Lengkung Penguat`, `Khusus Motor & Pejalan Kaki · 2021`, `>130 Tahun Aktif`.

---

## Set Dunia 3D (Satuan Meter, `+y` Atas, `+z` Sepanjang Bentang Selatan–Utara)

### Set A: `cirahong-bridge-valley` (Lorong Dek Bawah, Gardu Peta & Bentang Lembah Citanduy — S01, S02, S05)
- **Ukuran ruang:** Jembatan rangka batang baja sepanjang **202 m** (`z = -101..+101 m`) melintasi lembah Sungai Citanduy. Elevasi dek kayu kolong warga di `y = 0,0 m` (lebar lorong dalam `2,6 m`, `x = -1,3..+1,3 m`), dinding rangka batang segitiga kiri-kanan di `x = ±2,0 m` naik ke gelagar rel atas di `y = 6,2 m`, rel kereta di `y = 6,8 m` (kereta melaju di `y = 6,8..10,6 m`). Dasar aliran Sungai Citanduy berada pada kedalaman **66 m** di bawah dek rel (`y ≈ -59 m` terhadap dek kayu), diapit tebing hijau lembah Priangan berpepohonan (`Foliage`) dan rumput tebing (`GrassTuft`).
- **4 pilar & penguat:** 2 pilar pasangan batu/beton (`stone`) di sisi tebing (`z = ±68 m`), 2 pilar rangka besi tinggi di tengah lembah (`z = ±24 m`), serta lengkung baja setengah lingkaran penguat di bawah gelagar (`y = -14..0 m`).
- **Bukaan & luar ruang:** Sela-sela batang segitiga rangka baja kiri-kanan dan mulut lorong jembatan membuka langsung ke lereng hijau Priangan, aliran Sungai Citanduy jauh di bawah, serta langit `daySky` (S01–S02) atau langit senja emas (S05) dengan awan bergeser.
- **Gardu pengatur jalur & perabot (tinggi nyata dalam meter):**
  - Jalan pendekatan batu-tanah ujung selatan (`z = -112..-101 m`, `y = 0,0 m`, `patches` + `sand`).
  - Gardu jaga di `(3.6, 0, -104.5)` berdinding plester (`plaster`) dan atap tenda kain peneduh (`fabric`, `color.prop.clothAccent`), lengkap dengan meja peta kayu (`wood`, tinggi `0,78 m`, ukuran `1,8 m × 1,1 m` di `(3.2, 0, -103.5)`) yang memetakan peta Jawa Barat, pin `Tasikmalaya–Ciamis`, tahun `1893`, dan pelat `BH 1290` via `affineTo`.
  - Di mulut lorong jembatan (`z = -100,5 m`): tiang rambu `Khusus Motor & Pejalan Kaki · 2021` dan plakat `>130 Tahun Aktif` (`affineTo`).
- **Posisi tokoh (`Person`, tinggi `1,72 m`):**
  - `Pengendara Motor` duduk di jok motor (`sitFor(0.72)`) melaju mantap di tengah dek kayu (`z = -34..-22` di S01; `z = -96..-82` di S05), tampil dari belakang tiga perempat (S01a) dan depan-samping (S01b, S05a).
  - `Pejalan Kaki` melintas di tepi dek kayu (`x = -0.75, z = -94..-86` di S05) sambil menoleh halus (`faceTurn` 14 frame) melihat kereta melaju di dek atas.
- **Sumber cahaya:** Cahaya matahari menembus miring celah rangka segitiga membentuk garis bayangan berirama di dek kayu (siang hangat S01–S02, senja emas rendah S05) dan lampu sinyal gardu.

### Set B: `cirahong-structure-cutaway` (Lembah Curam, Uji Lendutan & Bedah Rangka Segitiga + Busur 1954 — S03, S04)
- **Ukuran ruang:** Bentang jembatan 3D (`z = -101..+101 m`) di atas jurang `66 m` Sungai Citanduy dilihat dari anjungan tebing barat-timur agar 4 pilar (2 batu + 2 besi), rangka batang segitiga (*steel truss*), gantungan dek kayu kolong, dan busur baja setengah lingkaran `1954` tampil jernih secara spasial.
- **Perabot anjungan peraga (`x = -12.0, y = 0.0, z = -18.0`):** Meja ukur kayu (`wood`, tinggi `0,76 m`, ukuran `2,0 m × 1,2 m`) beralas kain terpal (`fabric`) yang membawa model 3D **Rak Besi Bersilang** dan kartu sumber kecil (`KAI Heritage; Kemdiktisaintek; Kompas`, dipetakan via `affineTo`), dengan bentang asli Jembatan Cirahong tampak megah di belakangnya.
- **Sumber cahaya:** Cahaya mendung lembah dan lampu sorot lokomotif berat saat uji getaran & lendutan (S03, mood `tension`), lalu sorot analitis atas, pendar biru aliran gaya di batang segitiga menuju 4 pilar, dan kilau emas saat busur baja `1954` terkunci di bawah rangka (S04, mood `aha`).

---

## Ringkasan 5 Adegan & 12 Shot `pov-3d` (Estimasi 54,8 dtk / 1.644 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5. Semua 12 shot mematuhi batas `check-camera-plan.mjs` (pitch `<= 70°`, setiap potong mengubah minimal 2 dari tinggi/sudut/jarak, roll `<= 4°`, drift `<= 5,5`).

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Shot `pov-3d` | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_KolongRel` | 1 | 0,0–6,9 | 0–207 | `establishing-shot` | `S01a` (OTS dalam lorong), `S01b` (luar tinggi 3/4 dua dek) | `day` (`warm`) |
| `S02_Lokasi_Skala202m` | 2 | 6,9–18,0 | 207–540 | `close-up-detail` | `S02a` (dekat meja peta gardu), `S02b` (lebar bentang 202 m) | `day` (`warm`) |
| `S03_Ancaman_JurangGetaran` | 3 | 18,0–26,2 | 540–786 | `comparison` | `S03a` (tinggi tebing jurang curam), `S03b` (samping getaran kereta) | `tension` (`night`) |
| `S04_Rahasia_RangkaBusur` | 4 | 26,2–42,0 | 786–1260 | `cutaway` | `S04a` (aliran gaya 4 pilar), `S04b` (meja rak bersilang), `S04c` (lorong dek kayu), `S04d` (busur penguat 1954) | `aha` (`night`) |
| `S05_Warisan_Aktif2021` | 5 | 42,0–54,8 | 1260–1644 | `establishing-shot` | `S05a` (sedang mulut lorong & rambu 2021), `S05b` (lebar tarik mundur senja) | `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_KolongRel` (Beat 1 — Inversion Hook)
- **Frame range:** `0–207` (est. 6,9 dtk; 16 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:cirahong-truss-bridge-3d`, `new:valley-citanduy-3d`, `new:train-upper-deck-3d`, `new:motor-lower-deck-3d`, `kit:Person(modern-rider)`
- **Cerita terbaca tanpa suara:** Dari dalam lorong dek kayu kolong jembatan rangka baja, seorang pengendara motor melintas di bawah gelagar tepat ketika kereta api melaju di rel atas di atas jurang sedalam `66 m`.
- **Composition intent:** Membuka paradoks dua tingkat langsung dari dalam ruang nyata 3D sejak frame 0, lalu melebar ke sisi tebing agar jurang `66 m` dan dua jalur bertumpuk langsung terbaca dalam satu pandang. `CoverBadge` `THE ARCHITALES` dan judul cover tampil sejak frame 0.
- **Focal point:** Punggung `Pengendara Motor` di lorong dek kayu menengadah ke siluet roda kereta di gelagar atas (`S01a`), lalu kontras kereta di atas dan motor kecil di kolong di atas jurang `66 m` (`S01b`).
- **Environment and subject arrangement:** Set A (`cirahong-bridge-valley`). Di `S01a`, kamera berdiri rendah di belakang bahu `Pengendara Motor` di dalam lorong kayu (`x = -0.85, y = 1.35`), melihat batang segitiga baja 3/4, langit `daySky` di balik celah rangka, dan rangkaian kereta melintas di atas kepala. Potong ke `S01b` di lereng tebing barat (`y = 8,5 → 9,2 m`) membuka tampak luar dua tingkat beserta mistar kedalaman `66 m` turun ke Sungai Citanduy.
- **Lighting & ambient:** Mood `day` (`warm`); motivated lights: sinar matahari menembus celah rangka (`truss-sun`) + berkas miring di lorong dek kayu (`deck-rays`); `lightBeat` `sweep` hangat pada f=48 saat kereta melintas tepat di atas kepala; ambient: awan meluncur di `daySky`, partikel debu di celah cahaya rangka, riak arus Sungai Citanduy di bawah.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `puppet-sway`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S01a` (`0–108`, OTS rendah 3/4 di dalam lorong kolong jembatan): `keys: [{ at: 0, pos: [-0.85, 1.35, -39.5], target: [0.35, 5.8, -24.0], ease: "glide" }, { at: 108, pos: [-0.55, 1.55, -35.0], target: [0.20, 6.6, -18.0], ease: "glide" }]`, `drift: 2.5`, `focus: 16`, `dof: 0.2`.
  2. `S01b` (`108–207`, luar tinggi 3/4 di sisi tebing barat melihat dua tingkat dan jurang `66 m`, mengubah tinggi +6,95 m, sudut ~40°, jarak 2,3x): `keys: [{ at: 108, pos: [-24.0, 8.5, -46.0], target: [0.0, -4.5, -18.0], ease: "glide" }, { at: 207, pos: [-20.5, 9.2, -40.0], target: [0.0, -2.5, -14.0], ease: "settle" }]`, `drift: 2`, `focus: 36`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Potong langsung bersih pada ketukan beat minus 4 frame menuju meja peta di gardu ujung selatan S02 (`reason`: peralihan dari bentang jembatan ke gardu peta lokasi pada ujung jembatan yang sama).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Lokasi_Skala202m` (Beat 2 — Peta Tasikmalaya–Ciamis, Tahun 1893 & Bentang 202 m)
- **Frame range:** `207–540` (est. 11,1 dtk; 26 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:west-java-map-table-3d`, `new:cirahong-span-ruler-202m-3d`, `new:guard-post-fabric-3d`
- **Cerita terbaca tanpa suara:** Di meja peta kayu gardu ujung jembatan, pin menyala di perbatasan `Tasikmalaya–Ciamis` bersama papan `1893` dan pelat `BH 1290`, lalu kamera melebar dari bukit memperlihatkan seluruh bentang jembatan sepanjang `202 m` melintasi Sungai Citanduy.
- **Composition intent:** Memenuhi syarat peta lokasi di awal dan skala bentang nyata `202 m` dibandingkan kereta dan tebing lembah Citanduy dalam ruang 3D `pov-3d`.
- **Focal point:** Peta Jawa Barat + pin `Tasikmalaya–Ciamis`, tahun `1893`, dan pelat `BH 1290` rata di meja kayu gardu (`S02a`), lalu garis ukur bentang penuh `202 m` di atas sungai (`S02b`).
- **Environment and subject arrangement:** Set A (`cirahong-bridge-valley`). Di `S02a` kamera mendekat sudut 3/4 ke meja peta kayu (`y = 0,78 m`, pitch `-23°`) di bawah tenda kain gardu (`fabric`) dengan dinding gardu (`plaster`) dan pangkal jembatan terlihat di latar belakang; pin batas kabupaten berdenyut dan papan `1893` + `BH 1290` muncul. Potong ke `S02b` di lereng selatan-barat (`y = 14,0 → 16,5 m`) membuka seluruh bentang `202 m` bersama 4 pilar dan aliran Sungai Citanduy.
- **Lighting & ambient:** Mood `day` (`warm`); motivated light: cahaya siang masuk lewat bukaan tenda gardu (`guardpost-daylight`) + `lightBeat` `pulse` pada f=255 saat pin `Tasikmalaya–Ciamis` terkunci; ambient: tenda kain gardu berkibar tipis, denyut cincin peta, awan bergerak di langit `daySky`, riak arus Citanduy.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S02a` (`207–372`, 3/4 dekat meja peta gardu, mengubah tinggi -7,15 m, sudut ~55°, jarak 10x): `keys: [{ at: 207, pos: [1.3, 2.05, -105.8], target: [3.2, 0.78, -103.5], ease: "glide" }, { at: 372, pos: [1.9, 1.80, -105.0], target: [3.2, 0.78, -103.5], ease: "settle" }]`, `drift: 1.5`, `focus: 3.1`, `dof: 0.32`.
  2. `S02b` (`372–540`, lebar tinggi 3/4 membuka bentang `202 m` di atas Sungai Citanduy, mengubah tinggi +12,2 m, sudut ~30°, jarak 45x): `keys: [{ at: 372, pos: [-42.0, 14.0, -82.0], target: [0.0, -4.0, 8.0], ease: "glide" }, { at: 540, pos: [-34.0, 16.5, -62.0], target: [0.0, -2.0, 14.0], ease: "glide" }]`, `drift: 2`, `focus: 78`, `dof: 0.12`.
- **focusPulls:** none
- **Transition:** Crossfade 12 frame menuju Set B gelap mendung (`reason`: peralihan dari perkenalan siang hangat ke uji ancaman jurang curam dan getaran kereta di Beat 3).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Ancaman_JurangGetaran` (Beat 3 — Ancaman Lembah Curam & Beban Getaran Kereta)
- **Frame range:** `540–786` (est. 8,2 dtk; 19 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `new:cirahong-structure-cutaway-3d`, `new:ghost-second-bridge-crossed-3d`, `new:vibration-deflection-overlay-3d`
- **Cerita terbaca tanpa suara:** Di atas lembah Citanduy yang curam dan gelap, rencana siluet jembatan kedua terpisah langsung dicoret merah, lalu dari samping gelagar kereta berat menimbulkan panah merah `Beban & Getaran` yang menekan rangka baja hingga melendut.
- **Composition intent:** Membangun dua tekanan nyata: mahalnya membangun dua jembatan di lembah curam sekaligus berat dan getaran kereta yang mengancam struktur baja di ketinggian.
- **Focal point:** Jurang curam dengan siluet `2 Jembatan Terpisah` dicoret merah (`S03a`), lalu rangka baja bergetar dan melendut ditekan panah merah `Beban & Getaran` saat kereta lewat (`S03b`).
- **Environment and subject arrangement:** Set B (`cirahong-structure-cutaway`) dalam suasana gelap tegang (`tension`). Di `S03a`, kamera berada di bibir tebing timur (`y = 22,0 → 19,5 m`, pitch `-38,7°`, roll `-3° → 2°`) memperlihatkan kedalaman tebing terjal dengan siluet hantu jembatan kedua yang langsung dicoret merah. Potong ke `S03b` sejajar rel di sisi barat (`y = 5,8 → 6,4 m`, Dutch roll `-4° → 4°`) saat lokomotif berat melaju dengan panah tekan merah (`flow-arrow-connector`) dan garis lendutan uji di tengah bentang.
- **Lighting & ambient:** Mood `tension` (`night`); motivated lights: cahaya mendung dingin lembah (`storm-valley`) + lampu sorot lokomotif (`loco-headlamp`); `lightBeat` `flash` merah-dingin pada f=690 saat lendutan uji memuncak; ambient: getaran genggam (`drift: 5,5`), kabut lembah tipis di dasar jurang, percik getaran garis uji pada gelagar.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `pulse-ripple`, `kinetic-whip`, `spring-pop`
- **Shots (`pov-3d`, frame absolut):**
  1. `S03a` (`540–666`, tinggi 3/4 dari tebing timur menatap jurang curam & siluet jembatan kedua dicoret, mengubah tinggi +5,5 m dan sudut ~75°): `keys: [{ at: 540, pos: [22.0, 22.0, -64.0], target: [-2.0, -24.0, -12.0], roll: -3, ease: "glide" }, { at: 666, pos: [18.5, 19.5, -54.0], target: [-1.0, -18.0, -8.0], roll: 2, ease: "snap" }]`, `drift: 4`, `focus: 65`, `dof: 0.15`.
  2. `S03b` (`666–786`, dekat menyamping sejajar rel saat beban & getaran menekan rangka baja, mengubah tinggi -13,7 m, sudut ~65°, jarak 3,3x): `keys: [{ at: 666, pos: [-11.5, 5.8, -14.0], target: [0.0, 4.2, 4.0], roll: -4, ease: "glide" }, { at: 786, pos: [-9.2, 6.4, -8.5], target: [0.0, 3.8, 7.0], roll: 4, ease: "snap" }]`, `drift: 5.5`, `focus: 20`, `dof: 0.22`.
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.46]`, 18 frame) terbuka dari pusat rangka baja untuk menyingkap bedah mekanisme rangka segitiga pada S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Rahasia_RangkaBusur` (Beat 4 — Rangka Segitiga, 4 Pilar, Rak Bersilang, Dek Kayu & Busur 1954)
- **Frame range:** `786–1260` (est. 15,8 dtk; 37 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `new:cirahong-structure-cutaway-3d`, `new:truss-load-flow-3d`, `new:shelf-analogy-table-3d`, `new:arch-reinforcement-1954-3d`, `new:source-card-mini`
- **Cerita terbaca tanpa suara:** Panah biru menyala mengalir di sepanjang rangka segitiga baja turun menuju `4 Pilar Batu & Besi`, dibandingkan dengan model `Rak Besi Bersilang` di meja peraga, lalu kamera masuk ke kolong `Dek Kayu Warga` sebelum menarik ke bawah saat `1954 · Lengkung Penguat` setengah lingkaran mengunci di bawah rangka ketika lokomotif diesel melintas.
- **Composition intent:** Puncak "aha!" rekayasa dalam 4 potongan 3D yang saling melengkapi: aliran gaya rangka *truss* ke 4 pilar (`S04a`), analogi rak besi bersilang di meja peraga (`S04b`), gantungan dek kayu di dalam kolong (`S04c`), dan pemasangan lengkung penguat 1954 untuk lokomotif diesel (`S04d`).
- **Focal point:** Jalur cahaya gaya segitiga turun ke 4 pilar (`S04a`), model `Rak Besi Bersilang` & kartu sumber di meja kayu beralas kain (`S04b`), papan dek kayu tergantung rapi di bawah gelagar (`S04c`), dan busur baja setengah lingkaran `1954` mengunci rapat (`S04d`).
- **Environment and subject arrangement:** Set B (`cirahong-structure-cutaway`) dalam suasana biru analitis (`aha`).
  - `S04a` bergerak menyusuri sisi luar rangka segitiga baja yang menyala biru-emas (`flow-arrow-connector`) mengalirkan beban kereta turun ke `4 Pilar Batu & Besi` (2 batu tepi + 2 besi tengah).
  - `S04b` turun ke meja peraga kayu (`wood`) beralas kain (`fabric`) di anjungan tebing dengan model 3D `Rak Besi Bersilang` dan kartu sumber kecil (`KAI Heritage; Kemdiktisaintek; Kompas`, `affineTo`), dengan bentang asli Jembatan Cirahong terlihat di latar belakang.
  - `S04c` masuk ke dalam lorong kolong rangka menyorot gantungan balok dan bantalan `Dek Kayu Warga` yang tetap aman di ruang bawah rangka kaku.
  - `S04d` bergeser ke sudut luar-bawah mendongak (`+20,7°`) menampilkan busur baja setengah lingkaran `1954 · Lengkung Penguat` mengunci di bawah rangka di antara pilar saat lokomotif diesel meluncur tenang di rel atas.
- **Lighting & ambient:** Mood `aha` (`night`); motivated lights: pendar aliran gaya segitiga (`truss-flow-glow`) + sorot analitis anjungan (`workbench-key`); `lightBeats`: `pulse` biru terang pada f=875 saat gaya mencapai 4 pilar dan `sweep` emas-biru pada f=1205 saat lengkung `1954` terkunci; ambient: denyut aliran cahaya pada batang segitiga, partikel debu analitis, riak Sungai Citanduy di dasar jurang.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S04a` (`786–945`, 3/4 sedang menyusuri rangka segitiga & aliran gaya ke `4 Pilar Batu & Besi`, mengubah tinggi -3,9 m, sudut ~24°, jarak 1,8x): `keys: [{ at: 786, pos: [-18.5, 2.5, -36.0], target: [0.0, 2.0, -8.0], ease: "glide" }, { at: 945, pos: [-22.0, -8.5, -18.0], target: [0.0, -16.0, 12.0], ease: "glide" }]`, `drift: 1.5`, `focus: 34`, `dof: 0.16`.
  2. `S04b` (`945–1050`, 3/4 dekat meja peraga `Rak Besi Bersilang` & kartu sumber, mengubah tinggi +10,45 m, sudut ~40°, jarak 10,8x): `keys: [{ at: 945, pos: [-14.2, 1.95, -20.6], target: [-12.0, 0.95, -18.0], ease: "glide" }, { at: 1050, pos: [-13.4, 1.80, -19.8], target: [-12.0, 1.05, -18.0], ease: "settle" }]`, `drift: 1.5`, `focus: 3.4`, `dof: 0.3`.
  3. `S04c` (`1050–1140`, rendah di dalam lorong menyorot gantungan `Dek Kayu Warga`, mengubah tinggi -0,65 m, sudut ~35°, jarak 8x): `keys: [{ at: 1050, pos: [0.95, 1.15, -16.0], target: [-0.2, 2.2, 4.0], ease: "glide" }, { at: 1140, pos: [0.65, 1.45, -10.5], target: [0.0, 2.6, 8.0], ease: "glide" }]`, `drift: 1.5`, `focus: 18`, `dof: 0.22`.
  4. `S04d` (`1140–1260`, luar-bawah 3/4 mendongak ke `1954 · Lengkung Penguat` saat lokomotif diesel melintas, mengubah tinggi -13,95 m, sudut ~42°, jarak 2,1x): `keys: [{ at: 1140, pos: [-24.0, -12.5, -24.0], target: [0.0, 1.5, 4.0], ease: "glide" }, { at: 1260, pos: [-28.0, -9.5, -14.0], target: [0.0, 3.0, 10.0], ease: "snap" }]`, `drift: 1.5`, `focus: 38`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (42 frame sapuan cahaya senja keemasan, tanpa memendekkan timeline) membawa penonton kembali ke Jembatan Cirahong masa kini di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Warisan_Aktif2021` (Beat 5 — Warisan >130 Tahun, Aturan 2021 & Payoff Senja)
- **Frame range:** `1260–1644` (est. 12,8 dtk termasuk buffer penutup 24 frame; 28 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:cirahong-truss-bridge-3d`, `new:motor-sign-2021-3d`, `new:train-upper-deck-3d`, `new:motor-lower-deck-3d`, `kit:Person(modern-rider)`, `kit:Person(modern-pedestrian)`
- **Cerita terbaca tanpa suara:** Di mulut lorong jembatan bermandikan senja emas, terpampang plakat `>130 Tahun Aktif` dan rambu `Khusus Motor & Pejalan Kaki · 2021` saat motor dan pejalan kaki melintas di kolong rel, lalu kamera menarik mundur lebar memperlihatkan seluruh jembatan tetap tegak dengan kereta melaju di dek atas di atas lembah Citanduy.
- **Composition intent:** Menutup video dengan rasa bangga yang tenang, menggemakan kembali hook kereta di atas dan motor di kolong, lalu berhenti tenang pada gambar payoff tanpa outro atau ajakan follow.
- **Focal point:** Rambu `Khusus Motor & Pejalan Kaki · 2021`, plakat `>130 Tahun Aktif`, dan `Pejalan Kaki` yang menoleh ke rel atas (`S05a`), lalu panorama penuh jembatan dua tingkat bermandikan cahaya senja emas (`S05b`).
- **Environment and subject arrangement:** Kembali ke Set A (`cirahong-bridge-valley`) dalam state `gold`. `S05a` membingkai sedang mulut lorong selatan dengan rambu `Khusus Motor & Pejalan Kaki · 2021` dan plakat `>130 Tahun Aktif` (`affineTo`), gardu tenda kain (`fabric`), serta `Pengendara Motor` dan `Pejalan Kaki` (menoleh halus via `faceTurn` 14 frame) melintas di dek kayu (`wood`). Potong ke `S05b` lebar di sisi timur-selatan (`pos: [24.0, 9.5, -72.0] → [32.5, 13.7, -84.6]`) menarik mundur halus membuka keseluruhan bentang 202 m, 4 pilar, busur 1954, kereta melaju di dek atas, dan kilau senja Sungai Citanduy hingga akhir buffer 24 frame.
- **Lighting & ambient:** Mood `gold` (`gold`); motivated lights: sinar matahari senja rendah lembah Priangan (`sunset-valley`) + kilau cahaya menembus rangka baja (`gold-truss-rays`); `lightBeat` `pulse` bloom emas hangat pada f=1540 saat tarik mundur selesai; ambient: partikel debu emas di mulut lorong, dedaunan tebing berayun lembut, riak emas Sungai Citanduy, burung melintas jauh di langit senja.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `staggered-cascade`, `spring-pop`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S05a` (`1260–1445`, sedang 3/4 di mulut lorong selatan & rambu `2021`, mengubah tinggi +11,6 m, sudut ~38°, jarak 3,5x): `keys: [{ at: 1260, pos: [-2.4, 2.1, -106.5], target: [0.6, 2.0, -96.0], ease: "glide" }, { at: 1445, pos: [-1.8, 2.25, -104.0], target: [0.4, 2.4, -93.0], ease: "settle" }]`, `drift: 1.5`, `focus: 11`, `dof: 0.22`.
  2. `S05b` (`1445–1644`, lebar tarik mundur senja termasuk 24 frame buffer akhir, mengubah tinggi +7,25 m, sudut ~35°, jarak 6x): `keys: [{ at: 1445, pos: [24.0, 9.5, -72.0], target: [0.0, -1.5, -10.0], ease: "glide" }, { at: 1615, pos: [32.0, 13.5, -84.0], target: [0.0, -0.5, -6.0], ease: "settle" }, { at: 1644, pos: [32.5, 13.7, -84.6], target: [0.0, -0.4, -5.8], ease: "glide" }]`, `drift: 1.5`, `focus: 68`, `dof: 0.12`.
- **focusPulls:** none
- **Transition:** Tidak ada (tahan tenang pada gambar payoff sampai akhir buffer 24 frame; tanpa outro).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit

Setiap pasangan adegan berurutan mengubah minimal 2 dimensi komposisi dan sudut ruang 3D:
1. **S01 -> S02:** Skala & sudut (OTS rendah dalam lorong dan sisi tebing barat melihat jurang 66 m -> dekat miring ke bawah pada meja peta kayu `1893` di gardu, lalu melebar tinggi menampilkan bentang 202 m).
2. **S02 -> S03:** Cahaya & posisi kamera (siang hangat dari lereng barat -> gelap mendung `tension` dari tebing timur menatap jurang curam, lalu menyamping dekat rel dengan Dutch roll `-4° → 4°`).
3. **S03 -> S04:** Suasana & ruang (getaran tegang gelap -> kit transition `iris` menuju biru analitis `aha` yang membedah aliran gaya ke 4 pilar, dekat meja analogi rak bersilang, dalam lorong dek kayu, dan mendongak dari bawah ke busur 1954).
4. **S04 -> S05:** Cahaya & framing (bedah analitis dari kolong bawah jembatan -> kit transition `light-leak` emas menuju mulut lorong selatan berambu 2021, lalu tarik mundur lebar panorama senja lembah Citanduy).

---

## Texture Plan (`Texture.tsx` + `texTf` untuk Gate 5 `production-spec.json`)
Mengikuti `style-direction.md` & `channel-defaults.json` (`motion-kit/cinema/Texture.tsx`, `paper: 0.4`, `line: 0.32`; setiap `TexOver` 3D memakai `tf={texTf(cs, worldPts)}`):
1. `stone-piers-and-guardpost-walls` (`wall`, S01–S05): `["stone", "plaster"]`
2. `approach-road-and-valley-bed` (`floor`, S01–S05): `["patches", "sand", "stone"]`
3. `lower-wood-deck-and-tables` (`wood`, S01, S02, S04, S05): `["wood", "woodV"]`
4. `guardpost-canopy-and-table-cloth` (`fabric`, S01, S02, S04, S05): `["fabric"]`
5. `priangan-valley-foliage` (S01, S02, S03, S05): `["leaf", "grass"]`

**Bebas tekstur:** `NarrationCaptions`, `CoverBadge`, peta Jawa Barat, semua angka/teks pada papan dan rambu (`affineTo`), kartu sumber kecil, panah gaya, dan figur pengendara/pejalan kaki `Person`.

---

## Audio Plan (Target ~2,0 dtk/cue, 28 cue pada ~54,8 dtk)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik (S04) dan payoff (S05). SFX di tiap aksi fisik, semua dibuat lokal via generator SFX (`sfxlib.py`).
- **Narasi:** Satu trek utuh Edge-TTS `id-ID-ArdiNeural`, buffer akhir 24 frame pada gambar payoff.
- **Planned cues (28 cue lintas 5 adegan, mengikuti rentang volume `channel-defaults.json`):**
  - **S01 (4 cue):** `valley-wind-loop` (loop `0.05`, f=0), `train-rumble-pass` deru kereta di atas kepala (movement `0.17`, f=32), `moto-wood-hum` motor melintas di papan kayu (loop `0.07`, f=66), `whoosh` potong ke sisi tebing jurang `66 m` (movement `0.16`, f=108).
  - **S02 (6 cue):** `whoosh` potong ke gardu peta (movement `0.16`, f=208), `ping` pin `Tasikmalaya–Ciamis` (accent `0.30`, f=255), `tap` papan `1893` & `BH 1290` (accent `0.26`, f=315), `whoosh` buka bentang `202 m` (movement `0.17`, f=374), `tick-scale` mistar `202 m` (accent `0.28`, f=435), `river-breeze` aliran Sungai Citanduy (loop `0.05`, f=488).
  - **S03 (6 cue):** `storm-valley-loop` (loop `0.08`, f=542), `cross-stamp` siluet `2 Jembatan Terpisah` dicoret (accent `0.31`, f=596), `wind-gust` terpaan angin lembah curam (movement `0.18`, f=638), `whoosh` potong ke sisi gelagar kereta (movement `0.16`, f=668), `heavy-load-thud` tekanan beban kereta (accent `0.33`, f=692), `steel-creak` getaran & lendutan rangka baja (accent `0.32`, f=736).
  - **S04 (7 cue):** `iris-whoosh` masuk bedah rangka segitiga (movement `0.16`, f=790), `force-pulse` aliran gaya segitiga menyala (accent `0.29`, f=840), `pier-lock` gaya mencapai `4 Pilar Batu & Besi` (accent `0.30`, f=885), `wood-tap` model `Rak Besi Bersilang` di meja peraga (accent `0.27`, f=970), `whoosh-soft` masuk lorong `Dek Kayu Warga` (movement `0.15`, f=1054), `arch-clamp-chime` penguncian `1954 · Lengkung Penguat` (accent `0.34`, f=1205), `diesel-glide` lokomotif diesel melintas mantap (movement `0.16`, f=1228).
  - **S05 (5 cue):** `light-leak-swell` sapuan cahaya senja emas (movement `0.17`, f=1262), `priangan-dusk-loop` (loop `0.04`, f=1296), `chime` rambu `Khusus Motor & Pejalan Kaki · 2021` & `>130 Tahun Aktif` (accent `0.31`, f=1360), `whoosh-soft` tarik mundur lebar panorama jembatan (movement `0.15`, f=1448), `warm-land-swell` bloom senja pada gambar payoff (movement `0.17`, f=1542).

---

## Motion & Timing
- **Frame rate:** `30 fps`
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.*`, `motion.duration.*`, `motion.transition.overlapFrames: 20`).
- **Safe zones:** Dibaca dari `.motion/creative-brief.md` (`top >= 220px`, `bottom >= 320px`, `side >= 40px`).

## Sign-Off
- **Status:** APPROVED (Gate 4)
- **Date:** 2026-12-29
