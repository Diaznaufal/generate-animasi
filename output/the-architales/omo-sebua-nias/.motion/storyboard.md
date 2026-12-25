# Storyboard: Omo Sebua Nias — Rumah Kayu Tanpa Paku Penahan Gempa

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `stage-2d` (`motion-kit/cinema/Cinema.tsx`, `DepthStage.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3 dengan kostum `nias-selatan-adat`)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) `storybook-paper` aktif di semua set + 5–6 bidang `DepthStage`, (2) arsitektur vertikal ~20 m & irisan rekayasa menggantikan dialog kabin mobil, (3) properti geografi & gaya geser menggantikan timer HP/gelas kopi, (4) lengkung cahaya bermotivasi fisik lintas 4 suasana (`day`, `tension`/`night`, `aha`, `gold`).
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `THE ARCHITALES` & kartu atas), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Zona fokus visual utama dijaga pada `y 220–1240` agar tidak bertabrakan dengan caption atau kartu atas.
- **Stand-in, label dunia (`NameTag`/`Chip`), dan kostum:**
  - Figur warga Nias Selatan tanpa nama (S03, S07): rig `Figure` dengan `costume="nias-selatan-adat"` (`status: rekonstruksi`, warna merah-kuning-hitam polos tanpa mengarang motif). Tidak ada tokoh bernama.
  - Label dunia di koordinat set: `Mw 8,6`, `Desa Bawömataluo · 270 mdpl`, `~20 m`, `6 Lantai`, `Tanpa Paku Besi`, `28 Maret 2005`, `Ehomo`, `Batu Umpak`, `Ndriwa`, `Pasak Kayu`, `Cagar Budaya Nasional`, `UNESCO Tentative List · 2009`.

---

## Ringkasan 7 Adegan (Estimasi 64,0 dtk / 1920 frame @ 30fps)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5.

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Kamera | Named Move | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook` | 1 | 0,0–7,0 | 0–210 | `comparison` | `parallax-2-5d` | `pull-back` | `day` -> `tension` (`warm`) |
| `S02_Peta_Bawomataluo` | 2a | 7,0–14,5 | 210–435 | `establishing-shot` | `slow-push-in` | — | `day` (`warm`) |
| `S03_Skala_OmoSebua` | 2b | 14,5–21,0 | 435–630 | `split-screen` | `parallax-2-5d` | `crane` | `day` (`warm`) |
| `S04_Ancaman_Gempa` | 3 | 21,0–34,0 | 630–1020 | `cutaway` | `seismic-handheld` | — | `tension` -> `night` (`night`) |
| `S05_Kolong_BatuUmpak` | 4a | 34,0–42,5 | 1020–1275 | `cutaway` | `focus-dive` | `dolly-zoom`, `truck` | `aha` (`night`) |
| `S06_Ndriwa_Pasak` | 4b | 42,5–49,5 | 1275–1485 | `close-up-detail` | `slow-push-in` | — | `aha` (`night`) |
| `S07_Warisan_Payoff` | 5 | 49,5–64,0 | 1485–1920 | `establishing-shot` | `parallax-2-5d` | `land` | `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook` (Beat 1 — Inversion Hook)
- **Frame range:** `0–210` (est. 7,0 dtk; 19 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `new:omo-sebua-exterior`, `new:concrete-building-cracked`, `new:seismograph-card`, `new:no-nail-badge`, `new:bawomataluo-hills`
- **Cerita terbaca tanpa suara:** Tanah bergetar hebat dengan kartu `Mw 8,6`; gedung beton di kiri retak lalu ambruk, sementara rumah kayu beratap menjulang tanpa paku di kanan hanya mengayun lalu berdiri tegak.
- **Composition intent:** Perbandingan sisi-ke-sisi dalam satu dunia bukit agar kontras beton vs kayu langsung terbaca pada 3 detik pertama. `CoverBadge` `THE ARCHITALES` dan judul cover tampil sejak frame 0.
- **Focal point:** Gedung beton runtuh (kiri, awal scene) lalu bergeser ke siluet menjulang Omo Sebua yang kembali tegak (kanan, akhir scene).
- **Environment and subject arrangement:** Set A (Bukit Bawömataluo) dengan gedung beton representatif di kiri (`x ≈ 300`) dan Omo Sebua di kanan (`x ≈ 760`). Kartu seismograf `Mw 8,6` muncul di kiri atas (`y ≈ 310`, di bawah zona badge); ikon paku dicoret muncul di dekat atap Omo Sebua saat kalimat kedua.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit siang mendung hangat ke tegang.
  2. `far-hills` (`k: 5.0`): perbukitan hijau Nias Selatan.
  3. `mid-village` (`k: 2.0`): siluet pepohonan dan atap desa jauh.
  4. `set-back` (`k: 1.25`): garis bukit dan celah kolong panggung.
  5. `actors` (`k: 1.0`): gedung beton (kiri) dan Omo Sebua (kanan).
  6. `foreground` (`k: 0.62`): pita batu plaza retak/bergetar dan rumpun `GrassTuft` di sepertiga bawah.
- **Lighting & ambient:** Mood `day` (0–75) ke `tension` (75–210); motivated light: matahari tertutup debu runtuhan + kilatan retakan beton (`lightBeat` di f=65 saat "ambruk"); ambient: awan bergerak dan kepulan debu jatuh.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `spring-pop`, `pulse-ripple`
- **Shots:**
  1. Buka dekat di sisi kiri pada gedung beton yang bergetar hebat (roll `-3°` + impact shake) saat "ambruk dihantam gempa 8,6".
  2. Geser cepat (`settle`, pan **320 px**) ke sisi kanan menuju Omo Sebua yang mengayun elastis.
  3. **`pull-back`** (1,8 dtk, f=145–199, jatuh di kata "tetap berdiri") membuka perbandingan utuh kedua sisi.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 360, cy: 900, zoom: 1.38, roll: -3, ease: "glide" }, { at: 72, cx: 390, cy: 910, zoom: 1.48, roll: 3, ease: "snap" }, { at: 120, cx: 710, cy: 860, zoom: 1.35, roll: 0, ease: "settle" }, { at: 145, cx: 700, cy: 850, zoom: 1.32, ease: "glide" }, { at: 199, cx: 540, cy: 920, zoom: 1.0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kamera melanjutkan gerak keluar dengan crossfade halus 18 frame ke peta lokasi (`reason`: perpindahan dari adegan hook ke peta geografi Beat 2).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Peta_Bawomataluo` (Beat 2a — Geografi & Lokasi)
- **Frame range:** `210–435` (est. 7,5 dtk; 21 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `new:map-sumatra-nias`, `new:location-pin-card`, `new:bawomataluo-hilltop-wide`
- **Cerita terbaca tanpa suara:** Peta Pulau Sumatra menyorot Pulau Nias Selatan dan Desa Bawömataluo, lalu membuka pemandangan desa adat di puncak bukit `270 mdpl`.
- **Composition intent:** Memenuhi aturan wajib profil The Architales (peta/kartu lokasi muncul di awal) lalu mendarat ke geografi bukit Bawömataluo.
- **Focal point:** Pin berdenyut `Desa Bawömataluo` di ujung selatan Pulau Nias, lalu puncak bukit desa berundak.
- **Environment and subject arrangement:** Paruh pertama (f=0–115): peta Sumatra–Nias bergaya buku cerita di tengah (`y 360–1160`) dengan riak pin `Nias Selatan, Sumatera Utara`. Paruh kedua (f=115–225): kamera masuk ke Set A lebar menampilkan bukit datar 270 mdpl dengan deretan atap *omo hada* mengapit plaza dan label elevasi `270 mdpl`.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit siang tropis teal-krem.
  2. `far-hills` (`k: 5.0`): garis laut Samudra Hindia dan cakrawala bukit.
  3. `mid-village` (`k: 2.0`): barisan atap *omo hada* kanan-kiri dan pepohonan `Foliage`.
  4. `set-back` (`k: 1.25`): kontur teras bukit dan tangga batu masuk desa.
  5. `actors` (`k: 1.0`): peta Sumatra–Nias (bagian awal) lalu siluet Omo Sebua di ujung plaza (bagian akhir).
  6. `foreground` (`k: 0.62`): bingkai dedaunan tepi bukit dan anak tangga batu dekat di sepertiga bawah.
- **Lighting & ambient:** Mood `day`; motivated light: sinar matahari pagi-siang miring dari kanan atas; ambient: awan melintas, burung jauh terbang, denyut cincin pin peta.
- **cameraPreset:** `slow-push-in`
- **objectMotionPresets:** `spring-pop`, `pulse-ripple`, `staggered-cascade`
- **Shots:**
  1. Peta Sumatra lebar lalu mendorong fokus ke Pulau Nias Selatan (`settle` pada pin Bawömataluo).
  2. Meluncur mulus ke panorama bukit Bawömataluo `270 mdpl` menuju fasad Omo Sebua.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 840, zoom: 1.02, ease: "glide" }, { at: 70, cx: 480, cy: 890, zoom: 1.55, ease: "settle" }, { at: 120, cx: 540, cy: 860, zoom: 1.08, ease: "glide" }, { at: 215, cx: 540, cy: 820, zoom: 1.28, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kamera meluncur turun ke kaki tangga Omo Sebua (`move`: kamera mendorong turun menuju dasar bangunan yang menjadi titik awal crane di S03).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Skala_OmoSebua` (Beat 2b — Skala Tinggi & Tanpa Paku)
- **Frame range:** `435–630` (est. 6,5 dtk; 15 kata)
- **archetypeId:** `split-screen` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `new:omo-sebua-exterior`, `new:six-story-silhouette`, `new:height-ruler-20m`, `new:no-nail-badge`, `kit:Figure(costume="nias-selatan-adat")`
- **Cerita terbaca tanpa suara:** Kamera naik dari warga berkostum adat Nias Selatan di tangga batu menyusuri tinggi atap Omo Sebua `~20 m` sejajar gedung `6 lantai`, diakhiri cap tanpa paku besi.
- **Composition intent:** Memanfaatkan tinggi vertikal 9:16 untuk membandingkan skala nyata bangunan terhadap tubuh manusia dan gedung 6 lantai (aturan wajib profil channel).
- **Focal point:** Figur warga berkostum adat Nias Selatan (`nias-selatan-adat`, tinggi proporsional ~1,7 m) di tangga bawah, lalu puncak atap Omo Sebua sejajar garis `~20 m` / `6 Lantai`.
- **Environment and subject arrangement:** Kiri (`x ≈ 350`): Omo Sebua tampak penuh dari batu umpak sampai ujung bubungan atap; tepat di kaki tangga berdiri figur warga berkostum `nias-selatan-adat` mendongak. Kanan (`x ≈ 780`): siluet perbandingan gedung modern `6 Lantai` dengan garis mistar `~20 m` naik bertahap.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit siang cerah berawan tinggi.
  2. `far-hills` (`k: 5.0`): puncak bukit jauh di belakang atap.
  3. `mid-village` (`k: 2.0`): atap *omo hada* lebih rendah di samping untuk menonjolkan tinggi Omo Sebua.
  4. `set-back` (`k: 1.25`): tangga batu megalitik dan pilar kolong belakang.
  5. `actors` (`k: 1.0`): Omo Sebua, figur `nias-selatan-adat`, mistar `~20 m`, dan siluet `6 Lantai`.
  6. `foreground` (`k: 0.62`): anak tangga batu depan dan rumput `GrassTuft` di sepertiga bawah.
- **Lighting & ambient:** Mood `day`; motivated light: sinar matahari menyorot lereng atap curam; ambient: awan meluncur pelan, daun bergoyang, animasi bernapas tipis pada figur warga.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `staggered-cascade`, `spring-pop`, `puppet-sway`
- **Shots:**
  1. Buka dekat di kaki tangga menampilkan figur warga `nias-selatan-adat` di samping kolong Omo Sebua.
  2. **`crane`** vertikal (2,0 dtk, f=35–95, pan vertikal **320 px**, jatuh di kata "menjulang sekitar dua puluh meter") naik menyusuri tinggi atap hingga sejajar mistar `~20 m` dan `6 Lantai`.
  3. Tarik ringan lalu `snap` lencana `Tanpa Paku Besi` di dekat sambungan kayu.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 460, cy: 1120, zoom: 1.42, ease: "glide" }, { at: 35, cx: 480, cy: 1100, zoom: 1.38, ease: "glide" }, { at: 95, cx: 540, cy: 780, zoom: 1.15, ease: "settle" }, { at: 155, cx: 540, cy: 860, zoom: 1.02, ease: "snap" }, { at: 190, cx: 540, cy: 840, zoom: 1.06, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kamera menukik turun ke bawah tanah dengan crossfade cepat 18 frame (`reason`: perpindahan lokasi dari permukaan desa ke irisan lempeng bawah laut Beat 3).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 04: `S04_Ancaman_Gempa` (Beat 3 — Zona Subduksi & Gempa 28 Maret 2005)
- **Frame range:** `630–1020` (est. 13,0 dtk; 35 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `new:tectonic-subduction-cutaway`, `new:concrete-city-block`, `new:date-plate-2005`, `flow-arrow-connector`
- **Cerita terbaca tanpa suara:** Dua lempeng di bawah laut Sumatra bertabrakan pada `28 Maret 2005`, mengirim gelombang seismik naik ke permukaan hingga kolom beton kaku retak dan patah.
- **Composition intent:** Membangun taruhan fisik yang nyata (bukan teks abstrak): dari tumbukan lempeng bawah laut naik ke kegagalan struktur beton kaku di permukaan.
- **Focal point:** Garis tumbukan lempeng bercahaya oranye (`flow-arrow-connector`), lalu kolom gedung beton yang retak patah.
- **Environment and subject arrangement:** Set B (Irisan Tektonik & Kota Beton). Paruh bawah dunia (f=0–165): irisan bawah laut menampilkan dua lempeng tektonik Sumatra saling menekan, pelat tanggal `28 Maret 2005` muncul saat gempa pecah dengan `pulse-ripple` menyebar ke atas. Paruh atas dunia (f=165–390): kamera naik ke permukaan kota beton yang bergetar keras, jendela berkedip, kolom kaku patah miring.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit malam/tegang biru gelap (tanpa hitam pekat).
  2. `far-sea` (`k: 4.5`): permukaan Samudra Hindia dan garis pantai jauh.
  3. `mid-tectonic` (`k: 2.2`): lapisan kerak bumi dan zona patahan bercahaya.
  4. `set-back` (`k: 1.25`): deretan gedung beton bertingkat berjendela terbuka.
  5. `actors` (`k: 1.0`): dua lempeng tektonik + panah dorong (bawah) dan kolom gedung beton retak (atas).
  6. `foreground` (`k: 0.65`): pita aspal retak dekat dan bongkahan beton di sepertiga bawah.
- **Lighting & ambient:** Mood `tension` (0–180) ke `night` (180–390); motivated lights: pendar garis tumbukan lempeng bawah laut + lampu jendela gedung berkedip; `lightBeat` flash oranye saat tumpukan energi lepas (f=125) dan saat kolom patah (f=315); ambient: riak seismik berdenyut, kedipan jendela, debu naik.
- **cameraPreset:** `seismic-handheld`
- **objectMotionPresets:** `pulse-ripple`, `kinetic-whip`, `spring-pop`
- **Shots:**
  1. Mendorong ke zona tumbukan lempeng bawah laut saat "zona tumbukan lempeng Sumatra".
  2. Impact shake + pelat `28 Maret 2005` meledakkan gelombang naik.
  3. **`whip`** ke atas (pan vertikal **300 px**) menuju deretan gedung beton yang bergetar dengan roll `-5°` dan `drift: 6`.
  4. Zoom ketat ke kolom beton kaku yang retak lalu patah (`snap`).
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 1160, zoom: 1.12, ease: "glide" }, { at: 105, cx: 540, cy: 1120, zoom: 1.42, roll: -2, ease: "settle" }, { at: 150, cx: 540, cy: 1120, zoom: 1.46, roll: 4, ease: "snap" }, { at: 185, cx: 540, cy: 820, zoom: 1.15, roll: -5, ease: "whip" }, { at: 270, cx: 500, cy: 840, zoom: 1.32, roll: 3, ease: "glide" }, { at: 325, cx: 520, cy: 870, zoom: 1.56, roll: -4, ease: "snap" }, { at: 385, cx: 540, cy: 880, zoom: 1.36, roll: 0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.62]`, 20 frame) — tirai lingkaran terbuka dari siluet kolong rumah Omo Sebua untuk menyingkap rahasia teknik di Beat 4.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Kolong_BatuUmpak` (Beat 4a — Rahasia Tiang *Ehomo*, Batu Umpak & Analogi Meja)
- **Frame range:** `1020–1275` (est. 8,5 dtk; 29 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `new:omo-undercroft-cutaway`, `new:ehomo-umpak-detail`, `new:table-tile-analogy-inset`, `flow-arrow-connector`
- **Cerita terbaca tanpa suara:** Di kolong Omo Sebua, tiang kayu `Ehomo` hanya duduk bebas di atas `Batu Umpak` datar sehingga mengayun halus saat tanah bergeser, dibandingkan dengan meja kayu yang meluncur di atas ubin licin.
- **Composition intent:** Titik "aha!" rekayasa pertama: membongkar prinsip *base isolation* secara visual lewat potongan kaki tiang + analogi rumah tangga Indonesia.
- **Focal point:** Celah kontak antara ujung bawah tiang `Ehomo` dan permukaan `Batu Umpak`, lalu panel inset meja kayu di atas ubin licin.
- **Environment and subject arrangement:** Set C (Irisan Kolong Omo Sebua). Tengah (`x ≈ 520, y ≈ 860`): irisan besar tiang utama *ehomo* yang duduk bebas di atas *batu umpak* (panah kecil `flow-arrow-connector` menunjukkan gerak geser horizontal tanpa paku/cor). Kanan (`x ≈ 780, y ≈ 680`): kartu/inset dunia menampilkan meja kayu mini meluncur mulus di atas ubin licin ketika lantai digeser.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): latar biru analitis (`aha`) terlihat lewat celah antar tiang.
  2. `far-village` (`k: 3.5`): siluet bukit dan atap seberang yang membesar dramatis saat `dolly-zoom`.
  3. `set-back` (`k: 1.3`): baris belakang tiang *ehomo* dan bingkai balok lantai atas dengan bukaan nyata.
  4. `actors` (`k: 1.0`): tiang utama `Ehomo` di atas `Batu Umpak`, label dunia, panah geser, dan inset analogi meja.
  5. `foreground` (`k: 0.60`): pita tanah berbatu dekat, tepi batu umpak depan, dan rumput pinggir kolong di sepertiga bawah.
- **Lighting & ambient:** Mood `aha`; motivated light: berkas cahaya miring menembus celah antar-tiang kolong; `lightBeat` denyut hangat pada garis kontak batu umpak (f=85 saat "duduk di atas batu datar"); ambient: debu cahaya melayang dan ayunan elastis halus.
- **cameraPreset:** `focus-dive`
- **objectMotionPresets:** `spring-pop`, `puppet-sway`, `pulse-ripple`
- **Shots:**
  1. `focus-dive` masuk ke kolong tiang *ehomo*.
  2. **`dolly-zoom`** (2,0 dtk, f=45–105, `zoom` tetap `1.35` sementara `lens` naik `1.0 -> 1.45`, jatuh di kata "duduk di atas batu datar") — tiang *ehomo* tetap ukuran, latar bukit di celah kolong membesar.
  3. **`truck`** menyamping (1,6 dtk, f=145–193, jatuh di kata "meja kayu di atas ubin licin") menggeser fokus ke inset meja kayu yang meluncur mulus saat lantai bergetar.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 840, zoom: 1.08, lens: 1.0, ease: "glide" }, { at: 45, cx: 520, cy: 880, zoom: 1.35, lens: 1.0, ease: "settle" }, { at: 105, cx: 520, cy: 880, zoom: 1.35, lens: 1.45, ease: "glide" }, { at: 145, cx: 520, cy: 850, zoom: 1.30, lens: 1.15, ease: "glide" }, { at: 193, cx: 740, cy: 760, zoom: 1.38, lens: 1.0, ease: "settle" }, { at: 250, cx: 660, cy: 800, zoom: 1.24, lens: 1.0, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kamera meluncur naik-kiri di dalam kolong yang sama menuju simpul tiang miring (`move`: satu set kolong bersambung langsung ke S06).
- **tokenOverrides:** `lightStates.night`

---

### Scene 06: `S06_Ndriwa_Pasak` (Beat 4b — Tiang Silang *Ndriwa* & Pasak Kayu Lentur)
- **Frame range:** `1275–1485` (est. 7,0 dtk; 10 kata + buffer transisi)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `new:ndriwa-cross-bracing`, `new:wooden-peg-joint`, `new:source-card-mini`, `flow-arrow-connector`
- **Cerita terbaca tanpa suara:** Panah gaya dorong gempa dari samping menghantam kolong, lalu diserap dan diredam oleh tiang silang miring `Ndriwa` dan `Pasak Kayu` yang melentur tanpa patah.
- **Composition intent:** Menutup penjelasan teknik dengan visual mekanisme peredam gaya geser + kartu sumber akademis kecil tanpa membebani narasi.
- **Focal point:** Simpul huruf V/X tiang miring `Ndriwa` (kiri-tengah), lalu detail sambungan `Pasak Kayu` (kanan).
- **Environment and subject arrangement:** Masih di Set C (Kolong Omo Sebua), framing lebih dekat. Panah oranye (`flow-arrow-connector`) mendorong dari samping kiri, lalu berubah warna/mereda saat energi menyebar lewat tiang miring `Ndriwa` dan sambungan `Pasak Kayu` yang melentur. Kartu sumber kecil (`Gruber & Herbig · Pranata dkk.`) muncul tenang di kanan atas (`y ≈ 310`).
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): biru analitis tenang di balik kolong.
  2. `far-village` (`k: 3.5`): bayangan atap desa jauh.
  3. `set-back` (`k: 1.3`): balok lantai panggung atas dan tiang baris belakang.
  4. `actors` (`k: 1.0`): rangka silang `Ndriwa`, detail `Pasak Kayu`, panah gaya geser, dan kartu sumber kecil.
  5. `foreground` (`k: 0.60`): ujung balok kayu gelap dekat dan rumput tepi kolong di sepertiga bawah.
- **Lighting & ambient:** Mood `aha`; motivated light: sorot cahaya hangat menembus simpul silang *ndriwa* (`lightBeat` pulse di f=95 saat "meredam dorongan samping"); ambient: debu melayang dan lenturan elastis pasak.
- **cameraPreset:** `slow-push-in`
- **objectMotionPresets:** `spring-pop`, `pulse-ripple`, `puppet-sway`
- **Shots:**
  1. Dorong fokus ke rangka silang V/X `Ndriwa` saat panah gaya samping menghantam.
  2. Geser cepat (`snap`, pan **260 px**) ke sambungan `Pasak Kayu` yang melentur menahan dorongan, lalu sedikit mundur menampakkan kartu sumber kecil.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 430, cy: 840, zoom: 1.25, ease: "glide" }, { at: 75, cx: 410, cy: 820, zoom: 1.48, ease: "settle" }, { at: 120, cx: 670, cy: 790, zoom: 1.52, ease: "snap" }, { at: 205, cx: 560, cy: 830, zoom: 1.18, ease: "glide" }]`
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (overlay 45 frame, tidak memendekkan timeline) menyapu cahaya sore emas menuju panorama warisan S07.
- **tokenOverrides:** `lightStates.night`

---

### Scene 07: `S07_Warisan_Payoff` (Beat 5 — Warisan Hari Ini & Pertanyaan Pemantik)
- **Frame range:** `1485–1920` (est. 14,5 dtk termasuk buffer akhir 20 frame; 39 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `new:bawomataluo-gold-panorama`, `new:omo-sebua-exterior`, `new:heritage-cards-2009`, `new:no-nail-badge`, `kit:Figure(costume="nias-selatan-adat")`
- **Cerita terbaca tanpa suara:** Cahaya sore emas menyapu Omo Sebua dan Desa Bawömataluo bersama warga berkostum adat Nias Selatan, menampilkan lencana `Cagar Budaya Nasional` dan `UNESCO Tentative List · 2009` sebelum berhenti tenang di siluet penuh desa.
- **Composition intent:** Payoff emosional yang menggemakan hook ("tanpa sebatang paku pun") dan menutup dengan kebanggaan arsitektur Nusantara tanpa outro atau ajakan follow.
- **Focal point:** Omo Sebua bermandikan cahaya keemasan di pusat plaza Bawömataluo, didampingi figur warga `nias-selatan-adat` di tangga batu.
- **Environment and subject arrangement:** Set A (Bukit & Plaza Bawömataluo) dalam state `gold`. Kamera mundur dari kolong hingga menampilkan seluruh siluet Omo Sebua dan deretan *omo hada*. Lencana `Cagar Budaya Nasional` dan kartu `UNESCO Tentative List · 2009` muncul berurutan (`staggered-cascade`) di zona aman atas (`y ≈ 310–420`), jauh dari pita caption.
- **Depth planes (`DepthStage`, skala `k`):**
  1. `sky` (`k: 40`): langit sore keemasan dengan matahari rendah bercahaya hangat.
  2. `far-hills` (`k: 5.0`): perbukitan Nias Selatan bermandikan kabut emas.
  3. `mid-village` (`k: 2.0`): deretan *omo hada* dan pohon tropis menyala di tepi cahaya.
  4. `set-back` (`k: 1.25`): plaza batu megalitik dan tangga berundak.
  5. `actors` (`k: 1.0`): Omo Sebua megah, figur warga `nias-selatan-adat` berdiri di plaza, lencana warisan.
  6. `foreground` (`k: 0.62`): pita batu plaza dekat dan rumpun rumput `GrassTuft` menyala emas di sepertiga bawah.
- **Lighting & ambient:** Mood `gold`; motivated light: sinar matahari sore rendah dari kiri belakang menyapu bubungan atap + `lightBeat` bloom hangat saat **`land`** (f=360); ambient: burung melintas jauh, debu emas melayang di udara sore, daun bergoyang pelan.
- **cameraPreset:** `parallax-2-5d`
- **objectMotionPresets:** `staggered-cascade`, `spring-pop`, `puppet-sway`
- **Shots:**
  1. Buka sedang di depan Omo Sebua saat "tanpa sebatang paku pun" (ikon paku dicoret muncul singkat menggemakan Beat 1).
  2. Geser halus memperlihatkan seluruh plaza saat kartu `Cagar Budaya Nasional` dan `UNESCO Tentative List · 2009` hadir.
  3. **`land`** (2,2 dtk, f=335–401, jatuh di kata "rekayasa serupa") mendarat penuh dengan bloom cahaya emas, lalu tahan 20–34 frame pada gambar payoff hingga selesai.
- **cameraKeys (relatif scene):** `[{ at: 0, cx: 540, cy: 900, zoom: 1.38, ease: "glide" }, { at: 115, cx: 560, cy: 860, zoom: 1.24, ease: "settle" }, { at: 245, cx: 520, cy: 840, zoom: 1.14, ease: "glide" }, { at: 335, cx: 540, cy: 860, zoom: 1.12, ease: "glide" }, { at: 401, cx: 540, cy: 910, zoom: 1.0, ease: "settle" }]`
- **focusPulls:** none
- **Transition:** Tidak ada (berhenti bersih pada gambar payoff setelah buffer 20 frame; tanpa outro).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit

Setiap pasangan adegan berurutan mengubah minimal 2 dimensi komposisi:
1. **S01 -> S02:** Skala & subjek (perbandingan 2 bangunan di bukit -> peta top-down Sumatra–Nias lalu panorama jauh), arah gerak (pan horizontal kiri-ke-kanan -> push-in ke pin peta).
2. **S02 -> S03:** Format & sudut (establishing lebar horizontal -> split-screen vertikal sejajar `~20 m` vs `6 Lantai`), arah kamera (push-in datar -> `crane` naik vertikal dari figur warga).
3. **S03 -> S04:** Cahaya & ruang (siang cerah permukaan -> gelap tegang irisan bawah laut tektonik), gaya kamera (crane mulus -> `seismic-handheld` + `whip` vertikal).
4. **S04 -> S05:** Lokasi & kedalaman (kota beton runtuh terbuka -> kolong kayu tertutup berkolom dengan bukaan celah), transisi & optik (whip vertikal -> `iris` reveal + `dolly-zoom` lensa).
5. **S05 -> S06:** Skala & fokus (potongan tiang-batu + inset meja -> close-up simpul miring `Ndriwa` dan sambungan `Pasak Kayu`), arah gerak (`truck` ke kanan -> `snap` ketat ke sambungan pasak).
6. **S06 -> S07:** Cahaya & skala (biru analitis close-up kolong -> sore emas panorama penuh desa Bawömataluo), transisi (`light-leak` hangat + `land` tarik mundur penuh).

---

## Texture Plan (untuk Gate 5 `production-spec.json`)
Mengikuti `style-direction.md` & `channel-defaults.json` (`motion-kit/cinema/Texture.tsx`, `paper: 0.4`, `line: 0.32`):
1. `concrete-wall` (S01, S04): `["plaster", "stucco"]`
2. `plaza-and-ground` (S01, S02, S03, S05, S06, S07): `["stone", "patches", "sand"]`
3. `omo-timber-structure` (S01, S03, S05, S06, S07): `["wood", "woodV", "bark"]`
4. `thatch-roof-and-cloth` (S01, S02, S03, S07): `["fabric", "under"]`
5. `hills-and-foliage` (S01, S02, S03, S07): `["leaf", "grass", "grass2"]`

**Bebas tekstur:** `NarrationCaptions`, `CoverBadge`, kartu sumber/angka, label properti, dan figur `Figure` (`nias-selatan-adat`).

---

## Audio Plan (Target ~2 dtk/cue, ~32 cue pada 64 dtk)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik (S05) dan payoff (S07). SFX di tiap aksi fisik, semua dibuat lokal via generator SFX (`generate-sfx.py`).
- **Narasi:** Satu trek utuh Edge-TTS `id-ID-ArdiNeural`, buffer akhir 20 frame pada gambar payoff.
- **Planned cues (~32 cue across 7 scenes, mengikuti rentang volume `channel-defaults.json`):**
  - **S01 (5 cue):** `rumble-loop` (loop `0.09`, f=0), `concrete-crack` (accent `0.32`, f=52), `rubble-fall` (movement `0.18`, f=68), `wood-creak-sway` (movement `0.16`, f=120), `pop` kartu no-nail (accent `0.26`, f=165).
  - **S02 (4 cue):** `whoosh` transisi peta (movement `0.16`, f=210), `ping` pin Bawömataluo (accent `0.30`, f=275), `wind-hill-loop` (loop `0.05`, f=320), `tap` label 270 mdpl (accent `0.28`, f=360).
  - **S03 (4 cue):** `whoosh-rise` crane naik (movement `0.17`, f=470), `tick-scale` mistar 20 m (accent `0.25`, f=510), `pop` 6 lantai (accent `0.27`, f=545), `stamp` tanpa paku (accent `0.34`, f=585).
  - **S04 (6 cue):** `deep-subduction-loop` (loop `0.10`, f=630), `plate-grind` (movement `0.18`, f=700), `seismic-boom` 28 Maret 2005 (accent `0.35`, f=755), `whoosh-whip` whip naik (movement `0.19`, f=805), `glass-rattle` (movement `0.15`, f=870), `concrete-snap` kolom patah (accent `0.35`, f=945).
  - **S05 (5 cue):** `iris-whoosh` masuk kolong (movement `0.16`, f=1020), `wood-knock` label ehomo (accent `0.26`, f=1065), `stone-slide-subtle` dolly-zoom batu umpak (movement `0.17`, f=1105), `table-glide` analogi meja di ubin (movement `0.15`, f=1175), `ding` titik aha (accent `0.32`, f=1215).
  - **S06 (4 cue):** `arrow-impact` panah gaya geser (accent `0.30`, f=1315), `timber-flex` lenturan ndriwa (movement `0.16`, f=1355), `peg-lock` pasak kayu (accent `0.28`, f=1395), `soft-pop` kartu sumber (accent `0.24`, f=1430).
  - **S07 (5 cue):** `light-leak-swell` cahaya emas (movement `0.18`, f=1485), `birds-hill-loop` (loop `0.04`, f=1520), `sparkle` no-nail echo (accent `0.26`, f=1545), `chime` Cagar Budaya & UNESCO 2009 (accent `0.30`, f=1680), `warm-land-swell` penutup payoff (movement `0.17`, f=1820).

---

## Motion & Timing
- **Frame rate:** `30 fps`
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.*`, `motion.duration.*`, `motion.transition.overlapFrames: 20`).
- **Safe zones:** Dibaca dari `.motion/creative-brief.md` (`top >= 220px`, `bottom >= 320px`, `side >= 40px`).

## Sign-Off
- **Status:** APPROVED (Gate 4)
- **Date:** 2026-12-25
