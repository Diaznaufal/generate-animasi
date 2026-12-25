# Style Direction: Omo Sebua Nias — Rumah Kayu Tanpa Paku Penahan Gempa

## 1. Selected Preset & Traits
- **Base preset ID:** `faceless-2d-cutout` (terdaftar di `motion-video-plugin/style-library/catalog.json`, bawaan channel The Architales di `channel-defaults.json`)
- **Supported renderers (preset contract):** `svg`, `html-css` (tanpa Three.js; panggung `stage-2d`)
- **Compatible archetypes allow-list (untuk Gate 4):** `establishing-shot`, `close-up-detail`, `cutaway`, `comparison`, `split-screen`, `kinetic-interlude`
- **Composition trait:** `editorial-illustration`
- **Depth trait:** `layered-2d`
- **Texture trait:** `storybook-paper`
- **Typography trait:** `rounded-caption`
- **Lighting trait:** `midday-to-night-to-gold`
- **Motion trait:** `cutout-puppet`
- **Why this preset:** Mengikuti identitas visual resmi channel The Architales (`channel-defaults.json`), memadukan ilustrasi editorial berlapis dengan kejelasan irisan teknik arsitektur dan karakter pembanding skala tanpa wajah.

## 2. Character & Environment Grammar
- **Character construction:** Memakai rig faceless standar (`motion-kit/art/Kit.tsx`) dengan siluet geometris sederhana, sendi membulat, dan kepala polos tanpa mata, alis, hidung, mulut, atau titik. Emosi dan reaksi dibaca lewat postur, sudut kepala, gestur, dan tanda 2D.
- **Peran tokoh & kostum di video ini:** Tidak ada tokoh sejarah bernama atau dialog kutipan. Figur manusia tanpa nama hadir sebagai warga Nias Selatan pembanding skala di tangga dan plaza Bawömataluo, memakai entri kostum baru `nias-selatan-adat` di `motion-video-plugin/motion-kit/art/costumes.ts` (`costume="nias-selatan-adat"`). Semua properti dan pakaian menyesuaikan tema, tempat, dan zaman Nias Selatan.
  - **Sumber kostum (`nias-selatan-adat`):** Museum Pusaka Nias (`museum-nias.org`, *Baru Oholu* dan tiga warna utama adat Nias: merah `#A62B24`, kuning/emas `#E0A82E`, hitam hangat `#232122`) serta literatur etnografi pakaian adat Nias Selatan (Repositori USU).
  - **Status & batas penyederhanaan (`rekonstruksi`):** Memakai bentuk geometris polos tanpa mengarang motif *ni'ohulayo* detail, lengan penuh mengikuti rig `Kit.tsx`, celana gelap sederhana, tanpa penutup kepala bangsawan (*Takula*/*Saembu Ana'a*) dan tanpa senjata perang (*Tolögu*/*Baluse*) karena figur adalah warga biasa non-perang. Detail yang belum terverifikasi dari foto arsip primer dicatat di `costumes.ts` dan `.motion/script.md` bagian `Fakta & Sumber`.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`) dengan ketebalan konsisten dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`). Hindari garis CAD kaku yang merusak rasa buku cerita.
- **Environment & architectural grammar:** Siluet atap curam menjulang Omo Sebua, kolong tiang vertikal *ehomo* dan silang *ndriwa*, batu umpak, tangga batu Bawömataluo, dan gedung beton modern pembanding digambar dari komponen SVG baru berbasis semantic tokens dan `projectExtensions` (tidak pernah hardcode warna hex di dalam komponen adegan).

## 3. Depth Stack (`DepthStage` — Skala `k`, `stage-2d`)

Mengikuti `motion-storyboarding` (bagian Depth Stage) dan blok `depth` di `channel-defaults.json`: semua set memakai skala `k` (`1` = bidang subjek/aktor, `k > 1` = lebih jauh, `k < 1` = foreground lebih dekat; 4–7 bidang per set; minimal satu bidang jauh `k >= 1.5` dan satu foreground `k < 1`).

### Set A — Bukit & Plaza Desa Bawömataluo (Beat 1, Beat 2, Beat 5)
- **Bidang (jauh ke dekat):**
  1. `sky` (`k: 40`): gradien langit sesuai mood (siang tropis / tegang / emas sore), matahari atau pendar cakrawala, lapisan awan.
  2. `far-hills` (`k: 5.0`): jajaran bukit Nias Selatan dan garis laut jauh di bawah elevasi 270 mdpl.
  3. `mid-village` (`k: 2.0`): deretan rumah adat *omo hada* dan pepohonan tropis mengapit plaza.
  4. `set-back` (`k: 1.25`): teras tangga batu megalitik berundak dan bukaan celah kolong panggung agar latar jauh terlihat saat kamera bergerak.
  5. `actors` (`k: 1.0`): Omo Sebua utama, gedung beton pembanding (Beat 1) atau siluet gedung 6 lantai (Beat 2), serta figur pengamat pembanding skala.
  6. `foreground` (`k: 0.62`): pita batu tangga dekat dan rumpun rumput tropis (`GrassTuft`) yang mengisi sepertiga bawah 9:16 tanpa mengganggu pita caption (`y ≈ 1344`) dan zona kartu atas.
- **Sumber cahaya:** Matahari tropis kanan-atas (Beat 2), cahaya mendung keras + sorot debu runtuhan saat gempa (Beat 1), dan sinar matahari rendah keemasan menyapu atap dan plaza (Beat 5).
- **Ambient hidup:** Awan bergeser lambat, burung jauh melintas, daun bergoyang, dan debu cahaya melayang di cahaya sore.

### Set B — Irisan Tektonik & Kota Beton Nias (Beat 3)
- **Bidang (jauh ke dekat):**
  1. `sky` (`k: 40`): langit malam/tegang (`tension` / `night`, tanpa hitam pekat), awan gelap bergerak.
  2. `far-sea` (`k: 4.5`): garis permukaan Samudra Hindia dan siluet pantai Nias.
  3. `mid-tectonic` (`k: 2.2`): irisan kerak bumi dan zona tumbukan lempeng Sumatra dengan celah tekanan bercahaya.
  4. `set-back` (`k: 1.25`): deretan gedung beton modern bertingkat dengan bukaan jendela yang memperlihatkan langit gelap.
  5. `actors` (`k: 1.0`): kolom dan balok beton kaku yang retak/patah serta gelombang seismik merambat.
  6. `foreground` (`k: 0.65`): pita aspal retak dekat, bongkahan beton rendah, dan kepulan debu di sepertiga bawah.
- **Sumber cahaya:** Pendar garis tumbukan lempeng bawah tanah, lampu jendela gedung yang berkedip, dan *light beat* kilat pada momen kolom patah.
- **Ambient hidup:** Riak gelombang seismik berdenyut, jendela berkedip, partikel debu naik.

### Set C — Irisan Kolong Struktur Omo Sebua (Beat 4)
- **Bidang (jauh ke dekat):**
  1. `sky` (`k: 40`): langit biru analitis (`aha` / `cold`) terlihat dari balik celah kolong.
  2. `far-village` (`k: 3.5`): siluet bukit dan rumah seberang di balik jajaran tiang.
  3. `set-back` (`k: 1.3`): deretan belakang tiang *ehomo* dan bingkai lantai panggung bagian atas dengan bukaan nyata antar tiang untuk menopang efek *dolly-zoom*.
  4. `actors` (`k: 1.0`): potongan dekat tiang utama *ehomo* yang duduk bebas di atas batu umpak, tiang silang miring *ndriwa*, pasak kayu lentur, panah gaya geser lateral, serta panel inset analogi meja kayu di atas ubin licin.
  5. `foreground` (`k: 0.60`): pita tanah berbatu dekat, tepi batu umpak depan, dan rumput pinggir kolong mengisi sepertiga bawah.
- **Sumber cahaya:** Berkas cahaya miring menembus celah antar-tiang kolong + *light beat* denyut hangat pada bidang geser batu umpak dan pertemuan silang *ndriwa*.
- **Ambient hidup:** Debu halus melayang di berkas cahaya kolong dan ayunan mikro elastis pada rangka kayu.

## 4. Storybook Texture (`Texture.tsx`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, minimal 3 permukaan set, mencakup `wall`, `floor`, `wood`, `fabric`):

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding gedung beton & tembok pelengkap (`wall`) | `plaster` / `stucco` | Dinding beton Beat 1 & Beat 3 sebelum dan sesudah retak |
| Lantai plaza batu, tanah bukit & lantai kolong (`floor`) | `stone` + `patches` / `sand` | Tangga batu Bawömataluo dan permukaan tanah kolong |
| Tiang *ehomo*, *ndriwa*, balok, pasak & meja analogi (`wood`) | `wood` / `woodV` + `bark` | Menegaskan serat kayu struktural Omo Sebua |
| Atap rumbia, tirai jendela & kain pelengkap (`fabric`) | `fabric` / `under` | Permukaan atap curam dan elemen kain latar |
| Pohon bukit & rumput depan | `Foliage` (`leaf`), `GrassTuft` (`grass`, `grass2`) | Vegetasi tropis Nias Selatan |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, kartu sumber/angka, teks label properti (`Ehomo`, `Ndriwa`, `Batu Umpak`), tokoh manusia, dan wajah.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): siang tropis teal-krem untuk Beat 2 (dan bukaan awal Beat 1).
  - `night`: biru malam/tegang tanpa hitam pekat untuk Beat 3 (ancaman gempa) dan Beat 4 (bedah struktur biru analitis, dipadukan mood `tension` / `aha` di `Cinema.tsx`).
  - `gold`: sore keemasan untuk Beat 5 (warisan Bawömataluo & payoff).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan di y ≈ 1344 (dalam safe zone `bottom >= 320px`).
  - Properti angka (`Mw 8,6`, `270 mdpl`, `~20 m`, `6 lantai`, `28 Maret 2005`, `2009`): Nunito tebal ukuran `type.size.hero` / `type.size.title`, angka kunci memakai `color.accent.primary`.
  - Kartu sumber kecil (`Gruber & Herbig; Pranata dkk.`, `UNESCO Tentative List`): `type.family.body` (Inter), `type.size.body` (`30`), panel `color.surface.panel`.
  - Badge channel: `CoverBadge` `THE ARCHITALES` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan & tempo channel; cerita dialog kopi di kabin mobil, flat 2D tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Tekstur buku cerita & kedalaman multi-bidang nyata:** `_look-reference` memakai `texture: none` dengan 3 bidang datar; Omo Sebua mengaktifkan `storybook-paper` (`Texture.tsx`, paper `0.4`, line `0.32`) dan 5–6 bidang `DepthStage` dengan bukaan kolong fisik.
  2. **Panggung arsitektur vertikal & irisan rekayasa:** Mengganti framing dialog dalam kabin mobil dengan siluet bangunan adat menjulang (~20 m) yang memenuhi 9:16 dan *cutaway* mekanisme struktural (*ehomo*, *ndriwa*, batu umpak, lempeng tektonik).
  3. **Bahasa properti geografi & teknik:** Mengganti timer HP dan gelas kopi dengan peta lokasi Nusantara-Nias, seismograf `Mw 8,6`, mistar pembanding tinggi 6 lantai, serta panah gaya geser lateral yang hidup di koordinat set.
  4. **Lengkung pencahayaan 4 suasana bermotivasi fisik:** Memakai sumber cahaya dunia nyata di setiap set (matahari bukit, pendar patahan tektonik, berkas cahaya celah kolong, sinar sore emas) dan *light beat* di titik kunci gempa dan tumpuan batu umpak.

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel The Architales (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna properti khusus Omo Sebua):** `color.prop.timberDark`, `color.prop.timberWarm`, `color.prop.thatchRoof`, `color.prop.umpakStone`, `color.prop.concreteWall`, `color.prop.seismicWave`, `color.prop.foliageNias`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3 — dengan revisi kostum adat Nias Selatan `nias-selatan-adat`)
- **Date:** 2026-12-25
