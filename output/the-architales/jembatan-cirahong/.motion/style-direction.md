# Style Direction: Jembatan Cirahong — Rel Kereta di Atas, Jalan Warga Tepat di Kolongnya

## 1. Selected Preset & Traits
- **Base preset ID:** `faceless-2d-cutout` (terdaftar di `motion-video-plugin/style-library/catalog.json`, bawaan channel The Architales di `channel-defaults.json`)
- **Supported renderers (preset contract):** `svg`, `html-css` (tanpa Three.js; panggung `pov-3d` disetujui pemilik di Gate 1, memakai proyeksi 3D SVG/HTML di `motion-kit/pov/` + `motion-kit/cinema/`)
- **Compatible archetypes allow-list (untuk Gate 4):** `establishing-shot`, `close-up-detail`, `cutaway`, `comparison`, `split-screen`, `kinetic-interlude`
- **Composition trait:** `editorial-illustration`
- **Depth trait:** `layered-2d` (diterapkan ke bidang-bidang dunia 3D dalam meter pada `pov-3d`)
- **Texture trait:** `storybook-paper`
- **Typography trait:** `rounded-caption`
- **Lighting trait:** `midday-to-night-to-gold`
- **Motion trait:** `cutout-puppet`
- **Why this preset:** Menjaga identitas visual resmi channel The Architales (`channel-defaults.json`) sambil memanfaatkan ruang 3D `pov-3d` agar penonton berdiri langsung di lorong dek kayu kolong Jembatan Cirahong, merasakan jurang 66 meter di atas Sungai Citanduy, dan melihat aliran gaya rangka segitiga baja secara nyata.

## 2. Character & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Person` dari `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx` (`actor()`, `figure`, `sitFor`, `faceTurn`) yang sudah menyediakan tampak depan, samping, dan belakang dengan garis tinta konsisten tanpa mata, alis, hidung, mulut, atau titik. Ekspresi dan fokus dibaca dari postur, kemiringan kepala menengadah ke rel atas, dan gestur tangan.
- **Peran tokoh, tempat, era & kostum:** Tidak ada tokoh sejarah bernama dan tidak ada wajah karikatur. Figur pengendara motor dan pejalan kaki tanpa nama berada di Jembatan Cirahong (perbatasan Kabupaten Tasikmalaya dan Kabupaten Ciamis, Jawa Barat) pada **masa kini** sebagai pembanding skala lorong rangka baja dan ketinggian 66 m pada Beat 1, Beat 2, dan Beat 5. Karena naskah menempatkan figur pada masa kini (bukan adegan era kolonial 1893), figur memakai pakaian kasual modern polos lewat rig `Person` standar tanpa perlu kostum sejarah tambahan di `costumes.ts`. Catatan ini dinyatakan untuk persetujuan Gate 3.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`, `#292522`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Environment & architectural grammar:** Jembatan rangka batang baja (*steel truss*) sepanjang 202 m dengan 4 pilar (2 pilar rangka besi di tengah dan 2 pilar pasangan batu/beton di tebing), lengkung baja setengah lingkaran penguat 1954, rel dan kereta api di dek atas, lorong bantalan kayu satu jalur di kolong rangka, tebing hijau lembah Priangan, aliran Sungai Citanduy, gardu pengatur jalur dengan meja peta Jawa Barat (`affineTo`), dan rambu khusus motor-pejalan kaki 2021 digambar dari komponen SVG 3D baru berbasis semantic tokens dan `projectExtensions` (tanpa warna hex hardcoded di komponen adegan).

## 3. Depth & Spatial World Stack (`pov-3d` + `Cinema`)

Karena panggung adalah `pov-3d`, kedalaman dibangun nyata dalam koordinat meter dunia 3D (tanpa `DepthStage` 2D, tetap memakai `Cinema` untuk mood cahaya, *light beat*, *depth of field*, dan *motion blur*). Aturan kamera `pov-3d`: sudut dongak/tunduk tidak melebihi `70°` tanpa alasan khusus, tiap potongan mengubah minimal dua dari tinggi/sudut/jarak, teks/peta di permukaan dipetakan dengan `affineTo`, dan langit siang memakai `daySky`.

### Set A — Lorong Dek Bawah, Gardu Peta & Bentang Lembah Citanduy (Beat 1, Beat 2, Beat 5)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Langit & cakrawala Priangan (`daySky` / gradien senja):** terlihat nyata melalui sela batang segitiga baja di sisi kiri-kanan lorong dan di atas lembah, dengan pendar matahari dan awan bergeser.
  2. **Perbukitan jauh & aliran Sungai Citanduy di dasar jurang (`-66 m`):** lereng hijau berlapis, pepohonan jauh (`Foliage`), dan aliran sungai dengan riak air tipis.
  3. **Struktur utama Jembatan Cirahong & 4 pilar:** rangka batang segitiga baja, rel kereta api dengan rangkaian gerbong melaju di dek atas, 2 pilar rangka besi tengah, 2 pilar batu tebing, serta lengkung baja penguat 1954.
  4. **Zona subjek utama (lorong dek kayu & gardu tepi):** figur pengendara motor (`Person` duduk dengan `sitFor`) dan pejalan kaki modern (`1,7 m`), gardu pengatur jalur bertenda kain dengan meja peta Jawa Barat (`affineTo`), papan `1893`, pelat `BH 1290`, mistar `202 m` & `66 m`, rambu `Khusus Motor & Pejalan Kaki · 2021`, serta lencana `>130 Tahun Aktif`.
  5. **Foreground bawah (pengisi sepertiga bawah 9:16 di luar pita caption `y ≈ 1344`):** papan bantalan kayu dek bawah dekat (`wood`), balok rel tepi, rumput tebing (`GrassTuft`), dinding batu pangkal jembatan (`stone`), dan kain peneduh gardu (`fabric`).
- **Sumber cahaya bermotivasi:** Cahaya matahari menembus miring lewat celah batang diagonal rangka baja membentuk garis bayangan berpola di dek kayu (siang cerah di Beat 1–2, sore keemasan rendah di Beat 5), ditambah pendar lampu sinyal gardu dan *light beat* kilau saat mengungkap angka `202 m` dan lencana `>130 Tahun Aktif`.
- **Ambient hidup:** Awan bergeser di langit Priangan, aliran dan riak Sungai Citanduy di dasar jurang, dedaunan tebing berayun pelan, partikel debu/cahaya di dalam lorong rangka baja, dan asap/uap tipis saat kereta melintas.

### Set B — Jurang Curam, Bedah Rangka Segitiga & Penguatan Busur 1954 (Beat 3 & Beat 4)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Langit mendung tegang / biru analitis:** awan gelap lembah saat memaparkan ancaman jurang dan getaran kereta (Beat 3, mood `tension` / `night`), berganti latar biru analitis bersih saat membedah rangka segitiga dan busur 1954 (Beat 4, mood `aha` / `cold`).
  2. **Tebing seberang & dasar Sungai Citanduy:** dinding lembah curam yang menegaskan mahalnya membangun dua jembatan terpisah.
  3. **Rangka batang segitiga (*steel truss*) & 4 pilar utama:** potongan 3D rangka baja dengan garis lendutan uji dan panah beban merah (Beat 3), lalu berubah menjadi saluran panah gaya biru menyala mengalir melalui tiap segitiga menuju 2 pilar besi dan 2 pilar batu, disusul pemasangan lengkung baja setengah lingkaran `1954` di bawah rangka saat lokomotif diesel melintas (Beat 4).
  4. **Meja peraga analogi & foreground dekat:** meja kayu pengamatan di tepi tebing membawa model 3D analogi rak besi bersilang (Beat 4), didampingi papan batu pembatas, rumput tepi (`GrassTuft`), dan kain terpal alat ukur (`fabric`) yang mengisi sepertiga bawah frame.
- **Sumber cahaya bermotivasi:** Cahaya langit mendung dingin dan lampu sorot lokomotif di atas (Beat 3), lalu sorot analitis atas dan *light beat* denyut biru-emas saat jalur gaya segitiga menyala sampai ke 4 pilar dan lengkung `1954` terkunci rapat (Beat 4).
- **Ambient hidup:** Getaran halus rangka saat beban uji menekan (Beat 3), denyut aliran cahaya gaya sepanjang batang segitiga baja menuju pilar, dan riak arus sungai di dasar lembah (Beat 4).

## 4. Storybook Texture (`Texture.tsx` + `texTf`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, mencakup 4 permukaan wajib `wall`, `floor`, `wood`, `fabric`). Pada `pov-3d`, setiap `TexOver` pada dinding, pilar, dek, atau tanah WAJIB dipetakan ke permukaan dunianya memakai `tf={texTf(cs, worldPts)}` agar tekstur ikut bergerak bersama kamera 3D:

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Pilar batu/beton tepi, pangkal jembatan & dinding gardu (`wall`) | `stone` + `plaster` | Memberi rasa buku cerita pada pasangan batu kolonial 1893 dan dinding gardu |
| Jalan pendekatan tepi tebing & dasar lembah berbatu (`floor`) | `patches` + `sand` / `stone` | Tekstur permukaan tanah-batu lembah Priangan |
| Bantalan dek kayu kolong jembatan, meja peta & meja peraga (`wood`) | `wood` / `woodV` | Serat kayu hangat pada lantai kolong Cirahong dan meja ukur |
| Kain peneduh tenda gardu jaga, bendera sinyal & kain meja peraga (`fabric`) | `fabric` | Memenuhi daftar permukaan wajib kain pada dunia set |
| Pohon lereng Citanduy & rumput bibir jurang | `Foliage` (`leaf`), `GrassTuft` (`grass`) | Vegetasi tropis lembah Tasikmalaya–Ciamis |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, peta Jawa Barat, teks/angka pada papan dan rambu (`66 m`, `1893`, `202 m`, `BH 1290`, `4 Pilar`, `1954`, `>130 Tahun`, `2021`), kartu sumber kecil, panah gaya, tokoh pengendara/pejalan kaki, dan wajah.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): siang hangat lembah Priangan teal-krem untuk Beat 1 dan Beat 2.
  - `night`: biru gelap analitis tanpa hitam pekat untuk Beat 3 (dipadukan mood `tension` saat jurang curam dan getaran kereta) dan Beat 4 (dipadukan mood `aha` / `cold` saat membedah rangka segitiga baja dan busur penguat 1954).
  - `gold`: senja keemasan untuk Beat 5 (warisan lebih dari 130 tahun aktif dan rambu khusus motor 2021).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan di `y ≈ 1344` (di dalam safe zone `bottom >= 320px`).
  - Properti angka (`66 m`, `1893`, `202 m`, `BH 1290`, `4 Pilar`, `1954`, `>130 Tahun`, `2021`): Nunito tebal ukuran `type.size.hero` / `type.size.title`, angka kunci memakai `color.accent.primary`, dipetakan ke permukaan papan/meja 3D lewat `affineTo` bila menempel di set.
  - Label pendukung dan lokasi (`Tasikmalaya–Ciamis`, `Sungai Citanduy`, `Rak Besi Bersilang`, `Lengkung Penguat`): `type.family.body` (Inter), `type.size.body` (`30`), panel `color.surface.panel`.
  - Badge channel: `CoverBadge` `THE ARCHITALES` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan & tempo channel; dialog kopi dalam kabin mobil 2D datar tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Panggung 3D POV di dalam lorong kolong jembatan dan tepi jurang (`motion-kit/pov/`):** Kamera berdiri dalam koordinat meter di dek kayu bawah Jembatan Cirahong dan menengadah ke rel kereta di atasnya, bukan panggung 2D datar samping kabin mobil.
  2. **Tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dan langit `daySky`:** Seluruh pilar batu, bantalan kayu dek, gardu kain, dan tebing lembah memiliki tekstur permukaan yang bergerak selaras dengan kamera 3D.
  3. **Properti rekayasa jembatan dua tingkat terintegrasi di dunia (`affineTo`):** Mengganti cangkir kopi dan timer HP dengan meja peta Jawa Barat, rangka segitiga baja menerus di atas 4 pilar, model 3D analogi rak besi bersilang, lengkung baja penguat 1954, dan rambu pembatasan kendaraan 2021.
  4. **Koreografi cahaya menembus celah rangka baja dalam 4 suasana bermotivasi:** Berkas matahari siang terpotong pola silang baja (`day`), sorot mendung dan lampu lokomotif (`tension`), sinar bedah jalur gaya (`aha`), hingga cahaya senja lembah Citanduy (`gold`).

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel The Architales (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna material & atmosfer khusus Jembatan Cirahong `pov-3d`):** `color.prop.trussSteel`, `color.prop.trussSteelLight`, `color.prop.trussArch`, `color.prop.stonePier`, `color.prop.stonePierDark`, `color.prop.woodDeck`, `color.prop.woodDark`, `color.prop.railSteel`, `color.prop.trainBody`, `color.prop.trainCream`, `color.prop.motoBody`, `color.prop.valleyGrass`, `color.prop.valleyDark`, `color.prop.riverWater`, `color.prop.riverFoam`, `color.prop.cliffEarth`, `color.prop.forceStress`, `color.prop.forceFlow`, `color.prop.skyTop`, `color.prop.skyDeep`, `color.prop.skyLow`, `color.prop.sunLight`, `color.prop.clothAccent`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3)
- **Date:** 2026-12-29
