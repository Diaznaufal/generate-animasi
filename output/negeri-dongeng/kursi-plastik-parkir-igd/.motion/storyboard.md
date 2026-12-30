# Storyboard: Kursi Plastik Parkir IGD — Enam Kursi Merah di Depan Pos Pak Soleh

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `stage-2d` (`motion-kit/cinema/Cinema.tsx`, `DepthStage.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) `DepthStage` 5–6 bidang berjarak `k` (0,60–40) dengan pelataran parkir terbuka menghadap gedung IGD, jendela kaca pos parkir kayu, dan jendela lebar ruang rawat inap, (2) tekstur halaman buku cerita aktif (`storybook-paper`, `paper: 0.4`, `line: 0.32`) pada dinding plester, trotoar batu, pos parkir kayu, tirai ruang rawat, dan pepohonan halaman, (3) jangkar properti enam kursi plastik merah dan termos air panas yang berevolusi di lima babak, (4) busur cahaya malam pelataran IGD melawan bohlam kuning pos kayu -> gerimis dingin pukul tiga dini hari -> pagi tenang hingga sinar keemasan penuh di ruang rawat inap.
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `NEGERI DONGENG` & judul cover), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga pada `y 250–1220` agar bebas dari caption dan badge atas.
- **Stand-in, label dunia, dan kostum:**
  - **Pak Soleh (petugas parkir shift malam depan IGD, Indonesia, masa kini):** rig `Figure` mengenakan kemeja kerja sederhana (`color.prop.solehShirt`), rompi parkir oranye pudar (`color.prop.solehVest`), dan celana gelap (`color.prop.darkTrousers`) pada S01–S03; pada S04–S05 (15 tahun kemudian) rambut memutih (`color.prop.solehHairGray`) mengenakan baju pasien sederhana (`color.prop.patientShirt`) bersandar tenang di ranjang ruang rawat (disetujui pada Gate 3).
  - **Petugas pos parkir pertama (petugas parkir, Indonesia, masa kini, S01):** rig `Figure` berkemeja kerja abu-biru sederhana (`color.prop.guardOther`) bekerja normal menjaga palang besi di pos sebelah.
  - **Ibu pasien & anak kecil (keluarga pasien IGD, Indonesia, masa kini, S02 & kilas S05):** rig `Figure` berjaket kain hangat (`color.prop.motherJacket`) bersama anak kecil berkaus hangat (`color.prop.childShirt`) duduk di kursi plastik merah.
  - **Ayah pasien (keluarga pasien IGD, Indonesia, masa kini, S02):** rig `Figure` berkemeja kasual (`color.prop.fatherShirt`) memegang kantong obat apotek (`color.prop.medicineBag`) saat Pak Soleh menolak pelan ongkos parkirnya.
  - **Perawat jaga muda (perawat rumah sakit, Indonesia, masa kini, S05):** rig `Figure` berseragam perawat putih-biru lembut rapi (`color.prop.nurseUniform`) membawa termos air hangat.
  - **Warga pengunjung (bekas keluarga pasien IGD, Indonesia, masa kini, S05):** rig `Figure` berpakaian harian Indonesia hangat datang bergantian membawa buah dan minuman hangat.
  - Label dunia di koordinat set: papan lampu `IGD` di gedung jauh, `POS 1`, `POS 2` pada dua pos parkir malam, jam dinding `02.00` di dalam pos kayu, dan kartu lompatan waktu besar `15 TAHUN`. Tidak ada tokoh sejarah nyata; seluruh tokoh adalah karakter komposit `kisah-hidup`.

---

## Ringkasan 5 Adegan (Estimasi 54,8 dtk / 1.644 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5.

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Kamera | Named Move | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_DuaPos` | 1 | 0,0–12,5 | 0–375 | `comparison` | `parallax-2-5d` | `pull-back` | `night` -> `warm` (`night`) |
| `S02_Rutinitas_JamDua` | 2a–2b | 12,5–26,8 | 375–804 | `split-screen` | `slow-push-in` | `truck` | `night` -> `aha` -> `cold` (`warm`) |
| `S03_Keraguan_Gerimis` | 3 | 26,8–34,2 | 804–1026 | `close-up-detail` | `focus-dive` | `dolly-zoom` | `night` -> `tension` (`night`) |
| `S04_Lompatan_RuangRawat` | 4 | 34,2–41,2 | 1026–1236 | `cutaway` | `parallax-2-5d` | `crane` | `cold` -> `day` (`night`) |
| `S05_Payoff_KursiTerisi` | 5a–5b | 41,2–54,8 | 1236–1644 | `establishing-shot` | `parallax-2-5d` | `land` | `day` -> `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_DuaPos` (Babak 1 — Kontras Pos Palang Biasa vs Enam Kursi Merah & Termos Pak Soleh)
- **Frame range:** `0–375` (est. 12,5 dtk; 28 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:pos-one-barrier-booth`, `new:pos-soleh-six-red-chairs-thermos`, `kit:Figure(pak-soleh)`, `kit:Figure(guard-one)`
- **Cerita terbaca tanpa suara:** Di pelataran parkir depan gedung berpapan lampu `IGD` pada malam hari, sisi kiri menampilkan `POS 1` dengan petugas menaik-turunkan palang besi bergaris merah-putih; kamera bergeser lebar ke `POS 2` tempat Pak Soleh berrompi parkir oranye menata `6` kursi plastik merah berjajar dan menaruh termos air panas di bawah bohlam kuning hangat, lalu kamera mundur membuka seluruh pelataran malam.
- **Composition intent:** Menciptakan kontras visual langsung dalam 3 detik pertama antara pos palang parkir biasa yang dingin dan pos kayu Pak Soleh yang hangat dengan enam kursi plastik merah dan termos air panas. `CoverBadge` `NEGERI DONGENG` dan judul cover tampil sejak frame 0 di zona atas aman.
- **Focal point:** Palang besi merah-putih dan loket `POS 1` (`x ≈ 385, y ≈ 845`), lalu bergeser lebar ke deretan enam kursi plastik merah dan termos air panas di depan pos kayu Pak Soleh (`x ≈ 675, y ≈ 830`).
- **Environment and subject arrangement:** Set A (Pelataran Parkir Depan IGD & Dua Pos Malam). Kamera dibuka pada pos kiri dengan palang besi turun-naik dan petugas menjaga karcis secara rutin, lalu pan horizontal lebar ke kanan ke pos kayu Pak Soleh yang diterangi bohlam kuning hangat dengan `6` kursi plastik merah berjajar rapi, meja kayu kecil, termos air panas, dan tumpukan gelas kertas; di akhir adegan `pull-back` mundur membuka pelataran malam dengan gedung `IGD` berpendar di latar jauh.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-night-sky` (`k: 40`): langit malam biru dalam tanpa hitam pekat dengan awan tipis melintas pelan.
  2. `hospital-igd-facade` (`k: 5.0`): gedung depan rumah sakit daerah (`building-shell-basic`) dengan jendela bercahaya, kanopi pintu masuk, papan lampu merah-hangat `IGD`, dan pepohonan halaman (`Foliage`).
  3. `parking-yard-wall` (`k: 2.0`): tembok pagar pelataran berplester (`plaster` / `stucco`), tiang lampu pelataran, dan rambu keluar parkir.
  4. `two-booths-props` (`k: 1.25`): `POS 1` berpalang besi merah-putih di kiri; pos kayu kecil Pak Soleh (`wood`, `woodV`) di kanan dengan `6` kursi plastik merah berjajar dan meja kecil berisi termos air panas serta gelas kertas.
  5. `actors-parking` (`k: 1.0`): petugas pos pertama menjaga palang besi di kiri; Pak Soleh berrompi parkir oranye merapikan barisan enam kursi merah dan memeriksa termos panas di kanan.
  6. `foreground` (`k: 0.62`): pita aspal dan tepi trotoar beton bertekstur `stone` + `patches`, marka kuning pudar, dan ujung bangku trotoar mengisi sepertiga bawah 9:16 di luar pita caption (`y ≈ 1344`).
- **Lighting & ambient:** Mood `night` -> `warm`; motivated light: papan lampu `IGD` dan tiang lampu pelataran di kejauhan + kerucut bohlam kuning hangat di atas pos kayu Pak Soleh + `lightBeat` sweep hangat pada f=160 saat enam kursi plastik merah dan termos panas tersingkap penuh; ambient: pendar lembut papan `IGD`, serangga malam melayang pelan di sekitar bohlam pos, uap tipis di atas termos, daun pohon bergoyang halus di latar belakang.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` / `stucco` gedung & pagar), `floor` (`patches` + `stone` aspal & trotoar), `wood` (`wood` & `woodV` pos parkir kayu & meja termos), `fabric` (tirai kecil jendela pos), `Foliage`. Tokoh, tulisan `IGD`, `POS 1`/`POS 2`, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `pulse-ripple`
- **Shots:**
  1. Buka pada `POS 1` dan palang besi merah-putih bergerak naik-turun di bawah lampu dingin (`glide` -> `settle`).
  2. Pan horizontal besar **290 px** (2,67 dtk, f=80–160, ~109 px/dtk, aman di bawah `maxPanSpeed: 120` dan melewati `minBigMovePan: 250`) dari `cx: 385` ke `cx: 675` menuju pos kayu Pak Soleh, enam kursi merah, dan termos panas (`settle` -> `snap` ringan pada termos dan kursi).
  3. **`pull-back`** (2,0 dtk, f=265–325, jatuh di kata "kursi samping ranjangnya tak pernah kosong") mundur membuka seluruh pelataran parkir malam menghadap gedung `IGD`.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 385, cy: 845, zoom: 1.32, ease: "glide" }, { at: 80, cx: 385, cy: 840, zoom: 1.36, ease: "settle" }, { at: 160, cx: 675, cy: 830, zoom: 1.32, ease: "settle" }, { at: 215, cx: 660, cy: 824, zoom: 1.40, ease: "snap" }, { at: 265, cx: 630, cy: 834, zoom: 1.36, ease: "glide" }, { at: 325, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 375, cx: 540, cy: 852, zoom: 1.02, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade halus 14 frame menuju dalam dan depan pos parkir kayu jam `02.00` pagi di S02 (`reason`: masuk dari perbandingan pelataran luas ke rutinitas malam Pak Soleh di pos kayunya).
- **tokenOverrides:** `lightStates.night`

---

### Scene 02: `S02_Rutinitas_JamDua` (Babak 2 — Jam `02.00` Menata Kursi di Trotoar, Menuang Air Hangat & Mengikhlaskan Ongkos Parkir)
- **Frame range:** `375–804` (est. 14,3 dtk; 31 kata)
- **archetypeId:** `split-screen` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:wall-clock-0200`, `new:red-chairs-thermos-pour`, `new:pharmacy-bag-ticket-hand`, `kit:Figure(pak-soleh)`, `kit:Figure(mother-igd)`, `kit:Figure(small-child)`, `kit:Figure(father-igd)`
- **Cerita terbaca tanpa suara:** Di bawah jam dinding pos yang menunjuk `02.00`, Pak Soleh mengangkat kursi plastik merah ke trotoar dan mempersilakan seorang ibu berjaket tipis bersama anak kecilnya duduk (`"Duduk sini, Bu."`); kamera berpindah ke deretan kursi saat ia menuang air hangat mengepul dari termos ke gelas kertas, lalu menyamping ke tepi pelataran saat Pak Soleh mengangkat tangan menolak pelan uang parkir dari ayah pasien yang memegang kantong obat apotek dan dompet tipis.
- **Composition intent:** Menampilkan tindakan nyata Pak Soleh yang hangat dan diam-diam meringankan beban keluarga penunggu IGD, diiringi pengorbanan penghasilan parkir yang terlihat jelas.
- **Focal point:** Jam dinding `02.00` dan Pak Soleh menaruh kursi merah untuk ibu dan anak kecil (`x ≈ 495, y ≈ 812`) pada paruh pertama; lalu tuangan termos air hangat ke gelas kertas (`x ≈ 415, y ≈ 838`) menyamping ke tangan Pak Soleh menolak lembut uang parkir ayah pasien berkantong obat (`x ≈ 675, y ≈ 838`).
- **Environment and subject arrangement:** Paruh 1 (f=0–190, Set B Dalam & Depan Pos Kayu): jam dinding pos menunjuk `02.00`, cahaya bohlam kuning hangat menyinari pintu pos saat Pak Soleh mengangkat kursi plastik merah ke trotoar dan mempersilakan ibu berjaket tipis bersama anak kecil yang lelah untuk duduk. Paruh 2 (f=190–429, Set A Pelataran Parkir): `whip` ke sisi meja termos saat Pak Soleh menuang air hangat mengepul ke gelas kertas untuk ibu dan anak kecil; lalu kamera `truck` menyamping ke tepi pelataran saat seorang ayah pasien memegang kantong obat apotek menyodorkan uang parkir dan Pak Soleh mengangkat tangan menolaknya dengan lembut di bawah cahaya pelataran yang terasa dingin (`cold`).
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-night-sky` (`k: 40`): langit malam pukul `02.00` biru gelap di balik pintu dan jendela pos.
  2. `distant-igd-glow` (`k: 4.2`): pendar jauh kanopi dan papan lampu `IGD` beserta pepohonan halaman (`Foliage`).
  3. `booth-interior-wall` (`k: 1.3`): dinding papan kayu pos (`room-module-basic`, `woodV` + `plaster`), jam dinding `02.00`, tirai kecil jendela (`fabric`), dan pagar pelataran pada paruh 2.
  4. `actors-routine` (`k: 1.0`): Pak Soleh menata kursi plastik merah untuk ibu & anak kecil (paruh 1); menuang air hangat dari termos ke gelas kertas lalu menolak pelan uang parkir ayah pasien berkantong obat (paruh 2).
  5. `foreground` (`k: 0.60`): tepi meja loket kayu (`wood`), bundel karcis parkir, tepi trotoar batu (`stone`), dan lantai semen pos (`patches`) mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `night` -> `aha` (saat `"Duduk sini, Bu."` dan air hangat mengepul dituangkan) -> `cold` (saat ayah memegang kantong obat dan Pak Soleh mengikhlaskan ongkos parkir); motivated light: bohlam kuning hangat di ambang pos + pendar jauh lampu `IGD` + `lightBeat` pulse hangat pada f=138 saat ibu dan anak kecil duduk menerima gelas hangat; ambient: jarum jam `02.00` berdetak, uap tipis naik dari gelas kertas, tirai kecil pos berayun pelan, lampu tiang pelataran berkilau lembut.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` & `woodV`), `floor` (`patches` + `stone`), `wood` (`wood` meja & kusen), `fabric` (tirai jendela pos). Tokoh, caption, badge, dan angka `02.00` tanpa tekstur.
- **cameraPreset:** `slow-push-in`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `staggered-cascade`
- **Shots:**
  1. Dorong halus ke jam dinding `02.00` dan Pak Soleh menata kursi merah mempersilakan ibu & anak kecil duduk (`settle`).
  2. Pindah cepat (`whip`, f=190) ke meja termos saat air hangat dituangkan ke gelas kertas mengepul.
  3. **`truck`** menyamping (2,33 dtk, f=260–330, pan **260 px** dari `cx: 415` ke `cx: 675`, ~111 px/dtk, jatuh di kata "mengikhlaskan ongkos parkir saat uang mereka habis menebus obat") dari gelas hangat menuju ayah pasien berkantong obat dan tangan Pak Soleh menolak pelan uang parkir (`settle`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 515, cy: 830, zoom: 1.18, ease: "glide" }, { at: 112, cx: 495, cy: 812, zoom: 1.38, ease: "settle" }, { at: 190, cx: 415, cy: 836, zoom: 1.28, ease: "whip" }, { at: 260, cx: 415, cy: 838, zoom: 1.24, ease: "glide" }, { at: 330, cx: 675, cy: 838, zoom: 1.26, ease: "settle" }, { at: 385, cx: 600, cy: 850, zoom: 1.12, ease: "glide" }, { at: 429, cx: 560, cy: 854, zoom: 1.08, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade lambat 18 frame menuju malam gerimis sunyi di dalam pos parkir S03 (`reason`: peralihan dari kesibukan malam membantu keluarga pasien ke keheningan gerimis dini hari saat pelataran sepi).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Keraguan_Gerimis` (Babak 3 — Malam Gerimis, Rompi Basah, Satu Kursi Retak & Laci Receh Tipis)
- **Frame range:** `804–1026` (est. 7,4 dtk; 16 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:wet-vest-cracked-chair-rain`, `new:thin-coin-drawer-booth`, `kit:Figure(pak-soleh)`
- **Cerita terbaca tanpa suara:** Di dalam pos kayu saat gerimis dini hari, rompi parkir Pak Soleh yang basah menggantung di paku dinding sementara di balik jendela basah terlihat `1` kursi plastik merah yang sandarannya retak; Pak Soleh duduk sendiri di bawah satu bohlam redup menatap laci kayu terbuka yang hanya berisi sedikit uang receh tipis dengan bahu lunglai.
- **Composition intent:** Titik paling sunyi dan ragu dalam cerita: menahan fokus pada Pak Soleh dan laci receh tipis sementara dinding pos sempit dan jendela gerimis di belakang menekan lewat `dolly-zoom`.
- **Focal point:** Rompi parkir basah dan satu kursi plastik merah retak di balik jendela gerimis (`x ≈ 540, y ≈ 790`), lalu merapat ke Pak Soleh menatap laci uang receh tipis (`x ≈ 540, y ≈ 845`).
- **Environment and subject arrangement:** Set B (Dalam & Depan Pos Parkir Kayu Pak Soleh) pada dini hari gerimis (`night` -> `tension`). Pelataran luar sepi diguyur gerimis miring di bawah tiang lampu; di dalam pos kayu sempit, rompi parkir oranye basah menggantung di paku menetes pelan, di luar jendela kaca tampak `1` kursi plastik merah retak (`color.prop.chairCrack`), dan Pak Soleh duduk diam menatap laci kayu terbuka berisi beberapa koin dan lembar receh tipis (`color.prop.coinSilver`, `color.prop.smallNote`).
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-night-sky` (`k: 40`): langit malam hujan biru gelap tanpa hitam pekat di luar jendela pos.
  2. `distant-igd-glow` (`k: 4.2`): pendar jauh kanopi `IGD` dan pohon basah yang membesar menekan saat `dolly-zoom`.
  3. `booth-interior-wall` (`k: 1.3`): dinding papan kayu pos redup (`woodV` + `plaster`), rompi basah di paku, jendela kaca bertetesan air menampakkan `1` kursi plastik merah retak di luar, serta tirai kecil diam (`fabric`).
  4. `actors-booth` (`k: 1.0`): meja loket kayu (`wood`) dengan laci terbuka berisi receh tipis dan Pak Soleh duduk sunyi menunduk ragu.
  5. `foreground` (`k: 0.60`): tepi meja kayu dekat kamera (`wood`), potongan karcis parkir, gelas kertas kosong, dan lantai semen pos (`patches`) mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `night` -> `tension`; motivated light: satu kerucut bohlam redup menggantung di dalam pos di atas laci kayu + pantulan biru dingin hujan dari jendela kaca + `lightBeat` pulse redup-dingin pada f=124 saat Pak Soleh menatap laci receh tipis; ambient: garis gerimis miring di luar jendela, tetesan air dari rompi basah, kedip halus bohlam pos, serta `drift: 5` genggam tipis untuk rasa ragu.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` & `woodV`), `floor` (`patches` + `stone`), `wood` (`wood` meja & laci), `fabric` (tirai kecil pos). Tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `focus-dive`
- **objectMotionPresets:** `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Buka pada rompi basah yang menetes dan `1` kursi plastik merah retak di balik jendela gerimis (`settle`, `roll: -2°`).
  2. **`dolly-zoom`** (2,0 dtk, f=90–150, `zoom` tetap `1.34` sementara `lens` naik `1.0 -> 1.44`, jatuh di kata "Ia menatap laci receh tipis, ragu meneruskan") — Pak Soleh tetap seukuran sementara dinding pos kayu dan jendela hujan di belakang menekan mendekat (`roll: -3°`).
  3. Tahan tenang pada Pak Soleh di depan laci receh dan kursi merah di balik kaca sebelum iris menutup (`glide`, `roll: 0°`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 790, zoom: 1.12, lens: 1.0, roll: 0, ease: "glide" }, { at: 70, cx: 540, cy: 840, zoom: 1.34, lens: 1.0, roll: -2, ease: "settle" }, { at: 90, cx: 540, cy: 840, zoom: 1.34, lens: 1.0, roll: -2, ease: "glide" }, { at: 150, cx: 540, cy: 846, zoom: 1.34, lens: 1.44, roll: -3, ease: "settle" }, { at: 222, cx: 540, cy: 848, zoom: 1.38, lens: 1.30, roll: 0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.52]`, 18 frame) — lingkaran menutup tepat pada Pak Soleh dan laci pos parkir menuju kartu lompatan waktu `15 TAHUN` di S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Lompatan_RuangRawat` (Babak 4 — Kartu `15 TAHUN` & Pak Soleh Berambut Putih Dirawat Sendirian)
- **Frame range:** `1026–1236` (est. 7,0 dtk; 15 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:time-leap-card-15y`, `new:hospital-ward-bed-empty-chair`, `kit:Figure(pak-soleh-old)`
- **Cerita terbaca tanpa suara:** Kartu lompatan waktu besar `15 TAHUN` berputar cepat dengan jarum jam dan pergantian malam ke pagi; kamera turun vertikal ke ruang rawat inap yang tenang dan bersih tempat Pak Soleh yang kini berambut putih bersandar tenang sendirian di ranjang dengan kursi tamu di samping ranjangnya masih kosong.
- **Composition intent:** Menandai lompatan waktu 15 tahun khas `kisah-hidup` dan membalik keadaan Pak Soleh dari penjaga luar rumah sakit menjadi pasien tua sendirian di sebelah kursi tamu yang kosong.
- **Focal point:** Kartu waktu besar `15 TAHUN` di bagian atas (`y ≈ 560`) selama ~1,8 detik awal, lalu Pak Soleh berambut putih di ranjang rawat bersanding kursi tamu kosong (`x ≈ 540, y ≈ 885`).
- **Environment and subject arrangement:** Set C (Irisan Ruang Rawat Inap Rumah Sakit) pada pagi sejuk menuju tenang (`cold` -> `day`). Di awal adegan, kartu lompatan waktu besar `15 TAHUN` tampil dengan jarum jam serta pergantian bulan-matahari di bagian atas ruang. Kamera melakukan `crane` turun vertikal masuk ke ruang rawat inap yang bersih dan terang tanpa darah atau alat medis menyeramkan: Pak Soleh kini berambut putih (`color.prop.solehHairGray`) berbaju pasien lembut bersandar tenang di bantal, sementara kursi tamu kayu di samping ranjangnya (`color.prop.visitorChair`) masih kosong melompong.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-morning-sky` (`k: 40`): langit pagi sejuk beranjak cerah di balik jendela lebar ruang rawat.
  2. `outside-trees-yard` (`k: 5.2`): pepohonan rindang halaman rumah sakit (`Foliage`).
  3. `ward-back-wall` (`k: 2.0`): dinding plester ruang rawat yang bersih (`color.prop.wardWall`, `plaster`), jendela kaca tinggi bertirai krem (`fabric`), dan rel tirai kamar.
  4. `ward-bed-furniture` (`k: 1.25`): ranjang rawat besi bersih bersprei terang, meja nakas kayu (`wood`), dan kursi tamu kosong di samping ranjang.
  5. `actors-ward` (`k: 1.0`): Pak Soleh tua berambut putih bersandar tenang di ranjang sambil menoleh pelan ke arah kursi kosong di sisinya.
  6. `foreground` (`k: 0.64`): pita lantai ubin bersih ruang rawat (`patches`), tepi kaki kursi dekat, dan pot kecil di sudut mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `cold` -> `day`; motivated light: cahaya pagi tenang masuk lewat jendela ruang rawat + `lightBeat` sapuan sejuk-terang pada f=126 saat kursi kosong di samping ranjang Pak Soleh tersorot jelas; ambient: tirai jendela bergerak lembut diterpa angin pagi, partikel debu halus melayang di sinar jendela, daun pohon bergoyang pelan di luar.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` nakas & kaki kursi, `woodV` panel kamar), `fabric` (tirai jendela & selimut), `Foliage`. Kartu `15 TAHUN`, tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `pulse-ripple`, `puppet-sway`
- **Shots:**
  1. Buka pada kartu lompatan waktu `15 TAHUN` berputar cepat (`snap` -> `settle`) di bagian atas irisan ruang rawat.
  2. **`crane`** turun vertikal (2,0 dtk, f=60–120, dari `cy: 680` turun ke `cy: 885`, ~102 px/dtk, jatuh di kata "Rambut Pak Soleh memutih, dan ia dirawat sendirian di rumah sakit") menuju Pak Soleh berambut putih dan kursi kosong di sisinya.
  3. Dorong ringan tenang pada kursi kosong di samping ranjang sebelum cahaya hangat pagi masuk (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 680, zoom: 1.18, ease: "snap" }, { at: 44, cx: 540, cy: 680, zoom: 1.22, ease: "settle" }, { at: 60, cx: 540, cy: 690, zoom: 1.22, ease: "glide" }, { at: 120, cx: 540, cy: 885, zoom: 1.28, ease: "settle" }, { at: 175, cx: 540, cy: 895, zoom: 1.34, ease: "glide" }, { at: 210, cx: 540, cy: 885, zoom: 1.30, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (overlay sapuan cahaya pagi keemasan 36 frame, tidak memendekkan timeline) membawa penonton dari kursi kosong ke kejutan hangat pagi hari di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Payoff_KursiTerisi` (Babak 5 — Perawat Muda Membawa Termos, Kilas Anak Kecil & Kursi Samping Ranjang Tak Pernah Kosong)
- **Frame range:** `1236–1644` (est. 13,6 dtk termasuk `[Pause]` 0,4 dtk & buffer penutup 24 frame; 30 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:ward-thermos-warm-cup`, `new:ward-visitors-full-chair`, `kit:Figure(pak-soleh-old)`, `kit:Figure(young-nurse)`, `kit:Figure(memory-mother-child)`, `kit:Figure(ward-visitors)`
- **Cerita terbaca tanpa suara:** Tirai kamar tersibak oleh cahaya pagi; perawat muda berseragam rapi melangkah masuk membawa termos air hangat dan menaruhnya di nakas samping ranjang Pak Soleh; kilas lembut menampakkan bayangan dirinya saat masih anak kecil duduk di kursi plastik merah depan pos parkir menemani ibunya; lalu satu per satu warga yang dulu ia bantu datang membawa buah dan minuman hangat, duduk bergantian menemani Pak Soleh di kursi samping ranjangnya bermandi cahaya pagi keemasan hingga kursi itu tak pernah kosong.
- **Composition intent:** Membayar penuh janji visual hook dan seluruh motif cerita (enam kursi merah & termos panas di pos parkir -> kursi kosong di samping ranjang -> termos hangat di nakas & kursi samping ranjang tak pernah kosong) secara hangat tanpa satu kata nasihat pun; ditutup `land` bloom keemasan lalu tahan gambar payoff 24+ frame tanpa outro.
- **Focal point:** Perawat muda meletakkan termos hangat di nakas dan menuang air ke gelas untuk Pak Soleh + kilas lembut anak kecil di kursi merah (paruh awal), lalu kursi samping ranjang yang selalu terisi oleh warga bergantian di ruang rawat bermandi cahaya pagi keemasan (paruh akhir).
- **Environment and subject arrangement:** Set C (Ruang Rawat Inap Rumah Sakit — Pagi Keemasan) dalam suasana `day` -> `gold`. Paruh awal (f=0–205): tirai kamar terbuka diterobos sinar pagi; perawat muda berseragam putih-biru lembut (`color.prop.nurseUniform`) masuk membawa termos air hangat yang familier dan menyodorkan gelas hangat kepada Pak Soleh; di berkas cahaya hangat muncul kilas singkat siluet dirinya saat masih anak kecil duduk bersandar pada ibunya di kursi plastik merah depan pos parkir malam. Paruh akhir (f=205–408): setelah `[Pause]` singkat, kamera menarik mundur lebar dan mendarat (`land`) memperlihatkan warga yang dulu pernah dibantu Pak Soleh datang bergantian membawa buah dan minuman hangat, duduk akrab di kursi samping ranjangnya bersama perawat muda di bawah sinar matahari pagi keemasan penuh; tahan gambar payoff selama 24+ frame.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-morning-sky` (`k: 40`): langit pagi cerah keemasan dengan berkas sinar hangat menembus jendela lebar ruang rawat.
  2. `outside-trees-yard` (`k: 5.2`): pepohonan rindang halaman rumah sakit bermandi sinar emas pagi (`Foliage`).
  3. `ward-back-wall` (`k: 2.0`): dinding plester bersih hangat (`color.prop.wardWall`, `plaster`), jendela kaca besar bertirai terbuka cerah (`fabric`), dan rel tirai kamar.
  4. `ward-bed-furniture` (`k: 1.25`): ranjang rawat besi bersih bersprei terang, meja nakas kayu (`wood`) tempat termos air hangat dan keranjang buah diletakkan, serta kursi tamu di samping ranjang yang kini hangat dan terisi.
  5. `actors-payoff` (`k: 1.0`): Pak Soleh berambut putih bersandar hangat menyambut kedatangan perawat muda membawa termos (disertai kilas halus anak kecil & ibu di kursi merah pada paruh awal), lalu warga yang datang bergantian duduk di kursi samping ranjangnya dan berdiri hangat di sekitar kamar pada paruh akhir.
  6. `foreground` (`k: 0.64`): pita lantai ubin hangat memantulkan cahaya matahari pagi (`patches`), tepi keranjang buah & kaki kursi dekat (`wood`), dan tanaman pot kecil (`Foliage`) mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `day` -> `gold`; motivated light: berkas lebar sinar matahari pagi menembus jendela ruang rawat + pendar hangat pada uap termos di nakas + `lightBeat` sweep keemasan pada f=64 saat perawat muda meletakkan termos hangat dan bloom keemasan (`land`) pada f=300 saat warga bergantian mengisi kursi di samping ranjang Pak Soleh; ambient: partikel debu pagi berkilau di berkas cahaya jendela, uap tipis mengepul dari gelas hangat di nakas, tirai jendela bergerak lembut, daun pohon bergoyang pelan di luar.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` nakas & kursi, `woodV` panel kamar), `fabric` (tirai & selimut), `Foliage`. Tokoh, kilas lembut, uap gelas, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Dorong hangat ke perawat muda yang melangkah masuk dan menaruh termos hangat di samping ranjang Pak Soleh (`settle`).
  2. Geser lembut (`settle`) saat kilas hangat anak kecil dan ibu di kursi plastik merah melintas lalu kembali ke wajah tenang Pak Soleh menerima gelas hangat.
  3. **`land`** dengan bloom keemasan (2,3 dtk, f=268–337, jatuh di kata "hingga kursi samping ranjangnya tak pernah kosong") mundur lebar memperlihatkan warga yang datang bergantian duduk di samping ranjang di ruang rawat terang keemasan, lalu tahan tenang 24+ frame pada gambar payoff (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 470, cy: 840, zoom: 1.32, ease: "glide" }, { at: 64, cx: 515, cy: 825, zoom: 1.40, ease: "settle" }, { at: 152, cx: 615, cy: 830, zoom: 1.28, ease: "settle" }, { at: 228, cx: 560, cy: 838, zoom: 1.24, ease: "glide" }, { at: 268, cx: 550, cy: 844, zoom: 1.20, ease: "glide" }, { at: 337, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 408, cx: 540, cy: 855, zoom: 1.0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Tidak ada (adegan terakhir; berhenti tenang pada gambar payoff selama 24+ frame tanpa outro atau ajakan follow).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit
1. **S01 -> S02:** Skala berubah dari *comparison* dua pos parkir malam berdampingan (pan horizontal lebar 290 px + `pull-back`) ke *split-screen* ambang pos jam `02.00` dan rutinitas menata kursi, menuang air hangat, serta menolak pelan ongkos parkir (`slow-push-in` + `whip` + `truck` 260 px); cahaya bergeser dari malam pelataran kontras bohlam pos (`night`/`warm`) ke momen hangat (`aha`) lalu dingin pelataran saat menolak ongkos (`cold`).
2. **S02 -> S03:** Skala menyempit dari interaksi warga ke *close-up* sunyi satu tokoh di dalam pos kayu saat gerimis dini hari dengan rompi basah, satu kursi merah retak di luar kaca, dan laci receh tipis (`close-up-detail`, `focus-dive` + `dolly-zoom` dengan `roll` dan `drift`); suasana jatuh ke gerimis redup yang menekan (`night`/`tension`).
3. **S03 -> S04:** Berpindah dari pos parkir lewat `iris` menuju kartu lompatan waktu besar `15 TAHUN` dan irisan vertikal ruang rawat inap rumah sakit (`cutaway`, gerak `crane` turun vertikal menuju Pak Soleh berambut putih di samping kursi kosong); peran tokoh berbalik dari petugas luar menjadi pasien tua sendirian (`cold` -> `day`).
4. **S04 -> S05:** Berpindah lewat `light-leak` pagi keemasan ke ruang rawat luas bermandi sinar matahari (`establishing-shot`, `land` mundur lebar); cahaya melonjak dari pagi tenang (`day`) ke keemasan penuh (`gold`) saat perawat muda membawa termos hangat dan warga bergantian mengisi kursi di samping ranjangnya.

---

## Audio Plan (`channel-defaults.json` · Negeri Dongeng)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik dan payoff. SFX di tiap aksi fisik (`secondsPerCue <= 2` -> 30 cue terencana untuk ~54,8 detik, rata-rata ~1,83 dtk/cue). Loudness akhir ditargetkan `-14 LUFS` (`±1 LU`, true peak `<= -1 dB`).
- **Voiceover:** Edge-TTS `id-ID-ArdiNeural` dari teks bersih `.motion/script.md` bagian 3 (120 kata, ~54,8 detik total termasuk jeda penutup; `IGD` dilafalkan `i-ge-de`).
- **Music & ambient loops (volume `0.03–0.11`):**
  - `music-bed`: musik bed lembut reflektif sepanjang video (`0.18` di S01–S02, turun lembut `0.14` di S03 keraguan gerimis, naik hangat `0.22` di S05 payoff).
  - `loop-parking-night` (S01, `0.05`): suasana pelataran parkir rumah sakit malam hari yang tenang dengan dengung lampu jauh.
  - `loop-booth-midnight` (S02, `0.06`): suasana ambang pos pukul dua pagi dengan langkah pelan dan angin malam tipis.
  - `loop-drizzle-dusk` (S03, `0.05`): rintik gerimis dini hari di atap pos kayu dan kaca jendela.
  - `loop-ward-morning` (S04, `0.05`): suasana pagi bersih dan hening di ruang rawat inap rumah sakit.
  - `loop-golden-ward` (S05, `0.05`): suasana pagi hangat bercahaya dengan obrolan pelan yang ramah di ruang rawat.
- **Planned SFX cues (30 cue, rata-rata ~1,83 dtk/cue):**
  - **S01 (6 cue):** `loop-parking-night` (f=8, loop `0.05`), `barrier-gate-clack` (f=38, accent `0.27`), `pan-whoosh-soft` (f=90, movement `0.15`), `plastic-chair-scrape` (f=154, accent `0.28`), `thermos-cap-click` (f=212, accent `0.26`), `pullback-whoosh` (f=275, movement `0.15`).
  - **S02 (8 cue):** `transition-whoosh` (f=380, movement `0.15`), `loop-booth-midnight` (f=388, loop `0.06`), `clock-tick-0200` (f=418, accent `0.27`), `chair-set-curb` (f=468, accent `0.28`), `whip-whoosh` (f=565, movement `0.17`), `thermos-water-pour` (f=605, movement `0.16`), `paper-cup-hand` (f=662, accent `0.26`), `medicine-bag-rustle` (f=730, movement `0.15`).
  - **S03 (4 cue):** `loop-drizzle-dusk` (f=812, loop `0.05`), `rain-drip-vest` (f=858, accent `0.25`), `chair-crack-creak` (f=912, accent `0.26`), `coin-drawer-slide` (f=966, movement `0.16`).
  - **S04 (6 cue):** `iris-whoosh` (f=1024, movement `0.16`), `clock-spin-fast` (f=1040, movement `0.18`), `time-card-ding` (f=1070, accent `0.31`), `loop-ward-morning` (f=1102, loop `0.05`), `ward-curtain-soft` (f=1150, movement `0.15`), `empty-chair-quiet` (f=1198, accent `0.25`).
  - **S05 (6 cue):** `light-leak-shimmer` (f=1236, movement `0.16`), `loop-golden-ward` (f=1250, loop `0.05`), `thermos-place-wood` (f=1296, accent `0.30`), `memory-chime-warm` (f=1388, accent `0.28`), `visitor-steps-chair` (f=1472, movement `0.16`), `payoff-ward-swell` (f=1552, accent `0.32`).

---

## Motion & Timing
- **Frame rate:** `30` FPS
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.enter`, `motion.easing.steady`, `motion.easing.exit`, `motion.duration.*`) serta kurva `Cinema.tsx` (`glide`, `snap`, `whip`, `settle`).
- **Safe zones:** `1080x1920` (9:16), top `>= 220px`, bottom `>= 320px`, side `>= 40px`, caption `y ≈ 1344`.

## Sign-Off
- **Status:** APPROVED (Gate 4 — persetujuan pemilik)
- **Date:** 2026-12-30
