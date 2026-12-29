# Style Direction: Fondasi Cakar Ayam Prof. Sedyatmo — Pipa Pendek Penopang Landasan Pesawat di Atas Rawa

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
- **Why this preset:** Menjaga identitas visual resmi channel The Architales (`channel-defaults.json`) sekaligus memaksimalkan panggung `pov-3d` agar penonton berdiri langsung di tepi landasan Bandara Soekarno-Hatta, menatap jajaran menara listrik di rawa berlumpur Ancol, dan menyusuri irisan bawah tanah 3D pelat tipis beserta deretan pipa beton pendek sedalam 2 meter secara jernih.

## 2. Character & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Person` dari `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx` (`actor()`, `figure`, `sitFor`, `faceTurn`) yang sudah menyediakan tampak depan, samping, dan belakang dengan garis tinta konsisten tanpa mata, alis, hidung, mulut, atau titik. Ekspresi dan fokus dibaca dari postur, kemiringan kepala menatap pesawat atau irisan pondasi, dan gestur tangan.
- **Peran tokoh, tempat, era & kostum:** Tidak ada tokoh sejarah bernama yang digambar wajahnya (Prof. Dr. Ir. Sedyatmo dikenali lewat kartu nama di ruang gambar, tanpa karikatur wajah). Figur manusia tanpa nama hanya muncul pada latar **masa kini** di Bandara Internasional Soekarno-Hatta, Cengkareng (Beat 1 dan Beat 5) sebagai petugas/teknisi landasan modern pembanding skala pesawat dan kedalaman pipa `2 m`, memakai pakaian kerja modern polos lewat rig `Person` standar (rompi keselamatan kuning/oranye dan helm pengaman kuning). Pada latar sejarah 1961 (Beat 2 dan Beat 3 di rawa Ancol), visual berfokus pada meja peta ruang gambar, jajaran 7 menara listrik, dan fondasi yang miring di lumpur tanpa figur manusia era 1961, sehingga bebas anakronisme dan tidak memerlukan kostum sejarah tambahan di `costumes.ts`. Catatan ini dinyatakan untuk persetujuan Gate 3.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`, `#292522`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Environment & architectural grammar:** Landasan pacu aspal Bandara Soekarno-Hatta beserta pesawat berbadan lebar dan marka landasan, irisan bawah tanah 3D pelat beton `10–20 cm` monolit dengan deretan pipa beton pendek (diameter `1,2 m`, kedalaman `2 m`) di dalam lumpur rawa gelap, ruang gambar teknik dengan meja peta kayu Jakarta Utara–Cengkareng (`affineTo`), lanskap rawa Ancol berisi 7 menara rangka baja transmisi listrik dan simulasi fondasi konvensional yang ambles, pohon kelapa dengan serabut akar mencengkeram tanah lunak, serta gerbang jalan tol `Tol Prof. Sedyatmo` digambar dari komponen SVG 3D baru berbasis semantic tokens dan `projectExtensions` (tanpa warna hex hardcoded di komponen adegan).

## 3. Depth & Spatial World Stack (`pov-3d` + `Cinema`)

Karena panggung adalah `pov-3d`, kedalaman dibangun nyata dalam koordinat meter dunia 3D (tetap memakai `Cinema` untuk mood cahaya, *light beat*, *depth of field*, dan *motion blur*). Aturan kamera `pov-3d`: sudut dongak/tunduk tidak melebihi `70°` tanpa alasan khusus, tiap potongan mengubah minimal dua dari tinggi/sudut/jarak, teks/peta di permukaan dipetakan dengan `affineTo`, dan langit siang memakai `daySky`.

### Set A — Landasan Pacu Soekarno-Hatta, Irisan Pipa 2 Meter & Gerbang Tol Sedyatmo (Beat 1 & Beat 5)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Langit terbuka (`daySky` di Beat 1 siang, langit senja keemasan di Beat 5):** cakrawala dengan menara pengawas bandara dan siluet hanggar di kejauhan.
  2. **Landasan pacu & badan pesawat:** hamparan aspal ber-marka putih, deretan lampu tepi landasan, dan pesawat berbadan lebar yang meluncur di atas landasan.
  3. **Irisan bawah tanah 3D (Beat 1 akhir):** potongan melintang tepat di bawah aspal landasan memperlihatkan pelat beton tipis bertulang dan barisan pipa beton vertikal pendek sedalam `2 m` yang berdiri tegak di lumpur gelap tanpa menyentuh dasar batu.
  4. **Zona subjek utama:** figur teknisi landasan modern (`1,7 m`, helm & rompi kuning), kartu `Pesawat Ratusan Ton`, mistar kedalaman `2 m`, lencana `Bandara Soekarno-Hatta`, kartu `Paten Berbagai Negara`, dan gerbang rambu `Tol Prof. Sedyatmo` (Beat 5).
  5. **Foreground bawah (pengisi sepertiga bawah 9:16 di luar pita caption `y ≈ 1344`):** bahu rumput tepi landasan (`GrassTuft`), pagar/patok pengaman kuning, peti alat kayu teknisi (`wood`), dan bibir aspal bertekstur (`patches`) atau tebing irisan tanah depan (`sand` + `stone`).
- **Sumber cahaya bermotivasi:** Matahari siang terbuka di atas landasan (Beat 1 pembuka), sorot analitis dingin yang menerangi irisan pipa di bawah tanah (Beat 1 akhir), dan cahaya matahari sore miring keemasan yang memantul di sayap pesawat serta papan gerbang tol (Beat 5).
- **Ambient hidup:** Awan bergeser di `daySky`, kerlip lampu tepi landasan, pusaran udara tipis di roda pesawat saat mendarat, dan partikel debu keemasan di senja Beat 5.

### Set B — Ruang Gambar Peta, Rawa Ancol 1961 & Bedah Akar Kelapa + Cakar Ayam (Beat 2, Beat 3, Beat 4)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Dinding ruang gambar berjendela / langit mendung rawa Ancol / ruang bedah geoteknik biru analitis:** dinding plaster ruang gambar dengan bukaan jendela ke langit terang (Beat 2), langit kelabu gelap di atas rawa Ancol yang lembap (Beat 3, mood `tension`), dan latar analitis sejuk untuk bedah mekanisme akar kelapa serta tekanan tanah pasif (Beat 4, mood `aha` / `cold`).
  2. **Meja peta & lanskap rawa luas:** meja gambar kayu (`wood`) berlapis kain penutup tepi (`fabric`) membawa peta Jakarta Utara–Cengkareng (`affineTo`, Beat 2), permukaan air rawa berlumpur dan barisan semak/alang-alang Ancol (Beat 2–3), serta tepian tanah lunak tempat pohon kelapa menjulang (Beat 4).
  3. **Struktur teknis utama:** barisan `7` menara rangka baja transmisi listrik di rawa Ancol (Beat 2), kaki menara berfondasi biasa yang miring dan ambles ke lumpur bersama penghitung `5 Menara Tersisa` (Beat 3), serta pasangan pohon kelapa berakar serabut dan model irisan 3D pelat beton `10–20 cm` + pipa berdiameter `1,2 m` yang dikunci panah biru `Tekanan Tanah Pasif` (Beat 4).
  4. **Foreground bawah:** bibir meja kayu gambar, gulungan kertas cetak biru, gulungan kain penutup alat (`fabric`), rumpun rumput rawa (`GrassTuft`), papan angka (`1961`, `7 Menara Listrik`, `5 Menara Tersisa`, `10–20 cm`, `1,2 m`), dan kartu sumber kecil (`UGM; ITB; Unila; Pemda DIY`) yang mengisi sepertiga bawah frame secara rapi di luar zona caption.
- **Sumber cahaya bermotivasi:** Cahaya jendela dan lampu meja gambar di Beat 2, cahaya langit badai lembap dan sorot peringatan merah pada kaki menara yang miring di Beat 3, serta sorot analitis atas dan *light beat* denyut biru-emas tepat saat panah tekanan tanah pasif mengunci pipa di Beat 4.
- **Ambient hidup:** Riak permukaan air rawa Ancol, kabut tipis di atas lumpur, pelepah pohon kelapa berayun diterpa angin pantai, denyut panah tekanan tanah pasif di sekitar dinding pipa, dan getaran beban uji di atas pelat tipis.

## 4. Storybook Texture (`Texture.tsx` + `texTf`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, mencakup 4 permukaan wajib `wall`, `floor`, `wood`, `fabric`). Pada `pov-3d`, setiap `TexOver` pada dinding, pelat/pipa beton, tanah, meja, atau kain WAJIB dipetakan ke permukaan dunianya memakai `tf={texTf(cs, worldPts)}` agar tekstur ikut bergerak bersama kamera 3D:

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding ruang gambar, pelat beton `10–20 cm` & dinding pipa `1,2 m` (`wall`) | `plaster` + `stone` | Memberi karakter permukaan beton cor dan dinding ruang gambar bergaya buku cerita |
| Aspal landasan pacu, lapisan lumpur rawa Ancol & penampang tanah (`floor`) | `patches` + `sand` | Tekstur permukaan aspal, tanah lunak berlumpur, dan irisan lapisan tanah |
| Meja peta ruang gambar, peti alat teknisi & batang pohon kelapa (`wood`) | `wood` / `woodV` / `bark` | Serat kayu hangat pada perabot kerja dan batang pohon kelapa |
| Kain penutup meja/gulungan alas ruang gambar & bendera penanda angin landasan (`fabric`) | `fabric` | Memenuhi daftar permukaan wajib kain pada dunia set |
| Pelepah kelapa, semak rawa Ancol & rumput bahu landasan | `Foliage` (`leaf`), `GrassTuft` (`grass`) | Vegetasi rawa dan tepi landasan |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, peta Jakarta Utara–Cengkareng, teks/angka pada papan (`2 m`, `1961`, `7 Menara`, `5 Menara`, `10–20 cm`, `1,2 m`, `Tol Prof. Sedyatmo`), kartu nama `Prof. Dr. Ir. Sedyatmo`, kartu sumber kecil, panah gaya beban/tekanan pasif, tokoh teknisi, dan wajah.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): siang hangat cerah teal-krem untuk landasan Bandara Soekarno-Hatta (Beat 1 awal) dan ruang gambar / lanskap Ancol 1961 (Beat 2).
  - `night`: biru gelap analitis tanpa hitam pekat untuk irisan bawah tanah `2 m` (Beat 1 akhir), ancaman rawa lembek & fondasi ambles (Beat 3, mood `tension`), dan bedah rekayasa akar kelapa + tekanan tanah pasif (Beat 4, mood `aha` / `cold`).
  - `gold`: cahaya sore hangat keemasan untuk Beat 5 (warisan Bandara Soekarno-Hatta, paten internasional, dan Jalan Tol Prof. Sedyatmo).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan di `y ≈ 1344` (di dalam safe zone `bottom >= 320px`).
  - Properti angka (`2 m`, `1961`, `7 Menara`, `5 Menara`, `10–20 cm`, `1,2 m`): Nunito tebal ukuran `type.size.hero` / `type.size.title`, angka kunci memakai `color.accent.primary`, dipetakan ke permukaan papan/meja 3D lewat `affineTo` bila menempel di set.
  - Label pendukung dan lokasi (`Ancol, Jakarta Utara`, `Cengkareng`, `Tekanan Tanah Pasif`, `Tol Prof. Sedyatmo`): `type.family.body` (Inter), `type.size.body` (`30`), panel `color.surface.panel`.
  - Badge channel: `CoverBadge` `THE ARCHITALES` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan & tempo channel; dialog kopi dalam kabin mobil 2D datar tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Panggung 3D POV dari landasan pesawat menembus ke lapisan lumpur bawah tanah (`motion-kit/pov/`):** Kamera berpindah dari permukaan aspal Bandara Soekarno-Hatta dan rawa Ancol menuju penampang geoteknik 3D sedalam 2 meter, bukan panggung 2D datar samping kabin mobil.
  2. **Tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dan langit `daySky`:** Aspal landasan, pelat dan pipa beton, tanah rawa, meja gambar kayu, kain alas, dan pelepah pohon kelapa memakai tekstur yang bergerak selaras dengan kamera 3D.
  3. **Properti geoteknik dan analogi alam terintegrasi di dunia (`affineTo`):** Mengganti cangkir kopi dan timer HP dengan peta Jakarta Utara–Cengkareng, 7 menara listrik baja, pohon kelapa berakar serabut, potongan pelat `10–20 cm` + pipa `1,2 m`, panah tekanan tanah pasif, dan rambu Jalan Tol Prof. Sedyatmo.
  4. **Koreografi cahaya lintas 4 suasana geoteknik:** Cahaya siang bandara dan ruang gambar (`day`), sorot dingin penampang bawah tanah (`cold`), suasana mendung tegang rawa lembek Ancol (`tension`), kilau analitis saat tekanan lumpur mengunci pipa (`aha`), hingga cahaya sore keemasan di atas landasan aktif (`gold`).

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel The Architales (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna material & atmosfer khusus Fondasi Cakar Ayam `pov-3d`):** `color.prop.asphaltDark`, `color.prop.asphaltMid`, `color.prop.runwayLine`, `color.prop.airplaneBody`, `color.prop.airplaneWing`, `color.prop.airplaneAccent`, `color.prop.concreteLight`, `color.prop.concreteMid`, `color.prop.concreteDark`, `color.prop.rebarSteel`, `color.prop.swampWater`, `color.prop.swampMudLight`, `color.prop.swampMudDark`, `color.prop.swampGrass`, `color.prop.swampGrassDark`, `color.prop.palmTrunk`, `color.prop.palmFrond`, `color.prop.palmRoot`, `color.prop.towerSteel`, `color.prop.towerSteelDark`, `color.prop.woodDesk`, `color.prop.woodDark`, `color.prop.clothAccent`, `color.prop.mapPaper`, `color.prop.mapWater`, `color.prop.safetyYellow`, `color.prop.tollGreen`, `color.prop.forceLoad`, `color.prop.forcePassive`, `color.prop.skyTop`, `color.prop.skyDeep`, `color.prop.skyLow`, `color.prop.sunLight`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3)
- **Date:** 2026-12-29
