# Storyboard: Gerbang Laut Maeslantkering — Gerbang Baja Berongga yang Sengaja Ditenggelamkan

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `pov-3d` (`motion-kit/pov/` + `motion-kit/cinema/Cinema.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) kamera 3D POV nyata berpindah dari dermaga kanal *Nieuwe Waterweg* selebar 360 meter menuju penampang ruang pemberat bawah air hingga ruang beton engsel bola 10 meter (bukan panggung 2D datar kabin mobil), (2) tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dengan langit siang `daySky` di pesisir Rotterdam, (3) peta Belanda (`affineTo`), kapal kargo kontainer, peraga botol kosong di bak air, layar komputer otomatis `BOS` (`+3 m NAP`), katup tangki pemberat, dan sendi bola baja `10 m` (`680 ton`) menggantikan cangkir kopi/timer HP, (4) koreografi cahaya lintas 4 suasana maritim (`day`, `cold`, `tension`, `aha`, `gold`).
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `THE ARCHITALES` & judul cover dari frame 0), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga bebas dari pita caption dan sudut lencana atas.
- **Stand-in, label dunia (`affineTo`), dan kostum:**
  - Figur `Teknisi Pelabuhan` (S01a, S04d, S05a) modern tanpa nama di Hoek van Holland / Rotterdam masa kini: rig `Person` (`motion-kit/pov/person.tsx`, tinggi `1,72 m`) dengan tampak depan, samping, dan belakang (`actor()`, `faceTurn` >= 14 frame), berpakaian kerja pelabuhan modern polos (rompi/jaket keselamatan kuning cerah dan helm pengaman) sesuai latar masa kini (disetujui pada Gate 3). Tidak ada tokoh sejarah bernama, tidak ada wajah karikatur, dan tidak ada figur manusia pada kilas balik banjir 1953 (S03a) sehingga bebas anakronisme.
  - Label dunia dipetakan ke permukaan papan/meja/layar 3D memakai `affineTo`: mistar `22 m · 7 Lantai`, kartu `Gerbang Berongga`, label `Diisi Air → Tenggelam`, peta Belanda + pin `Hoek van Holland, Belanda`, papan tahun `1997`, kartu `210 × 22 × 15 m`, mistar `Kanal 360 m`, papan `1953 · Badai Laut Utara`, palang `Jalur Kapal Terputus`, label `Botol Kosong vs Berisi`, layar `BOS · +3 m NAP`, label `Tangki Pemberat`, mistar `Engsel Bola 10 m · 680 Ton`, kartu sumber kecil (`Rijkswaterstaat; UGent`), lencana `Desember 2023 · Badai Pia`, label `Tutup Otomatis Pertama`, kartu `Delta Works · 1997`.

---

## Set Dunia 3D (Satuan Meter, `+y` Atas, `+z` Sepanjang Sumbu Kanal *Nieuwe Waterweg*)

### Set A: `rotterdam-canal-and-gates` (Dermaga, Kanal 360 m, Dua Gerbang Baja 22 m & Irisan Tangki Pemberat — S01, S03b, S05)
- **Ukuran ruang:**
  - **Dermaga & kanal (`y = 0,0 m` muka air normal, `y = +2,6 m` dermaga):** Kanal pelayaran *Nieuwe Waterweg* selebar tampak `360 m` (diproposisikan dalam ruang kamera 3D dengan bentang visual `x = -26..+26 m`, `z = -56..+72 m`) diapit tanggul berumput hijau (`GrassTuft`, `dikeGrass`), dermaga beton bertekstur (`patches`), peti alat kayu teknisi (`wood`, tinggi `0,68 m` di `(-4.2, 2.6, -18.5)`), dan tiang panji angin kain (`fabric`, `color.prop.clothAccent`) di `(-6.2, 2.6, -14.0)`, di bawah langit `daySky` (S01a) atau langit pagi keemasan (S05).
  - **Dua gerbang baja lengkung & dok kering:** Sepasang gerbang baja putih berongga (`gateSteelLight`/`gateSteelMid`, setinggi `22 m` dan panjang `210 m` proporsional di tengah kanal) dengan lengan rangka pipa baja (`trussSteel`) yang bertumpu ke dok kering beton (`plaster` + `stone`) di sisi kiri dan kanan kanal.
  - **Irisan bawah air 3D (`y = -4,0..+2,0 m`, S01b & S04c):** Penampang melintang dinding baja gerbang yang memperlihatkan ruang pemberat berongga, katup pemasukan air, aliran air laut masuk (`ballastWater`), dan ambang beton dasar kanal (`stone` + `sand`) tempat gerbang duduk kokoh.
  - **Kapal kargo kontainer (S02b, S03b, S05b):** Kapal kontainer merah-biru-kuning meluncur di jalur tengah kanal (tertahan di depan tembok permanen pada S03b, melintas bebas kembali pada S05b).
- **Posisi tokoh (`Person`, tinggi `1,72 m`):**
  - `Teknisi Pelabuhan` berdiri di dermaga `(-3.2, 2.6, -18.0)` pada S01a (tampak 3/4 belakang memandang dua gerbang 22 m menutup, `faceTurn` 14 frame) dan di `(1.2, 2.6, -14.0)` pada S05a (menoleh halus melihat gerbang mengapung kembali di cahaya pagi, `faceTurn` 14 frame).
- **Sumber cahaya:** Cahaya siang pesisir berangin (S01a), sorot dingin bawah air pada irisan tangki pemberat (S01b), gelap badai biru kelabu (S03b), dan sinar matahari pagi miring keemasan (S05).

### Set B: `control-room-dike-and-balljoint` (Ruang Kontrol Peta Belanda, Tanggul Badai 1953, Meja Peraga Botol & Rumah Engsel Bola 10 m — S02, S03a, S04)
- **Ruang kontrol & meja peraga (`S02a`, `S04a`):** Dinding plester ruang kontrol (`plaster`), lantai beton (`patches`), jendela lebar menghadap kanal, dan meja kerja kayu (`wood`, tinggi `0,78 m`, ukuran `2,0 m × 1,2 m` di `(3.0, 0, -0.4)`) beralas kain (`fabric`, `color.prop.clothAccent`):
  - Pada `S02a`: peta pesisir Belanda–Laut Utara dengan pin `Hoek van Holland, Belanda`, papan `1997`, dan kartu `210 × 22 × 15 m` (`affineTo`).
  - Pada `S04a`: akuarium kaca peraga berisi air dan botol plastik kosong yang mengapung lalu tenggelam saat diisi air (`Botol Kosong vs Berisi`, `affineTo`).
- **Tanggul badai 1953 (`S03a`):** Lereng tanggul pesisir berumput basah (`dikeGrassDark`, `GrassTuft`, `patches`) di bawah awan badai pekat dan hujan miring saat gelombang tinggi Laut Utara menghantam tanggul di dekat papan `1953 · Badai Laut Utara` (tanpa figur manusia).
- **Balkon konsol `BOS` & ruang engsel bola 10 m (`S04b`, `S04d`):**
  - Pada `S04b`: balkon ruang kontrol menampilkan panel layar `BOS · +3 m NAP` (`bosScreen`/`bosGlow`, `affineTo`) yang memicu dua gerbang berongga di luar jendela mengapung keluar dan menutup kanal 360 m.
  - Pada `S04d`: ruang beton lengkung darat (`plaster` + `stone`) berisi engsel bola baja masif berdiameter `10 m` (`ballJointSteel`/`ballJointHighlight`, `680 ton`) duduk di mangkuk fondasi dengan figur `Teknisi Pelabuhan` (`1,72 m`) di tangga inspeksi `(-2.4, 0, -8.2)` sebagai pembanding skala, panah biru-merah penyaluran gaya ombak ke fondasi, serta kartu sumber kecil (`Rijkswaterstaat; UGent`, `affineTo`).

---

## Ringkasan 5 Adegan & 12 Shot `pov-3d` (Estimasi 54,5 dtk / 1.635 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5. Semua 12 shot mematuhi batas `check-camera-plan.mjs` (pitch `<= 70°`, setiap potong mengubah minimal 2 dari tinggi/sudut/jarak, roll `<= 4°`, drift `<= 4,8`).

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Shot `pov-3d` | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_GerbangBerongga` | 1 | 0,0–7,7 | 0–231 | `establishing-shot` | `S01a` (OTS dermaga gerbang 22 m), `S01b` (irisan ruang pemberat terisi air) | `day` / `cold` (`warm`→`night`) |
| `S02_Lokasi_HoekVanHolland1997` | 2 | 7,7–18,8 | 231–564 | `close-up-detail` | `S02a` (dekat meja peta Belanda 1997), `S02b` (lebar kanal 360 m & kapal kargo) | `day` (`warm`) |
| `S03_Ancaman_Badai1953Blokade` | 3 | 18,8–27,8 | 564–834 | `comparison` | `S03a` (tanggul badai Laut Utara 1953), `S03b` (tembok permanen memutus kapal kargo) | `tension` (`night`) |
| `S04_Rahasia_BotolBOSBallJoint` | 4 | 27,8–42,8 | 834–1284 | `cutaway` | `S04a` (meja peraga botol di air), `S04b` (layar BOS +3 m & gerbang mengapung), `S04c` (katup isi air tenggelam ke dasar), `S04d` (ruang engsel bola 10 m · 680 ton) | `aha` (`night`) |
| `S05_Warisan_BadaiPia2023` | 5 | 42,8–54,5 | 1284–1635 | `establishing-shot` | `S05a` (sedang teknisi & gerbang mengapung pagi 2023), `S05b` (lebar tarik mundur kanal terbuka & kapal melintas) | `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_GerbangBerongga` (Beat 1 — Inversion Hook)
- **Frame range:** `0–231` (est. 7,7 dtk; 18 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:maeslantkering-canal-gates-3d`, `new:ballast-chamber-cutaway-3d`, `kit:Person(modern-port-technician)`
- **Cerita terbaca tanpa suara:** Di dermaga Pelabuhan Rotterdam, seorang teknisi pelabuhan menengadah ke dua dinding baja putih setinggi `22 m` (`7 Lantai`) yang berayun menutup kanal, lalu kamera memotong ke penampang dalam gerbang yang berongga dan sengaja diisi air hingga turun tenggelam mengunci dasar kanal.
- **Composition intent:** Membuka paradoks rekayasa dalam 3 detik pertama: pintu baja raksasa setinggi tujuh lantai yang dibuat kosong justru diisi air agar tenggelam menahan badai. `CoverBadge` `THE ARCHITALES` dan judul cover tampil sejak frame 0.
- **Focal point:** Punggung `Teknisi Pelabuhan` (`1,72 m`) menatap dua gerbang lengkung `22 m` bertemu di kanal (`S01a`), lalu irisan ruang berongga yang terisi air hingga menyentuh ambang beton dasar (`S01b`).
- **Environment and subject arrangement:** Set A (`rotterdam-canal-and-gates`). Di `S01a`, kamera berdiri rendah di dermaga (`y = 4,2 → 4,4 m`, sekitar tinggi bahu teknisi di atas dermaga `y = 2,6 m`) menampilkan dermaga beton (`patches`), peti alat kayu (`wood`), panji angin kain (`fabric`), tanggul rumput (`GrassTuft`), `Teknisi Pelabuhan`, dua gerbang baja putih lengkung `22 m`, mistar `22 m · 7 Lantai`, dan langit `daySky`. Potong ke `S01b` di ruang irisan bawah air (`y = -2,4 → -1,9 m`) menampilkan rongga dalam dinding baja (`plaster` + `stone`) terisi air biru (`ballastWater`) hingga duduk di dasar kanal (`sand` + `stone`), disertai kartu `Gerbang Berongga` dan `Diisi Air → Tenggelam`.
- **Lighting & ambient:** Mood `day` pada `S01a` (`warm`) beralih ke dingin bawah air (`cold`) pada `S01b`; motivated lights: cahaya matahari pesisir (`harbor-sun`) + sorot dingin penampang bawah air (`ballast-cutaway-key`); `lightBeat` `sweep` saat memotong ke penampang bawah air pada f=111; ambient: awan bergeser di `daySky`, ombak kanal dan buih putih, panji angin berkibar, gelembung air mengisi ruang pemberat.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `puppet-sway`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S01a` (`0–111`, OTS rendah 3/4 di dermaga *Nieuwe Waterweg* menengadah ke gerbang `22 m`): `keys: [{ at: 0, pos: [-5.2, 4.2, -24.0], target: [2.0, 11.8, 16.0], ease: "glide" }, { at: 111, pos: [-3.8, 4.4, -19.5], target: [2.5, 12.2, 18.0], ease: "settle" }]`, `drift: 2.2`, `focus: 38`, `dof: 0.16`.
  2. `S01b` (`111–231`, rendah 3/4 penampang ruang pemberat terisi air dan turun ke ambang dasar, mengubah tinggi -6,8 m, sudut ~28°, jarak 1,9x): `keys: [{ at: 111, pos: [-9.5, -2.4, -14.0], target: [1.5, -1.2, 3.0], ease: "glide" }, { at: 231, pos: [-7.4, -1.9, -11.0], target: [1.8, -1.0, 4.0], ease: "settle" }]`, `drift: 2`, `focus: 18`, `dof: 0.2`.
- **focusPulls:** none
- **Transition:** Potong bersih pada ketukan beat minus 4 frame menuju meja peta ruang kontrol S02 (`reason`: peralihan dari irisan mekanisme gerbang ke lokasi geografis dan ukuran nyata di ruang kontrol).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Lokasi_HoekVanHolland1997` (Beat 2 — Peta Hoek van Holland 1997 & Kanal 360 Meter)
- **Frame range:** `231–564` (est. 11,1 dtk; 26 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:netherlands-rotterdam-map-table-3d`, `new:nieuwe-waterweg-360m-canal-3d`, `new:cargo-container-ship-3d`
- **Cerita terbaca tanpa suara:** Di meja peta kayu ruang kontrol, pin menyala di `Hoek van Holland, Belanda` bersama papan tahun `1997` dan kartu ukuran `210 × 22 × 15 m`, lalu kamera melebar tinggi melintasi kanal pelayaran `360 m` tempat dua dok gerbang mengapit kapal kargo besar yang melintas.
- **Composition intent:** Menempatkan lokasi geografis Belanda–Rotterdam secara jelas di awal serta menunjukkan lebar kanal pelayaran 360 meter dengan pembanding skala kapal kargo nyata.
- **Focal point:** Peta pesisir Belanda + pin `Hoek van Holland, Belanda` dan papan `1997` rata di meja kayu (`S02a`), lalu mistar bentang `Kanal 360 m` melintasi dua dok gerbang dan kapal kargo kontainer (`S02b`).
- **Environment and subject arrangement:** Set B (`control-room-dike-and-balljoint`) di `S02a` dan Set A (`rotterdam-canal-and-gates`) di `S02b`. Di `S02a`, kamera mendekat sudut 3/4 ke meja peta kayu (`y = 0,78 m`, pitch `-24°`) beralas kain (`fabric`) di ruang kontrol berdinding plester (`plaster`) berjendela terang; pin `Hoek van Holland, Belanda` berdenyut bersama papan `1997` dan kartu `210 × 22 × 15 m` (`affineTo`). Potong ke `S02b` di posisi tinggi 3/4 (`y = 11,5 → 13,0 m`) membuka panorama dua dok kering lengkung di kiri-kanan kanal, kapal kargo kontainer melintas tengah, dan mistar lebar `Kanal 360 m`.
- **Lighting & ambient:** Mood `day` (`warm`); motivated lights: lampu meja kontrol (`control-desk-lamp`) + cahaya jendela dan matahari siang pesisir; `lightBeat` `pulse` pada f=285 saat pin `Hoek van Holland, Belanda` terkunci; ambient: denyut cincin peta, debu lembut di berkas cahaya jendela, awan meluncur di `daySky`, riak jejak buritan kapal kargo.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S02a` (`231–396`, 3/4 dekat meja peta Belanda di ruang kontrol, mengubah tinggi +3,95 m, sudut ~40°, jarak 6,1x): `keys: [{ at: 231, pos: [1.2, 2.05, -2.5], target: [3.0, 0.78, -0.4], ease: "glide" }, { at: 396, pos: [1.65, 1.82, -2.0], target: [3.0, 0.78, -0.4], ease: "settle" }]`, `drift: 1.5`, `focus: 3.0`, `dof: 0.3`.
  2. `S02b` (`396–564`, lebar tinggi 3/4 membuka panorama kanal `360 m`, dua dok kering & kapal kargo, mengubah tinggi +9,68 m, sudut ~30°, jarak 28x): `keys: [{ at: 396, pos: [-26.0, 11.5, -52.0], target: [2.0, 5.0, 18.0], ease: "glide" }, { at: 564, pos: [-20.0, 13.0, -40.0], target: [2.5, 5.5, 22.0], ease: "glide" }]`, `drift: 2`, `focus: 68`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Crossfade 12 frame menuju langit badai gelap S03 (`reason`: peralihan dari panorama kanal tenang ke kilas balik bencana badai Laut Utara 1953 dan dilema blokade kapal di Beat 3).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Ancaman_Badai1953Blokade` (Beat 3 — Ancaman Badai 1953 & Dilema Tembok Permanen)
- **Frame range:** `564–834` (est. 9,0 dtk; 21 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `new:north-sea-1953-dike-storm-3d`, `new:permanent-dam-ship-blockade-3d`
- **Cerita terbaca tanpa suara:** Ombak pasang badai Laut Utara menghantam tanggul pesisir di dekat papan `1953 · Badai Laut Utara` (`S03a`), lalu di kanal pelayaran tembok bendungan permanen yang turun menutup penuh langsung menghentikan kapal kargo di balik tanda palang merah `Jalur Kapal Terputus` (`S03b`).
- **Composition intent:** Membangun dua tekanan sekaligus: ancaman nyata banjir badai Laut Utara sejak 1953 dan alasan mengapa solusi bendungan tetap tidak dapat dipakai di jalur pelabuhan utama Rotterdam.
- **Focal point:** Gelombang gelap menghantam tanggul hijau basah dan papan `1953` (`S03a`), lalu kapal kargo kontainer tertahan di depan dinding beton permanen berpalang merah `Jalur Kapal Terputus` (`S03b`).
- **Environment and subject arrangement:** Set B (`S03a`) dan Set A (`S03b`) dalam suasana gelap tegang (`tension`). Di `S03a`, kamera berdiri miring (`y = 6,4 → 5,5 m`, Dutch roll `-3° → 2°`) menyusuri tanggul berumput basah (`GrassTuft`, `patches`) yang diterjang ombak tinggi dan hujan miring dengan papan `1953 · Badai Laut Utara` (tanpa figur manusia era 1953). Potong ke `S03b` rendah di permukaan kanal (`y = 2,2 → 2,8 m`, roll `-4° → 3,5°`) ketika dinding bendungan permanen menutup penuh jalur kapal dan kapal kargo berhenti tertahan di depan tanda palang merah `Jalur Kapal Terputus`.
- **Lighting & ambient:** Mood `tension` (`night`); motivated lights: kilatan awan badai Laut Utara (`north-sea-lightning`) + lampu peringatan merah palang kanal (`blockade-beacon`); `lightBeat` `flash` dingin-merah pada f=752 saat tembok permanen menutup jalur kapal; ambient: curah hujan miring deras, buih ombak tinggi menghantam tanggul, getaran genggam (`drift: 4,8`), kedip rambu palang merah.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `pulse-ripple`, `kinetic-whip`, `spring-pop`
- **Shots (`pov-3d`, frame absolut):**
  1. `S03a` (`564–699`, 3/4 sedang di tanggul pesisir diterjang badai Laut Utara `1953`, mengubah tinggi -6,6 m, sudut ~55°, jarak 2,1x): `keys: [{ at: 564, pos: [14.5, 6.4, -22.0], target: [-2.0, 1.8, 4.0], roll: -3, ease: "glide" }, { at: 699, pos: [11.2, 5.5, -17.0], target: [-1.5, 1.6, 5.5], roll: 2, ease: "snap" }]`, `drift: 4.2`, `focus: 28`, `dof: 0.16`.
  2. `S03b` (`699–834`, rendah 3/4 di kanal saat tembok permanen memblokir kapal kargo, mengubah tinggi -3,75 m, sudut ~62°, jarak 1,43x): `keys: [{ at: 699, pos: [-14.0, 2.65, -26.0], target: [2.0, 4.2, 8.0], roll: -4, ease: "glide" }, { at: 834, pos: [-11.0, 3.1, -20.5], target: [2.0, 4.5, 9.5], roll: 3.5, ease: "snap" }]`, `drift: 4.8`, `focus: 34`, `dof: 0.18`.
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.48]`, 18 frame) terbuka dari pusat dinding kanal untuk menyingkap rahasia analogi botol kosong dan mekanisme Maeslantkering pada S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Rahasia_BotolBOSBallJoint` (Beat 4 — Analogi Botol, Komputer BOS +3 m, Tangki Pemberat & Engsel Bola 10 m)
- **Frame range:** `834–1284` (est. 15,0 dtk; 35 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `product-ui-panel`, `new:bottle-buoyancy-table-3d`, `new:bos-console-floating-gates-3d`, `new:ballast-valve-sinking-cutaway-3d`, `new:ball-joint-10m-chamber-3d`, `new:source-card-mini`, `kit:Person(modern-port-technician)`
- **Cerita terbaca tanpa suara:** Di meja peraga, botol plastik kosong mengapung ringan lalu tenggelam saat diisi air (`Botol Kosong vs Berisi`, `S04a`), layar komputer `BOS · +3 m NAP` memicu dua gerbang berongga mengapung berayun menutup kanal (`S04b`), katup air membanjiri ruang pemberat hingga gerbang tenggelam duduk di ambang beton dasar (`S04c`), lalu di ruang beton darat seorang teknisi berdiri mungil di depan engsel bola baja `10 m · 680 Ton` yang menyala menahan panah dorongan ombak (`S04d`).
- **Composition intent:** Puncak "aha!" rekayasa dalam 4 potongan 3D berurutan mengikuti kalimat naskah persis: analogi botol kosong di air (`S04a`), pemicu komputer otomatis + gerbang mengapung (`S04b`), pengisian katup air agar tenggelam mengunci dasar (`S04c`), dan engsel bola baja 10 meter penahan dorongan ombak (`S04d`).
- **Focal point:** Botol plastik di akuarium meja kayu (`S04a`), layar `BOS · +3 m NAP` (`product-ui-panel` via `affineTo`) dan gerak berayun dua gerbang (`S04b`), katup terbuka + air biru mengisi `Tangki Pemberat` (`S04c`), dan engsel bola baja `10 m · 680 Ton` di samping `Teknisi Pelabuhan` (`1,72 m`) beserta kartu sumber kecil (`Rijkswaterstaat; UGent`) (`S04d`).
- **Environment and subject arrangement:** Set B (`S04a`, `S04b`, `S04d`) dan Set A (`S04c`) dalam suasana biru analitis (`aha`).
  - `S04a` memotong dekat ke meja kayu ruang kontrol (`wood`) beralas kain (`fabric`) dengan bak air bening: botol kosong mengapung lalu diisi air hingga turun diam di dasar akuarium (`Botol Kosong vs Berisi`).
  - `S04b` memotong ke balkon kontrol: panel layar `BOS · +3 m NAP` (`bosScreen`/`bosGlow`) menyala di depan, sementara di balik jendela kedua gerbang baja berongga mengapung keluar dari dok kering dan bertemu di tengah kanal 360 m.
  - `S04c` menyelam ke potongan 3D dinding baja gerbang: katup terbuka, air mengalir deras mengisi `Tangki Pemberat`, dan gerbang turun duduk terkunci pada ambang beton dasar kanal (`stone` + `sand`).
  - `S04d` memotong rendah masuk ke rumah beton lengkung darat (`plaster` + `stone`): `Teknisi Pelabuhan` (`1,72 m`) berdiri mungil di depan engsel bola baja berdiameter `10 m` (`680 ton`) yang menyala biru-emas saat panah gaya ombak (`flow-arrow-connector`) diredam masuk ke fondasi beton, ditemani kartu sumber kecil (`Rijkswaterstaat; UGent`, `affineTo`).
- **Lighting & ambient:** Mood `aha` (`night`); motivated lights: lampu meja peraga botol (`bench-key-light`) + pendar layar `BOS` (`bos-console-glow`) + sorot engsel bola (`balljoint-spot`); `lightBeats`: `pulse` biru terang pada f=984 saat layar `BOS` menyala `+3 m NAP` dan `sweep` biru-emas pada f=1224 saat engsel bola `10 m` menyala menahan gaya ombak; ambient: riak air dalam akuarium botol, kedip indikator konsol `BOS`, gelembung arus mengisi tangki pemberat, denyut panah gaya di sekitar engsel bola.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S04a` (`834–936`, 3/4 dekat meja peraga `Botol Kosong vs Berisi`, mengubah tinggi -0,85 m, sudut ~40°, jarak 11x): `keys: [{ at: 834, pos: [1.25, 1.95, -2.5], target: [3.0, 0.92, -0.4], ease: "glide" }, { at: 936, pos: [1.60, 1.80, -2.0], target: [3.0, 0.92, -0.4], ease: "settle" }]`, `drift: 1.5`, `focus: 2.9`, `dof: 0.3`.
  2. `S04b` (`936–1056`, sedang-lebar 3/4 dari balkon konsol `BOS · +3 m NAP` melihat dua gerbang mengapung menutup kanal, mengubah tinggi +7,4 m, sudut ~26°, jarak 20x): `keys: [{ at: 936, pos: [-16.0, 9.2, -32.0], target: [3.0, 4.0, 12.0], ease: "glide" }, { at: 1056, pos: [-12.0, 8.6, -25.0], target: [3.5, 4.2, 14.0], ease: "settle" }]`, `drift: 1.8`, `focus: 44`, `dof: 0.16`.
  3. `S04c` (`1056–1170`, rendah 3/4 potongan katup air mengisi `Tangki Pemberat` hingga tenggelam mengunci dasar, mengubah tinggi -10,4 m, sudut ~60°, jarak 2,1x): `keys: [{ at: 1056, pos: [10.5, -1.8, -14.0], target: [-1.0, -0.6, 2.5], ease: "glide" }, { at: 1170, pos: [8.2, -1.2, -10.5], target: [-0.8, -0.5, 3.2], ease: "snap" }]`, `drift: 2`, `focus: 18`, `dof: 0.22`.
  4. `S04d` (`1170–1284`, rendah 3/4 ruang beton engsel bola `10 m · 680 Ton` bersama `Teknisi Pelabuhan`, mengubah tinggi +2,8 m, sudut ~65°, jarak 1,28x): `keys: [{ at: 1170, pos: [-7.8, 1.6, -15.5], target: [1.5, 5.2, 3.0], ease: "glide" }, { at: 1284, pos: [-6.0, 2.1, -12.0], target: [1.5, 5.5, 4.0], ease: "snap" }]`, `drift: 1.5`, `focus: 20`, `dof: 0.2`.
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (42 frame sapuan cahaya pagi keemasan, tanpa memendekkan timeline) membawa penonton ke suasana pagi pasca-badai Desember 2023 di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Warisan_BadaiPia2023` (Beat 5 — Desember 2023 Badai Pia, Gerbang Mengapung Kembali & Payoff)
- **Frame range:** `1284–1635` (est. 11,7 dtk termasuk buffer penutup 24 frame; 25 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:maeslantkering-canal-gates-3d`, `new:cargo-container-ship-3d`, `kit:Person(modern-port-technician)`
- **Cerita terbaca tanpa suara:** Bermandikan cahaya pagi keemasan, seorang teknisi berdiri di dermaga dekat lencana `Desember 2023 · Badai Pia` dan `Tutup Otomatis Pertama` saat air dipompa keluar dan dua gerbang baja mengapung naik kembali, lalu kamera menarik mundur lebar memperlihatkan kedua gerbang mundur ke dok kering sementara kapal kargo kembali melintas tenang melewati lencana `Delta Works · 1997`.
- **Composition intent:** Menutup kisah dengan bukti nyata keandalan rekayasa Desember 2023, menggemakan kembali gerbang baja 22 meter dari hook pembuka dalam kondisi mengapung kembali, dan berhenti bersih pada gambar payoff tanpa outro atau ajakan follow.
- **Focal point:** `Teknisi Pelabuhan` menoleh halus di samping lencana `Desember 2023 · Badai Pia` saat gerbang terangkat mengapung (`S05a`), lalu panorama pagi keemasan kanal Rotterdam yang kembali terbuka dilintasi kapal kargo (`S05b`).
- **Environment and subject arrangement:** Kembali ke Set A (`rotterdam-canal-and-gates`) dalam state `gold`. `S05a` membingkai sedang tepi dermaga beton (`patches`) dengan peti alat kayu (`wood`), panji angin kain (`fabric`), `Teknisi Pelabuhan` (menoleh halus via `faceTurn` 14 frame), lencana `Desember 2023 · Badai Pia`, dan `Tutup Otomatis Pertama` (`affineTo`) saat pompa membuang air dan kedua gerbang terangkat mengapung. Potong ke `S05b` lebar tinggi (`pos: [-18.0, 8.2, -42.0] → [-25.2, 10.9, -54.0]`) menarik mundur halus membuka dua gerbang mundur ke dok kering dan kapal kargo meluncur tenang melewati kartu `Delta Works · 1997` hingga akhir buffer penutup 24 frame.
- **Lighting & ambient:** Mood `gold` (`gold`); motivated lights: sinar matahari pagi rendah di cakrawala Rotterdam (`morning-harbor-sun`) + kilau pantulan air kanal keemasan (`canal-gold-sheen`); `lightBeat` `pulse` bloom emas hangat pada f=1545 saat tarik mundur melambat; ambient: partikel kabut pagi keemasan, panji angin berayun lembut, ombak tenang berkilau, kapal kargo meluncur halus.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `staggered-cascade`, `spring-pop`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S05a` (`1284–1461`, sedang 3/4 di dermaga pagi emas & lencana `Desember 2023 · Badai Pia`, mengubah tinggi +0,75 m, sudut ~44°, jarak 1,29x): `keys: [{ at: 1284, pos: [6.2, 2.35, -25.5], target: [-1.5, 3.6, 0.5], ease: "glide" }, { at: 1461, pos: [4.8, 2.55, -20.5], target: [-1.0, 3.8, 2.5], ease: "settle" }]`, `drift: 1.5`, `focus: 25`, `dof: 0.22`.
  2. `S05b` (`1461–1635`, lebar tarik mundur pagi keemasan gerbang membuka & kapal melintas termasuk 24 frame buffer akhir, mengubah tinggi +6,4 m, sudut ~34°, jarak 2,75x): `keys: [{ at: 1461, pos: [-18.0, 8.2, -42.0], target: [2.0, 4.8, 14.0], ease: "glide" }, { at: 1611, pos: [-24.5, 10.6, -53.0], target: [2.0, 5.2, 18.0], ease: "settle" }, { at: 1635, pos: [-25.2, 10.9, -54.0], target: [2.0, 5.2, 18.4], ease: "glide" }]`, `drift: 1.5`, `focus: 60`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Tidak ada (tahan tenang pada gambar payoff sampai akhir buffer 24 frame; tanpa outro).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit

Setiap pasangan adegan berurutan mengubah minimal 2 dimensi komposisi dan sudut ruang 3D:
1. **S01 -> S02:** Skala & ruang (OTS rendah dermaga gerbang 22 m + irisan tangki pemberat bawah air -> dekat miring ke bawah pada meja peta kayu `Hoek van Holland, Belanda` 1997, lalu melebar tinggi melihat kanal 360 m dan kapal kargo).
2. **S02 -> S03:** Cahaya & sudut (siang terang ruang kontrol dan kanal -> badai gelap `tension` di tanggul Laut Utara 1953, lalu rendah di permukaan air dengan Dutch roll `-4° → 3,5°` saat tembok permanen menghentikan kapal).
3. **S03 -> S04:** Suasana & framing (gelap blokade kapal -> kit transition `iris` menuju biru analitis `aha` yang bergerak dari dekat meja peraga botol, ke balkon konsol `BOS`, menyelam ke potongan katup tangki pemberat, hingga rendah menengadah ke ruang engsel bola 10 m).
4. **S04 -> S05:** Cahaya & jarak (bedah analitis biru ruang engsel bola -> kit transition `light-leak` emas menuju dermaga pagi Desember 2023 dan teknisi modern, lalu tarik mundur lebar panorama kanal terbuka bermandikan cahaya pagi keemasan).

---

## Texture Plan (`Texture.tsx` + `texTf` untuk Gate 5 `production-spec.json`)
Mengikuti `style-direction.md` & `channel-defaults.json` (`motion-kit/cinema/Texture.tsx`, `paper: 0.4`, `line: 0.32`; setiap `TexOver` 3D memakai `tf={texTf(cs, worldPts)}`):
1. `concrete-docks-pivot-chamber-and-walls` (`wall`, S01–S05): `["plaster", "stone"]`
2. `quay-pavement-canal-sill-and-dike` (`floor`, S01–S05): `["patches", "sand"]`
3. `control-desk-demo-table-and-crates` (`wood`, S01, S02, S04, S05): `["wood", "woodV"]`
4. `table-cloth-and-harbor-windsock` (`fabric`, S01, S02, S04, S05): `["fabric"]`
5. `dutch-dike-grass` (S01, S02, S03, S05): `["grass"]`

**Bebas tekstur:** `NarrationCaptions`, `CoverBadge`, peta Belanda–Rotterdam, layar konsol `BOS`, semua angka/teks pada papan dan kartu (`affineTo`), kartu sumber kecil, panah arus/gaya ombak, dan figur `Teknisi Pelabuhan` `Person`.

---

## Audio Plan (Target ~2,0 dtk/cue, 28 cue pada ~54,5 dtk)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik (S04) dan payoff (S05). SFX di tiap aksi fisik, semua dibuat lokal via generator SFX (`sfxlib.py`).
- **Narasi:** Satu trek utuh Edge-TTS `id-ID-ArdiNeural`, buffer akhir 24 frame pada gambar payoff.
- **Planned cues (28 cue lintas 5 adegan, mengikuti rentang volume `channel-defaults.json`):**
  - **S01 (4 cue):** `harbor-wind-loop` angin pesisir pelabuhan (loop `0.05`, f=0), `gate-swing-hum` gerak lengan baja raksasa menutup (movement `0.17`, f=32), `dive-whoosh` potong turun ke penampang tangki pemberat (movement `0.17`, f=111), `ballast-fill-chime` air mengisi rongga gerbang `22 m` (accent `0.30`, f=168).
  - **S02 (6 cue):** `whoosh` potong ke meja peta ruang kontrol (movement `0.16`, f=233), `ping` pin `Hoek van Holland, Belanda` (accent `0.30`, f=285), `tap` papan `1997` & kartu `210 × 22 × 15 m` (accent `0.26`, f=340), `whoosh` buka lebar panorama kanal `360 m` (movement `0.17`, f=398), `ship-horn-soft` klakson kapal kargo melintas (movement `0.15`, f=455), `tick-scale` mistar `Kanal 360 m` (accent `0.28`, f=506).
  - **S03 (6 cue):** `storm-rain-loop` hujan badai Laut Utara 1953 (loop `0.08`, f=566), `wave-crash-dike` ombak besar menghantam tanggul (movement `0.18`, f=616), `thunder-distant` guruh jauh badai `1953` (accent `0.31`, f=656), `whoosh` potong ke kanal tembok permanen (movement `0.16`, f=701), `wall-slam-thud` tembok permanen turun memutus kanal (accent `0.33`, f=752), `blockade-beep` palang merah `Jalur Kapal Terputus` (accent `0.29`, f=790).
  - **S04 (7 cue):** `iris-whoosh` masuk meja peraga botol (movement `0.16`, f=838), `bottle-fill-splash` air mengisi botol kosong hingga tenggelam (accent `0.28`, f=890), `bos-alert-ping` layar komputer `BOS · +3 m NAP` menyala (accent `0.31`, f=984), `gate-float-glide` dua gerbang mengapung menutup kanal (movement `0.16`, f=1016), `valve-open-rush` katup membuka mengisi `Tangki Pemberat` (movement `0.18`, f=1072), `sill-lock-thud` gerbang duduk mengunci ambang beton dasar (accent `0.33`, f=1132), `balljoint-lock-chime` engsel bola `10 m · 680 Ton` menahan dorongan ombak (accent `0.34`, f=1224).
  - **S05 (5 cue):** `light-leak-swell` sapuan cahaya pagi keemasan (movement `0.17`, f=1286), `morning-harbor-loop` suasana pagi kanal tenang (loop `0.04`, f=1318), `chime` lencana `Desember 2023 · Badai Pia` & gerbang mengapung kembali (accent `0.30`, f=1380), `whoosh-soft` tarik mundur lebar gerbang membuka jalur kapal (movement `0.15`, f=1464), `warm-land-swell` bloom pagi emas pada gambar payoff (movement `0.17`, f=1545).

---

## Motion & Timing
- **Frame rate:** `30 fps`
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.*`, `motion.duration.*`, `motion.transition.overlapFrames: 20`).
- **Safe zones:** Dibaca dari `.motion/creative-brief.md` (`top >= 220px`, `bottom >= 320px`, `side >= 40px`).

## Sign-Off
- **Status:** APPROVED (Gate 4)
- **Date:** 2026-12-30
