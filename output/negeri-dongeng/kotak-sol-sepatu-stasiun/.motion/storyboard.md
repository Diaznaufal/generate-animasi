# Storyboard: Kotak Sol Sepatu Stasiun — Kotak Kaleng Kecil di Lapak Pak Maman

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `stage-2d` (`motion-kit/cinema/Cinema.tsx`, `DepthStage.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) `DepthStage` 5–6 bidang berjarak `k` (0,60–40) dengan trotoar gerbang stasiun terbuka, kolong terpal biru yang memperlihatkan jalan dan jam stasiun, serta fasad kios sol kecil beratap permanen di samping pintu keluar stasiun, (2) tekstur halaman buku cerita aktif (`storybook-paper`, `paper: 0.4`, `line: 0.32`) pada dinding stasiun, trotoar, kayu kotak perkakas, terpal biru, tirai kios, dan pepohonan tepi jalan, (3) jangkar properti kotak perkakas kayu, `1` kaleng cadangan, jarum sol patah, dan kunci kios baru yang berevolusi lintas lima babak, (4) busur cahaya pagi stasiun yang hangat -> sore hujan dingin di bawah terpal bocor -> pagi gerimis hingga berkas sinar keemasan di depan kios baru.
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `NEGERI DONGENG` & judul cover), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga pada `y 250–1220` agar bebas dari caption dan badge atas.
- **Stand-in, label dunia, dan kostum:**
  - **Pak Maman (tukang sol sepatu depan stasiun, Indonesia, masa kini):** rig `Figure` mengenakan kemeja kerja biru pudar (`color.prop.mamanShirt`), celemek kain sederhana (`color.prop.mamanApron`), dan celana gelap (`color.prop.darkTrousers`) pada S01–S03; pada S04–S05 (10 tahun kemudian) rambut memutih (`color.prop.mamanHairGray`) mengenakan kemeja harian cokelat hangat (`color.prop.mamanOldShirt`) sambil membawa kotak perkakas kayu tuanya (disetujui pada Gate 3).
  - **Tukang sol lapak pertama & pelanggannya (Indonesia, masa kini, S01):** rig `Figure` berkemeja abu-biru sederhana (`color.prop.cobblerOther`) dan pelanggan berpakaian teredam (`color.prop.customerMuted`), bekerja normal memasang papan tarif tanpa mengejek.
  - **Pelamar kerja muda (Indonesia, masa kini, S02 & kilas S05):** rig `Figure` berkemeja putih rapi (`color.prop.applicantShirt`), celana gelap (`color.prop.darkTrousers`), membawa map cokelat lamaran (`color.prop.brownFolder`), dan memakai sepatu pantofel yang solnya terlepas (`color.prop.leatherShoe`).
  - **Pria berkemeja rapi & pelanggan lama (Indonesia, masa kini, S05):** rig `Figure` berkemeja kerja biru muda rapi (`color.prop.youngManShirt`) membawa payung (`color.prop.umbrellaCloth`) bersama beberapa pelanggan lama dalam palet hangat (`color.prop.customerWarm`, `color.prop.customerMuted`), dulu pelamar kerja yang sepatunya dijahit lima menit sebelum wawancara.
  - Label dunia di koordinat set: papan `TARIF` di lapak pertama pada S01, jam dinding stasiun `06.00` di latar S02, kartu lompatan waktu besar `10 TAHUN` di S04, jam tangan `5 MNT` pada kilas S05, dan papan kecil `KIOS SOL` di kios baru S05. Tidak ada tokoh sejarah nyata; seluruh tokoh adalah karakter komposit `kisah-hidup`.

---

## Ringkasan 5 Adegan (Estimasi 54,4 dtk / 1.632 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5.

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Kamera | Named Move | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_DuaLapak` | 1 | 0,0–12,5 | 0–375 | `comparison` | `parallax-2-5d` | `pull-back` | `day` -> `warm` (`warm`) |
| `S02_Rutinitas_JamEnam` | 2a–2b | 12,5–27,0 | 375–810 | `split-screen` | `slow-push-in` | `truck` | `warm` -> `aha` -> `cold` (`warm`) |
| `S03_Keraguan_TerpalBocor` | 3 | 27,0–34,5 | 810–1035 | `close-up-detail` | `focus-dive` | `dolly-zoom` | `night` -> `tension` (`night`) |
| `S04_Lompatan_KemasKotak` | 4 | 34,5–41,2 | 1035–1236 | `cutaway` | `parallax-2-5d` | `crane` | `cold` -> `day` (`night`) |
| `S05_Payoff_KunciKios` | 5a–5b | 41,2–54,4 | 1236–1632 | `establishing-shot` | `parallax-2-5d` | `land` | `day` -> `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_DuaLapak` (Babak 1 — Kontras Papan Tarif vs Satu Kaleng Cadangan & Kunci Kios Baru)
- **Frame range:** `0–375` (est. 12,5 dtk; 28 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:station-stall-priceboard`, `new:maman-tarp-stall-tin-can`, `kit:Figure(pak-maman)`, `kit:Figure(cobbler-one)`
- **Cerita terbaca tanpa suara:** Di trotoar depan stasiun kereta pada pagi hari, sisi kiri menampilkan lapak sol pertama berpapan `TARIF` yang melayani pelanggan seperti biasa; kamera bergeser lebar ke kanan menuju lapak Pak Maman di bawah terpal biru dengan kotak perkakas kayu dan `1` kaleng kecil berisi lem serta tali cadangan, lalu mundur membuka seluruh trotoar stasiun pagi sambil menampakkan kilas hangat kunci kios baru berpindah tangan.
- **Composition intent:** Menciptakan kontras visual langsung dalam 3 detik pertama antara lapak sol berpapan tarif dan lapak Pak Maman dengan satu kaleng cadangan gratis untuk sepatu sobek. `CoverBadge` `NEGERI DONGENG` dan judul cover tampil sejak frame 0 di zona atas aman.
- **Focal point:** Lapak pertama dengan papan `TARIF` (`x ≈ 385, y ≈ 845`), lalu bergeser lebar ke lapak Pak Maman di bawah terpal biru dengan kotak kayu sol dan `1` kaleng cadangan (`x ≈ 675, y ≈ 830`).
- **Environment and subject arrangement:** Set A (Trotoar Depan Stasiun Pagi Hari & Dua Lapak Berdampingan). Kamera dibuka pada lapak pertama di kiri yang menempelkan papan `TARIF` dan melayani pelanggan normal, lalu pan horizontal lebar ke kanan ke lapak Pak Maman di bawah terpal biru dengan kotak perkakas kayu terbuka dan `1` kaleng kecil cadangan lem serta tali sepatu; di akhir adegan `pull-back` mundur membuka gerbang stasiun dan seluruh trotoar pagi.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-morning-sky` (`k: 40`): langit pagi sejuk dengan awan tipis bergerak pelan dan cahaya matahari rendah.
  2. `station-gate-far` (`k: 5.0`): atap kanopi gerbang stasiun (`building-shell-basic`), siluet kereta komuter di kejauhan, jam besar stasiun, dan pepohonan tepi jalan (`Foliage`).
  3. `station-wall-pillars` (`k: 2.0`): dinding pagar dan tiang beton stasiun berplester (`plaster` / `stucco`) serta tiang lampu trotoar.
  4. `two-stalls-mid` (`k: 1.25`): lapak pertama di kiri dengan papan `TARIF` (`wood`); lapak Pak Maman di kanan di bawah bentangan terpal biru (`fabric`) dengan kotak perkakas kayu (`wood`) dan `1` kaleng cadangan.
  5. `actors-sidewalk` (`k: 1.0`): tukang sol pertama melayani pelanggan di kiri; Pak Maman di kanan menata kotak kayu dan kaleng cadangan.
  6. `foreground` (`k: 0.62`): pita ubin trotoar dan tepi beton bertekstur `stone` + `patches`, rumpun rumput tepi pot (`GrassTuft`), dan ujung bangku kayu rendah mengisi sepertiga bawah 9:16 di luar pita caption (`y ≈ 1344`).
- **Lighting & ambient:** Mood `day` -> `warm`; motivated light: sinar matahari pagi miring dari gerbang stasiun + pendar hangat pada lapak Pak Maman dan kaleng cadangannya + `lightBeat` sweep hangat pada f=160 saat kotak kayu dan kaleng cadangan tersingkap penuh; ambient: daun pohon tepi stasiun bergoyang pelan, siluet kereta melintas halus di kejauhan, dan debu pagi melayang lembut.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` / `stucco` dinding & pagar stasiun), `floor` (`patches` + `stone` ubin trotoar), `wood` (`wood` & `woodV` kotak kayu sol, bangku & papan tarif), `fabric` (terpal biru & alas kain lapak), `Foliage`, `GrassTuft`. Tokoh, tulisan `TARIF`, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `pulse-ripple`
- **Shots:**
  1. Buka pada lapak pertama dengan papan `TARIF` dan pelanggan yang dilayani normal (`glide` -> `settle`).
  2. Pan horizontal besar **290 px** (2,67 dtk, f=80–160, ~109 px/dtk, aman di bawah `maxPanSpeed: 120` dan melewati `minBigMovePan: 250`) dari `cx: 385` ke `cx: 675` menuju lapak Pak Maman di bawah terpal biru dengan `1` kaleng cadangan (`settle` -> `snap` ringan pada kaleng cadangan).
  3. **`pull-back`** (2,1 dtk, f=270–333, jatuh di kata "kunci kios baru berpindah ke tangannya") mundur membuka seluruh trotoar depan stasiun pagi.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 385, cy: 845, zoom: 1.32, ease: "glide" }, { at: 80, cx: 385, cy: 840, zoom: 1.36, ease: "settle" }, { at: 160, cx: 675, cy: 830, zoom: 1.32, ease: "settle" }, { at: 218, cx: 660, cy: 822, zoom: 1.40, ease: "snap" }, { at: 270, cx: 630, cy: 834, zoom: 1.36, ease: "glide" }, { at: 333, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 375, cx: 540, cy: 852, zoom: 1.02, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade halus 14 frame masuk ke kolong terpal biru jam `06.00` di S02 (`reason`: masuk dari trotoar luas ke rutinitas pagi Pak Maman membuka kotak kayu dan melayani pelamar kerja).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Rutinitas_JamEnam` (Babak 2 — Jam `06.00` Buka Kotak Kayu, Menjahit Cepat Sepatu Pelamar Kerja & Kotak Receh Tipis)
- **Frame range:** `375–810` (est. 14,5 dtk; 32 kata)
- **archetypeId:** `split-screen` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:station-clock-0600`, `new:cobbler-box-stitching-shoe`, `new:bandaged-fingers-thin-coinbox`, `kit:Figure(pak-maman)`, `kit:Figure(job-applicant)`
- **Cerita terbaca tanpa suara:** Jam dinding gerbang stasiun menunjuk `06.00` saat Pak Maman membuka kotak perkakas kayunya di bawah terpal biru dan mempersilakan pelamar kerja muda berkemeja putih bermap cokelat duduk di bangku rendah (`"Duduk dulu, Nak."`); kamera berpindah mendekat saat Pak Maman menjahit cepat sol pantofel sobek lalu menolak halus lembaran uang ongkos yang disodorkan, kemudian menyamping menampakkan jari Pak Maman yang berplester bersih di samping kotak receh kayu yang tipis.
- **Composition intent:** Menampilkan ketelatenan Pak Maman menolong pelamar kerja pagi hari sekaligus pengorbanan fisik dan penghasilan tipisnya.
- **Focal point:** Jam stasiun `06.00` dan Pak Maman membuka kotak kayu menyambut pelamar kerja (`x ≈ 495, y ≈ 812`) pada paruh pertama; lalu tangan Pak Maman menjahit cepat sol sepatu dan menolak uang ongkos (`x ≈ 415, y ≈ 838`) menyamping ke jari berplester dan kotak receh tipis (`x ≈ 675, y ≈ 838`).
- **Environment and subject arrangement:** Paruh 1 (f=0–186, Set B Kolong Terpal Pukul `06.00`): jam stasiun di latar menunjuk `06.00`, cahaya pagi hangat masuk dari samping terpal biru saat Pak Maman membuka kotak perkakas kayu dan melambaikan tangan ke bangku rendah bagi pelamar kerja muda yang datang membawa map cokelat dengan sol pantofel menganga. Paruh 2 (f=186–435, Set B Meja Kerja Sol): `whip` ke aksi Pak Maman menjahit cepat sol sepatu dengan jarum bengkok dan benang nilon lalu mengangkat tangan menolak halus uang ongkos; lalu kamera `truck` menyamping ke jari Pak Maman yang berplester bersih (`color.prop.bandage`) dan kotak receh kayu tipis di bawah naungan dingin terpal (`cold`).
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-station-street` (`k: 40`): langit pagi cerah di atas gerbang stasiun yang terlihat nyata di balik tepi terpal terbuka.
  2. `station-clock-trees` (`k: 4.5`): bangunan gerbang stasiun dengan jam dinding menunjuk `06.00` dan pepohonan tepi jalan (`Foliage`).
  3. `tarp-canopy-frame` (`k: 1.3`): rangka kayu penyangga (`wood`/`woodV`), dinding pagar beton belakang (`room-module-basic`, `plaster`), dan bentangan terpal biru (`fabric`).
  4. `actors-workbench` (`k: 1.0`): Pak Maman membuka kotak kayu dan mempersilakan pelamar kerja duduk (paruh 1); Pak Maman menjahit cepat sol pantofel, menolak halus uang ongkos, lalu terlihat jari berplester dan kotak receh tipis (paruh 2).
  5. `foreground` (`k: 0.60`): pita ubin trotoar dan alas kain lapak (`patches` + `stone` + `fabric`), gulungan benang nilon, dan tepi bangku dekat kamera mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `warm` -> `aha` (saat `"Duduk dulu, Nak."` dan jahitan cepat menyelamatkan sepatu pelamar kerja) -> `cold` (saat kamera menyamping ke jari berplester dan kotak receh tipis); motivated light: sinar matahari pagi miring dari luar terpal + pendar lembut bohlam lapak + `lightBeat` pulse hangat pada f=138 saat Pak Maman menyambut pelamar kerja; ambient: jarum jam `06.00` berdetak, tepi terpal berayun tipis tertiup angin pagi, dan siluet pejalan kaki melintas jauh di luar.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` pagar stasiun), `floor` (`patches` + `stone` ubin trotoar), `wood` (`wood` & `woodV` kotak kayu sol, bangku & tiang terpal), `fabric` (terpal biru & alas lapak), `Foliage`. Tokoh, caption, badge, dan angka `06.00` tanpa tekstur.
- **cameraPreset:** `slow-push-in`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `staggered-cascade`
- **Shots:**
  1. Dorong halus ke jam `06.00`, kotak kayu terbuka, dan Pak Maman menyambut pelamar kerja muda (`settle`).
  2. Pindah cepat (`whip`, f=186) ke tangan Pak Maman menjahit cepat sepatu pantofel sobek dan menolak halus lembaran uang ongkos.
  3. **`truck`** menyamping (2,33 dtk, f=258–328, pan **260 px** dari `cx: 415` ke `cx: 675`, ~111 px/dtk, jatuh di kata "Jarinya berplester, dan kotak recehnya selalu tipis") menuju jari berplester dan kotak receh tipis (`settle`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 515, cy: 830, zoom: 1.18, ease: "glide" }, { at: 110, cx: 495, cy: 812, zoom: 1.38, ease: "settle" }, { at: 186, cx: 415, cy: 836, zoom: 1.28, ease: "whip" }, { at: 258, cx: 415, cy: 838, zoom: 1.24, ease: "glide" }, { at: 328, cx: 675, cy: 838, zoom: 1.26, ease: "settle" }, { at: 386, cx: 600, cy: 850, zoom: 1.12, ease: "glide" }, { at: 435, cx: 560, cy: 854, zoom: 1.08, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade lambat 18 frame menuju sore hujan di kolong terpal bocor pada S03 (`reason`: peralihan dari kesibukan pagi hari ke sore hujan sepi saat Pak Maman kelelahan).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Keraguan_TerpalBocor` (Babak 3 — Sore Hujan, Terpal Bocor, Satu Jarum Patah & Mengurut Jari Kaku)
- **Frame range:** `810–1035` (est. 7,5 dtk; 16 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:leaking-tarp-broken-needle`, `new:rainy-sidewalk-single-bulb`, `kit:Figure(pak-maman)`
- **Cerita terbaca tanpa suara:** Di bawah terpal biru yang bocor saat sore hujan di trotoar stasiun yang lengang, air menetes ke ember plastik dan `1` jarum sol patah tergeletak di atas kotak kayu tua; Pak Maman duduk sendirian di bangku rendah mengurut jarinya yang kaku di bawah satu bohlam kecil redup dengan bahu lunglai.
- **Composition intent:** Titik paling sunyi dan ragu dalam cerita: menahan fokus pada Pak Maman yang mengurut jarinya di samping satu jarum patah sementara tirai hujan dan ruang terpal sempit menekan lewat `dolly-zoom`.
- **Focal point:** Tetesan bocor dari terpal biru dan `1` jarum sol patah di atas kotak kayu (`x ≈ 540, y ≈ 795`), lalu merapat ke Pak Maman duduk sendiri mengurut jari kaku di bawah bohlam redup (`x ≈ 540, y ≈ 848`).
- **Environment and subject arrangement:** Set B (Kolong Terpal Biru Lapak Pak Maman) pada sore hujan (`night` -> `tension`). Di luar tepi terpal tampak jalanan stasiun lengang diguyur hujan sore biru dingin; air menetes dari robekan terpal ke ember plastik di samping bangku, `1` jarum sol patah (`color.prop.needleMetal`) tergeletak di samping kotak receh tipis, dan Pak Maman duduk membungkuk sendirian mengurut jarinya yang kaku di bawah pendar satu bohlam kuning redup.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-station-street` (`k: 40`): langit sore hujan biru-kelabu tanpa hitam pekat di luar terpal.
  2. `station-clock-trees` (`k: 4.5`): gerbang stasiun basah hujan, pepohonan gelap (`Foliage`), dan tiang lampu jalan yang menyala redup, membesar menekan saat `dolly-zoom`.
  3. `tarp-canopy-frame` (`k: 1.3`): rangka kayu basah (`wood`), pagar beton redup (`plaster`), dan terpal biru bocor meneteskan air (`fabric`).
  4. `actors-workbench` (`k: 1.0`): Pak Maman duduk sunyi mengurut jarinya yang kaku di samping kotak kayu tua dan `1` jarum sol patah.
  5. `foreground` (`k: 0.60`): pita trotoar basah (`patches` + `stone`), ember plastik penadah tetesan bocor dengan riak air, dan ujung tikar lapak mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `night` -> `tension`; motivated light: satu bohlam kuning redup menggantung di bawah terpal + pendar biru dingin hujan dari trotoar + `lightBeat` pulse redup-dingin pada f=124 saat Pak Maman mengurut jarinya yang kaku; ambient: garis hujan miring di luar terpal, tetesan air jatuh berkala ke ember dengan riak kecil, kedip tipis bohlam, serta `drift: 5` genggam lembut untuk rasa ragu.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` pagar belakang), `floor` (`patches` + `stone` trotoar basah), `wood` (`wood` & `woodV` kotak perkakas & tiang), `fabric` (terpal biru bocor & alas lapak). Tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `focus-dive`
- **objectMotionPresets:** `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Buka pada terpal biru bocor menetes ke ember dan `1` jarum sol patah di atas kotak kayu (`settle`, `roll: -2°`).
  2. **`dolly-zoom`** (2,0 dtk, f=90–150, `zoom` tetap `1.34` sementara `lens` naik `1.0 -> 1.44`, jatuh di kata "Ia mengurut jarinya yang kaku, ragu meneruskan") — Pak Maman tetap seukuran sementara tirai hujan dan bangunan stasiun di belakang menekan mendekat (`roll: -3°`).
  3. Tahan tenang pada Pak Maman sebelum iris menutup (`glide`, `roll: 0°`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 795, zoom: 1.12, lens: 1.0, roll: 0, ease: "glide" }, { at: 68, cx: 540, cy: 842, zoom: 1.34, lens: 1.0, roll: -2, ease: "settle" }, { at: 90, cx: 540, cy: 842, zoom: 1.34, lens: 1.0, roll: -2, ease: "glide" }, { at: 150, cx: 540, cy: 848, zoom: 1.34, lens: 1.44, roll: -3, ease: "settle" }, { at: 225, cx: 540, cy: 850, zoom: 1.38, lens: 1.30, roll: 0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.52]`, 18 frame) — lingkaran menutup tepat pada Pak Maman dan kotak kayunya menuju kartu lompatan waktu `10 TAHUN` di S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Lompatan_KemasKotak` (Babak 4 — Kartu `10 TAHUN` & Pak Maman Berambut Putih Mengemasi Kotak Kayunya saat Gerimis)
- **Frame range:** `1035–1236` (est. 6,7 dtk; 14 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:time-leap-card-10y`, `new:aging-cobbler-packing-box`, `kit:Figure(pak-maman-old)`
- **Cerita terbaca tanpa suara:** Kartu lompatan waktu besar `10 TAHUN` berputar cepat dengan jarum jam dan pergantian malam ke pagi; kamera turun vertikal ke trotoar depan stasiun saat gerimis pagi mulai reda, memperlihatkan Pak Maman yang kini berambut putih perlahan menutup dan mengikat kotak perkakas kayu tuanya untuk terakhir kali.
- **Composition intent:** Menandai lompatan waktu 10 tahun khas `kisah-hidup` dan memperlihatkan titik menjelang berhenti sebelum kejutan hangat tiba.
- **Focal point:** Kartu waktu besar `10 TAHUN` di bagian atas (`y ≈ 560`) selama ~1,8 detik awal, lalu Pak Maman berambut putih mengikat kotak perkakas kayunya di tengah gerimis tipis (`x ≈ 540, y ≈ 885`).
- **Environment and subject arrangement:** Set B (Trotoar Depan Stasiun — Pagi Gerimis 10 Tahun Kemudian) pada suasana sejuk menuju pagi tenang (`cold` -> `day`). Di awal adegan, kartu lompatan waktu besar `10 TAHUN` tampil dengan jarum jam berputar dan pergantian bulan ke matahari pagi di bagian atas ruang. Kamera melakukan `crane` turun vertikal ke trotoar depan stasiun yang kini lebih rapi: Pak Maman berambut putih (`color.prop.mamanHairGray`) berkemeja cokelat hangat perlahan menutup tutup kotak kayu tuanya dan mengikatnya dengan tali saat gerimis tipis turun.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-station-street` (`k: 40`): langit pagi gerimis yang mulai terang di atas kanopi stasiun.
  2. `station-clock-trees` (`k: 5.2`): bangunan gerbang stasiun yang lebih ramai dan pepohonan rindang tepi jalan (`Foliage`).
  3. `tarp-canopy-frame` (`k: 1.8`): tiang terpal lama yang sudah pudar (`wood`), pagar beton stasiun (`plaster`), dan lipatan terpal biru tua (`fabric`).
  4. `actors-workbench` (`k: 1.0`): Pak Maman berambut putih berlutut/membungkuk pelan menutup dan mengikat kotak perkakas kayu tuanya di tengah gerimis.
  5. `foreground` (`k: 0.64`): pita ubin trotoar basah berkilau lembut (`patches` + `stone`), gulungan tali, dan tepi bangku kayu mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `cold` -> `day`; motivated light: cahaya pagi gerimis yang mulai cerah menembus awan + pendar lembut di kotak kayu tua Pak Maman + `lightBeat` sapuan pagi tenang pada f=118 saat Pak Maman mengangkat kotak kayunya; ambient: gerimis tipis yang makin jarang, tepi terpal bergoyang pelan, dan daun pohon di latar bergerak tenang.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` & `woodV` kotak kayu & tiang), `fabric` (terpal biru tua), `Foliage`. Kartu `10 TAHUN`, tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `pulse-ripple`, `puppet-sway`
- **Shots:**
  1. Buka pada kartu lompatan waktu `10 TAHUN` berputar cepat (`snap` -> `settle`) di bagian atas pemandangan stasiun pagi.
  2. **`crane`** turun vertikal (2,0 dtk, f=56–116, dari `cy: 690` turun ke `cy: 885`, ~98 px/dtk, jatuh di kata "Rambut Pak Maman memutih, dan ia mengemasi kotak kayunya saat gerimis") menuju Pak Maman berambut putih mengikat kotak kayunya.
  3. Dorong ringan tenang pada Pak Maman sebelum cahaya pagi keemasan menyapu (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 680, zoom: 1.18, ease: "snap" }, { at: 40, cx: 540, cy: 680, zoom: 1.22, ease: "settle" }, { at: 56, cx: 540, cy: 690, zoom: 1.22, ease: "glide" }, { at: 116, cx: 540, cy: 885, zoom: 1.28, ease: "settle" }, { at: 165, cx: 540, cy: 895, zoom: 1.34, ease: "glide" }, { at: 201, cx: 540, cy: 885, zoom: 1.30, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (overlay sapuan cahaya pagi keemasan 36 frame, tidak memendekkan timeline) membawa penonton dari langkah Pak Maman di tengah gerimis ke payung yang menaunginya di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Payoff_KunciKios` (Babak 5 — Pria Berkemeja Rapi Membawa Payung, Kilas `5` Menit Wawancara & Kunci Kios Baru)
- **Frame range:** `1236–1632` (est. 13,2 dtk termasuk `[Pause]` 0,4 dtk & buffer penutup 24 frame; 29 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:permanent-cobbler-kiosk-key`, `new:memory-vignette-5min-shoe`, `kit:Figure(pak-maman-old)`, `kit:Figure(young-man-umbrella)`, `kit:Figure(old-customers-group)`
- **Cerita terbaca tanpa suara:** Seorang pria muda berkemeja kerja rapi berhenti memayungi Pak Maman dan ikut membantu memegang kotak kayunya; kilas lembut menampakkan jam tangan menunjuk sisa `5 MNT` sebelum wawancara saat sepatunya dulu dijahit cepat oleh Pak Maman; lalu ia menuntun Pak Maman ke samping pintu keluar stasiun tempat para pelanggan lama tersenyum hangat di depan sebuah `KIOS SOL` kecil beratap permanen, dan kunci kios baru berkilau emas berpindah ke tangan Pak Maman di bawah cahaya pagi keemasan.
- **Composition intent:** Membayar penuh janji visual hook dan seluruh motif cerita (lapak terpal biru bocor -> kotak kayu sol & kaleng cadangan -> sepatu dijahit 5 menit sebelum wawancara -> kios kecil beratap permanen & kunci kios baru berpindah ke tangannya) secara hangat tanpa nasihat menggurui; ditutup `land` bloom keemasan lalu tahan gambar payoff 24+ frame tanpa outro.
- **Focal point:** Pria berkemeja rapi memayungi Pak Maman + kilas jam `5 MNT` dan sepatu dijahit (paruh awal), lalu kios sol beratap permanen dan kunci kios baru yang berpindah ke tangan Pak Maman di depan para pelanggan lama (paruh akhir).
- **Environment and subject arrangement:** Set C (Samping Pintu Keluar Stasiun & Kios Sol Kecil Beratap Permanen — Pagi Keemasan) dalam suasana `day` -> `gold`. Paruh awal (f=0–205): gerimis berhenti dan cahaya pagi merekah; pria berkemeja kerja biru muda rapi (`color.prop.youngManShirt`) memayungi Pak Maman berambut putih dan membantu mengangkat kotak kayunya; di berkas cahaya hangat muncul kilas singkat dirinya dulu memakai kemeja putih dengan jam tangan `5 MNT` sementara Pak Maman menjahit cepat sol pantofelnya. Paruh akhir (f=205–396): setelah `[Pause]` singkat, ia menuntun Pak Maman ke samping pintu keluar stasiun tempat para pelanggan lama berdiri hangat di depan sebuah kios sol kecil beratap genteng permanen bertuliskan `KIOS SOL`, lalu menyerahkan kunci kios baru (`color.prop.brassKey`) ke tangan Pak Maman; kamera mendarat mundur lebar (`land`) bermandi sinar pagi keemasan, lalu tahan gambar payoff selama 24+ frame.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-golden-sky` (`k: 40`): langit pagi cerah keemasan selepas hujan dengan berkas sinar hangat menyapu pintu stasiun.
  2. `station-exit-trees` (`k: 5.2`): kanopi pintu keluar stasiun (`building-shell-basic`) dan pepohonan rindang berkilau cahaya pagi (`Foliage`).
  3. `permanent-kiosk-facade` (`k: 1.6`): fasad `KIOS SOL` kecil beratap permanen berdinding plester hangat (`plaster` / `stucco`), atap genteng kuat, meja kerja kayu bersih di dalam (`wood`), dan tirai jendela kain (`fabric`).
  4. `actors-payoff` (`k: 1.0`): pria berkemeja rapi memayungi Pak Maman (disertai kilas halus `5 MNT` & sepatu dijahit di paruh awal), lalu menuntunnya bersama para pelanggan lama ke depan kios beratap permanen dan menyerahkan kunci kios baru ke tangan Pak Maman (paruh akhir).
  5. `foreground` (`k: 0.64`): pita paving/trotoar depan kios yang memantulkan sinar pagi keemasan (`patches` + `stone`), rumpun rumput tepi pot (`GrassTuft`), dan sudut kotak perkakas kayu Pak Maman mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `day` -> `gold`; motivated light: sinar matahari pagi selepas hujan menyapu fasad kios baru + kilau hangat pada kunci kios baru di tangan Pak Maman + `lightBeat` sweep keemasan pada f=64 saat payung menaungi Pak Maman dan bloom keemasan (`land`) pada f=296 saat kunci kios baru berpindah ke tangannya; ambient: partikel cahaya pagi berkilau lembut, daun pohon bergoyang tenang selepas hujan, dan sisa tetes air menetes pelan dari tepi atap genteng kios.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` / `stucco` dinding kios & stasiun), `floor` (`patches` + `stone` paving depan kios), `wood` (`wood` & `woodV` meja kerja kios & kotak perkakas), `fabric` (tirai jendela kios & kain payung), `Foliage`, `GrassTuft`. Tokoh, papan `KIOS SOL`, kilas `5 MNT`, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Dorong hangat ke pria berkemeja rapi yang berhenti memayungi Pak Maman dan membantu kotak kayunya (`settle`).
  2. Geser lembut (`settle`) saat kilas hangat jam `5 MNT` dan sepatu dijahit melintas lalu bergerak ke samping stasiun tempat para pelanggan lama menunggu.
  3. **`land`** dengan bloom keemasan (2,2 dtk, f=264–330, jatuh di kata "lalu kunci kios baru berpindah ke tangannya") mundur lebar memperlihatkan Pak Maman menggenggam kunci kios baru di depan kios beratap permanen bersama para pelanggan lama bermandi sinar pagi keemasan, lalu tahan tenang 24+ frame pada gambar payoff (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 470, cy: 840, zoom: 1.32, ease: "glide" }, { at: 64, cx: 515, cy: 825, zoom: 1.40, ease: "settle" }, { at: 150, cx: 610, cy: 830, zoom: 1.28, ease: "settle" }, { at: 215, cx: 560, cy: 838, zoom: 1.24, ease: "glide" }, { at: 264, cx: 550, cy: 844, zoom: 1.20, ease: "glide" }, { at: 330, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 396, cx: 540, cy: 855, zoom: 1.0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Tidak ada (adegan terakhir; berhenti tenang pada gambar payoff selama 24+ frame tanpa outro atau ajakan follow).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit
1. **S01 -> S02:** Skala berubah dari *comparison* dua lapak tukang sol berdampingan di trotoar stasiun (pan horizontal lebar 290 px + `pull-back`) ke *split-screen* kolong terpal biru jam `06.00` menjahit sepatu pelamar kerja dan menyamping ke jari berplester serta kotak receh tipis (`slow-push-in` + `whip` + `truck` 260 px); cahaya bergeser dari pagi terbuka (`day`/`warm`) ke momen hangat menolong (`aha`) lalu teduh dingin kotak receh (`cold`).
2. **S02 -> S03:** Skala menyempit dari interaksi pagi yang hidup ke *close-up* sunyi satu tokoh di bawah terpal biru bocor pada sore hujan dengan `1` jarum sol patah (`close-up-detail`, `focus-dive` + `dolly-zoom` dengan `roll` dan `drift`); suasana jatuh ke hujan redup yang menekan (`night`/`tension`).
3. **S03 -> S04:** Berpindah dari kolong terpal bocor lewat `iris` menuju kartu lompatan waktu besar `10 TAHUN` dan irisan vertikal trotoar gerimis (`cutaway`, gerak `crane` turun vertikal menuju Pak Maman berambut putih mengemasi kotak kayunya); warna langit bergeser dari sore gelap ke pagi gerimis yang mulai tenang (`cold` -> `day`).
4. **S04 -> S05:** Berpindah lewat `light-leak` pagi keemasan ke samping pintu keluar stasiun dan fasad `KIOS SOL` beratap permanen (`establishing-shot`, `land` mundur lebar); cahaya melonjak dari pagi tenang (`day`) ke keemasan penuh (`gold`) saat pria berkemeja rapi dan pelanggan lama menyerahkan kunci kios baru ke tangan Pak Maman.

---

## Audio Plan (`channel-defaults.json` · Negeri Dongeng)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik dan payoff. SFX di tiap aksi fisik (`secondsPerCue <= 2` -> 30 cue terencana untuk ~54,4 detik, rata-rata ~1,81 dtk/cue). Loudness akhir ditargetkan `-14 LUFS` (`±1 LU`, true peak `<= -1 dB`).
- **Voiceover:** Edge-TTS `id-ID-ArdiNeural` dari teks bersih `.motion/script.md` bagian 3 (119 kata, ~54,4 detik total termasuk jeda penutup).
- **Music & ambient loops (volume `0.03–0.11`):**
  - `music-bed`: musik bed lembut reflektif sepanjang video (`0.18` di S01–S02, turun lembut `0.14` di S03 keraguan sore hujan, naik hangat `0.22` di S05 payoff).
  - `loop-station-morning` (S01, `0.05`): suasana trotoar depan stasiun pagi hari dengan dengung kereta jauh dan langkah kaki pelan.
  - `loop-tarp-workbench` (S02, `0.05`): suasana pagi teduh di bawah terpal biru tepi jalan stasiun.
  - `loop-rain-tarp` (S03, `0.06`): hujan sore memukul terpal plastik biru dan tetesan bocor ke ember.
  - `loop-morning-drizzle` (S04, `0.05`): gerimis pagi tipis yang mulai reda di trotoar stasiun.
  - `loop-golden-kiosk` (S05, `0.05`): suasana pagi cerah seusai hujan di samping pintu keluar stasiun.
- **Planned SFX cues (30 cue, rata-rata ~1,81 dtk/cue):**
  - **S01 (6 cue):** `loop-station-morning` (f=8, loop `0.05`), `train-pass-distant` (f=42, movement `0.15`), `pan-whoosh-soft` (f=90, movement `0.15`), `tin-can-lid-clink` (f=156, accent `0.27`), `wood-box-latch` (f=215, accent `0.26`), `pullback-whoosh` (f=280, movement `0.15`).
  - **S02 (8 cue):** `transition-whoosh` (f=380, movement `0.15`), `loop-tarp-workbench` (f=390, loop `0.05`), `clock-tick-0600` (f=425, accent `0.27`), `wood-stool-scrape` (f=498, accent `0.26`), `whip-whoosh` (f=561, movement `0.17`), `thread-pull-stitch` (f=612, accent `0.27`), `paper-money-soft` (f=682, movement `0.16`), `coin-box-clink-light` (f=745, accent `0.26`).
  - **S03 (4 cue):** `loop-rain-tarp` (f=818, loop `0.06`), `water-drip-bucket` (f=868, accent `0.26`), `needle-snap-metal` (f=922, accent `0.28`), `wood-stool-creak` (f=978, accent `0.25`).
  - **S04 (6 cue):** `iris-whoosh` (f=1033, movement `0.16`), `clock-spin-fast` (f=1048, movement `0.18`), `time-card-ding` (f=1078, accent `0.31`), `loop-morning-drizzle` (f=1105, loop `0.05`), `box-lid-close` (f=1155, accent `0.27`), `rope-tie-soft` (f=1198, movement `0.15`).
  - **S05 (6 cue):** `light-leak-shimmer` (f=1236, movement `0.16`), `loop-golden-kiosk` (f=1252, loop `0.05`), `umbrella-open-pop` (f=1298, accent `0.28`), `memory-chime-warm` (f=1385, accent `0.28`), `kiosk-keys-jingle` (f=1498, accent `0.31`), `payoff-warm-swell` (f=1562, accent `0.32`).

---

## Motion & Timing
- **Frame rate:** `30` FPS
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.enter`, `motion.easing.steady`, `motion.easing.exit`, `motion.duration.*`) serta kurva `Cinema.tsx` (`glide`, `snap`, `whip`, `settle`).
- **Safe zones:** `1080x1920` (9:16), top `>= 220px`, bottom `>= 320px`, side `>= 40px`, caption `y ≈ 1344`.

## Sign-Off
- **Status:** APPROVED (Gate 4 — persetujuan pemilik)
- **Date:** 2026-12-31
