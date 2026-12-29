# Storyboard: Kemeja Kios Pangkas — Tiga Kemeja Putih di Balik Tirai Pak Karno

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `stage-2d` (`motion-kit/cinema/Cinema.tsx`, `DepthStage.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) `DepthStage` 5–6 bidang berjarak `k` (0,62–40) dengan bukaan pintu dan jendela kios menuju gang nyata, (2) tekstur halaman buku cerita aktif (`storybook-paper`, `paper: 0.4`, `line: 0.32`) pada dinding kayu, plester gang, lantai semen, dan tirai kain set, (3) tiga kemeja putih di balik tirai sebagai jangkar visual berulang yang berevolusi sepanjang lima babak, (4) busur cahaya kerja pagi -> sore redup -> malam remang setrika dingin -> malam kertas sewa -> pagi keemasan pintu terbuka.
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `NEGERI DONGENG` & judul cover), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga pada `y 250–1220` agar bebas dari caption dan badge atas.
- **Stand-in, label dunia, dan kostum:**
  - **Pak Karno (tukang pangkas rambut kios kampung, Indonesia, masa kini):** rig `Figure` memakai kemeja kerja cokelat hangat (`color.prop.karnoShirt`), celemek pangkas biru-hijau gelap (`color.prop.barberApron`), dan celana kerja gelap (S01–S03); pada S04–S05 (10 tahun kemudian) rambut memutih tipis (`color.prop.karnoHairGray`), bahu agak membungkuk saat berkemas tanpa celemek, lalu tegap hangat saat bekas pelanggannya datang (disetujui pada Gate 3).
  - **Pemuda perantau (pencari kerja, Indonesia, masa kini):** rig `Figure` mengenakan kemeja/kaus tipis sederhana (`color.prop.applicantShirt`) membawa map cokelat lamaran (`color.prop.folderBrown`), lalu berganti mengenakan kemeja putih rapi pinjaman Pak Karno (`color.prop.shirtWhite`) (S02).
  - **Warga gang & bekas pelanggan dewasa (Indonesia, masa kini):** rig `Figure` pakaian harian santai di luar jendela (S01, S02), dan kemeja kerja rapi (putih, biru muda, krem) dengan celana bahan pada barisan bekas pelanggan di S05.
  - Label dunia di koordinat set: `3` (penanda tiga kemeja/gantungan), `06.00` (jam dinding kios), `10 TAHUN` (kartu lompatan waktu besar), `2x` (stempel kertas kenaikan sewa). Tidak ada tokoh sejarah nyata; seluruh tokoh adalah karakter komposit `kisah-hidup`.

---

## Ringkasan 5 Adegan (Estimasi 54,5 dtk / 1.635 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5.

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Kamera | Named Move | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_DuaKios` | 1 | 0,0–11,5 | 0–345 | `comparison` | `parallax-2-5d` | `pull-back` | `day` (`warm`) |
| `S02_Rutinitas_SetrikaKursi` | 2a–2b | 11,5–26,0 | 345–780 | `split-screen` | `slow-push-in` | `truck` | `day` -> `aha` -> `cold` (`warm`) |
| `S03_Keraguan_GantunganKosong` | 3 | 26,0–33,5 | 780–1005 | `close-up-detail` | `focus-dive` | `dolly-zoom` | `night` -> `tension` (`night`) |
| `S04_Lompatan_SewaKardus` | 4 | 33,5–41,5 | 1005–1245 | `cutaway` | `parallax-2-5d` | `crane` | `cold` -> `night` (`night`) |
| `S05_Payoff_PintuKemeja` | 5a–5b | 41,5–54,5 | 1245–1635 | `establishing-shot` | `parallax-2-5d` | `land` | `day` -> `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_DuaKios` (Babak 1 — Kontras Dua Kios & Lompatan Waktu)
- **Frame range:** `0–345` (est. 11,5 dtk; 26 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:alley-two-barbershops`, `new:curtain-three-shirts`, `kit:Figure(pak-karno)`, `kit:Figure(bystander-modern)`
- **Cerita terbaca tanpa suara:** Di sebuah gang kota, sisi kiri menampilkan kios pangkas modern berkaca terang penuh poster gaya rambut; kamera bergeser lebar ke kanan menuju kios kayu kecil Pak Karno saat tirai sudutnya tersibak menampakkan `3` kemeja putih rapi di gantungan, lalu mundur menampilkan pintu kios kecil itu yang tetap terang.
- **Composition intent:** Membuka rasa penasaran instan di 3 detik pertama lewat perbandingan visual kontras antara kios bergaya modern dan kios kayu yang justru menyimpan tiga kemeja putih di balik tirai. `CoverBadge` `NEGERI DONGENG` dan judul cover tampil sejak frame 0 di zona atas aman.
- **Focal point:** Kios modern berkaca terang dan poster gaya rambut di sisi kiri (`x ≈ 380, y ≈ 850`), lalu bergeser lebar ke tirai sudut terbuka dengan `3` kemeja putih rapi dan Pak Karno di sisi kanan (`x ≈ 665, y ≈ 835`).
- **Environment and subject arrangement:** Set A (Gang Kota & Dua Tempat Pangkas). Kamera mulai menyorot fasad kios sebelah yang berkaca terang dengan poster potongan rambut dan pelanggan masuk, lalu melakukan pan horizontal besar ke kanan menyingkap fasad kayu kios Pak Karno yang berpintu dan berjendela terbuka; di dalamnya tangan Pak Karno menyibak tirai sudut biru-hijau memperlihatkan `3` kemeja putih rapi di gantungan kayu; di akhir adegan `pull-back` membuka keseluruhan gang kota dengan cahaya hangat tetap menyala di pintu kios Pak Karno.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit pagi cerah kota dengan awan tipis bergerak perlahan.
  2. `far-city-roofs` (`k: 5.5`): siluet atap rumah kampung padat dan tiang kabel gang di kejauhan.
  3. `mid-alley-walls` (`k: 2.2`): barisan dinding plester rumah tetangga (`stucco`) dan pot tanaman pinggir teras (`Foliage`).
  4. `two-shops-facade` (`k: 1.25`): sisi kiri bangunan kios modern berkaca terang (`building-shell-basic`) dengan poster gaya rambut; sisi kanan kios kayu Pak Karno (`woodV`) dengan bukaan pintu dan jendela yang menampakkan cermin serta tirai sudut kain (`fabric`).
  5. `actors` (`k: 1.0`): pelanggan melangkah masuk ke kios sebelah, Pak Karno menyibak tirai di kios kanan memperlihatkan `3` kemeja putih bersih di gantungan kayu dan penanda angka `3`.
  6. `foreground` (`k: 0.65`): jalan paving gang (`stone` + `patches`), tepi pot tanaman dekat (`Foliage`), dan rumput celah pagar (`GrassTuft`) mengisi sepertiga bawah 9:16 di luar pita caption (`y ≈ 1344`).
- **Lighting & ambient:** Mood `day`; motivated light: sinar pagi kota dari kanan atas + pantulan dingin kaca kios sebelah + lampu bohlam kuning hangat di dalam kios kayu + `lightBeat` sweep hangat pada f=140 saat tirai sudut disibak menampilkan 3 kemeja putih; ambient: awan melintas pelan, daun pot bergoyang, tirai sudut bergerak halus, debu pagi berkilau.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` / `stucco`), `floor` (`stone` + `patches`), `wood` (`woodV` papan & pintu kios), `fabric` (tirai sudut kain), `Foliage` & `GrassTuft`. Tokoh, caption, badge, dan angka `3` tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `pulse-ripple`
- **Shots:**
  1. Buka pada kios modern berkaca terang dan poster gaya rambut di sisi kiri gang (`glide` -> `settle`).
  2. Pan horizontal besar **285 px** (2,67 dtk, f=75–155, ~107 px/dtk, aman di bawah `maxPanSpeed: 120` dan melewati `minBigMovePan: 250`) dari `cx: 380` ke `cx: 665` menuju kios kayu Pak Karno dan tirai yang tersibak menampakkan `3` kemeja putih (`settle` -> `snap` ringan pada gantungan kemeja).
  3. **`pull-back`** (2,0 dtk, f=245–305, jatuh di kata "kiosnya tak dibiarkan tutup") mundur membuka kedua kios dan seluruh lorong gang pagi.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 380, cy: 855, zoom: 1.32, ease: "glide" }, { at: 75, cx: 380, cy: 845, zoom: 1.36, ease: "settle" }, { at: 155, cx: 665, cy: 835, zoom: 1.32, ease: "settle" }, { at: 205, cx: 650, cy: 825, zoom: 1.40, ease: "snap" }, { at: 245, cx: 630, cy: 835, zoom: 1.36, ease: "glide" }, { at: 305, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 345, cx: 540, cy: 850, zoom: 1.02, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade halus 14 frame menuju interior meja setrika S02 (`reason`: masuk dari luar gang ke rutinitas pagi jam 06.00 di dalam kios kayu).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Rutinitas_SetrikaKursi` (Babak 2 — Setrika Jam 06.00, Meminjamkan Kemeja & Ketimpangan)
- **Frame range:** `345–780` (est. 14,5 dtk; 32 kata)
- **archetypeId:** `split-screen` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:kiosk-ironing-table`, `new:wall-clock-0600`, `new:barber-chair-station`, `new:curtain-three-shirts`, `kit:Figure(pak-karno)`, `kit:Figure(applicant-youth)`, `kit:Figure(bystander-modern)`
- **Cerita terbaca tanpa suara:** Di bawah jam dinding `06.00`, tangan Pak Karno mendorong setrika ber-uap melicinkan tiga kemeja putih; kemudian di kursi pangkas, seorang perantau muda bermap cokelat baru selesai potong rambut lalu Pak Karno menyerahkan satu kemeja putih rapi kepadanya, disusul sore redup saat satu kemeja kembali kusut di bangku sementara warga di luar jendela menggeleng heran.
- **Composition intent:** Memperlihatkan ketekunan sunyi rutinitas Pak Karno dan ketulusan bantuannya tanpa pamrih, kontras dengan anggapan warga bahwa ia hanya merugi.
- **Focal point:** Jam dinding `06.00` dan tangan menyetrika kemeja putih di meja kayu (`x ≈ 510, y ≈ 815`) pada paruh pertama, lalu momen Pak Karno menyerahkan kemeja putih ke perantau muda di kursi pangkas (`x ≈ 560, y ≈ 840`) dan kemeja kusut di bangku pada paruh kedua.
- **Environment and subject arrangement:** Set B (Interior Kios Kayu Pak Karno). Paruh awal (f=0–155): cahaya pagi masuk lewat jendela kayu, jam dinding menunjuk `06.00`, Pak Karno berdiri di meja kayu mendorong setrika dengan uap tipis melicinkan tiga kemeja putih. Paruh kedua (f=155–435): `whip` ke kursi putar di depan meja cermin tempat pemuda perantau memegang map lamaran cokelat; Pak Karno memotong rambut singkat lalu menyodorkan satu kemeja putih rapi dari balik tirai (`"Pakai saja, Nak."`); di bagian akhir cahaya meredup sore (`cold`), satu kemeja kusut tergeletak di bangku tunggu sementara gantungan berkurang dan warga di luar jendela menggeleng heran.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit pagi cerah beranjak sore agak mendung terlihat lewat bukaan jendela kios.
  2. `outside-alley` (`k: 3.5`): dinding rumah seberang gang dan warga melintas di luar jendela kaca kios.
  3. `kiosk-back-wall` (`k: 1.25`): dinding dalam kios (`room-module-basic`, `plaster` + papan `woodV`), jam dinding `06.00`, cermin pangkas, rak gunting/sisir, dan tirai sudut (`fabric`) dengan gantungan kemeja.
  4. `actors-station` (`k: 1.0`): meja setrika kayu (`wood`) + alas kain (`fabric`) dengan Pak Karno menyetrika (paruh 1), lalu kursi putar pangkas dengan perantau muda bermap cokelat menerima kemeja putih rapi dan kemeja kusut di bangku (paruh 2).
  5. `foreground` (`k: 0.62`): lantai semen bermotif `patches`, sudut bangku tunggu kayu, dan tepi keranjang kain mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `day` -> `aha` (saat menyerahkan kemeja) -> `cold` (saat kemeja kusut & warga menggeleng); motivated light: berkas sinar pagi dari jendela kios + lampu meja cermin kuning hangat + `lightBeat` pulse hangat pada f=250 tepat saat `"Pakai saja, Nak."`; ambient: kepulan uap tipis dari setrika, jarum jam berdetak, debu cahaya di meja cermin, tirai bergerak pelan.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` meja setrika & `woodV` papan dinding), `fabric` (tirai sudut, alas meja setrika & kain penutup pangkas). Tokoh, caption, badge, dan angka jam `06.00` tanpa tekstur.
- **cameraPreset:** `slow-push-in`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `staggered-cascade`
- **Shots:**
  1. Dorong halus ke jam dinding `06.00` dan tangan Pak Karno menyetrika kemeja putih ber-uap (`settle`).
  2. Pindah cepat (`whip`, f=155) ke kursi pangkas dan pemuda perantau bermap cokelat.
  3. **`truck`** menyamping (2,3 dtk, f=210–279, pan **260 px** dari `cx: 410` ke `cx: 670`, ~113 px/dtk, jatuh di momen menyerahkan kemeja `"Pakai saja, Nak."`) mengikuti kemeja putih dari balik tirai ke tangan perantau, lalu melebar sedikit ke bangku kemeja kusut dan warga di luar jendela (`settle`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 520, cy: 830, zoom: 1.18, ease: "glide" }, { at: 100, cx: 500, cy: 805, zoom: 1.38, ease: "settle" }, { at: 155, cx: 410, cy: 825, zoom: 1.28, ease: "whip" }, { at: 210, cx: 410, cy: 835, zoom: 1.24, ease: "glide" }, { at: 279, cx: 670, cy: 835, zoom: 1.26, ease: "settle" }, { at: 365, cx: 600, cy: 850, zoom: 1.12, ease: "glide" }, { at: 435, cx: 560, cy: 855, zoom: 1.08, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade lambat 18 frame menuju kios malam sunyi S03 (`reason`: perubahan waktu sore menjadi malam sepi saat semua gantungan kosong).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Keraguan_GantunganKosong` (Babak 3 — Keraguan Sunyi di Depan Tiga Gantungan Kosong)
- **Frame range:** `780–1005` (est. 7,5 dtk; 16 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:empty-hangers-3`, `new:cold-iron-table`, `kit:Figure(pak-karno)`
- **Cerita terbaca tanpa suara:** Di dalam kios malam yang redup, tirai sudut terbuka memperlihatkan `3` gantungan kayu kosong bergoyang pelan; Pak Karno duduk sendirian di depan meja menatap setrika dingin tanpa uap dan menunduk ragu.
- **Composition intent:** Titik paling sunyi dan rapuh dalam cerita: kamera menahan fokus pada Pak Karno dan setrika dingin sambil membesarkan bayangan jendela gang malam lewat `dolly-zoom`.
- **Focal point:** Tiga gantungan kayu kosong di balik tirai (`x ≈ 540, y ≈ 740`) lalu turun halus ke Pak Karno yang menatap setrika dingin di atas meja kayu (`x ≈ 540, y ≈ 850`).
- **Environment and subject arrangement:** Set B (Interior Kios Kayu Pak Karno) pada malam hari (`night` -> `tension`). Tirai sudut biru-hijau terbuka setengah memperlihatkan `3` gantungan kayu kosong tanpa satu pun kemeja. Di depan meja kayu, setrika tergeletak dingin tanpa uap; Pak Karno duduk sendiri dengan bahu merosot memandangi setrika, sementara jendela di belakangnya menampakkan gang malam yang sepi.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit malam biru tua terlihat lewat bukaan jendela kios.
  2. `outside-alley` (`k: 3.5`): siluet dinding gang gelap dan tiang lampu jauh yang membesar perlahan saat `dolly-zoom`.
  3. `kiosk-back-wall` (`k: 1.25`): dinding kios gelap (`plaster` + `woodV`), jendela kayu terbuka, tirai kain (`fabric`), dan `3` gantungan kayu kosong berayun pelan.
  4. `actors-station` (`k: 1.0`): Pak Karno duduk menunduk di meja kayu (`wood`) di depan setrika dingin tak menyala dan kabel tergulung.
  5. `foreground` (`k: 0.62`): tepi bangku tunggu kayu, lantai semen bermotif `patches`, dan sudut keranjang kain kosong mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `night` -> `tension`; motivated light: lampu meja cermin yang redup kuning pucat + cahaya biru dingin malam dari jendela gang + `lightBeat` pulse redup-dingin pada f=130 saat kamera menahan wajah tunduk dan setrika dingin; ambient: ayunan pelan 3 gantungan kosong, debu melayang sangat lambat di kerucut lampu, kedip halus lampu jauh di luar jendela, serta `drift: 5` genggam tipis untuk rasa rapuh.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` meja & `woodV` dinding), `fabric` (tirai sudut & alas setrika). Tokoh, caption, badge, dan angka `3` tanpa tekstur.
- **cameraPreset:** `focus-dive`
- **objectMotionPresets:** `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Buka memperlihatkan `3` gantungan kosong di balik tirai lalu merapat ke Pak Karno dan setrika dingin (`settle`, `roll: -2°`).
  2. **`dolly-zoom`** (2,1 dtk, f=95–158, `zoom` tetap `1.34` sementara `lens` naik `1.0 -> 1.44`, jatuh di kata "memandangi setrika dingin dan ragu apakah kebaikannya pernah diingat") — Pak Karno dan setrika tetap seukuran sementara jendela gang malam di belakangnya terasa menekan mendekat (`roll: -3°`).
  3. Tahan tenang pada setrika dingin sebelum iris menutup (`glide`, `roll: 0°`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 785, zoom: 1.12, lens: 1.0, roll: 0, ease: "glide" }, { at: 75, cx: 540, cy: 840, zoom: 1.34, lens: 1.0, roll: -2, ease: "settle" }, { at: 95, cx: 540, cy: 840, zoom: 1.34, lens: 1.0, roll: -2, ease: "glide" }, { at: 158, cx: 540, cy: 848, zoom: 1.34, lens: 1.44, roll: -3, ease: "settle" }, { at: 225, cx: 540, cy: 850, zoom: 1.38, lens: 1.30, roll: 0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.54]`, 18 frame) — lingkaran menutup dan membuka tepat dari setrika dingin di atas meja kayu menuju kartu lompatan waktu `10 TAHUN` di S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Lompatan_SewaKardus` (Babak 4 — Lompatan Waktu 10 Tahun, Sewa 2x & Mengemasi Gunting)
- **Frame range:** `1005–1245` (est. 8,0 dtk; 17 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:time-leap-card-10y`, `new:rent-notice-2x-box`, `kit:Figure(pak-karno-old)`
- **Cerita terbaca tanpa suara:** Kartu waktu besar `10 TAHUN` tampil dengan jam dan matahari-bulan berputar cepat; kamera turun ke irisan dalam kios tempat Pak Karno yang kini berambut putih menatap kertas kenaikan sewa bertanda `2x`, lalu pelan memasukkan gunting dan sisirnya ke dalam kardus cokelat.
- **Composition intent:** Menampilkan lompatan waktu 10 tahun khas `kisah-hidup` lalu langsung membangun titik krisis yang paling dekat dengan akhir usaha Pak Karno tanpa drama berlebih.
- **Focal point:** Kartu waktu besar `10 TAHUN` di bagian atas (`y ≈ 560`) selama 2,1 detik awal, lalu kertas tagihan sewa `2x` dan tangan Pak Karno tua yang memasukkan gunting ke kardus cokelat di meja cermin (`x ≈ 540, y ≈ 890`).
- **Environment and subject arrangement:** Set B (Irisan Kios Kayu Pak Karno) pada malam dingin (`cold` -> `night`). Di awal adegan, kartu lompatan waktu besar `10 TAHUN` berputar cepat dengan ikon jam serta matahari berganti bulan di atas atap kios. Kamera melakukan `crane` turun melewati atap dan dinding irisan menuju meja cermin tempat kertas tagihan kenaikan sewa bertanda merah `2x` tergeletak; Pak Karno yang kini berambut putih dan tanpa celemek memasukkan gunting pangkas dan sisirnya pelan-pelan ke dalam kardus cokelat terbuka.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit malam biru dingin terlihat melalui jendela dan celah atap irisan.
  2. `outside-alley` (`k: 3.5`): siluet atap rumah tetangga gang di balik jendela malam.
  3. `kiosk-cutaway-wall` (`k: 1.25`): irisan dinding papan kayu kios (`woodV`), plester dinding (`plaster`), jendela bertirai (`fabric`), bingkai cermin dan rak yang mulai kosong.
  4. `actors-packing` (`k: 1.0`): Pak Karno tua berambut putih membungkuk di depan meja cermin kayu (`wood`), kertas tagihan sewa bertanda stempel `2x`, kardus cokelat terbuka, gunting dan sisir yang dimasukkan ke kardus.
  5. `foreground` (`k: 0.62`): lantai semen tambalan (`patches`), tepi bangku kayu dekat, dan sudut kain celemek terlipat (`fabric`) mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `cold` -> `night`; motivated light: lampu meja cermin dingin redup + cahaya biru malam dari jendela + `lightBeat` flash dingin halus pada f=145 saat kertas sewa `2x` disorot dan gunting masuk ke kardus; ambient: tirai jendela bergerak pelan oleh angin malam, debu tipis di bawah lampu redup, kilau lembut pada bilah gunting saat diletakkan.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `sand`), `wood` (`woodV` papan kios & `wood` meja cermin), `fabric` (tirai jendela & celemek terlipat). Kartu `10 TAHUN`, stempel `2x`, tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `pulse-ripple`, `puppet-sway`
- **Shots:**
  1. Buka pada kartu lompatan waktu `10 TAHUN` berputar cepat (`snap` -> `settle`) di bagian atas irisan kios.
  2. **`crane`** turun vertikal (2,1 dtk, f=75–138, dari `cy: 680` turun ke `cy: 890`, ~100 px/dtk, jatuh di kata "Sewa kios naik dua kali lipat, dan Pak Karno mulai mengemasi guntingnya ke kardus") turun dari atap kios ke kertas `2x` dan kardus cokelat.
  3. Dorong ringan ke tangan yang menutup setengah kardus sebelum cahaya pagi menyapu masuk (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 680, zoom: 1.18, ease: "snap" }, { at: 55, cx: 540, cy: 680, zoom: 1.22, ease: "settle" }, { at: 75, cx: 540, cy: 690, zoom: 1.22, ease: "glide" }, { at: 138, cx: 540, cy: 890, zoom: 1.28, ease: "settle" }, { at: 205, cx: 540, cy: 900, zoom: 1.34, ease: "glide" }, { at: 240, cx: 540, cy: 890, zoom: 1.30, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (overlay sapuan cahaya pagi keemasan 36 frame, tidak memendekkan timeline) membawa penonton dari malam pengemasan ke pagi pintu kios terbuka di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Payoff_PintuKemeja` (Babak 5 — Pintu Terbuka, Amplop Sewa & Tiga Kemeja Putih Baru)
- **Frame range:** `1245–1635` (est. 13,0 dtk termasuk `[Pause]` 0,4 dtk & buffer penutup 24 frame; 28 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:kiosk-door-morning-crowd`, `new:rent-envelope-counter`, `new:curtain-three-shirts`, `kit:Figure(pak-karno-old)`, `kit:Figure(alumni-worker)`
- **Cerita terbaca tanpa suara:** Pintu kayu kios didorong terbuka ke cahaya pagi yang hangat; barisan bekas pelanggan yang kini mengenakan kemeja kerja rapi berdiri di ambang pintu sambil meletakkan amplop pelunasan sewa di meja cermin, lalu kamera mundur mendarat memperlihatkan tirai sudut terbuka dengan `3` kemeja putih baru tergantung rapi dan kios kayu yang kembali hidup.
- **Composition intent:** Membayar tuntas seluruh janji visual hook secara hangat tanpa satu kata nasihat pun; ditutup dengan `land` bloom keemasan dan tahan frame payoff ~24 frame tanpa outro.
- **Focal point:** Pintu kayu yang didorong terbuka bermandikan berkas sinar pagi dan barisan tamu berkemeja rapi menyerahkan amplop sewa (paruh awal), lalu keseluruhan kios terang keemasan dengan `3` kemeja putih baru di balik tirai (paruh akhir).
- **Environment and subject arrangement:** Set B menyatu dengan bukaan Set A (Interior Kios Kayu Menghadap Gang Pagi) dalam suasana `day` -> `gold`. Paruh awal (f=0–210): pintu kayu kios didorong terbuka ke berkas cahaya matahari pagi; belasan bekas pelanggan dewasa berkemeja kerja rapi (putih, biru muda, krem) terlihat berbaris dari pintu hingga lorong gang di luar, sementara wakil terdepan menyerahkan amplop krem pelunasan sewa di atas meja cermin di samping kardus yang kini tak jadi ditutup. Paruh akhir (f=210–390): kamera menarik mundur lebar dan mendarat (`land`) membuka seluruh kios kayu yang kembali hangat: di sisi kanan tirai biru-hijau tersibak menampilkan `3` kemeja putih baru tergantung rapi dan bercahaya keemasan, sementara Pak Karno tua berdiri tegap di depan cermin bersama bekas pelanggannya; tahan gambar payoff selama 24+ frame.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit pagi cerah keemasan dengan matahari rendah terlihat lewat pintu dan jendela terbuka.
  2. `far-city-roofs` (`k: 5.5`): barisan atap rumah gang (`building-shell-basic`) di kejauhan luar pintu.
  3. `outside-alley-crowd` (`k: 2.2`): dinding plester gang (`stucco`), pot tanaman (`Foliage`), dan barisan lanjutan bekas pelanggan berkemeja rapi di luar pintu kios.
  4. `kiosk-back-wall` (`k: 1.25`): dinding papan kayu kios (`woodV`), kusen pintu terbuka lebar (`wood`), cermin bersih, tirai kain biru-hijau tersibak (`fabric`) dengan `3` kemeja putih baru tergantung rapi dan penanda `3`.
  5. `actors-envelope` (`k: 1.0`): Pak Karno tua berambut putih berdiri hangat di depan meja cermin, tiga bekas pelanggan terdepan berkemeja kerja rapi menyerahkan amplop pelunasan sewa di atas meja di samping kardus cokelat.
  6. `foreground` (`k: 0.62`): lantai semen bermotif `patches`, tepi bangku kayu tunggu, keset pintu kain (`fabric`), dan pantulan cahaya pagi keemasan mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `day` -> `gold`; motivated light: sinar matahari pagi menerobos ambang pintu kayu + pendar lampu cermin hangat + `lightBeat` sweep keemasan pada f=60 saat pintu didorong terbuka dan bloom keemasan (`land`) pada f=300 saat tiga kemeja putih baru tersorot di balik tirai; ambient: debu cahaya pagi berkilau menembus pintu, tirai sudut berayun lembut, bayangan daun bergerak di luar pintu, burung pagi melintas jauh.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` / `stucco`), `floor` (`stone` + `patches`), `wood` (`wood` pintu/meja & `woodV` dinding papan), `fabric` (tirai sudut & keset pintu), `Foliage` & `GrassTuft`. Tokoh, caption, badge, dan angka `3` tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Dorong lembut ke pintu kayu kios saat didorong terbuka dan cahaya pagi menerobos masuk (`settle`).
  2. Geser hangat (`settle`) menyorot barisan tamu berkemeja kerja rapi dan amplop pelunasan sewa yang diletakkan di meja cermin.
  3. **`land`** dengan bloom keemasan (2,3 dtk, f=255–324, jatuh di kata "Tiga kemeja putih baru tergantung lagi di balik tirai, dan kiosnya tak dibiarkan tutup") mundur lebar membuka seluruh kios dengan tiga kemeja putih baru di balik tirai, lalu tahan tenang 24+ frame di payoff (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 470, cy: 840, zoom: 1.32, ease: "glide" }, { at: 60, cx: 510, cy: 825, zoom: 1.40, ease: "settle" }, { at: 145, cx: 610, cy: 830, zoom: 1.26, ease: "settle" }, { at: 225, cx: 560, cy: 840, zoom: 1.22, ease: "glide" }, { at: 255, cx: 550, cy: 845, zoom: 1.20, ease: "glide" }, { at: 324, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 390, cx: 540, cy: 855, zoom: 1.0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Tidak ada (adegan terakhir; berhenti tenang pada gambar payoff selama 24+ frame tanpa outro atau ajakan follow).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit
1. **S01 -> S02:** Skala berubah dari *comparison* luar dua kios di gang pagi (pan horizontal lebar 285 px + `pull-back`) ke *split-screen* ruang dalam kios meja setrika jam `06.00` dan kursi pangkas (`slow-push-in` + `whip` + `truck`); cahaya bergeser dari pagi cerah (`day`) ke pendar hangat penyerahan kemeja (`aha`) lalu sore redup (`cold`).
2. **S02 -> S03:** Skala menyempit dari interaksi dua tokoh di kursi pangkas ke *close-up* sunyi satu tokoh di depan 3 gantungan kosong dan setrika dingin (`close-up-detail`, `focus-dive` + `dolly-zoom` dengan `roll` dan `drift`); suasana jatuh ke biru malam temaram (`night`/`tension`).
3. **S03 -> S04:** Berpindah dari ruang sempit malam lewat `iris` ke kartu waktu besar `10 TAHUN` dan irisan vertikal kios (`cutaway`, gerak `crane` turun vertikal dari atap ke kertas sewa `2x` dan kardus); tokoh menua berambut putih di malam dingin (`cold`/`night`).
4. **S04 -> S05:** Berpindah lewat `light-leak` pagi dari malam pengemasan ke pintu kayu yang didorong terbuka dan bentangan luas interior kios menghadap gang (`establishing-shot`, `land` mundur lebar); cahaya melonjak dari malam dingin (`night`) ke pagi keemasan (`day` -> `gold`).

---

## Audio Plan (`channel-defaults.json` · Negeri Dongeng)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik dan payoff. SFX di tiap aksi fisik (`secondsPerCue <= 2` -> 30 cue terencana untuk ~54,5 detik, rata-rata ~1,82 dtk/cue). Loudness akhir ditargetkan `-14 LUFS` (`±1 LU`, true peak `<= -1 dB`).
- **Voiceover:** Edge-TTS `id-ID-ArdiNeural` dari teks bersih `.motion/script.md` bagian 3 (119 kata, ~54,5 detik total termasuk jeda penutup).
- **Music & ambient loops (volume `0.03–0.11`):**
  - `music-bed`: musik bed lembut reflektif sepanjang video (`0.18` di S01–S02, turun lembut `0.14` di S03 keraguan, naik hangat `0.22` di S05 payoff).
  - `loop-alley-morning` (S01, `0.05`): suasana gang pagi lembut (kicau burung jauh, langkah pelan).
  - `loop-kiosk-warm` (S02, `0.04`): ruang dalam kios kayu yang tenang.
  - `loop-night-quiet` (S03 & S04, `0.04`): jangkrik malam lembut dan dengung lampu redup.
  - `loop-morning-glow` (S05, `0.05`): pagi cerah penuh hangat di gang kota.
- **Planned SFX cues (30 cue, rata-rata ~1,82 dtk/cue):**
  - **S01 (6 cue):** `loop-alley-morning` (f=8, loop `0.05`), `shop-door-chime` (f=32, accent `0.26`), `pan-whoosh-soft` (f=85, movement `0.15`), `curtain-slide` (f=138, movement `0.17`), `hanger-clink-3` (f=185, accent `0.28`), `pullback-whoosh` (f=255, movement `0.15`).
  - **S02 (8 cue):** `transition-whoosh` (f=348, movement `0.15`), `loop-kiosk-warm` (f=352, loop `0.04`), `clock-tick-0600` (f=378, accent `0.26`), `iron-steam-hiss` (f=428, movement `0.16`), `whip-whoosh` (f=500, movement `0.17`), `scissors-snip` (f=535, accent `0.27`), `shirt-handover-rustle` (f=595, movement `0.16`), `hanger-bump-dull` (f=695, accent `0.25`).
  - **S03 (4 cue):** `loop-night-quiet` (f=785, loop `0.04`), `empty-hanger-sway` (f=820, accent `0.25`), `iron-clunk-cold` (f=885, accent `0.28`), `lamp-hum-dim` (f=945, loop `0.05`).
  - **S04 (6 cue):** `iris-whoosh` (f=1002, movement `0.16`), `clock-spin-fast` (f=1018, movement `0.18`), `time-card-ding` (f=1052, accent `0.31`), `paper-rustle-rent` (f=1112, accent `0.27`), `scissors-into-box` (f=1168, accent `0.29`), `cardboard-fold` (f=1210, movement `0.16`).
  - **S05 (6 cue):** `light-leak-shimmer` (f=1245, movement `0.16`), `door-push-open` (f=1295, movement `0.17`), `footsteps-crowd-warm` (f=1345, movement `0.15`), `envelope-place-wood` (f=1415, accent `0.30`), `curtain-reveal-hanger` (f=1505, accent `0.29`), `payoff-sparkle-warm` (f=1565, accent `0.26`).

---

## Motion & Timing
- **Frame rate:** `30` FPS
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.enter`, `motion.easing.steady`, `motion.easing.exit`, `motion.duration.*`) serta kurva `Cinema.tsx` (`glide`, `snap`, `whip`, `settle`).
- **Safe zones:** `1080x1920` (9:16), top `>= 220px`, bottom `>= 320px`, side `>= 40px`, caption `y ≈ 1344`.

## Sign-Off
- **Status:** APPROVED (Gate 4 — persetujuan pemilik)
- **Date:** 2026-12-29
