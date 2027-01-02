# Style Direction: Jalan Tol Bali Mandara — Tol di Tengah Laut dengan Jalur Motor dan Sensor Angin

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
- **Render effects (`render-fx.json`):** Disinkronkan dari `channel-defaults.json` untuk `the-architales` / `pov-3d` (`bloom: on`, `tone: on`) lewat `motion-video-plugin/scripts/render-fx.mjs`.
- **Why this preset:** Menjaga identitas visual resmi channel The Architales (`channel-defaults.json`) sekaligus memaksimalkan panggung `pov-3d` agar penonton ikut berdiri di jalur khusus sepeda motor tepat di sebelah hamparan laut Teluk Benoa, melihat tiang anemometer berputar saat angin laut menerpa, lalu menukik ke bawah dek beton menyaksikan hutan 13.991 tiang pancang berlapis antikorosi yang membiarkan arus pasang surut mengalir bebas.

## 2. Character & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Person` dari `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx` (`actor()`, `figure`, `sitFor`, `faceTurn`, `handAt`) yang sudah menyediakan tampak depan, samping, dan belakang dengan garis tinta konsisten tanpa mata, alis, hidung, mulut, atau titik. Ekspresi dan aksi dibaca lewat postur tubuh pengendara yang condong melawan hembusan angin laut, tangan memegang setang motor, serta gestur petugas tol yang menunjuk panel anemometer dan menurunkan palang pengaman.
- **Peran tokoh, tempat, era & kostum:** Seluruh kisah berlatar **masa kini** (pembangunan 2012–2013 hingga operasional Jalan Tol Bali Mandara hari ini di Teluk Benoa, Bali). Tidak ada tokoh sejarah kuno atau wajah karikatur tokoh nyata. Seluruh figur manusia tanpa nama memakai pakaian harian/kerja Indonesia modern sesuai zamannya:
  1. **Pengendara sepeda motor harian (Beat 1, Beat 3, Beat 5, jalur khusus motor Tol Bali Mandara, Bali, masa kini):** figur tanpa nama (`1,7 m`) duduk di atas sepeda motor modern (`sitFor`) sebagai pembanding skala lebar jalur motor dan tinggi pagar beton di atas laut, mengenakan jaket berkendara modern (`color.prop.riderJacket`), celana gelap, dan helm berkendara modern (`color.prop.helmetWhite` / `color.prop.helmetCoral`) lewat rig `Person` standar.
  2. **Petugas gerbang tol / insinyur pengawas (Beat 4 akhir, gerbang Tol Bali Mandara, Bali, masa kini):** figur tanpa nama (`1,7 m`) berdiri di dekat pos gerbang tol dan tiang anemometer mengenakan kemeja kerja biru tua (`color.prop.uniformNavy`), rompi keselamatan kuning (`color.prop.safetyYellow`), dan celana gelap lewat rig `Person` standar saat memantau indikator kecepatan angin dan menutup palang jalur.
  3. **Adegan peta pos pantau, rumah panggung pesisir & kolong tiang pancang (Beat 2, Beat 4 awal–tengah):** fokus pada meja peta Teluk Benoa, miniatur rumah panggung kayu pesisir di atas ombak, serta hutan 13.991 tiang pancang beton berlapis antikorosi — tanpa kostum daerah sejarah karena latar cerita adalah era 2012–sekarang.
  4. **Persetujuan Gate 3:** Penggunaan pakaian berkendara dan seragam kerja modern polos untuk figur latar masa kini (2012–sekarang) dicatat eksplisit di sini untuk persetujuan pemilik pada Gate 3, tanpa perlu menambah entri kostum sejarah baru di `costumes.ts`.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`, `#292522`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Environment & architectural grammar:** Lanskap 3D perairan Teluk Benoa Bali yang terdiri atas bentang jalan tol *pile slab* sepanjang 12,7 km di atas permukaan air laut terbuka, jalur khusus sepeda motor berpagar pembatas beton terpisah di sisi luar jalur mobil, gerbang tol dengan palang penutup jalur dan tiang pengukur angin (*anemometer* mangkuk berputar + panel angka 40 / 80 km/jam), kolong jembatan berisi barisan panjang 13.991 tiang pancang beton (*spun pile*) dengan selubung pelindung antikorosi dan arus pasang surut yang mengalir di sela-selanya, siluet pesisir dan kawasan mangrove Bali di cakrawala, ruang pos pantau dengan meja kayu berpetakan Teluk Benoa (`affineTo`), serta miniatur rumah panggung pesisir — seluruhnya dibangun dari komponen SVG 3D baru berbasis semantic tokens dan `projectExtensions` tanpa warna hex hardcoded di komponen adegan.

## 3. Depth & Spatial World Stack (`pov-3d` + `Cinema`)

Karena panggung adalah `pov-3d`, kedalaman dibangun nyata dalam koordinat meter dunia 3D (tetap memakai `Cinema` untuk mood cahaya, *light beat*, *depth of field*, dan *motion blur*). Aturan kamera `pov-3d`: sudut dongak/tunduk tidak melebihi `70°` tanpa alasan khusus, tiap potongan mengubah minimal dua dari tinggi/sudut/jarak, teks/peta/papan di permukaan dipetakan dengan `affineTo`, dan langit siang memakai `daySky`.

### Set A — Bentang Jalan Tol Bali Mandara di Atas Teluk Benoa & Gerbang Sensor Angin (Beat 1, Beat 2 akhir, Beat 3, Beat 4 akhir, Beat 5)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Langit pesisir Bali (`daySky` siang tropis cerah di Beat 1 & Beat 2 akhir, langit badai biru-kelabu tegang di Beat 3, langit biru analitis saat uji sensor angin di Beat 4 akhir, langit senja keemasan Bali di Beat 5):** cakrawala daratan Bali selatan dan garis rimbunan mangrove kejauhan (`color.prop.coastFar`, `color.prop.mangroveFar`).
  2. **Hamparan perairan Teluk Benoa & badan tol memanjang:** permukaan laut bergelombang bergradasi (`color.prop.seaDeep`, `color.prop.seaMid`, `color.prop.seaFoam`) dengan bentang dek beton tol memanjang hingga cakrawala, jalur mobil dua arah di sisi dalam, serta pembatas beton pemisah jalur khusus sepeda motor di sisi tepi laut.
  3. **Subjek utama & mekanisme keselamatan:** pengendara sepeda motor `Person` (`1,7 m`) melaju berdampingan dengan mobil di atas laut (Beat 1 & Beat 5), bayangan tembok timbunan laut dicoret merah dan garis terpaan angin laut menggoyangkan pengendara (Beat 3), serta pos gerbang tol dengan tiang `Anemometer` berputar kencang, panel ukur `40 km/jam` dan `80 km/jam`, petugas tol `Person`, dan palang penutup jalur motor/mobil (Beat 1 akhir & Beat 4 akhir).
  4. **Zona properti & angka layar:** rambu `Jalur Khusus Motor`, mistar bentang `12,7 km`, papan `23 September 2013`, tanda silang `Timbunan Laut`, penanda `Angin Laut Kencang`, panel `Anemometer 40 / 80 km/jam`, dan lencana `>10 Tahun · Karya Insinyur Indonesia`.
  5. **Foreground bawah (pengisi sepertiga bawah 9:16 di luar pita caption `y ≈ 1344`):** permukaan aspal jalur motor dan bahu beton (`patches` + `sand`), pagar pengaman kayu/baja pos gerbang (`wood`), spanduk/bendera indikator angin kain di pos tol (`fabric`), serta pot tanaman pesisir / tepi mangrove di pangkal akses darat (`GrassTuft` + `Foliage`).
- **Sumber cahaya bermotivasi:** Matahari siang Bali yang memantul cerah di air Teluk Benoa dan badan motor di Beat 1 & Beat 2 akhir, cahaya badai dingin dengan kilatan peringatan merah pada tanda timbunan dan terpaan angin di Beat 3, sorot biru analitis dengan *light beat* kuning-merah tepat saat jarum anemometer melintasi `40 km/jam` dan `80 km/jam` di Beat 4 akhir, serta kilau matahari senja keemasan di permukaan laut dan helm pengendara pada Beat 5.
- **Ambient hidup:** Awan bergeser di `daySky`, riak ombak dan buih air Teluk Benoa bergerak konstan, mobil dan motor melaju di jalurnya, mangkuk `Anemometer` dan bendera kain angin berputar/berkibar sesuai intensitas angin, serta lampu indikator gerbang berkedip saat siaga badai.

### Set B — Pos Pantau Peta Teluk Benoa, Peraga Rumah Panggung Pesisir & Kolong 13.991 Tiang Pancang (Beat 2 awal, Beat 3 tengah, Beat 4 awal–tengah)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Dinding pos pantau proyek / ruang bedah teknik bawah dek:** dinding plaster terang berjendela menghadap Teluk Benoa (Beat 2 awal) dan ruang bawah dek jembatan bernuansa biru analitis laut (Beat 3 tengah & Beat 4 awal–tengah, mood `tension` lalu `aha` / `cold`).
  2. **Meja peta & miniatur analogi:** meja gambar kayu (`wood`) beralas kain biru laut (`fabric`) menampilkan peta Bali selatan dengan jalur Y `Nusa Dua · Ngurah Rai · Benoa` dan pin `Teluk Benoa` (`affineTo`) beserta papan `23 September 2013` (Beat 2 awal); serta miniatur rumah panggung kayu pesisir (`wood`) berdiri di atas genangan arus ombak yang mengalir mulus di kolongnya (Beat 4 awal).
  3. **Hutan kolong 13.991 tiang pancang & bedah lapisan antikorosi:** deretan masif tiang pancang beton (*spun pile*) menancap dari bawah pelat dek menuju dasar laut berpasir; memperlihatkan partikel air garam korosif mengikis beton polos pada Beat 3 tengah, lalu berubah pada Beat 4 tengah saat selubung pelindung antikorosi (`waterproofing` & `antifouling`) menyala melindungi tiap tiang sementara arus pasang surut mengalir lancar di antara barisan tiang dan papan `13.991 Tiang Pancang` + `14 Bulan` muncul.
  4. **Foreground bawah:** bibir meja kayu (`wood`), kain alas meja (`fabric`), lencana `Rumah Panggung Pesisir`, papan `13.991 Tiang Pancang`, label `Lapisan Antikorosi`, papan `14 Bulan`, dan kartu sumber kecil (`Jasamarga Bali Tol; Setneg; Jurnal TS ITP`) di luar pita caption.
- **Sumber cahaya bermotivasi:** Cahaya jendela pesisir dan lampu meja pos pantau pada Beat 2 awal, pantulan riak air laut ke kolong dek beton dengan *light beat* biru-emas saat lapisan pelindung antikorosi menyelimuti tiang pancang pada Beat 4 tengah.
- **Ambient hidup:** Garis arus pasang surut mengalir terus-menerus melewati sela tiang pancang dan kolong rumah panggung, gelembung/buih ombak di garis permukaan tiang, partikel debu cahaya di pos pantau, serta denyut kilau pelindung antikorosi.

## 4. Storybook Texture (`Texture.tsx` + `texTf`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, mencakup 4 permukaan wajib `wall`, `floor`, `wood`, `fabric`). Pada `pov-3d`, setiap `TexOver` pada dinding pos, beton tiang/pagar tol, aspal jalan, meja peta kayu, rumah panggung, atau kain WAJIB dipetakan ke permukaan dunianya memakai `tf={texTf(cs, worldPts)}` agar tekstur ikut bergerak bersama kamera 3D:

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding pos pantau, pagar beton pembatas tol, dek & badan tiang pancang (`wall`) | `plaster` + `stone` | Memberi karakter plaster ruang pos dan permukaan beton laut yang kokoh |
| Permukaan aspal jalan tol, jalur motor, lantai pos & dasar laut berpasir (`floor`) | `patches` + `sand` | Tekstur permukaan aspal tol dan dasar laut Teluk Benoa tanpa mengganggu marka |
| Meja peta pos pantau, struktur rumah panggung pesisir & papan dermaga (`wood`) | `wood` / `woodV` | Serat kayu hangat di pos pantau dan peraga analogi rumah panggung |
| Kain alas peta proyek, bendera penunjuk arah angin & taplak meja peraga (`fabric`) | `fabric` | Memenuhi daftar permukaan wajib kain pada dunia set |
| Rimbunan mangrove tepi teluk & tanaman pesisir di pangkal akses tol | `GrassTuft` (`grass`) + `Foliage` | Vegetasi pesisir Bali di midground dan foreground bawah |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, peta Bali selatan, teks dan angka pada papan (`Jalur Khusus Motor`, `Anemometer`, `Teluk Benoa`, `Nusa Dua · Ngurah Rai · Benoa`, `23 September 2013`, `12,7 km`, `Timbunan Laut`, `Korosi Air Garam`, `Angin Laut Kencang`, `Rumah Panggung Pesisir`, `13.991 Tiang Pancang`, `Lapisan Antikorosi`, `14 Bulan`, `40 km/jam`, `80 km/jam`, `>10 Tahun Beroperasi`, `Karya Insinyur Indonesia`), kartu sumber kecil, panah arus/angin, figur manusia, dan wajah.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): siang cerah tropis teal-krem khas pesisir Bali untuk pembuka jalur motor di atas ombak (Beat 1) serta ruang pos peta dan skala 12,7 km Teluk Benoa (Beat 2).
  - `night`: biru-kelabu gelap tegang tanpa hitam pekat untuk ancaman timbunan, korosi air garam, dan angin kencang (Beat 3, mood `tension`), serta biru analitis bawah dek dan ruang uji anemometer (Beat 4, mood `aha` / `cold`).
  - `gold`: cahaya senja keemasan Bali untuk Beat 5 (lebih dari 10 tahun operasi tol atas laut karya insinyur Indonesia yang ramai dilintasi motor dan mobil setiap hari).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan di `y ≈ 1344` (di dalam safe zone `bottom >= 320px`).
  - Properti angka (`2013`, `12,7 km`, `13.991 Tiang`, `14 Bulan`, `40 km/jam`, `80 km/jam`, `>10 Tahun`): Nunito tebal ukuran `type.size.hero` / `type.size.title`, angka kunci memakai `color.accent.primary`, dipetakan ke permukaan papan/meja 3D lewat `affineTo` bila menempel di set.
  - Label pendukung dan lokasi (`Teluk Benoa, Bali`, `Jalur Khusus Motor`, `Lapisan Antikorosi`, `Anemometer`, `Karya Insinyur Indonesia`): `type.family.body` (Inter), `type.size.body` (`30`), panel `color.surface.panel`.
  - Badge channel: `CoverBadge` `THE ARCHITALES` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan & tempo channel; dialog kopi dalam kabin mobil 2D datar tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Panggung 3D POV lintas dua ketinggian di atas laut dan di kolong dek (`motion-kit/pov/`):** Kamera berdiri langsung di jalur khusus motor di atas ombak Teluk Benoa, lalu menukik ke bawah pelat tol menyusuri barisan 13.991 tiang pancang di atas air pasang surut — bukan panggung 2D datar di dalam kabin mobil.
  2. **Tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dan langit tropis `daySky`:** Permukaan aspal tol laut, beton tiang pancang, kayu rumah panggung, dinding pos pantau, dan bendera kain angin memakai tekstur yang bergerak selaras dengan kamera 3D.
  3. **Properti rekayasa tol laut dan analogi rumah panggung pesisir di dunia (`affineTo`):** Mengganti cangkir kopi dan timer HP dengan peta segitiga Teluk Benoa (`Nusa Dua · Ngurah Rai · Benoa`), miniatur rumah panggung di atas ombak, irisan selubung antikorosi tiang pancang, serta tiang `Anemometer` berputar dengan panel ambang `40 / 80 km/jam` dan palang gerbang.
  4. **Koreografi cahaya lintas 4 suasana cuaca pesisir Bali:** Siang cerah laut biru (`day`), awan badai angin kencang dan ancaman garam korosif (`tension`), biru analitis bawah dek dengan *light beat* pelindung antikorosi dan alarm sensor angin (`aha`), hingga cahaya senja keemasan Bali memantul di permukaan Teluk Benoa (`gold`).

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel The Architales (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna material & atmosfer khusus Jalan Tol Bali Mandara `pov-3d`):** `color.prop.seaDeep`, `color.prop.seaMid`, `color.prop.seaLight`, `color.prop.seaFoam`, `color.prop.seaBed`, `color.prop.concreteLight`, `color.prop.concreteMid`, `color.prop.concreteDark`, `color.prop.coatingCyan`, `color.prop.coatingShield`, `color.prop.corrosionRust`, `color.prop.asphalt`, `color.prop.asphaltDark`, `color.prop.laneWhite`, `color.prop.motoRed`, `color.prop.motoTeal`, `color.prop.riderJacket`, `color.prop.helmetWhite`, `color.prop.helmetCoral`, `color.prop.carSilver`, `color.prop.carBlue`, `color.prop.carGold`, `color.prop.anemometerMetal`, `color.prop.anemometerCup`, `color.prop.barrierRed`, `color.prop.barrierWhite`, `color.prop.warnAmber`, `color.prop.stopRed`, `color.prop.windStreak`, `color.prop.stiltWood`, `color.prop.stiltRoof`, `color.prop.officeWall`, `color.prop.woodDesk`, `color.prop.woodDark`, `color.prop.clothBlue`, `color.prop.mapPaper`, `color.prop.mapSea`, `color.prop.mapLand`, `color.prop.mapRoute`, `color.prop.coastFar`, `color.prop.mangroveFar`, `color.prop.grassLight`, `color.prop.grassDark`, `color.prop.safetyYellow`, `color.prop.uniformNavy`, `color.prop.skyTop`, `color.prop.skyDeep`, `color.prop.skyLow`, `color.prop.sunLight`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3)
- **Date:** 2027-01-02
