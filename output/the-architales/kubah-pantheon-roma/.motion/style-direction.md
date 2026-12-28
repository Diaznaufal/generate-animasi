# Style Direction: Kubah Pantheon Roma — Kubah Beton Tanpa Besi Berlubang di Puncaknya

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
- **Why this preset:** Mempertahankan identitas visual resmi channel The Architales (`channel-defaults.json`) sambil memanfaatkan ruang 3D `pov-3d` agar penonton berdiri di dalam rotunda Pantheon, merasakan skala kubah 43,3 meter, dan melihat langsung irisan gradasi beton dari batu berat ke batu apung.

## 2. Character & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Person` dari `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx` (`actor()`, `figure`, `faceTurn`) yang sudah menyediakan tampak depan, samping, dan belakang dengan garis tinta konsisten tanpa mata, alis, hidung, mulut, atau titik. Ekspresi dan arah pandang dibaca dari postur, kemiringan kepala menengadah ke *oculus*, dan gestur tangan.
- **Peran tokoh, tempat, era & kostum:** Tidak ada tokoh sejarah bernama dan tidak ada wajah karikatur Kaisar Hadrianus atau Marcus Agrippa. Figur pengunjung tanpa nama berdiri di lantai marmer Pantheon (Kota Roma, Italia) pada masa kini sebagai pembanding skala ruang `43,3 m` di Beat 1, Beat 2, dan Beat 5. Karena naskah menempatkan figur sebagai pengunjung museum/situs hari ini (bukan figur era Kekaisaran Romawi), figur memakai pakaian kasual modern polos lewat rig `Person` tanpa memerlukan rekonstruksi kostum Romawi kuno. Catatan ini disampaikan di Gate 3.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`, `#292522`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Environment & architectural grammar:** Rotunda silinder Pantheon, 16 pilar serambi (*portico*) yang disederhanakan secara ritmis, kubah setengah bola bercekungan 5 tingkat (`140` *coffer*), lubang *oculus* dengan cincin tekan batu bata, irisan ketebalan dinding `6 m → 1,5 m`, lantai marmer cembung bermotif kotak-lingkaran, meja peta Italia–Roma (`affineTo`), dan papan angka teknik digambar dari komponen SVG 3D baru berbasis semantic tokens dan `projectExtensions` (tanpa nilai hex hardcoded di komponen adegan).

## 3. Depth & Spatial World Stack (`pov-3d` + `Cinema`)

Karena panggung adalah `pov-3d`, kedalaman dibangun nyata dalam koordinat meter dunia 3D (tanpa `DepthStage` 2D, tetap memakai `Cinema` untuk mood cahaya, *light beat*, *depth of field*, dan *motion blur*). Aturan kamera `pov-3d`: sudut dongak/tunduk tidak melebihi `70°` tanpa alasan khusus, tiap potong mengubah minimal dua dari tinggi/sudut/jarak, teks di permukaan dipetakan dengan `affineTo`, dan langit siang memakai `daySky`.

### Set A — Serambi Pilar & Ruang Rotunda Pantheon (Beat 1, Beat 2, Beat 5)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Langit & cakrawala luar (`daySky` / gradien senja):** terlihat nyata melalui lubang *oculus* di atas dan celah antar-pilar serambi (*portico*), dengan pendar matahari dan awan bergeser.
  2. **Latar kota & pepohonan luar:** siluet bangunan batu Roma dan cemara Mediterania (`Foliage`) di luar ambang pintu serambi.
  3. **Dinding rotunda jauh & lengkung kubah:** dinding melingkar dengan pilaster, busur pelepas beban, 5 baris cekungan kotak (*coffer*), dan cincin bata di tepi *oculus*.
  4. **Zona subjek utama (lantai rotunda):** figur pengunjung modern (`1,7 m`) mendongak ke *oculus*, meja peta marmer Italia–Roma di dekat serambi, mistar ruang `43,3 m`, bingkai ukur *oculus* `~8,9 m`, serta lencana dinding `~1.900 Tahun` & `Warisan Dunia UNESCO · 1980`.
  5. **Foreground bawah (pengisi sepertiga bawah 9:16 di luar pita caption `y ≈ 1344`):** pita ubin marmer depan bermotif kotak-lingkaran, pangkal kolom batu dekat, bangku kayu pengunjung (`wood`), dan tali/tirai kain pembatas ruang museum (`fabric`).
- **Sumber cahaya bermotivasi:** Berkas cahaya matahari nyata turun miring dari *oculus* menembus ruang rotunda (putih-hangat siang di Beat 1–2, emas rendah di Beat 5), ditambah pendar lampu dinding lembut di relung pilaster dan *light beat* kilau saat mengungkap angka `43,3 m` dan lencana `UNESCO · 1980`.
- **Ambient hidup:** Partikel debu berkilau melayang di dalam sorot cahaya *oculus*, awan bergeser di bingkai langit atas, dan burung melintas jauh di luar celah serambi.

### Set B — Irisan Kubah Beton, Ancaman Retak & Lantai Cembung (Beat 3 & Beat 4)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Langit badai / biru analitis:** awan gelap mendung menembus *oculus* saat hujan (Beat 3, mood `tension` / `night`) lalu berganti langit biru analitis bersih (Beat 4, mood `aha` / `cold`).
  2. **Separuh dinding rotunda belakang:** lengkung cangkang bagian belakang yang masih utuh, memperlihatkan bukaan *oculus* dan ritme cekungan di kejauhan.
  3. **Irisan dinding & cangkang kubah utama:** penampang 3D yang dibelah dari pangkal tebal `6 m` (batu travertin & tufa gelap) menipis ke puncak `1,5 m` (batu apung terang), lengkap dengan 140 cekungan, cincin tekan bata menyala, panah dorongan melebar + garis retak uji (Beat 3), dan model analogi mangkuk terbalik tipis di atas meja peraga kayu (Beat 4).
  4. **Lantai marmer cembung & foreground dekat:** profil lantai melengkung halus dengan aliran riak hujan menuju lubang tepi, pita ubin marmer dekat, papan peraga kayu (`wood`), dan kain pembatas (`fabric`) mengisi sepertiga bawah frame.
- **Sumber cahaya bermotivasi:** Kilat redup dan cahaya hujan dingin dari *oculus* (Beat 3), lalu sorot analitis dari atas dan *light beat* denyut biru-emas saat cincin bata mengunci kubah dan lapisan batu apung menyala (Beat 4).
- **Ambient hidup:** Garis hujan miring turun dari *oculus* dan riak air tipis menyebar di lantai cembung (Beat 3–4), serta denyut aliran gaya tekan melingkar sepanjang cincin *oculus* (Beat 4).

## 4. Storybook Texture (`Texture.tsx` + `texTf`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, mencakup 4 permukaan wajib `wall`, `floor`, `wood`, `fabric`). Pada `pov-3d`, setiap `TexOver` pada dinding, kubah, atau lantai WAJIB dipetakan ke permukaan dunianya memakai `tf={texTf(cs, worldPts)}` agar tekstur ikut bergerak bersama kamera 3D:

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding rotunda, pilar serambi, cangkang kubah & cincin bata (`wall`) | `plaster` / `stucco` + `stone` | Memberi karakter halaman buku cerita pada beton Romawi, travertin, dan bata |
| Lantai marmer cembung rotunda & pelataran serambi (`floor`) | `stone` + `patches` | Tekstur batu marmer halus dan batas ubin lantai |
| Bangku pengunjung & meja peraga analogi mangkuk (`wood`) | `wood` / `woodV` | Elemen kayu hangat pada ruang museum dan meja peraga |
| Tirai pembatas museum & kain alas meja peraga (`fabric`) | `fabric` | Memenuhi daftar permukaan wajib kain pada ruang rotunda |
| Cemara Mediterania & semak di luar serambi | `Foliage` (`leaf`), `GrassTuft` (`grass`) | Vegetasi di luar bukaan serambi Roma |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, peta lokasi Italia–Roma, teks/angka pada papan dan plakat (`126 M`, `43,3 m`, `~8,9 m`, `6 m → 1,5 m`, `140`, `~1.900 Tahun`, `UNESCO · 1980`), kartu sumber kecil, panah gaya, tokoh pengunjung, dan wajah.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): siang hangat Mediterania teal-krem untuk Beat 1 dan Beat 2.
  - `night`: biru gelap analitis tanpa hitam pekat untuk Beat 3 (dipadukan mood `tension` saat dorongan melebar dan hujan turun) dan Beat 4 (dipadukan mood `aha` / `cold` saat membedah gradasi beton dan cincin tekan).
  - `gold`: sore keemasan untuk Beat 5 (warisan hampir 1.900 tahun dan payoff sorot senja *oculus*).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan di `y ≈ 1344` (di dalam safe zone `bottom >= 320px`).
  - Properti angka (`126 M`, `43,3 m`, `~8,9 m`, `6 m`, `1,5 m`, `140`, `~1.900 Tahun`, `1980`): Nunito tebal ukuran `type.size.hero` / `type.size.title`, angka kunci memakai `color.accent.primary`, dipetakan ke permukaan papan/plakat 3D lewat `affineTo` bila menempel di set.
  - Label pendukung dan lokasi (`Kota Roma, Italia`, `Batu Berat → Batu Apung`, `Cincin Tekan`): `type.family.body` (Inter), `type.size.body` (`30`), panel `color.surface.panel`.
  - Badge channel: `CoverBadge` `THE ARCHITALES` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan & tempo channel; dialog kopi dalam kabin mobil 2D datar tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Panggung 3D POV nyata di dalam rotunda (`motion-kit/pov/`):** Kamera berdiri dalam koordinat meter di lantai marmer Pantheon dan mendaki menyusuri irisan kubah 3D, bukan panggung 2D datar samping kabin mobil.
  2. **Tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dan langit `daySky`:** Seluruh dinding batu, ubin marmer, kayu, dan kain bertekstur halus yang ikut bergerak bersama kamera, dengan langit berawan nyata di balik *oculus*.
  3. **Properti arsitektur & rekayasa kuno terintegrasi di ruang dunia (`affineTo`):** Mengganti cangkir kopi dan timer HP dengan meja peta Italia–Roma, potongan lapis travertin hingga batu apung (`6 m → 1,5 m`), model analogi mangkuk terbalik, 140 cekungan, cincin tekan bata, dan aliran hujan pada lantai cembung.
  4. **Koreografi berkas cahaya *oculus* 4 suasana bermotivasi fisik:** Memakai berkas matahari siang (`day`), awan hujan gelap (`tension`), sinar bedah analitis (`aha`), dan sorot senja keemasan (`gold`) yang masuk langsung dari lubang puncak kubah.

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel The Architales (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna material & atmosfer khusus Kubah Pantheon Roma `pov-3d`):** `color.prop.travertine`, `color.prop.tuffStone`, `color.prop.romanBrick`, `color.prop.pumiceLight`, `color.prop.cofferShadow`, `color.prop.marbleLight`, `color.prop.marbleOchre`, `color.prop.marbleDark`, `color.prop.rainDrop`, `color.prop.forceStress`, `color.prop.forceLock`, `color.prop.skyTop`, `color.prop.skyDeep`, `color.prop.skyLow`, `color.prop.sunLight`, `color.prop.romanFoliage`, `color.prop.clothAccent`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3)
- **Date:** 2026-12-29
