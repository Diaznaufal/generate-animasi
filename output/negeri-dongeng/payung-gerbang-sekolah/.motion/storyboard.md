# Storyboard: Payung Gerbang Sekolah — Dua Puluh Payung Tambalan di Gudang Pak Yanto

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `stage-2d` (`motion-kit/cinema/Cinema.tsx`, `DepthStage.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) `DepthStage` 5–6 bidang berjarak `k` (0,62–40) dengan bukaan gerbang, jendela gudang, dan pintu rumah yang menyingkap latar jauh, (2) tekstur halaman buku cerita aktif (`storybook-paper`, `paper: 0.4`, `line: 0.32`) pada dinding, lantai, kayu, dan kain set, (3) 20 payung tambalan lakban hitam sebagai jangkar visual dan warna berulang di seluruh 5 babak, (4) busur cuaca hujan sore -> gudang temaram -> malam bocor -> gerimis pagi keemasan.
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `NEGERI DONGENG` & judul cover), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga pada `y 250–1220` agar bebas dari caption dan badge atas.
- **Stand-in, label dunia, dan kostum:**
  - **Pak Yanto (penjaga sekolah, Indonesia, masa kini):** rig `Figure` memakai kemeja kerja penjaga sekolah hijau-abu (`color.prop.janitorShirt`) dan celana kerja gelap (S01–S03); pada S04–S05 (15 tahun kemudian, pensiun) berambut putih tipis, bahu sedikit membungkuk, mengenakan kemeja rumahan polos (disetujui pada Gate 3).
  - **Murid sekolah dasar (Indonesia, masa kini):** rig `Figure` skala anak berseragam putih-merah (`color.prop.uniformWhite`, `color.prop.uniformRed`) dan tas punggung (S01, S02).
  - **Warga berteduh / melintas & bekas murid dewasa (Indonesia, masa kini):** rig `Figure` pakaian harian modern Indonesia (kemeja kasual, jaket tipis, celana panjang) tanpa wajah dan tanpa karikatur (S01, S02, S05).
  - Label dunia di koordinat set: `20` (label ember/rak payung), `14.00` (jam dinding koridor), `15 TAHUN` (kartu lompatan waktu besar), `3` (penanda tiga ember bocor). Semua tokoh nyata tidak ada; seluruh tokoh adalah karakter komposit `kisah-hidup`.

---

## Ringkasan 5 Adegan (Estimasi 55,0 dtk / 1.650 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5.

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Kamera | Named Move | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_PayungGerbang` | 1 | 0,0–11,0 | 0–330 | `establishing-shot` | `parallax-2-5d` | `pull-back` | `cold` -> `day` (`night` -> `warm`) |
| `S02_Rutinitas_LakbanGerbang` | 2a–2b | 11,0–24,5 | 330–735 | `split-screen` | `slow-push-in` | `truck` | `day` -> `aha` (`warm`) |
| `S03_Keraguan_PayungRobek` | 3 | 24,5–33,0 | 735–990 | `close-up-detail` | `focus-dive` | `dolly-zoom` | `night` -> `tension` (`night`) |
| `S04_Lompatan_AtapBocor` | 4 | 33,0–41,0 | 990–1230 | `cutaway` | `parallax-2-5d` | `crane` | `cold` -> `night` (`night`) |
| `S05_Payoff_BarisanPayung` | 5a–5b | 41,0–55,0 | 1230–1650 | `establishing-shot` | `parallax-2-5d` | `land` | `day` -> `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_PayungGerbang` (Babak 1 — Kontras Sikap & Lompatan Waktu)
- **Frame range:** `0–330` (est. 11,0 dtk; 25 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:school-gate-rain-set`, `new:umbrella-bucket-20`, `new:taped-umbrella-prop`, `kit:Figure(pak-yanto)`, `kit:Figure(student-sd)`, `kit:Figure(bystander-modern)`
- **Cerita terbaca tanpa suara:** Di gerbang sekolah saat hujan deras, orang-orang berlari berteduh ke bawah atap sisi kiri sementara Pak Yanto justru melangkah keluar dari gudang sisi kanan membawa ember besar penuh `20` payung warna-warni berlilit lakban hitam, disusul siluet singkat barisan payung di gang sempit.
- **Composition intent:** Membuka kontras visual seketika di 3 detik pertama antara orang yang menghindari hujan dan Pak Yanto yang justru keluar membawa dua puluh payung tambalan. `CoverBadge` `NEGERI DONGENG` dan judul cover tampil sejak frame 0 di zona atas aman.
- **Focal point:** Kerumunan yang berteduh di bawah atap kiri (`x ≈ 360, y ≈ 860`), lalu bergeser lebar ke Pak Yanto dan ember `20` payung tambalan lakban di sisi kanan (`x ≈ 680, y ≈ 840`).
- **Environment and subject arrangement:** Set A (Gerbang Sekolah & Halaman Depan). Kamera mulai di sisi kiri memperlihatkan dua warga dan murid berteduh rapat di bawah kanopi gerbang saat hujan turun deras, lalu melakukan pan besar ke kanan menyingkap Pak Yanto membuka pintu gudang kayu dan melangkah ke hujan sambil mengangkat ember besar berisi 20 payung berlilit lakban hitam; di ujung adegan, `pull-back` memperlihatkan seluruh gerbang hujan dan bayangan kilas barisan payung di latar jauh.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit hujan sore mendung dingin dengan awan bergerak pelan.
  2. `far-roofs-trees` (`k: 5.0`): siluet atap rumah kampung dan tajuk pohon tinggi (`Foliage`) terlihat lewat bukaan gerbang.
  3. `school-building` (`k: 2.2`): bangunan kelas sekolah dasar (`building-shell-basic`) berlantai satu dengan dinding plester krem (`plaster`) dan jendela koridor.
  4. `gate-shed-wall` (`k: 1.25`): tembok pagar plester, gerbang besi terbuka lebar, kanopi teduh kiri, dan pintu kayu gudang (`woodV`) di sisi kanan dengan keset kain (`fabric`).
  5. `actors` (`k: 1.0`): warga berteduh di kiri, Pak Yanto berjalan keluar membawa ember `20` payung warna-warni berlilit lakban hitam, serta penanda angka `20` pada ember.
  6. `foreground` (`k: 0.65`): pita aspal halaman basah (`stone` + `patches`) dengan riak genangan, tepi trotoar dekat, dan rumpun rumput pagar (`GrassTuft`) mengisi sepertiga bawah di luar pita caption (`y ≈ 1344`).
- **Lighting & ambient:** Mood `cold` beranjak hangat di area lampu pintu gudang; motivated light: langit mendung dingin di halaman + lampu kuning hangat di atas pintu gudang + `lightBeat` sweep hangat pada f=125 saat Pak Yanto melangkah keluar membawa 20 payung; ambient: garis hujan miring di dua lapisan kedalaman, riak genangan air, daun pohon bergoyang.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`stone` + `patches`), `wood` (`woodV` pintu gudang), `fabric` (keset pintu & kain payung rak latar), `Foliage` & `GrassTuft`. Tokoh, caption, badge, dan angka `20` tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `pulse-ripple`
- **Shots:**
  1. Mulai agak dekat di sisi kiri gerbang saat orang-orang berlari masuk ke bawah atap teduh (`glide` -> `settle`).
  2. Pan horizontal besar **280 px** (2,6 dtk, f=78–156, ~108 px/dtk, aman di bawah `maxPanSpeed: 120`) dari `cx: 380` ke `cx: 660` saat Pak Yanto keluar membawa ember `20` payung tambalan lakban (`settle` -> `snap` ringan pada ember payung).
  3. **`pull-back`** (2,0 dtk, f=225–285, jatuh di kata "deretan payung memadati gang rumahnya") membuka keseluruhan gerbang hujan sebelum transisi ke gudang.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 380, cy: 860, zoom: 1.32, ease: "glide" }, { at: 78, cx: 380, cy: 850, zoom: 1.36, ease: "settle" }, { at: 156, cx: 660, cy: 840, zoom: 1.32, ease: "settle" }, { at: 205, cx: 640, cy: 830, zoom: 1.40, ease: "snap" }, { at: 225, cx: 620, cy: 835, zoom: 1.38, ease: "glide" }, { at: 285, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 330, cx: 540, cy: 850, zoom: 1.02, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade halus 14 frame menuju ruang dalam gudang S02 (`reason`: masuk dari luar gerbang hujan ke meja kerja di dalam gudang Pak Yanto).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Rutinitas_LakbanGerbang` (Babak 2 — Merawat Payung, Hujan Jam 14.00 & Ketimpangan)
- **Frame range:** `330–735` (est. 13,5 dtk; 31 kata)
- **archetypeId:** `split-screen` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:shed-workbench-tape`, `new:school-clock-1400`, `new:taped-umbrella-prop`, `kit:Figure(pak-yanto)`, `kit:Figure(student-sd)`, `kit:Figure(bystander-modern)`
- **Cerita terbaca tanpa suara:** Di meja kayu gudang, tangan Pak Yanto melilit lakban hitam pada rangka payung yang bengkok; lalu pada jam dinding `14.00` di gerbang hujan, ia menyerahkan payung tambalan ke seorang murid kecil sementara bajunya sendiri basah dan pejalan kaki melirik tumpukan payung di gudang.
- **Composition intent:** Memperlihatkan ketekunan rutin tangan Pak Yanto sekaligus kontras hangat pemberiannya terhadap pandangan remeh orang sekitar yang hanya melihat gudang penuh barang bekas.
- **Focal point:** Tangan melilit lakban hitam pada rangka payung (`x ≈ 520, y ≈ 820`) di paruh pertama, lalu jam dinding `14.00` dan momen tangan menyerahkan payung kepada murid (`x ≈ 560, y ≈ 840`) di paruh kedua.
- **Environment and subject arrangement:** Paruh awal (f=0–145) di Set B (Gudang Kecil): dinding plester dengan bukaan jendela hujan ke halaman, rak kayu berisi deretan payung tambalan, dan meja kerja tempat Pak Yanto melilit lakban hitam pada rangka payung patah. Paruh kedua (f=145–405) kembali ke Set A (Gerbang Sekolah): jam dinding koridor menunjuk `14.00`, Pak Yanto berdiri di hujan membagikan payung ke murid berseragam merah-putih (`"Pakai dulu, Nak."`), bahunya basah kuyup dengan tetes air, sementara di sisi kanan pejalan kaki memandang sekilas tumpukan payung di pintu gudang.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit hujan sore terlihat lewat jendela gudang (paruh 1) dan atas gerbang (paruh 2).
  2. `outside-yard` (`k: 3.2`): pepohonan halaman dan tirai hujan di luar jendela/koridor.
  3. `shed-gate-wall` (`k: 1.25`): dinding gudang (`room-module-basic`, `plaster`) dengan bukaan jendela berkisi kayu dan rak payung (`wood`), lalu dinding koridor dengan jam `14.00` dan pintu gudang terbuka.
  4. `actors` (`k: 1.0`): Pak Yanto melilit lakban di meja kayu (`wood`), lalu Pak Yanto menyerahkan payung tambalan terbuka ke murid SD berseragam merah-putih sementara pejalan kaki melirik dari samping.
  5. `foreground` (`k: 0.62`): tepi ember payung dekat & kain lap meja (`fabric`) pada paruh 1, lalu tepi genangan aspal basah (`stone` + `patches`) dan rumput tepi (`GrassTuft`) pada paruh 2 di sepertiga bawah.
- **Lighting & ambient:** Mood `day` beranjak ke `aha` saat momen penyerahan payung; motivated light: lampu gantung kuning di atas meja gudang + cahaya hujan dari jendela + `lightBeat` pulse hangat pada f=235 tepat saat dialog `"Pakai dulu, Nak."`; ambient: debu cahaya di bawah lampu gantung, hujan miring, tetes air di bahu Pak Yanto, riak genangan.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`stone` + `patches`), `wood` (`wood` meja & rak), `fabric` (kain lap meja & payung rak latar), `Foliage` & `GrassTuft`. Tokoh, caption, badge, dan angka jam `14.00` tanpa tekstur.
- **cameraPreset:** `slow-push-in`
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `staggered-cascade`
- **Shots:**
  1. Dorong halus ke tangan Pak Yanto melilit lakban hitam pada rangka payung patah di meja gudang (`settle`).
  2. Pindah cepat (`whip`) ke jam dinding koridor menunjuk `14.00` di sisi kiri atas gerbang.
  3. **`truck`** menyamping (2,4 dtk, f=195–267, pan **260 px** dari `cx: 410` ke `cx: 670`, ~108 px/dtk, jatuh di kata "membagikannya ke murid di gerbang") mengikuti tangan Pak Yanto menyerahkan payung ke murid, lalu melirik pejalan kaki di depan gudang (`settle`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 520, cy: 840, zoom: 1.16, ease: "glide" }, { at: 95, cx: 500, cy: 810, zoom: 1.38, ease: "settle" }, { at: 145, cx: 410, cy: 760, zoom: 1.30, ease: "whip" }, { at: 195, cx: 410, cy: 830, zoom: 1.24, ease: "glide" }, { at: 267, cx: 670, cy: 840, zoom: 1.26, ease: "settle" }, { at: 345, cx: 610, cy: 850, zoom: 1.12, ease: "glide" }, { at: 405, cx: 560, cy: 855, zoom: 1.08, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade lambat 18 frame menuju gudang senja S03 (`reason`: perubahan waktu sore menjadi sunyi dan temaram saat gerbang sekolah kosong).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Keraguan_PayungRobek` (Babak 3 — Keraguan Sunyi di Gudang Redup)
- **Frame range:** `735–990` (est. 8,5 dtk; 19 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:torn-umbrella-last`, `new:duct-tape-roll-table`, `kit:Figure(pak-yanto)`
- **Cerita terbaca tanpa suara:** Gerbang sekolah yang terlihat dari jendela gudang sudah kosong dan gelap; di meja kayu yang temaram, Pak Yanto memandangi satu payung terakhir yang kainnya robek lalu meletakkan gulungan lakban hitam pelan-pelan dan menunduk diam.
- **Composition intent:** Titik emosi paling hening dan rapuh dalam cerita: kamera menahan ruang sempit gudang sambil memperbesar kesunyian di balik jendela lewat `dolly-zoom`.
- **Focal point:** Payung terakhir yang robek di pangkuan/meja dan tangan Pak Yanto yang meletakkan gulungan lakban hitam (`x ≈ 540, y ≈ 830`).
- **Environment and subject arrangement:** Set B (Gudang Kecil Penjaga Sekolah) saat senja berubah malam (`night` -> `tension`). Lewat jendela berkisi kayu di dinding belakang, gerbang sekolah tampak sepi dan hujan tinggal gerimis tipis. Pak Yanto duduk sendiri di bangku kayu di depan meja kerja, memegang payung terakhir yang kainnya sobek, lalu meletakkan gulungan lakban hitam di atas meja dan menunduk diam.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `window-sky` (`k: 40`): langit senja gelap biru tua terlihat melalui bukaan jendela gudang.
  2. `outside-yard` (`k: 3.2`): siluet gerbang sekolah kosong dan pepohonan gelap yang membesar perlahan saat `dolly-zoom`.
  3. `shed-back-wall` (`k: 1.25`): dinding plester gelap (`plaster`), jendela kayu terbuka sebagian, dan rak payung yang kini hampir kosong.
  4. `actors-workbench` (`k: 1.0`): Pak Yanto duduk menunduk, payung terakhir yang robek, serta gulungan lakban hitam yang diletakkan di atas meja kayu (`wood`).
  5. `foreground` (`k: 0.62`): tepi bangku kayu dekat, ember kosong, dan kain lap meja (`fabric`) mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `night` -> `tension`; motivated light: lampu gantung gudang yang redup dan sedikit berkedip + kilau biru dingin dari jendela senja + `lightBeat` pulse redup-dingin pada f=150 saat gulungan lakban diletakkan di meja; ambient: debu lambat di kerucut lampu, ayunan sangat pelan lampu gantung, tetes air di luar jendela, serta `drift: 5` genggam halus untuk rasa rapuh.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `stone`), `wood` (`wood` meja & bangku), `fabric` (kain lap & sisa kain payung di rak). Tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `focus-dive`
- **objectMotionPresets:** `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Mulai sedikit mundur memperlihatkan gerbang kosong lewat jendela, lalu mendekat ke Pak Yanto dan payung robek (`settle`, `roll: -2°`).
  2. **`dolly-zoom`** (2,2 dtk, f=105–171, `zoom` tetap `1.34` sementara `lens` naik `1.0 -> 1.42`, jatuh di kata "meletakkan lakban, dan ragu apakah semua itu pernah diingat") — Pak Yanto dan lakban tetap seukuran sementara jendela gelap di belakangnya terasa menekan mendekat (`roll: -3°`).
  3. Tahan lembut di gulungan lakban dan payung robek sebelum iris menutup (`glide`, `roll: 0°`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 820, zoom: 1.10, lens: 1.0, roll: 0, ease: "glide" }, { at: 85, cx: 540, cy: 830, zoom: 1.34, lens: 1.0, roll: -2, ease: "settle" }, { at: 105, cx: 540, cy: 830, zoom: 1.34, lens: 1.0, roll: -2, ease: "glide" }, { at: 171, cx: 540, cy: 835, zoom: 1.34, lens: 1.42, roll: -3, ease: "settle" }, { at: 255, cx: 540, cy: 840, zoom: 1.38, lens: 1.30, roll: 0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.54]`, 18 frame) — lingkaran menutup dan membuka tepat dari payung robek & gulungan lakban di meja menuju kartu lompatan waktu `15 TAHUN` di S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Lompatan_AtapBocor` (Babak 4 — Lompatan Waktu 15 Tahun & Kontrakan Bocor)
- **Frame range:** `990–1230` (est. 8,0 dtk; 17 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:time-leap-card-15y`, `new:leaking-roof-buckets-3`, `kit:Figure(pak-yanto-old)`
- **Cerita terbaca tanpa suara:** Kartu waktu besar `15 TAHUN` muncul dengan jam serta matahari dan bulan berputar cepat, lalu irisan rumah kontrakan sempit memperlihatkan Pak Yanto yang kini berambut putih menaruh `3` ember plastik di lantai saat air hujan deras menetes dari celah genteng hingga ember penuh.
- **Composition intent:** Memenuhi kartu lompatan waktu besar khas `kisah-hidup` lalu langsung memperlihatkan kondisi rentan Pak Yanto di masa pensiun tanpa melodrama berlebih.
- **Focal point:** Kartu waktu besar `15 TAHUN` di sepertiga atas-tengah (`y ≈ 560`) selama 2,2 detik awal, lalu celah atap genteng bocor turun ke barisan `3` ember plastik penuh air dan figur Pak Yanto tua (`x ≈ 540, y ≈ 900`).
- **Environment and subject arrangement:** Set C (Rumah Kontrakan Sempit) dalam suasana malam hujan (`cold` -> `night`). Di awal adegan, kartu lompatan waktu besar `15 TAHUN` dengan ikon jam berputar dan pergantian matahari-bulan tampil bersih di tengah-atas, lalu kamera melakukan `crane` turun dari balok atap genteng yang bocor mengikuti tiga aliran tetesan air yang jatuh ke `3` ember plastik biru-krem di lantai semen, sementara Pak Yanto berambut putih membungkuk merapikan ember ketiga di dekat jendela bertirai kain.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit malam hujan biru dingin terlihat dari bukaan jendela dan celah atap.
  2. `far-alley-houses` (`k: 5.5`): siluet atap rumah gang di balik jendela malam.
  3. `kontrakan-wall` (`k: 1.25`): dinding dalam kontrakan plester pudar (`plaster`), bukaan jendela berkusen kayu (`woodV`) dengan tirai kain (`fabric`), serta rangka kaso kayu dan genteng bocor di atas.
  4. `actors-buckets` (`k: 1.0`): Pak Yanto pensiun berambut putih, `3` ember plastik dengan permukaan air yang naik dan beriak, serta penanda angka `3` dekat barisan ember.
  5. `foreground` (`k: 0.62`): pita tikar lantai kontrakan (`fabric`), lantai semen tambalan (`patches`), dan tepi ember paling depan mengisi sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `cold` -> `night`; motivated light: lampu kamar kontrakan redup dari atas + cahaya hujan biru dingin menembus jendela + `lightBeat` flash kilat jauh tipis di f=165 saat ember ketiga penuh; ambient: tetesan air berirama jatuh dari atap membentuk riak air di ketiga ember, tirai jendela bergoyang tertiup angin hujan, garis hujan di luar jendela.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster`), `floor` (`patches` + `sand`), `wood` (`woodV` kusen & kaso atap), `fabric` (tirai jendela & tikar lantai). Kartu `15 TAHUN`, angka `3`, tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `pulse-ripple`, `puppet-sway`
- **Shots:**
  1. Buka pada kartu lompatan waktu `15 TAHUN` berputar cepat (`snap` -> `settle`) di bagian atas irisan atap kontrakan.
  2. **`crane`** turun vertikal (2,2 dtk, f=75–141, dari `cy: 680` turun ke `cy: 900`, ~100 px/dtk, jatuh di kata "membocorkan atap kontrakannya hingga tiga ember di lantai penuh") menyusuri tetesan hujan dari celah genteng hingga mendarat di `3` ember penuh dan Pak Yanto tua.
  3. Dorong ringan ke riak air ember penuh sebelum cahaya pagi menyapu masuk (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 680, zoom: 1.18, ease: "snap" }, { at: 55, cx: 540, cy: 680, zoom: 1.22, ease: "settle" }, { at: 75, cx: 540, cy: 690, zoom: 1.22, ease: "glide" }, { at: 141, cx: 540, cy: 900, zoom: 1.28, ease: "settle" }, { at: 205, cx: 540, cy: 910, zoom: 1.34, ease: "glide" }, { at: 240, cx: 540, cy: 900, zoom: 1.30, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (overlay sapuan cahaya pagi keemasan 36 frame, tidak memendekkan timeline) membawa penonton dari malam bocor ke pagi cerah di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Payoff_BarisanPayung` (Babak 5 — Pintu Diketuk, Tangga & Barisan Payung di Gang)
- **Frame range:** `1230–1650` (est. 14,0 dtk termasuk `[Pause]` 0,4 dtk & buffer penutup 24 frame; 28 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:kontrakan-doorway-morning`, `new:alley-umbrella-parade`, `new:ladder-and-tiles-prop`, `kit:Figure(pak-yanto-old)`, `kit:Figure(adult-alumni)`
- **Cerita terbaca tanpa suara:** Pintu kayu rumah kontrakan terbuka ke cahaya pagi; di luar teras, bekas murid yang kini dewasa tersenyum membawa tangga kayu dan tumpukan genteng tanah liat baru, lalu kamera mundur mendarat menampilkan deretan payung warna-warni terbuka memadati seluruh gang sempit di bawah gerimis pagi keemasan.
- **Composition intent:** Membayar tuntas seluruh janji visual hook secara hangat tanpa satu kata nasihat pun; ditutup dengan `land` bloom keemasan dan tahan frame payoff ~24 frame tanpa outro.
- **Focal point:** Pintu kayu terbuka bermandikan sinar pagi dan bekas murid membawa tangga kayu & genteng baru (paruh awal), lalu barisan payung warna-warni yang memenuhi lorong gang menuju teras Pak Yanto (paruh akhir).
- **Environment and subject arrangement:** Set C (Teras Kontrakan & Gang Sempit) dalam suasana `day` -> `gold`. Paruh awal (f=0–225): pintu kayu kontrakan membuka lebar menampakkan tiga bekas murid yang kini dewasa berdiri hangat di teras membawa tangga kayu panjang, tumpukan genteng tanah liat baru, dan satu payung berbekas lilitan lakban lama di tangan paling depan; Pak Yanto berdiri terharu di ambang pintu. Paruh akhir (f=225–420): kamera menarik mundur lebar dan mendarat (`land`) menyusuri gang sempit kampung di bawah gerimis tipis berkilau emas, memperlihatkan deretan payung warna-warni terbuka memadati gang menuju rumah Pak Yanto, lalu menahan gambar payoff selama 24 frame.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit pagi cerah keemasan dengan matahari rendah dan awan hangat.
  2. `far-alley-houses` (`k: 5.5`): barisan rumah kampung (`building-shell-basic`), tiang listrik, dan ujung gang di kejauhan.
  3. `alley-walls-mid` (`k: 2.2`): dinding plester kiri-kanan gang (`stucco`), pot tanaman (`Foliage`), dan jemuran warga.
  4. `kontrakan-door-wall` (`k: 1.25`): fasad rumah kontrakan dengan pintu kayu terbuka lebar (`wood`), jendela bertirai (`fabric`), dan teras kecil.
  5. `actors-umbrellas` (`k: 1.0`): Pak Yanto tua di ambang pintu, tiga bekas murid dewasa membawa tangga kayu (`woodV`) dan genteng baru, lalu barisan warga berpayung warna-warni memadati gang.
  6. `foreground` (`k: 0.62`): jalan paving gang basah berkilau emas (`stone` + `patches`), tepi kanopi payung paling dekat, keset teras (`fabric`), dan rumpun rumput tepi pot (`GrassTuft`) di sepertiga bawah di luar pita caption.
- **Lighting & ambient:** Mood `day` -> `gold`; motivated light: sinar matahari pagi menerobos pintu kontrakan + pendar rim keemasan di atas kanopi payung + `lightBeat` sweep hangat pada f=68 saat pintu terbuka dan bloom keemasan (`land`) pada f=315 saat deretan payung memenuhi gang; ambient: gerimis tipis berkilau emas, debu cahaya di ambang pintu, payung-payung bergoyang lembut, burung pagi melintas jauh.
- **Texture surfaces (`Texture.tsx`):** `wall` (`plaster` / `stucco`), `floor` (`stone` + `patches`), `wood` (`wood` pintu & `woodV` tangga), `fabric` (tirai & keset teras), `Foliage` & `GrassTuft`. Tokoh, caption, dan badge tanpa tekstur.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. Dorong lembut ke pintu kayu saat ketukan terjadi dan pintu membuka ke berkas sinar pagi (`settle`).
  2. Geser hangat (`settle`) menyorot tangga kayu, tumpukan genteng baru, dan bekas murid dewasa di depan Pak Yanto.
  3. **`land`** dengan bloom keemasan (2,4 dtk, f=270–342, jatuh di kata "deretan payung memadati gang rumah Pak Yanto") mundur lebar membuka seluruh barisan payung di sepanjang gang, lalu tahan tenang 24+ frame di payoff (`glide`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 480, cy: 840, zoom: 1.32, ease: "glide" }, { at: 68, cx: 520, cy: 825, zoom: 1.40, ease: "settle" }, { at: 155, cx: 610, cy: 830, zoom: 1.26, ease: "settle" }, { at: 240, cx: 560, cy: 845, zoom: 1.22, ease: "glide" }, { at: 270, cx: 550, cy: 845, zoom: 1.20, ease: "glide" }, { at: 342, cx: 540, cy: 855, zoom: 1.0, ease: "settle" }, { at: 420, cx: 540, cy: 855, zoom: 1.0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Tidak ada (adegan terakhir; berhenti tenang pada gambar payoff selama 24 frame tanpa outro atau ajakan follow).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit
1. **S01 -> S02:** Skala berubah dari *wide establishing* luar gerbang hujan (`establishing-shot`, pan horizontal lebar 280 px) ke *split-screen* ruang kerja gudang dan sudut jam `14.00` (`slow-push-in` + `truck`); suasana bergeser dari mendung dingin (`cold`) ke cahaya lampu kerja hangat (`day` -> `aha`).
2. **S02 -> S03:** Skala menyempit dari interaksi dua tokoh di gerbang ramai ke *close-up* sunyi satu tokoh di meja gudang (`close-up-detail`, `focus-dive` + `dolly-zoom` dengan `roll` dan `drift`); suasana jatuh dari hangat (`day`/`aha`) ke biru senja temaram (`night`/`tension`).
3. **S03 -> S04:** Berpindah dari ruang sempit statis dengan `iris` ke kartu waktu besar `15 TAHUN` dan irisan vertikal rumah kontrakan (`cutaway`, gerak `crane` turun vertikal dari atap ke 3 ember); warna bergeser ke malam hujan dingin (`cold`/`night`) dengan tokoh menua berambut putih.
4. **S04 -> S05:** Berpindah lewat `light-leak` pagi dari interior gelap sempit ke pembukaan pintu dan bentangan luas lorong gang penuh payung (`establishing-shot`, `land` mundur lebar); cahaya melonjak dari malam dingin (`night`) ke pagi keemasan (`day` -> `gold`).

---

## Audio Plan (`channel-defaults.json` · Negeri Dongeng)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik dan payoff. SFX di tiap aksi fisik (`secondsPerCue <= 2` -> 31 cue terencana untuk ~55 detik). Loudness akhir ditargetkan `-14 LUFS` (`±1 LU`, true peak `<= -1 dB`).
- **Voiceover:** Edge-TTS `id-ID-ArdiNeural` dari teks bersih `.motion/script.md` bagian 3 (120 kata, ~55 detik total).
- **Music & ambient loops (volume `0.03–0.11`):**
  - `music-bed`: musik bed lembut reflektif sepanjang video (`0.18` di S01–S02, turun lembut `0.14` di S03 keraguan, naik hangat `0.22` di S05 payoff).
  - `loop-rain-school` (S01 & S02b, `0.06`): rintik hujan sore di halaman sekolah.
  - `loop-rain-shed` (S02a & S03, `0.04`): suara hujan teredam di balik jendela gudang.
  - `loop-rain-roof` (S04, `0.08`): hujan deras menimpa atap genteng kontrakan.
  - `loop-drizzle-morning` (S05, `0.05`): gerimis pagi tipis dan kicau burung jauh.
- **Planned SFX cues (31 cue, rata-rata ~1,8 dtk/cue):**
  - **S01 (6 cue):** `school-bell` (f=8, accent `0.28`), `loop-rain-school` (f=12, loop `0.06`), `footsteps-puddle` (f=45, movement `0.15`), `shed-door-creak` (f=98, movement `0.16`), `bucket-thud` (f=145, accent `0.26`), `umbrella-pop` (f=210, accent `0.28`).
  - **S02 (8 cue):** `whoosh-soft` (f=332, movement `0.15`), `loop-rain-shed` (f=338, loop `0.04`), `tape-rip` (f=375, accent `0.27`), `metal-rib-click` (f=425, accent `0.25`), `whip-whoosh` (f=475, movement `0.17`), `clock-chime-2` (f=500, accent `0.30`), `umbrella-open` (f=555, accent `0.29`), `puddle-step-kid` (f=635, movement `0.15`).
  - **S03 (4 cue):** `rain-fade-down` (f=740, loop `0.04`), `cloth-tear-soft` (f=795, accent `0.24`), `tape-set-wood` (f=860, accent `0.28`), `lamp-hum-dim` (f=920, loop `0.05`).
  - **S04 (7 cue):** `iris-whoosh` (f=988, movement `0.16`), `clock-spin-fast` (f=1002, movement `0.18`), `time-card-ding` (f=1040, accent `0.31`), `loop-rain-roof` (f=1060, loop `0.08`), `water-drip-bucket-1` (f=1105, accent `0.26`), `water-drip-bucket-2` (f=1155, accent `0.29`), `water-drip-bucket-3` (f=1198, accent `0.32`).
  - **S05 (6 cue):** `light-leak-shimmer` (f=1230, movement `0.16`), `door-knock-wood` (f=1255, accent `0.32`), `door-open-creak` (f=1295, movement `0.16`), `ladder-tile-clink` (f=1375, accent `0.27`), `umbrella-chorus-pop` (f=1495, accent `0.30`), `payoff-sparkle-warm` (f=1560, accent `0.26`).

---

## Motion & Timing
- **Frame rate:** `30` FPS
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.enter`, `motion.easing.steady`, `motion.easing.exit`, `motion.duration.*`) serta kurva `Cinema.tsx` (`glide`, `snap`, `whip`, `settle`).
- **Safe zones:** `1080x1920` (9:16), top `>= 220px`, bottom `>= 320px`, side `>= 40px`, caption `y ≈ 1344`.

## Sign-Off
- **Status:** APPROVED (Gate 4 — persetujuan pemilik)
- **Date:** 2026-12-28
