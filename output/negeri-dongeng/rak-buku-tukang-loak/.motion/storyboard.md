# Storyboard: Rak Buku Tukang Loak — Tumpukan Buku yang Tak Pernah Ditimbang Pak Darman

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `stage-2d` (`motion-kit/cinema/Cinema.tsx`, `DepthStage.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) `DepthStage` 5–6 bidang berjarak `k` (0,62–40) dengan teras terbuka menghadap gang kampung nyata, (2) tekstur halaman buku cerita aktif (`storybook-paper`, `paper: 0.4`, `line: 0.32`) pada gerobak kayu, rak buku, plester dinding kampung, ubin teras, dan karung goni, (3) kontras dua jangkar properti fisik antara timbangan gantung besi penuh karung kertas melawan rak kayu buku teras yang berevolusi sepanjang lima babak, (4) busur cahaya pagi gang -> sore hangat jam 17.00 -> senja redup -> malam hujan bohlam redup -> sore tua sepi -> pagi keemasan papan `Taman Baca Pak Darman`.
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `NEGERI DONGENG` & judul cover), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga pada `y 250–1220` agar bebas dari caption dan badge atas.
- **Stand-in, label dunia, dan kostum:**
  - **Pak Darman (pengepul kertas bekas, Indonesia, masa kini):** rig `Figure` memakai kaus/kemeja kerja hangat pudar (`color.prop.darmanShirt`), celana kerja gelap (`color.prop.darmanTrousers`), dan topi kain kerja lusuh (`color.prop.darmanCap`) pada S01–S03; pada S04–S05 (18 tahun kemudian) rambut memutih (`color.prop.darmanHairGray`), tanpa topi, bahu agak melengkung tenang saat duduk sendiri di teras, lalu berdiri hangat bersama bekas anak kampung di depan papan nama (disetujui pada Gate 3).
  - **Pengepul lapak sebelah (Indonesia, masa kini, S01):** rig `Figure` kaus kerja biru-abu sederhana (`color.prop.neighborCollectorShirt`) sedang mengaitkan karung kertas ke timbangan gantung di lapak kiri.
  - **Anak-anak kampung & tetangga gang (Indonesia, masa kini, S02):** rig `Figure` berukuran anak memakai kaus harian kalem (`color.prop.kidShirtA`, `color.prop.kidShirtB`) duduk bersila membaca di tikar teras; tetangga berpakaian harian melintas di jalan gang sambil menggeleng.
  - **Bekas anak kampung dewasa (Indonesia, masa kini, S05):** rig `Figure` mengenakan kemeja kerja dan pakaian harian rapi (`color.prop.visitorShirtA`, `color.prop.visitorShirtB`) berjalan ramai membawa rak kayu baru, kardus buku bersih, dan memasang papan `Taman Baca Pak Darman`.
  - Label dunia di koordinat set: `17.00` (jam dinding teras), `2` (penanda dua buku sobek), `1` (satu buku di atas karung timbangan), `18 TAHUN` (kartu lompatan waktu besar), papan kayu `Taman Baca Pak Darman`. Tidak ada tokoh sejarah nyata; seluruh tokoh adalah karakter komposit `kisah-hidup`.

---

## Ringkasan 5 Adegan (Estimasi 54,4 dtk / 1.632 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5.

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Kamera | Named Move | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_DuaLapak` | 1 | 0,0–11,5 | 0–345 | `comparison` | `parallax-2-5d` | `pull-back` | `day` (`warm`) |
| `S02_Rutinitas_GerobakTeras` | 2a–2b | 11,5–25,0 | 345–750 | `split-screen` | `slow-push-in` | `truck` | `day` -> `aha` -> `cold` (`warm`) |
| `S03_Keraguan_MalamHujan` | 3 | 25,0–33,0 | 750–990 | `close-up-detail` | `focus-dive` | `dolly-zoom` | `night` -> `tension` (`night`) |
| `S04_Lompatan_TerasSepi` | 4 | 33,0–40,5 | 990–1215 | `cutaway` | `parallax-2-5d` | `crane` | `cold` -> `night` (`night`) |
| `S05_Payoff_TamanBaca` | 5a–5b | 40,5–54,4 | 1215–1632 | `establishing-shot` | `parallax-2-5d` | `land` | `day` -> `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_DuaLapak` (Babak 1 — Kontras Dua Lapak & Lompatan Waktu)
- **Frame range:** `0–345` (est. 11,5 dtk; 26 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:alley-two-scrap-stalls`, `new:hanging-scale-sack`, `new:porch-book-shelf`, `kit:Figure(pak-darman)`, `kit:Figure(neighbor-collector)`
- **Cerita terbaca tanpa suara:** Di gang kampung pagi hari, sisi kiri memperlihatkan lapak pengepul lain yang langsung menimbang tumpukan buku bekas di karung gantung besi; kamera bergeser lebar ke kanan menuju teras kayu sederhana Pak Darman saat ia menaruh buku cerita utuh ke rak kayunya, lalu mundur menampilkan teras kecil yang penuh warna buku.
- **Composition intent:** Membangun rasa penasaran langsung di 3 detik pertama lewat perbandingan visual yang jelas antara karung timbangan kertas kiloan dan rak buku warna-warni di teras kampung. `CoverBadge` `NEGERI DONGENG` dan judul cover tampil sejak frame 0 di zona atas aman.
- **Focal point:** Timbangan gantung besi dan karung penuh buku bekas di lapak kiri (`x ≈ 380, y ≈ 850`), lalu bergeser lebar ke rak kayu penuh buku warna-warni dan Pak Darman di teras kanan (`x ≈ 665, y ≈ 835`).
- **Environment and subject arrangement:** Set A (Gang Kampung & Dua Lapak). Kamera mulai menyorot sisi kiri gang tempat pengepul sebelah mengaitkan karung goni penuh buku bekas ke timbangan gantung besi di bawah atap seng, lalu melakukan pan horizontal besar ke kanan menyingkap teras kayu rumah Pak Darman dengan gerobak kardus di sampingnya; tangan Pak Darman mengambil buku bersampul utuh dan menaruhnya rapi di rak kayu teras; di akhir adegan `pull-back` membuka seluruh gang kampung pagi dengan teras rak buku yang hangat.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit pagi cerah kampung dengan awan tipis bergerak pelan.
  2. `far-kampung-roofs` (`k: 5.5`): siluet genteng rumah kampung, pepohonan jauh, dan tiang listrik gang.
  3. `mid-alley-houses` (`k: 2.2`): dinding plester rumah tetangga kiri-kanan gang (`stucco`), pagar pendek, dan tali jemuran jauh.
  4. `two-stalls-facade` (`k: 1.25`): sisi kiri lapak pengepul lain beratap seng (`building-shell-basic`) dengan tumpukan karung kertas dan timbangan gantung besi; sisi kanan teras rumah kayu Pak Darman (`woodV` + `plaster`) berjendela terbuka dengan rak buku kayu (`wood`).
  5. `actors` (`k: 1.0`): pengepul sebelah menimbang karung goni buku bekas, Pak Darman menaruh buku cerita warna-warni ke rak teras di samping gerobak kayunya.
  6. `foreground` (`k: 0.65`): jalan paving gang (`stone` + `patches`), pot tanaman dekat (`Foliage`), dan rumput tepi pagar (`GrassTuft`) mengisi sepertiga bawah 9:16 di luar pita caption (`y ≈ 1344`).
- **Lighting & ambient:** Mood `day`; motivated light: sinar matahari pagi gang dari kanan atas + bayangan atap seng lapak kiri + lampu teras kuning lembut di beranda Pak Darman + `lightBeat` sweep hangat pada f=150 saat buku utuh ditaruh di rak teras; ambient: awan melintas pelan, daun pot tanaman bergoyang, tali jemuran bergoyang ringan, ayunan halus timbangan gantung.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` / `stucco`), `floor` (`stone` + `patches`), `wood` (`wood` gerobak & rak, `woodV` dinding papan), `fabric` (karung goni & jemuran jauh), `Foliage` & `GrassTuft`. Tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `pulse-ripple`
- **Shots:**
  1. Buka pada lapak pengepul kiri yang menimbang karung goni berisi tumpukan buku bekas (`glide` -> `settle`).
  2. Pan horizontal besar **285 px** (2,67 dtk, f=75–155, ~107 px/dtk, aman di bawah `maxPanSpeed: 120` dan melewati `minBigMovePan: 250`) dari `cx: 380` ke `cx: 665` menuju teras Pak Darman saat ia menaruh buku utuh ke rak kayu (`settle` -> `snap` ringan pada deretan buku warna-warni).
  3. **`pull-back`** (2,0 dtk, f=245–305, jatuh di kata "teras itu tak pernah sepi") mundur membuka kedua sisi gang dan seluruh teras rak buku yang hangat.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 380, cy: 855, zoom: 1.32, ease: "glide" }, { at: 75, cx: 380, cy: 845, zoom: 1.36, ease: "settle" }, { at: 155, cx: 665, cy: 835, zoom: 1.32, ease: "settle" }, { at: 205, cx: 650, cy: 825, zoom: 1.40, ease: "snap" }, { at: 245, cx: 630, cy: 835, zoom: 1.36, ease: "glide" }, { at: 305, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 345, cx: 540, cy: 850, zoom: 1.02, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade halus 14 frame menuju teras sore hari S02 (`reason`: berpindah dari pandangan luar gang ke rutinitas sore jam 17.00 di teras Pak Darman).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Rutinitas_GerobakTeras` (Babak 2 — Mengelap Buku Jam 17.00, Anak Bersila & Ketimpangan)
- **Frame range:** `345–750` (est. 13,5 dtk; 29 kata)
- **archetypeId:** `split-screen` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:wooden-handcart-cardboard`, `new:wall-clock-1700`, `new:porch-book-shelf`, `new:hanging-scale-low`, `kit:Figure(pak-darman)`, `kit:Figure(village-kids)`, `kit:Figure(neighbor-passerby)`
- **Cerita terbaca tanpa suara:** Di bawah jam dinding teras `17.00`, Pak Darman mengambil buku dari gerobak kardus, mengelap sampulnya dengan kain lap, lalu menatanya di rak; kamera berpindah ke anak-anak kampung yang duduk bersila membaca buku saat Pak Darman menyodorkan bacaan, lalu menyamping ke jarum timbangan gantungnya yang turun rendah sementara tetangga di gang menggeleng heran.
- **Composition intent:** Memperlihatkan ketekunan hangat rutinitas sore Pak Darman dan sukacita anak-anak kampung, lalu langsung mempertentangkannya dengan pengorbanan ekonomi nyata pada jarum timbangan yang lebih ringan.
- **Focal point:** Jam dinding `17.00` dan tangan Pak Darman mengelap sampul buku di samping gerobak kayu (`x ≈ 500, y ≈ 810`) pada paruh pertama, lalu anak-anak kampung duduk bersila di tikar teras (`x ≈ 415, y ≈ 840`) bergerak menyamping ke timbangan gantung berjarum rendah dan tetangga di gang (`x ≈ 675, y ≈ 840`).
- **Environment and subject arrangement:** Set B (Teras Rumah & Gerobak Pak Darman). Paruh pertama (f=0–160): cahaya sore hangat menyapu ubin teras, jam dinding menunjuk `17.00`, Pak Darman memilah buku dari gerobak penuh kardus, menyeka debu sampul dengan kain lap, lalu menyusunnya di rak kayu. Paruh kedua (f=160–405): `whip` ke tikar anyaman teras tempat tiga anak kampung duduk bersila membaca buku saat Pak Darman menyodorkan buku (`"Baca sini, Nak."`), lalu kamera melakukan `truck` menyamping ke tiang timbangan gantung yang karungnya terlihat lebih kecil/ringan sementara cahaya mulai mendingin sore (`cold`) dan tetangga di jalan gang menggeleng heran.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit sore hangat beranjak senja agak redup terlihat lewat bukaan pilar teras.
  2. `outside-alley` (`k: 3.5`): dinding rumah seberang gang, pagar kayu, dan tetangga yang berjalan melintas di luar teras.
  3. `porch-wall-shelf` (`k: 1.25`): dinding plester depan rumah (`room-module-basic`, `plaster` + papan `woodV`), jendela kayu, jam dinding `17.00`, rak kayu penuh buku warna-warni, dan tiang timbangan gantung besi.
  4. `actors-porch` (`k: 1.0`): gerobak kayu penuh kardus dan Pak Darman mengelap buku (paruh 1), lalu anak-anak kampung duduk bersila di tikar anyaman membaca bersama Pak Darman serta timbangan gantung rendah (paruh 2).
  5. `foreground` (`k: 0.62`): ubin semen teras bermotif `patches`, ujung tikar anyaman (`fabric`), tumpukan ikatan kardus dekat kamera, dan pot tanaman teras mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `day` -> `aha` (saat `"Baca sini, Nak."`) -> `cold` (saat timbangan berkurang & tetangga menggeleng); motivated light: berkas sinar sore rendah menyapu ubin teras + pendar hangat di sekitar anak-anak membaca + `lightBeat` pulse hangat pada f=220 tepat saat Pak Darman menyodorkan buku; ambient: partikel debu teras saat kain lap menyeka buku, jarum jam `17.00` berdetak, goyangan ringan jarum timbangan, daun pot teras bergoyang.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` gerobak & rak, `woodV` dinding), `fabric` (tikar anyaman, kain lap, karung timbangan). Tokoh, caption, badge, dan angka jam `17.00` tanpa tekstur.
- **cameraPreset:** `slow-push-in`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `staggered-cascade`
- **Shots:**
  1. Dorong halus ke jam dinding `17.00`, gerobak kardus, dan tangan Pak Darman mengelap sampul buku (`settle`).
  2. Pindah cepat (`whip`, f=160) ke anak-anak kampung duduk bersila di tikar teras menerima buku (`"Baca sini, Nak."`).
  3. **`truck`** menyamping (2,33 dtk, f=205–275, pan **260 px** dari `cx: 415` ke `cx: 675`, ~111 px/dtk, jatuh di kata "Berat timbangannya berkurang, dan tetangga mengira ia rugi sendiri") mengikuti sorotan dari anak membaca ke karung timbangan yang ringan dan tetangga menggeleng di luar gang (`settle`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 515, cy: 830, zoom: 1.18, ease: "glide" }, { at: 105, cx: 495, cy: 808, zoom: 1.38, ease: "settle" }, { at: 160, cx: 415, cy: 835, zoom: 1.28, ease: "whip" }, { at: 205, cx: 415, cy: 838, zoom: 1.24, ease: "glide" }, { at: 275, cx: 675, cy: 838, zoom: 1.26, ease: "settle" }, { at: 350, cx: 605, cy: 850, zoom: 1.12, ease: "glide" }, { at: 405, cx: 560, cy: 855, zoom: 1.08, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade lambat 18 frame menuju malam hujan di teras S03 (`reason`: peralihan dari sore meredup ke malam hujan sunyi saat keraguan datang).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Keraguan_MalamHujan` (Babak 3 — Malam Hujan, Dua Buku Sobek & Ragu di Depan Timbangan)
- **Frame range:** `750–990` (est. 8,0 dtk; 18 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:torn-books-money-bench`, `new:hanging-scale-night`, `kit:Figure(pak-darman)`
- **Cerita terbaca tanpa suara:** Di teras malam yang diguyur hujan di bawah bohlam kuning redup, beberapa lembar uang tipis dan `2` buku bersampul sobek tergeletak di bangku kayu; Pak Darman berdiri sendiri menatap karung timbangan sambil menahan `1` buku ragu di tangannya.
- **Composition intent:** Titik paling sunyi dan berat dalam cerita: kamera menahan fokus pada Pak Darman dan satu buku yang menggantung ragu di atas karung timbangan sementara hujan malam di balik pilar teras terasa menekan lewat `dolly-zoom`.
- **Focal point:** Lembaran uang tipis dan `2` buku sobek di bangku kayu (`x ≈ 540, y ≈ 780`), lalu merapat ke tangan Pak Darman yang menahan `1` buku di atas karung timbangan (`x ≈ 540, y ≈ 850`).
- **Environment and subject arrangement:** Set B (Teras Rumah Pak Darman) pada malam hujan (`night` -> `tension`). Hujan turun rapat di luar tepi atap teras; di bawah bohlam kuning redup terlihat lembaran uang belanja tipis dan `2` buku cerita bersampul sobek di atas bangku kayu; Pak Darman berdiri sedikit membungkuk di samping karung goni timbangan sambil memegang `1` buku di tangannya, menggantung ragu di antara rak kayu dan karung kiloan.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit malam hujan biru tua terlihat lewat bukaan pilar teras.
  2. `outside-alley` (`k: 3.5`): siluet rumah seberang gang dan garis hujan rapat yang membesar menekan saat `dolly-zoom`.
  3. `porch-wall-shelf` (`k: 1.25`): dinding teras redup (`plaster` + `woodV`), rak kayu setengah kosong di latar belakang, dan rintik hujan memantul di tepi atap.
  4. `actors-porch` (`k: 1.0`): bangku kayu (`wood`) berisi lembaran uang tipis dan `2` buku sobek dengan penanda `2`, serta Pak Darman menahan `1` buku (penanda `1`) di atas karung goni timbangan (`fabric`).
  5. `foreground` (`k: 0.62`): ubin teras basah tepi hujan (`patches`), sudut tumpukan kardus terikat, dan tepi tikar tergulung (`fabric`) mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `night` -> `tension`; motivated light: bohlam kuning redup gantung di plafon teras + cahaya biru malam dingin dari tirai hujan gang + `lightBeat` pulse redup-dingin pada f=135 saat kamera menahan `1` buku di atas karung timbangan; ambient: garis hujan malam terus turun di luar teras, tetesan air dari tepi atap, ayunan halus karung timbangan, serta `drift: 5` genggam tipis untuk rasa ragu.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` bangku & rak, `woodV` pilar), `fabric` (karung goni timbangan & tikar tergulung). Tokoh, caption, badge, dan angka `2`/`1` tanpa tekstur.
- **cameraPreset:** `focus-dive`
- **objectMotionPresets:** `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Buka memperlihatkan lembaran uang tipis dan `2` buku sobek di bangku teras di bawah rintik hujan (`settle`, `roll: -2°`).
  2. **`dolly-zoom`** (2,1 dtk, f=100–163, `zoom` tetap `1.34` sementara `lens` naik `1.0 -> 1.44`, jatuh di kata "Ia menatap karung timbangan, ragu menahan satu buku") — Pak Darman dan `1` buku di tangannya tetap seukuran sementara gang hujan di belakangnya terasa menekan mendekat (`roll: -3°`).
  3. Tahan tenang pada satu buku yang akhirnya tetap digenggam, bukan dilepas ke karung (`glide`, `roll: 0°`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 785, zoom: 1.12, lens: 1.0, roll: 0, ease: "glide" }, { at: 78, cx: 540, cy: 840, zoom: 1.34, lens: 1.0, roll: -2, ease: "settle" }, { at: 100, cx: 540, cy: 840, zoom: 1.34, lens: 1.0, roll: -2, ease: "glide" }, { at: 163, cx: 540, cy: 848, zoom: 1.34, lens: 1.44, roll: -3, ease: "settle" }, { at: 240, cx: 540, cy: 850, zoom: 1.38, lens: 1.30, roll: 0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.56]`, 18 frame) — lingkaran menutup tepat pada satu buku yang digenggam Pak Darman menuju kartu lompatan waktu `18 TAHUN` di S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Lompatan_TerasSepi` (Babak 4 — Lompatan Waktu 18 Tahun & Gerobak Terparkir Diam)
- **Frame range:** `990–1215` (est. 7,5 dtk; 15 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:time-leap-card-18y`, `new:parked-old-handcart`, `kit:Figure(pak-darman-old)`
- **Cerita terbaca tanpa suara:** Kartu waktu besar `18 TAHUN` tampil dengan jam dan pergantian matahari-bulan berputar cepat; kamera turun vertikal ke teras sepi tempat Pak Darman yang kini berambut putih duduk sendiri di kursi kayu di samping gerobak tuanya yang terparkir diam dan rak buku kusam.
- **Composition intent:** Menandai perjalanan waktu 18 tahun khas `kisah-hidup` dan menghadirkan keheningan masa tua yang kontras sebelum kedatangan ramai di babak penutup.
- **Focal point:** Kartu waktu besar `18 TAHUN` di bagian atas (`y ≈ 560`) selama 2 detik awal, lalu Pak Darman berambut putih duduk tenang di samping gerobak kayu tua yang diam (`x ≈ 540, y ≈ 890`).
- **Environment and subject arrangement:** Set B (Irisan Teras Rumah Pak Darman) pada sore kelabu tenang (`cold` -> `night`). Di awal adegan, kartu lompatan waktu besar `18 TAHUN` tampil dengan jam serta matahari berganti bulan berputar cepat di atas atap teras. Kamera melakukan `crane` turun vertikal menuju teras yang kini hening: Pak Darman dengan rambut memutih duduk sendiri di kursi kayu dekat rak buku lama yang mulai kusam, sementara gerobak kayunya terparkir diam tanpa kardus di pojok teras.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit senja kelabu-biru tenang terlihat lewat bukaan atap dan sisi teras.
  2. `outside-alley` (`k: 3.5`): siluet atap rumah tetangga gang yang sunyi di kejauhan.
  3. `porch-cutaway-wall` (`k: 1.25`): irisan dinding papan dan plester teras (`woodV` + `plaster`), jendela bertirai (`fabric`), dan rak buku kayu tua yang memudar.
  4. `actors-aged-porch` (`k: 1.0`): Pak Darman tua berambut putih duduk tenang di kursi kayu (`wood`) di samping gerobak kayu tua yang terparkir diam tanpa muatan.
  5. `foreground` (`k: 0.62`): ubin teras bermotif `patches`, ujung tikar lama terlipat (`fabric`), dan daun kering tipis mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `cold` -> `night`; motivated light: lampu teras lembut dingin + cahaya senja biru dari ujung gang + `lightBeat` flash dingin halus pada f=138 saat kamera mendarat pada gerobak tua yang terparkir diam; ambient: tirai jendela bergerak pelan oleh angin sore, debu tenang melayang lambat, daun kecil melayang di luar teras.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `sand`), `wood` (`woodV` dinding & `wood` gerobak/kursi), `fabric` (tirai jendela & tikar terlipat). Kartu `18 TAHUN`, tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `pulse-ripple`, `puppet-sway`
- **Shots:**
  1. Buka pada kartu lompatan waktu `18 TAHUN` berputar cepat (`snap` -> `settle`) di bagian atas irisan teras.
  2. **`crane`** turun vertikal (2,1 dtk, f=70–133, dari `cy: 680` turun ke `cy: 890`, ~100 px/dtk, jatuh di kata "Rambut Pak Darman memutih, dan gerobaknya terparkir diam di teras sepi") turun dari atap ke Pak Darman tua dan gerobak diam.
  3. Dorong ringan tenang pada teras sepi sebelum sapuan cahaya pagi masuk (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 680, zoom: 1.18, ease: "snap" }, { at: 50, cx: 540, cy: 680, zoom: 1.22, ease: "settle" }, { at: 70, cx: 540, cy: 690, zoom: 1.22, ease: "glide" }, { at: 133, cx: 540, cy: 890, zoom: 1.28, ease: "settle" }, { at: 195, cx: 540, cy: 900, zoom: 1.34, ease: "glide" }, { at: 225, cx: 540, cy: 890, zoom: 1.30, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (overlay sapuan cahaya pagi keemasan 36 frame, tidak memendekkan timeline) membawa penonton dari teras sepi ke pagi ramai penuh langkah kaki di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Payoff_TamanBaca` (Babak 5 — Gang Ramai, Rak Baru & Papan "Taman Baca Pak Darman")
- **Frame range:** `1215–1632` (est. 13,9 dtk termasuk `[Pause]` 0,4 dtk & buffer penutup 24 frame; 31 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:alley-morning-visitors`, `new:new-bookshelf-boxes`, `new:taman-baca-signboard`, `kit:Figure(pak-darman-old)`, `kit:Figure(alumni-adult)`
- **Cerita terbaca tanpa suara:** Di pagi keemasan yang terang, barisan bekas anak kampung yang kini dewasa berjalan ramai memenuhi gang membawa rak kayu baru dan kardus penuh buku bersih menuju teras Pak Darman; papan kayu `Taman Baca Pak Darman` dipasang rapi di atas rak baru yang penuh warna buku, lalu kamera mundur mendarat menampilkan teras hangat yang ramai kembali.
- **Composition intent:** Membayar tuntas seluruh janji visual hook secara hangat tanpa satu kata nasihat pun; ditutup dengan `land` bloom keemasan pada papan `Taman Baca Pak Darman` dan tahan frame payoff ~24 frame tanpa outro.
- **Focal point:** Barisan bekas anak kampung berjalan di lorong gang membawa rak baru dan kardus buku (paruh awal), lalu papan kayu `Taman Baca Pak Darman` terpasang di atas rak buku baru penuh warna bersama Pak Darman dan para tamunya (paruh akhir).
- **Environment and subject arrangement:** Set B menyatu dengan bukaan Set A (Teras Rumah Menghadap Gang Pagi) dalam suasana `day` -> `gold`. Paruh awal (f=0–220): berkas matahari pagi menyinari gang kampung yang ramai; bekas anak-anak kampung yang kini mengenakan pakaian kerja rapi datang beriringan mengangkat rak kayu baru (`color.prop.woodNew`) dan menumpuk kardus berisi buku-buku bersih di teras. Paruh akhir (f=220–417): dua tangan mengangkat dan memasang papan kayu bertuliskan `Taman Baca Pak Darman` tepat di atas rak buku baru penuh warna; kamera menarik mundur lebar dan mendarat (`land`) membuka seluruh teras keemasan dengan Pak Darman tua berdiri hangat bersama bekas anak-anak kampung dan warga di teras yang tak lagi sepi; tahan gambar payoff selama 24+ frame.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit pagi cerah keemasan dengan matahari rendah terlihat di ujung lorong gang.
  2. `far-kampung-roofs` (`k: 5.5`): barisan atap rumah kampung (`building-shell-basic`) di kejauhan gang.
  3. `outside-alley-crowd` (`k: 2.2`): dinding plester gang (`stucco`), pot tanaman (`Foliage`), dan barisan lanjutan bekas anak kampung di sepanjang gang.
  4. `porch-wall-new-shelf` (`k: 1.25`): dinding plester dan kayu teras (`plaster` + `woodV`), rak kayu baru penuh buku warna-warni (`wood`), serta papan kayu bersih bertuliskan `Taman Baca Pak Darman` terpasang di atas rak.
  5. `actors-taman-baca` (`k: 1.0`): Pak Darman tua berambut putih berdiri hangat di tengah teras bersama bekas anak kampung dewasa yang mengangkat kardus buku bersih dan memasang papan nama.
  6. `foreground` (`k: 0.62`): ubin teras bermotif `patches`, tikar anyaman terbentang lagi (`fabric`), tumpukan kardus buku bersih dekat kamera, dan pot tanaman pagi (`Foliage`) mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `day` -> `gold`; motivated light: sinar matahari pagi menerobos gang kampung + pendar hangat di atas papan `Taman Baca Pak Darman` + `lightBeat` sweep keemasan pada f=65 saat barisan pengunjung masuk teras dan bloom keemasan (`land`) pada f=315 saat papan nama terpasang rapi; ambient: debu cahaya pagi berkilau menembus teras, bayangan daun bergerak pelan di gang, burung pagi melintas jauh, dan sinar lembut menyapu papan kayu.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` / `stucco`), `floor` (`stone` + `patches`), `wood` (`wood` rak baru, papan & tiang teras, `woodV` dinding papan), `fabric` (tikar anyaman teras), `Foliage` & `GrassTuft`. Tokoh, teks papan `Taman Baca Pak Darman`, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Dorong lembut ke lorong gang pagi yang mulai ramai oleh barisan bekas anak kampung membawa rak kayu baru dan kardus buku (`settle`).
  2. Geser hangat (`settle`) mengikuti rak buku baru yang diletakkan di teras dan papan `Taman Baca Pak Darman` yang diangkat ke atas rak.
  3. **`land`** dengan bloom keemasan (2,3 dtk, f=275–344, jatuh di kata "Papan Taman Baca Pak Darman terpasang, dan teras itu tak pernah sepi") mundur lebar membuka seluruh teras hangat bersama Pak Darman, lalu tahan tenang 24+ frame di payoff (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 470, cy: 840, zoom: 1.32, ease: "glide" }, { at: 65, cx: 510, cy: 825, zoom: 1.40, ease: "settle" }, { at: 155, cx: 610, cy: 830, zoom: 1.26, ease: "settle" }, { at: 235, cx: 560, cy: 840, zoom: 1.22, ease: "glide" }, { at: 275, cx: 550, cy: 845, zoom: 1.20, ease: "glide" }, { at: 344, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 417, cx: 540, cy: 855, zoom: 1.0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Tidak ada (adegan terakhir; berhenti tenang pada gambar payoff selama 24+ frame tanpa outro atau ajakan follow).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit
1. **S01 -> S02:** Skala berubah dari *comparison* luar dua lapak di gang pagi (pan horizontal lebar 285 px + `pull-back`) ke *split-screen* teras sore hari jam `17.00` dengan gerobak kardus dan anak bersila (`slow-push-in` + `whip` + `truck`); cahaya bergeser dari pagi cerah (`day`) ke pendar hangat penyerahan buku (`aha`) lalu senja redup (`cold`).
2. **S02 -> S03:** Skala menyempit dari interaksi ramai di tikar teras ke *close-up* sunyi satu tokoh di malam hujan dengan `2` buku sobek dan `1` buku di atas karung timbangan (`close-up-detail`, `focus-dive` + `dolly-zoom` dengan `roll` dan `drift`); suasana jatuh ke biru malam hujan temaram (`night`/`tension`).
3. **S03 -> S04:** Berpindah dari malam hujan lewat `iris` pada satu buku menuju kartu waktu besar `18 TAHUN` dan irisan vertikal teras (`cutaway`, gerak `crane` turun vertikal dari atap ke Pak Darman tua dan gerobak diam); tokoh menua berambut putih di senja kelabu (`cold`/`night`).
4. **S04 -> S05:** Berpindah lewat `light-leak` pagi dari teras sepi ke lorong gang yang ramai langkah kaki dan bentangan luas teras (`establishing-shot`, `land` mundur lebar); cahaya melonjak dari kelabu malam (`night`) ke pagi keemasan (`day` -> `gold`) pada papan `Taman Baca Pak Darman`.

---

## Audio Plan (`channel-defaults.json` · Negeri Dongeng)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik dan payoff. SFX di tiap aksi fisik (`secondsPerCue <= 2` -> 30 cue terencana untuk ~54,4 detik, rata-rata ~1,81 dtk/cue). Loudness akhir ditargetkan `-14 LUFS` (`±1 LU`, true peak `<= -1 dB`).
- **Voiceover:** Edge-TTS `id-ID-ArdiNeural` dari teks bersih `.motion/script.md` bagian 3 (119 kata, ~54,4 detik total termasuk jeda penutup).
- **Music & ambient loops (volume `0.03–0.11`):**
  - `music-bed`: musik bed lembut reflektif sepanjang video (`0.18` di S01–S02, turun lembut `0.14` di S03 keraguan, naik hangat `0.22` di S05 payoff).
  - `loop-alley-morning` (S01, `0.05`): suasana gang kampung pagi lembut (kicau burung jauh, angin ringan).
  - `loop-porch-afternoon` (S02, `0.04`): teras kampung sore yang tenang.
  - `loop-rain-night` (S03, `0.06`): rintik hujan malam di atap seng.
  - `loop-quiet-dusk` (S04, `0.04`): keheningan sore kelabu di teras sepi.
  - `loop-morning-glow` (S05, `0.05`): pagi cerah hangat di gang kampung.
- **Planned SFX cues (30 cue, rata-rata ~1,81 dtk/cue):**
  - **S01 (6 cue):** `loop-alley-morning` (f=8, loop `0.05`), `scale-chain-clink` (f=34, accent `0.27`), `pan-whoosh-soft` (f=85, movement `0.15`), `cardboard-rustle` (f=138, movement `0.16`), `book-place-wood` (f=185, accent `0.28`), `pullback-whoosh` (f=255, movement `0.15`).
  - **S02 (8 cue):** `transition-whoosh` (f=348, movement `0.15`), `loop-porch-afternoon` (f=352, loop `0.04`), `clock-tick-1700` (f=378, accent `0.26`), `cart-wheel-creak` (f=412, movement `0.16`), `cloth-wipe-book` (f=455, movement `0.15`), `whip-whoosh` (f=505, movement `0.17`), `page-flip-warm` (f=565, accent `0.27`), `scale-drop-light` (f=650, accent `0.26`).
  - **S03 (4 cue):** `loop-rain-night` (f=755, loop `0.06`), `paper-tear-soft` (f=805, accent `0.26`), `scale-sway-iron` (f=865, accent `0.28`), `lamp-hum-dim` (f=925, loop `0.05`).
  - **S04 (6 cue):** `iris-whoosh` (f=988, movement `0.16`), `clock-spin-fast` (f=1004, movement `0.18`), `time-card-ding` (f=1036, accent `0.31`), `loop-quiet-dusk` (f=1075, loop `0.04`), `chair-creak-soft` (f=1120, accent `0.25`), `cart-still-wind` (f=1175, movement `0.14`).
  - **S05 (6 cue):** `light-leak-shimmer` (f=1215, movement `0.16`), `loop-morning-glow` (f=1230, loop `0.05`), `footsteps-crowd-warm` (f=1280, movement `0.16`), `shelf-place-thud` (f=1380, accent `0.29`), `sign-nail-tap` (f=1490, accent `0.31`), `payoff-sparkle-warm` (f=1560, accent `0.27`).

---

## Motion & Timing
- **Frame rate:** `30` FPS
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.enter`, `motion.easing.steady`, `motion.easing.exit`, `motion.duration.*`) serta kurva `Cinema.tsx` (`glide`, `snap`, `whip`, `settle`).
- **Safe zones:** `1080x1920` (9:16), top `>= 220px`, bottom `>= 320px`, side `>= 40px`, caption `y ≈ 1344`.

## Sign-Off
- **Status:** APPROVED (Gate 4 — persetujuan pemilik)
- **Date:** 2026-12-29
