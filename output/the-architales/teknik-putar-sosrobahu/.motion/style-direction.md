# Style Direction: Teknik Putar Sosrobahu — Balok Beton 480 Ton yang Diputar 90 Derajat di Atas Lapisan Oli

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
- **Why this preset:** Menjaga identitas visual resmi channel The Architales (`channel-defaults.json`) sekaligus memaksimalkan panggung `pov-3d` agar penonton berdiri langsung di tepi Jalan Ahmad Yani mendongak ke kepala tiang beton 22 meter yang berputar 90 derajat di atas lalu lintas, menyelam ke potongan dua piringan besi 80 sentimeter berlapis oli hidrolik, dan melihat bentangan jalan tol layang dengan skala manusia serta kendaraan nyata.

## 2. Character & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Person` dari `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx` (`actor()`, `figure`, `sitFor`, `faceTurn`) yang sudah menyediakan tampak depan, samping, dan belakang dengan garis tinta konsisten tanpa mata, alis, hidung, mulut, atau titik. Ekspresi dan fokus dibaca dari postur tubuh yang mendongak ke puncak pilar dan gestur tangan mengarah ke kepala tiang yang berputar.
- **Peran tokoh, tempat, era & kostum:** Tidak ada tokoh sejarah bernama yang digambar wajahnya (Ir. Tjokorda Raka Sukawati dikenali lewat kartu nama di meja gambar proyek pada Beat 2, tanpa karikatur wajah). Figur manusia tanpa nama hanya muncul pada latar **masa kini** di koridor Jalan Tol Wiyoto Wiyono / Jalan Ahmad Yani (Beat 1 dan Beat 5) sebagai pengawas/teknisi konstruksi jalan layang modern pembanding skala balok `22 m` dan arus kendaraan, memakai pakaian kerja proyek modern polos lewat rig `Person` standar (rompi keselamatan kuning cerah, celana kerja gelap, dan helm proyek kuning). Pada latar sejarah 1988 (Beat 2 dan Beat 3 di ruang gambar peta, malam uji putar `27 Juli 1988`, dan kepadatan jalur Tanjung Priok), visual berfokus pada meja peta, tiang pilar di bawah lampu sorot proyek, antrean truk kontainer dan mobil kota, serta perancah besi melintang tanpa figur manusia era 1988, sehingga bebas anakronisme dan tidak memerlukan kostum sejarah tambahan di `costumes.ts`. Pilihan pakaian modern khusus latar masa kini ini dicatat untuk persetujuan Gate 3.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`, `#292522`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Environment & architectural grammar:** Koridor aspal Jalan Ahmad Yani ber-marka putih dengan median berumput, tiang pilar beton dan balok kepala tiang (*pier head*) sepanjang `22 m` (hingga `480 ton`) yang berputar `90°`, deretan mobil kota dan truk kontainer menuju Pelabuhan Tanjung Priok, ruang gambar proyek dengan meja peta Jakarta Timur–Tanjung Priok (`affineTo`) dan kartu nama `Ir. Tjokorda Raka Sukawati`, menara lampu sorot malam proyek `27 Juli 1988`, perancah besi melintang bertanda palang merah `Jalan Tertutup`, meja peraga analogi piring keramik berat di atas minyak goreng, potongan 3D dua piringan besi cor LPBH berdiameter `80 cm` bersekat karet dengan pompa dan meteran tekanan `78 kg/cm²`, serta koridor tol layang aktif dan kartu paten internasional digambar dari komponen SVG 3D baru berbasis semantic tokens dan `projectExtensions` (tanpa warna hex hardcoded di komponen adegan).

## 3. Depth & Spatial World Stack (`pov-3d` + `Cinema`)

Karena panggung adalah `pov-3d`, kedalaman dibangun nyata dalam koordinat meter dunia 3D (tetap memakai `Cinema` untuk mood cahaya, *light beat*, *depth of field*, dan *motion blur*). Aturan kamera `pov-3d`: sudut dongak/tunduk tidak melebihi `70°` tanpa alasan khusus, tiap potongan mengubah minimal dua dari tinggi/sudut/jarak, teks/peta/layar di permukaan dipetakan dengan `affineTo`, dan langit siang memakai `daySky`.

### Set A — Koridor Jalan Ahmad Yani, Tiang Pilar Sosrobahu & Tol Layang Aktif (Beat 1, Beat 2 akhir, Beat 3, Beat 5)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Langit koridor Jakarta (`daySky` cerah berawan di Beat 1 awal, langit malam proyek disorot lampu kerja di Beat 2 akhir, langit mendung padat di Beat 3, langit senja keemasan di Beat 5):** cakrawala deretan ruko, siluet gedung kota, dan derek Pelabuhan Tanjung Priok di kejauhan.
  2. **Ruas jalan arteri & kendaraan:** hamparan aspal multi-lajur dengan marka putih, median beton-rumput di tengah, barisan mobil kota dan truk kontainer yang melaju lancar di Beat 1 dan Beat 5 atau terhenti memanjang di depan perancah besi melintang di Beat 3.
  3. **Struktur pilar & balok kepala tiang 22 m:** tiang pilar beton di median jalan yang menyangga balok kepala tiang sepanjang `22 m` (hingga `480 ton`) berputar horizontal `90°` di atas lapisan oli (Beat 1 & Beat 2 akhir), diblokir perancah konvensional bertanda `Jalan Tertutup` (Beat 3), hingga tersambung penuh menjadi koridor tol layang aktif di Beat 5.
  4. **Zona subjek utama:** figur teknisi jalan layang modern (`1,7 m`, helm & rompi kuning di Beat 1 dan Beat 5), busur sudut `90°`, label `Ratusan Ton`, papan `27 Juli 1988`, mistar `22 m`, label `Hingga 480 Ton`, papan arah `Pelabuhan Tanjung Priok`, rambu `Jalan Tertutup`, kartu `Paten: Jepang 1992 · Malaysia · Filipina · Indonesia 1995`, dan lencana `Manila & Kuala Lumpur`.
  5. **Foreground bawah (pengisi sepertiga bawah 9:16 di luar pita caption `y ≈ 1344`):** bahu trotoar beton bertekstur (`patches`), median berumput (`GrassTuft`), pembatas jalan kuning-hitam, peti peralatan kayu proyek (`wood`), dan gulungan kain terpal/bendera keselamatan (`fabric`).
- **Sumber cahaya bermotivasi:** Cahaya matahari siang koridor jalan di Beat 1 pembuka, sorot lampu kerja kuning hangat menembus gelap malam pada uji putar `27 Juli 1988` di Beat 2 akhir, cahaya langit mendung dingin dan lampu merah rambu penutupan di Beat 3, serta cahaya senja miring keemasan di atas bentangan tol layang pada Beat 5.
- **Ambient hidup:** Awan bergeser di `daySky`, arus mobil dan truk melintas di lajur kiri-kanan, kilau lampu sorot malam dan partikel debu proyek di Beat 2 akhir, kedip lampu rem antrean macet di Beat 3, serta cahaya senja memantul di gelagar beton pada Beat 5.

### Set B — Ruang Gambar Peta Proyek, Meja Analogi Piring & Potongan Piringan LPBH 80 cm (Beat 1 akhir, Beat 2 awal, Beat 4)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Dinding ruang gambar berjendela / ruang bedah mekanika biru analitis:** dinding plaster ruang gambar teknik dengan bukaan jendela ke jalan proyek (Beat 2 awal) dan dinding beton ruang bedah mekanika berwarna biru analitis (Beat 1 akhir & Beat 4, mood `aha` / `cold`).
  2. **Meja peta & meja peraga analogi:** meja gambar kayu lebar (`wood`) beralas kain lipat (`fabric`) membawa peta Jakarta Timur–Tanjung Priok + pin `Jalan Ahmad Yani, Jakarta Timur` (`affineTo`) dan kartu `Ir. Tjokorda Raka Sukawati` (Beat 2 awal), serta meja kayu peraga berisi piring keramik berat yang didorong meluncur di atas genangan minyak goreng (Beat 4 awal).
  3. **Struktur teknis potongan 3D LPBH:** penampang dua piringan besi cor berdiameter `80 cm` saling menangkup dengan sekat karet dan rongga `20 mm`, terhubung pipa pompa hidrolik dan meteran tekanan jarum yang naik menyala di `78 kg/cm²` saat lapisan oli keemasan mengisi rongga, mengangkat tipis balok sejajar jalan, lalu memutarnya mulus `90°` di atas arus mobil yang terus bergerak (Beat 4 tengah–akhir).
  4. **Foreground bawah:** bibir meja kayu gambar (`wood`), kain alas proyek (`fabric`), gulungan cetak biru, panel `Piring + Minyak`, mistar `Piringan Besi 80 cm`, meteran `78 kg/cm²`, label `LPBH · Hukum Pascal`, dan kartu sumber kecil (`ITB; UGM; UB; Kompas`) yang mengisi sepertiga bawah frame secara rapi di luar zona caption.
- **Sumber cahaya bermotivasi:** Cahaya jendela siang dan lampu arsitek meja gambar di Beat 2 awal, serta sorot analitis atas dan *light beat* kilau keemasan-biru tepat saat oli mencapai tekanan `78 kg/cm²` dan gesekan nyaris lenyap pada Beat 4.
- **Ambient hidup:** Aliran oli hidrolik keemasan menyebar di rongga dua piringan besi, jarum meteran tekanan bergetar stabil di `78 kg/cm²`, kilau minyak di bawah piring keramik yang meluncur, serta panah putar `90°` yang berdenyut selaras gerak balok.

## 4. Storybook Texture (`Texture.tsx` + `texTf`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, mencakup 4 permukaan wajib `wall`, `floor`, `wood`, `fabric`). Pada `pov-3d`, setiap `TexOver` pada dinding, beton pilar, aspal, meja, atau kain WAJIB dipetakan ke permukaan dunianya memakai `tf={texTf(cs, worldPts)}` agar tekstur ikut bergerak bersama kamera 3D:

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding ruang gambar, tiang pilar, balok kepala tiang `22 m` & dinding beton (`wall`) | `plaster` + `stone` | Memberi karakter permukaan beton jalan layang dan dinding ruang proyek bergaya buku cerita |
| Aspal Jalan Ahmad Yani, trotoar bahu jalan & landasan proyek (`floor`) | `patches` + `sand` | Tekstur permukaan aspal arteri dan beton trotoar |
| Meja peta ruang gambar, meja peraga piring & peti peralatan proyek (`wood`) | `wood` / `woodV` | Serat kayu hangat pada meja kerja proyek dan peti alat |
| Kain alas meja gambar, terpal alat proyek & panji keselamatan (`fabric`) | `fabric` | Memenuhi daftar permukaan wajib kain pada dunia set |
| Rumput median jalan dan tepi koridor proyek | `GrassTuft` (`grass`) | Vegetasi median Jalan Ahmad Yani di foreground bawah |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, peta Jakarta Timur–Tanjung Priok, teks dan angka pada papan (`90°`, `27 Juli 1988`, `22 m`, `Hingga 480 Ton`, `80 cm`, `78 kg/cm²`, `Jalan Tertutup`, `Pelabuhan Tanjung Priok`), kartu nama `Ir. Tjokorda Raka Sukawati`, kartu paten (`Jepang 1992 · Indonesia 1995`), kartu sumber kecil, panah gaya dan busur sudut, figur teknisi, dan wajah.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): siang hangat cerah teal-krem untuk pembuka koridor Jalan Ahmad Yani (Beat 1 awal) dan ruang gambar peta Jakarta (Beat 2 awal).
  - `night`: biru gelap malam dan analitis tanpa hitam pekat untuk kilau celah piringan oli (Beat 1 akhir), uji putar malam `27 Juli 1988` di bawah lampu sorot (Beat 2 akhir), kepadatan jalur Tanjung Priok & blokade perancah (Beat 3, mood `tension`), serta bedah piringan besi `80 cm` dan tekanan oli `78 kg/cm²` (Beat 4, mood `aha` / `cold`).
  - `gold`: cahaya senja hangat keemasan untuk Beat 5 (bentangan Tol Wiyoto Wiyono aktif, kartu paten Jepang–Indonesia, dan lencana Manila & Kuala Lumpur).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan di `y ≈ 1344` (di dalam safe zone `bottom >= 320px`).
  - Properti angka (`90°`, `1988`, `22 m`, `480 Ton`, `80 cm`, `78 kg/cm²`): Nunito tebal ukuran `type.size.hero` / `type.size.title`, angka kunci memakai `color.accent.primary`, dipetakan ke permukaan papan/meja/meteran 3D lewat `affineTo` bila menempel di set.
  - Label pendukung dan lokasi (`Jalan Ahmad Yani, Jakarta Timur`, `Pelabuhan Tanjung Priok`, `LPBH · Hukum Pascal`, `Manila & Kuala Lumpur`): `type.family.body` (Inter), `type.size.body` (`30`), panel `color.surface.panel`.
  - Badge channel: `CoverBadge` `THE ARCHITALES` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan & tempo channel; dialog kopi dalam kabin mobil 2D datar tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Panggung 3D POV di koridor jalan raya vertikal menuju puncak pilar (`motion-kit/pov/`):** Kamera berpindah dari tepi Jalan Ahmad Yani mendongak ke kepala tiang beton 22 meter yang berputar horizontal `90°` di atas arus mobil, menyelam ke potongan piringan baja `80 cm`, hingga menyusuri bentangan tol layang aktif — bukan panggung 2D datar samping kabin mobil.
  2. **Tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dan langit `daySky`:** Aspal jalan, tiang dan balok beton, median rumput, meja peta kayu, serta kain alas proyek memakai tekstur yang bergerak selaras dengan kamera 3D.
  3. **Properti konstruksi jalan layang dan analogi friksi di dunia (`affineTo`):** Mengganti cangkir kopi dan timer HP dengan peta koridor Cawang–Tanjung Priok, antrean truk kontainer dan perancah melintang, peraga piring di atas meja berminyak, potongan dua piringan besi LPBH `80 cm` ber-oli, meteran jarum `78 kg/cm²`, dan kartu paten internasional.
  4. **Koreografi cahaya lintas 4 suasana konstruksi:** Cahaya siang jalan arteri (`day`), malam uji putar `27 Juli 1988` dengan sorot lampu kerja (`night`), mendung tegang kemacetan dan penutupan jalan (`tension`), kilau analitis keemasan-biru saat tekanan oli menghilangkan gesekan (`aha`), hingga cahaya senja keemasan di bentangan tol layang (`gold`).

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel The Architales (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna material & atmosfer khusus Teknik Putar Sosrobahu `pov-3d`):** `color.prop.asphaltDark`, `color.prop.asphaltMid`, `color.prop.roadLine`, `color.prop.curbYellow`, `color.prop.concreteLight`, `color.prop.concreteMid`, `color.prop.concreteDark`, `color.prop.rebarSteel`, `color.prop.ironDiscLight`, `color.prop.ironDiscMid`, `color.prop.ironDiscDark`, `color.prop.rubberSeal`, `color.prop.hydraulicOil`, `color.prop.oilGlow`, `color.prop.gaugeFace`, `color.prop.gaugeNeedle`, `color.prop.scaffoldSteel`, `color.prop.barrierRed`, `color.prop.barrierWhite`, `color.prop.carRed`, `color.prop.carBlue`, `color.prop.carCream`, `color.prop.truckGreen`, `color.prop.truckCab`, `color.prop.headlightGlow`, `color.prop.taillightRed`, `color.prop.woodDesk`, `color.prop.woodDark`, `color.prop.clothAccent`, `color.prop.mapPaper`, `color.prop.mapWater`, `color.prop.plateCeramic`, `color.prop.plateShadow`, `color.prop.medianGrass`, `color.prop.medianGrassDark`, `color.prop.safetyYellow`, `color.prop.tollGreen`, `color.prop.forcePressure`, `color.prop.forceRotation`, `color.prop.skyTop`, `color.prop.skyDeep`, `color.prop.skyLow`, `color.prop.sunLight`, `color.prop.floodlightBeam`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3)
- **Date:** 2026-12-30
