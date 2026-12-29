# Storyboard: Kuil Bawah Tanah Tokyo — Aula 59 Pilar Penelan Banjir di Bawah Lapangan Bola

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `pov-3d` (`motion-kit/pov/` + `motion-kit/cinema/Cinema.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) kamera 3D POV nyata berpindah dari lapangan sepak bola permukaan masuk ke aula beton sedalam 22 meter di antara 59 pilar setinggi 18 meter (bukan bidang 2D datar kabin mobil), (2) tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dengan langit siang `daySky` di permukaan lapangan bola, (3) meja peta Jepang–Saitama (`affineTo`), 5 sumur silinder, terowongan 6,3 km, 4 pompa turbin 200 ton/detik, dan peraga 3D analogi ember kosong di bak air menggantikan cangkir kopi/timer HP, (4) koreografi cahaya vertikal bawah tanah lintas 4 suasana bermotivasi (`day`, `cold`, `tension`, `aha`, `gold`).
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `THE ARCHITALES` & judul cover dari frame 0), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga bebas dari pita caption dan sudut lencana atas.
- **Stand-in, label dunia (`affineTo`), dan kostum:**
  - Figur `Teknisi Pemeriksa` (S01b) dan dua `Pengunjung Edukasi` (S05a–S05b) modern tanpa nama: rig `Person` (`motion-kit/pov/person.tsx`, tinggi `1,72 m`) dengan tampak depan, samping, dan belakang (`actor()`, `faceTurn` >= 14 frame), berpakaian kerja/kasual modern polos (teknisi berhelm pengaman kuning, pengunjung berjaket kasual) sesuai latar operasional fasilitas masa kini (disetujui pada Gate 3). Tidak ada tokoh sejarah bernama dan tidak ada wajah karikatur tokoh nyata.
  - Label dunia dipetakan ke permukaan papan/meja/dinding 3D memakai `affineTo`: mistar `-22 m`, pelat `59 Pilar · 500 Ton/Pilar`, peta Jepang + pin `Kasukabe, Saitama`, `2006`, kartu `177 × 78 × 18 m`, label `6,3 km · -50 m`, papan `Topan · Sungai Meluap`, label `Tekanan Air Tanah (Uplift)`, `5 Sumur (~65 m)`, `4 Pompa Turbin`, `200 ton/detik → Sungai Edo`, `Ember & Pemberat`, kartu sumber kecil (`MLIT Edogawa; Ebara`), `59 × 500 Ton = Pemberat`, lencana `Aktif Sejak 2006`, papan `Kunjungan Edukasi · Musim Kering`.

---

## Set Dunia 3D (Satuan Meter, `+y` Atas, `+z` Sepanjang Sumbu Aula 177 m)

### Set A: `kasukabe-field-and-temple` (Lapangan Sepak Bola Permukaan & Aula 59 Pilar Kasukabe — S01, S05)
- **Ukuran ruang:**
  - **Permukaan (`y = +22,0 m`):** Lapangan sepak bola warga Kasukabe dengan rumput garis dua nada (`pitchGrass` / `pitchDark`), garis kapur (`pitchLine`), gawang di `z = +14 m`, bangku pemain kayu (`wood`, tinggi dudukan `0,45 m`) dan tenda/bendera kain pinggir lapangan (`fabric`, `color.prop.clothAccent`) di `x = -10 m`, deretan pohon (`Foliage`) dan rumput tepi (`GrassTuft`), di bawah langit `daySky` dengan awan bergeser.
  - **Aula Penyeimbang Tekanan (`y = 0,0..18,0 m`, lantai 22 m di bawah lapangan):** Ruangan beton raksasa sepanjang **177 m** (`z = -88..+89 m`), lebar **78 m** (`x = -39..+39 m`), tinggi **18 m**, ditopang **59 pilar beton** berukuran `7 m × 2 m × 18 m` (masing-masing `500 ton`, `plaster` + `stone`), lantai beton berjalur saluran basah (`patches` + `sand`), pagar pengaman jalur inspeksi kuning (`y = 1,05 m`), serta bukaan akses tangga atas yang memasukkan berkas cahaya miring.
- **Posisi tokoh (`Person`, tinggi `1,72 m`):**
  - `Teknisi Pemeriksa` berdiri di lantai aula `(-1.6, 0, -12.0)` menengadah ke pilar raksasa setinggi 18 m di S01b (tampak 3/4 belakang dengan `faceTurn` 14 frame).
  - Dua `Pengunjung Edukasi` berjalan pelan di jalur kunjungan kering `(-1.5, 0, -15.5)` dan `(0.6, 0, -12.5)` pada S05a–S05b sambil menoleh halus (`faceTurn` 14 frame) menatap lorong pilar bermandikan cahaya keemasan.
- **Sumber cahaya:** Matahari siang di lapangan bola (S01a), lampu gantung industri dingin & berkas cahaya bukaan atas (S01b), lalu sorot cahaya senja keemasan menembus bukaan tangga atas aula kering (S05).

### Set B: `control-room-and-hydraulic-cutaway` (Ruang Kendali Peta, Tanggul Topan & Bedah 5 Sumur + 4 Pompa + Ember Pemberat — S02, S03, S04)
- **Ruang kendali (`S02a`, `S04c`):** Dinding plester beton (`plaster`), lantai beton (`patches`), jendela pengamatan menghadap aula, dan meja kayu (`wood`, tinggi `0,78 m`, ukuran `2,0 m × 1,2 m` di `(3.0, 0, -0.4)`) beralas kain (`fabric`, `color.prop.clothAccent`):
  - Pada `S02a`: peta Jepang–Tokyo dengan pin `Kasukabe, Saitama`, papan `2006`, dan kartu `177 × 78 × 18 m` (`affineTo`).
  - Pada `S04c`: model peraga 3D **Ember Kosong di Bak Air** yang terdorong naik lalu tertahan stabil saat batu pemberat diletakkan di dalamnya, berdampingan kartu sumber kecil (`MLIT Edogawa; Ebara`, `affineTo`).
- **Tanggul sungai & irisan tanah bawah permukaan (`S03a`, `S03b`):** Tanggul sungai pinggiran Kasukabe berderet rumah warga saat hujan topan miring menaikkan muka air (`S03a`), lalu potongan melintang 3D aula beton kosong di dalam tanah berair dangkal (`groundWater`) yang bergetar ditekan panah merah `Tekanan Air Tanah (Uplift)` dari bawah lantai (`S03b`).
- **Jaringan hidraulika & ruang pompa (`S02b`, `S04a`, `S04b`, `S04d`):** Bentang aula 177 m dengan mulut terowongan `6,3 km · -50 m` (`S02b`), potongan 3D `5 Sumur (~65 m)` mengalirkan air topan ke aula peredam (`S04a`), ruang mesin Stasiun Pompa Showa dengan `4 Pompa Turbin` menyemburkan air `200 ton/detik → Sungai Edo` (`S04b`), dan barisan `59 × 500 Ton = Pemberat` di lantai aula yang menyala menahan panah daya apung (`S04d`).

---

## Ringkasan 5 Adegan & 12 Shot `pov-3d` (Estimasi 54,4 dtk / 1.632 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5. Semua 12 shot mematuhi batas `check-camera-plan.mjs` (pitch `<= 70°`, setiap potong mengubah minimal 2 dari tinggi/sudut/jarak, roll `<= 4°`, drift `<= 5,5`).

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Shot `pov-3d` | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_AulaLapangan` | 1 | 0,0–7,7 | 0–231 | `establishing-shot` | `S01a` (lapangan bola siang), `S01b` (OTS lantai aula 59 pilar) | `day` / `cold` (`warm`→`night`) |
| `S02_Lokasi_SkalaKasukabe` | 2 | 7,7–18,9 | 231–567 | `close-up-detail` | `S02a` (dekat meja peta Kasukabe), `S02b` (lebar aula 177 m & terowongan 6,3 km) | `day` (`warm`) |
| `S03_Ancaman_TopanUplift` | 3 | 18,9–27,0 | 567–810 | `comparison` | `S03a` (tanggul sungai topan), `S03b` (aula kosong ditekan air tanah) | `tension` (`night`) |
| `S04_Rahasia_AlurPemberat` | 4 | 27,0–44,2 | 810–1326 | `cutaway` | `S04a` (5 sumur → aula), `S04b` (4 pompa 200 ton/dtk), `S04c` (meja ember pemberat), `S04d` (59 pilar 500 ton mengunci uplift) | `aha` (`night`) |
| `S05_Warisan_WisataKering` | 5 | 44,2–54,4 | 1326–1632 | `establishing-shot` | `S05a` (sedang pengunjung & lencana 2006), `S05b` (lebar tarik mundur senja emas) | `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_AulaLapangan` (Beat 1 — Inversion Hook)
- **Frame range:** `0–231` (est. 7,7 dtk; 18 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:kasukabe-soccer-pitch-3d`, `new:underground-pillar-hall-3d`, `kit:Person(modern-technician)`
- **Cerita terbaca tanpa suara:** Dari lapangan sepak bola hijau yang tenang di pinggiran Tokyo, kamera berpindah 22 meter ke bawah tanah memperlihatkan seorang teknisi mungil berdiri mendongak di antara deretan 59 pilar beton raksasa seberat 500 ton.
- **Composition intent:** Menciptakan kontras skala dramatis dalam 3 detik pertama: lapangan bola biasa di atas vs ruang bawah tanah raksasa bak kuil beton di bawahnya. `CoverBadge` `THE ARCHITALES` dan judul cover tampil sejak frame 0.
- **Focal point:** Lapangan sepak bola hijau dengan gawang dan bendera kain (`S01a`), lalu figur `Teknisi Pemeriksa` (`1,72 m`) yang tampak kecil di kaki deretan `59 Pilar · 500 Ton/Pilar` setinggi `18 m` (`S01b`).
- **Environment and subject arrangement:** Set A (`kasukabe-field-and-temple`). Di `S01a`, kamera berdiri rendah di tepi lapangan sepak bola (`y = 23,6 m`) menampilkan rumput garis, gawang, bangku kayu (`wood`), tenda/bendera kain (`fabric`), pohon (`Foliage`), dan langit `daySky`. Potong ke `S01b` di lantai aula beton (`y = 1,5 m`, pitch `+17°`) di belakang bahu `Teknisi Pemeriksa` melihat lorong pilar beton monumental, mistar kedalaman `-22 m`, dan pelat `59 Pilar · 500 Ton/Pilar`.
- **Lighting & ambient:** Mood `day` pada `S01a` (`warm`) beralih ke sorot dingin monumental (`cold`) pada `S01b`; motivated lights: matahari siang lapangan (`pitch-sun`) + berkas cahaya bukaan atas & lampu industri aula (`hall-shaft-light`); `lightBeat` `sweep` saat memotong masuk ke aula pada f=108; ambient: awan meluncur di `daySky`, dedaunan berayun, debu/embun melayang di berkas cahaya aula, riak tipis saluran lantai.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `puppet-sway`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S01a` (`0–102`, rendah 3/4 di tepi lapangan sepak bola Kasukabe): `keys: [{ at: 0, pos: [-8.0, 23.6, -6.0], target: [2.0, 23.2, 12.0], ease: "glide" }, { at: 102, pos: [-5.5, 23.4, -1.5], target: [2.5, 22.8, 13.0], ease: "settle" }]`, `drift: 2`, `focus: 20`, `dof: 0.16`.
  2. `S01b` (`102–231`, OTS rendah 3/4 di lantai aula beton menengadah ke 59 pilar `18 m`, mengubah tinggi -21,9 m, sudut ~22°, jarak 1,35x): `keys: [{ at: 102, pos: [-3.2, 1.5, -18.5], target: [1.2, 9.2, 6.0], ease: "glide" }, { at: 231, pos: [-2.4, 1.8, -14.5], target: [1.6, 10.0, 10.0], ease: "settle" }]`, `drift: 2.5`, `focus: 24`, `dof: 0.2`.
- **focusPulls:** none
- **Transition:** Potong bersih pada ketukan beat minus 4 frame menuju meja peta ruang kendali S02 (`reason`: perpindahan dari lantai aula menuju ruang kendali peta lokasi fasilitas yang sama).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Lokasi_SkalaKasukabe` (Beat 2 — Peta Kasukabe Saitama, Tahun 2006 & Skala 177 m / 6,3 km)
- **Frame range:** `231–567` (est. 11,2 dtk; 26 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:japan-kasukabe-map-table-3d`, `new:hall-span-tunnel-177m-3d`
- **Cerita terbaca tanpa suara:** Di meja peta kayu ruang kendali, pin menyala di `Kasukabe, Saitama` bersama papan `2006` dan kartu `177 × 78 × 18 m`, lalu kamera meluncur lebar di dalam aula memperlihatkan mistar panjang `177 m` dan pintu terowongan `6,3 km · -50 m`.
- **Composition intent:** Menempatkan lokasi geografis secara konkret di awal dan memvisualkan ukuran raksasa aula serta jaringan terowongan penghubungnya dalam perspektif 3D nyata.
- **Focal point:** Peta Jepang–Tokyo + pin `Kasukabe, Saitama` dan papan `2006` rata di meja kayu (`S02a`), lalu garis ukur panjang `177 m` dan mulut terowongan silinder `6,3 km · -50 m` (`S02b`).
- **Environment and subject arrangement:** Set B (`control-room-and-hydraulic-cutaway`). Di `S02a`, kamera mendekat sudut 3/4 ke meja peta kayu (`y = 0,78 m`, pitch `-24°`) beralas kain (`fabric`) di ruang kendali berdinding plester (`plaster`) dengan jendela menghadap langit terang; pin `Kasukabe, Saitama` berdenyut bersama papan `2006` dan kartu `177 × 78 × 18 m`. Potong ke `S02b` di sisi tinggi lorong aula (`y = 7,5 → 8,2 m`) membuka bentang panjang `177 m` dan gerbang terowongan bawah tanah `6,3 km · -50 m`.
- **Lighting & ambient:** Mood `day` (`warm`); motivated light: lampu sorot meja peta ruang kendali (`map-desk-lamp`) + cahaya jendela kontrol; `lightBeat` `pulse` pada f=285 saat pin `Kasukabe, Saitama` terkunci; ambient: denyut cincin peta, debu tipis di jendela ruang kendali, pantulan air lembap di lantai aula jauh.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S02a` (`231–396`, 3/4 dekat meja peta kayu ruang kendali, mengubah sudut ~50° dan jarak 8x): `keys: [{ at: 231, pos: [1.2, 2.05, -2.6], target: [3.0, 0.78, -0.4], ease: "glide" }, { at: 396, pos: [1.65, 1.85, -2.1], target: [3.0, 0.78, -0.4], ease: "settle" }]`, `drift: 1.5`, `focus: 3.0`, `dof: 0.3`.
  2. `S02b` (`396–567`, lebar tinggi 3/4 membuka bentang aula `177 m` & pintu terowongan `6,3 km · -50 m`, mengubah tinggi +5,65 m, sudut ~45°, jarak 25x): `keys: [{ at: 396, pos: [-16.0, 7.5, -56.0], target: [4.0, 6.2, 18.0], ease: "glide" }, { at: 567, pos: [-12.0, 8.2, -40.0], target: [4.0, 5.8, 28.0], ease: "glide" }]`, `drift: 2`, `focus: 72`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Crossfade 12 frame menuju langit badai gelap S03 (`reason`: peralihan dari dimensi fasilitas tenang ke ancaman hujan topan dan gaya apung air tanah di Beat 3).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Ancaman_TopanUplift` (Beat 3 — Ancaman Banjir Topan & Tekanan Air Tanah)
- **Frame range:** `567–810` (est. 8,1 dtk; 19 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `new:typhoon-river-levee-3d`, `new:buoyancy-uplift-cutaway-3d`
- **Cerita terbaca tanpa suara:** Hujan topan deras membuat muka sungai meluap mendekati tanggul permukiman utara Tokyo (`Topan · Sungai Meluap`), lalu di bawah tanah aula beton yang sedang kosong tampak bergetar didorong ke atas oleh panah merah `Tekanan Air Tanah (Uplift)`.
- **Composition intent:** Membangun dua ancaman fisik yang saling bertolak belakang: melimpahnya air permukaan saat badai sekaligus tekanan hidrostatik air tanah di bawah bangunan saat aula kosong.
- **Focal point:** Air sungai gelap hampir melewati puncak tanggul dekat rumah warga (`S03a`), lalu panah merah `Tekanan Air Tanah (Uplift)` mendorong lantai aula beton kosong hingga bergetar (`S03b`).
- **Environment and subject arrangement:** Set B (`control-room-and-hydraulic-cutaway`) dalam suasana gelap tegang (`tension`). Di `S03a`, kamera berdiri di sudut 3/4 tanggul (`y = 9,5 → 8,4 m`, Dutch roll `-3° → 2°`) melihat arus sungai naik di bawah hujan topan miring dan permukiman padat di balik tanggul. Potong ke `S03b` di bawah irisan tanah (`y = -3,5 → -2,2 m`, roll `-4° → 4°`) memperlihatkan lapisan biru `groundWater` melingkupi aula beton kosong dengan deretan panah merah `flow-arrow-connector` mendorong dasar aula ke atas.
- **Lighting & ambient:** Mood `tension` (`night`); motivated lights: kilat awan badai (`typhoon-flash`) + lampu peringatan tanggul (`levee-beacon`); `lightBeat` `flash` merah-dingin pada f=728 saat dorongan gaya apung memuncak; ambient: hujan miring deras, ombak permukaan sungai, getaran genggam (`drift: 5,5`), gelembung tekanan di lapisan air tanah.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `pulse-ripple`, `kinetic-whip`, `spring-pop`
- **Shots (`pov-3d`, frame absolut):**
  1. `S03a` (`567–687`, 3/4 tinggi di tanggul sungai saat topan, mengubah tinggi +1,3 m, sudut ~60°, jarak 2,1x): `keys: [{ at: 567, pos: [14.0, 9.5, -28.0], target: [-2.0, 2.0, 4.0], roll: -3, ease: "glide" }, { at: 687, pos: [11.0, 8.4, -22.0], target: [-1.5, 1.8, 6.0], roll: 2, ease: "snap" }]`, `drift: 4`, `focus: 35`, `dof: 0.16`.
  2. `S03b` (`687–810`, rendah 3/4 irisan bawah tanah saat panah merah `Tekanan Air Tanah (Uplift)` mendorong aula kosong, mengubah tinggi -11,9 m, sudut ~70°): `keys: [{ at: 687, pos: [-26.0, -3.5, -22.0], target: [0.0, 4.5, 4.0], roll: -4, ease: "glide" }, { at: 810, pos: [-22.0, -2.2, -16.0], target: [0.0, 5.2, 6.0], roll: 4, ease: "snap" }]`, `drift: 5.5`, `focus: 34`, `dof: 0.2`.
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.48]`, 18 frame) terbuka dari pusat potongan bawah tanah untuk menyingkap bedah sistem 5 sumur, 4 pompa, dan pemberat pilar pada S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Rahasia_AlurPemberat` (Beat 4 — 5 Sumur, 4 Pompa 200 ton/dtk, Ember Pemberat & 59 Pilar 500 Ton)
- **Frame range:** `810–1326` (est. 17,2 dtk; 40 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `new:five-silos-tunnel-cutaway-3d`, `new:four-turbine-pumps-3d`, `new:bucket-buoyancy-table-3d`, `new:pillar-ballast-lock-3d`, `new:source-card-mini`
- **Cerita terbaca tanpa suara:** Aliran banjir jatuh ke `5 Sumur (~65 m)` lalu mengalir mereda ke aula (`S04a`), disemburkan oleh `4 Pompa Turbin` sebesar `200 ton/detik → Sungai Edo` (`S04b`), kemudian peraga `Ember & Pemberat` di meja ruang kendali menjelaskan mengapa `59 × 500 Ton = Pemberat` di lantai aula mengunci bangunan agar tidak terangkat air tanah (`S04c`–`S04d`).
- **Composition intent:** Puncak "aha!" rekayasa dalam 4 potongan 3D yang mengikuti urutan kalimat naskah persis satu per satu: tangkapan 5 sumur (`S04a`), buangan 4 pompa turbin (`S04b`), analogi ember kosong di bak air (`S04c`), dan penguncian bobot 59 pilar 500 ton (`S04d`).
- **Focal point:** Arus biru turun ke 5 silo dan melambat di aula (`S04a`), 4 turbin pompa berputar menyemburkan air `200 ton/detik` (`S04b`), peraga `Ember & Pemberat` + kartu sumber (`MLIT Edogawa; Ebara`) di meja kayu beralas kain (`S04c`), dan 59 pilar menyala emas-biru menekan panah merah daya apung hingga rata (`S04d`).
- **Environment and subject arrangement:** Set B (`control-room-and-hydraulic-cutaway`) dalam suasana biru analitis (`aha`).
  - `S04a` memperlihatkan potongan 3D `5 Sumur (~65 m)` berjejer di bawah tanah, panah arus biru (`flow-arrow-connector`) mengalir lewat terowongan `6,3 km` masuk ke aula peredam.
  - `S04b` memotong ke ruang mesin pompa memperlihatkan `4 Pompa Turbin` baja-oranye berputar kuat menyemburkan gelombang buih `200 ton/detik → Sungai Edo`.
  - `S04c` memotong dekat ke meja kayu ruang kendali (`wood`) beralas kain (`fabric`) dengan bak air bening, ember kosong yang terdorong naik lalu turun tenang setelah batu pemberat diletakkan di dalamnya, ditemani kartu sumber kecil (`MLIT Edogawa; Ebara`, `affineTo`).
  - `S04d` memotong rendah ke dalam aula beton saat barisan pilar `59 × 500 Ton = Pemberat` menyala emas-biru dengan panah bobot ke bawah yang menundukkan panah merah gaya apung di bawah lantai.
- **Lighting & ambient:** Mood `aha` (`night`); motivated lights: pendar jalur air biru (`hydraulic-flow-glow`) + lampu meja peraga (`workbench-key`) + sorot puncak pilar (`pillar-ballast-light`); `lightBeats`: `pulse` biru terang pada f=995 saat 4 pompa menyembur `200 ton/detik` dan `sweep` emas-biru pada f=1265 saat 59 pilar mengunci gaya apung; ambient: arus air berputar di silo, baling-baling turbin berputar cepat, riak bak air peraga, denyut stabil panah pemberat pilar.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S04a` (`810–948`, tinggi 3/4 potongan `5 Sumur (~65 m)` menuju aula peredam, mengubah tinggi +16,2 m, sudut ~75°, jarak 1,85x): `keys: [{ at: 810, pos: [28.0, 14.0, -48.0], target: [-2.0, -8.0, 8.0], ease: "glide" }, { at: 948, pos: [22.0, 10.5, -36.0], target: [-1.0, -5.0, 14.0], ease: "glide" }]`, `drift: 1.5`, `focus: 62`, `dof: 0.14`.
  2. `S04b` (`948–1074`, sedang 3/4 ruang mesin `4 Pompa Turbin` `200 ton/detik → Sungai Edo`, mengubah tinggi -7,3 m, sudut ~55°, jarak 2,8x): `keys: [{ at: 948, pos: [-9.5, 3.2, -16.0], target: [3.5, 2.8, 2.0], ease: "glide" }, { at: 1074, pos: [-7.2, 3.6, -11.5], target: [4.0, 2.9, 4.0], ease: "snap" }]`, `drift: 2`, `focus: 20`, `dof: 0.2`.
  3. `S04c` (`1074–1200`, dekat 3/4 meja peraga `Ember & Pemberat` dan kartu sumber, mengubah tinggi -1,65 m, sudut ~30°, jarak 6,5x): `keys: [{ at: 1074, pos: [1.3, 1.95, -2.5], target: [3.0, 0.92, -0.4], ease: "glide" }, { at: 1200, pos: [1.65, 1.80, -2.0], target: [3.0, 0.92, -0.4], ease: "settle" }]`, `drift: 1.5`, `focus: 2.9`, `dof: 0.3`.
  4. `S04d` (`1200–1326`, rendah 3/4 dalam aula saat `59 × 500 Ton = Pemberat` mengunci daya apung, mengubah tinggi -0,40 m, sudut ~40°, jarak 11x): `keys: [{ at: 1200, pos: [-8.5, 1.4, -26.0], target: [1.5, 8.2, 6.0], ease: "glide" }, { at: 1326, pos: [-6.5, 2.2, -20.0], target: [1.5, 7.6, 10.0], ease: "snap" }]`, `drift: 1.5`, `focus: 32`, `dof: 0.16`.
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (42 frame sapuan cahaya hangat keemasan, tanpa memendekkan timeline) membawa penonton ke suasana kunjungan musim kering S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Warisan_WisataKering` (Beat 5 — Warisan Aktif Sejak 2006, Kunjungan Kering & Payoff)
- **Frame range:** `1326–1632` (est. 10,2 dtk termasuk buffer penutup 24 frame; 22 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:underground-pillar-hall-3d`, `new:heritage-badge-2006-3d`, `kit:Person(modern-visitor-1)`, `kit:Person(modern-visitor-2)`
- **Cerita terbaca tanpa suara:** Di dalam aula beton kering bermandikan berkas cahaya hangat dari bukaan atas, dua pengunjung tampak mungil berjalan di dekat papan `Aktif Sejak 2006` dan `Kunjungan Edukasi · Musim Kering`, lalu kamera menarik mundur lebar memperlihatkan lorong 59 pilar megah hingga tenang berhenti.
- **Composition intent:** Menutup kisah dengan rasa kagum tenang, menggemakan skala 59 pilar dari hook pembuka, dan berhenti bersih pada gambar payoff tanpa outro atau ajakan follow.
- **Focal point:** Dua `Pengunjung Edukasi` yang menoleh menatap pilar raksasa di samping lencana `Aktif Sejak 2006` (`S05a`), lalu panorama megah deretan 59 pilar bermandikan berkas cahaya emas (`S05b`).
- **Environment and subject arrangement:** Kembali ke Set A (`kasukabe-field-and-temple`) dalam state `gold`. `S05a` membingkai sedang jalur kunjungan lantai kering dengan pagar pengaman kuning, plakat `Aktif Sejak 2006`, papan `Kunjungan Edukasi · Musim Kering` (`affineTo`), dan dua figur `Pengunjung Edukasi` (menoleh pelan via `faceTurn` 14 frame). Potong ke `S05b` tinggi-lebar (`pos: [-12.0, 6.8, -44.0] → [-16.5, 8.6, -54.0]`) menarik mundur halus membuka simetri puluhan pilar beton raksasa yang bermandikan cahaya hangat keemasan hingga akhir buffer penutup 24 frame.
- **Lighting & ambient:** Mood `gold` (`gold`); motivated lights: berkas cahaya sore masuk miring dari bukaan akses atas (`gold-shaft-beams`) + pendar lampu dinding hangat (`gold-wall-wash`); `lightBeat` `pulse` bloom emas hangat pada f=1545 saat tarik mundur melambat; ambient: partikel debu emas melayang pelan di berkas cahaya, bayangan halus pengunjung, kilau lembut lantai beton kering.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `staggered-cascade`, `spring-pop`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S05a` (`1326–1476`, sedang 3/4 di jalur kunjungan lantai aula & plakat `2006`, mengubah tinggi -0,55 m, sudut ~35°, jarak 2,1x): `keys: [{ at: 1326, pos: [3.4, 1.65, -24.5], target: [-1.2, 2.2, -10.0], ease: "glide" }, { at: 1476, pos: [2.6, 1.85, -21.5], target: [-0.8, 2.5, -8.5], ease: "settle" }]`, `drift: 1.5`, `focus: 15`, `dof: 0.22`.
  2. `S05b` (`1476–1632`, lebar tarik mundur senja emas termasuk 24 frame buffer akhir, mengubah tinggi +4,95 m, sudut ~30°, jarak 4,2x): `keys: [{ at: 1476, pos: [-12.0, 6.8, -44.0], target: [2.0, 7.5, 18.0], ease: "glide" }, { at: 1605, pos: [-16.2, 8.5, -53.5], target: [2.0, 7.8, 22.0], ease: "settle" }, { at: 1632, pos: [-16.5, 8.6, -54.0], target: [2.0, 7.8, 22.2], ease: "glide" }]`, `drift: 1.5`, `focus: 64`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Tidak ada (tahan tenang pada gambar payoff sampai akhir buffer 24 frame; tanpa outro).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit

Setiap pasangan adegan berurutan mengubah minimal 2 dimensi komposisi dan sudut ruang 3D:
1. **S01 -> S02:** Skala & ruang (lapangan terbuka siang + OTS rendah di lantai aula 59 pilar -> dekat miring ke bawah pada meja peta kayu `Kasukabe, Saitama`, lalu melebar tinggi melihat bentang `177 m` dan pintu terowongan `6,3 km`).
2. **S02 -> S03:** Cahaya & sudut (terang-teknis ruang kendali dan aula -> gelap badai `tension` di tanggul sungai hujan topan, lalu rendah di bawah irisan tanah dengan Dutch roll `-4° → 4°`).
3. **S03 -> S04:** Suasana & framing (getaran gelap gaya apung -> kit transition `iris` menuju biru analitis `aha` yang memotong 5 sumur silinder, ruang 4 pompa turbin, dekat meja peraga ember kosong, hingga rendah mendongak ke 59 pilar pemberat).
4. **S04 -> S05:** Cahaya & jarak (bedah analitis biru di lantai aula -> kit transition `light-leak` emas menuju jalur pengunjung kering berplakat `2006`, lalu tarik mundur lebar panorama 59 pilar bermandikan berkas cahaya emas).

---

## Texture Plan (`Texture.tsx` + `texTf` untuk Gate 5 `production-spec.json`)
Mengikuti `style-direction.md` & `channel-defaults.json` (`motion-kit/cinema/Texture.tsx`, `paper: 0.4`, `line: 0.32`; setiap `TexOver` 3D memakai `tf={texTf(cs, worldPts)}`):
1. `concrete-pillars-and-control-walls` (`wall`, S01–S05): `["plaster", "stone"]`
2. `hall-floor-levee-and-soil-cutaway` (`floor`, S01–S05): `["patches", "sand", "stone"]`
3. `control-desk-and-pitch-bench` (`wood`, S01, S02, S04): `["wood", "woodV"]`
4. `table-cloth-and-pitch-flag` (`fabric`, S01, S02, S04): `["fabric"]`
5. `kasukabe-pitch-foliage` (S01, S03): `["leaf", "grass"]`

**Bebas tekstur:** `NarrationCaptions`, `CoverBadge`, peta Jepang–Saitama, semua angka/teks pada papan (`affineTo`), kartu sumber kecil, panah gaya/aliran, dan figur teknisi/pengunjung `Person`.

---

## Audio Plan (Target ~2,0 dtk/cue, 28 cue pada ~54,4 dtk)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik (S04) dan payoff (S05). SFX di tiap aksi fisik, semua dibuat lokal via generator SFX (`sfxlib.py`).
- **Narasi:** Satu trek utuh Edge-TTS `id-ID-ArdiNeural`, buffer akhir 24 frame pada gambar payoff.
- **Planned cues (28 cue lintas 5 adegan, mengikuti rentang volume `channel-defaults.json`):**
  - **S01 (4 cue):** `field-breeze-loop` angin lapangan bola (loop `0.05`, f=0), `dive-whoosh` potong turun 22 m ke aula beton (movement `0.17`, f=102), `cavern-hum-loop` gema ruangan beton raksasa (loop `0.06`, f=114), `pillar-chime` pelat `59 Pilar · 500 Ton` (accent `0.30`, f=165).
  - **S02 (6 cue):** `whoosh` potong ke meja peta ruang kendali (movement `0.16`, f=232), `ping` pin `Kasukabe, Saitama` (accent `0.30`, f=285), `tap` papan `2006` & kartu `177 × 78 × 18 m` (accent `0.26`, f=340), `whoosh` buka lebar bentang aula `177 m` (movement `0.17`, f=398), `tick-scale` mistar `177 m` & terowongan `6,3 km` (accent `0.28`, f=460), `tunnel-echo` dengung lorong terowongan (loop `0.05`, f=510).
  - **S03 (6 cue):** `typhoon-rain-loop` hujan topan deras (loop `0.08`, f=568), `river-surge` naiknya arus tanggul sungai (movement `0.18`, f=620), `thunder-distant` guruh jauh topan (accent `0.31`, f=656), `whoosh` potong ke irisan bawah tanah (movement `0.16`, f=688), `uplift-rumble` dorongan tekanan air tanah (accent `0.33`, f=728), `concrete-groan` getaran lantai beton kosong (accent `0.31`, f=768).
  - **S04 (7 cue):** `iris-whoosh` masuk bedah `5 Sumur (~65 m)` (movement `0.16`, f=814), `water-rush-silo` arus banjir masuk sumur & terowongan (movement `0.17`, f=875), `turbine-spin-up` putaran `4 Pompa Turbin` (movement `0.18`, f=952), `pump-blast` semburan `200 ton/detik → Sungai Edo` (accent `0.33`, f=995), `water-splash-bucket` peraga `Ember & Pemberat` di meja (accent `0.28`, f=1110), `stone-drop-lock` batu pemberat menstabilkan ember (accent `0.30`, f=1162), `ballast-lock-chime` `59 × 500 Ton = Pemberat` mengunci daya apung (accent `0.34`, f=1265).
  - **S05 (5 cue):** `light-leak-swell` sapuan cahaya hangat keemasan (movement `0.17`, f=1328), `warm-hall-loop` ambien aula kering tenang (loop `0.04`, f=1360), `chime` lencana `Aktif Sejak 2006` & `Kunjungan Edukasi` (accent `0.30`, f=1412), `whoosh-soft` tarik mundur lebar lorong 59 pilar (movement `0.15`, f=1478), `warm-land-swell` bloom cahaya emas pada gambar payoff (movement `0.17`, f=1545).

---

## Motion & Timing
- **Frame rate:** `30 fps`
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.*`, `motion.duration.*`, `motion.transition.overlapFrames: 20`).
- **Safe zones:** Dibaca dari `.motion/creative-brief.md` (`top >= 220px`, `bottom >= 320px`, `side >= 40px`).

## Sign-Off
- **Status:** APPROVED (Gate 4)
- **Date:** 2026-12-29
