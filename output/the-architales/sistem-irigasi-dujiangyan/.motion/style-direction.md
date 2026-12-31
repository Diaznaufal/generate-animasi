# Style Direction: Sistem Irigasi Dujiangyan — Pengendali Banjir Tanpa Tembok Bendungan Sejak 256 SM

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
- **Why this preset:** Menjaga identitas visual resmi channel The Architales (`channel-defaults.json`) sekaligus memaksimalkan panggung `pov-3d` agar penonton berdiri langsung di ujung tanggul batu *Yuzui* membelah Sungai Min, menatap skala celah tebing berpahat *Baopingkou* selebar `20 m` bersama pembanding manusia nyata, lalu membedah mekanisme pembagian arus 60/40 dan pembuangan kerikil lewat ambang rendah *Feishayan*.

## 2. Character & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Person` dari `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx` (`actor()`, `figure`, `sitFor`, `faceTurn`) yang menyediakan tampak depan, samping, dan belakang dengan garis tinta konsisten tanpa mata, alis, hidung, mulut, atau titik. Ekspresi dibaca dari postur tubuh, arah pandang, dan gerak tangan saat menunjuk belokan sungai atau menyusun keranjang bambu berisi batu (*zhulong*).
- **Peran tokoh, tempat, era & kostum:**
  - **Li Bing (Beat 4, Dujiangyan, Sichuan, Tiongkok, era ~256 SM):** Memakai kostum baru `qin-pejabat-256sm` di `motion-video-plugin/motion-kit/art/costumes.ts` (`status: "rekonstruksi"`, sumber: Emperor Qin Shi Huang's Mausoleum Site Museum Xi'an, National Museum of China, dan manuskrip bambu Qin *Zhiyi*) — jubah panjang gelap polos berkerah silang keemasan dan sabuk kain merah bata (*shenyi* yang disederhanakan pada rig `Kit.tsx`, tanpa potret primer dan tanpa wajah karikatur; dikenali dari pakaian dan kartu nama `Li Bing`).
  - **Pekerja tanggul Negara Qin (Beat 2 akhir, Beat 3, Beat 4, Sungai Min–Dataran Chengdu, Sichuan, era ~256 SM):** Memakai kostum baru `qin-pekerja-256sm` di `motion-video-plugin/motion-kit/art/costumes.ts` (`status: "rekonstruksi"`, sumber sama) — tunik kerja pendek warna serat rami alami (*ru*), celana kerja gelap (*ku*), dan sabuk kain cokelat polos tanpa motif rekaan.
  - **Pengunjung / pengamat masa kini (Beat 1, Beat 5, Dujiangyan, Sichuan, masa kini):** Karena naskah menempatkan pembuka ("masih mengairi ratusan ribu hektar sawah") dan penutup warisan hari ini pada masa kini, figur pembanding skala (`1,7 m`) memakai pakaian harian modern yang wajar lewat rig `Person` standar. Catatan pemakaian pakaian modern khusus untuk latar masa kini ini dicatat eksplisit untuk persetujuan Gate 3.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`, `#292522`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Environment & architectural grammar:** Lembah Sungai Min berlatar perbukitan Sichuan dengan pulau tanggul runcing berbentuk moncong ikan (*Yuzui*) yang membelah arus menjadi saluran dalam (*Neijiang*) dan saluran luar (*Waijiang*), ambang pelimpah rendah (*Feishayan*), bukaan tebing batu berpahat (*Baopingkou* selebar `20 m`), keranjang bambu berisi batu (*zhulong*), ruang peta bermeja kayu beralas kain dengan peta Sichuan + pin `Dujiangyan, Sichuan` (`affineTo`), tepi Dataran Chengdu saat banjir dan sawah kering retak + irisan 3D tembok bendungan konvensional tersumbat lumpur (Beat 3), meja peraga analogi selokan berbelok berbibir rendah dan model 3D aliran 60/40 + lemparan kerikil (Beat 4), serta jembatan kayu pinggir kanal menghadap sawah hijau subur Dataran Chengdu (Beat 5) — seluruhnya digambar dari komponen SVG 3D baru berbasis semantic tokens dan `projectExtensions` (tanpa warna hex hardcoded di komponen adegan).

## 3. Depth & Spatial World Stack (`pov-3d` + `Cinema`)

Karena panggung adalah `pov-3d`, kedalaman dibangun nyata dalam koordinat meter dunia 3D (tetap memakai `Cinema` untuk mood cahaya, *light beat*, *depth of field*, dan *motion blur*). Aturan kamera `pov-3d`: sudut dongak/tunduk tidak melebihi `70°` tanpa alasan khusus, tiap potongan mengubah minimal dua dari tinggi/sudut/jarak, teks/peta/papan di permukaan dipetakan dengan `affineTo`, dan langit siang memakai `daySky`.

### Set A — Lembah Sungai Min, Tanggul Yuzui, Ambang Feishayan & Celah Tebing Baopingkou (Beat 1, Beat 2 akhir, Beat 3 awal, Beat 4 tengah & akhir, Beat 5)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Langit lembah Sichuan (`daySky` cerah berawan di Beat 1 & Beat 2 akhir, langit kelabu hujan tegang di Beat 3, langit biru analitis jernih di Beat 4 akhir, langit senja keemasan di Beat 5):** barisan pegunungan hijau kebiruan jauh, lereng Bukit Lidui, dan hamparan sawah berpetak Dataran Chengdu di kejauhan (Beat 1 & Beat 5).
  2. **Aliran Sungai Min & cabang saluran dalam/luar:** sungai pegunungan biru-toska berbusa putih (Beat 1, 2, 4 kemarau, 5) yang berubah menjadi arus bah cokelat keruh berkerikil saat banjir (Beat 3 & Beat 4 banjir).
  3. **Struktur hidraulika Dujiangyan:** ujung pulau tanggul batu *Yuzui* membelah arus di tikungan sungai, deretan keranjang bambu berisi batu *zhulong* di tepi tanggul (Beat 4 tengah), ambang pelimpah rendah *Feishayan* tempat air berlebih dan kerikil melompat keluar, serta dinding tebing batu berpahat *Baopingkou* selebar `20 m`.
  4. **Zona subjek utama:** figur pengunjung masa kini (`1,7 m`, Beat 1 & Beat 5), papan `Sungai Min · Tanpa Tembok Bendungan` (Beat 1), mistar celah tebing `20 m` bersama figur pekerja era Qin `1,7 m` (Beat 2 akhir), permukiman tergenang dan sawah kering retak Dataran Chengdu (Beat 3 awal), figur `Li Bing` (`qin-pejabat-256sm`) + kartu nama + pekerja `qin-pekerja-256sm` menyusun *zhulong* serta penanda aliran `Kemarau 60% Sawah` / `Banjir 60% Luar` / `~80% Kerikil Terbuang` (Beat 4), serta jembatan kayu tepi kanal dan kartu `>2.250 Tahun · 668.700 ha` + lencana `Warisan Dunia UNESCO · 2000` (Beat 5).
  5. **Foreground bawah (pengisi sepertiga bawah 9:16 di luar pita caption `y ≈ 1344`):** susunan batu tanggul (`stone`), tepian tanah dan pasir kerikil (`patches` + `sand`), rumpun rumput tepi sungai (`GrassTuft`), balok kayu jembatan dan patok bambu (`wood` / `woodV`), serta kain alas penutup perlengkapan kerja tepi tanggul (`fabric`).
- **Sumber cahaya bermotivasi:** Matahari siang lembah menerangi riak Sungai Min dan celah *Baopingkou* pada Beat 1 & Beat 2 akhir, cahaya mendung kelabu dingin dan kilat lembut saat banjir Beat 3, sorot analitis dingin dengan *light beat* tepat saat pusaran belokan membalik aliran dan melempar kerikil pada Beat 4, serta cahaya sore keemasan memantul di saluran sawah Dataran Chengdu pada Beat 5.
- **Ambient hidup:** Awan bergeser di `daySky`, arus deras dan buih Sungai Min yang terus mengalir, partikel kerikil bergulir di dasar sungai dan melompati *Feishayan*, hujan miring saat banjir (Beat 3), dedaunan bukit dan rumput tepi sungai bergoyang tertiup angin, serta kilau sore di petak sawah (Beat 5).

### Set B — Ruang Peta Sichuan, Irisan Tembok Bendungan Tersumbat & Meja Peraga Selokan Berbelok (Beat 2 awal, Beat 3 akhir, Beat 4 awal)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Dinding ruang peta / ruang analisis hidraulika:** dinding plaster hangat dengan jendela terbuka ke bukit Sichuan (Beat 2 awal) dan dinding gelap bernuansa biru analitis tanpa hitam pekat (Beat 3 akhir & Beat 4 awal, mood `tension` / `aha`).
  2. **Meja peta Sichuan & model 3D hidraulika:** meja kayu lebar (`wood`) beralas kain tenun polos (`fabric`) memuat peta Tiongkok–Sichuan + aliran Sungai Min + pin `Dujiangyan, Sichuan` (`affineTo`) dan papan tahun `256 SM` pada Beat 2 awal; model irisan 3D tembok bendungan konvensional yang tersumbat tumpukan kerikil-lumpur kecokelatan hingga meluap pada Beat 3 akhir; serta meja peraga analogi selokan berbelok berbibir pelimpah rendah tempat air tenang mengalir masuk sementara air berlebih dan kerikil meluap keluar di sisi samping pada Beat 4 awal.
  3. **Foreground bawah:** tepi meja kayu (`wood`), kain alas meja (`fabric`), penanda `Lumpur Menumpuk` (Beat 3 akhir), label `Selokan Berbelok · Bibir Rendah`, dan kartu sumber kecil (`UNESCO 2000; MDPI Water`) di luar pita caption.
- **Sumber cahaya bermotivasi:** Cahaya jendela siang jatuh menyamping ke peta Sichuan pada Beat 2 awal, sorot merah-amber tegang pada tumpukan lumpur di balik tembok bendungan pada Beat 3 akhir, serta sorot analitis atas dan kilau air bersih pada meja peraga selokan berbelok di Beat 4 awal.
- **Ambient hidup:** Debu halus di sorot jendela ruang peta, butiran lumpur dan kerikil terus menumpuk di belakang tembok buntu (Beat 3 akhir), serta arus miniatur mengalir mulus dan melompati bibir pelimpah pada peraga selokan berbelok (Beat 4 awal).

## 4. Storybook Texture (`Texture.tsx` + `texTf`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, mencakup 4 permukaan wajib `wall`, `floor`, `wood`, `fabric`). Pada `pov-3d`, setiap `TexOver` pada dinding ruang, tebing batu, tanggul, tanah tepian, kayu meja/jembatan, atau kain WAJIB dipetakan ke permukaan dunianya memakai `tf={texTf(cs, worldPts)}` agar tekstur bergerak selaras dengan kamera 3D:

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding ruang peta & tebing batu Bukit Lidui / *Baopingkou* (`wall`) | `plaster` + `stone` | Memberi karakter dinding buku cerita dan tebing batu pahatan Sungai Min |
| Tepian tanggul, lantai ruang peta, tanah kering & dasar kerikil (`floor`) | `patches` + `sand` | Tekstur tanah lembah, pasir sungai, dan lantai kerja |
| Meja peta/peraga, jembatan kayu pinggir kanal & rangka bambu *zhulong* (`wood`) | `wood` / `woodV` | Serat kayu hangat pada meja, dek jembatan kayu, dan patok tepi sungai |
| Kain alas meja peta/peraga & kain perlengkapan tepi tanggul (`fabric`) | `fabric` | Memenuhi daftar permukaan wajib kain pada dunia set |
| Lereng hijau Bukit Lidui, semak & rumput tepi saluran | `Foliage` (`leaf`) + `GrassTuft` (`grass`) | Vegetasi lembah Sichuan di latar dan foreground bawah |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, peta Sichuan, angka dan teks pada papan (`256 SM`, `20 m`, `60%`, `40%`, `~80%`, `>2.250 Tahun`, `668.700 ha`, `2000`), label `Sungai Min`, `Tanpa Tembok Bendungan`, `Yuzui`, `Feishayan`, `Baopingkou`, `Li Bing`, `Lumpur Menumpuk`, `Selokan Berbelok`, kartu sumber kecil, panah aliran air/sedimen, figur tokoh, dan wajah.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): siang cerah hangat teal-krem untuk pembuka ujung tanggul *Yuzui* di Sungai Min (Beat 1 awal) dan peta Sichuan serta skala celah *Baopingkou* (Beat 2).
  - `night`: biru gelap analitis tanpa hitam pekat untuk sorot paradoks tanpa bendungan (Beat 1 akhir), suasana mendung banjir Dataran Chengdu dan tembok tersumbat lumpur (Beat 3, mood `tension`), serta bedah analogi selokan berbelok dan mekanisme aliran 60/40 + *Feishayan* (Beat 4, mood `aha` / `cold`).
  - `gold`: cahaya sore hangat keemasan untuk Beat 5 (air tenang mengalir ke hamparan sawah hijau Dataran Chengdu, kartu warisan UNESCO, dan pertanyaan penutup).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan di `y ≈ 1344` (di dalam safe zone `bottom >= 320px`).
  - Properti angka (`256 SM`, `20 m`, `60%`, `668.700 ha`, `>2.250 Tahun`): Nunito tebal ukuran `type.size.hero` / `type.size.title`, angka kunci memakai `color.accent.primary`, dipetakan ke permukaan papan/meja 3D lewat `affineTo` bila menempel di set.
  - Label pendukung dan lokasi (`Dujiangyan, Sichuan`, `Sungai Min`, `Yuzui`, `Feishayan`, `Baopingkou`, `Li Bing`): `type.family.body` (Inter), `type.size.body` (`30`), panel `color.surface.panel`.
  - Badge channel: `CoverBadge` `THE ARCHITALES` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan & tempo channel; dialog kopi dalam kabin mobil 2D datar tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Panggung 3D POV lanskap sungai pegunungan dan tiga bangunan hidraulika kuno (`motion-kit/pov/`):** Kamera berdiri langsung di ujung tanggul batu *Yuzui* membelah arus Sungai Min, menatap celah tebing berpahat *Baopingkou* selebar `20 m`, lalu naik ke sudut tiga perempat tinggi memperlihatkan pembalikan arus 60/40 dan lemparan kerikil melewati ambang *Feishayan* — bukan panggung 2D datar dalam kabin mobil.
  2. **Tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dan material sungai pegunungan:** Tebing batu pahatan, tanggul keranjang batu *zhulong*, tanah retak kemarau, meja peta kayu, dan kain alas memakai tekstur yang bergerak selaras dengan kamera 3D serta langit `daySky`.
  3. **Kostum era Negara Qin bersumber (~256 SM: `qin-pejabat-256sm`, `qin-pekerja-256sm`) dan properti hidraulika (`affineTo`):** Mengganti cangkir kopi dan timer HP dengan peta Sichuan, papan tahun `256 SM`, keranjang batu *zhulong*, irisan tembok bendungan tersumbat lumpur, serta meja peraga selokan berbelok berbibir rendah.
  4. **Koreografi cahaya lintas 4 suasana lembah Sichuan:** Cahaya siang cerah Sungai Min (`day`), mendung tegang banjir dan sawah kering (`tension`), biru analitis jernih dengan *light beat* tepat saat pusaran belokan membalik aliran 60/40 dan membuang kerikil (`aha` / `cold`), hingga senja keemasan di atas sawah subur Dataran Chengdu (`gold`).

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel The Architales (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna material & atmosfer khusus Sistem Irigasi Dujiangyan `pov-3d`):** `color.prop.skyTop`, `color.prop.skyDeep`, `color.prop.skyLow`, `color.prop.sunLight`, `color.prop.stormSkyTop`, `color.prop.stormSkyLow`, `color.prop.riverClearDeep`, `color.prop.riverClearMid`, `color.prop.riverHighlight`, `color.prop.riverFoam`, `color.prop.riverFloodBrown`, `color.prop.riverFloodFoam`, `color.prop.hillFar`, `color.prop.hillMid`, `color.prop.cliffRockLight`, `color.prop.cliffRockMid`, `color.prop.cliffRockDark`, `color.prop.bankGrass`, `color.prop.bankGrassDark`, `color.prop.bankSoil`, `color.prop.dryEarthLight`, `color.prop.dryEarthCrack`, `color.prop.paddyGreenLight`, `color.prop.paddyGreenDark`, `color.prop.stoneLeveeLight`, `color.prop.stoneLeveeDark`, `color.prop.weirCrest`, `color.prop.bambooLight`, `color.prop.bambooDark`, `color.prop.gravelLight`, `color.prop.gravelDark`, `color.prop.siltBrown`, `color.prop.damWallGrey`, `color.prop.damWallDark`, `color.prop.bridgeTimberLight`, `color.prop.bridgeTimberDark`, `color.prop.woodDesk`, `color.prop.woodDark`, `color.prop.clothAccent`, `color.prop.mapPaper`, `color.prop.mapLand`, `color.prop.mapSea`, `color.prop.mapRiver`, `color.prop.mapPinRed`, `color.prop.flowBlue`, `color.prop.flowAmber`, `color.prop.warningRed`, `color.prop.healthyGreen`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3)
- **Date:** 2026-12-31
