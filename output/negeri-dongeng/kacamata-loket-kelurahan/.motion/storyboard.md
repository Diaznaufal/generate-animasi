# Storyboard: Kacamata Loket Kelurahan — Dua Kacamata Baca di Meja Pak Haris

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `stage-2d` (`motion-kit/cinema/Cinema.tsx`, `DepthStage.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) `DepthStage` 5–6 bidang berjarak `k` (0,60–40) dengan jendela ruang pelayanan menghadap halaman berpohon dan kaca sekat loket nyata, (2) tekstur halaman buku cerita aktif (`storybook-paper`, `paper: 0.4`, `line: 0.32`) pada dinding plester kantor kelurahan, lantai ubin, meja kayu loket, tirai jendela, dan pepohonan halaman, (3) jangkar properti dua pasang kacamata baca dan kotak kaca yang berevolusi di lima babak, (4) busur cahaya pagi ruang pelayanan -> meredup sejuk saat antrean melewati jam makan -> lampu meja redup sore sepi -> pagi keemasan penuh di gedung kelurahan baru.
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `NEGERI DONGENG` & judul cover), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga pada `y 250–1220` agar bebas dari caption dan badge atas.
- **Stand-in, label dunia, dan kostum:**
  - **Pak Haris (petugas honorer loket kelurahan, Indonesia, masa kini):** rig `Figure` mengenakan kemeja dinas khaki sederhana (`color.prop.harisUniform`) dan celana gelap (`color.prop.darkTrousers`) pada S01–S03; pada S04–S05 (15 tahun kemudian) rambut memutih (`color.prop.harisHairGray`) mengenakan kemeja kasual rapi (`color.prop.harisRetired`) saat datang sebagai warga biasa (disetujui pada Gate 3).
  - **Petugas loket pertama (petugas kelurahan, Indonesia, masa kini, S01):** rig `Figure` berkemeja kerja abu-biru rapi (`color.prop.clerkOther`) bekerja cepat menggeser formulir kosong di loket kiri.
  - **Ibu sepuh & anak kecil (warga kelurahan, Indonesia, masa kini, S02 & kilas S05):** rig `Figure` berbaju harian hangat (`color.prop.elderShirt`), selendang sederhana (`color.prop.elderScarf`), bersama anak kecil berkaus hangat (`color.prop.childShirt`).
  - **Petugas loket muda (petugas kelurahan baru, Indonesia, masa kini, S05):** rig `Figure` berseragam pelayanan biru-abu rapi (`color.prop.youngClerk`) menyodorkan kacamata dari kotak kaca kepada Pak Haris.
  - Label dunia di koordinat set: `LOKET 1`, `LOKET 2` (papan loket kelurahan lama), `07.00` (jam dinding bilik loket), `15 TAHUN` (kartu lompatan waktu besar), `"Kacamata Loket Pak Haris"` (plakat emas pada kotak kaca kacamata di ruang baru). Tidak ada tokoh sejarah nyata; seluruh tokoh adalah karakter komposit `kisah-hidup`.

---

## Ringkasan 5 Adegan (Estimasi 54,8 dtk / 1.644 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5.

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Kamera | Named Move | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_DuaLoket` | 1 | 0,0–11,5 | 0–345 | `comparison` | `parallax-2-5d` | `pull-back` | `day` (`warm`) |
| `S02_Rutinitas_JamTujuh` | 2a–2b | 11,5–26,3 | 345–789 | `split-screen` | `slow-push-in` | `truck` | `day` -> `aha` -> `cold` (`warm`) |
| `S03_Keraguan_SoreSepi` | 3 | 26,3–33,8 | 789–1014 | `close-up-detail` | `focus-dive` | `dolly-zoom` | `night` -> `tension` (`night`) |
| `S04_Lompatan_GedungBaru` | 4 | 33,8–40,5 | 1014–1215 | `cutaway` | `parallax-2-5d` | `crane` | `cold` -> `day` (`night`) |
| `S05_Payoff_KotakKacamata` | 5a–5b | 40,5–54,8 | 1215–1644 | `establishing-shot` | `parallax-2-5d` | `land` | `day` -> `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_DuaLoket` (Babak 1 — Kontras Loket Formulir Cepat vs Dua Kacamata Baca Pak Haris)
- **Frame range:** `0–345` (est. 11,5 dtk; 26 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:loket-one-forms-counter`, `new:loket-haris-glasses-counter`, `kit:Figure(pak-haris)`, `kit:Figure(clerk-one)`
- **Cerita terbaca tanpa suara:** Di ruang pelayanan kelurahan pagi hari, sisi kiri menampilkan `LOKET 1` yang cepat menggeser formulir kosong lewat celah kaca; kamera bergeser lebar ke `LOKET 2` tempat Pak Haris meletakkan `2` pasang kacamata baca rapi di depan kaca di samping gelas pulpen biru, lalu kamera mundur membuka ruang pelayanan dengan cahaya pagi masuk dari jendela.
- **Composition intent:** Menciptakan kontras visual tajam dalam 3 detik pertama antara loket cepat berformulir kosong dan loket Pak Haris dengan dua kacamata baca di depan kaca. `CoverBadge` `NEGERI DONGENG` dan judul cover tampil sejak frame 0 di zona atas aman.
- **Focal point:** Celah kaca `LOKET 1` dan tangan menggeser formulir kosong (`x ≈ 385, y ≈ 845`), lalu bergeser lebar ke dua pasang kacamata baca di depan kaca `LOKET 2` Pak Haris (`x ≈ 675, y ≈ 830`).
- **Environment and subject arrangement:** Set A (Ruang Pelayanan & Dua Loket Kelurahan Lama). Kamera mulai menyorot loket kiri tempat petugas menggeser lembaran formulir kosong dengan sigap lewat celah kaca, lalu pan horizontal lebar ke kanan menuju loket Pak Haris yang meletakkan dua pasang kacamata baca berbingkai gelap dan cokelat hangat di atas meja kayu di samping gelas pulpen biru; di akhir adegan `pull-back` membuka ruang pelayanan kelurahan yang terang pagi.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit pagi cerah dengan awan lembut melintas di luar jendela ruang pelayanan.
  2. `outside-yard-trees` (`k: 5.0`): siluet atap gerbang dan pepohonan hijau halaman kelurahan (`Foliage`).
  3. `interior-back-wall` (`k: 2.0`): dinding plester kantor kelurahan lama (`plaster` / `stucco`), papan `LOKET 1` dan `LOKET 2`, jendela bertirai kain (`fabric`), dan jam kantor.
  4. `loket-counters` (`k: 1.25`): dua meja kayu loket (`wood`, `woodV`) bersekat kaca (`color.prop.glassPane`) — loket kiri dengan tumpukan formulir dan stempel, loket kanan Pak Haris dengan `2` pasang kacamata baca dan gelas pulpen biru di sisi depan kaca.
  5. `actors` (`k: 1.0`): petugas loket pertama menggeser formulir cepat di kiri, Pak Haris merapikan posisi dua kacamata baca di depan kaca loket kanan.
  6. `foreground` (`k: 0.62`): sandaran kursi tunggu ruang pelayanan (`color.prop.benchSeat`), map plastik warga, dan pita lantai keramik bertekstur `patches` mengisi sepertiga bawah 9:16 di luar pita caption (`y ≈ 1344`).
- **Lighting & ambient:** Mood `day` (`warm`); motivated light: sinar matahari pagi miring masuk lewat jendela ruang pelayanan + lampu gantung di atas loket + `lightBeat` sweep hangat pada f=155 saat dua kacamata baca di loket Pak Haris tersingkap; ambient: debu pagi melayang di berkas sinar jendela, tirai kain berayun halus, kilau lembut pada lensa kacamata, daun pohon bergoyang pelan di luar jendela.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` / `stucco`), `floor` (`patches` + `stone`), `wood` (`wood` meja loket & kusen, `woodV` sekat bawah), `fabric` (tirai jendela kantor), `Foliage`. Tokoh, kacamata sorotan, papan teks, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `pulse-ripple`
- **Shots:**
  1. Buka pada celah kaca `LOKET 1` saat formulir kosong meluncur cepat ke depan (`glide` -> `settle`).
  2. Pan horizontal besar **290 px** (2,67 dtk, f=75–155, ~109 px/dtk, aman di bawah `maxPanSpeed: 120` dan melewati `minBigMovePan: 250`) dari `cx: 385` ke `cx: 675` menuju meja Pak Haris dan dua pasang kacamata baca (`settle` -> `snap` ringan pada kacamata).
  3. **`pull-back`** (2,0 dtk, f=245–305, jatuh di kata "kacamata itu ada di tiap meja") mundur membuka seluruh ruang pelayanan pagi.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 385, cy: 845, zoom: 1.32, ease: "glide" }, { at: 75, cx: 385, cy: 840, zoom: 1.36, ease: "settle" }, { at: 155, cx: 675, cy: 830, zoom: 1.32, ease: "settle" }, { at: 205, cx: 660, cy: 824, zoom: 1.40, ease: "snap" }, { at: 245, cx: 630, cy: 834, zoom: 1.36, ease: "glide" }, { at: 305, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 345, cx: 540, cy: 852, zoom: 1.02, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade halus 14 frame menuju bilik meja loket Pak Haris jam `07.00` pagi di S02 (`reason`: masuk dari ruang pelayanan umum ke dalam bilik meja Pak Haris sebelum loket dibuka).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Rutinitas_JamTujuh` (Babak 2 — Jam `07.00` Mengelap Kacamata, Menuntun Warga Sepuh & Antrean Panjang)
- **Frame range:** `345–789` (est. 14,8 dtk; 33 kata)
- **archetypeId:** `split-screen` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:wall-clock-0700`, `new:two-reading-glasses-cloth`, `new:form-pen-coins-photocopier`, `new:closed-lunch-box-queue`, `kit:Figure(pak-haris)`, `kit:Figure(elder-mother)`, `kit:Figure(small-child)`, `kit:Figure(queue-citizens)`
- **Cerita terbaca tanpa suara:** Di bawah jam dinding `07.00`, Pak Haris mengelap lensa dua kacamatanya lalu menyodorkan sepasang lewat celah kaca kepada ibu sepuh yang menyipitkan mata ditemani anak kecil (`"Pakai dulu, Bu."`); kamera berpindah ke depan meja saat Pak Haris menunjuk kolom formulir perlahan dan merogoh receh di dekat mesin fotokopi, lalu menyamping memperlihatkan antrean panjang di depan loketnya sementara kotak makan siangnya tetap tertutup di sudut meja.
- **Composition intent:** Memperlihatkan ketelatenan rutinitas pagi Pak Haris yang konkret dan hangat, diikuti ketimpangan nyata berupa antrean panjang dan jam makan siang yang terlewat.
- **Focal point:** Jam dinding `07.00` dan tangan Pak Haris mengelap lalu menyodorkan kacamata ke ibu sepuh (`x ≈ 495, y ≈ 812`) pada paruh pertama; lalu formulir, pulpen biru, dan receh fotokopi (`x ≈ 415, y ≈ 838`) menyamping ke barisan antrean panjang dan kotak bekal tertutup (`x ≈ 675, y ≈ 838`).
- **Environment and subject arrangement:** Paruh 1 (f=0–195, Set B Bilik Loket): jam dinding menunjuk `07.00`, cahaya pagi hangat masuk dari jendela saat Pak Haris mengelap dua pasang kacamata dengan kain kecil lalu menyodorkan satu pasang lewat celah kaca kepada ibu sepuh yang berdiri bersama anak kecil. Paruh 2 (f=195–444, Set A Ruang Pelayanan): `whip` ke meja loket tempat Pak Haris membungkuk menunjuk baris formulir bersama ibu sepuh sementara anak kecil ikut memperhatikan dan Pak Haris menaruh uang receh untuk fotokopi; lalu kamera `truck` menyamping memperlihatkan barisan panjang warga mengantre di depan loketnya sementara kotak bekal makan siang masih tertutup utuh di sudut meja dan cahaya mulai meredup sejuk (`cold`).
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit pagi hangat jam `07.00` (paruh 1) beranjak siang agak mendung sejuk (paruh 2) di balik jendela kantor.
  2. `outside-trees` (`k: 4.2`): siluet pohon halaman kelurahan (`Foliage`) di luar jendela.
  3. `booth-wall-clock` (`k: 1.3`): dinding plester bilik (`room-module-basic`, `plaster` + `woodV`), jam dinding `07.00`, rak map, tirai kain jendela (`fabric`), dan mesin fotokopi sudut pada paruh 2.
  4. `actors-routine` (`k: 1.0`): Pak Haris mengelap kacamata dan menyodorkannya ke ibu sepuh dan anak kecil (paruh 1); menuntun pengisian formulir, merogoh receh fotokopi, dan antrean warga panjang di samping kotak makan siang tertutup (paruh 2).
  5. `foreground` (`k: 0.60`): tepi meja loket kayu (`wood`), kain lap kacamata (`fabric`), formulir terlipat, dan lantai keramik `patches` mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `day` -> `aha` (saat `"Pakai dulu, Bu."` dan ibu sepuh mengenakan kacamata) -> `cold` (saat antrean panjang dan kotak bekal tak tersentuh); motivated light: cahaya jendela pagi jam `07.00` + lampu meja bilik loket + `lightBeat` pulse hangat pada f=140 saat kacamata berpindah tangan; ambient: jarum jam `07.00` berdetak, kilau lensa saat dilap, tirai jendela bergerak halus, cahaya kecil mesin fotokopi menyapu.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` meja & rak, `woodV` sekat), `fabric` (tirai jendela & kain lap kacamata). Tokoh, caption, badge, dan angka `07.00` tanpa tekstur.
- **cameraPreset:** `slow-push-in`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `staggered-cascade`
- **Shots:**
  1. Dorong halus ke jam dinding `07.00`, tangan Pak Haris mengelap kacamata, dan menyerahkannya lewat celah kaca kepada ibu sepuh (`settle`).
  2. Pindah cepat (`whip`, f=195) ke sisi meja saat Pak Haris menunjuk kolom formulir bersama ibu sepuh dan menaruh receh fotokopi.
  3. **`truck`** menyamping (2,33 dtk, f=265–335, pan **260 px** dari `cx: 415` ke `cx: 675`, ~111 px/dtk, jatuh di kata "Antreannya paling panjang, sementara jam makannya lewat") dari formulir menuju antrean panjang dan kotak bekal tertutup (`settle`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 515, cy: 830, zoom: 1.18, ease: "glide" }, { at: 115, cx: 495, cy: 812, zoom: 1.38, ease: "settle" }, { at: 195, cx: 415, cy: 836, zoom: 1.28, ease: "whip" }, { at: 265, cx: 415, cy: 838, zoom: 1.24, ease: "glide" }, { at: 335, cx: 675, cy: 838, zoom: 1.26, ease: "settle" }, { at: 395, cx: 600, cy: 850, zoom: 1.12, ease: "glide" }, { at: 444, cx: 560, cy: 854, zoom: 1.08, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade lambat 18 frame menuju bilik loket sore yang sepi di S03 (`reason`: peralihan dari ruang pelayanan ramai siang hari ke bilik meja kosong saat senja turun).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Keraguan_SoreSepi` (Babak 3 — Berkas Menumpuk, Gagang Kacamata Retak & Amplop Honor Tipis)
- **Frame range:** `789–1014` (est. 7,5 dtk; 16 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:cracked-glasses-tape-files`, `new:thin-honor-envelope-desk`, `kit:Figure(pak-haris)`
- **Cerita terbaca tanpa suara:** Di bilik kantor sore yang kosong di bawah satu lampu meja redup, tumpukan berkas berdiri tinggi di samping sepasang kacamata baca bergagang retak terlilit selotip; Pak Haris duduk sendiri menatap amplop honor tipis di tangannya dengan bahu lunglai.
- **Composition intent:** Titik paling hening dan ragu dalam cerita: menahan fokus pada Pak Haris dan kacamata retaknya sementara ruang kantor yang kosong menekan lewat `dolly-zoom`.
- **Focal point:** Tumpukan berkas dan gagang kacamata retak berlilit selotip di atas meja (`x ≈ 540, y ≈ 790`), lalu merapat ke Pak Haris menatap amplop honor tipis (`x ≈ 540, y ≈ 845`).
- **Environment and subject arrangement:** Set B (Bilik Meja Loket Pak Haris) pada sore temaram kosong (`night` -> `tension`). Lampu ruangan padam menyisakan satu lampu meja redup; di atas meja kayu ada tumpukan berkas tinggi, kacamata baca dengan gagang retak terlilit selotip (`color.prop.tapeFix`), dan amplop cokelat tipis honor (`color.prop.envelopeBrown`) di tangan Pak Haris yang duduk diam menatap sekat kaca loket yang tutup.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit senja biru tua tanpa hitam pekat terlihat di balik jendela kantor.
  2. `outside-trees` (`k: 4.2`): siluet pohon halaman kantor yang membesar menekan saat `dolly-zoom`.
  3. `booth-wall-clock` (`k: 1.3`): dinding plester bilik loket redup (`plaster` + `woodV`), jendela bertirai diam (`fabric`), dan sekat kaca loket tertutup.
  4. `actors-desk` (`k: 1.0`): meja kerja kayu (`wood`) dengan tumpukan berkas, kacamata gagang retak berlilit selotip, dan Pak Haris duduk sunyi memegangi amplop honor tipis.
  5. `foreground` (`k: 0.60`): tepi meja kayu dekat kamera (`wood`), kain lap kacamata (`fabric`), formulir terlipat, dan lantai keramik `patches` mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `night` -> `tension`; motivated light: satu kerucut lampu meja kuning redup di atas berkas & kacamata + cahaya senja biru dingin dari jendela + `lightBeat` pulse redup-dingin pada f=128 saat Pak Haris menatap amplop honor tipis; ambient: partikel debu melayang lambat di sorot lampu meja, kedip halus lampu, tirai jendela bergoyang sangat pelan, serta `drift: 5` genggam tipis untuk rasa ragu.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` meja & rak, `woodV` sekat), `fabric` (tirai jendela & kain lap). Tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `focus-dive`
- **objectMotionPresets:** `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Buka pada tumpukan berkas tinggi dan gagang kacamata retak terlilit selotip di bawah lampu meja redup (`settle`, `roll: -2°`).
  2. **`dolly-zoom`** (2,0 dtk, f=92–152, `zoom` tetap `1.34` sementara `lens` naik `1.0 -> 1.44`, jatuh di kata "Ia menatap amplop honor tipis, ragu meneruskan") — Pak Haris tetap seukuran sementara bilik kantor kosong dan jendela senja di belakang terasa menekan mendekat (`roll: -3°`).
  3. Tahan tenang pada kacamata baca di samping amplop honor tipis sebelum iris menutup (`glide`, `roll: 0°`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 790, zoom: 1.12, lens: 1.0, roll: 0, ease: "glide" }, { at: 72, cx: 540, cy: 840, zoom: 1.34, lens: 1.0, roll: -2, ease: "settle" }, { at: 92, cx: 540, cy: 840, zoom: 1.34, lens: 1.0, roll: -2, ease: "glide" }, { at: 152, cx: 540, cy: 846, zoom: 1.34, lens: 1.44, roll: -3, ease: "settle" }, { at: 225, cx: 540, cy: 848, zoom: 1.38, lens: 1.30, roll: 0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.52]`, 18 frame) — lingkaran menutup tepat pada kacamata baca di meja menuju kartu lompatan waktu `15 TAHUN` di S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Lompatan_GedungBaru` (Babak 4 — Kartu `15 TAHUN` & Pak Haris Berambut Putih Datang Tanpa Kacamata)
- **Frame range:** `1014–1215` (est. 6,7 dtk; 15 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:time-leap-card-15y`, `new:new-kelurahan-entry-form`, `kit:Figure(pak-haris-old)`
- **Cerita terbaca tanpa suara:** Kartu lompatan waktu besar `15 TAHUN` berputar cepat dengan jam dan pergantian matahari-bulan; kamera turun vertikal ke ruang pelayanan gedung kelurahan baru yang bersih tempat Pak Haris yang kini berambut putih berdiri sebagai warga biasa di depan loket, menyipitkan mata menatap formulir di tangannya tanpa kacamata.
- **Composition intent:** Menandai lompatan waktu 15 tahun khas `kisah-hidup` dan membalik peran Pak Haris dari petugas di balik kaca menjadi warga sepuh di sisi luar meja layanan.
- **Focal point:** Kartu waktu besar `15 TAHUN` di bagian atas (`y ≈ 560`) selama ~1,8 detik awal, lalu Pak Haris berambut putih yang menyipitkan mata memegang formulir di depan meja loket baru (`x ≈ 540, y ≈ 885`).
- **Environment and subject arrangement:** Set C (Irisan Ruang Pelayanan Gedung Kelurahan Baru) pada pagi sejuk menuju terang (`cold` -> `day`). Di awal adegan, kartu lompatan waktu besar `15 TAHUN` tampil dengan jarum jam serta matahari-bulan berputar cepat di bagian atas gedung. Kamera melakukan `crane` turun vertikal masuk ke ruang pelayanan baru yang berdinding bersih dan terang: Pak Haris kini berambut putih (`color.prop.harisHairGray`) berkemeja kasual rapi (`color.prop.harisRetired`), meraba saku bajunya yang kosong lalu menyipitkan mata menatap huruf kecil di formulir.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit pagi cerah terlihat di atas dan melalui jendela lebar gedung baru.
  2. `outside-yard` (`k: 5.2`): pepohonan halaman kelurahan yang kini tumbuh rindang (`Foliage`).
  3. `new-hall-wall` (`k: 2.0`): irisan dinding plester bersih terang (`color.prop.wallNew`, `plaster`), jendela bertirai tipis (`fabric`), dan papan nomor loket modern.
  4. `new-counters` (`k: 1.25`): meja loket kayu baru yang rapi (`color.prop.woodNew`, `wood`) di depan Pak Haris.
  5. `actors-new` (`k: 1.0`): Pak Haris tua berambut putih berdiri sebagai warga biasa memegang kertas formulir agak jauh dari matanya sambil menyipitkan mata.
  6. `foreground` (`k: 0.64`): lantai ubin terang ruang layanan (`patches`), tepi bangku tunggu rapi, dan pot tanaman sudut mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `cold` -> `day`; motivated light: cahaya pagi bersih masuk melalui jendela lebar gedung baru + `lightBeat` flash dingin-terang pada f=124 saat fokus jatuh ke Pak Haris tua yang kesulitan membaca formulir; ambient: debu pagi halus di sinar jendela, tirai bergerak pelan, daun pohon rindang bergoyang di luar jendela.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` meja loket baru, `woodV` panel ruang), `fabric` (tirai jendela), `Foliage`. Kartu `15 TAHUN`, tokoh, formulir sorotan, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `pulse-ripple`, `puppet-sway`
- **Shots:**
  1. Buka pada kartu lompatan waktu `15 TAHUN` berputar cepat (`snap` -> `settle`) di bagian atas irisan ruang baru.
  2. **`crane`** turun vertikal (2,0 dtk, f=60–120, dari `cy: 680` turun ke `cy: 885`, ~102 px/dtk, jatuh di kata "Rambut Pak Haris memutih, dan ia datang mengurus surat tanpa kacamata") menuju Pak Haris berambut putih di depan loket.
  3. Dorong ringan tenang pada formulir di tangan Pak Haris yang belum terbaca sebelum cahaya hangat masuk (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 680, zoom: 1.18, ease: "snap" }, { at: 44, cx: 540, cy: 680, zoom: 1.22, ease: "settle" }, { at: 60, cx: 540, cy: 690, zoom: 1.22, ease: "glide" }, { at: 120, cx: 540, cy: 885, zoom: 1.28, ease: "settle" }, { at: 170, cx: 540, cy: 895, zoom: 1.34, ease: "glide" }, { at: 201, cx: 540, cy: 885, zoom: 1.30, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (overlay sapuan cahaya pagi keemasan 36 frame, tidak memendekkan timeline) membawa penonton dari momen kikuk Pak Haris menuju kejutan hangat di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Payoff_KotakKacamata` (Babak 5 — Petugas Muda, Kilas Anak Kecil & Kotak "Kacamata Loket Pak Haris" di Tiap Meja)
- **Frame range:** `1215–1644` (est. 14,3 dtk termasuk `[Pause]` 0,4 dtk & buffer penutup 24 frame; 30 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:glass-box-haris-label`, `new:row-of-counters-glasses`, `kit:Figure(pak-haris-old)`, `kit:Figure(young-clerk)`, `kit:Figure(memory-mother-child)`
- **Cerita terbaca tanpa suara:** Petugas loket muda berseragam rapi langsung mengambil sepasang kacamata baca dari kotak kaca kecil di mejanya dan menyodorkannya kepada Pak Haris; kilas hangat menampakkan bayangan dirinya saat masih kecil menemani ibunya di loket lama Pak Haris; sorotan jatuh pada label emas `"Kacamata Loket Pak Haris"` lalu kamera mundur lebar memperlihatkan kotak kacamata yang sama berjajar rapi di setiap meja layanan bermandi cahaya pagi keemasan sementara Pak Haris tersenyum hangat memakai kacamatanya.
- **Composition intent:** Membayar tuntas seluruh janji visual hook dan detail sebelumnya (dua kacamata di satu loket lama -> kacamata retak -> kotak "Kacamata Loket Pak Haris" di setiap meja layanan gedung baru) secara hangat tanpa satu kata nasihat pun; ditutup `land` bloom keemasan lalu tahan frame payoff ~24+ frame tanpa outro.
- **Focal point:** Tangan petugas muda menyodorkan kacamata dari kotak kaca kepada Pak Haris + kilas halus anak kecil dan ibu sepuh (paruh awal), lalu plakat `"Kacamata Loket Pak Haris"` yang melebar ke seluruh deretan loket bermandi cahaya pagi keemasan (paruh akhir).
- **Environment and subject arrangement:** Set C (Ruang Pelayanan Gedung Kelurahan Baru — Pagi Keemasan) dalam suasana `day` -> `gold`. Paruh awal (f=0–220): petugas loket muda berseragam biru-abu rapi (`color.prop.youngClerk`) langsung membuka kotak kaca kecil di mejanya dan menyodorkan sepasang kacamata baca kepada Pak Haris; di latar cahaya hangat muncul kilas singkat siluet anak kecil dan ibunya di depan loket lama Pak Haris. Paruh akhir (f=220–429): sorotan jatuh pada kotak kaca bersih bertuliskan `"Kacamata Loket Pak Haris"` (`color.prop.labelGold`), lalu kamera menarik mundur lebar dan mendarat (`land`) memperlihatkan deretan loket `1`, `2`, `3` di seluruh ruang pelayanan yang masing-masing punya kotak kacamata serupa, sementara Pak Haris memakai kacamatanya dan membaca formulir dengan tenang; tahan gambar payoff selama 24+ frame.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit pagi cerah keemasan dengan sinar matahari hangat menembus jendela gedung baru.
  2. `outside-yard` (`k: 5.2`): pepohonan rindang halaman kelurahan bermandi sinar emas pagi (`Foliage`).
  3. `new-hall-wall` (`k: 2.0`): dinding plester bersih hangat (`color.prop.wallNew`, `plaster`), deretan papan nomor `LOKET 1`, `LOKET 2`, `LOKET 3`, dan jendela lebar bertirai cerah (`fabric`).
  4. `new-counters` (`k: 1.25`): deretan meja loket kayu baru (`color.prop.woodNew`, `wood`), setiap meja dilengkapi kotak kaca kecil berlabel emas `"Kacamata Loket Pak Haris"` berisi dua pasang kacamata baca.
  5. `actors-payoff` (`k: 1.0`): petugas loket muda menyodorkan kacamata dengan hangat, Pak Haris berambut putih mengenakan kacamatanya tersenyum tenang, disertai kilas halus anak kecil & ibu sepuh di paruh awal serta warga tertib di loket-loket sebelah pada paruh akhir.
  6. `foreground` (`k: 0.64`): lantai ubin hangat memantulkan cahaya pagi (`patches`), tepi bangku tunggu rapi (`wood`), dan tanaman pot hijau (`Foliage`) mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `day` -> `gold`; motivated light: sinar matahari pagi lebar menerobos jendela ruang layanan + kilau cahaya hangat pada kaca kotak kacamata + `lightBeat` sweep keemasan pada f=68 saat petugas muda menyodorkan kacamata dan bloom keemasan (`land`) pada f=315 saat deretan kotak kacamata di tiap meja tersingkap; ambient: partikel debu pagi berkilau dalam berkas sinar jendela, kilau lembut pada kaca kotak kacamata, daun pohon bergoyang pelan di luar jendela.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` meja loket baru & bangku, `woodV` panel dinding), `fabric` (tirai jendela), `Foliage`. Tokoh, plakat `"Kacamata Loket Pak Haris"`, kilau kotak kaca, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Dorong hangat ke tangan petugas muda yang mengambil kacamata dari kotak kaca dan menyodorkannya kepada Pak Haris (`settle`).
  2. Geser lembut (`settle`) saat kilas hangat anak kecil dan ibu sepuh muncul lalu kamera merapat ke plakat emas `"Kacamata Loket Pak Haris"` pada kotak kaca.
  3. **`land`** dengan bloom keemasan (2,3 dtk, f=285–354, jatuh di kata "kacamata baca itu kini ada di tiap meja") mundur lebar membuka seluruh deretan loket layanan yang terang keemasan, lalu tahan tenang 24+ frame pada gambar payoff (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 470, cy: 840, zoom: 1.32, ease: "glide" }, { at: 68, cx: 515, cy: 825, zoom: 1.40, ease: "settle" }, { at: 160, cx: 615, cy: 830, zoom: 1.28, ease: "settle" }, { at: 240, cx: 560, cy: 838, zoom: 1.24, ease: "glide" }, { at: 285, cx: 550, cy: 844, zoom: 1.20, ease: "glide" }, { at: 354, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 429, cx: 540, cy: 855, zoom: 1.0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Tidak ada (adegan terakhir; berhenti tenang pada gambar payoff selama 24+ frame tanpa outro atau ajakan follow).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit
1. **S01 -> S02:** Skala berubah dari *comparison* dua loket berdampingan (pan horizontal lebar 290 px + `pull-back`) ke *split-screen* bilik meja jam `07.00` dan rutinitas menuntun warga sepuh hingga antrean panjang (`slow-push-in` + `whip` + `truck` 260 px); cahaya bergeser dari pagi ruang pelayanan (`day`/`warm`) ke pendar hangat saat meminjamkan kacamata (`aha`) lalu meredup dingin saat jam makan siang lewat (`cold`).
2. **S02 -> S03:** Skala menyempit dari ruang ramai ke *close-up* sunyi satu tokoh di bilik sore kosong dengan tumpukan berkas, gagang kacamata retak, dan amplop honor tipis (`close-up-detail`, `focus-dive` + `dolly-zoom` dengan `roll` dan `drift`); suasana jatuh ke sore redup yang menekan (`night`/`tension`).
3. **S03 -> S04:** Berpindah dari kacamata baca di meja lewat `iris` menuju kartu waktu besar `15 TAHUN` dan irisan vertikal gedung kelurahan baru (`cutaway`, gerak `crane` turun vertikal dari atap ke Pak Haris berambut putih yang menyipitkan mata memegang formulir); peran tokoh berbalik dari petugas menjadi warga sepuh (`cold` -> `day`).
4. **S04 -> S05:** Berpindah lewat `light-leak` pagi keemasan ke ruang pelayanan luas bermandi sinar matahari (`establishing-shot`, `land` mundur lebar); cahaya melonjak dari sejuk (`day`) ke keemasan penuh (`gold`) pada kotak kaca `"Kacamata Loket Pak Haris"` yang kini hadir di tiap meja layanan.

---

## Audio Plan (`channel-defaults.json` · Negeri Dongeng)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik dan payoff. SFX di tiap aksi fisik (`secondsPerCue <= 2` -> 30 cue terencana untuk ~54,8 detik, rata-rata ~1,83 dtk/cue). Loudness akhir ditargetkan `-14 LUFS` (`±1 LU`, true peak `<= -1 dB`).
- **Voiceover:** Edge-TTS `id-ID-ArdiNeural` dari teks bersih `.motion/script.md` bagian 3 (120 kata, ~54,8 detik total termasuk jeda penutup).
- **Music & ambient loops (volume `0.03–0.11`):**
  - `music-bed`: musik bed lembut reflektif sepanjang video (`0.18` di S01–S02, turun lembut `0.14` di S03 keraguan, naik hangat `0.22` di S05 payoff).
  - `loop-office-morning` (S01, `0.05`): suasana pagi ruang pelayanan kelurahan yang tenang dengan langkah jauh.
  - `loop-office-queue` (S02, `0.06`): gumam pelan antrean warga dan kertas formulir di ruang pelayanan.
  - `loop-empty-dusk` (S03, `0.04`): keheningan sore di kantor kosong dengan detak jam pelan.
  - `loop-new-hall` (S04, `0.05`): suasana pagi bersih dan lapang di ruang pelayanan gedung baru.
  - `loop-golden-hall` (S05, `0.05`): suasana pagi hangat bercahaya di ruang pelayanan yang ramah.
- **Planned SFX cues (30 cue, rata-rata ~1,83 dtk/cue):**
  - **S01 (6 cue):** `loop-office-morning` (f=8, loop `0.05`), `paper-slide-glass` (f=36, accent `0.27`), `pan-whoosh-soft` (f=85, movement `0.15`), `glasses-place-wood` (f=148, accent `0.28`), `pen-cup-tap` (f=202, accent `0.26`), `pullback-whoosh` (f=255, movement `0.15`).
  - **S02 (8 cue):** `transition-whoosh` (f=350, movement `0.15`), `loop-office-queue` (f=358, loop `0.06`), `clock-tick-0700` (f=388, accent `0.27`), `cloth-wipe-lens` (f=438, movement `0.15`), `glasses-hand-over` (f=488, accent `0.28`), `whip-whoosh` (f=540, movement `0.17`), `coins-photocopy-hum` (f=612, accent `0.28`), `lunchbox-clasp-quiet` (f=700, accent `0.25`).
  - **S03 (4 cue):** `loop-empty-dusk` (f=796, loop `0.04`), `file-stack-thud` (f=840, accent `0.26`), `glasses-creak-tape` (f=900, accent `0.25`), `envelope-rustle-thin` (f=955, movement `0.15`).
  - **S04 (6 cue):** `iris-whoosh` (f=1012, movement `0.16`), `clock-spin-fast` (f=1028, movement `0.18`), `time-card-ding` (f=1058, accent `0.31`), `loop-new-hall` (f=1090, loop `0.05`), `queue-chime-soft` (f=1138, accent `0.28`), `paper-squint-rustle` (f=1182, movement `0.15`).
  - **S05 (6 cue):** `light-leak-shimmer` (f=1215, movement `0.16`), `loop-golden-hall` (f=1230, loop `0.05`), `glass-box-open-clink` (f=1278, accent `0.31`), `memory-chime-warm` (f=1375, accent `0.28`), `plaque-sparkle-soft` (f=1455, accent `0.30`), `payoff-hall-swell` (f=1545, accent `0.32`).

---

## Motion & Timing
- **Frame rate:** `30` FPS
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.enter`, `motion.easing.steady`, `motion.easing.exit`, `motion.duration.*`) serta kurva `Cinema.tsx` (`glide`, `snap`, `whip`, `settle`).
- **Safe zones:** `1080x1920` (9:16), top `>= 220px`, bottom `>= 320px`, side `>= 40px`, caption `y ≈ 1344`.

## Sign-Off
- **Status:** APPROVED (Gate 4 — persetujuan pemilik)
- **Date:** 2026-12-30
