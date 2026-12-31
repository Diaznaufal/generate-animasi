# Storyboard: Sarung Rak Bus Malam — Empat Kain Sarung di Rak Atas Pak Tarno

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `stage-2d` (`motion-kit/cinema/Cinema.tsx`, `DepthStage.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) `DepthStage` 5–6 bidang berjarak `k` (0,60–40) dengan pelataran terminal bus malam terbuka, deretan jendela panjang kabin bus yang menampakkan jalanan hujan, dan kaca depan lebar bus pagi, (2) tekstur halaman buku cerita aktif (`storybook-paper`, `paper: 0.4`, `line: 0.32`) pada beton terminal, lantai kabin, bilah rak bagasi kayu, tirai jendela, kain sarung kotak-kotak, dan pepohonan luar, (3) jangkar properti empat kain sarung kotak-kotak dan dua kursi dekat pintu yang berevolusi di lima babak, (4) busur cahaya malam terminal dingin melawan lampu kabin kuning -> hujan subuh redup di kabin kosong -> pagi tenang hingga berkas sinar keemasan lewat kaca depan bus baru.
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `NEGERI DONGENG` & judul cover), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga pada `y 250–1220` agar bebas dari caption dan badge atas.
- **Stand-in, label dunia, dan kostum:**
  - **Pak Tarno (kondektur bus ekonomi malam, Indonesia, masa kini):** rig `Figure` mengenakan kemeja berkerah biru pudar (`color.prop.tarnoShirt`), tas pinggang kulit kecil tempat karcis (`color.prop.ticketPouch`), dan celana gelap (`color.prop.darkTrousers`) pada S01–S03; pada S04–S05 (15 tahun kemudian) rambut memutih (`color.prop.tarnoHairGray`) mengenakan kemeja harian cokelat hangat (`color.prop.tarnoOldShirt`) sambil menenteng tas kain lusuh (`color.prop.clothBag`) (disetujui pada Gate 3).
  - **Kondektur & penumpang bus pertama (Indonesia, masa kini, S01):** rig `Figure` berkemeja kerja abu-biru (`color.prop.crewOther`) dan siluet penumpang berpakaian harian teredam (`color.prop.passengerMuted`), bekerja normal mengisi kursi hingga lorong tanpa mengejek.
  - **Ibu & anak kecil (penumpang tepi jalan hujan, Indonesia, masa kini, S02 & kilas S05):** rig `Figure` berjaket kain hangat (`color.prop.motherJacket`) dan kerudung sederhana (`color.prop.motherScarf`) menggendong anak kecil berkaus hangat (`color.prop.childShirt`) yang tidur berselimut sarung kotak-kotak Pak Tarno.
  - **Kondektur muda (kondektur bus antarkota, Indonesia, masa kini, S05):** rig `Figure` berkemeja seragam kondektur biru-krim rapi (`color.prop.youngCrewShirt`) dengan tas pinggang karcis rapi, dulu anak kecil yang tidur berselimut sarung Pak Tarno.
  - Label dunia di koordinat set: papan jalur terminal `BUS 1`, `BUS 2` pada dua bus malam di S01, jam dinding terminal `22.00` di luar jendela bus S02, dan kartu lompatan waktu besar `15 TAHUN` di S04. Tidak ada tokoh sejarah nyata; seluruh tokoh adalah karakter komposit `kisah-hidup`.

---

## Ringkasan 5 Adegan (Estimasi 54,8 dtk / 1.644 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5.

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Kamera | Named Move | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_DuaBus` | 1 | 0,0–13,2 | 0–396 | `comparison` | `parallax-2-5d` | `pull-back` | `night` -> `warm` (`night`) |
| `S02_Rutinitas_JamSepuluh` | 2a–2b | 13,2–28,4 | 396–852 | `split-screen` | `slow-push-in` | `truck` | `night` -> `aha` -> `cold` (`warm`) |
| `S03_Keraguan_SubuhSepi` | 3 | 28,4–36,2 | 852–1086 | `close-up-detail` | `focus-dive` | `dolly-zoom` | `night` -> `tension` (`night`) |
| `S04_Lompatan_NaikBus` | 4 | 36,2–43,0 | 1086–1290 | `cutaway` | `parallax-2-5d` | `crane` | `cold` -> `day` (`night`) |
| `S05_Payoff_KursiDepan` | 5a–5b | 43,0–54,8 | 1290–1644 | `establishing-shot` | `parallax-2-5d` | `land` | `day` -> `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_DuaBus` (Babak 1 — Kontras Bus Penuh Lorong vs Empat Sarung di Rak & Dua Kursi Pak Tarno)
- **Frame range:** `0–396` (est. 13,2 dtk; 30 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:terminal-bus-one-packed`, `new:terminal-bus-tarno-sarung-rack`, `kit:Figure(pak-tarno)`, `kit:Figure(crew-one)`
- **Cerita terbaca tanpa suara:** Di pelataran terminal bus antarkota malam hari, sisi kiri menampilkan `BUS 1` dengan penumpang berjejal sampai lorong di balik jendela; kamera bergeser lebar ke `BUS 2` tempat Pak Tarno berkemeja biru pudar menaruh `4` kain sarung kotak-kotak terlipat di rak bagasi atas dan menyisakan `2` kursi kosong dekat pintu di bawah lampu kabin kuning hangat, lalu mundur membuka seluruh pelataran terminal malam.
- **Composition intent:** Menciptakan kontras visual langsung dalam 3 detik pertama antara bus ekonomi malam yang terisi padat sampai lorong dan bus Pak Tarno dengan empat sarung terlipat di rak atas serta dua kursi kosong dekat pintu. `CoverBadge` `NEGERI DONGENG` dan judul cover tampil sejak frame 0 di zona atas aman.
- **Focal point:** Pintu dan jendela penuh penumpang `BUS 1` (`x ≈ 385, y ≈ 845`), lalu bergeser lebar ke jendela terbuka `BUS 2` dengan empat kain sarung kotak-kotak di rak atas dan dua kursi dekat pintu (`x ≈ 675, y ≈ 830`).
- **Environment and subject arrangement:** Set A (Pelataran Terminal Bus Malam & Dua Bus Berdampingan). Kamera dibuka pada bus pertama di kiri yang penuh siluet penumpang hingga lorong dengan kondekturnya memanggil naik, lalu pan horizontal lebar ke kanan ke bus ekonomi Pak Tarno yang berpendar kuning hangat dari dalam kabin, menampakkan rak bagasi atas berisi `4` kain sarung kotak-kotak terlipat rapi dan `2` kursi kosong dekat pintu; di akhir adegan `pull-back` mundur membuka seluruh pelataran terminal malam berkanopi beton.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-night-sky` (`k: 40`): langit malam biru dalam tanpa hitam pekat dengan awan tipis melintas pelan.
  2. `terminal-canopy-far` (`k: 5.0`): atap kanopi terminal (`building-shell-basic`), papan jalur keberangkatan, menara lampu, dan pepohonan tepi terminal (`Foliage`).
  3. `terminal-pillars-wall` (`k: 2.0`): tiang beton terminal berplester (`plaster` / `stucco`), loket samar, dan bangku kayu tunggu (`wood`).
  4. `two-buses-body` (`k: 1.25`): `BUS 1` penuh penumpang sampai lorong di kiri; `BUS 2` Pak Tarno di kanan dengan jendela terbuka menampakkan rak atas berbilah kayu (`wood`) berisi `4` sarung kotak-kotak (`fabric`) dan `2` kursi dekat pintu yang kosong.
  5. `actors-terminal` (`k: 1.0`): kondektur bus pertama di pintu kiri; Pak Tarno di ambang pintu dan lorong kanan menata empat sarung di rak atas dan menjaga dua kursi dekat pintu.
  6. `foreground` (`k: 0.62`): pita aspal pelataran dan tepi trotoar beton bertekstur `stone` + `patches`, garis kuning jalur bus, dan ujung bangku kayu terminal mengisi sepertiga bawah 9:16 di luar pita caption (`y ≈ 1344`).
- **Lighting & ambient:** Mood `night` -> `warm`; motivated light: lampu neon dingin kanopi terminal + pendar lampu kabin kuning hangat dari jendela dan pintu bus Pak Tarno + `lightBeat` sweep hangat pada f=165 saat empat sarung di rak atas dan dua kursi dekat pintu tersingkap penuh; ambient: kepulan tipis asap knalpot malam, serangga kecil berputar di lampu tiang terminal, kedip lembut lampu sein bus, dan daun pohon pinggir terminal bergoyang pelan.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` / `stucco` tiang & bangunan terminal), `floor` (`patches` + `stone` aspal & trotoar), `wood` (`wood` & `woodV` bangku tunggu & bilah rak atas), `fabric` (tirai jendela bus & kain sarung), `Foliage`. Tokoh, papan `BUS 1`/`BUS 2`, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `pulse-ripple`
- **Shots:**
  1. Buka pada `BUS 1` yang terisi padat sampai lorong di bawah lampu neon dingin terminal (`glide` -> `settle`).
  2. Pan horizontal besar **290 px** (2,67 dtk, f=85–165, ~109 px/dtk, aman di bawah `maxPanSpeed: 120` dan melewati `minBigMovePan: 250`) dari `cx: 385` ke `cx: 675` menuju bus Pak Tarno dengan `4` sarung di rak atas dan `2` kursi dekat pintu (`settle` -> `snap` ringan pada rak sarung).
  3. **`pull-back`** (2,1 dtk, f=280–343, jatuh di kata "di kursi depan terlipat sarung bersih untuknya") mundur membuka seluruh pelataran terminal malam.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 385, cy: 845, zoom: 1.32, ease: "glide" }, { at: 85, cx: 385, cy: 840, zoom: 1.36, ease: "settle" }, { at: 165, cx: 675, cy: 830, zoom: 1.32, ease: "settle" }, { at: 225, cx: 660, cy: 822, zoom: 1.40, ease: "snap" }, { at: 280, cx: 630, cy: 834, zoom: 1.36, ease: "glide" }, { at: 343, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 396, cx: 540, cy: 852, zoom: 1.02, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade halus 14 frame masuk ke dalam kabin bus jam `22.00` di S02 (`reason`: masuk dari pelataran terminal luas ke rutinitas Pak Tarno melipat sarung di dalam bus).
- **tokenOverrides:** `lightStates.night`

---

### Scene 02: `S02_Rutinitas_JamSepuluh` (Babak 2 — Jam `22.00` Melipat Sarung, Menyelimuti Ibu & Anak di Hujan Malam, Berdiri di Tangga Pintu)
- **Frame range:** `396–852` (est. 15,2 dtk; 33 kata)
- **archetypeId:** `split-screen` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:terminal-clock-2200`, `new:overhead-rack-folded-sarungs`, `new:bus-door-stairs-rain-tickets`, `kit:Figure(pak-tarno)`, `kit:Figure(mother-bus)`, `kit:Figure(small-child)`
- **Cerita terbaca tanpa suara:** Di balik jendela tampak jam dinding terminal menunjuk `22.00` saat Pak Tarno melipat empat kain sarung ke rak atas, lalu menyodorkan sehelai sarung kepada ibu berjaket tipis yang menggendong anak kecil di ambang pintu hujan (`"Selimuti dulu, Bu."`); kamera berpindah ke dalam bus malam yang melaju menembus hujan — ibu dan anak duduk hangat berselimut sarung di kursi dekat pintu, lalu kamera menyamping ke tangga pintu tempat Pak Tarno berdiri menggenggam tiang besi diterpa angin hujan sambil memegang bundel karcis tipis.
- **Composition intent:** Menampilkan ketelatenan Pak Tarno menjaga kenyamanan penumpang rentan sekaligus pengorbanan fisik dan penghasilan tipisnya di tangga pintu berangin.
- **Focal point:** Jam terminal `22.00` dan tangan Pak Tarno melipat lalu menyodorkan kain sarung di pintu (`x ≈ 495, y ≈ 812`) pada paruh pertama; lalu ibu dan anak berselimut sarung di kursi dekat pintu (`x ≈ 415, y ≈ 838`) menyamping ke Pak Tarno berdiri di tangga pintu berangin memegang bundel karcis tipis (`x ≈ 675, y ≈ 838`).
- **Environment and subject arrangement:** Paruh 1 (f=0–196, Set B Kabin Bus di Terminal Jam `22.00`): jam terminal di luar jendela menunjuk `22.00`, lampu kabin kuning hangat menyinari rak bagasi atas saat Pak Tarno melipat rapi `4` sarung lalu menyodorkan satu sarung kepada ibu menggendong anak kecil yang baru naik di pintu hujan. Paruh 2 (f=196–456, Set B Kabin Bus Melaju Menembus Hujan Malam): `whip` ke kursi dekat pintu tempat ibu dan anak kecil duduk hangat berselimut sarung kotak-kotak sementara hujan deras membasahi kaca jendela; lalu kamera `truck` menyamping ke tangga pintu depan tempat Pak Tarno berdiri memegang tiang besi diterpa angin hujan dingin (`cold`) dengan bundel karcis setoran tipis di tangan.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-road-night` (`k: 40`): langit malam pukul `22.00` berubah menjadi jalan raya antarkota gelap bergerimis yang melintas di balik deretan jendela panjang bus.
  2. `roadside-trees-lamps` (`k: 4.5`): jam dinding terminal `22.00` di luar jendela (paruh 1) dan deretan pepohonan pinggir jalan (`Foliage`) serta tiang lampu jalan basah hujan yang menyapu mundur (paruh 2).
  3. `bus-cabin-shell` (`k: 1.3`): dinding interior kabin bus (`room-module-basic`, `plaster`), jendela geser bertirai kain (`fabric`), rak bagasi atas berbilah kayu (`wood`/`woodV`) berisi kain sarung, dan sandaran kursi vinil.
  4. `actors-cabin` (`k: 1.0`): Pak Tarno melipat dan menyodorkan sarung ke ibu-anak (paruh 1); ibu dan anak tidur tenang berselimut sarung di kursi dekat pintu sementara Pak Tarno berdiri di tangga pintu menggenggam tiang besi dan bundel karcis tipis (paruh 2).
  5. `foreground` (`k: 0.60`): pita lantai bordes kabin dan anak tangga (`patches` + `stone`), ujung sandaran kursi depan, dan pegangan besi dekat kamera mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `night` -> `aha` (saat `"Selimuti dulu, Bu."` dan kain sarung menyelimuti anak kecil) -> `cold` (saat kamera menyamping ke tangga pintu berangin dan bundel karcis tipis); motivated light: lampu kabin kuning hangat di atas rak sarung dan kursi + sorot biru dingin lampu jalan menembus hujan di pintu bus + `lightBeat` pulse hangat pada f=145 saat sarung diserahkan; ambient: jarum jam `22.00` berdetak, rintik hujan miring menuruni kaca jendela, tirai kain berayun tertiup angin pintu, dan sorot tiang lampu melintas lembut.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` kabin bus), `floor` (`patches` + `stone` lantai & tangga bus), `wood` (`wood` & `woodV` bilah rak bagasi atas), `fabric` (tirai jendela & kain sarung), `Foliage`. Tokoh, caption, badge, dan angka `22.00` tanpa tekstur.
- **cameraPreset:** `slow-push-in`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `staggered-cascade`
- **Shots:**
  1. Dorong halus ke jam `22.00`, rak sarung, dan tangan Pak Tarno menyerahkan sarung ke ibu & anak (`settle`).
  2. Pindah cepat (`whip`, f=196) ke kursi dekat pintu saat ibu dan anak kecil duduk hangat berselimut sarung di tengah hujan malam.
  3. **`truck`** menyamping (2,33 dtk, f=272–342, pan **260 px** dari `cx: 415` ke `cx: 675`, ~111 px/dtk, jatuh di kata "Ia berdiri di tangga pintu sampai karcis setorannya tipis") menuju Pak Tarno yang berdiri di tangga pintu memegang tiang besi dan bundel karcis tipis (`settle`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 515, cy: 830, zoom: 1.18, ease: "glide" }, { at: 118, cx: 495, cy: 812, zoom: 1.38, ease: "settle" }, { at: 196, cx: 415, cy: 836, zoom: 1.28, ease: "whip" }, { at: 272, cx: 415, cy: 838, zoom: 1.24, ease: "glide" }, { at: 342, cx: 675, cy: 838, zoom: 1.26, ease: "settle" }, { at: 404, cx: 600, cy: 850, zoom: 1.12, ease: "glide" }, { at: 456, cx: 560, cy: 854, zoom: 1.08, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade lambat 18 frame menuju kabin bus kosong pada subuh gerimis di S03 (`reason`: peralihan dari bus malam yang melaju ke keheningan kabin kosong saat subuh di terminal).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Keraguan_SubuhSepi` (Babak 3 — Subuh Sepi, Kemeja Basah, Satu Sarung Robek & Memijat Lutut di Bangku Kosong)
- **Frame range:** `852–1086` (est. 7,8 dtk; 17 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:torn-sarung-wet-shirt-bench`, `new:empty-cabin-dawn-drizzle`, `kit:Figure(pak-tarno)`
- **Cerita terbaca tanpa suara:** Di dalam kabin bus kosong pada subuh gerimis di terminal sepi, bahu kemeja Pak Tarno basah dan `1` kain sarung kotak-kotak dengan ujung robek tergeletak di samping bundel karcis tipis; Pak Tarno duduk sendirian di bangku vinil memijat lututnya di bawah satu lampu kabin redup dengan bahu lunglai.
- **Composition intent:** Titik paling sunyi dan ragu dalam cerita: menahan fokus pada Pak Tarno yang memijat lutut di samping satu sarung robek sementara deretan bangku kosong dan jendela hujan di belakang menekan lewat `dolly-zoom`.
- **Focal point:** Bahu kemeja basah dan `1` kain sarung robek di atas bangku (`x ≈ 540, y ≈ 795`), lalu merapat ke Pak Tarno duduk sendiri memijat lutut di bawah lampu kabin redup (`x ≈ 540, y ≈ 848`).
- **Environment and subject arrangement:** Set B (Interior Kabin Bus Kosong) pada subuh gerimis (`night` -> `tension`). Di luar jendela panjang tampak pelataran terminal sepi diguyur gerimis subuh; di dalam kabin yang kosong melompong, satu lampu langit-langit berpendar redup di atas Pak Tarno yang duduk membungkuk memijat lututnya, kemeja birunya lembap basah, dan di sebelahnya tergeletak `1` sarung kotak-kotak dengan ujung robek (`color.prop.sarungTear`) beserta bundel karcis tipis.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-road-night` (`k: 40`): langit subuh hujan kelabu-biru tanpa hitam pekat di luar jendela bus.
  2. `roadside-trees-lamps` (`k: 4.5`): kanopi terminal sepi dan pepohonan basah di kejauhan yang membesar menekan saat `dolly-zoom`.
  3. `bus-cabin-shell` (`k: 1.3`): dinding interior kabin redup (`plaster`), deretan bangku kosong, rak bagasi kayu atas (`wood`), jendela bertetesan gerimis, dan tirai kain diam (`fabric`).
  4. `actors-cabin` (`k: 1.0`): Pak Tarno duduk sunyi di bangku penumpang memijat lututnya, berdampingan dengan `1` kain sarung robek dan bundel karcis tipis.
  5. `foreground` (`k: 0.60`): pita lantai bordes basah samar (`patches` + `stone`), ujung sandaran kursi depan, dan palang besi pegangan dekat kamera mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `night` -> `tension`; motivated light: satu lampu kabin kuning redup di atas bangku Pak Tarno + pantulan biru dingin gerimis dari jendela kaca + `lightBeat` pulse redup-dingin pada f=130 saat Pak Tarno memijat lutut di bangku kosong; ambient: garis gerimis miring di luar jendela, tetesan air pada kaca, kedip tipis lampu kabin, serta `drift: 5` genggam lembut untuk rasa ragu.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` kabin), `floor` (`patches` + `stone` lantai kabin), `wood` (`wood` & `woodV` rak atas), `fabric` (tirai & sarung robek). Tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `focus-dive`
- **objectMotionPresets:** `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Buka pada bahu kemeja basah dan `1` kain sarung robek di atas bangku kosong (`settle`, `roll: -2°`).
  2. **`dolly-zoom`** (2,0 dtk, f=94–154, `zoom` tetap `1.34` sementara `lens` naik `1.0 -> 1.44`, jatuh di kata "Ia memijat lutut di bangku kosong, ragu meneruskan") — Pak Tarno tetap seukuran sementara lorong bangku kosong dan jendela hujan di belakang menekan mendekat (`roll: -3°`).
  3. Tahan tenang pada Pak Tarno sebelum iris menutup (`glide`, `roll: 0°`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 795, zoom: 1.12, lens: 1.0, roll: 0, ease: "glide" }, { at: 72, cx: 540, cy: 842, zoom: 1.34, lens: 1.0, roll: -2, ease: "settle" }, { at: 94, cx: 540, cy: 842, zoom: 1.34, lens: 1.0, roll: -2, ease: "glide" }, { at: 154, cx: 540, cy: 848, zoom: 1.34, lens: 1.44, roll: -3, ease: "settle" }, { at: 234, cx: 540, cy: 850, zoom: 1.38, lens: 1.30, roll: 0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.52]`, 18 frame) — lingkaran menutup tepat pada Pak Tarno dan sarung robek di bangku menuju kartu lompatan waktu `15 TAHUN` di S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Lompatan_NaikBus` (Babak 4 — Kartu `15 TAHUN` & Pak Tarno Berambut Putih Naik Bus sebagai Penumpang Biasa)
- **Frame range:** `1086–1290` (est. 6,8 dtk; 15 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:time-leap-card-15y`, `new:morning-bus-door-stairs`, `kit:Figure(pak-tarno-old)`
- **Cerita terbaca tanpa suara:** Kartu lompatan waktu besar `15 TAHUN` berputar cepat dengan jarum jam dan pergantian malam ke pagi; kamera turun vertikal ke pelataran terminal pagi yang bersih dan irisan pintu bus antarkota baru saat Pak Tarno yang kini berambut putih menenteng tas kain lusuh melangkah perlahan naik tangga bus sebagai penumpang biasa.
- **Composition intent:** Menandai lompatan waktu 15 tahun khas `kisah-hidup` dan membalik peran Pak Tarno dari kondektur penjaga tangga pintu menjadi penumpang tua biasa yang naik perlahan menenteng tas kain lusuh.
- **Focal point:** Kartu waktu besar `15 TAHUN` di bagian atas (`y ≈ 560`) selama ~1,8 detik awal, lalu Pak Tarno berambut putih menenteng tas kain lusuh melangkah naik tangga pintu bus pagi (`x ≈ 540, y ≈ 885`).
- **Environment and subject arrangement:** Set C (Terminal Pagi & Irisan Pintu Bus Baru) pada pagi sejuk menuju tenang (`cold` -> `day`). Di awal adegan, kartu lompatan waktu besar `15 TAHUN` tampil dengan jarum jam berputar dan peralihan bulan ke matahari pagi di bagian atas ruang. Kamera melakukan `crane` turun vertikal masuk ke pintu bus antarkota baru yang bersih dan terang: Pak Tarno kini berambut putih (`color.prop.tarnoHairGray`) berkemeja cokelat hangat menenteng tas kain lusuh (`color.prop.clothBag`), melangkah perlahan menaiki anak tangga pintu bus sebagai penumpang biasa.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-morning-sky` (`k: 40`): langit pagi sejuk beranjak cerah di atas kanopi terminal.
  2. `outside-terminal-trees` (`k: 5.2`): pepohonan rindang tepi terminal (`Foliage`) dan atap kanopi pagi yang bersih.
  3. `new-bus-interior-wall` (`k: 1.8`): dinding kabin dan kusen pintu bus baru yang bersih (`plaster`), kaca depan lebar, panel kayu tipis dasbor (`wood`), dan tirai kain krem (`fabric`).
  4. `front-seat-sarung` (`k: 1.25`): samar terlihat sudut kursi paling depan di bagian dalam kabin yang menanti.
  5. `actors-morning-bus` (`k: 1.0`): Pak Tarno berambut putih menenteng tas kain lusuh melangkah perlahan menaiki tangga pintu bus.
  6. `foreground` (`k: 0.64`): pita lantai bordes anak tangga dan trotoar terminal pagi (`patches` + `stone`), pegangan pintu, dan sudut tas kain mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `cold` -> `day`; motivated light: cahaya pagi tenang dari pelataran terminal menerpa pintu bus + pendar terang kaca depan + `lightBeat` sapuan pagi cerah pada f=122 saat Pak Tarno berambut putih melangkah naik tangga bus; ambient: tirai kain jendela bergoyang halus diterpa angin pagi, partikel debu halus di berkas sinar, dan daun pohon di luar bergerak tenang.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` & `woodV` panel dasbor & bangku terminal), `fabric` (tirai jendela & kain tas), `Foliage`. Kartu `15 TAHUN`, tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `pulse-ripple`, `puppet-sway`
- **Shots:**
  1. Buka pada kartu lompatan waktu `15 TAHUN` berputar cepat (`snap` -> `settle`) di bagian atas irisan bus pagi.
  2. **`crane`** turun vertikal (2,0 dtk, f=58–118, dari `cy: 680` turun ke `cy: 885`, ~102 px/dtk, jatuh di kata "Rambut Pak Tarno memutih, dan ia naik bus sebagai penumpang biasa") menuju Pak Tarno berambut putih menaiki tangga bus.
  3. Dorong ringan tenang pada langkah Pak Tarno di ambang pintu bus sebelum cahaya pagi keemasan menyapu (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 680, zoom: 1.18, ease: "snap" }, { at: 42, cx: 540, cy: 680, zoom: 1.22, ease: "settle" }, { at: 58, cx: 540, cy: 690, zoom: 1.22, ease: "glide" }, { at: 118, cx: 540, cy: 885, zoom: 1.28, ease: "settle" }, { at: 168, cx: 540, cy: 895, zoom: 1.34, ease: "glide" }, { at: 204, cx: 540, cy: 885, zoom: 1.30, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (overlay sapuan cahaya pagi keemasan 36 frame, tidak memendekkan timeline) membawa penonton dari langkah Pak Tarno di tangga pintu ke sambutan hangat kondektur muda di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Payoff_KursiDepan` (Babak 5 — Kondektur Muda Menahan di Pintu, Kilas Anak Kecil & Kursi Depan Bersarung Bersih)
- **Frame range:** `1290–1644` (est. 11,8 dtk termasuk `[Pause]` 0,4 dtk & buffer penutup 24 frame; 25 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:front-seat-clean-folded-sarung`, `new:memory-vignette-child-sarung`, `kit:Figure(pak-tarno-old)`, `kit:Figure(young-conductor)`, `kit:Figure(memory-mother-child)`
- **Cerita terbaca tanpa suara:** Di ambang pintu bus pagi bermandi cahaya matahari, seorang kondektur muda berseragam rapi langsung menahan lembut bahu Pak Tarno dan membantu membawakan tas kainnya; kilas lembut menampakkan bayangan dirinya saat masih anak kecil tidur bersandar di pangkuan ibunya berselimut kain sarung kotak-kotak Pak Tarno di bus malam hujan; lalu kondektur muda menuntun Pak Tarno duduk di kursi paling depan tempat sehelai kain sarung bersih sudah terlipat rapi, bermandi cahaya pagi keemasan lewat kaca depan bus.
- **Composition intent:** Membayar penuh janji visual hook dan seluruh motif cerita (empat kain sarung di rak atas & dua kursi dekat pintu -> sarung diselimutkan ke anak kecil -> satu sarung robek di subuh sepi -> kursi paling depan tempat kain sarung bersih terlipat rapi untuk Pak Tarno) secara hangat tanpa satu kata nasihat pun; ditutup `land` bloom keemasan lalu tahan gambar payoff 24+ frame tanpa outro.
- **Focal point:** Kondektur muda menahan lembut Pak Tarno di pintu + kilas anak kecil berselimut sarung (paruh awal), lalu kursi paling depan dengan kain sarung bersih terlipat rapi di bawah berkas cahaya pagi keemasan (paruh akhir).
- **Environment and subject arrangement:** Set C (Kabin Depan Bus Baru — Pagi Keemasan) dalam suasana `day` -> `gold`. Paruh awal (f=0–185): cahaya pagi menembus pintu dan kaca depan bus; kondektur muda berkemeja seragam biru-krim rapi (`color.prop.youngCrewShirt`) menahan bahu Pak Tarno dengan hangat dan membantu memegang tas kainnya; di berkas cahaya hangat muncul kilas singkat siluet dirinya saat masih anak kecil tidur tenang berselimut kain sarung kotak-kotak di kursi dekat pintu bus malam. Paruh akhir (f=185–354): setelah `[Pause]` singkat, kondektur muda menuntun Pak Tarno duduk di kursi paling depan tempat sehelai kain sarung bersih kotak-kotak (`color.prop.sarungClean`, `color.prop.sarungCleanStripe`) sudah terlipat rapi; kamera mendarat mundur lebar (`land`) bermandi sinar pagi keemasan lewat kaca depan lebar, lalu tahan gambar payoff selama 24+ frame.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-morning-sky` (`k: 40`): langit pagi cerah keemasan dengan berkas sinar hangat menembus kaca depan lebar bus.
  2. `outside-terminal-trees` (`k: 5.2`): pepohonan rindang terminal dan kanopi pagi bermandi cahaya emas (`Foliage`).
  3. `new-bus-interior-wall` (`k: 1.8`): dinding kabin bus baru yang bersih (`plaster`), kaca depan lebar, trim dasbor kayu (`wood`), dan tirai kain krem terbuka cerah (`fabric`).
  4. `front-seat-sarung` (`k: 1.25`): kursi paling depan di sisi kanan dekat jendela (`color.prop.frontSeatClean`) dengan sehelai kain sarung bersih kotak-kotak terlipat rapi (`fabric`) tertimpa berkas cahaya pagi keemasan.
  5. `actors-payoff` (`k: 1.0`): kondektur muda menyambut Pak Tarno berambut putih di pintu (disertai kilas halus anak kecil & ibu berselimut sarung di paruh awal), lalu menuntun Pak Tarno duduk tenang di kursi paling depan sambil meletakkan tangan dengan hangat di atas kain sarung bersih (paruh akhir).
  6. `foreground` (`k: 0.64`): pita lantai kabin bersih memantulkan berkas cahaya pagi (`patches`), tepi sandaran kursi depan, dan tas kain Pak Tarno di samping kursi mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `day` -> `gold`; motivated light: berkas lebar sinar matahari pagi menembus kaca depan bus + pendar hangat di atas kain sarung bersih terlipat di kursi depan + `lightBeat` sweep keemasan pada f=58 saat kondektur muda menyambut Pak Tarno dan bloom keemasan (`land`) pada f=262 saat Pak Tarno duduk di kursi paling depan bersarung bersih; ambient: partikel debu pagi berkilau di berkas cahaya kaca depan, tirai jendela bergerak lembut, dan daun pohon di luar kaca depan bergoyang pelan.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` & `woodV` trim dasbor & bingkai), `fabric` (tirai & kain sarung bersih terlipat), `Foliage`. Tokoh, kilas lembut, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Dorong hangat ke kondektur muda yang menahan lembut Pak Tarno di pintu bus dan membantu tas kainnya (`settle`).
  2. Geser lembut (`settle`) saat kilas hangat anak kecil tidur berselimut sarung melintas lalu kembali ke langkah Pak Tarno menuju kursi paling depan.
  3. **`land`** dengan bloom keemasan (2,2 dtk, f=234–300, jatuh di kata "tempat sarung bersih terlipat untuknya") mundur lebar memperlihatkan Pak Tarno duduk tenang di kursi paling depan bermandi cahaya pagi keemasan dengan kain sarung bersih terlipat rapi, lalu tahan tenang 24+ frame pada gambar payoff (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 470, cy: 840, zoom: 1.32, ease: "glide" }, { at: 58, cx: 515, cy: 825, zoom: 1.40, ease: "settle" }, { at: 138, cx: 610, cy: 830, zoom: 1.28, ease: "settle" }, { at: 196, cx: 560, cy: 838, zoom: 1.24, ease: "glide" }, { at: 234, cx: 550, cy: 844, zoom: 1.20, ease: "glide" }, { at: 300, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 354, cx: 540, cy: 855, zoom: 1.0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Tidak ada (adegan terakhir; berhenti tenang pada gambar payoff selama 24+ frame tanpa outro atau ajakan follow).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit
1. **S01 -> S02:** Skala berubah dari *comparison* dua bus malam berdampingan di pelataran terminal (pan horizontal lebar 290 px + `pull-back`) ke *split-screen* interior kabin jam `22.00` melipat sarung dan perjalanan hujan malam menyamping ke tangga pintu (`slow-push-in` + `whip` + `truck` 260 px); cahaya bergeser dari kontras terminal malam (`night`/`warm`) ke momen hangat menyelimuti (`aha`) lalu dingin angin hujan di tangga pintu (`cold`).
2. **S02 -> S03:** Skala menyempit dari kabin melaju penuh interaksi ke *close-up* sunyi satu tokoh di bangku bus kosong pada subuh gerimis dengan kemeja basah dan satu sarung robek (`close-up-detail`, `focus-dive` + `dolly-zoom` dengan `roll` dan `drift`); suasana jatuh ke gerimis redup yang menekan (`night`/`tension`).
3. **S03 -> S04:** Berpindah dari kabin kosong lewat `iris` menuju kartu lompatan waktu besar `15 TAHUN` dan irisan vertikal pintu bus pagi (`cutaway`, gerak `crane` turun vertikal menuju Pak Tarno berambut putih menenteng tas kain lusuh); peran tokoh berbalik dari kondektur penjaga pintu menjadi penumpang tua biasa (`cold` -> `day`).
4. **S04 -> S05:** Berpindah lewat `light-leak` pagi keemasan ke kabin depan bus baru bermandi sinar matahari (`establishing-shot`, `land` mundur lebar); cahaya melonjak dari pagi tenang (`day`) ke keemasan penuh (`gold`) saat kondektur muda menyambutnya dan menuntunnya ke kursi paling depan bersarung bersih.

---

## Audio Plan (`channel-defaults.json` · Negeri Dongeng)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik dan payoff. SFX di tiap aksi fisik (`secondsPerCue <= 2` -> 30 cue terencana untuk ~54,8 detik, rata-rata ~1,83 dtk/cue). Loudness akhir ditargetkan `-14 LUFS` (`±1 LU`, true peak `<= -1 dB`).
- **Voiceover:** Edge-TTS `id-ID-ArdiNeural` dari teks bersih `.motion/script.md` bagian 3 (120 kata, ~54,8 detik total termasuk jeda penutup).
- **Music & ambient loops (volume `0.03–0.11`):**
  - `music-bed`: musik bed lembut reflektif sepanjang video (`0.18` di S01–S02, turun lembut `0.14` di S03 keraguan subuh, naik hangat `0.22` di S05 payoff).
  - `loop-terminal-night` (S01, `0.05`): suasana pelataran terminal bus malam hari dengan dengung mesin langsam jauh.
  - `loop-bus-rain-night` (S02, `0.06`): deru kabin bus ekonomi malam melaju menembus hujan dan angin pintu.
  - `loop-dawn-drizzle` (S03, `0.05`): rintik gerimis subuh di atap dan kaca jendela bus kosong di terminal sepi.
  - `loop-morning-terminal` (S04, `0.05`): suasana terminal pagi yang tenang dan bersih.
  - `loop-golden-cabin` (S05, `0.05`): suasana kabin bus pagi hangat bercahaya menjelang berangkat.
- **Planned SFX cues (30 cue, rata-rata ~1,83 dtk/cue):**
  - **S01 (6 cue):** `loop-terminal-night` (f=8, loop `0.05`), `bus-air-brake-hiss` (f=42, movement `0.15`), `pan-whoosh-soft` (f=95, movement `0.15`), `cloth-sarung-fold` (f=162, accent `0.26`), `rack-wood-tap` (f=222, accent `0.27`), `pullback-whoosh` (f=290, movement `0.15`).
  - **S02 (8 cue):** `transition-whoosh` (f=400, movement `0.15`), `loop-bus-rain-night` (f=410, loop `0.06`), `clock-tick-2200` (f=442, accent `0.27`), `sarung-hand-cloth` (f=520, accent `0.26`), `whip-whoosh` (f=592, movement `0.17`), `bus-door-creak` (f=645, movement `0.16`), `rain-gust-door` (f=710, movement `0.16`), `ticket-stub-rustle` (f=778, accent `0.26`).
  - **S03 (4 cue):** `loop-dawn-drizzle` (f=860, loop `0.05`), `rain-window-drip` (f=908, accent `0.25`), `torn-cloth-soft` (f=964, accent `0.26`), `bench-creak-quiet` (f=1022, accent `0.25`).
  - **S04 (6 cue):** `iris-whoosh` (f=1084, movement `0.16`), `clock-spin-fast` (f=1100, movement `0.18`), `time-card-ding` (f=1130, accent `0.31`), `loop-morning-terminal` (f=1160, loop `0.05`), `bus-step-climb` (f=1208, accent `0.27`), `cloth-bag-settle` (f=1252, movement `0.15`).
  - **S05 (6 cue):** `light-leak-shimmer` (f=1290, movement `0.16`), `loop-golden-cabin` (f=1304, loop `0.05`), `gentle-shoulder-tap` (f=1348, accent `0.27`), `memory-chime-warm` (f=1428, accent `0.28`), `seat-cushion-pat` (f=1504, accent `0.28`), `payoff-cabin-swell` (f=1568, accent `0.32`).

---

## Motion & Timing
- **Frame rate:** `30` FPS
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.enter`, `motion.easing.steady`, `motion.easing.exit`, `motion.duration.*`) serta kurva `Cinema.tsx` (`glide`, `snap`, `whip`, `settle`).
- **Safe zones:** `1080x1920` (9:16), top `>= 220px`, bottom `>= 320px`, side `>= 40px`, caption `y ≈ 1344`.

## Sign-Off
- **Status:** APPROVED (Gate 4 — persetujuan pemilik)
- **Date:** 2026-12-31
