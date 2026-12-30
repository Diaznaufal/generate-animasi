# Storyboard: Lonceng Pagar Bidan Sri — Tali Kuningan di Depan Rumah Ujung Desa

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `stage-2d` (`motion-kit/cinema/Cinema.tsx`, `DepthStage.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) `DepthStage` 5–6 bidang berjarak `k` (0,62–40) dengan jalan desa memanjang, bukit jauh, dan jendela kaca hujan nyata, (2) tekstur halaman buku cerita aktif (`storybook-paper`, `paper: 0.4`, `line: 0.32`) pada pagar kayu, dinding plester rumah desa, jalan tanah berbatu, lantai semen, tirai jendela, dan pepohonan desa, (3) jangkar properti lonceng kuningan bertali rami dan tas kulit medis yang berevolusi di lima babak, (4) busur cahaya malam hujan desa melawan bohlam teras hangat -> fajar dingin -> lampu meja redup saat ragu -> sore tua sepi -> pagi keemasan saat warga kembali.
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `NEGERI DONGENG` & judul cover), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga pada `y 250–1220` agar bebas dari caption dan badge atas.
- **Stand-in, label dunia, dan kostum:**
  - **Bidan Sri (bidan desa, Indonesia, masa kini):** rig `Figure` mengenakan baju dinas putih krem (`color.prop.bidanCoat`), kerudung biru lembut (`color.prop.bidanScarf`), bawahan gelap (`color.prop.darkTrousers`), dan menyandang tas kulit medis (`color.prop.leatherBag`) pada S01–S03; pada S04–S05 (20 tahun kemudian) rambut memutih (`color.prop.sriHairGray`) dengan bahu sedikit melengkung di teras tua, lalu berdiri hangat di depan pagar baru bersama warga desa (disetujui pada Gate 3).
  - **Ayah / warga malam hujan (Indonesia, masa kini, S02):** rig `Figure` memakai jaket hujan gelap (`color.prop.villagerJacket`) menarik tali lonceng di luar pagar hujan jam `02.00`.
  - **Ibu warga desa fajar (Indonesia, masa kini, S02):** rig `Figure` berbaju rumah hangat (`color.prop.motherShirt`) menyerahkan keranjang berisi `3` telur dan singkong di pintu rumah kayu.
  - **Anak-anak desa yang kini dewasa (Indonesia, masa kini, S05):** rig `Figure` mengenakan jas putih dokter (`color.prop.doctorCoat`), seragam perawat biru lembut (`color.prop.nurseShirt`), dan kaus kerja tukang kayu (`color.prop.carpenterShirt`) datang membawa papan kayu baru, tas kulit baru (`color.prop.leatherNew`), dan memasang lonceng kuningan mengilap (`color.prop.brassBell`).
  - Label dunia di koordinat set: `02.00` (jam dinding ruang kerja malam), `3` (tiga telur di keranjang anyaman), `20 TAHUN` (kartu lompatan waktu besar). Tidak ada tokoh sejarah nyata; seluruh tokoh adalah karakter komposit `kisah-hidup`.

---

## Ringkasan 5 Adegan (Estimasi 55,2 dtk / 1.656 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5.

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Kamera | Named Move | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_PagarLonceng` | 1 | 0,0–11,8 | 0–354 | `comparison` | `parallax-2-5d` | `pull-back` | `night` -> `day` (`warm`) |
| `S02_Rutinitas_MalamFajar` | 2a–2b | 11,8–27,2 | 354–816 | `split-screen` | `slow-push-in` | `truck` | `night` -> `aha` -> `cold` (`warm`) |
| `S03_Keraguan_LaciJendela` | 3 | 27,2–35,4 | 816–1062 | `close-up-detail` | `focus-dive` | `dolly-zoom` | `night` -> `tension` (`night`) |
| `S04_Lompatan_TerasTua` | 4 | 35,4–42,2 | 1062–1266 | `cutaway` | `parallax-2-5d` | `crane` | `cold` -> `night` (`night`) |
| `S05_Payoff_LoncengBaru` | 5a–5b | 42,2–55,2 | 1266–1656 | `establishing-shot` | `parallax-2-5d` | `land` | `day` -> `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_PagarLonceng` (Babak 1 — Kontras Pagar Bergembok vs Lonceng Bertali & Lompatan Waktu)
- **Frame range:** `0–354` (est. 11,8 dtk; 26 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:padlocked-village-fence`, `new:brass-bell-rope-gate`, `kit:Figure(bidan-sri)`
- **Cerita terbaca tanpa suara:** Di jalan desa malam selepas isya, sisi kiri menampilkan deretan pagar kayu warga gelap dengan gembok besi tertutup rapat; kamera bergeser lebar ke kanan menuju pagar kayu Bidan Sri yang terang oleh bohlam kuning teras dengan lonceng kuningan bertali rami menjuntai ke sisi luar jalan saat Bidan Sri menyalakan lampu terasnya, lalu kamera mundur membuka seluruh rumah kayu hangat di ujung desa.
- **Composition intent:** Menciptakan kontras visual tajam dalam 3 detik pertama antara pagar-pagar gelap bergembok dan satu pagar terang dengan lonceng bertali ke luar jalan. `CoverBadge` `NEGERI DONGENG` dan judul cover tampil sejak frame 0 di zona atas aman.
- **Focal point:** Gembok besi pada pagar kayu gelap di sisi kiri (`x ≈ 390, y ≈ 850`), lalu bergeser lebar ke lonceng kuningan bertali rami di pagar kayu terang Bidan Sri (`x ≈ 670, y ≈ 830`).
- **Environment and subject arrangement:** Set A (Jalan Desa, Deretan Pagar & Teras Rumah Bidan Sri). Kamera mulai menyorot barisan pagar kayu tetangga yang gelap dan bergembok besi rapat di sisi kiri jalan desa, lalu pan horizontal lebar ke kanan menuju pagar kayu rumah Bidan Sri di bawah cahaya hangat bohlam teras dengan lonceng kuningan mengilap dan tali rami terjuntai ke sisi jalan; di akhir adegan `pull-back` membuka seluruh depan rumah dan jalan desa malam yang tenang.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit malam desa biru tua tanpa hitam pekat dengan awan malam tipis melintas pelan.
  2. `far-hills-roofs` (`k: 5.5`): siluet bukit ujung desa, pepohonan jauh, dan atap rumah warga gelap.
  3. `mid-neighbor-fences` (`k: 2.2`): barisan pagar kayu tetangga gelap (`woodV`) bergembok besi (`color.prop.padlockIron`) dan dinding plester rumah tetangga (`stucco`).
  4. `bidan-house-gate` (`k: 1.25`): fasad rumah kayu sederhana Bidan Sri (`building-shell-basic`, `plaster` + `woodV`), jendela bertirai hangat (`fabric`), bohlam kuning teras, dan tiang pagar kayu kanan (`wood`) tempat lonceng kuningan bertali rami tergantung ke luar jalan.
  5. `actors` (`k: 1.0`): Bidan Sri berdiri singkat di ambang pintu teras memeriksa tali lonceng di pagarnya sebelum kembali masuk.
  6. `foreground` (`k: 0.64`): tepi jalan tanah berbatu desa (`sand` + `stone`), semak pagar dekat (`Foliage`), dan rumput pinggir parit (`GrassTuft`) mengisi sepertiga bawah 9:16 di luar pita caption (`y ≈ 1344`).
- **Lighting & ambient:** Mood `night` dengan kolam cahaya hangat (`warm`) di teras kanan; motivated light: bohlam kuning gantung teras Bidan Sri + pendar jendela hangat melawan langit malam desa + `lightBeat` sweep hangat pada f=158 saat lonceng kuningan bertali tersingkap; ambient: awan malam bergerak pelan, tali dan lonceng berayun lembut tertiup angin, daun semak bergoyang ringan, kilau hangat di permukaan lonceng kuningan.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` / `stucco`), `floor` (`sand` + `stone`), `wood` (`wood` tiang pagar & teras, `woodV` papan dinding), `fabric` (tirai jendela teras), `Foliage` & `GrassTuft`. Tokoh, lonceng sorotan, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `pulse-ripple`
- **Shots:**
  1. Buka pada pagar kayu gelap dan gembok besi di sisi kiri jalan desa (`glide` -> `settle`).
  2. Pan horizontal besar **280 px** (2,67 dtk, f=78–158, ~105 px/dtk, aman di bawah `maxPanSpeed: 120` dan melewati `minBigMovePan: 250`) dari `cx: 390` ke `cx: 670` menuju pagar kayu Bidan Sri dan lonceng kuningan bertali (`settle` -> `snap` ringan pada lonceng kuningan).
  3. **`pull-back`** (2,0 dtk, f=250–310, jatuh di kata "lonceng itu berbunyi paling ramai") mundur membuka seluruh depan rumah dan jalan desa malam.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 390, cy: 855, zoom: 1.32, ease: "glide" }, { at: 78, cx: 390, cy: 845, zoom: 1.36, ease: "settle" }, { at: 158, cx: 670, cy: 830, zoom: 1.32, ease: "settle" }, { at: 208, cx: 655, cy: 822, zoom: 1.40, ease: "snap" }, { at: 250, cx: 630, cy: 832, zoom: 1.36, ease: "glide" }, { at: 310, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 354, cx: 540, cy: 850, zoom: 1.02, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade halus 14 frame menuju ruang depan rumah Bidan Sri jam `02.00` malam hujan di S02 (`reason`: masuk dari pagar luar ke dalam rumah saat lonceng berdenting dini hari).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Rutinitas_MalamFajar` (Babak 2 — Lonceng Jam 02.00 Hujan, Menolong Warga & Pulang Fajar)
- **Frame range:** `354–816` (est. 15,4 dtk; 34 kata)
- **archetypeId:** `split-screen` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:wall-clock-0200`, `new:leather-medical-bag`, `new:three-eggs-cassava-basket`, `new:medicine-bottles-shelf`, `kit:Figure(bidan-sri)`, `kit:Figure(rain-villager)`, `kit:Figure(village-mother)`
- **Cerita terbaca tanpa suara:** Di bawah jam dinding `02.00`, gelombang denting lonceng masuk dari pagar saat seorang ayah berjaket hujan menarik tali di tengah hujan malam; Bidan Sri sigap menyandang tas kulit medis melangkah keluar (`"Sebentar ya, Pak."`); kamera berpindah ke langit fajar saat ibu warga menyerahkan keranjang berisi `3` telur dan singkong, lalu kamera menyamping ke meja kerja saat Bidan Sri menaruh botol obat dan kapas yang dibelinya sendiri.
- **Composition intent:** Memperlihatkan kesiagaan tanpa ragu di jam `02.00` hujan malam, disusul kontras halus antara bayaran hasil kebun seikhlasnya dan biaya obat yang tetap ia tanggung sendiri.
- **Focal point:** Jam dinding `02.00`, lonceng bergetar, dan Bidan Sri meraih tas kulit menuju pintu hujan (`x ≈ 495, y ≈ 812`) pada paruh pertama; lalu ibu warga menyerahkan keranjang `3` telur & singkong (`x ≈ 415, y ≈ 838`) menyamping ke meja botol obat dan kapas di ruang kerja (`x ≈ 675, y ≈ 838`).
- **Environment and subject arrangement:** Paruh 1 (f=0–205, Set B & bukaan pagar hujan): jam dinding menunjuk `02.00`, garis getaran bunyi masuk dari arah pagar tempat ayah warga menarik tali di bawah rintik hujan, Bidan Sri menyandang tas kulit cokelat dan membuka pintu teras (`"Sebentar ya, Pak."`). Paruh 2 (f=205–462, Set B pintu fajar & meja obat): `whip` ke pintu rumah warga saat langit fajar biru pucat, ibu warga menyerahkan keranjang anyaman berisi `3` butir telur dan singkong sementara Bidan Sri mengangguk hangat; lalu kamera `truck` menyamping ke meja kerja Bidan Sri yang menaruh botol obat, gulungan kapas, dan struk belanja obat sendiri sementara cahaya mulai dingin (`cold`).
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit hujan malam gelap (paruh 1) berubah menjadi langit fajar biru-jingga pucat (paruh 2) terlihat dari pintu dan jendela terbuka.
  2. `outside-gate-trees` (`k: 3.5`): siluet pagar, ayah warga menarik tali lonceng di bawah hujan (paruh 1), dan pepohonan desa berkabut fajar (paruh 2).
  3. `interior-wall-shelf` (`k: 1.25`): dinding plester ruang kerja (`room-module-basic`, `plaster` + `woodV`) dengan jam dinding `02.00` dan tirai jendela (`fabric`) pada paruh 1, lalu pintu kayu rumah warga dan rak botol obat pada paruh 2.
  4. `actors-routine` (`k: 1.0`): Bidan Sri menyandang tas kulit medis keluar menuju pintu hujan (paruh 1), lalu menerima keranjang berisi `3` telur dan singkong dari ibu warga serta menata botol obat dan kapas di meja (paruh 2).
  5. `foreground` (`k: 0.62`): tepi meja kerja kayu dekat kamera (`wood`), kain taplak katun (`fabric`), buku catatan persalinan, dan lantai semen bermotif `patches` mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `night` -> `aha` (saat `"Sebentar ya, Pak."` dan keluar menolong) -> `cold` (saat fajar dan membeli obat sendiri); motivated light: bohlam kuning teras + sorot senter menembus hujan malam + cahaya fajar sejuk masuk lewat pintu terbuka + `lightBeat` pulse hangat pada f=150 saat pintu dibuka menembus hujan; ambient: rintik hujan miring, jarum jam `02.00` berdetak, gelombang bunyi lonceng, tirai jendela bergoyang ringan.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` meja & pintu, `woodV` rak dinding), `fabric` (tirai jendela & kain taplak). Tokoh, caption, badge, dan angka `02.00`/`3` tanpa tekstur.
- **cameraPreset:** `slow-push-in`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `staggered-cascade`
- **Shots:**
  1. Dorong halus ke jam dinding `02.00`, denting lonceng di luar pagar hujan, dan Bidan Sri menyandang tas kulit medis (`settle`).
  2. Pindah cepat (`whip`, f=205) ke pintu rumah warga di fajar pucat saat ibu warga menyerahkan keranjang `3` telur dan singkong.
  3. **`truck`** menyamping (2,33 dtk, f=275–345, pan **260 px** dari `cx: 415` ke `cx: 675`, ~111 px/dtk, jatuh di kata "sementara obat dibelinya sendiri") menyorot keranjang telur & singkong menuju meja botol obat dan kapas (`settle`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 515, cy: 830, zoom: 1.18, ease: "glide" }, { at: 120, cx: 495, cy: 810, zoom: 1.38, ease: "settle" }, { at: 205, cx: 415, cy: 835, zoom: 1.28, ease: "whip" }, { at: 275, cx: 415, cy: 838, zoom: 1.24, ease: "glide" }, { at: 345, cx: 675, cy: 838, zoom: 1.26, ease: "settle" }, { at: 405, cx: 605, cy: 850, zoom: 1.12, ease: "glide" }, { at: 462, cx: 560, cy: 855, zoom: 1.08, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade lambat 18 frame menuju ruang kerja malam redup S03 (`reason`: peralihan dari fajar dingin ke malam hujan sunyi saat tabungan menipis dan keraguan datang).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Keraguan_LaciJendela` (Babak 3 — Uang Laci Tipis, Tas Kulit Sobek & Tali Lonceng di Jendela Hujan)
- **Frame range:** `816–1062` (est. 8,2 dtk; 18 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:thin-cash-drawer-torn-bag`, `new:rain-window-bell-rope`, `kit:Figure(bidan-sri)`
- **Cerita terbaca tanpa suara:** Di ruang kerja malam yang temaram di bawah satu lampu meja redup, laci kayu terbuka hanya menyisakan sedikit lembaran uang di samping tas kulit medis yang ujungnya sobek; Bidan Sri duduk diam menatap tali lonceng yang basah hujan di balik jendela kaca.
- **Composition intent:** Titik paling sunyi dan berat dalam cerita: menahan fokus pada Bidan Sri yang menatap tali lonceng hujan di jendela sementara dinding malam terasa menekan lewat `dolly-zoom`.
- **Focal point:** Laci kayu berisi uang tipis dan tas kulit sobek di atas meja (`x ≈ 540, y ≈ 788`), lalu merapat ke Bidan Sri dan siluet tali lonceng basah di balik jendela (`x ≈ 540, y ≈ 845`).
- **Environment and subject arrangement:** Set B (Ruang Kerja Bidan Sri) pada malam hujan sunyi (`night` -> `tension`). Di bawah lingkaran lampu meja redup, laci meja kayu terbuka menampakkan beberapa lembar uang tipis di samping tas kulit medis yang jahitan sudutnya sobek; Bidan Sri duduk menunduk menoleh ke jendela kaca basah hujan tempat tali lonceng pagar masih tergantung bergoyang di luar.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit hujan malam biru tua tanpa hitam pekat terlihat melalui jendela kaca.
  2. `outside-gate-trees` (`k: 3.5`): tiang pagar basah, tali lonceng bergoyang di hujan malam, dan pohon desa yang membesar menekan saat `dolly-zoom`.
  3. `interior-wall-shelf` (`k: 1.25`): dinding plester ruang kerja redup (`plaster` + `woodV`), bingkai jendela kaca berembun hujan, dan tirai kain diam (`fabric`).
  4. `actors-interior` (`k: 1.0`): meja kerja kayu (`wood`) dengan laci terbuka berisi lembaran uang tipis serta tas kulit medis sobek, dan Bidan Sri duduk sunyi menatap ke arah jendela.
  5. `foreground` (`k: 0.62`): tepi meja kerja dekat kamera (`wood`), kain taplak katun (`fabric`), buku catatan persalinan, dan lantai semen bermotif `patches` mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `night` -> `tension`; motivated light: lampu meja kuning redup di atas laci + cahaya biru hujan dingin dari jendela kaca + `lightBeat` pulse redup-dingin pada f=138 saat tatapan Bidan Sri tertahan pada tali lonceng di balik kaca; ambient: garis hujan mengalir di kaca jendela, debu halus melayang lambat di sorot lampu meja, kedip tipis lampu, serta `drift: 5` genggam tipis untuk rasa ragu.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` meja & laci, `woodV` kusen jendela), `fabric` (tirai jendela & taplak meja). Tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `focus-dive`
- **objectMotionPresets:** `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Buka pada laci uang kayu tipis dan tas kulit medis yang sobek di atas meja kerja redup (`settle`, `roll: -2°`).
  2. **`dolly-zoom`** (2,1 dtk, f=102–165, `zoom` tetap `1.34` sementara `lens` naik `1.0 -> 1.44`, jatuh di kata "Ia menatap tali lonceng di jendela, ragu meneruskan") — Bidan Sri tetap seukuran sementara jendela hujan dan tali lonceng di belakang terasa menekan mendekat (`roll: -3°`).
  3. Tahan tenang pada tali lonceng yang tetap tergantung di balik kaca hujan (`glide`, `roll: 0°`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 788, zoom: 1.12, lens: 1.0, roll: 0, ease: "glide" }, { at: 78, cx: 540, cy: 840, zoom: 1.34, lens: 1.0, roll: -2, ease: "settle" }, { at: 102, cx: 540, cy: 840, zoom: 1.34, lens: 1.0, roll: -2, ease: "glide" }, { at: 165, cx: 540, cy: 846, zoom: 1.34, lens: 1.44, roll: -3, ease: "settle" }, { at: 246, cx: 540, cy: 848, zoom: 1.38, lens: 1.30, roll: 0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.52]`, 18 frame) — lingkaran menutup tepat pada tali lonceng di balik jendela menuju kartu lompatan waktu `20 TAHUN` di S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Lompatan_TerasTua` (Babak 4 — Lompatan Waktu 20 Tahun & Lonceng Berkarat di Teras Tua)
- **Frame range:** `1062–1266` (est. 6,8 dtk; 15 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:time-leap-card-20y`, `new:rusted-bell-old-porch`, `kit:Figure(bidan-sri-old)`
- **Cerita terbaca tanpa suara:** Kartu waktu besar `20 TAHUN` tampil dengan jarum jam serta pergantian matahari dan bulan berputar cepat; kamera turun vertikal ke teras kayu tua yang lapuk tempat Bidan Sri yang kini berambut putih duduk sunyi di samping pagar dengan lonceng kuningan yang mulai berkarat diam.
- **Composition intent:** Menandai lompatan waktu 20 tahun khas `kisah-hidup` dan menghadirkan kesunyian masa tua yang tenang sebelum kejutan pagi esoknya.
- **Focal point:** Kartu waktu besar `20 TAHUN` di bagian atas (`y ≈ 560`) selama ~1,8 detik awal, lalu Bidan Sri berambut putih duduk di kursi teras di samping lonceng berkarat yang diam (`x ≈ 540, y ≈ 890`).
- **Environment and subject arrangement:** Set A (Irisan Teras Tua Rumah Bidan Sri) pada sore kelabu tenang (`cold` -> `night`). Di awal adegan, kartu lompatan waktu besar `20 TAHUN` tampil dengan jam serta matahari berganti bulan berputar cepat di atas atap rumah. Kamera melakukan `crane` turun vertikal menuju teras kayu yang papan-papannya mulai lapuk: Bidan Sri yang kini berambut putih duduk tenang di kursi kayu sementara lonceng kuningan berkarat (`color.prop.brassRust`) menggantung diam tanpa ayunan di pagar.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit senja kelabu-biru tenang terlihat di atas atap dan sisi jalan desa.
  2. `far-hills-roofs` (`k: 5.5`): siluet bukit ujung desa yang sunyi di kejauhan.
  3. `porch-cutaway-wall` (`k: 1.25`): irisan dinding rumah kayu lapuk (`woodV` + `plaster`), jendela bertirai diam (`fabric`), dan tiang pagar tua dengan lonceng berkarat.
  4. `actors-aged-porch` (`k: 1.0`): Bidan Sri tua berambut putih duduk tenang di kursi kayu teras dengan bahu melengkung di samping tas kulit lama.
  5. `foreground` (`k: 0.64`): tepi jalan tanah desa (`sand` + `stone`), anak tangga teras kayu lapuk (`wood`), kain selendang terlipat (`fabric`), dan rumput kering kecil (`GrassTuft`) mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `cold` -> `night`; motivated light: cahaya senja biru dari ujung jalan + pendar redup dari dalam jendela rumah + `lightBeat` flash dingin halus pada f=128 saat sorotan jatuh ke lonceng berkarat yang diam; ambient: tirai jendela bergerak pelan oleh angin sore, debu tenang melayang lambat, daun kering jatuh pelan di tepi teras.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`sand` + `stone`), `wood` (`woodV` dinding lapuk & `wood` tiang/kursi teras), `fabric` (tirai jendela & kain selendang), `GrassTuft`. Kartu `20 TAHUN`, tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `pulse-ripple`, `puppet-sway`
- **Shots:**
  1. Buka pada kartu lompatan waktu `20 TAHUN` berputar cepat (`snap` -> `settle`) di bagian atas irisan rumah.
  2. **`crane`** turun vertikal (2,0 dtk, f=62–122, dari `cy: 680` turun ke `cy: 890`, ~105 px/dtk, jatuh di kata "Rambut Bidan Sri memutih, dan lonceng berkaratnya diam di teras tua") turun dari atap ke Bidan Sri tua dan lonceng berkarat di pagar.
  3. Dorong ringan tenang pada lonceng berkarat yang diam sebelum sapuan cahaya pagi masuk (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 680, zoom: 1.18, ease: "snap" }, { at: 46, cx: 540, cy: 680, zoom: 1.22, ease: "settle" }, { at: 62, cx: 540, cy: 690, zoom: 1.22, ease: "glide" }, { at: 122, cx: 540, cy: 890, zoom: 1.28, ease: "settle" }, { at: 174, cx: 540, cy: 900, zoom: 1.34, ease: "glide" }, { at: 204, cx: 540, cy: 890, zoom: 1.30, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (overlay sapuan cahaya pagi keemasan 36 frame, tidak memendekkan timeline) membawa penonton dari teras tua sunyi ke pagi cerah penuh suara lonceng di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Payoff_LoncengBaru` (Babak 5 — Lonceng Berdenting Pagi, Papan Kayu & Tas Baru, Lonceng Kuningan Baru)
- **Frame range:** `1266–1656` (est. 13,0 dtk termasuk `[Pause]` 0,4 dtk & buffer penutup 24 frame; 28 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:village-morning-alumni`, `new:wood-planks-new-medical-bag`, `new:new-brass-bell-gate`, `kit:Figure(bidan-sri-old)`, `kit:Figure(alumni-doctor)`, `kit:Figure(alumni-nurse)`, `kit:Figure(alumni-carpenter)`
- **Cerita terbaca tanpa suara:** Di pagi keemasan yang terang, lonceng pagar bergetar berdenting lagi lalu depan pagar rumah Bidan Sri dipenuhi anak-anak desa yang kini dewasa — memakai jas dokter, seragam perawat, dan kaus kerja tukang — datang mengangkat papan kayu baru untuk membenahi teras serta menyerahkan tas kulit medis baru; lonceng kuningan baru mengilap terpasang di pagar dan berayun ramai bersama Bidan Sri yang berdiri hangat di tengah mereka.
- **Composition intent:** Membayar tuntas seluruh janji visual hook dan seluruh detail babak sebelumnya (teras lapuk -> papan baru, tas sobek -> tas baru, lonceng berkarat -> lonceng kuningan baru) secara hangat tanpa satu kata nasihat pun; ditutup dengan `land` bloom keemasan lalu tahan frame payoff ~24 frame tanpa outro.
- **Focal point:** Lonceng berdenting dan barisan warga dewasa datang membawa papan kayu serta tas kulit baru (paruh awal), lalu lonceng kuningan baru terpasang mengilap di tiang pagar bersama Bidan Sri dan warga desa di halaman terang (paruh akhir).
- **Environment and subject arrangement:** Set A (Jalan Desa, Pagar & Teras Pagi Keemasan) dalam suasana `day` -> `gold`. Paruh awal (f=0–205): sinar matahari pagi menerobos pepohonan bukit desa; lonceng bergetar berdenting lalu barisan anak-anak desa yang dulu lahir di tangan Bidan Sri — kini dewasa berjas dokter, seragam perawat, dan baju tukang kayu — melangkah ramai di jalan desa mengangkat papan kayu baru (`color.prop.woodNew`) dan menyerahkan tas kulit medis baru (`color.prop.leatherNew`). Paruh akhir (f=205–390): tangan memasang lonceng kuningan baru mengilap (`color.prop.brassBell`, `color.prop.brassShine`) dengan tali rami bersih di tiang pagar kayu yang sudah dibenahi; kamera menarik mundur lebar dan mendarat (`land`) membuka seluruh teras hangat yang dipenuhi warga bersama Bidan Sri tua; tahan gambar payoff selama 24+ frame.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit pagi cerah keemasan dengan matahari rendah di atas bukit desa.
  2. `far-hills-roofs` (`k: 5.5`): siluet bukit ujung desa dan atap rumah warga bermandi cahaya pagi.
  3. `outside-road-crowd` (`k: 2.2`): tepi pagar tetangga yang terbuka (`woodV` + `stucco`), pepohonan hijau (`Foliage`), dan barisan lanjutan warga desa di sepanjang jalan.
  4. `bidan-renewed-porch` (`k: 1.25`): rumah dan teras Bidan Sri yang dibenahi papan kayu baru (`woodNew` + `plaster`), jendela bertirai cerah (`fabric`), serta tiang pagar dengan lonceng kuningan baru mengilap dan tali rami bersih.
  5. `actors-payoff` (`k: 1.0`): Bidan Sri tua berambut putih berdiri hangat di tengah teras bersama dokter muda, perawat, dan tukang kayu yang membenahi teras, menyerahkan tas kulit medis baru, dan membunyikan lonceng baru.
  6. `foreground` (`k: 0.64`): tepi jalan tanah berbatu desa (`sand` + `stone`), tumpukan papan kayu baru dekat kamera (`wood`), semak pagi (`Foliage`), dan rumput hijau (`GrassTuft`) mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `day` -> `gold`; motivated light: sinar matahari pagi menerobos bukit desa + kilau pantulan cahaya hangat pada lonceng kuningan baru + `lightBeat` sweep keemasan pada f=60 saat barisan anak desa dewasa tiba di pagar dan bloom keemasan (`land`) pada f=295 saat lonceng baru terpasang dan berbunyi; ambient: debu cahaya pagi berkilau menembus pepohonan, kilau lembut lonceng kuningan berayun, daun pohon bergoyang pelan, burung pagi melintas jauh.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` / `stucco`), `floor` (`sand` + `stone`), `wood` (`wood` pagar & papan baru, `woodV` dinding rumah), `fabric` (tirai jendela & kain kerudung/tas), `Foliage` & `GrassTuft`. Tokoh, kilau lonceng kuningan sorotan, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Dorong lembut ke lonceng yang berdenting pagi dan jalan desa yang mendadak ramai oleh bekas anak-anak desa membawa papan kayu dan tas baru (`settle`).
  2. Geser hangat (`settle`) mengikuti penyerahan tas kulit medis baru dan pemasangan lonceng kuningan baru mengilap di tiang pagar.
  3. **`land`** dengan bloom keemasan (2,3 dtk, f=255–324, jatuh di kata "Lonceng baru terpasang di pagarnya, berbunyi paling ramai pagi itu") mundur lebar membuka seluruh halaman depan rumah yang hangat bersama Bidan Sri, lalu tahan tenang 24+ frame di payoff (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 470, cy: 840, zoom: 1.32, ease: "glide" }, { at: 60, cx: 510, cy: 825, zoom: 1.40, ease: "settle" }, { at: 145, cx: 610, cy: 830, zoom: 1.26, ease: "settle" }, { at: 220, cx: 560, cy: 840, zoom: 1.22, ease: "glide" }, { at: 255, cx: 550, cy: 845, zoom: 1.20, ease: "glide" }, { at: 324, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 390, cx: 540, cy: 855, zoom: 1.0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Tidak ada (adegan terakhir; berhenti tenang pada gambar payoff selama 24+ frame tanpa outro atau ajakan follow).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit
1. **S01 -> S02:** Skala berubah dari *comparison* jalan desa dan deretan pagar malam (pan horizontal lebar 280 px + `pull-back`) ke *split-screen* ruang kerja jam `02.00` hujan malam dan pintu rumah warga fajar (`slow-push-in` + `whip` + `truck` 260 px); cahaya bergeser dari malam desa melawan bohlam teras (`night`/`warm`) ke pendar sigap keluar hujan (`aha`) lalu fajar dingin saat membeli obat sendiri (`cold`).
2. **S02 -> S03:** Skala menyempit dari interaksi warga ke *close-up* sunyi satu tokoh di ruang kerja malam dengan laci uang tipis, tas kulit sobek, dan jendela hujan (`close-up-detail`, `focus-dive` + `dolly-zoom` dengan `roll` dan `drift`); suasana jatuh ke malam hujan yang menekan (`night`/`tension`).
3. **S03 -> S04:** Berpindah dari tali lonceng di balik jendela lewat `iris` menuju kartu waktu besar `20 TAHUN` dan irisan vertikal teras tua (`cutaway`, gerak `crane` turun vertikal dari atap ke Bidan Sri tua dan lonceng berkarat diam); tokoh menua berambut putih di senja kelabu (`cold`/`night`).
4. **S04 -> S05:** Berpindah lewat `light-leak` pagi dari teras tua sunyi ke jalan desa yang ramai dan bentangan luas halaman rumah yang dibenahi (`establishing-shot`, `land` mundur lebar); cahaya melonjak dari kelabu malam (`night`) ke pagi keemasan (`day` -> `gold`) pada papan kayu baru, tas baru, dan lonceng kuningan baru di pagar.

---

## Audio Plan (`channel-defaults.json` · Negeri Dongeng)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik dan payoff. SFX di tiap aksi fisik (`secondsPerCue <= 2` -> 30 cue terencana untuk ~55,2 detik, rata-rata ~1,84 dtk/cue). Loudness akhir ditargetkan `-14 LUFS` (`±1 LU`, true peak `<= -1 dB`).
- **Voiceover:** Edge-TTS `id-ID-ArdiNeural` dari teks bersih `.motion/script.md` bagian 3 (121 kata, ~55,2 detik total termasuk jeda penutup).
- **Music & ambient loops (volume `0.03–0.11`):**
  - `music-bed`: musik bed lembut reflektif sepanjang video (`0.18` di S01–S02, turun lembut `0.14` di S03 keraguan, naik hangat `0.22` di S05 payoff).
  - `loop-night-village` (S01, `0.05`): suasana malam desa tenang dengan jangkrik lembut.
  - `loop-night-rain` (S02, `0.06`): rintik hujan malam di atap dan halaman desa.
  - `loop-rain-window` (S03, `0.05`): rintik hujan pelan di kaca jendela ruang kerja.
  - `loop-quiet-dusk` (S04, `0.04`): keheningan sore kelabu di teras tua.
  - `loop-morning-village` (S05, `0.05`): pagi cerah hangat di desa dengan kicau burung jauh.
- **Planned SFX cues (30 cue, rata-rata ~1,84 dtk/cue):**
  - **S01 (6 cue):** `loop-night-village` (f=8, loop `0.05`), `padlock-clink-shut` (f=36, accent `0.28`), `pan-whoosh-soft` (f=88, movement `0.15`), `lamp-switch-warm` (f=145, accent `0.26`), `brass-bell-soft` (f=202, accent `0.31`), `pullback-whoosh` (f=260, movement `0.15`).
  - **S02 (8 cue):** `transition-whoosh` (f=358, movement `0.15`), `loop-night-rain` (f=364, loop `0.06`), `brass-bell-ring-0200` (f=392, accent `0.34`), `clock-tick-0200` (f=438, accent `0.26`), `bag-zip-door-open` (f=498, accent `0.28`), `whip-whoosh` (f=559, movement `0.17`), `basket-eggs-place` (f=618, accent `0.27`), `medicine-bottle-clink` (f=705, accent `0.28`).
  - **S03 (4 cue):** `loop-rain-window` (f=822, loop `0.05`), `wood-drawer-slide` (f=868, movement `0.16`), `leather-creak-soft` (f=928, accent `0.25`), `window-rain-tap` (f=988, accent `0.24`).
  - **S04 (6 cue):** `iris-whoosh` (f=1060, movement `0.16`), `clock-spin-fast` (f=1075, movement `0.18`), `time-card-ding` (f=1105, accent `0.31`), `loop-quiet-dusk` (f=1138, loop `0.04`), `porch-wood-creak` (f=1185, movement `0.15`), `rust-bell-wind` (f=1232, accent `0.25`).
  - **S05 (6 cue):** `light-leak-shimmer` (f=1266, movement `0.16`), `loop-morning-village` (f=1280, loop `0.05`), `brass-bell-morning` (f=1312, accent `0.33`), `footsteps-crowd-warm` (f=1365, movement `0.16`), `wood-plank-hammer` (f=1455, accent `0.29`), `payoff-bell-sparkle` (f=1568, accent `0.32`).

---

## Motion & Timing
- **Frame rate:** `30` FPS
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.enter`, `motion.easing.steady`, `motion.easing.exit`, `motion.duration.*`) serta kurva `Cinema.tsx` (`glide`, `snap`, `whip`, `settle`).
- **Safe zones:** `1080x1920` (9:16), top `>= 220px`, bottom `>= 320px`, side `>= 40px`, caption `y ≈ 1344`.

## Sign-Off
- **Status:** APPROVED (Gate 4 — persetujuan pemilik)
- **Date:** 2026-12-30
