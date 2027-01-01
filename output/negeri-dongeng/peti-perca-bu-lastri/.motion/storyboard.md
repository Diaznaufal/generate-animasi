# Storyboard: Peti Perca Bu Lastri — Potongan Kain Merah Putih di Bawah Meja Penjahit

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `stage-2d` (`motion-kit/cinema/Cinema.tsx`, `DepthStage.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) `DepthStage` 5–6 bidang berjarak `k` (0,62–40) dengan bukaan pintu dan jendela kios menuju lorong pasar nyata, (2) tekstur halaman buku cerita aktif (`storybook-paper`, `paper: 0.4`, `line: 0.32`) pada dinding kayu kios, plester pasar, peti perca, lantai semen, dan tumpukan kain set, (3) peti kayu penuh kain perca merah putih sebagai jangkar visual berulang yang berevolusi sepanjang lima babak, (4) busur cahaya pasar pagi -> sore meredup -> malam hujan lampu meja redup -> senja penutupan mesin jahit tua -> pagi keemasan penuh barisan berseragam kerja.
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `NEGERI DONGENG` & judul cover), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga pada `y 250–1220` agar bebas dari caption dan badge atas.
- **Stand-in, label dunia, dan kostum:**
  - **Bu Lastri (penjahit kios pasar, Indonesia, masa kini):** rig `Figure` mengenakan blus kerja hijau-abu hangat (`color.prop.lastriBlouse`), pita meteran kuning di leher (`color.prop.tapeYellow`), dan rok/celana panjang gelap (S01–S03); pada S04–S05 (15 tahun kemudian) rambut memutih tipis (`color.prop.lastriHairGray`), berkacamata tebal, bahu sedikit membungkuk saat menyelimuti mesin jahit tua lalu tegap hangat saat bekas anak-anak sekolah datang (disetujui pada Gate 3).
  - **Orang tua buruh & anak sekolah (warga pasar, Indonesia, masa kini, S02):** rig `Figure` orang tua berpakaian harian pudar (`color.prop.parentShirt`) bersama anak berseragam sekolah dasar merah putih lusuh/robek (`color.prop.scrapWhiteWorn`, `color.prop.scrapRedDark`) yang berubah rapi (`color.prop.scrapWhite`, `color.prop.scrapRed`) setelah disambung Bu Lastri.
  - **Pemilik kios penjahit sebelah & bekas anak sekolah dewasa (Indonesia, masa kini):** rig `Figure` pemilik kios modern di S01/S02, serta barisan dewasa berseragam profesi rapi—guru khaki (`color.prop.uniformKhaki`), perawat putih (`color.prop.uniformNurse`), dan pegawai kantor biru (`color.prop.uniformOffice`)—di S05.
  - Label dunia di koordinat set: `07.00` (jam dinding kios), `2` (rak menyisakan 2 gulung benang), `15 TAHUN` (kartu lompatan waktu besar). Tidak ada tokoh sejarah nyata; seluruh tokoh adalah karakter komposit `kisah-hidup`.

---

## Ringkasan 5 Adegan (Estimasi 55,2 dtk / 1.656 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5.

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Kamera | Named Move | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_DuaKios` | 1 | 0,0–11,8 | 0–354 | `comparison` | `parallax-2-5d` | `pull-back` | `day` (`warm`) |
| `S02_Rutinitas_PercaSeragam` | 2a–2b | 11,8–26,5 | 354–795 | `split-screen` | `slow-push-in` | `truck` | `day` -> `aha` -> `cold` (`warm`) |
| `S03_Keraguan_DuaBenang` | 3 | 26,5–35,2 | 795–1056 | `close-up-detail` | `focus-dive` | `dolly-zoom` | `night` -> `tension` (`night`) |
| `S04_Lompatan_TutupMesin` | 4 | 35,2–42,0 | 1056–1260 | `cutaway` | `parallax-2-5d` | `crane` | `cold` -> `night` (`night`) |
| `S05_Payoff_BarisanSeragam` | 5a–5b | 42,0–55,2 | 1260–1656 | `establishing-shot` | `parallax-2-5d` | `land` | `day` -> `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_DuaKios` (Babak 1 — Kontras Dua Kios Pasar & Lompatan Waktu)
- **Frame range:** `0–354` (est. 11,8 dtk; 26 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:market-two-tailor-shops`, `new:red-white-scrap-chest`, `kit:Figure(bu-lastri)`, `kit:Figure(neighbor-tailor)`
- **Cerita terbaca tanpa suara:** Di lorong pasar lama, sisi kiri menampilkan kios penjahit berkaca terang memajang gaun pesta pada manekin; kamera bergeser lebar ke kanan menuju kios kayu kecil Bu Lastri dan menyorot peti kayu terbuka penuh kain perca merah putih di bawah meja mesin jahit, lalu mundur menampilkan pintu kios kecil yang diterangi kilas hangat barisan orang berseragam kerja.
- **Composition intent:** Membuka rasa penasaran instan di 3 detik pertama lewat kontras visual antara etalase gaun pesta mengilap dan peti kayu kain perca merah putih di kios kayu sempit. `CoverBadge` `NEGERI DONGENG` dan judul cover tampil sejak frame 0 di zona atas aman.
- **Focal point:** Etalase kaca gaun pesta di sisi kiri (`x ≈ 380, y ≈ 850`), lalu bergeser lebar ke peti kayu terbuka penuh potongan kain perca merah putih di bawah meja mesin jahit Bu Lastri di sisi kanan (`x ≈ 665, y ≈ 840`).
- **Environment and subject arrangement:** Set A (Lorong Pasar Lama & Dua Kios Penjahit). Kamera mulai menyorot fasad kios sebelah berkaca terang dengan dua gaun pesta pada manekin dan pemiliknya di dalam, lalu melakukan pan horizontal besar ke kanan menyingkap fasad kayu kios Bu Lastri yang berpintu dan berjendela terbuka; di dalamnya Bu Lastri meletakkan potongan kain merah putih ke peti kayu terbuka di bawah meja mesin jahit kayuh; di akhir adegan `pull-back` membuka keseluruhan lorong pasar pagi dengan pendar hangat di ambang pintu kios Bu Lastri.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit pagi cerah dengan awan tipis bergerak pelan.
  2. `far-market-roofs` (`k: 5.5`): siluet atap seng pasar lama, tiang kabel, dan deretan ruko jauh.
  3. `mid-alley-walls` (`k: 2.2`): dinding plester lorong pasar (`stucco`), kanopi kain jauh (`fabric`), dan pot tanaman (`Foliage`).
  4. `two-shops-facade` (`k: 1.25`): sisi kiri bangunan kios modern berkaca terang (`building-shell-basic`) memajang gaun pesta; sisi kanan kios kayu Bu Lastri (`woodV`) dengan bukaan pintu dan jendela menampakkan meja mesin jahit tua.
  5. `actors` (`k: 1.0`): pemilik kios sebelah merapikan gaun di kiri, Bu Lastri di kanan membuka peti kayu penuh kain perca merah putih di bawah meja mesin jahit.
  6. `foreground` (`k: 0.65`): lantai semen/paving lorong pasar (`stone` + `patches`), tepi pot tanaman dekat (`Foliage`), dan rumput tepi parit (`GrassTuft`) mengisi sepertiga bawah 9:16 di luar pita caption (`y ≈ 1344`).
- **Lighting & ambient:** Mood `day`; motivated light: sinar pagi lorong pasar dari kanan atas + cahaya etalase kaca dingin kios sebelah + lampu bohlam kuning hangat dalam kios Bu Lastri + `lightBeat` sweep hangat pada f=145 saat peti kayu kain perca merah putih tersorot; ambient: awan melintas pelan, daun pot bergoyang, kilau kaca etalase, debu pagi berkilau.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` / `stucco`), `floor` (`stone` + `patches`), `wood` (`woodV` papan kios & `wood` peti perca), `fabric` (tumpukan kain perca merah putih & kanopi kios), `Foliage` & `GrassTuft`. Tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `pulse-ripple`
- **Shots:**
  1. Buka pada kios modern berkaca terang dengan gaun pesta di sisi kiri lorong (`glide` -> `settle`).
  2. Pan horizontal besar **285 px** (2,67 dtk, f=78–158, ~107 px/dtk, aman di bawah `maxPanSpeed: 120` dan melewati `minBigMovePan: 250`) dari `cx: 380` ke `cx: 665` menuju kios kayu Bu Lastri dan peti kayu penuh perca merah putih (`settle` -> `snap` ringan pada peti terbuka).
  3. **`pull-back`** (2,0 dtk, f=250–310, jatuh di kata "kiosnya penuh barisan seragam rapi") mundur membuka kedua kios dan seluruh lorong pasar pagi.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 380, cy: 855, zoom: 1.32, ease: "glide" }, { at: 78, cx: 380, cy: 845, zoom: 1.36, ease: "settle" }, { at: 158, cx: 665, cy: 840, zoom: 1.32, ease: "settle" }, { at: 208, cx: 650, cy: 830, zoom: 1.40, ease: "snap" }, { at: 250, cx: 630, cy: 840, zoom: 1.36, ease: "glide" }, { at: 310, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 354, cx: 540, cy: 850, zoom: 1.02, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade halus 14 frame menuju interior meja mesin jahit S02 (`reason`: berpindah dari lorong luar pasar ke rutinitas pagi jam 07.00 di dalam kios kayu).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Rutinitas_PercaSeragam` (Babak 2 — Perca Jam 07.00, Menyambung Seragam & Ketimpangan)
- **Frame range:** `354–795` (est. 14,7 dtk; 32 kata)
- **archetypeId:** `split-screen` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:sewing-machine-vintage`, `new:wall-clock-0700`, `new:red-white-scrap-chest`, `new:school-uniform-mended`, `kit:Figure(bu-lastri)`, `kit:Figure(laborer-parent)`, `kit:Figure(school-child)`, `kit:Figure(neighbor-tailor)`
- **Cerita terbaca tanpa suara:** Di bawah jam dinding `07.00`, tangan Bu Lastri melipat potongan kain merah putih ke peti kayu di samping gunting besi; kemudian di meja mesin jahit, orang tua buruh dan anak membawa seragam merah putih bekas yang robek, Bu Lastri mengayuh mesin jahit menyambungnya hingga rapi lalu menyerahkannya ke anak, disusul sore meredup saat koin receh seikhlasnya ditaruh di meja sementara pemilik kios sebelah melirik heran lewat jendela.
- **Composition intent:** Memperlihatkan ketekunan sunyi Bu Lastri dan hangatnya momen anak memakai seragam rapi, kontras dengan pandangan kios sebelah yang mengira ia rugi.
- **Focal point:** Jam dinding `07.00` dan peti kayu perca merah putih (`x ≈ 505, y ≈ 815`) pada paruh pertama, lalu momen menyambung dan menyerahkan seragam rapi ke anak (`x ≈ 565, y ≈ 840`) serta uang receh dan lirikan kios sebelah pada paruh kedua.
- **Environment and subject arrangement:** Set B (Interior Kios Penjahit Bu Lastri). Paruh awal (f=0–150): sinar pagi masuk lewat jendela kayu, jam dinding menunjuk `07.00`, Bu Lastri menyusun potongan kain perca merah dan putih ke dalam peti kayu di bawah meja mesin jahit kayuh. Paruh kedua (f=150–441): `whip` ke meja jahit saat orang tua buruh dan anak kecil menyodorkan seragam merah putih yang robek; roda mesin jahit berputar menyambung kain perca hingga seragam tampak rapi lalu Bu Lastri menyerahkannya ke anak (`"Coba pakai, Nak."`); di bagian akhir cahaya meredup sore (`cold`), beberapa koin receh seikhlasnya tergeletak di meja sementara pemilik kios sebelah di luar jendela menggeleng heran.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit pagi cerah beranjak sore agak mendung terlihat lewat jendela kios.
  2. `outside-alley` (`k: 3.5`): dinding kios seberang lorong dan pemilik kios sebelah yang melirik dari luar jendela.
  3. `kiosk-back-wall` (`k: 1.25`): dinding dalam kios (`room-module-basic`, `plaster` + `woodV`), jam dinding `07.00`, rak kayu berisi gulungan benang warna-warni, dan pola jahitan gantung.
  4. `actors-station` (`k: 1.0`): meja mesin jahit kayuh besi hitam (`wood`), peti perca terbuka di bawah meja, Bu Lastri menyusun kain perca (paruh 1), lalu menjahit dan menyerahkan seragam merah putih rapi kepada orang tua dan anak serta uang receh di meja (paruh 2).
  5. `foreground` (`k: 0.62`): lantai semen bermotif `patches`, sudut bangku kayu kecil, dan tepi keranjang kain (`fabric`) mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `day` -> `aha` (saat menyerahkan seragam rapi) -> `cold` (saat uang receh tipis & kios sebelah heran); motivated light: berkas sinar pagi dari jendela kios + lampu gantung meja jahit kuning hangat + `lightBeat` pulse hangat pada f=265 tepat saat `"Coba pakai, Nak."`; ambient: jarum jam dinding berdetak, roda mesin jahit berputar, debu kain berkilau di sorot lampu, potongan kain bergoyang pelan.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` meja jahit & peti, `woodV` dinding papan), `fabric` (tumpukan kain perca, kain di meja & keranjang). Tokoh, caption, badge, dan angka jam `07.00` tanpa tekstur.
- **cameraPreset:** `slow-push-in`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `staggered-cascade`
- **Shots:**
  1. Dorong halus ke jam dinding `07.00` dan tangan Bu Lastri menyusun potongan kain perca ke peti kayu (`settle`).
  2. Pindah cepat (`whip`, f=150) ke meja mesin jahit kayuh saat orang tua dan anak menyerahkan seragam bekas robek.
  3. **`truck`** menyamping (2,3 dtk, f=215–284, pan **260 px** dari `cx: 410` ke `cx: 670`, ~113 px/dtk, jatuh di momen menyerahkan seragam rapi `"Coba pakai, Nak."`) mengikuti seragam dari mesin jahit ke tangan anak, lalu melebar ke uang receh dan lirikan kios sebelah di luar jendela (`settle`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 520, cy: 830, zoom: 1.18, ease: "glide" }, { at: 100, cx: 500, cy: 805, zoom: 1.38, ease: "settle" }, { at: 150, cx: 410, cy: 825, zoom: 1.28, ease: "whip" }, { at: 215, cx: 410, cy: 835, zoom: 1.24, ease: "glide" }, { at: 284, cx: 670, cy: 835, zoom: 1.26, ease: "settle" }, { at: 370, cx: 600, cy: 850, zoom: 1.12, ease: "glide" }, { at: 441, cx: 560, cy: 855, zoom: 1.08, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade lambat 18 frame menuju kios malam hujan S03 (`reason`: peralihan sore ke malam hujan yang sunyi saat benang tinggal dua gulung).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Keraguan_DuaBenang` (Babak 3 — Keraguan Sunyi di Malam Hujan)
- **Frame range:** `795–1056` (est. 8,7 dtk; 19 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:thread-rack-two-spools`, `new:red-white-scrap-chest`, `new:sewing-machine-vintage`, `kit:Figure(bu-lastri)`
- **Cerita terbaca tanpa suara:** Di dalam kios malam hujan yang redup, rak dinding hanya menyisakan `2` gulung benang dan gantungan baju pesanan kosong; Bu Lastri duduk sendiri menghentikan tangannya di roda mesin jahit sambil memandangi peti kain perca di bawah lampu meja redup.
- **Composition intent:** Titik paling hening dan rapuh: kamera menahan fokus pada Bu Lastri dan peti perca di bawah lampu kuning redup sementara jendela hujan malam di belakangnya menekan mendekat lewat `dolly-zoom`.
- **Focal point:** Rak kayu menyisakan `2` gulung benang dan gantungan pesanan kosong (`x ≈ 540, y ≈ 735`), lalu turun halus ke Bu Lastri yang menatap peti kayu kain perca di bawah meja (`x ≈ 540, y ≈ 865`).
- **Environment and subject arrangement:** Set B (Interior Kios Penjahit Bu Lastri) pada malam hujan (`night` -> `tension`). Di luar jendela kaca gelap, garis hujan miring turun terus-menerus. Rak benang kayu hanya menyisakan `2` gulung benang merah dan biru, sementara gantungan baju pesanan di sampingnya kosong. Di bawah satu bohlam meja kuning pucat, Bu Lastri duduk menunduk memandangi peti kain perca terbuka di samping kaki mesin jahit.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit malam hujan biru gelap terlihat lewat bukaan jendela kios.
  2. `outside-alley` (`k: 3.5`): siluet lorong pasar gelap dan garis hujan malam yang membesar perlahan saat `dolly-zoom`.
  3. `kiosk-back-wall` (`k: 1.25`): dinding kios gelap (`plaster` + `woodV`), jendela berhujan, rak benang menyisakan `2` gulung (dengan angka `2`), dan gantungan baju pesanan kosong.
  4. `actors-station` (`k: 1.0`): Bu Lastri duduk menunduk di depan mesin jahit kayuh yang berhenti, memandangi peti kayu perca merah putih (`wood` + `fabric`) di bawah meja.
  5. `foreground` (`k: 0.62`): tepi bangku kayu dekat, lantai semen bermotif `patches`, dan sudut keranjang kain hampir kosong mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `night` -> `tension`; motivated light: bohlam meja jahit kuning pucat redup + cahaya biru dingin hujan dari jendela lorong + `lightBeat` pulse redup-dingin pada f=150 saat kamera menahan tatapan Bu Lastri ke peti perca; ambient: rintik hujan miring di balik kaca jendela, debu kain melayang lambat di kerucut lampu, kedip tipis bohlam redup, serta `drift: 5` genggam tipis untuk rasa rapuh.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` meja & peti, `woodV` dinding), `fabric` (tumpukan kain perca di peti). Tokoh, caption, badge, dan angka `2` tanpa tekstur.
- **cameraPreset:** `focus-dive`
- **objectMotionPresets:** `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Buka memperlihatkan rak kayu tinggal `2` gulung benang dan gantungan pesanan kosong, lalu merapat ke Bu Lastri dan peti perca (`settle`, `roll: -2°`).
  2. **`dolly-zoom`** (2,1 dtk, f=115–178, `zoom` tetap `1.34` sementara `lens` naik `1.0 -> 1.44`, jatuh di kata "memandangi peti perca di lampu redup, ragu meneruskan") — Bu Lastri dan peti perca tetap seukuran sementara jendela hujan malam di belakangnya terasa menekan mendekat (`roll: -3°`).
  3. Tahan tenang pada peti kain perca sebelum `iris` menutup (`glide`, `roll: 0°`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 780, zoom: 1.12, lens: 1.0, roll: 0, ease: "glide" }, { at: 85, cx: 540, cy: 850, zoom: 1.34, lens: 1.0, roll: -2, ease: "settle" }, { at: 115, cx: 540, cy: 855, zoom: 1.34, lens: 1.0, roll: -2, ease: "glide" }, { at: 178, cx: 540, cy: 865, zoom: 1.34, lens: 1.44, roll: -3, ease: "settle" }, { at: 261, cx: 540, cy: 865, zoom: 1.38, lens: 1.30, roll: 0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.56]`, 18 frame) — lingkaran menutup tepat pada peti kain perca di bawah lampu redup lalu membuka ke kartu lompatan waktu `15 TAHUN` di S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Lompatan_TutupMesin` (Babak 4 — Lompatan Waktu 15 Tahun & Menyelimuti Mesin Jahit Tua)
- **Frame range:** `1056–1260` (est. 6,8 dtk; 15 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:time-leap-card-15y`, `new:covered-sewing-machine`, `kit:Figure(bu-lastri-old)`
- **Cerita terbaca tanpa suara:** Kartu waktu besar `15 TAHUN` tampil dengan jarum jam dan matahari-bulan berputar cepat; kamera turun ke irisan dalam kios tempat Bu Lastri yang kini berambut putih berkacamata tebal pelan menarik kain penutup untuk menyelimuti mesin jahit tuanya.
- **Composition intent:** Menampilkan lompatan waktu 15 tahun khas `kisah-hidup` lalu memperlihatkan momen perpisahan yang lembut saat Bu Lastri bersiap menutup usahanya.
- **Focal point:** Kartu waktu besar `15 TAHUN` di bagian atas (`y ≈ 560`) selama 2,0 detik awal, lalu tangan Bu Lastri tua menarik kain penutup ke atas mesin jahit kayuh tua (`x ≈ 540, y ≈ 890`).
- **Environment and subject arrangement:** Set B (Irisan Kios Penjahit Bu Lastri) pada senja dingin (`cold` -> `night`). Di awal adegan, kartu lompatan waktu besar `15 TAHUN` berputar cepat dengan ikon jam serta matahari berganti bulan di atas atap kios. Kamera melakukan `crane` turun melewati atap irisan menuju meja mesin jahit tempat Bu Lastri yang kini berambut putih dan berkacamata tebal berdiri pelan sambil membentangkan kain penutup krem (`fabric`) ke atas kepala mesin jahit tua di samping peti kayu yang sudah menua.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit senja menuju malam biru dingin terlihat lewat jendela dan celah atap irisan.
  2. `outside-alley` (`k: 3.5`): siluet atap kios pasar di balik jendela senja.
  3. `kiosk-cutaway-wall` (`k: 1.25`): irisan dinding papan kayu kios (`woodV`), plester dinding (`plaster`), jendela bertirai (`fabric`), rak benang yang mulai kosong.
  4. `actors-covering` (`k: 1.0`): Bu Lastri tua berambut putih berkacamata tebal perlahan menarik kain penutup (`fabric`) menyelimuti mesin jahit kayuh tua di atas meja (`wood`) di dekat peti perca.
  5. `foreground` (`k: 0.62`): lantai semen bermotif `patches`, tepi bangku kayu dekat, dan sudut pita meteran terlipat mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `cold` -> `night`; motivated light: lampu meja jahit redup dingin + cahaya senja biru dari jendela + `lightBeat` flash dingin halus pada f=130 saat kain penutup jatuh menyelimuti mesin jahit tua; ambient: tirai jendela bergerak pelan oleh angin sore, debu halus melayang lambat di cahaya jendela, ayunan pelan kain penutup saat turun.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `sand`), `wood` (`woodV` papan kios & `wood` meja/peti), `fabric` (kain penutup mesin jahit & tirai jendela). Kartu `15 TAHUN`, tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `pulse-ripple`, `puppet-sway`
- **Shots:**
  1. Buka pada kartu lompatan waktu `15 TAHUN` berputar cepat (`snap` -> `settle`) di bagian atas irisan kios.
  2. **`crane`** turun vertikal (2,0 dtk, f=68–128, dari `cy: 685` turun ke `cy: 890`, ~102 px/dtk, jatuh di kata "Mata Bu Lastri mulai kabur, dan ia menyelimuti mesin jahit tuanya") turun dari atap kios ke tangan Bu Lastri yang menyelimuti mesin jahit.
  3. Dorong ringan ke mesin jahit terselimut sebelum cahaya pagi menyapu masuk (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 685, zoom: 1.18, ease: "snap" }, { at: 50, cx: 540, cy: 685, zoom: 1.22, ease: "settle" }, { at: 68, cx: 540, cy: 695, zoom: 1.22, ease: "glide" }, { at: 128, cx: 540, cy: 890, zoom: 1.28, ease: "settle" }, { at: 175, cx: 540, cy: 900, zoom: 1.34, ease: "glide" }, { at: 204, cx: 540, cy: 890, zoom: 1.30, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (overlay sapuan cahaya pagi keemasan 36 frame, tidak memendekkan timeline) membawa penonton dari senja penutupan mesin ke pagi ramai di depan kios S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Payoff_BarisanSeragam` (Babak 5 — Depan Kios Ramai, Mesin Jahit Baru & Barisan Seragam Rapi)
- **Frame range:** `1260–1656` (est. 13,2 dtk termasuk `[Pause]` 0,4 dtk & buffer penutup 24 frame; 29 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:kiosk-door-uniform-crowd`, `new:new-sewing-machine-counter`, `new:chest-new-fabrics`, `kit:Figure(bu-lastri-old)`, `kit:Figure(alumni-uniforms)`
- **Cerita terbaca tanpa suara:** Pintu kayu kios terbuka ke cahaya pagi yang cerah; barisan bekas anak sekolah yang kini dewasa berseragam guru, perawat, dan pegawai melangkah masuk meletakkan mesin jahit baru di meja, lalu kamera mundur mendarat memperlihatkan peti kayu di samping meja kini terisi gulungan kain baru warna cerah di tengah kios yang penuh barisan seragam rapi.
- **Composition intent:** Membayar tuntas seluruh janji visual hook secara hangat tanpa satu kata nasihat pun; ditutup dengan `land` bloom keemasan dan tahan frame payoff ~24 frame tanpa outro.
- **Focal point:** Pintu kios terbuka bermandikan berkas cahaya pagi dan barisan tamu berseragam profesi menyerahkan mesin jahit baru (paruh awal), lalu keseluruhan kios terang keemasan dengan peti kayu terisi gulungan kain baru di tengah barisan seragam rapi (paruh akhir).
- **Environment and subject arrangement:** Set B menyatu dengan bukaan Set A (Interior Kios Penjahit Menghadap Lorong Pasar Pagi) dalam suasana `day` -> `gold`. Paruh awal (f=0–215): pintu kayu kios terbuka lebar ke berkas sinar pagi; barisan bekas anak sekolah yang kini dewasa mengenakan seragam guru khaki, seragam perawat putih, dan kemeja kantor biru melangkah ramah dari lorong pasar masuk ke kios, meletakkan mesin jahit baru bersih di meja kerja. Paruh akhir (f=215–396): kamera menarik mundur lebar dan mendarat (`land`) membuka seluruh kios kayu yang kembali hangat keemasan: peti kayu di samping meja kini terbuka terisi gulungan kain baru cerah (merah, putih, biru, krem), mesin jahit baru berdiri rapi di meja, dan Bu Lastri tua berdiri hangat di tengah barisan bekas murid-murid berseragam kerja rapi; tahan gambar payoff selama 24+ frame.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `outside-sky` (`k: 40`): langit pagi cerah keemasan dengan matahari rendah terlihat lewat pintu dan jendela terbuka.
  2. `far-market-roofs` (`k: 5.5`): barisan atap pasar lama (`building-shell-basic`) di kejauhan luar pintu.
  3. `outside-alley-crowd` (`k: 2.2`): dinding plester lorong pasar (`stucco`), pot tanaman (`Foliage`), dan barisan lanjutan tamu berseragam rapi di luar pintu kios.
  4. `kiosk-back-wall` (`k: 1.25`): dinding papan kayu kios (`woodV`), kusen pintu terbuka lebar (`wood`), rak benang penuh warna kembali, tirai jendela (`fabric`).
  5. `actors-payoff` (`k: 1.0`): Bu Lastri tua berambut putih berdiri hangat di samping meja tempat mesin jahit baru diletakkan, peti kayu di samping meja terisi gulungan kain baru cerah (`fabric`), dikelilingi barisan bekas anak sekolah berseragam guru, perawat, dan pegawai.
  6. `foreground` (`k: 0.62`): lantai semen bermotif `patches`, tepi bangku kayu dekat, keset pintu kain (`fabric`), dan pantulan cahaya pagi keemasan mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `day` -> `gold`; motivated light: sinar matahari pagi menerobos ambang pintu kayu + pendar lampu kerja hangat + `lightBeat` sweep keemasan pada f=60 saat pintu kios terbuka ramai dan bloom keemasan (`land`) pada f=305 saat peti kayu terisi kain baru tersorot di tengah barisan seragam rapi; ambient: debu cahaya pagi berkilau menembus pintu, tirai jendela berayun lembut, daun pot bergoyang di luar pintu, burung pagi melintas jauh.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` / `stucco`), `floor` (`stone` + `patches`), `wood` (`wood` pintu/meja/peti & `woodV` dinding papan), `fabric` (gulungan kain baru di peti, tirai jendela & keset pintu), `Foliage` & `GrassTuft`. Tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Dorong lembut ke pintu kayu kios yang terbuka ramai bermandikan cahaya pagi (`settle`).
  2. Geser hangat (`settle`) menyorot barisan tamu berseragam profesi yang meletakkan mesin jahit baru di meja kerja.
  3. **`land`** dengan bloom keemasan (2,3 dtk, f=258–327, jatuh di kata "Peti kayunya terisi kain baru, dan kiosnya penuh barisan seragam rapi") mundur lebar membuka seluruh kios dengan peti berisi kain baru dan barisan seragam rapi, lalu tahan tenang 24+ frame di payoff (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 470, cy: 840, zoom: 1.32, ease: "glide" }, { at: 60, cx: 510, cy: 825, zoom: 1.40, ease: "settle" }, { at: 148, cx: 610, cy: 830, zoom: 1.26, ease: "settle" }, { at: 228, cx: 560, cy: 840, zoom: 1.22, ease: "glide" }, { at: 258, cx: 550, cy: 845, zoom: 1.20, ease: "glide" }, { at: 327, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 396, cx: 540, cy: 855, zoom: 1.0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Tidak ada (adegan terakhir; berhenti tenang pada gambar payoff selama 24+ frame tanpa outro atau ajakan follow).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit
1. **S01 -> S02:** Skala berubah dari *comparison* luar dua kios di lorong pasar pagi (pan horizontal lebar 285 px + `pull-back`) ke *split-screen* ruang dalam kios meja jahit jam `07.00` dan penyerahan seragam (`slow-push-in` + `whip` + `truck`); cahaya bergeser dari pagi cerah (`day`) ke pendar hangat penyerahan seragam (`aha`) lalu sore meredup (`cold`).
2. **S02 -> S03:** Skala menyempit dari interaksi tiga tokoh di meja jahit ke *close-up* sunyi satu tokoh di depan rak `2` gulung benang dan peti perca di malam hujan (`close-up-detail`, `focus-dive` + `dolly-zoom` dengan `roll` dan `drift`); suasana jatuh ke biru malam hujan temaram (`night`/`tension`).
3. **S03 -> S04:** Berpindah dari ruang sempit malam lewat `iris` pada peti perca ke kartu waktu besar `15 TAHUN` dan irisan vertikal kios (`cutaway`, gerak `crane` turun vertikal dari atap ke mesin jahit yang diselimuti kain); tokoh menua berambut putih berkacamata di senja dingin (`cold`/`night`).
4. **S04 -> S05:** Berpindah lewat `light-leak` pagi dari penutupan mesin jahit ke pintu kayu ramai dan bentangan luas interior kios menghadap lorong pasar (`establishing-shot`, `land` mundur lebar); cahaya melonjak dari malam dingin (`night`) ke pagi keemasan (`day` -> `gold`).

---

## Audio Plan (`channel-defaults.json` · Negeri Dongeng)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik dan payoff. SFX di tiap aksi fisik (`secondsPerCue <= 2` -> 30 cue terencana untuk ~55,2 detik, rata-rata ~1,84 dtk/cue). Loudness akhir ditargetkan `-14 LUFS` (`±1 LU`, true peak `<= -1 dB`).
- **Voiceover:** Edge-TTS `id-ID-ArdiNeural` dari teks bersih `.motion/script.md` bagian 3 (121 kata, ~55,2 detik total termasuk jeda penutup).
- **Music & ambient loops (volume `0.03–0.11`):**
  - `music-bed`: musik bed lembut reflektif sepanjang video (`0.18` di S01–S02, turun lembut `0.14` di S03 keraguan, naik hangat `0.22` di S05 payoff).
  - `loop-market-morning` (S01, `0.05`): suasana lorong pasar pagi lembut (kicau burung jauh, langkah pelan).
  - `loop-kiosk-warm` (S02, `0.04`): ruang dalam kios penjahit kayu yang tenang.
  - `loop-rain-night` (S03 & S04, `0.05`): rintik hujan malam lembut di balik kaca jendela dan dengung lampu redup.
  - `loop-morning-glow` (S05, `0.05`): pagi cerah hangat di lorong pasar.
- **Planned SFX cues (30 cue, rata-rata ~1,84 dtk/cue):**
  - **S01 (6 cue):** `loop-market-morning` (f=8, loop `0.05`), `shop-door-chime` (f=34, accent `0.26`), `pan-whoosh-soft` (f=88, movement `0.15`), `chest-lid-open` (f=144, movement `0.17`), `fabric-fold-soft` (f=192, accent `0.27`), `pullback-whoosh` (f=260, movement `0.15`).
  - **S02 (8 cue):** `transition-whoosh` (f=356, movement `0.15`), `loop-kiosk-warm` (f=360, loop `0.04`), `clock-tick-0700` (f=388, accent `0.26`), `scissors-snip-cloth` (f=442, accent `0.28`), `whip-whoosh` (f=504, movement `0.17`), `sewing-pedal-hum` (f=548, movement `0.16`), `uniform-handover-rustle` (f=615, movement `0.16`), `coins-clink-wood` (f=715, accent `0.26`).
  - **S03 (4 cue):** `loop-rain-night` (f=800, loop `0.05`), `spool-tap-wood` (f=845, accent `0.25`), `wheel-stop-click` (f=920, accent `0.27`), `lamp-hum-dim` (f=985, loop `0.05`).
  - **S04 (6 cue):** `iris-whoosh` (f=1052, movement `0.16`), `clock-spin-fast` (f=1068, movement `0.18`), `time-card-ding` (f=1100, accent `0.31`), `crane-whoosh-soft` (f=1135, movement `0.15`), `cloth-drape-machine` (f=1182, movement `0.17`), `wood-creak-quiet` (f=1224, accent `0.25`).
  - **S05 (6 cue):** `light-leak-shimmer` (f=1260, movement `0.16`), `door-push-open` (f=1310, movement `0.17`), `footsteps-crowd-warm` (f=1360, movement `0.15`), `machine-place-table` (f=1430, accent `0.30`), `chest-fill-fabric` (f=1520, accent `0.29`), `payoff-sparkle-warm` (f=1585, accent `0.26`).

---

## Motion & Timing
- **Frame rate:** `30` FPS
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.enter`, `motion.easing.steady`, `motion.easing.exit`, `motion.duration.*`) serta kurva `Cinema.tsx` (`glide`, `snap`, `whip`, `settle`).
- **Safe zones:** `1080x1920` (9:16), top `>= 220px`, bottom `>= 320px`, side `>= 40px`, caption `y ≈ 1344`.

## Sign-Off
- **Status:** APPROVED (Gate 4 — persetujuan pemilik)
- **Date:** 2027-01-01
