# Style Direction: Longspan LRT Kuningan — Jembatan Kereta Beton Lengkung 148 Meter Tanpa Tiang Tengah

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
- **Why this preset:** Menjaga identitas visual resmi channel The Architales (`channel-defaults.json`) sekaligus memaksimalkan panggung `pov-3d` agar penonton berdiri langsung di tepi Simpang Kuningan menengadah ke tumpukan empat lapis jalan dan lengkungan beton 148 meter tanpa tiang tengah, melihat segmen *balanced cantilever* tumbuh seimbang kiri-kanan di atas arus mobil tol, lalu masuk ke rongga boks beton berkabel baja prategang.

## 2. Character & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Person` dari `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx` (`actor()`, `figure`, `sitFor`, `faceTurn`) yang sudah menyediakan tampak depan, samping, dan belakang dengan garis tinta konsisten tanpa mata, alis, hidung, mulut, atau titik. Ekspresi dan fokus dibaca dari postur tubuh yang mendongak mengikuti lengkungan jembatan, gestur memikul dua ember seimbang di bahu, dan sikap meninjau arus lalu lintas di bawah *flyover*.
- **Peran tokoh, tempat, era & kostum:** Seluruh kisah berlatar **masa kini** (pembangunan 2019 hingga operasional LRT Jabodebek hari ini di Jakarta Selatan). Tidak ada wajah karikatur tokoh nyata (Ir. Arvilla Delitriana hanya dikenalkan lewat kartu nama `Ir. Arvilla Delitriana (ITB)` di meja peta proyek pada Beat 2). Seluruh figur manusia tanpa nama memakai pakaian kerja/harian modern polos sesuai zamannya:
  1. **Insinyur / teknisi lapangan proyek (Beat 1 dan Beat 5, Simpang Kuningan, Jakarta Selatan, masa kini):** figur tanpa nama (`1,7 m`) sebagai pembanding skala pilar dan bentang 148 m, mengenakan kemeja kerja biru tua (`color.prop.uniformNavy`), celana gelap, rompi keselamatan kuning (`color.prop.safetyYellow`), dan helm proyek modern lewat rig `Person` standar.
  2. **Figur peraga analogi pikulan (Beat 4 awal, ruang peraga mekanika, masa kini):** figur tanpa nama mengenakan pakaian harian kasual modern polos lewat rig `Person` standar sambil memikul batang bambu (`color.prop.bambooPole`) dengan dua ember air sama berat (`color.prop.bucketBlue`) di bahu untuk menjelaskan kesetimbangan momen kiri-kanan.
  3. **Adegan peta proyek, ancaman 4 lapis jalan & bedah boks beton (Beat 2, Beat 3, Beat 4 tengah–akhir):** fokus pada meja gambar peta Simpang Kuningan, irisan 4 tingkat jalan dan arus kendaraan tol, animasi *balanced cantilever* dengan *form traveler*, serta potongan rongga boks beton berkabel baja prategang — tanpa kostum sejarah karena latar proyek adalah era 2019–sekarang.
  4. **Persetujuan Gate 3:** Penggunaan pakaian kerja/harian modern polos untuk figur latar masa kini (2019–sekarang) dicatat eksplisit di sini untuk persetujuan pemilik pada Gate 3, tanpa perlu menambah entri kostum sejarah baru di `costumes.ts`.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`, `#292522`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Environment & architectural grammar:** Lanskap 3D Simpang Kuningan (pertemuan Jalan Gatot Subroto dan Jalan HR Rasuna Said, Jakarta Selatan) yang terdiri atas *underpass*, jalan arteri, *flyover* Tol Dalam Kota, dan jembatan boks beton lengkung (*concrete box girder*) LRT di level keempat sepanjang 148 m dengan radius 115 m di atas pilar setinggi 20 m dan 16 m; deretan gedung bertingkat Kuningan di cakrawala; rangkaian kereta LRT Jabodebek berlivery putih-merah; ruang gambar proyek dengan meja kayu dan peta Jakarta Selatan (`affineTo`); *form traveler* pengecoran *balanced cantilever*; serta irisan boks beton berongga dengan jalur kabel baja prategang horizontal dan vertikal — seluruhnya dibangun dari komponen SVG 3D baru berbasis semantic tokens dan `projectExtensions` tanpa warna hex hardcoded di komponen adegan.

## 3. Depth & Spatial World Stack (`pov-3d` + `Cinema`)

Karena panggung adalah `pov-3d`, kedalaman dibangun nyata dalam koordinat meter dunia 3D (tetap memakai `Cinema` untuk mood cahaya, *light beat*, *depth of field*, dan *motion blur*). Aturan kamera `pov-3d`: sudut dongak/tunduk tidak melebihi `70°` tanpa alasan khusus, tiap potongan mengubah minimal dua dari tinggi/sudut/jarak, teks/peta/papan di permukaan dipetakan dengan `affineTo`, dan langit siang memakai `daySky`.

### Set A — Simpang Kuningan 4 Lapis Jalan & Jembatan Lengkung LRT (Beat 1, Beat 2 akhir, Beat 3, Beat 4 tengah, Beat 5)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Langit Jakarta (`daySky` siang cerah berawan di Beat 1 & Beat 2 akhir, langit mendung biru gelap tegang di Beat 3, langit biru analitis konstruksi di Beat 4 tengah, langit senja keemasan di Beat 5):** cakrawala gedung tinggi kawasan Kuningan–Gatot Subroto (`color.prop.towerFar`, `color.prop.towerMid`).
  2. **Pilar utama & struktur 4 tingkat jalan:** *underpass* Kuningan di bawah tanah, jalan arteri Gatot Subroto–Rasuna Said, *flyover* Tol Dalam Kota dengan arus mobil berjalan, serta dua pilar raksasa (`20 m` & `16 m`) yang menyangga jembatan lengkung boks beton LRT di level 4 tanpa pilar di tengah persimpangan.
  3. **Subjek utama melayang:** bentang lengkung beton `148 m` beradius `115 m` berbobot `9.688,8 Ton` dengan rangkaian kereta LRT Jabodebek melintas di atasnya (Beat 1, Beat 2 akhir, Beat 5), panah merah gaya puntir (*torsi*) dan siluet tiang tengah dicoret merah (Beat 3), atau dua lengan *balanced cantilever* dengan rangka *form traveler* tumbuh sepasang demi sepasang dari kedua pilar di atas mobil tol aktif (Beat 4 tengah).
  4. **Zona properti & figur pembanding:** figur teknisi proyek `Person` (`1,7 m`, Beat 1 & Beat 5), mistar lengkung `148 m`, penanda `Tanpa Tiang Tengah`, busur `Radius 115 m`, label `9.688,8 Ton`, label `4 Lapis Jalan`, lencana `2 Rekor MURI · 2019`, dan papan `Uji Pondasi 4.400 Ton`.
  5. **Foreground bawah (pengisi sepertiga bawah 9:16 di luar pita caption `y ≈ 1344`):** trotoar bertekstur aspal dan beton (`patches` + `sand`), pot/taman median jalan berumput dan semak (`GrassTuft` + `Foliage`), pagar pembatas kayu/baja tepi proyek (`wood`), serta spanduk/kain penanda proyek atau alas peta lapangan (`fabric`).
- **Sumber cahaya bermotivasi:** Matahari siang Jakarta yang menyapu sisi boks beton dan atap mobil di Beat 1 & Beat 2 akhir, cahaya mendung gelap dengan kilatan merah pada panah torsi dan garis larangan tiang tengah di Beat 3, sorot biru analitis dengan *light beat* hijau-emas saat segmen kiri-kanan bertemu presisi di Beat 4 tengah, serta cahaya matahari senja keemasan yang memantul di jendela menara Kuningan dan badan kereta LRT pada Beat 5.
- **Ambient hidup:** Awan bergeser di `daySky`, deretan mobil tol melintas mulus di *flyover* dan jalan arteri tanpa henti, kereta LRT meluncur mengikuti kurva lengkung di level 4, dedaunan taman median bergoyang pelan, dan denyut sorot garis gaya puntir/keseimbangan.

### Set B — Ruang Gambar Peta Simpang Kuningan, Ruang Peraga Pikulan & Irisan Boks Beton Prategang (Beat 2 awal, Beat 4 awal & akhir)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Dinding ruang gambar proyek / ruang bedah mekanika:** dinding plaster krem berjendela menghadap siluet menara Kuningan (Beat 2 awal) dan dinding ruang bedah teknik biru analitis (Beat 4 awal & akhir, mood `aha` / `cold`).
  2. **Meja peta & panggung peraga analogi:** meja gambar kayu (`wood`) beralas kain alas biru (`fabric`) yang menampilkan peta pertemuan Jalan Gatot Subroto–HR Rasuna Said + pin `Simpang Kuningan` (`affineTo`), kartu nama `Ir. Arvilla Delitriana (ITB)`, dan papan `11 November 2019` (Beat 2 awal); serta figur `Person` memikul dua ember air sama berat seimbang di bahu (Beat 4 awal).
  3. **Irisan 3D boks beton berongga & pilar berkabel prategang:** potongan penampang boks beton melengkung yang memperlihatkan deretan kabel baja prategang (*post-tensioning*) horizontal di dinding boks dan tendon vertikal di pilar menyala keemasan-biru saat mengunci panah gaya puntir hingga berhenti memelintir (Beat 4 akhir).
  4. **Foreground bawah:** bibir meja kayu (`wood`), kain alas kerja (`fabric`), lencana `Pikulan 2 Ember`, label `Balanced Cantilever`, papan `Kabel Baja Prategang`, serta kartu sumber kecil (`ITB; Antara; Kompas; Clapeyron`) yang mengisi sepertiga bawah frame di luar pita caption.
- **Sumber cahaya bermotivasi:** Cahaya jendela siang dan lampu meja arsitek pada Beat 2 awal, serta sorot analitis atas dan *light beat* kilau keemasan-biru tepat saat kabel baja prategang menarik kencang mengunci torsi pada Beat 4 akhir.
- **Ambient hidup:** Ayunan halus ember air yang saling mengimbangi pada pikulan, denyut alur tegangan menyusuri jalur kabel baja prategang di dalam boks beton dan pilar, serta partikel debu halus di berkas cahaya jendela ruang gambar.

## 4. Storybook Texture (`Texture.tsx` + `texTf`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, mencakup 4 permukaan wajib `wall`, `floor`, `wood`, `fabric`). Pada `pov-3d`, setiap `TexOver` pada dinding, permukaan boks beton, aspal jalan, meja gambar kayu, atau kain WAJIB dipetakan ke permukaan dunianya memakai `tf={texTf(cs, worldPts)}` agar tekstur ikut bergerak bersama kamera 3D:

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding ruang gambar proyek, fasad pilar & dinding boks beton (`wall`) | `plaster` + `stone` | Memberi karakter permukaan plaster ruang kerja dan tekstur beton cor masif jembatan |
| Permukaan jalan tol, trotoar, lantai ruang peraga & tepi median (`floor`) | `patches` + `sand` | Tekstur permukaan aspal jalan dan lantai kerja tanpa mengganggu keterbacaan marka |
| Meja gambar proyek, batang pikulan & balok penyangga tepi (`wood`) | `wood` / `woodV` | Serat kayu hangat di ruang gambar arsitek dan peraga analogi pikulan |
| Kain alas peta proyek, rompi/spanduk kerja & taplak meja peraga (`fabric`) | `fabric` | Memenuhi daftar permukaan wajib kain pada dunia set |
| Taman median Simpang Kuningan & pepohonan tepi jalan | `GrassTuft` (`grass`) + `Foliage` | Vegetasi kota Jakarta di midground dan foreground bawah |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, peta Jakarta Selatan, teks dan angka pada papan (`148 m`, `Tanpa Tiang Tengah`, `Ir. Arvilla Delitriana (ITB)`, `11 November 2019`, `9.688,8 Ton`, `Radius 115 m`, `4 Lapis Jalan`, `Gaya Puntir (Torsi)`, `Pikulan 2 Ember`, `Balanced Cantilever`, `20 m & 16 m`, `Kabel Baja Prategang`, `2 Rekor MURI · 2019`, `Uji Pondasi 4.400 Ton`, `LRT Jabodebek`), kartu sumber kecil, panah gaya, figur manusia, dan wajah.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): siang cerah teal-krem kota Jakarta untuk pembuka Simpang Kuningan (Beat 1) serta ruang gambar peta dan skala bentang lengkung (Beat 2).
  - `night`: biru gelap tegang dan analitis tanpa hitam pekat untuk kepadatan 4 lapis jalan dan ancaman gaya puntir (*torsi*) (Beat 3, mood `tension`) serta peraga pikulan, animasi *balanced cantilever*, dan irisan kabel prategang (Beat 4, mood `aha` / `cold`).
  - `gold`: cahaya senja keemasan kota Jakarta untuk Beat 5 (dua Rekor MURI, uji pondasi 4.400 ton, dan kereta LRT melintas harian di atas persimpangan).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan di `y ≈ 1344` (di dalam safe zone `bottom >= 320px`).
  - Properti angka (`148 m`, `2019`, `9.688,8 Ton`, `115 m`, `20 m & 16 m`, `2 Rekor MURI`, `4.400 Ton`): Nunito tebal ukuran `type.size.hero` / `type.size.title`, angka kunci memakai `color.accent.primary`, dipetakan ke permukaan papan/meja 3D lewat `affineTo` bila menempel di set.
  - Label pendukung dan lokasi (`Simpang Kuningan, Jakarta Selatan`, `Tanpa Tiang Tengah`, `Balanced Cantilever`, `Kabel Baja Prategang`): `type.family.body` (Inter), `type.size.body` (`30`), panel `color.surface.panel`.
  - Badge channel: `CoverBadge` `THE ARCHITALES` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan & tempo channel; dialog kopi dalam kabin mobil 2D datar tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Panggung 3D POV di persimpangan kota 4 tingkat hingga rongga dalam boks beton (`motion-kit/pov/`):** Kamera berdiri rendah di Simpang Kuningan menengadah melewati *flyover* tol ke bentang lengkung `148 m` di level 4, melayang sejajar pertumbuhan dua lengan *balanced cantilever*, lalu masuk ke potongan rongga boks beton berkabel prategang — bukan panggung 2D datar samping kabin mobil.
  2. **Tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dan langit `daySky`:** Permukaan beton cor jembatan, aspal tol, dinding ruang gambar, meja kayu, dan kain alas peta memakai tekstur yang bergerak selaras dengan kamera 3D.
  3. **Properti rekayasa jembatan lengkung dan analogi pikulan di dunia (`affineTo`):** Mengganti cangkir kopi dan timer HP dengan peta persimpangan Gatot Subroto–HR Rasuna Said, busur radius `115 m`, peraga pikulan dua ember, rangka pengecoran *form traveler*, jalur kabel baja prategang, dan lencana `2 Rekor MURI · 2019`.
  4. **Koreografi cahaya lintas 4 suasana kota Jakarta:** Cahaya siang cerah Jakarta (`day`), langit mendung tegang dengan sorot merah gaya puntir (`tension`), biru analitis dengan *light beat* emas-biru saat kabel prategang mengunci torsi (`aha`), hingga cahaya senja keemasan memantul di menara Kuningan dan badan LRT (`gold`).

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel The Architales (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna material & atmosfer khusus Longspan LRT Kuningan `pov-3d`):** `color.prop.concreteLight`, `color.prop.concreteMid`, `color.prop.concreteDark`, `color.prop.concreteInner`, `color.prop.formTraveler`, `color.prop.lrtBody`, `color.prop.lrtRed`, `color.prop.lrtDark`, `color.prop.railSteel`, `color.prop.asphalt`, `color.prop.asphaltDark`, `color.prop.laneWhite`, `color.prop.carRed`, `color.prop.carBlue`, `color.prop.carSilver`, `color.prop.carYellow`, `color.prop.towerFar`, `color.prop.towerMid`, `color.prop.towerGlass`, `color.prop.towerGold`, `color.prop.tendonGold`, `color.prop.tendonCyan`, `color.prop.torsionRed`, `color.prop.balanceGreen`, `color.prop.bambooPole`, `color.prop.bucketBlue`, `color.prop.bucketWater`, `color.prop.muriGold`, `color.prop.officeWall`, `color.prop.woodDesk`, `color.prop.woodDark`, `color.prop.clothBlue`, `color.prop.mapPaper`, `color.prop.mapRoad`, `color.prop.mapRoute`, `color.prop.grassLight`, `color.prop.grassDark`, `color.prop.safetyYellow`, `color.prop.uniformNavy`, `color.prop.skyTop`, `color.prop.skyDeep`, `color.prop.skyLow`, `color.prop.sunLight`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3)
- **Date:** 2027-01-01
