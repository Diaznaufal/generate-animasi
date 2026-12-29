# Storyboard: Fondasi Cakar Ayam Prof. Sedyatmo — Pipa Pendek Penopang Landasan Pesawat di Atas Rawa

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `pov-3d` (`motion-kit/pov/` + `motion-kit/cinema/Cinema.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) kamera 3D POV nyata berpindah dari landasan pacu Bandara Soekarno-Hatta dan rawa Ancol masuk ke irisan tanah lunak sedalam 2 meter (bukan panggung 2D datar kabin mobil), (2) tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dengan langit siang `daySky` di atas landasan dan rawa, (3) meja peta Jakarta Utara–Cengkareng (`affineTo`), 7 menara listrik baja, pohon kelapa berakar serabut, irisan pelat `10–20 cm` + pipa `1,2 m`, meja peraga tekanan tanah pasif, dan rambu Jalan Tol Prof. Sedyatmo menggantikan cangkir kopi/timer HP, (4) koreografi cahaya lintas 4 suasana geoteknik (`day`, `cold`, `tension`, `aha`, `gold`).
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `THE ARCHITALES` & judul cover dari frame 0), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga bebas dari pita caption dan sudut lencana atas.
- **Stand-in, label dunia (`affineTo`), dan kostum:**
  - Figur `Teknisi Landasan` (S01a, S05a) modern tanpa nama di Bandara Internasional Soekarno-Hatta masa kini: rig `Person` (`motion-kit/pov/person.tsx`, tinggi `1,72 m`) dengan tampak depan, samping, dan belakang (`actor()`, `faceTurn` >= 14 frame), berpakaian kerja modern polos (rompi keselamatan dan helm pengaman kuning) sesuai latar bandara hari ini (disetujui pada Gate 3). Tidak ada tokoh sejarah bernama yang digambar wajahnya (Prof. Dr. Ir. Sedyatmo dikenali lewat kartu nama di meja gambar S02a, tanpa karikatur wajah).
  - Label dunia dipetakan ke permukaan papan/meja/rambu 3D memakai `affineTo`: kartu `Pesawat Ratusan Ton`, mistar kedalaman `2 m`, label `Pelat Tipis & Pipa Pendek`, peta Jakarta Utara–Cengkareng + pin `Ancol, Jakarta Utara`, kartu nama `Prof. Dr. Ir. Sedyatmo`, papan tahun `1961`, penghitung `7 Menara Listrik`, papan `Tanah Rawa Lunak`, tanda `Rawan Ambles`, penghitung `5 Menara Tersisa`, label `Akar Pohon Kelapa`, mistar `10–20 cm`, diameter `1,2 m`, panah `Tekanan Tanah Pasif`, kartu sumber kecil (`UGM; ITB; Unila; Pemda DIY`), lencana `Bandara Soekarno-Hatta`, kartu `Paten Berbagai Negara`, gerbang rambu `Tol Prof. Sedyatmo`.

---

## Set Dunia 3D (Satuan Meter, `+y` Atas, `+z` Sepanjang Sumbu Landasan / Lahan Proyek)

### Set A: `soetta-runway-and-cutaway` (Landasan Bandara Soekarno-Hatta, Irisan Pipa 2 m & Gerbang Tol Sedyatmo — S01, S05)
- **Ukuran ruang:**
  - **Permukaan landasan (`y = 0,0 m`):** Hamparan aspal landasan pacu (`asphaltDark`/`asphaltMid`, `patches`) selebar `32 m` (`x = -16..+16 m`) dan panjang tampak `120 m` (`z = -50..+70 m`) dengan garis marka putih (`runwayLine`), lampu tepi landasan, bahu rumput (`GrassTuft`), peti alat kayu teknisi (`wood`, tinggi `0,65 m` di `(-3.2, 0, -11.5)`), dan tiang bendera penanda angin kain (`fabric`, `color.prop.clothAccent`) di `(-5.8, 0, -8.0)`, di bawah langit `daySky` (S01a) atau langit senja emas (S05).
  - **Pesawat & menara kontrol:** Pesawat berbadan lebar meluncur mantap di sumbu landasan (`z = +4..+28 m`), menara pengawas bandara dan siluet hanggar di latar jauh (`z = +55 m`).
  - **Irisan bawah tanah 3D (`y = -3,8..0,0 m`, S01b):** Penampang melintang tepat di bawah aspal memperlihatkan lapisan pelat beton tipis (`y = -0,2..0,0 m`, `plaster` + `stone`) dicor monolit dengan barisan pipa beton vertikal pendek (`y = -2,2..-0,2 m`, diameter `1,2 m`, kedalaman `2 m`) berdiri di dalam lapisan lumpur rawa gelap (`swampMudLight`/`swampMudDark`, `sand` + `patches`) tanpa menyentuh batu keras di dasar.
  - **Gerbang Tol Sedyatmo (S05b):** Gantry rambu jalan tol hijau (`tollGreen`) bertuliskan `Tol Prof. Sedyatmo` di sisi jalur akses bersebelahan bentang landasan pacu.
- **Posisi tokoh (`Person`, tinggi `1,72 m`):**
  - `Teknisi Landasan` berdiri di bahu landasan `(-2.8, 0, -13.5)` pada S01a (tampak 3/4 belakang memandang pesawat mendarat, `faceTurn` 14 frame) dan di `(-1.6, 0, -6.5)` pada S05a (menoleh halus melihat pesawat dan rambu warisan, `faceTurn` 14 frame).
- **Sumber cahaya:** Matahari siang terbuka (S01a), sorot analitis dingin bawah tanah (S01b), dan cahaya matahari senja miring keemasan (S05).

### Set B: `ancol-map-swamp-and-geotech` (Ruang Gambar Peta, Rawa Ancol 1961 & Bedah Akar Kelapa + Cakar Ayam — S02, S03, S04)
- **Ruang gambar & meja peraga (`S02a`, `S04c`):** Dinding plester ruang kerja (`plaster`), lantai beton (`patches`), bukaan jendela ke langit terang, dan meja kerja kayu (`wood`, tinggi `0,78 m`, ukuran `2,0 m × 1,2 m` di `(3.0, 0, -0.4)`) beralas kain (`fabric`, `color.prop.clothAccent`):
  - Pada `S02a`: peta Jakarta Utara–Cengkareng dengan pin `Ancol, Jakarta Utara`, kartu nama `Prof. Dr. Ir. Sedyatmo`, papan `1961`, dan kartu `7 Menara Listrik` (`affineTo`).
  - Pada `S04c`: bak peraga geoteknik 3D berisi dua pipa beton di tanah lunak transparan tempat panah biru `Tekanan Tanah Pasif` menyala mengunci pipa, berdampingan kartu sumber kecil (`UGM; ITB; Unila; Pemda DIY`, `affineTo`).
- **Lanskap rawa Ancol 1961 (`S02b`, `S03a`, `S03b`):** Hamparan air rawa dan lumpur (`swampWater`, `swampMudLight`, `patches` + `sand`), semak dan rumput rawa (`GrassTuft`, `Foliage`), jajaran `7` menara rangka baja listrik tegangan tinggi (`towerSteel`, tinggi `26 m`) di `S02b`, kaki menara dengan fondasi konvensional yang miring dan amblas ke lumpur di `S03a`, serta irisan tanah lunak memperlihatkan fondasi biasa terbenam bersama penghitung `5 Menara Tersisa` di `S03b`.
- **Tepian pohon kelapa & irisan geoteknik penuh (`S04a`, `S04b`, `S04d`):** Pohon kelapa tinggi (`bark`, `Foliage`, `palmRoot`) di tanah lunak dengan penampang akar serabut mencengkeram tanah (`S04a`), irisan dekat pelat beton `10–20 cm` monolit dengan pipa berdiameter `1,2 m` sedalam `2 m` (`S04b`), dan penampang barisan penuh pipa Cakar Ayam yang menyala biru-emas menyebarkan beban merata (`S04d`).

---

## Ringkasan 5 Adegan & 12 Shot `pov-3d` (Estimasi 54,8 dtk / 1.644 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5. Semua 12 shot mematuhi batas `check-camera-plan.mjs` (pitch `<= 70°`, setiap potong mengubah minimal 2 dari tinggi/sudut/jarak, roll `<= 4°`, drift `<= 5,2`).

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Shot `pov-3d` | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_LandasanRawa` | 1 | 0,0–8,2 | 0–246 | `establishing-shot` | `S01a` (OTS landasan pesawat), `S01b` (irisan bawah tanah pipa 2 m) | `day` / `cold` (`warm`→`night`) |
| `S02_Lokasi_Ancol1961` | 2 | 8,2–18,9 | 246–567 | `close-up-detail` | `S02a` (dekat meja peta Ancol 1961), `S02b` (lebar rawa & 7 menara listrik) | `day` (`warm`) |
| `S03_Ancaman_RawaAmbles` | 3 | 18,9–26,6 | 567–798 | `comparison` | `S03a` (kaki menara miring di lumpur), `S03b` (irisan ambles & 5 menara tersisa) | `tension` (`night`) |
| `S04_Rahasia_AkarKelapaPipa` | 4 | 26,6–42,5 | 798–1275 | `cutaway` | `S04a` (pohon kelapa & akar), `S04b` (irisan 10–20 cm & pipa 1,2 m), `S04c` (meja tekanan pasif), `S04d` (barisan pipa mengunci beban) | `aha` (`night`) |
| `S05_Warisan_SoettaTolSedyatmo` | 5 | 42,5–54,8 | 1275–1644 | `establishing-shot` | `S05a` (sedang teknisi & lencana Soetta/paten), `S05b` (lebar tarik mundur Tol Sedyatmo senja) | `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_LandasanRawa` (Beat 1 — Inversion Hook)
- **Frame range:** `0–246` (est. 8,2 dtk; 19 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:soetta-runway-3d`, `new:widebody-aircraft-3d`, `new:cakar-ayam-soil-cutaway-3d`, `kit:Person(modern-technician)`
- **Cerita terbaca tanpa suara:** Di tepi landasan Bandara Soekarno-Hatta, seorang teknisi menyaksikan pesawat ratusan ton mendarat mulus di atas aspal, lalu kamera memotong ke bawah tanah memperlihatkan landasan itu hanya bertumpu pada pelat beton tipis dan pipa pendek sedalam `2 m` di atas lumpur gelap.
- **Composition intent:** Membuka paradoks rekayasa dalam 3 detik pertama: pesawat ratusan ton di permukaan vs pelat tipis dan pipa pendek 2 meter di dalam lumpur di bawahnya. `CoverBadge` `THE ARCHITALES` dan judul cover tampil sejak frame 0.
- **Focal point:** Punggung `Teknisi Landasan` (`1,72 m`) memandang pesawat berbadan lebar mendarat (`S01a`), lalu potongan 3D pelat beton tipis + deretan pipa pendek dan mistar kedalaman `2 m` di lumpur (`S01b`).
- **Environment and subject arrangement:** Set A (`soetta-runway-and-cutaway`). Di `S01a`, kamera berdiri rendah di bahu landasan (`y = 1,55 → 1,75 m`) menampilkan aspal ber-marka putih (`patches`), peti alat kayu (`wood`), bendera angin kain (`fabric`), rumput bahu (`GrassTuft`), `Teknisi Landasan`, pesawat meluncur, dan langit `daySky`. Potong ke `S01b` di ruang irisan bawah tanah (`y = -1,6 → -1,3 m`) menampilkan pelat tipis monolit dengan pipa pendek `2 m` (`plaster` + `stone`) mencengkeram lumpur gelap (`sand` + `patches`), disertai kartu `Pesawat Ratusan Ton` dan mistar `2 m`.
- **Lighting & ambient:** Mood `day` pada `S01a` (`warm`) beralih ke dingin analitis (`cold`) pada `S01b`; motivated lights: matahari siang landasan (`runway-sun`) + lampu sorot bawah tanah (`cutaway-key`); `lightBeat` `sweep` saat memotong ke bawah permukaan pada f=114; ambient: awan bergeser di `daySky`, bendera angin berkibar, lampu tepi landasan berkedip, debu tanah tipis di potongan bawah.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `puppet-sway`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S01a` (`0–114`, OTS rendah 3/4 di bahu landasan Soekarno-Hatta): `keys: [{ at: 0, pos: [-4.8, 1.55, -19.5], target: [2.2, 4.6, 10.0], ease: "glide" }, { at: 114, pos: [-3.6, 1.75, -15.5], target: [2.8, 4.2, 12.0], ease: "settle" }]`, `drift: 2.2`, `focus: 24`, `dof: 0.18`.
  2. `S01b` (`114–246`, rendah 3/4 irisan bawah tanah pelat tipis & pipa pendek `2 m`, mengubah tinggi -3,35 m, sudut ~24°, jarak 2,0x): `keys: [{ at: 114, pos: [-7.5, -1.6, -10.5], target: [1.5, -0.9, 2.0], ease: "glide" }, { at: 246, pos: [-5.8, -1.3, -8.2], target: [1.8, -0.8, 3.0], ease: "settle" }]`, `drift: 2`, `focus: 14`, `dof: 0.2`.
- **focusPulls:** none
- **Transition:** Potong bersih pada ketukan beat minus 4 frame menuju meja peta ruang gambar S02 (`reason`: peralihan dari irisan landasan masa kini ke ruang gambar asal-usul 1961).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Lokasi_Ancol1961` (Beat 2 — Peta Ancol Jakarta Utara, Tahun 1961 & 7 Menara Listrik)
- **Frame range:** `246–567` (est. 10,7 dtk; 25 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:jakarta-ancol-map-table-3d`, `new:ancol-swamp-seven-towers-3d`
- **Cerita terbaca tanpa suara:** Di meja peta kayu ruang gambar, pin menyala di `Ancol, Jakarta Utara` bersama kartu nama `Prof. Dr. Ir. Sedyatmo`, papan `1961`, dan kartu `7 Menara Listrik`, lalu kamera melebar ke rawa Ancol memperlihatkan tujuh menara listrik baja menjulang dari lahan berair.
- **Composition intent:** Menempatkan lokasi geografis Ancol–Jakarta Utara secara jelas di awal dan memperkenalkan skala proyek 7 menara transmisi listrik 1961 tanpa karikatur wajah tokoh nyata.
- **Focal point:** Peta Jakarta Utara + pin `Ancol, Jakarta Utara`, kartu `Prof. Dr. Ir. Sedyatmo`, dan papan `1961` rata di meja kayu (`S02a`), lalu jajaran `7 Menara Listrik` di atas rawa Ancol (`S02b`).
- **Environment and subject arrangement:** Set B (`ancol-map-swamp-and-geotech`). Di `S02a`, kamera mendekat sudut 3/4 ke meja gambar kayu (`y = 0,78 m`, pitch `-24°`) beralas kain (`fabric`) di ruang gambar berdinding plester (`plaster`) berjendela terang; pin `Ancol, Jakarta Utara` berdenyut bersama kartu nama `Prof. Dr. Ir. Sedyatmo` dan papan `1961` (`affineTo`). Potong ke `S02b` di sisi tinggi rawa Ancol (`y = 9,5 → 11,2 m`) membuka hamparan air rawa, alang-alang (`GrassTuft`), dan `7` menara rangka baja transmisi listrik dengan penghitung `7 Menara Listrik`.
- **Lighting & ambient:** Mood `day` (`warm`); motivated light: cahaya jendela ruang gambar & lampu meja peta (`drafting-lamp`) + matahari siang rawa Ancol; `lightBeat` `pulse` pada f=296 saat pin `Ancol, Jakarta Utara` terkunci; ambient: denyut cincin peta, debu lembut di berkas cahaya jendela, awan meluncur di `daySky`, riak permukaan rawa.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S02a` (`246–408`, 3/4 dekat meja peta ruang gambar, mengubah tinggi +3,35 m, sudut ~35°, jarak 4,5x): `keys: [{ at: 246, pos: [1.2, 2.05, -2.5], target: [3.0, 0.78, -0.4], ease: "glide" }, { at: 408, pos: [1.7, 1.82, -2.0], target: [3.0, 0.78, -0.4], ease: "settle" }]`, `drift: 1.5`, `focus: 3.0`, `dof: 0.3`.
  2. `S02b` (`408–567`, lebar tinggi 3/4 membuka rawa Ancol & `7 Menara Listrik`, mengubah tinggi +7,68 m, sudut ~35°, jarak 22x): `keys: [{ at: 408, pos: [-24.0, 9.5, -48.0], target: [2.0, 8.5, 14.0], ease: "glide" }, { at: 567, pos: [-18.5, 11.2, -36.0], target: [2.5, 9.2, 18.0], ease: "glide" }]`, `drift: 2`, `focus: 62`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Crossfade 12 frame menuju langit mendung lembap S03 (`reason`: peralihan dari perkenalan lokasi dan skala ke ancaman lumpur rawa dan tenggat waktu di Beat 3).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Ancaman_RawaAmbles` (Beat 3 — Ancaman Tanah Rawa Lembek & 5 Menara Tersisa)
- **Frame range:** `567–798` (est. 7,7 dtk; 18 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `new:sinking-tower-footing-3d`, `new:remaining-five-towers-cutaway-3d`
- **Cerita terbaca tanpa suara:** Di rawa Ancol yang mendung dan lembek (`Tanah Rawa Lunak`), kaki menara berfondasi biasa miring dan terbenam ditekan panah merah beban (`Rawan Ambles`), sementara di penampang lumpur papan `5 Menara Tersisa` menyala merah di dekat tapak menara yang belum berdiri.
- **Composition intent:** Memperlihatkan masalah geoteknik yang kasat mata: tanah rawa terlalu lembek bagi fondasi konvensional, sementara lima dari tujuh menara masih berkejaran dengan waktu.
- **Focal point:** Kaki rangka baja menara miring di atas lumpur dengan panah merah tekan ke bawah (`S03a`), lalu penampang blok fondasi konvensional yang melesak di lumpur bersama penghitung `5 Menara Tersisa` (`S03b`).
- **Environment and subject arrangement:** Set B (`ancol-map-swamp-and-geotech`) dalam suasana gelap tegang (`tension`). Di `S03a`, kamera berdiri di tepi rawa (`y = 4,2 → 3,6 m`, Dutch roll `-3° → 2°`) melihat permukaan lumpur becek (`swampMudLight`/`swampWater`), papan `Tanah Rawa Lunak`, dan kaki menara miring dengan tanda `Rawan Ambles`. Potong ke `S03b` di bawah penampang lumpur (`y = -1,8 → -1,1 m`, roll `-4° → 4°`) memperlihatkan blok fondasi konvensional merosot miring dalam tanah gelap sementara `5` penanda tapak kosong dan papan `5 Menara Tersisa` berkedip merah.
- **Lighting & ambient:** Mood `tension` (`night`); motivated lights: langit mendung dingin rawa (`swamp-overcast`) + sorot peringatan merah pada fondasi miring (`hazard-beacon`); `lightBeat` `flash` merah-dingin pada f=720 saat blok fondasi melesak; ambient: kabut rendah rawa, gelembung/riak lumpur, getaran genggam (`drift: 5,2`), kedip penanda `5 Menara Tersisa`.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `pulse-ripple`, `kinetic-whip`, `spring-pop`
- **Shots (`pov-3d`, frame absolut):**
  1. `S03a` (`567–684`, 3/4 sedang dekat kaki menara miring di rawa lembek, mengubah tinggi -7,0 m, sudut ~58°, jarak 2,7x): `keys: [{ at: 567, pos: [12.5, 4.2, -16.0], target: [-1.0, 1.4, 2.0], roll: -3, ease: "glide" }, { at: 684, pos: [9.8, 3.6, -12.0], target: [-0.5, 1.0, 3.0], roll: 2, ease: "snap" }]`, `drift: 4`, `focus: 22`, `dof: 0.18`.
  2. `S03b` (`684–798`, rendah 3/4 irisan lumpur saat fondasi konvensional ambles & `5 Menara Tersisa` menyala, mengubah tinggi -5,4 m, sudut ~68°): `keys: [{ at: 684, pos: [-16.0, -1.8, -14.0], target: [0.5, 2.2, 4.0], roll: -4, ease: "glide" }, { at: 798, pos: [-13.2, -1.1, -10.5], target: [0.5, 2.6, 5.5], roll: 4, ease: "snap" }]`, `drift: 5.2`, `focus: 24`, `dof: 0.2`.
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.48]`, 18 frame) terbuka dari pusat lapisan lumpur untuk menyingkap rahasia inspirasi pohon kelapa dan Fondasi Cakar Ayam pada S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Rahasia_AkarKelapaPipa` (Beat 4 — Akar Pohon Kelapa, Pelat 10–20 cm, Pipa 1,2 m & Tekanan Tanah Pasif)
- **Frame range:** `798–1275` (est. 15,9 dtk; 37 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `new:coconut-palm-roots-cutaway-3d`, `new:cakar-ayam-slab-pipe-specs-3d`, `new:passive-earth-pressure-table-3d`, `new:cakar-ayam-load-spread-3d`, `new:source-card-mini`
- **Cerita terbaca tanpa suara:** Pohon kelapa di tanah lunak tetap tegak diterpa angin berkat serabut akar pendeknya (`Akar Pohon Kelapa`, `S04a`), lalu penampang 3D memperlihatkan pelat beton `10–20 cm` dicor menyatu dengan pipa beton berdiameter `1,2 m` sedalam `2 m` (`S04b`), meja peraga menunjukkan panah biru `Tekanan Tanah Pasif` mengunci pipa dari kiri-kanan (`S04c`), hingga seluruh barisan pipa menyala mengunci pelat tetap datar menyebarkan beban merata (`S04d`).
- **Composition intent:** Puncak "aha!" rekayasa dalam 4 potongan 3D berurutan mengikuti kalimat naskah persis: analogi alam pohon kelapa (`S04a`), dimensi nyata pelat & pipa (`S04b`), mekanisme tekanan tanah pasif di meja peraga (`S04c`), dan penguncian penyebaran beban di penampang penuh (`S04d`).
- **Focal point:** Serabut akar pohon kelapa mencengkeram gumpalan tanah (`S04a`), mistar `10–20 cm` dan `1,2 m` pada pelat + pipa monolit (`S04b`), bak peraga tekanan tanah pasif + kartu sumber (`UGM; ITB; Unila; Pemda DIY`) di meja kayu beralas kain (`S04c`), dan pelat kaku menyala biru-emas menyebarkan beban (`S04d`).
- **Environment and subject arrangement:** Set B (`ancol-map-swamp-and-geotech`) dalam suasana biru analitis (`aha`).
  - `S04a` berdiri 3/4 di tepi tanah rawa memperlihatkan batang pohon kelapa (`bark`) berpelepah (`Foliage`) bergoyang diterpa angin pantai, sementara irisan tanah di kakinya menyorot serabut akar pendek (`palmRoot`) yang menggenggam gumpalan tanah.
  - `S04b` memotong dekat ke irisan struktur Fondasi Cakar Ayam (`plaster` + `stone`) menampilkan pelat beton tipis bertulang (`10–20 cm`) yang dicor menyatu dengan silinder pipa vertikal selebar `1,2 m` dan kedalaman `2 m`.
  - `S04c` memotong dekat ke meja peraga kayu (`wood`) beralas kain (`fabric`) berisi model geoteknik dua pipa dalam lumpur transparan: saat beban turun dari atas, panah biru `Tekanan Tanah Pasif` (`flow-arrow-connector`) menyala dari kedua sisi lumpur mengunci pipa agar tidak miring, ditemani kartu sumber kecil (`UGM; ITB; Unila; Pemda DIY`, `affineTo`).
  - `S04d` memotong rendah lebar ke penampang penuh barisan pipa Cakar Ayam: seluruh pelat menyala biru-emas tetap rata dan menyebarkan panah gaya beban secara merata ke tanah lunak di bawahnya.
- **Lighting & ambient:** Mood `aha` (`night`); motivated lights: sorot analitis akar (`palm-cutaway-light`) + lampu meja peraga (`geotech-bench-lamp`) + pendar tekanan tanah pasif biru-emas (`passive-pressure-glow`); `lightBeats`: `pulse` biru terang pada f=1095 saat panah `Tekanan Tanah Pasif` mengunci pipa dan `sweep` emas-biru pada f=1215 saat seluruh pelat terkunci datar menyebar beban; ambient: pelepah kelapa berayun ditiup angin, kilau sambungan monolit beton, denyut panah tekanan pasif, partikel debu analitis.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S04a` (`798–924`, 3/4 tepi tanah lunak melihat pohon kelapa & irisan `Akar Pohon Kelapa`, mengubah tinggi +4,9 m, sudut ~66°, jarak 1,45x): `keys: [{ at: 798, pos: [15.0, 3.8, -24.0], target: [-1.0, 2.4, 2.0], ease: "glide" }, { at: 924, pos: [11.5, 3.2, -18.5], target: [-0.5, 1.8, 3.0], ease: "settle" }]`, `drift: 2`, `focus: 28`, `dof: 0.16`.
  2. `S04b` (`924–1044`, dekat 3/4 irisan pelat `10–20 cm` & pipa berdiameter `1,2 m`, mengubah tinggi -2,4 m, sudut ~64°, jarak 2,2x): `keys: [{ at: 924, pos: [-7.2, 0.8, -9.8], target: [0.4, -0.5, 0.8], ease: "glide" }, { at: 1044, pos: [-5.4, 0.6, -7.6], target: [0.6, -0.6, 1.2], ease: "settle" }]`, `drift: 1.5`, `focus: 12`, `dof: 0.24`.
  3. `S04c` (`1044–1155`, dekat 3/4 meja peraga `Tekanan Tanah Pasif` & kartu sumber, mengubah tinggi +1,32 m, sudut ~30°, jarak 3,5x): `keys: [{ at: 1044, pos: [1.3, 1.92, -2.5], target: [3.0, 0.90, -0.4], ease: "glide" }, { at: 1155, pos: [1.65, 1.78, -2.0], target: [3.0, 0.92, -0.4], ease: "settle" }]`, `drift: 1.5`, `focus: 2.9`, `dof: 0.3`.
  4. `S04d` (`1155–1275`, rendah lebar 3/4 barisan penuh pipa Cakar Ayam mengunci pelat menyebar beban, mengubah tinggi -2,98 m, sudut ~45°, jarak 9,5x): `keys: [{ at: 1155, pos: [-12.5, -1.2, -20.0], target: [1.5, 1.6, 5.0], ease: "glide" }, { at: 1275, pos: [-9.8, -0.5, -15.5], target: [1.8, 2.0, 7.0], ease: "snap" }]`, `drift: 1.5`, `focus: 28`, `dof: 0.16`.
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (42 frame sapuan cahaya senja keemasan, tanpa memendekkan timeline) membawa penonton kembali ke Bandara Soekarno-Hatta dan Tol Prof. Sedyatmo di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Warisan_SoettaTolSedyatmo` (Beat 5 — Warisan Bandara Soekarno-Hatta, Paten & Tol Prof. Sedyatmo)
- **Frame range:** `1275–1644` (est. 12,3 dtk termasuk buffer penutup 24 frame; 27 kata lisan)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:soetta-runway-3d`, `new:widebody-aircraft-3d`, `new:sedyatmo-toll-gantry-3d`, `kit:Person(modern-technician)`
- **Cerita terbaca tanpa suara:** Di tepi landasan Bandara Soekarno-Hatta bermandikan senja emas, seorang teknisi berdiri di dekat lencana `Bandara Soekarno-Hatta` dan kartu `Paten Berbagai Negara` saat pesawat meluncur mantap, lalu kamera menarik mundur lebar memperlihatkan gerbang rambu hijau `Tol Prof. Sedyatmo` berdampingan landasan bandara hingga tenang berhenti.
- **Composition intent:** Menutup kisah dengan rasa bangga atas karya rekayasa Indonesia yang terus bekerja setiap hari, menggemakan kembali landasan pesawat dari hook pembuka, dan berhenti bersih pada gambar payoff tanpa outro atau ajakan follow.
- **Focal point:** `Teknisi Landasan` yang menoleh halus di samping lencana `Bandara Soekarno-Hatta` dan `Paten Berbagai Negara` (`S05a`), lalu panorama senja gerbang `Tol Prof. Sedyatmo` dan pesawat di landasan (`S05b`).
- **Environment and subject arrangement:** Kembali ke Set A (`soetta-runway-and-cutaway`) dalam state `gold`. `S05a` membingkai sedang tepi landasan aspal (`patches`) dengan peti alat kayu (`wood`), bendera angin kain (`fabric`), `Teknisi Landasan` (menoleh halus via `faceTurn` 14 frame), lencana `Bandara Soekarno-Hatta`, dan kartu `Paten Berbagai Negara` (`affineTo`) saat pesawat meluncur gagah di belakangnya. Potong ke `S05b` lebar di sisi barat (`pos: [-16.0, 7.2, -38.0] → [-22.6, 9.8, -48.8]`) menarik mundur halus membuka gerbang rambu hijau `Tol Prof. Sedyatmo` dan bentang landasan pacu bermandikan cahaya senja emas hingga akhir buffer penutup 24 frame.
- **Lighting & ambient:** Mood `gold` (`gold`); motivated lights: sinar matahari senja rendah di cakrawala bandara (`runway-sunset`) + kilau lampu tepi landasan & papan tol (`toll-gantry-glow`); `lightBeat` `pulse` bloom emas hangat pada f=1555 saat tarik mundur melambat; ambient: partikel debu emas di udara senja, bendera angin berayun lembut, kerlip lampu landasan, pesawat meluncur tenang.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `staggered-cascade`, `spring-pop`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S05a` (`1275–1455`, sedang 3/4 di tepi landasan & lencana `Bandara Soekarno-Hatta` / `Paten Berbagai Negara`, mengubah tinggi +2,25 m, sudut ~40°, jarak 1,6x): `keys: [{ at: 1275, pos: [4.2, 1.75, -18.0], target: [-1.2, 2.4, -2.0], ease: "glide" }, { at: 1455, pos: [3.2, 1.90, -14.8], target: [-0.8, 2.6, 0.5], ease: "settle" }]`, `drift: 1.5`, `focus: 17`, `dof: 0.22`.
  2. `S05b` (`1455–1644`, lebar tarik mundur senja gerbang `Tol Prof. Sedyatmo` & landasan termasuk 24 frame buffer akhir, mengubah tinggi +5,3 m, sudut ~32°, jarak 3,2x): `keys: [{ at: 1455, pos: [-16.0, 7.2, -38.0], target: [2.0, 4.5, 12.0], ease: "glide" }, { at: 1618, pos: [-22.0, 9.6, -48.0], target: [2.0, 5.0, 16.0], ease: "settle" }, { at: 1644, pos: [-22.6, 9.8, -48.8], target: [2.0, 5.0, 16.4], ease: "glide" }]`, `drift: 1.5`, `focus: 58`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Tidak ada (tahan tenang pada gambar payoff sampai akhir buffer 24 frame; tanpa outro).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit

Setiap pasangan adegan berurutan mengubah minimal 2 dimensi komposisi dan sudut ruang 3D:
1. **S01 -> S02:** Skala & ruang (OTS landasan pesawat siang + irisan pipa 2 m bawah tanah -> dekat miring ke bawah pada meja peta kayu `Ancol, Jakarta Utara` 1961, lalu melebar tinggi melihat hamparan rawa dan 7 menara listrik).
2. **S02 -> S03:** Cahaya & sudut (siang hangat ruang gambar dan rawa terbuka -> mendung gelap `tension` dekat kaki menara miring, lalu rendah di bawah penampang lumpur dengan Dutch roll `-4° → 4°`).
3. **S03 -> S04:** Suasana & framing (getaran gelap fondasi ambles -> kit transition `iris` menuju biru analitis `aha` yang menyusuri pohon kelapa berakar serabut, irisan pelat `10–20 cm` + pipa `1,2 m`, dekat meja peraga tekanan pasif, hingga rendah lebar penguncian beban penuh).
4. **S04 -> S05:** Cahaya & jarak (bedah analitis biru di bawah tanah -> kit transition `light-leak` emas menuju tepi landasan Bandara Soekarno-Hatta dan teknisi modern, lalu tarik mundur lebar panorama gerbang `Tol Prof. Sedyatmo` bermandikan cahaya senja emas).

---

## Texture Plan (`Texture.tsx` + `texTf` untuk Gate 5 `production-spec.json`)
Mengikuti `style-direction.md` & `channel-defaults.json` (`motion-kit/cinema/Texture.tsx`, `paper: 0.4`, `line: 0.32`; setiap `TexOver` 3D memakai `tf={texTf(cs, worldPts)}`):
1. `concrete-slab-pipes-and-walls` (`wall`, S01–S05): `["plaster", "stone"]`
2. `runway-asphalt-and-swamp-soil` (`floor`, S01–S05): `["patches", "sand"]`
3. `drafting-table-crates-and-palm-trunk` (`wood`, S01, S02, S04, S05): `["wood", "woodV", "bark"]`
4. `table-cloth-and-runway-windsock` (`fabric`, S01, S02, S04, S05): `["fabric"]`
5. `ancol-swamp-and-palm-foliage` (S01, S02, S03, S04, S05): `["leaf", "grass"]`

**Bebas tekstur:** `NarrationCaptions`, `CoverBadge`, peta Jakarta Utara–Cengkareng, semua angka/teks pada papan dan rambu (`affineTo`), kartu nama `Prof. Dr. Ir. Sedyatmo`, kartu sumber kecil, panah beban/tekanan pasif, dan figur `Teknisi Landasan` `Person`.

---

## Audio Plan (Target ~2,0 dtk/cue, 28 cue pada ~54,8 dtk)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik (S04) dan payoff (S05). SFX di tiap aksi fisik, semua dibuat lokal via generator SFX (`sfxlib.py`).
- **Narasi:** Satu trek utuh Edge-TTS `id-ID-ArdiNeural`, buffer akhir 24 frame pada gambar payoff.
- **Planned cues (28 cue lintas 5 adegan, mengikuti rentang volume `channel-defaults.json`):**
  - **S01 (4 cue):** `runway-wind-loop` angin landasan terbuka (loop `0.05`, f=0), `jet-touchdown-pass` deru pesawat mendarat (movement `0.18`, f=30), `dive-whoosh` potong turun ke irisan tanah `2 m` (movement `0.17`, f=114), `pipe-chime` penanda `Pelat Tipis & Pipa Pendek` `2 m` (accent `0.30`, f=172).
  - **S02 (6 cue):** `whoosh` potong ke ruang gambar meja peta (movement `0.16`, f=248), `ping` pin `Ancol, Jakarta Utara` (accent `0.30`, f=296), `tap` kartu `Prof. Dr. Ir. Sedyatmo` & papan `1961` (accent `0.26`, f=352), `whoosh` buka lebar rawa Ancol (movement `0.17`, f=410), `tick-scale` penghitung `7 Menara Listrik` (accent `0.28`, f=468), `swamp-breeze-loop` angin rawa & dengung kabel (loop `0.05`, f=516).
  - **S03 (6 cue):** `swamp-overcast-loop` suasana mendung rawa lembek (loop `0.07`, f=568), `mud-squelch` lumpur lembek bergeser (movement `0.16`, f=612), `tower-tilt-creak` derit rangka baja miring (accent `0.31`, f=648), `whoosh` potong ke penampang lumpur (movement `0.16`, f=686), `footing-sink-thud` blok fondasi ambles ditekan beban (accent `0.33`, f=720), `alert-pulse` kedip `5 Menara Tersisa` (accent `0.29`, f=758).
  - **S04 (7 cue):** `iris-whoosh` masuk ke tepi pohon kelapa (movement `0.16`, f=802), `palm-wind-rustle` pelepah pohon kelapa diterpa angin (movement `0.15`, f=854), `whoosh-soft` potong dekat ke irisan pelat `10–20 cm` & pipa `1,2 m` (movement `0.15`, f=926), `spec-tap` mistar ukuran `10–20 cm` & `1,2 m` (accent `0.28`, f=982), `model-settle` masuk meja peraga geoteknik (accent `0.26`, f=1052), `passive-lock-pulse` panah `Tekanan Tanah Pasif` mengunci pipa (accent `0.32`, f=1095), `slab-spread-chime` barisan penuh Cakar Ayam mengunci beban merata (accent `0.34`, f=1215).
  - **S05 (5 cue):** `light-leak-swell` sapuan cahaya senja keemasan (movement `0.17`, f=1278), `dusk-runway-loop` ambien senja bandara tenang (loop `0.04`, f=1312), `chime` lencana `Bandara Soekarno-Hatta` & `Paten Berbagai Negara` (accent `0.30`, f=1375), `whoosh-soft` tarik mundur lebar gerbang `Tol Prof. Sedyatmo` (movement `0.15`, f=1458), `warm-land-swell` bloom senja pada gambar payoff (movement `0.17`, f=1555).

---

## Motion & Timing
- **Frame rate:** `30 fps`
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.*`, `motion.duration.*`, `motion.transition.overlapFrames: 20`).
- **Safe zones:** Dibaca dari `.motion/creative-brief.md` (`top >= 220px`, `bottom >= 320px`, `side >= 40px`).

## Sign-Off
- **Status:** APPROVED (Gate 4)
- **Date:** 2026-12-29
