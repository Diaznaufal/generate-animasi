# Storyboard: Atap Temu Gelang Stadion Utama Gelora Bung Karno — Cincin Baja Tanpa Tiang Tengah

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `stage-2d` (`motion-kit/cinema/Cinema.tsx`, `DepthStage.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) `storybook-paper` aktif di semua set + 5–6 bidang `DepthStage`, (2) stadion berskala 100.000 penonton & irisan kantilever 96 rangka menggantikan kabin mobil dan dialog dua tokoh, (3) properti peta Jakarta/Senayan, mistar `48 m` & `18 m`, inset `Jungkat-Jungkit`, dan lencana `Cagar Budaya · 1993` menggantikan timer HP/cangkir kopi, (4) lengkung cahaya bermotivasi fisik lintas 4 suasana (`day`, `tension`, `aha`, `gold`).
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `THE ARCHITALES` & kartu atas), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga pada `y 240–1220` agar bebas dari caption dan badge atas.
- **Stand-in, label dunia, dan kostum:**
  - Figur penonton masa kini tanpa nama di tribun dan pelataran GBK (S01, S02, S03, S05): rig `Figure` pakaian kasual modern polos (disetujui pada Gate 3). Tidak ada tokoh sejarah bernama dan tidak ada wajah karikatur tokoh nyata.
  - Label dunia di koordinat set: `5.000 ton`, `Senayan, Jakarta`, `1962`, `100.000`, `48 m`, `Gravitasi`, `Angin`, `96 Rangka`, `18 m`, `Jungkat-Jungkit`, `Cagar Budaya · 1993`.

---

## Ringkasan 5 Adegan (Estimasi 54,8 dtk / 1.644 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5.

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Kamera | Named Move | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_AtapMelayang` | 1 | 0,0–7,3 | 0–219 | `establishing-shot` | `parallax-2-5d` | `pull-back` | `day` (`warm`) |
| `S02_Lokasi_Skala48m` | 2 | 7,3–18,9 | 219–567 | `split-screen` | `slow-push-in` | `truck` | `day` (`warm`) |
| `S03_Ancaman_BebanPandang` | 3 | 18,9–28,3 | 567–849 | `comparison` | `seismic-handheld` | — | `tension` (`night`) |
| `S04_Rahasia_TemuGelang` | 4 | 28,3–42,4 | 849–1272 | `cutaway` | `focus-dive` | `dolly-zoom`, `crane` | `aha` (`night`) |
| `S05_Warisan_CagarBudaya` | 5 | 42,4–54,8 | 1272–1644 | `close-up-detail` | `parallax-2-5d` | `land` | `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_AtapMelayang` (Beat 1 — Inversion Hook)
- **Frame range:** `0–219` (est. 7,3 dtk; 17 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `new:gbk-tribune-wide`, `new:gbk-steel-overhang`, `new:weight-card-5000t`, `new:no-pillar-badge`, `kit:Figure(modern-spectator)`
- **Cerita terbaca tanpa suara:** Di dalam Stadion Utama GBK yang lapang, atap baja raksasa bertanda `5.000 ton` melayang jauh di atas tribun hijau tanpa satu pun tiang di depan penonton yang sedang menatap lapangan.
- **Composition intent:** Membuka visual paradoks seketika pada 3 detik pertama: beban atap baja besar melayang di atas ruang terbuka tanpa penyangga depan. `CoverBadge` `THE ARCHITALES` dan judul cover tampil sejak frame 0.
- **Focal point:** Bentang ujung atap baja dan kartu `5.000 ton` (`x ≈ 540, y ≈ 560`), lalu pemandangan tribun lapang di depan figur penonton tanpa tiang (`x ≈ 540, y ≈ 880`).
- **Environment and subject arrangement:** Set A (Stadion Utama GBK & Tribun Penonton). Kamera mulai agak dekat pada rangka baja atap yang menjorok di atas kursi merah dan figur penonton, lalu menarik mundur membuka lengkungan oval tribun, lapangan rumput hijau di bawah, dan tanda ikon tiang dicoret di tepi depan tribun.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit siang tropis teal-krem dengan matahari kanan-atas dan awan bergerak.
  2. `senayan-skyline` (`k: 5.5`): siluet pepohonan taman Senayan dan cakrawala Jakarta terlihat di celah atas oval.
  3. `stadium-far-bowl` (`k: 2.2`): lengkungan tribun seberang, lapangan rumput hijau bergaris, dan sisi jauh atap temu gelang.
  4. `truss-mid-frame` (`k: 1.3`): barisan rangka baja kapstan menengah dengan bukaan langit nyata.
  5. `actors` (`k: 1.0`): bentang atap baja menjorok, kartu `5.000 ton`, ikon tiang dicoret, dan dua figur penonton modern menatap lapangan lapang.
  6. `foreground` (`k: 0.62`): pita langkan beton tribun dekat, kursi merah depan, bangku kayu tribun, dan bendera kain penonton (`fabric`) mengisi sepertiga bawah.
- **Lighting & ambient:** Mood `day`; motivated light: sinar matahari siang menembus celah cincin atap + `lightBeat` sweep hangat pada f=68 saat `5.000 ton` muncul; ambient: awan meluncur, burung melintas di atas oval, bendera kain penonton berkibar pelan, debu cahaya di tribun.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `pulse-ripple`, `puppet-sway`
- **Shots:**
  1. Buka dekat di sisi atas bentang atap baja saat kartu `5.000 ton` masuk (`snap`).
  2. Geser ringan menyusuri ruang terbuka di depan tribun menuju figur penonton (`settle`).
  3. **`pull-back`** (1,8 dtk, f=135–189, jatuh di kata "tanpa satu pun tiang di depan penonton") membuka skala keseluruhan tribun dan atap melayang.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 760, zoom: 1.44, ease: "glide" }, { at: 58, cx: 540, cy: 740, zoom: 1.48, ease: "snap" }, { at: 120, cx: 540, cy: 840, zoom: 1.34, ease: "settle" }, { at: 135, cx: 540, cy: 840, zoom: 1.32, ease: "glide" }, { at: 189, cx: 540, cy: 860, zoom: 1.0, ease: "settle" }, { at: 219, cx: 540, cy: 855, zoom: 1.0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade halus 14 frame menuju peta Jakarta (`reason`: perpindahan dari ruang dalam stadion menuju kartu lokasi geografi Beat 2).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Lokasi_Skala48m` (Beat 2 — Peta Senayan, 1962, 100.000 & Bentang 48 m)
- **Frame range:** `219–567` (est. 11,6 dtk; 27 kata)
- **archetypeId:** `split-screen` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `new:map-jakarta-senayan`, `new:gbk-profile-scale-48m`, `new:counter-1962-100k`, `kit:Figure(modern-spectator)`
- **Cerita terbaca tanpa suara:** Peta Jakarta menyorot pin `Senayan, Jakarta` bersama papan `1962` dan penghitung `100.000`, lalu beralih ke potongan samping tribun dengan mistar `48 m` memanjang di atas figur penonton kecil.
- **Composition intent:** Memenuhi syarat peta lokasi di awal dan perbandingan skala nyata bangunan terhadap tinggi tubuh manusia pada format 9:16.
- **Focal point:** Pin `Senayan, Jakarta` beserta papan `1962` dan `100.000` di paruh pertama, lalu mistar bentang `48 m` di atas figur penonton `1,7 m` di paruh kedua.
- **Environment and subject arrangement:** Paruh pertama (f=0–165): kartu peta Jakarta bergaya buku cerita di tengah (`y 360–1120`) dengan cincin denyut di `Senayan, Jakarta`, diikuti papan tahun `1962` dan penghitung `100.000` penonton. Paruh kedua (f=165–348): potongan samping profil tribun Set A memperlihatkan kolom lingkar luar di kiri, bentang atap menjulur jauh ke kanan sejauh mistar `48 m`, dan figur penonton manusia berdiri di tangga bawah sebagai pembanding skala nyata.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit siang cerah berawan.
  2. `senayan-skyline` (`k: 5.5`): siluet pohon taman Senayan dan gedung Jakarta jauh.
  3. `stadium-far-bowl` (`k: 2.2`): garis lapangan rumput dan sisi seberang stadion.
  4. `truss-mid-frame` (`k: 1.3`): deretan kolom beton lingkar luar berbukaan.
  5. `actors` (`k: 1.0`): peta Jakarta + pin `Senayan, Jakarta`, papan `1962`, penghitung `100.000`, profil atap dengan mistar `48 m`, dan figur penonton modern `1,7 m`.
  6. `foreground` (`k: 0.62`): pita lantai pelataran beton dekat, bangku kayu tribun, kain bendera tepi, dan rumpun `GrassTuft` di sepertiga bawah.
- **Lighting & ambient:** Mood `day`; motivated light: matahari siang + pendar pin peta (`lightBeat` pulse di f=55); ambient: denyut cincin peta, awan meluncur, burung jauh, napas ringan pada figur pembanding skala.
- **cameraPreset:** `slow-push-in`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`
- **Shots:**
  1. Dorong fokus ke peta Jakarta dan kunci pin `Senayan, Jakarta` (`settle`) saat `1962` dan `100.000` muncul berurutan.
  2. Pindah cepat (`whip`) ke pangkal kolom luar pada profil samping tribun.
  3. **`truck`** menyamping (2,2 dtk, f=215–281, pan horizontal **310 px** dari `cx: 380` ke `cx: 690`, jatuh di kata "menjulur empat puluh delapan meter") menyusuri panjang bentang `48 m` di atas figur penonton kecil.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 520, cy: 840, zoom: 1.05, ease: "glide" }, { at: 65, cx: 490, cy: 820, zoom: 1.38, ease: "settle" }, { at: 140, cx: 530, cy: 840, zoom: 1.18, ease: "glide" }, { at: 195, cx: 380, cy: 860, zoom: 1.34, ease: "whip" }, { at: 215, cx: 380, cy: 860, zoom: 1.34, ease: "glide" }, { at: 281, cx: 690, cy: 830, zoom: 1.24, ease: "settle" }, { at: 348, cx: 560, cy: 850, zoom: 1.06, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Crossfade cepat 14 frame menuju ruang uji beban gelap (`reason`: perubahan suasana dari pengukuran skala siang hari ke simulasi ancaman beban gravitasi dan angin di Beat 3).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Ancaman_BebanPandang` (Beat 3 — Ancaman Gravitasi, Angin & Pandangan Terhalang)
- **Frame range:** `567–849` (est. 9,4 dtk; 22 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `new:single-cantilever-stress`, `new:blocked-view-pillar-sim`, `flow-arrow-connector`, `kit:Figure(modern-spectator)`
- **Cerita terbaca tanpa suara:** Satu bentang baja tunggal melengkung lalu retak ditekan panah merah `Gravitasi` dan hembusan `Angin`, lalu simulasi tiang jatuh tepat di depan penonton memutus garis pandang lapangan dengan tanda silang merah.
- **Composition intent:** Membangun dilema rekayasa secara fisik: tanpa tiang depan baja rawan patah, tetapi dengan tiang depan penonton tak bisa melihat lapangan.
- **Focal point:** Pangkal bentang baja tunggal yang menekuk retak (paruh awal), lalu tiang kolom penghalang yang jatuh di depan figur penonton (paruh akhir).
- **Environment and subject arrangement:** Set B (Irisan Mekanisme & Ruang Uji Beban). Paruh awal (f=0–160): satu rangka baja tunggal tanpa ekor penyeimbang ditekan deretan panah `Gravitasi` ke bawah dan garis hembusan `Angin` dari samping hingga melengkung dan muncul kilat retak di pangkalnya. Paruh akhir (f=160–282): tampilan menggeser ke kursi tribun di depan figur penonton — dua tiang besar jatuh tepat di depan matanya dan memotong garis pandang ke lapangan hijau dengan tanda silang merah.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit gelap tegang (`tension` / `night`, tanpa hitam pekat).
  2. `far-senayan` (`k: 4.0`): siluet pepohonan dan lampu luar stadion berkedip.
  3. `outer-ring-back` (`k: 1.35`): dinding dan barisan kolom beton belakang berbukaan.
  4. `actors` (`k: 1.0`): rangka baja tunggal menekuk, panah `Gravitasi` & `Angin` (`flow-arrow-connector`), lalu simulasi tiang jatuh memblokir pandangan figur penonton.
  5. `foreground` (`k: 0.62`): balok beton dekat, papan kayu tribun depan, dan pita rumput tepi di sepertiga bawah.
- **Lighting & ambient:** Mood `tension`; motivated light: sorot lampu stadion tajam dari celah atas + `lightBeat` flash merah-oranye saat baja retak (f=112) dan saat tiang jatuh menghalangi pandangan (f=215); ambient: garis angin bertiup kencang, getaran halus (`drift: 5`), debu jatuh.
- **cameraPreset:** `seismic-handheld`
- **objectMotionPresets:** `pulse-ripple`, `kinetic-whip`, `spring-pop`
- **Shots:**
  1. Dorong masuk ke bentang baja tunggal saat beban `Gravitasi` dan `Angin` menekan turun (`roll: -4°`).
  2. `snap` ketat pada titik retakan pangkal baja (`roll: 3°`).
  3. Geser (`whip`) ke sudut pandang figur penonton saat tiang simulasi jatuh menghalangi lapangan (`roll: 0°`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 520, cy: 820, zoom: 1.12, roll: -2, ease: "glide" }, { at: 85, cx: 560, cy: 800, zoom: 1.38, roll: -4, ease: "settle" }, { at: 120, cx: 470, cy: 780, zoom: 1.52, roll: 3, ease: "snap" }, { at: 175, cx: 610, cy: 860, zoom: 1.24, roll: 0, ease: "whip" }, { at: 225, cx: 580, cy: 850, zoom: 1.34, roll: 0, ease: "snap" }, { at: 282, cx: 540, cy: 840, zoom: 1.16, roll: 0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.50]`, 18 frame) — lingkaran terbuka tepat dari titik tumpu rangka baja untuk menyingkap rahasia sistem atap temu gelang di S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Rahasia_TemuGelang` (Beat 4 — 96 Rangka Jungkat-Jungkit, Ekor 18 m & Cincin 360°)
- **Frame range:** `849–1272` (est. 14,1 dtk; 33 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `new:cantilever-seesaw-cutaway`, `new:seesaw-analogy-inset`, `new:ring-96-trusses-360`, `new:source-card-mini`, `flow-arrow-connector`
- **Cerita terbaca tanpa suara:** Irisan rangka baja memperlihatkan ekor luar `18 m` menyeimbangkan bentang dalam `48 m` sejajar inset `Jungkat-Jungkit`, lalu sudut terangkat memperlihatkan `96 Rangka` tersambung melingkar 360 derajat menjadi cincin menyala stabil.
- **Composition intent:** Titik "aha!" rekayasa utama: membongkar dua kunci struktur secara berurutan (keseimbangan kantilever seperti jungkat-jungkit, lalu penguncian cincin 360 derajat) disertai kartu sumber akademis kecil.
- **Focal point:** Titik tumpu kolom luar dengan bentang `18 m` vs `48 m` dan inset `Jungkat-Jungkit` (paruh pertama), lalu cincin oval 360 derajat `96 Rangka` yang saling mengunci (paruh kedua).
- **Environment and subject arrangement:** Set B dalam suasana biru analitis (`aha`). Paruh pertama (f=0–255): potongan melintang satu rangka kapstan baja berimbang di atas kolom tumpu luar — ekor `18 m` di kiri menurunkan beban untuk menahan bentang `48 m` di kanan, sejajar panel inset sederhana `Jungkat-Jungkit` yang seimbang. Paruh kedua (f=255–423): sudut bertransisi naik memperlihatkan susunan `96 Rangka` di seluruh keliling oval menyambung ujung-ke-ujung menjadi cincin penuh 360 derajat dengan panah gaya biru-emas mengalir rata dan kartu sumber kecil (`PPKGBK · Rizaldy dkk. · UB`) di kanan atas (`y ≈ 310`).
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit biru analitis (`aha` / `cold`) di balik celah struktur baja.
  2. `far-senayan` (`k: 4.0`): siluet pepohonan dan tiang lampu luar yang membesar saat `dolly-zoom`.
  3. `outer-ring-back` (`k: 1.35`): barisan kolom lingkar luar dan balok cincin belakang berbukaan nyata.
  4. `actors` (`k: 1.0`): potongan kantilever berimbang `18 m` vs `48 m`, inset `Jungkat-Jungkit`, cincin oval `96 Rangka` + panah gaya 360 derajat (`flow-arrow-connector`), dan kartu sumber kecil.
  5. `foreground` (`k: 0.62`): balok lantai beton dekat, papan kayu tepi perancah, dan pita rumput luar stadion di sepertiga bawah.
- **Lighting & ambient:** Mood `aha`; motivated light: berkas cahaya miring menembus rangka baja + pendar titik tumpu + `lightBeat` pulse terang di f=125 saat jungkat-jungkit seimbang dan sweep biru-emas di f=325 saat cincin 360 derajat terkunci; ambient: partikel debu cahaya melayang, denyut aliran gaya melingkar sepanjang cincin.
- **cameraPreset:** `focus-dive`
- **objectMotionPresets:** `spring-pop`, `pulse-ripple`, `staggered-cascade`
- **Shots:**
  1. `focus-dive` ke titik tumpu kolom luar kantilever baja.
  2. **`dolly-zoom`** (2,0 dtk, f=65–125, `zoom` tetap `1.34` sementara `lens` naik `1.0 -> 1.44`, jatuh di kata "bekerja seperti jungkat-jungkit") — titik tumpu tetap ukuran sementara deretan kolom luar di latar membesar.
  3. Geser (`settle`, pan **255 px** dari `cx: 415` ke `cx: 670`) menyorot ekor `18 m` yang menahan bentang `48 m` dan inset `Jungkat-Jungkit`.
  4. **`crane`** (1,8 dtk, f=265–319, jatuh di kata "disambung melingkar menjadi cincin") mengangkat kamera ke oval 360 derajat penuh saat `96 Rangka` saling mengunci.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 440, cy: 840, zoom: 1.12, lens: 1.0, ease: "glide" }, { at: 65, cx: 415, cy: 820, zoom: 1.34, lens: 1.0, ease: "settle" }, { at: 125, cx: 415, cy: 820, zoom: 1.34, lens: 1.44, ease: "glide" }, { at: 195, cx: 670, cy: 790, zoom: 1.28, lens: 1.05, ease: "settle" }, { at: 265, cx: 540, cy: 880, zoom: 1.22, lens: 1.0, ease: "glide" }, { at: 319, cx: 540, cy: 760, zoom: 1.02, lens: 1.0, ease: "settle" }, { at: 423, cx: 540, cy: 780, zoom: 1.06, lens: 1.0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (overlay cahaya sore keemasan 42 frame, tidak memendekkan timeline) menyapu layar menuju suasana senja keemasan GBK di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Warisan_CagarBudaya` (Beat 5 — Warisan Hari Ini, Cagar Budaya 1993 & Payoff Senja)
- **Frame range:** `1272–1644` (est. 12,4 dtk termasuk buffer akhir 24 frame; 27 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `new:gbk-gold-oval-panorama`, `new:heritage-plaque-1993`, `kit:Figure(modern-spectator)`
- **Cerita terbaca tanpa suara:** Sorotan dekat cincin atap baja berkilau emas bersama lencana `Cagar Budaya · 1993`, lalu kamera mendarat lebar menampilkan seluruh oval Stadion Utama GBK berdiri utuh di senja Senayan dengan figur penonton di pelataran.
- **Composition intent:** Menutup kisah dengan kebanggaan rekayasa yang tetap bertahan lebih dari enam dekade dan menggemakan hook cincin tanpa tiang, berhenti tenang tanpa outro atau ajakan follow.
- **Focal point:** Detail sambungan cincin atap baja bermandikan sinar emas bersama lencana `Cagar Budaya · 1993`, lalu panorama penuh Stadion Utama GBK di tengah cahaya senja.
- **Environment and subject arrangement:** Kembali ke Set A (Stadion Utama GBK & Pelataran Senayan) dalam state `gold`. Mulai dekat pada garis lengkung atap temu gelang berkilau sore emas, lencana `Cagar Budaya · 1993` masuk rapi di zona atas aman (`y ≈ 330`), lalu kamera mundur mendarat penuh menampilkan seluruh bangunan stadion, deretan pohon Senayan, bendera kain pelataran, dan dua figur penonton modern memandang megahnya stadion.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit senja keemasan dengan matahari rendah di ufuk Senayan.
  2. `senayan-skyline` (`k: 5.5`): siluet cakrawala Jakarta dan pepohonan taman hangat tersapu kabut emas.
  3. `stadium-far-bowl` (`k: 2.2`): sisi jauh oval atap dan lapangan yang memantulkan sinar sore.
  4. `truss-mid-frame` (`k: 1.3`): barisan kolom lingkar luar dan 96 kapstan baja menyala di tepi cahaya.
  5. `actors` (`k: 1.0`): Stadion Utama GBK utuh dengan atap temu gelang berkilau, lencana `Cagar Budaya · 1993`, dan figur penonton modern di pelataran.
  6. `foreground` (`k: 0.62`): pita lantai pelataran batu dekat, bangku kayu, kain bendera pelataran, dan rumpun `GrassTuft` menyala emas di sepertiga bawah.
- **Lighting & ambient:** Mood `gold`; motivated light: sinar matahari senja rendah dari kiri belakang menyapu cincin baja + `lightBeat` bloom emas hangat di f=295 saat **`land`**; ambient: burung sore melintas jauh, debu emas melayang di udara senja, bendera kain dan rumput pelataran bergoyang pelan.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `staggered-cascade`, `spring-pop`, `puppet-sway`
- **Shots:**
  1. Buka dekat di lekuk atap temu gelang berkilau emas saat kalimat "masih berdiri hingga kini".
  2. Geser halus sambil menampilkan lencana `Cagar Budaya · 1993` (`settle`).
  3. **`land`** (2,2 dtk, f=255–321, jatuh di kata "strukturnya unik?") mendarat lebar dengan bloom cahaya emas, lalu tahan 51 frame (termasuk 24 frame buffer akhir) pada gambar payoff hingga selesai.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 780, zoom: 1.42, ease: "glide" }, { at: 95, cx: 560, cy: 800, zoom: 1.32, ease: "settle" }, { at: 185, cx: 520, cy: 820, zoom: 1.18, ease: "glide" }, { at: 255, cx: 540, cy: 840, zoom: 1.14, ease: "glide" }, { at: 321, cx: 540, cy: 860, zoom: 1.0, ease: "settle" }, { at: 372, cx: 540, cy: 855, zoom: 0.99, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Tidak ada (berhenti bersih pada gambar payoff setelah buffer 24 frame; tanpa outro).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit

Setiap pasangan adegan berurutan mengubah minimal 2 dimensi komposisi:
1. **S01 -> S02:** Skala & tata letak (establishing dalam tribun lebar -> split-screen peta Jakarta lalu profil potongan samping `48 m`), arah gerak (`pull-back` mundur -> `truck` horizontal 310 px).
2. **S02 -> S03:** Cahaya & ruang (siang cerah terbuka -> ruang uji beban gelap tegang `tension`), gaya kamera (`slow-push-in` / `truck` datar -> `seismic-handheld` dengan Dutch roll `-4°` + `snap` retakan).
3. **S03 -> S04:** Suasana & optik (simulasi gagal tegang merah -> ruang bedah struktur biru analitis `aha`), transisi & gerak (`whip` -> kit transition `iris` + `dolly-zoom` + `crane` ke cincin 360 derajat).
4. **S04 -> S05:** Cahaya & skala (diagram analitis biru gelap -> `light-leak` emas menuju sorotan dekat `Cagar Budaya · 1993` lalu `land` panorama penuh senja Senayan).

---

## Texture Plan (untuk Gate 5 `production-spec.json`)
Mengikuti `style-direction.md` & `channel-defaults.json` (`motion-kit/cinema/Texture.tsx`, `paper: 0.4`, `line: 0.32`):
1. `stadium-concrete-walls` (`wall`, S01, S02, S03, S04, S05): `["plaster", "stucco", "slab"]`
2. `plaza-and-tribune-floor` (`floor`, S01, S02, S03, S04, S05): `["stone", "patches"]`
3. `tribune-wood-benches` (`wood`, S01, S02, S03, S04, S05): `["wood", "woodV"]`
4. `spectator-fabric-flags` (`fabric`, S01, S02, S05): `["fabric"]`
5. `senayan-park-foliage` (S01, S02, S05): `["leaf", "grass", "grass2"]`

**Bebas tekstur:** `NarrationCaptions`, `CoverBadge`, peta Jakarta, kartu/papan angka (`5.000 ton`, `1962`, `100.000`, `48 m`, `96 Rangka`, `18 m`, `1993`), inset `Jungkat-Jungkit`, panah gaya, kartu sumber kecil, dan figur penonton modern.

---

## Audio Plan (Target ~1,8–2,0 dtk/cue, 28 cue pada ~54,8 dtk)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik (S04) dan payoff (S05). SFX di tiap aksi fisik, semua dibuat lokal via generator SFX (`generate-sfx.py` / `sfxlib.py`).
- **Narasi:** Satu trek utuh Edge-TTS `id-ID-ArdiNeural`, buffer akhir 24 frame pada gambar payoff.
- **Planned cues (28 cue lintas 5 adegan, mengikuti rentang volume `channel-defaults.json`):**
  - **S01 (4 cue):** `stadium-breeze-loop` (loop `0.05`, f=0), `pop` kartu `5.000 ton` (accent `0.28`, f=58), `stamp` ikon tiang dicoret (accent `0.32`, f=118), `whoosh` pull-back membuka tribun (movement `0.16`, f=145).
  - **S02 (6 cue):** `whoosh` masuk peta Jakarta (movement `0.16`, f=224), `ping` pin Senayan (accent `0.30`, f=274), `tap` papan `1962` (accent `0.26`, f=320), `sparkle` penghitung `100.000` (accent `0.27`, f=368), `whoosh-whip` pindah ke profil tribun (movement `0.18`, f=412), `tick-scale` truck mistar `48 m` (accent `0.28`, f=455).
  - **S03 (6 cue):** `wind-tension-loop` (loop `0.08`, f=570), `heavy-load-thud` panah gravitasi (accent `0.32`, f=620), `wind-gust` hembusan angin (movement `0.18`, f=655), `steel-crack` pangkal baja retak (accent `0.34`, f=688), `whoosh-whip` geser ke sudut penonton (movement `0.18`, f=738), `pillar-drop-clunk` tiang jatuh memblokir pandangan (accent `0.33`, f=785).
  - **S04 (7 cue):** `iris-whoosh` masuk irisan kantilever (movement `0.16`, f=855), `ding` titik tumpu seimbang (accent `0.30`, f=925), `seesaw-glide` analogi jungkat-jungkit (movement `0.16`, f=985), `tap` label ekor `18 m` (accent `0.28`, f=1045), `whoosh-crane` naik ke oval 360 derajat (movement `0.17`, f=1118), `ring-lock-chime` 96 rangka mengunci cincin (accent `0.34`, f=1170), `soft-pop` kartu sumber kecil (accent `0.24`, f=1225).
  - **S05 (5 cue):** `light-leak-swell` sapuan cahaya senja (movement `0.17`, f=1278), `senayan-birds-loop` (loop `0.04`, f=1315), `sparkle` kilau atap temu gelang (accent `0.27`, f=1375), `chime` lencana `Cagar Budaya · 1993` (accent `0.31`, f=1455), `warm-land-swell` mendarat panorama senja (movement `0.17`, f=1545).

---

## Motion & Timing
- **Frame rate:** `30 fps`
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.*`, `motion.duration.*`, `motion.transition.overlapFrames: 20`).
- **Safe zones:** Dibaca dari `.motion/creative-brief.md` (`top >= 220px`, `bottom >= 320px`, `side >= 40px`).

## Sign-Off
- **Status:** APPROVED (Gate 4)
- **Date:** 2026-12-26
