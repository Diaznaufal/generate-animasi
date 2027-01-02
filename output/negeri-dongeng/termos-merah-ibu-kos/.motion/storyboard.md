# Storyboard: Termos Merah Ibu Kos — Tiga Termos Jahe di Teras Bu Ratna

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `stage-2d` (`motion-kit/cinema/Cinema.tsx`, `DepthStage.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) `DepthStage` 5–6 bidang berjarak `k` (0,62–40) dengan bukaan gang, koridor kamar kos, dan jendela dapur nyata, (2) tekstur halaman buku cerita aktif (`storybook-paper`, `paper: 0.4`, `line: 0.32`) pada dinding plester kos, kayu teras dan pintu, lantai paving gang, dan tirai kain set, (3) tiga termos merah mengepul sebagai jangkar visual berulang yang berevolusi sepanjang lima babak, (4) busur cahaya malam hujan dengan bohlam teras kuning -> dapur hangat jam 22.00 -> koridor hujan dingin -> pagi Lebaran lengang -> pagi Lebaran keemasan penuh bekas anak kos.
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `NEGERI DONGENG` & judul cover), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga pada `y 250–1220` agar bebas dari caption dan badge atas.
- **Stand-in, label dunia, dan kostum:**
  - **Bu Ratna (pemilik rumah kos tua, Indonesia, masa kini):** rig `Figure` mengenakan blus rumahan hijau-sage hangat (`color.prop.ratnaBlouse`) dan rok/celana rumah gelap (`color.prop.ratnaSarung`) pada S01–S03; pada S04–S05 (12 tahun kemudian) rambut memutih (`color.prop.ratnaHairGray`), bahu sedikit membungkuk saat duduk sendiri di teras pagi Lebaran lalu tegap hangat saat bekas anak kosnya datang (disetujui pada Gate 3).
  - **Anak kos perantau (Indonesia, masa kini, S02):** rig `Figure` mengenakan jaket hujan biru tua basah (`color.prop.rainJacketNavy`) dengan ransel saat pulang kehujanan, serta penghuni berkaus rumah dengan handuk kompres dahi (`color.prop.compressCloth`) saat demam di ambang pintu kamar.
  - **Tetangga seberang pagar & bekas anak kos dewasa (Indonesia, masa kini):** rig `Figure` tetangga berpakaian harian cokelat hangat (`color.prop.neighborShirt`) di S02, serta barisan bekas anak kos dewasa berbusana rapi Lebaran — krem (`color.prop.lebaranCream`), biru kehijauan (`color.prop.lebaranTeal`), dan terakota (`color.prop.lebaranTerracotta`) — membawa rantang susun dan termos merah baru di S05.
  - Label dunia di koordinat set: `3` termos merah (S01, S02, S03, S05), `22.00` (jam dinding dapur S02), `4` pintu kamar kos bergembok (S03), dan `12 TAHUN` (kartu lompatan waktu besar S04). Tidak ada tokoh sejarah nyata; seluruh tokoh adalah karakter komposit `kisah-hidup`.

---

## Ringkasan 5 Adegan (Estimasi 54,8 dtk / 1.644 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5.

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Kamera | Named Move | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_DuaKos` | 1 | 0,0–11,8 | 0–354 | `comparison` | `parallax-2-5d` | `pull-back` | `night` -> `warm` (`night`) |
| `S02_Rutinitas_JahePintu` | 2a–2b | 11,8–26,6 | 354–798 | `split-screen` | `slow-push-in` | `truck` | `warm` -> `aha` -> `cold` (`warm`) |
| `S03_Keraguan_EmpatKamar` | 3 | 26,6–35,2 | 798–1056 | `close-up-detail` | `focus-dive` | `dolly-zoom` | `night` -> `tension` (`night`) |
| `S04_Lompatan_PagiLebaran` | 4 | 35,2–41,6 | 1056–1248 | `cutaway` | `parallax-2-5d` | `crane` | `cold` -> `day` (`night`) |
| `S05_Payoff_TerasRamai` | 5a–5b | 41,6–54,8 | 1248–1644 | `establishing-shot` | `parallax-2-5d` | `land` | `day` -> `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_DuaKos` (Babak 1 — Kontras Dua Rumah Kos & Lompatan Waktu)
- **Frame range:** `0–354` (est. 11,8 dtk; 26 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:alley-two-kos-houses`, `new:three-red-thermoses-bench`, `kit:Figure(bu-ratna)`, `kit:Figure(modern-tenant)`
- **Cerita terbaca tanpa suara:** Di gang malam yang gerimis, sisi kiri menampilkan bangunan kos modern berkaca terang saat penghuni menempelkan kunci kartu pada pintu; kamera bergeser lebar ke kanan menuju teras kayu rumah kos tua Bu Ratna di bawah bohlam kuning tempat tiga termos merah mengepul berjejer di bangku, lalu mundur menampilkan seluruh gang dengan kilas hangat teras ramai.
- **Composition intent:** Memicu rasa penasaran instan di 3 detik pertama lewat kontras antara pintu kunci kartu kos modern dan tiga termos merah yang ditaruh di teras kos tua setiap malam. `CoverBadge` `NEGERI DONGENG` dan judul cover tampil sejak frame 0 di zona atas aman.
- **Focal point:** Pintu kaca berpembaca kunci kartu kos modern di sisi kiri (`x ≈ 380, y ≈ 850`), lalu bergeser lebar ke bangku teras kayu berisi tiga termos merah mengepul di sisi kanan (`x ≈ 665, y ≈ 840`).
- **Environment and subject arrangement:** Set A (Gang Kampus & Dua Rumah Kos). Kamera membuka pada fasad kos modern berkaca dingin di sisi kiri saat seorang penghuni menempelkan kartu akses di pintu; kamera melakukan pan horizontal besar ke kanan menyusuri gang basah menuju rumah kos tua Bu Ratna berteras kayu hangat tempat Bu Ratna menata tiga termos merah mengepul di atas bangku teras di bawah bohlam kuning; pada akhir adegan `pull-back` mundur membuka kedua rumah kos dan ujung gang dengan pendar hangat pada teras Bu Ratna.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit malam hujan biru tua dengan awan malam bergerak pelan.
  2. `far-kampung-roofs` (`k: 5.5`): siluet atap rumah gang, tiang listrik, dan pepohonan kota di kejauhan.
  3. `mid-alley-walls` (`k: 2.2`): tembok pagar gang plester (`stucco`), lampu jalan gang, dan kanopi kain jauh (`fabric`).
  4. `two-kos-facade` (`k: 1.25`): sisi kiri gedung kos modern berkaca terang (`building-shell-basic`) dengan pembaca kunci kartu menyala biru dingin; sisi kanan rumah kos tua Bu Ratna (`plaster` + `woodV`) dengan teras kayu terbuka dan jendela bertirai (`fabric`).
  5. `actors` (`k: 1.0`): penghuni menempelkan kunci kartu di kiri, Bu Ratna di teras kanan menata `3` termos merah mengepul di atas bangku kayu (`wood`).
  6. `foreground` (`k: 0.64`): paving gang basah (`stone` + `patches`), pot tanaman dekat (`Foliage`), dan rumput tepi got (`GrassTuft`) mengisi sepertiga bawah 9:16 di luar pita caption (`y ≈ 1344`).
- **Lighting & ambient:** Mood `night` -> `warm`; motivated light: pendar biru dingin pembaca kunci kartu kos kiri + kerucut cahaya bohlam kuning hangat di teras Bu Ratna + `lightBeat` sweep hangat pada f=160 saat tiga termos merah tersorot; ambient: rintik hujan tipis malam, uap air panas naik pelan dari tiga termos merah, daun pot bergoyang, kilau tipis pada paving basah.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` / `stucco`), `floor` (`stone` + `patches`), `wood` (`wood` bangku teras & `woodV` tiang/pintu kos), `fabric` (tirai jendela & keset teras), `Foliage` & `GrassTuft`. Tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `pulse-ripple`
- **Shots:**
  1. Buka pada pintu kunci kartu kos modern di sisi kiri gang (`glide` -> `settle`).
  2. Pan horizontal besar **285 px** (2,93 dtk, f=72–160, ~97 px/dtk di world / ~111 px/dtk di layar pada `zoom: 1.15`, aman di bawah `maxPanSpeed: 120` dan melewati `minBigMovePan: 250`) dari `cx: 380` ke `cx: 665` menuju teras Bu Ratna dan tiga termos merah (`settle` -> `snap` ringan pada tiga termos mengepul).
  3. **`pull-back`** (2,0 dtk, f=250–310, jatuh di kata "terasnya selalu ramai saat Lebaran") mundur membuka kedua rumah kos dan seluruh gang malam.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 380, cy: 855, zoom: 1.24, ease: "glide" }, { at: 72, cx: 380, cy: 845, zoom: 1.15, ease: "settle" }, { at: 160, cx: 665, cy: 840, zoom: 1.15, ease: "settle" }, { at: 206, cx: 650, cy: 830, zoom: 1.36, ease: "snap" }, { at: 250, cx: 630, cy: 840, zoom: 1.32, ease: "glide" }, { at: 310, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 354, cx: 540, cy: 850, zoom: 1.02, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade halus 14 frame menuju dapur kecil Bu Ratna di S02 (`reason`: berpindah dari teras luar ke dapur tempat ia menyeduh air jahe jam sepuluh malam).
- **tokenOverrides:** `lightStates.night`

---

### Scene 02: `S02_Rutinitas_JahePintu` (Babak 2 — Air Jahe Jam 22.00, Mengantar ke Pintu & Ketimpangan)
- **Frame range:** `354–798` (est. 14,8 dtk; 33 kata)
- **archetypeId:** `split-screen` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:kitchen-ginger-pot`, `new:wall-clock-2200`, `new:three-red-thermoses-bench`, `new:kos-corridor-doors`, `kit:Figure(bu-ratna)`, `kit:Figure(perantau-rain)`, `kit:Figure(perantau-sick)`, `kit:Figure(neighbor-fence)`
- **Cerita terbaca tanpa suara:** Di bawah jam dinding `22.00`, Bu Ratna menuang air jahe mengepul dari panci ke tiga termos merah di meja dapur; lalu di koridor kos, ia mengantar dan menyerahkan termos merah ke perantau berjaket basah dan penghuni yang mengompres dahi di ambang pintu kamar, disusul sorot ke papan tarif sewa tetap sementara tetangga di balik pagar menggeleng heran.
- **Composition intent:** Memperlihatkan ketekunan hangat Bu Ratna di dapur dan kepeduliannya yang menjaga harga diri anak kos tanpa menaikkan sewa, kontras dengan pandangan tetangga yang mengira ia merugi.
- **Focal point:** Jam dinding `22.00` dan panci air jahe mengepul ke tiga termos merah (`x ≈ 505, y ≈ 815`) pada paruh pertama, lalu momen Bu Ratna mengulurkan termos merah di depan pintu kamar (`x ≈ 560, y ≈ 840`) dan papan tarif tetap + tetangga di pagar pada paruh kedua.
- **Environment and subject arrangement:** Set B (Dapur Kecil & Koridor Kamar Kos Bu Ratna). Paruh awal (f=0–150): di dalam dapur kecil berlampu bohlam hangat, jam dinding menunjuk `22.00`, uap jahe mengepul dari panci saat Bu Ratna menuang air hangat ke `3` termos merah di meja kayu. Paruh kedua (f=150–444): `whip` ke koridor kamar kos saat seorang perantau berjaket hujan basah masuk dari ujung lorong dan penghuni kamar sebelah yang memakai handuk kompres dahi membuka pintu; Bu Ratna mengulurkan satu termos merah hangat (`"Minum selagi hangat."`); di akhir adegan cahaya bergeser dingin (`cold`) ke papan tarif kos tetap di tiang teras sementara tetangga di seberang pagar menggeleng heran.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-night-sky` (`k: 40`): langit malam hujan biru gelap terlihat lewat jendela dapur dan ujung koridor terbuka.
  2. `outside-neighbor-fence` (`k: 3.4`): pagar halaman dan tetangga seberang yang melirik dan menggeleng heran dari luar bukaan koridor.
  3. `interior-back-wall` (`k: 1.25`): dinding plester dapur (`room-module-basic`, `plaster`) dengan jam dinding `22.00` dan rak gelas di paruh 1; deretan pintu kamar kos kayu (`woodV`) dan papan tarif sewa tetap di paruh 2.
  4. `actors-action` (`k: 1.0`): meja dapur kayu (`wood`) dengan panci jahe mengepul dan `3` termos merah (paruh 1); Bu Ratna menyerahkan termos merah kepada perantau berjaket hujan dan penghuni berkain kompres di ambang pintu kamar (paruh 2).
  5. `foreground` (`k: 0.62`): lantai keramik/semen tua bermotif `patches`, keset kain depan pintu (`fabric`), dan tepi pot koridor (`Foliage`) mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `warm` -> `aha` (saat menyerahkan termos `"Minum selagi hangat."`) -> `cold` (saat sorot ke papan tarif tetap dan tetangga heran); motivated light: bohlam dapur kuning hangat + pendar cahaya kamar dari celah pintu + lampu koridor malam + `lightBeat` pulse hangat pada f=272 tepat saat termos diserahkan; ambient: uap air jahe mengepul, jarum jam `22.00` berdetak, rintik hujan miring di ujung koridor, debu halus di sorot bohlam.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` meja dapur & `woodV` pintu kamar), `fabric` (taplak meja dapur, keset pintu & tirai kamar), `Foliage`. Tokoh, caption, badge, dan angka jam `22.00` tanpa tekstur.
- **cameraPreset:** `slow-push-in`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `staggered-cascade`
- **Shots:**
  1. Dorong halus ke jam dinding `22.00` dan tangan Bu Ratna menuang air jahe mengepul ke tiga termos merah (`settle`).
  2. Pindah cepat (`whip`, f=150) ke koridor kamar kos saat perantau kehujanan dan penghuni demam membuka pintu.
  3. **`truck`** menyamping (2,67 dtk, f=208–288, pan **260 px** dari `cx: 410` ke `cx: 670`, ~97 px/dtk di world / ~112 px/dtk di layar pada `zoom: 1.15`, jatuh di momen `"Minum selagi hangat."`) mengikuti gerak termos ke tangan perantau lalu melebar ke papan tarif tetap dan tetangga di seberang pagar (`settle`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 520, cy: 830, zoom: 1.18, ease: "glide" }, { at: 100, cx: 500, cy: 805, zoom: 1.36, ease: "settle" }, { at: 150, cx: 410, cy: 825, zoom: 1.24, ease: "whip" }, { at: 208, cx: 410, cy: 835, zoom: 1.15, ease: "glide" }, { at: 288, cx: 670, cy: 835, zoom: 1.15, ease: "settle" }, { at: 372, cx: 600, cy: 850, zoom: 1.12, ease: "glide" }, { at: 444, cx: 560, cy: 855, zoom: 1.08, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade lambat 18 frame menuju lorong malam hujan S03 (`reason`: peralihan dari rutinitas ramai ke malam hujan sunyi ketika empat kamar mulai kosong).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Keraguan_EmpatKamar` (Babak 3 — Keraguan Sunyi di Malam Hujan)
- **Frame range:** `798–1056` (est. 8,6 dtk; 19 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:four-padlocked-rooms`, `new:faded-red-thermoses`, `kit:Figure(bu-ratna)`
- **Cerita terbaca tanpa suara:** Di malam hujan yang dingin, tampak `4` pintu kamar kos gelap bergembok berjajar kosong; Bu Ratna duduk sendiri di bangku kayu teras redup sambil memegangi lututnya yang nyeri dan menatap tiga termos merah yang catnya mulai pudar.
- **Composition intent:** Titik paling sunyi dan rapuh: kamera menahan fokus pada Bu Ratna dan tiga termos merah pudar di teras redup sementara deretan kamar gelap dan hujan malam menekan mendekat lewat `dolly-zoom`.
- **Focal point:** Deretan `4` pintu kamar gelap bergembok kuningan (`x ≈ 540, y ≈ 735`), lalu turun halus ke Bu Ratna yang memegangi lutut sambil menatap tiga termos merah pudar di bangku kayu (`x ≈ 540, y ≈ 865`).
- **Environment and subject arrangement:** Set B (Koridor & Teras Malam Hujan Bu Ratna) dalam suasana `night` -> `tension`. Di luar teras, hujan malam turun miring dengan genangan tipis di halaman. Di dinding belakang tampak `4` pintu kamar kos gelap berjajar dengan gembok kuningan terpasang. Di bawah satu bohlam teras kuning redup, Bu Ratna duduk menunduk di bangku kayu memegangi lututnya sambil menatap tiga termos merah yang catnya mulai pudar.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-night-sky` (`k: 40`): langit malam hujan biru gelap terlihat di atas pagar dan ujung teras.
  2. `outside-neighbor-fence` (`k: 3.4`): siluet pagar gang basah dan garis hujan malam yang membesar perlahan saat `dolly-zoom`.
  3. `interior-back-wall` (`k: 1.25`): dinding plester teras redup (`plaster`) dengan deretan `4` pintu kamar kos kayu gelap (`woodV`) bergembok kuningan (dengan label angka `4` yang jelas).
  4. `actors-action` (`k: 1.0`): Bu Ratna duduk sendiri di bangku kayu (`wood`) memegangi lututnya di samping `3` termos merah pudar.
  5. `foreground` (`k: 0.62`): lantai teras semen bermotif `patches`, tepi pot basah (`Foliage`), dan keset kain (`fabric`) mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `night` -> `tension`; motivated light: bohlam teras kuning pucat redup + cahaya biru dingin hujan dari halaman luar + `lightBeat` pulse redup-dingin pada f=150 saat kamera menahan tatapan Bu Ratna pada termos pudar; ambient: hujan malam miring, riak tipis genangan di tepi teras, kedip lembut bohlam redup, serta `drift: 5` genggam tipis untuk rasa rapuh.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` bangku & `woodV` pintu kamar), `fabric` (tirai jendela & keset teras), `Foliage`. Tokoh, caption, badge, dan angka `4` tanpa tekstur.
- **cameraPreset:** `focus-dive`
- **objectMotionPresets:** `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Buka memperlihatkan `4` pintu kamar gelap bergembok berjajar, lalu merapat ke Bu Ratna yang memegangi lutut di samping tiga termos merah pudar (`settle`, `roll: -2°`).
  2. **`dolly-zoom`** (2,1 dtk, f=115–178, `zoom` tetap `1.34` sementara `lens` naik `1.0 -> 1.44`, jatuh di kata "memandangi termos merah di teras redup, ragu meneruskan") — Bu Ratna dan termos merah tetap seukuran sementara deretan kamar gelap dan hujan di belakangnya menekan mendekat (`roll: -3°`).
  3. Tahan tenang pada termos merah pudar sebelum `iris` menutup (`glide`, `roll: 0°`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 780, zoom: 1.12, lens: 1.0, roll: 0, ease: "glide" }, { at: 85, cx: 540, cy: 850, zoom: 1.34, lens: 1.0, roll: -2, ease: "settle" }, { at: 115, cx: 540, cy: 855, zoom: 1.34, lens: 1.0, roll: -2, ease: "glide" }, { at: 178, cx: 540, cy: 865, zoom: 1.34, lens: 1.44, roll: -3, ease: "settle" }, { at: 258, cx: 540, cy: 865, zoom: 1.38, lens: 1.30, roll: 0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.56]`, 18 frame) — lingkaran menutup tepat pada termos merah pudar di bangku teras lalu membuka ke kartu lompatan waktu `12 TAHUN` di S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Lompatan_PagiLebaran` (Babak 4 — Lompatan Waktu 12 Tahun & Duduk Sendiri di Pagi Lebaran)
- **Frame range:** `1056–1248` (est. 6,4 dtk; 14 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:time-leap-card-12y`, `new:quiet-lebaran-terrace`, `kit:Figure(bu-ratna-old)`
- **Cerita terbaca tanpa suara:** Kartu waktu besar `12 TAHUN` tampil dengan jarum jam dan matahari-bulan berputar cepat; kamera turun lewat irisan atap teras menuju Bu Ratna yang kini berambut putih duduk sendiri di bangku kayu pagi Lebaran yang lengang di samping satu termos merah tua.
- **Composition intent:** Menampilkan lompatan waktu 12 tahun khas `kisah-hidup` lalu menghadirkan suasana hening pagi Lebaran yang terasa sunyi sebelum kejutan di babak penutup.
- **Focal point:** Kartu waktu besar `12 TAHUN` di bagian atas (`y ≈ 560`) selama 2,0 detik awal, lalu Bu Ratna tua berambut putih duduk sendiri di bangku kayu teras (`x ≈ 540, y ≈ 890`) di samping satu termos merah tua.
- **Environment and subject arrangement:** Set A (Irisan Teras Rumah Kos Bu Ratna) pada pagi Lebaran yang tenang (`cold` -> `day`). Di awal adegan, kartu lompatan waktu besar `12 TAHUN` berputar cepat dengan ikon jam serta matahari berganti bulan di atas atap genteng teras. Kamera melakukan `crane` turun vertikal melewati irisan atap ke teras kayu yang bersih namun sepi tempat Bu Ratna yang kini berambut putih duduk tenang sendiri di bangku kayu di samping satu termos merah tua dan jendela bertirai rapi.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit pagi Lebaran cerah pucat dengan awan tipis bergerak pelan.
  2. `far-kampung-roofs` (`k: 5.5`): siluet atap rumah gang dan kubah/pohon kampung di kejauhan.
  3. `mid-alley-walls` (`k: 2.2`): tembok gang plester (`stucco`) dan pagar kayu terbuka ke gang yang masih lengang.
  4. `terrace-cutaway-wall` (`k: 1.25`): irisan atap dan dinding depan rumah kos (`building-shell-basic`, `plaster` + `woodV`), jendela bertirai bersih (`fabric`), dan hiasan janur/ketupat sederhana penanda pagi Lebaran.
  5. `actors-alone` (`k: 1.0`): Bu Ratna tua berambut putih duduk sendiri di bangku kayu (`wood`) di samping satu termos merah tua.
  6. `foreground` (`k: 0.64`): lantai teras semen bermotif `patches`, pot tanaman teras (`Foliage`), dan rumput tepi pagar (`GrassTuft`) mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `cold` -> `day`; motivated light: cahaya pagi tenang dari ujung gang + pantulan lembut lantai teras + `lightBeat` flash pagi halus pada f=128 saat kamera berhenti pada sosok Bu Ratna yang duduk sendiri; ambient: tirai jendela bergoyang pelan oleh angin pagi, awan tipis melintas, daun pot bergerak lembut.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` / `stucco`), `floor` (`patches` + `sand`), `wood` (`woodV` tiang/pintu & `wood` bangku), `fabric` (tirai jendela & keset teras), `Foliage` & `GrassTuft`. Kartu `12 TAHUN`, tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `pulse-ripple`, `puppet-sway`
- **Shots:**
  1. Buka pada kartu lompatan waktu `12 TAHUN` berputar cepat (`snap` -> `settle`) di atas irisan atap teras.
  2. **`crane`** turun vertikal (2,0 dtk, f=64–124, dari `cy: 685` turun ke `cy: 890`, ~102 px/dtk, jatuh di kata "Rambutnya memutih, dan ia duduk sendiri di teras pagi Lebaran") turun dari atap ke bangku kayu tempat Bu Ratna duduk sendiri.
  3. Dorong ringan ke sosok Bu Ratna menoleh ke ujung gang saat suara ramai mulai terdengar (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 685, zoom: 1.18, ease: "snap" }, { at: 48, cx: 540, cy: 685, zoom: 1.22, ease: "settle" }, { at: 64, cx: 540, cy: 695, zoom: 1.22, ease: "glide" }, { at: 124, cx: 540, cy: 890, zoom: 1.28, ease: "settle" }, { at: 168, cx: 540, cy: 900, zoom: 1.34, ease: "glide" }, { at: 192, cx: 540, cy: 890, zoom: 1.30, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (overlay sapuan cahaya pagi Lebaran keemasan 36 frame, tidak memendekkan timeline) membawa penonton dari teras lengang ke gang ramai penuh bekas anak kos di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Payoff_TerasRamai` (Babak 5 — Gang Depan Ramai, Rantang Hangat & Tiga Termos Merah Baru)
- **Frame range:** `1248–1644` (est. 13,2 dtk termasuk `[Pause]` 0,4 dtk & buffer penutup 24 frame; 28 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:alley-lebaran-crowd`, `new:rantang-and-new-thermoses`, `new:three-red-thermoses-bench`, `kit:Figure(bu-ratna-old)`, `kit:Figure(alumni-lebaran)`
- **Cerita terbaca tanpa suara:** Cahaya matahari pagi Lebaran menerangi ujung gang saat belasan bekas anak kos berpakaian rapi masuk membawa rantang susun dan termos merah baru; kamera mundur mendarat menampilkan `3` termos merah baru berjejer mengilap di bangku kayu bersama rantang makanan di tengah teras yang penuh tamu hangat.
- **Composition intent:** Membayar tuntas seluruh janji visual hook secara hangat tanpa nasihat menggurui; ditutup dengan `land` bloom keemasan dan tahan frame payoff ~24 frame tanpa outro.
- **Focal point:** Ujung gang yang diterobos sinar matahari pagi dan barisan bekas anak kos menyerahkan rantang serta termos merah baru (paruh awal), lalu keseluruhan teras kayu keemasan dengan `3` termos merah baru berjejer di bangku di tengah keramaian tamu Lebaran (paruh akhir).
- **Environment and subject arrangement:** Set A (Gang Kampus & Teras Rumah Kos Bu Ratna Pagi Lebaran) dalam suasana `day` -> `gold`. Paruh awal (f=0–215): sinar matahari pagi menerobos ujung gang; belasan bekas anak kos yang kini dewasa mengenakan busana rapi Lebaran (krem, biru kehijauan, terakota) melangkah hangat memasuki halaman kos, menyalami Bu Ratna tua sambil menyerahkan rantang susun hangat dan kotak termos merah baru. Paruh akhir (f=215–396): kamera menarik mundur lebar dan mendarat (`land`) memperlihatkan keseluruhan teras rumah kos yang terang keemasan: di bangku kayu depan kini berjejer `3` termos merah baru yang mengilap mengepul tipis di samping rantang makanan, sementara Bu Ratna tua berdiri hangat di tengah bekas anak kosnya yang memenuhi teras; tahan gambar payoff selama 24+ frame.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit pagi Lebaran cerah keemasan dengan matahari pagi rendah dan awan lembut.
  2. `far-kampung-roofs` (`k: 5.5`): barisan atap rumah gang (`building-shell-basic`) dan pepohonan di ujung gang.
  3. `mid-alley-crowd` (`k: 2.2`): tembok pagar gang plester (`stucco`), pot tanaman (`Foliage`), dan barisan lanjutan bekas anak kos yang masih berjalan masuk dari gang.
  4. `kos-terrace-wall` (`k: 1.25`): dinding plester hangat rumah kos Bu Ratna (`plaster`), pintu dan tiang kayu terbuka lebar (`woodV`), jendela bertirai (`fabric`), dan hiasan ketupat pagi Lebaran.
  5. `actors-payoff` (`k: 1.0`): Bu Ratna tua berambut putih berdiri hangat di tengah bekas anak kosnya berbusana Lebaran rapi, dengan bangku kayu (`wood`) di depan memuat `3` termos merah baru mengepul dan rantang susun.
  6. `foreground` (`k: 0.64`): paving gang hangat (`stone` + `patches`), pot tanaman dekat (`Foliage`), rumput tepi pagar (`GrassTuft`), dan pantulan cahaya keemasan mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `day` -> `gold`; motivated light: sinar matahari pagi Lebaran menerobos ujung gang + pendar hangat teras kayu + `lightBeat` sweep keemasan pada f=58 saat barisan bekas anak kos memasuki halaman dan bloom keemasan (`land`) pada f=302 saat tiga termos merah baru tersorot di bangku di tengah teras yang ramai; ambient: debu pagi berkilau menembus cahaya gang, uap tipis naik dari termos baru, tirai dan daun pot bergoyang pelan, burung pagi melintas jauh.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` / `stucco`), `floor` (`stone` + `patches`), `wood` (`wood` bangku & `woodV` tiang/pintu teras), `fabric` (tirai jendela & keset teras), `Foliage` & `GrassTuft`. Tokoh, caption, badge, dan angka `3` tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Dorong lembut ke ujung gang yang ramai bermandikan cahaya pagi Lebaran (`settle`).
  2. Geser hangat (`settle`) menyorot bekas anak kos yang menyerahkan rantang susun dan menata tiga termos merah baru di bangku kayu.
  3. **`land`** dengan bloom keemasan (2,3 dtk, f=258–327, jatuh di kata "Tiga termos merah baru berjejer di bangku, dan terasnya selalu ramai saat Lebaran") mundur lebar membuka seluruh teras penuh tamu hangat, lalu tahan tenang 24+ frame di payoff (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 470, cy: 840, zoom: 1.30, ease: "glide" }, { at: 58, cx: 510, cy: 825, zoom: 1.38, ease: "settle" }, { at: 148, cx: 610, cy: 830, zoom: 1.26, ease: "settle" }, { at: 228, cx: 560, cy: 840, zoom: 1.22, ease: "glide" }, { at: 258, cx: 550, cy: 845, zoom: 1.20, ease: "glide" }, { at: 327, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 396, cx: 540, cy: 855, zoom: 1.0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Tidak ada (adegan terakhir; berhenti tenang pada gambar payoff selama 24+ frame tanpa outro atau ajakan follow).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit
1. **S01 -> S02:** Skala berubah dari *comparison* luar dua rumah kos di gang malam (pan horizontal lebar 285 px + `pull-back`) ke *split-screen* ruang dalam dapur jam `22.00` dan koridor kamar kos (`slow-push-in` + `whip` + `truck`); cahaya bergeser dari malam hujan (`night`) ke dapur hangat (`warm`), pendar penyerahan termos (`aha`), lalu pagar malam dingin (`cold`).
2. **S02 -> S03:** Skala menyempit dari interaksi empat tokoh di koridor ke *close-up* sunyi satu tokoh di depan `4` kamar kosong bergembok dan tiga termos pudar (`close-up-detail`, `focus-dive` + `dolly-zoom` dengan `roll` dan `drift`); suasana jatuh ke biru malam hujan temaram (`night`/`tension`).
3. **S03 -> S04:** Berpindah dari ruang teras malam lewat `iris` pada termos merah pudar ke kartu waktu besar `12 TAHUN` dan irisan vertikal rumah kos pagi Lebaran (`cutaway`, gerak `crane` turun vertikal dari atap ke bangku teras); tokoh menua berambut putih duduk sendiri di pagi lengang (`cold`/`day`).
4. **S04 -> S05:** Berpindah lewat `light-leak` pagi Lebaran dari teras sunyi ke gang depan yang ramai dan bentangan lebar teras rumah kos (`establishing-shot`, `land` mundur lebar); cahaya melonjak dari tenang (`cold`/`day`) ke pagi Lebaran keemasan (`gold`).

---

## Audio Plan (`channel-defaults.json` · Negeri Dongeng)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik dan payoff. SFX di tiap aksi fisik (`secondsPerCue <= 2` -> 30 cue terencana untuk ~54,8 detik, rata-rata ~1,83 dtk/cue). Loudness akhir ditargetkan `-14 LUFS` (`±1 LU`, true peak `<= -1 dB`).
- **Voiceover:** Edge-TTS `id-ID-ArdiNeural` dari teks bersih `.motion/script.md` bagian 3 (120 kata, ~54,8 detik total termasuk jeda penutup).
- **Music & ambient loops (volume `0.03–0.11`):**
  - `music-bed`: musik bed lembut reflektif sepanjang video (`0.18` di S01–S02, turun lembut `0.14` di S03 keraguan, naik hangat `0.22` di S05 payoff).
  - `loop-rain-alley` (S01, `0.05`): rintik hujan malam tipis di gang kampus dan suara malam tenang.
  - `loop-kitchen-warm` (S02, `0.04`): gemericik pelan rebusan air jahe di dapur kecil.
  - `loop-rain-night` (S03, `0.05`): hujan malam lebih deras di halaman teras dan dengung bohlam redup.
  - `loop-lebaran-morning` (S04 & S05, `0.05`): suasana pagi Lebaran cerah (kicau burung pagi jauh, angin lembut).
- **Planned SFX cues (30 cue, rata-rata ~1,83 dtk/cue):**
  - **S01 (6 cue):** `loop-rain-alley` (f=8, loop `0.05`), `keycard-beep` (f=36, accent `0.26`), `pan-whoosh-soft` (f=82, movement `0.15`), `thermos-set-wood` (f=148, accent `0.28`), `steam-hiss-soft` (f=198, movement `0.14`), `pullback-whoosh` (f=260, movement `0.15`).
  - **S02 (8 cue):** `transition-whoosh` (f=356, movement `0.15`), `loop-kitchen-warm` (f=362, loop `0.04`), `clock-tick-2200` (f=390, accent `0.26`), `kettle-pour-ginger` (f=444, movement `0.17`), `whip-whoosh` (f=504, movement `0.17`), `door-creak-open` (f=552, movement `0.16`), `thermos-handover-clink` (f=622, accent `0.29`), `fence-wind-cold` (f=722, movement `0.14`).
  - **S03 (4 cue):** `loop-rain-night` (f=802, loop `0.05`), `padlock-clink-metal` (f=848, accent `0.26`), `bench-creak-quiet` (f=922, accent `0.25`), `lamp-hum-dim` (f=988, loop `0.05`).
  - **S04 (6 cue):** `iris-whoosh` (f=1052, movement `0.16`), `clock-spin-fast` (f=1068, movement `0.18`), `time-card-ding` (f=1100, accent `0.31`), `crane-whoosh-soft` (f=1132, movement `0.15`), `loop-lebaran-morning` (f=1168, loop `0.05`), `terrace-breeze-soft` (f=1214, movement `0.14`).
  - **S05 (6 cue):** `light-leak-shimmer` (f=1248, movement `0.16`), `gate-open-warm` (f=1298, movement `0.17`), `footsteps-crowd-warm` (f=1352, movement `0.15`), `rantang-set-bench` (f=1422, accent `0.29`), `thermos-row-clink` (f=1508, accent `0.30`), `payoff-sparkle-warm` (f=1572, accent `0.26`).

---

## Motion & Timing
- **Frame rate:** `30` FPS
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.enter`, `motion.easing.steady`, `motion.easing.exit`, `motion.duration.*`) serta kurva `Cinema.tsx` (`glide`, `snap`, `whip`, `settle`).
- **Safe zones:** `1080x1920` (9:16), top `>= 220px`, bottom `>= 320px`, side `>= 40px`, caption `y ≈ 1344`.

## Sign-Off
- **Status:** APPROVED (Gate 4 — persetujuan pemilik)
- **Date:** 2027-01-02
