# Storyboard: Nasi Bungkus Karet Dua — Porsi Rahasia di Meja Warung Bu Marni

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `stage-2d` (`motion-kit/cinema/Cinema.tsx`, `DepthStage.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) `DepthStage` 5–6 bidang berjarak `k` (0,62–40) dengan bukaan jendela dapur dan lorong gang nyata, (2) tekstur halaman buku cerita aktif (`storybook-paper`, `paper: 0.4`, `line: 0.32`) pada meja kayu warung, plester dinding dapur, ubin semen, paving gang, tirai kain, dan karung beras, (3) jangkar properti kode karet gelang khas warung Indonesia — nasi bungkus kertas cokelat berkaret kuning melawan dua karet merah penuh telur yang berevolusi sepanjang lima babak, (4) busur cahaya subuh hangat beruap -> siang mendingin -> dapur malam bohlam redup -> sore tua sepi -> pagi keemasan saat etalase baru dan karung beras tiba.
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `NEGERI DONGENG` & judul cover), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga pada `y 250–1220` agar bebas dari caption dan badge atas.
- **Stand-in, label dunia, dan kostum:**
  - **Bu Marni (penjual nasi bungkus subuh, Indonesia, masa kini):** rig `Figure` mengenakan baju rumah hijau lembut (`color.prop.marniShirt`), bawahan gelap, dan celemek kain hangat (`color.prop.marniApron`) pada S01–S03; pada S04–S05 (15 tahun kemudian) rambut memutih (`color.prop.marniHairGray`), bahu agak melengkung saat menutup daun pintu kayu warungnya dengan tangan gemetar, lalu berdiri hangat di depan meja baru bersama bekas pelanggannya (disetujui pada Gate 3).
  - **Perantau muda / pekerja harian & anak kos (Indonesia, masa kini, S02):** rig `Figure` memakai kaus/kemeja santai biru-abu (`color.prop.migrantShirtA`) dan ransel (`color.prop.migrantBag`) berdiri menunduk menghitung koin receh di depan meja warung.
  - **Pedagang kios sebelah (Indonesia, masa kini, S02):** rig `Figure` berkaus cokelat hangat (`color.prop.neighborVendorShirt`) melirik heran dari pintu kios seberang gang.
  - **Bekas perantau dewasa (Indonesia, masa kini, S05):** rig `Figure` mengenakan kemeja kerja rapi (`color.prop.adultShirtA`, `color.prop.adultShirtB`) datang ramai-ramai membawa etalase kaca baru dan karung beras.
  - Label dunia di koordinat set: `04.00` (jam dinding dapur subuh), `5` (lima bungkus berkaret merah ganda), `BERAS NAIK` (catatan harga di dapur), `2` (sisa dua butir telur di keranjang), `15 TAHUN` (kartu lompatan waktu besar). Tidak ada tokoh sejarah nyata; seluruh tokoh adalah karakter komposit `kisah-hidup`.

---

## Ringkasan 5 Adegan (Estimasi 54,9 dtk / 1.647 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5.

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Kamera | Named Move | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_DuaTumpukan` | 1 | 0,0–11,5 | 0–345 | `comparison` | `parallax-2-5d` | `pull-back` | `day` (`warm`) |
| `S02_Rutinitas_SubuhMeja` | 2a–2b | 11,5–26,0 | 345–780 | `split-screen` | `slow-push-in` | `truck` | `day` -> `aha` -> `cold` (`warm`) |
| `S03_Keraguan_DapurRedup` | 3 | 26,0–34,0 | 780–1020 | `close-up-detail` | `focus-dive` | `dolly-zoom` | `night` -> `tension` (`night`) |
| `S04_Lompatan_PintuWarung` | 4 | 34,0–40,8 | 1020–1225 | `cutaway` | `parallax-2-5d` | `crane` | `cold` -> `night` (`night`) |
| `S05_Payoff_EtalaseBaru` | 5a–5b | 40,8–54,9 | 1225–1647 | `establishing-shot` | `parallax-2-5d` | `land` | `day` -> `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_DuaTumpukan` (Babak 1 — Kontras Dua Tumpukan Nasi Bungkus & Lompatan Waktu)
- **Frame range:** `0–345` (est. 11,5 dtk; 26 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:wooden-warung-counter`, `new:nasi-bungkus-yellow-stack`, `new:nasi-bungkus-double-red-egg`, `kit:Figure(bu-marni)`
- **Cerita terbaca tanpa suara:** Di meja kayu warung subuh, sisi kiri menampilkan tumpukan nasi bungkus kertas cokelat berikat satu karet kuning biasa; kamera bergeser lebar ke kanan menuju tumpukan berikat dua karet merah dengan satu sudut bungkusan sedikit terbuka memperlihatkan porsi nasi penuh dan telur utuh saat Bu Marni merapikannya, lalu kamera mundur membuka seluruh depan warung kayu hangat di gang subuh.
- **Composition intent:** Menciptakan kontras visual yang langsung terbaca dalam 3 detik pertama lewat kode warna karet gelang khas warung Indonesia. `CoverBadge` `NEGERI DONGENG` dan judul cover tampil sejak frame 0 di zona atas aman.
- **Focal point:** Tumpukan nasi bungkus berkaret kuning di kiri meja (`x ≈ 390, y ≈ 850`), lalu bergeser lebar ke tumpukan berkaret `2` merah penuh berisi telur dan tangan Bu Marni di kanan meja (`x ≈ 670, y ≈ 835`).
- **Environment and subject arrangement:** Set A (Depan Warung Kayu & Gang Subuh). Kamera mulai menyorot kiri meja kayu warung dengan tumpukan rapi nasi bungkus kertas cokelat berikat satu karet kuning, lalu pan horizontal lebar ke kanan ke tumpukan khusus berikat dua karet merah — satu bungkus terbuka sebagian memperlihatkan nasi putih mengepul dan telur utuh — sementara Bu Marni berdiri hangat di balik meja; di akhir adegan `pull-back` membuka seluruh fasad warung kayu dengan bohlam hangat di gang pagi.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit subuh cerah hangat dengan awan tipis melintas pelan.
  2. `far-kampung-roofs` (`k: 5.5`): siluet genteng rumah kampung, pepohonan jauh, dan kabel listrik gang.
  3. `mid-alley-stalls` (`k: 2.2`): dinding plester rumah tetangga dan kios seberang gang (`stucco`) di luar warung.
  4. `warung-facade-counter` (`k: 1.25`): fasad warung kayu Bu Marni (`building-shell-basic`, papan `woodV` + plester `plaster`) dengan jendela buka lebar, tirai kain (`fabric`), rak termos, dan meja saji kayu (`wood`).
  5. `actors` (`k: 1.0`): Bu Marni di balik meja merapikan tumpukan nasi bungkus berkaret kuning (kiri) dan berkaret `2` merah penuh berisi telur (kanan).
  6. `foreground` (`k: 0.64`): tepi paving gang (`stone` + `patches`), ujung bangku kayu depan warung (`wood`), pot tanaman dekat (`Foliage`), dan rumput tepi pagar (`GrassTuft`) mengisi sepertiga bawah 9:16 di luar pita caption (`y ≈ 1344`).
- **Lighting & ambient:** Mood `day`; motivated light: sinar pagi awal masuk dari ujung gang kanan atas + pendar bohlam kuning hangat di bawah atap warung + `lightBeat` sweep hangat pada f=155 saat tumpukan dua karet merah dan telur tersingkap; ambient: awan pagi melintas pelan, uap tipis naik dari termos dan nasi hangat, tirai pintu berkibar halus, daun pot bergoyang ringan.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` / `stucco`), `floor` (`stone` + `patches`), `wood` (`wood` meja & bangku, `woodV` dinding papan), `fabric` (tirai pintu & kain lap meja), `Foliage` & `GrassTuft`. Tokoh, nasi bungkus highlight, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `pulse-ripple`
- **Shots:**
  1. Buka pada tumpukan nasi bungkus kertas cokelat berkaret kuning di kiri meja warung (`glide` -> `settle`).
  2. Pan horizontal besar **280 px** (2,67 dtk, f=75–155, ~105 px/dtk, aman di bawah `maxPanSpeed: 120` dan melewati `minBigMovePan: 250`) dari `cx: 390` ke `cx: 670` menuju tumpukan dua karet merah penuh telur (`settle` -> `snap` ringan pada dua karet merah dan telur).
  3. **`pull-back`** (2,0 dtk, f=245–305, jatuh di kata "warungnya tak dibiarkan tutup") mundur membuka seluruh depan warung kayu hangat di gang subuh.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 390, cy: 855, zoom: 1.32, ease: "glide" }, { at: 75, cx: 390, cy: 845, zoom: 1.36, ease: "settle" }, { at: 155, cx: 670, cy: 835, zoom: 1.32, ease: "settle" }, { at: 205, cx: 655, cy: 825, zoom: 1.40, ease: "snap" }, { at: 245, cx: 630, cy: 835, zoom: 1.36, ease: "glide" }, { at: 305, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 345, cx: 540, cy: 850, zoom: 1.02, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade halus 14 frame menuju dapur subuh jam `04.00` di S02 (`reason`: berpindah dari meja depan warung ke dapur belakang tempat Bu Marni menyiapkan nasi subuh).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Rutinitas_SubuhMeja` (Babak 2 — Subuh Jam 04.00, Lima Bungkus Khusus & Menggeser ke Perantau)
- **Frame range:** `345–780` (est. 14,5 dtk; 33 kata)
- **archetypeId:** `split-screen` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:kitchen-wall-clock-0400`, `new:steaming-rice-pot`, `new:five-red-band-packets`, `new:coin-counting-drawer`, `kit:Figure(bu-marni)`, `kit:Figure(migrant-worker)`, `kit:Figure(neighbor-vendor)`
- **Cerita terbaca tanpa suara:** Di dapur subuh di bawah jam dinding `04.00`, panci nasi mengepulkan uap saat Bu Marni melipat kertas cokelat dan mengikat `2` karet merah pada `5` bungkus khusus; kamera berpindah ke depan meja warung saat seorang perantau muda beransel menghitung koin receh terlalu lama, Bu Marni menggeser bungkus berkaret dua merah ke tangannya (`"Ambil ini, Nak."`), lalu kamera menyamping ke laci uang kayu yang tipis sementara pedagang kios sebelah melirik heran.
- **Composition intent:** Memperlihatkan ketekunan hangat Bu Marni sejak subuh dan ketulusan menggeser bungkus khusus tanpa mempermalukan pembeli, lalu langsung mempertentangkannya dengan modal yang menipis di laci uang.
- **Focal point:** Jam dinding `04.00`, panci nasi beruap, dan `5` bungkus berkaret merah ganda (`x ≈ 500, y ≈ 810`) pada paruh pertama; lalu tangan perantau menghitung receh dan Bu Marni menggeser bungkus (`x ≈ 415, y ≈ 838`) bergerak menyamping ke laci uang tipis dan pedagang sebelah (`x ≈ 675, y ≈ 838`).
- **Environment and subject arrangement:** Paruh 1 (f=0–185, Set B Dapur Belakang): jam dinding menunjuk `04.00`, panci dandang aluminium mengepulkan uap lembut, Bu Marni menanak dan melilitkan `2` karet merah pada `5` bungkus khusus berjajar rapi. Paruh 2 (f=185–435, Set A Depan Warung): `whip` ke depan meja kayu saat perantau muda beransel menunduk menghitung koin receh di telapak tangan, Bu Marni menggeser satu bungkus berkaret dua merah (`"Ambil ini, Nak."`), lalu kamera melakukan `truck` menyamping ke laci uang kayu yang hanya berisi sedikit koin/lembaran tipis sementara pedagang kios sebelah di seberang gang melirik heran dan cahaya mulai mendingin (`cold`).
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit biru subuh di balik jendela dapur (paruh 1) berubah menjadi langit pagi ke siang agak redup di gang (paruh 2).
  2. `outside-alley` (`k: 3.5`): dinding rumah tetangga dan kios pedagang sebelah yang melirik heran dari seberang gang.
  3. `kitchen-and-warung-wall` (`k: 1.25`): dinding plester dapur (`room-module-basic`, `plaster` + papan `woodV`) dengan jam dinding `04.00` dan tirai pembatas (`fabric`) pada paruh 1, lalu rak warung depan dan meja kayu pada paruh 2.
  4. `actors-routine` (`k: 1.0`): panci nasi beruap dan Bu Marni mengikat `5` bungkus berkaret merah ganda (paruh 1), lalu perantau menghitung receh, Bu Marni menggeser bungkus, laci uang kayu tipis, dan pedagang sebelah (paruh 2).
  5. `foreground` (`k: 0.62`): tepi meja kayu depan kamera (`wood`), gulungan kertas pembungkus cokelat, kain lap (`fabric`), dan ubin semen bermotif `patches` mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `day` -> `aha` (saat `"Ambil ini, Nak."`) -> `cold` (saat modal menipis & pedagang sebelah heran); motivated light: bohlam kuning dapur subuh + cahaya biru jendela subuh + pendar hangat di sekitar bungkus yang digeser + `lightBeat` pulse hangat pada f=245 tepat saat `"Ambil ini, Nak."`; ambient: kepulan uap lembut dari panci nasi, jarum jam `04.00` berdetak, tirai dapur bergoyang ringan, kilau halus koin receh.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` meja & laci uang, `woodV` dinding), `fabric` (tirai pembatas dapur & kain lap). Tokoh, caption, badge, dan angka `04.00`/`5` tanpa tekstur.
- **cameraPreset:** `slow-push-in`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `staggered-cascade`
- **Shots:**
  1. Dorong halus ke jam dinding `04.00`, panci nasi beruap, dan `5` bungkus khusus yang diikat `2` karet merah (`settle`).
  2. Pindah cepat (`whip`, f=185) ke perantau menghitung koin receh di meja depan saat Bu Marni menggeser bungkus (`"Ambil ini, Nak."`).
  3. **`truck`** menyamping (2,33 dtk, f=255–325, pan **260 px** dari `cx: 415` ke `cx: 675`, ~111 px/dtk, jatuh di kata "Modalnya menipis, dan pedagang sebelah heran") menyorot laci uang kayu tipis hingga pedagang sebelah yang melirik heran (`settle`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 515, cy: 830, zoom: 1.18, ease: "glide" }, { at: 120, cx: 495, cy: 808, zoom: 1.38, ease: "settle" }, { at: 185, cx: 415, cy: 835, zoom: 1.28, ease: "whip" }, { at: 255, cx: 415, cy: 838, zoom: 1.24, ease: "glide" }, { at: 325, cx: 675, cy: 838, zoom: 1.26, ease: "settle" }, { at: 385, cx: 605, cy: 850, zoom: 1.12, ease: "glide" }, { at: 435, cx: 560, cy: 855, zoom: 1.08, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade lambat 18 frame menuju dapur malam redup S03 (`reason`: peralihan dari siang meredup ke malam sunyi ketika harga beras naik dan keraguan datang).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Keraguan_DapurRedup` (Babak 3 — Harga Beras Naik, Sisa Dua Telur & Karet Merah di Dapur Redup)
- **Frame range:** `780–1020` (est. 8,0 dtk; 18 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:price-note-egg-basket-two`, `new:hand-holding-red-bands`, `kit:Figure(bu-marni)`
- **Cerita terbaca tanpa suara:** Di dapur malam yang temaram di bawah satu bohlam redup, catatan kertas `BERAS NAIK` dan keranjang anyaman yang hanya menyisakan `2` butir telur tergeletak di meja kayu; Bu Marni duduk diam sambil menggenggam erat dua karet merah di tangannya dengan bahu letih.
- **Composition intent:** Titik paling hening dan berat dalam cerita: menahan fokus pada tangan Bu Marni yang menggenggam karet merah di depan sisa `2` telur sementara ruang dapur malam di belakangnya terasa menekan lewat `dolly-zoom`.
- **Focal point:** Catatan `BERAS NAIK` dan keranjang berisi `2` butir telur (`x ≈ 540, y ≈ 785`), lalu merapat ke Bu Marni dan dua karet merah di genggamannya (`x ≈ 540, y ≈ 848`).
- **Environment and subject arrangement:** Set B (Dapur Belakang Warung) pada malam sunyi (`night` -> `tension`). Di bawah sorot lingkaran bohlam redup, dinding menampilkan catatan kertas `BERAS NAIK`, sementara di meja kayu keranjang anyaman hanya menyisakan `2` butir telur cokelat; Bu Marni duduk sendiri menunduk sambil menggenggam dua karet merah di depan dada, ragu apakah esok masih sanggup meneruskan kebiasaannya.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit malam biru tua tanpa hitam pekat terlihat lewat jendela dapur berteralis kayu.
  2. `outside-alley-wall` (`k: 3.5`): siluet dinding tetangga dan daun malam di luar jendela yang membesar menekan saat `dolly-zoom`.
  3. `kitchen-wall-shelf` (`k: 1.25`): dinding plester dapur redup (`plaster` + `woodV`), rak bumbu sunyi, catatan kertas `BERAS NAIK`, dan tirai dapur diam (`fabric`).
  4. `actors-kitchen` (`k: 1.0`): meja dapur kayu (`wood`) dengan keranjang anyaman berisi sisa `2` butir telur (penanda `2`), serta Bu Marni duduk menggenggam erat `2` karet merah.
  5. `foreground` (`k: 0.62`): tepi meja persiapan dekat kamera (`wood`), tumpukan kertas pembungkus terlipat, kain lap (`fabric`), dan ubin dapur bermotif `patches` mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `night` -> `tension`; motivated light: bohlam kuning gantung redup di atas meja dapur + cahaya biru malam dingin dari jendela + `lightBeat` pulse redup-dingin pada f=135 saat kamera menahan dua karet merah di genggaman Bu Marni; ambient: debu halus melayang lambat di sorot bohlam, kedip tipis bohlam dapur, tirai dapur bergoyang nyaris tak terasa, serta `drift: 5` genggam tipis untuk rasa ragu.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` meja & kursi, `woodV` bingkai jendela), `fabric` (tirai dapur & kain lap). Tokoh, catatan `BERAS NAIK`, angka `2`, caption, dan badge tanpa tekstur.
- **cameraPreset:** `focus-dive`
- **objectMotionPresets:** `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Buka pada catatan `BERAS NAIK` dan keranjang berisi sisa `2` butir telur di meja dapur redup (`settle`, `roll: -2°`).
  2. **`dolly-zoom`** (2,1 dtk, f=100–163, `zoom` tetap `1.34` sementara `lens` naik `1.0 -> 1.44`, jatuh di kata "Ia menggenggam karet merah di dapur redup, ragu meneruskan") — Bu Marni dan karet merah di tangannya tetap seukuran sementara dinding dan jendela malam di belakang terasa menekan mendekat (`roll: -3°`).
  3. Tahan tenang pada dua karet merah yang tetap digenggam erat (`glide`, `roll: 0°`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 785, zoom: 1.12, lens: 1.0, roll: 0, ease: "glide" }, { at: 78, cx: 540, cy: 840, zoom: 1.34, lens: 1.0, roll: -2, ease: "settle" }, { at: 100, cx: 540, cy: 840, zoom: 1.34, lens: 1.0, roll: -2, ease: "glide" }, { at: 163, cx: 540, cy: 848, zoom: 1.34, lens: 1.44, roll: -3, ease: "settle" }, { at: 240, cx: 540, cy: 850, zoom: 1.38, lens: 1.30, roll: 0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.56]`, 18 frame) — lingkaran menutup tepat pada dua karet merah di genggaman Bu Marni menuju kartu lompatan waktu `15 TAHUN` di S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Lompatan_PintuWarung` (Babak 4 — Lompatan Waktu 15 Tahun & Menutup Pintu Kayu Warung)
- **Frame range:** `1020–1225` (est. 6,8 dtk; 14 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:time-leap-card-15y`, `new:weathered-warung-door`, `kit:Figure(bu-marni-old)`
- **Cerita terbaca tanpa suara:** Kartu waktu besar `15 TAHUN` tampil dengan jam dan pergantian matahari-bulan berputar cepat; kamera turun vertikal ke depan warung kayu yang mulai lapuk tempat Bu Marni yang kini berambut putih dengan tangan gemetar pelan mendorong daun pintu warungnya hingga hampir tertutup.
- **Composition intent:** Menandai lompatan waktu 15 tahun khas `kisah-hidup` dan menghadirkan keheningan perpisahan yang lembut sebelum kejutan hangat di pagi esoknya.
- **Focal point:** Kartu waktu besar `15 TAHUN` di bagian atas (`y ≈ 560`) selama ~1,8 detik awal, lalu Bu Marni berambut putih pelan mendorong daun pintu kayu lapuk (`x ≈ 540, y ≈ 890`).
- **Environment and subject arrangement:** Set A (Irisan Depan Warung Kayu) pada sore kelabu tenang (`cold` -> `night`). Di awal adegan, kartu lompatan waktu besar `15 TAHUN` tampil dengan jam serta matahari berganti bulan berputar cepat di atas atap warung. Kamera melakukan `crane` turun vertikal menuju depan warung yang kini sepi: meja kayu kosong, cat papan memudar, dan Bu Marni berambut putih dengan tangan sedikit gemetar pelan menutup daun pintu kayu warungnya.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit senja kelabu-biru tenang terlihat di atas atap dan sisi gang.
  2. `far-kampung-roofs` (`k: 5.5`): siluet genteng rumah kampung yang sunyi di kejauhan.
  3. `warung-cutaway-wall` (`k: 1.25`): irisan dinding papan lapuk dan plester warung (`woodV` + `plaster`), meja saji kosong, dan jendela bertirai diam (`fabric`).
  4. `actors-aged-warung` (`k: 1.0`): Bu Marni tua berambut putih berdiri dengan bahu melengkung pelan mendorong daun pintu kayu warung (`wood`) dengan tangan gemetar halus.
  5. `foreground` (`k: 0.64`): tepi paving gang (`stone` + `patches`), ujung bangku kayu kosong (`wood`), kain lap terlipat (`fabric`), dan daun kering kecil mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `cold` -> `night`; motivated light: cahaya senja biru dari ujung gang + pendar lampu dalam warung yang meredup di celah pintu + `lightBeat` flash dingin halus pada f=128 saat daun pintu hampir merapat; ambient: tirai jendela bergerak pelan oleh angin sore, debu tenang melayang lambat, getaran halus tangan Bu Marni di pegangan pintu.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`stone` + `patches`), `wood` (`woodV` dinding & `wood` daun pintu/bangku), `fabric` (tirai jendela & kain lap terlipat). Kartu `15 TAHUN`, tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `pulse-ripple`, `puppet-sway`
- **Shots:**
  1. Buka pada kartu lompatan waktu `15 TAHUN` berputar cepat (`snap` -> `settle`) di bagian atas irisan warung.
  2. **`crane`** turun vertikal (2,0 dtk, f=62–122, dari `cy: 680` turun ke `cy: 890`, ~105 px/dtk, jatuh di kata "Tangan Bu Marni gemetar, dan ia menutup pintu warung kayunya") turun dari atap ke Bu Marni tua dan daun pintu kayu.
  3. Dorong ringan tenang saat pintu hampir tertutup sebelum sapuan cahaya pagi masuk (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 680, zoom: 1.18, ease: "snap" }, { at: 46, cx: 540, cy: 680, zoom: 1.22, ease: "settle" }, { at: 62, cx: 540, cy: 690, zoom: 1.22, ease: "glide" }, { at: 122, cx: 540, cy: 890, zoom: 1.28, ease: "settle" }, { at: 175, cx: 540, cy: 900, zoom: 1.34, ease: "glide" }, { at: 205, cx: 540, cy: 890, zoom: 1.30, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (overlay sapuan cahaya pagi keemasan 36 frame, tidak memendekkan timeline) membawa penonton dari pintu warung yang hampir tertutup ke pagi ramai penuh cahaya di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Payoff_EtalaseBaru` (Babak 5 — Depan Warung Ramai, Etalase Baru, Karung Beras & Dua Karet Merah)
- **Frame range:** `1225–1647` (est. 14,1 dtk termasuk `[Pause]` 0,4 dtk & buffer penutup 24 frame; 29 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:alley-morning-alumni`, `new:glass-display-case-rice-sacks`, `new:two-red-bands-new-counter`, `kit:Figure(bu-marni-old)`, `kit:Figure(alumni-adult)`
- **Cerita terbaca tanpa suara:** Di pagi keemasan yang terang, depan warung mendadak ramai oleh bekas perantau yang kini berkemeja kerja rapi datang mengangkat etalase kaca bersih dan menurunkan karung-karung beras; di atas meja kayu baru di samping etalase kaca, dua karet merah kembali tergeletak rapi di dekat tumpukan nasi bungkus, lalu kamera mundur mendarat menampilkan Bu Marni berdiri hangat bersama mereka di warung yang kembali hidup.
- **Composition intent:** Membayar tuntas seluruh janji visual hook secara hangat tanpa satu kata nasihat pun; ditutup dengan `land` bloom keemasan pada meja baru dengan dua karet merah dan etalase kaca, lalu tahan frame payoff ~24 frame tanpa outro.
- **Focal point:** Barisan bekas perantau datang di depan gang membawa etalase kaca baru dan karung beras (paruh awal), lalu `2` karet merah diletakkan kembali di meja baru di samping etalase kaca bersama Bu Marni dan para bekas pelanggannya (paruh akhir).
- **Environment and subject arrangement:** Set A (Depan Warung & Gang Pagi Keemasan) dalam suasana `day` -> `gold`. Paruh awal (f=0–225): sinar matahari pagi menerobos gang; barisan pekerja dewasa berkemeja rapi — yang dulu menghitung receh di depan warung — berjalan ramai membawa etalase kaca bersih (`color.prop.glassCase`, `color.prop.glassFrame`) dan menumpuk karung beras (`color.prop.riceSack`) di samping pintu warung yang kini terbuka lebar. Paruh akhir (f=225–422): tangan meletakkan `2` karet merah kembali di atas meja kayu baru (`color.prop.woodNew`) di samping tumpukan nasi bungkus dan etalase kaca berkilau; kamera menarik mundur lebar dan mendarat (`land`) membuka seluruh warung keemasan yang ramai hangat bersama Bu Marni tua; tahan gambar payoff selama 24+ frame.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit pagi cerah keemasan dengan matahari rendah terlihat di ujung lorong gang.
  2. `far-kampung-roofs` (`k: 5.5`): barisan atap rumah kampung (`building-shell-basic`) di kejauhan gang.
  3. `outside-alley-crowd` (`k: 2.2`): dinding plester gang (`stucco`), pot tanaman (`Foliage`), dan barisan lanjutan bekas perantau di sepanjang gang.
  4. `warung-renewed-facade` (`k: 1.25`): warung Bu Marni yang terbuka terang (`plaster` + `woodV`), etalase kaca baru berkilau, tumpukan karung beras (`fabric`), dan meja kayu baru (`wood`) dengan tumpukan nasi bungkus serta `2` karet merah di atasnya.
  5. `actors-payoff` (`k: 1.0`): Bu Marni tua berambut putih berdiri hangat di tengah depan warung bersama bekas perantau dewasa berkemeja rapi yang menata etalase baru dan karung beras.
  6. `foreground` (`k: 0.64`): tepi paving gang (`stone` + `patches`), bangku kayu depan warung (`wood`), sudut karung beras dekat kamera (`fabric`), dan pot tanaman pagi (`Foliage`) mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `day` -> `gold`; motivated light: sinar matahari pagi menerobos gang kampung + pantulan cahaya hangat pada etalase kaca baru + `lightBeat` sweep keemasan pada f=65 saat barisan bekas perantau tiba di depan warung dan bloom keemasan (`land`) pada f=320 saat dua karet merah kembali di meja baru; ambient: debu cahaya pagi berkilau menembus gang, pantulan halus kaca etalase, daun pot bergoyang pelan, burung pagi melintas jauh.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` / `stucco`), `floor` (`stone` + `patches`), `wood` (`wood` meja baru & bangku, `woodV` dinding papan), `fabric` (karung beras & tirai pintu terbuka), `Foliage` & `GrassTuft`. Tokoh, kaca etalase berkilau, dua karet merah sorotan, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Dorong lembut ke depan warung dan lorong gang pagi yang mendadak ramai oleh bekas perantau membawa etalase kaca baru dan karung beras (`settle`).
  2. Geser hangat (`settle`) mengikuti etalase kaca yang diletakkan di depan warung dan tangan yang menaruh kembali `2` karet merah di atas meja baru.
  3. **`land`** dengan bloom keemasan (2,3 dtk, f=280–349, jatuh di kata "Dua karet merah kembali di meja, dan warungnya tak dibiarkan tutup") mundur lebar membuka seluruh warung hangat bersama Bu Marni, lalu tahan tenang 24+ frame di payoff (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 470, cy: 840, zoom: 1.32, ease: "glide" }, { at: 65, cx: 510, cy: 825, zoom: 1.40, ease: "settle" }, { at: 155, cx: 610, cy: 830, zoom: 1.26, ease: "settle" }, { at: 240, cx: 560, cy: 840, zoom: 1.22, ease: "glide" }, { at: 280, cx: 550, cy: 845, zoom: 1.20, ease: "glide" }, { at: 349, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 422, cx: 540, cy: 855, zoom: 1.0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Tidak ada (adegan terakhir; berhenti tenang pada gambar payoff selama 24+ frame tanpa outro atau ajakan follow).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit
1. **S01 -> S02:** Skala berubah dari *comparison* depan meja warung subuh (pan horizontal lebar 280 px + `pull-back`) ke *split-screen* dapur subuh jam `04.00` dan meja pelayanan perantau (`slow-push-in` + `whip` + `truck` 260 px); cahaya bergeser dari pagi hangat (`day`) ke pendar hangat saat menggeser bungkus (`aha`) lalu siang mendingin (`cold`).
2. **S02 -> S03:** Skala menyempit dari interaksi depan warung ke *close-up* sunyi satu tokoh di dapur malam dengan catatan `BERAS NAIK` dan keranjang berisi `2` butir telur (`close-up-detail`, `focus-dive` + `dolly-zoom` dengan `roll` dan `drift`); suasana jatuh ke biru malam dapur redup (`night`/`tension`).
3. **S03 -> S04:** Berpindah dari dapur malam lewat `iris` pada dua karet merah menuju kartu waktu besar `15 TAHUN` dan irisan vertikal warung (`cutaway`, gerak `crane` turun vertikal dari atap ke Bu Marni tua menutup pintu kayu); tokoh menua berambut putih di senja kelabu (`cold`/`night`).
4. **S04 -> S05:** Berpindah lewat `light-leak` pagi dari pintu warung hampir tertutup ke lorong gang ramai dan bentangan luas warung baru (`establishing-shot`, `land` mundur lebar); cahaya melonjak dari kelabu malam (`night`) ke pagi keemasan (`day` -> `gold`) pada etalase kaca dan dua karet merah di meja baru.

---

## Audio Plan (`channel-defaults.json` · Negeri Dongeng)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik dan payoff. SFX di tiap aksi fisik (`secondsPerCue <= 2` -> 30 cue terencana untuk ~54,9 detik, rata-rata ~1,83 dtk/cue). Loudness akhir ditargetkan `-14 LUFS` (`±1 LU`, true peak `<= -1 dB`).
- **Voiceover:** Edge-TTS `id-ID-ArdiNeural` dari teks bersih `.motion/script.md` bagian 3 (120 kata, ~54,9 detik total termasuk jeda penutup).
- **Music & ambient loops (volume `0.03–0.11`):**
  - `music-bed`: musik bed lembut reflektif sepanjang video (`0.18` di S01–S02, turun lembut `0.14` di S03 keraguan, naik hangat `0.22` di S05 payoff).
  - `loop-dawn-warung` (S01, `0.05`): suasana gang dan warung subuh lembut.
  - `loop-kitchen-steam` (S02, `0.05`): desis lembut uap panci nasi dapur subuh.
  - `loop-night-kitchen` (S03, `0.04`): keheningan dapur malam dengan dengung bohlam tipis.
  - `loop-quiet-dusk` (S04, `0.04`): keheningan sore kelabu di depan warung sepi.
  - `loop-morning-glow` (S05, `0.05`): pagi cerah hangat di gang kampung.
- **Planned SFX cues (30 cue, rata-rata ~1,83 dtk/cue):**
  - **S01 (6 cue):** `loop-dawn-warung` (f=8, loop `0.05`), `paper-wrap-soft` (f=36, accent `0.26`), `pan-whoosh-soft` (f=84, movement `0.15`), `rubber-band-snap` (f=145, accent `0.29`), `packet-place-wood` (f=195, accent `0.27`), `pullback-whoosh` (f=255, movement `0.15`).
  - **S02 (8 cue):** `transition-whoosh` (f=348, movement `0.15`), `loop-kitchen-steam` (f=354, loop `0.05`), `clock-tick-0400` (f=382, accent `0.26`), `pot-lid-clink` (f=425, accent `0.27`), `rubber-band-five` (f=472, accent `0.29`), `whip-whoosh` (f=530, movement `0.17`), `coin-clink-palm` (f=578, accent `0.28`), `packet-slide-wood` (f=638, movement `0.16`).
  - **S03 (4 cue):** `loop-night-kitchen` (f=785, loop `0.04`), `paper-note-rustle` (f=830, accent `0.25`), `egg-basket-tap` (f=888, accent `0.26`), `rubber-stretch-quiet` (f=950, movement `0.14`).
  - **S04 (6 cue):** `iris-whoosh` (f=1018, movement `0.16`), `clock-spin-fast` (f=1032, movement `0.18`), `time-card-ding` (f=1062, accent `0.31`), `loop-quiet-dusk` (f=1095, loop `0.04`), `wood-door-creak` (f=1142, movement `0.16`), `door-latch-soft` (f=1190, accent `0.25`).
  - **S05 (6 cue):** `light-leak-shimmer` (f=1225, movement `0.16`), `loop-morning-glow` (f=1240, loop `0.05`), `footsteps-crowd-warm` (f=1292, movement `0.16`), `glass-case-place` (f=1395, accent `0.29`), `rice-sack-thud` (f=1495, accent `0.30`), `payoff-sparkle-warm` (f=1572, accent `0.28`).

---

## Motion & Timing
- **Frame rate:** `30` FPS
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.enter`, `motion.easing.steady`, `motion.easing.exit`, `motion.duration.*`) serta kurva `Cinema.tsx` (`glide`, `snap`, `whip`, `settle`).
- **Safe zones:** `1080x1920` (9:16), top `>= 220px`, bottom `>= 320px`, side `>= 40px`, caption `y ≈ 1344`.

## Sign-Off
- **Status:** APPROVED (Gate 4 — persetujuan pemilik)
- **Date:** 2026-12-30
