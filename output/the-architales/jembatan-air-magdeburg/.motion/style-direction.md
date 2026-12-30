# Style Direction: Jembatan Air Magdeburg — Kapal Kargo Berlayar di Atas Sungai Tanpa Menambah Beban Jembatan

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
- **Why this preset:** Menjaga identitas visual resmi channel The Architales (`channel-defaults.json`) sekaligus memaksimalkan panggung `pov-3d` agar penonton berdiri langsung di tepi Sungai Elbe mendongak ke kapal kargo yang melintas di udara di atas palung air `918 m`, berjalan di trotoar jembatan di samping lambung kapal, lalu menyelam ke potongan palung `4,25 m` dan meja peraga baskom di atas timbangan dengan skala manusia dan kapal nyata.

## 2. Character & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Person` dari `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx` (`actor()`, `figure`, `sitFor`, `faceTurn`) yang sudah menyediakan tampak depan, samping, dan belakang dengan garis tinta konsisten tanpa mata, alis, hidung, mulut, atau titik. Ekspresi dan rasa kagum dibaca dari postur tubuh yang mendongak ke jembatan air dan gestur menunjuk ke kapal yang melintas di atas sungai.
- **Peran tokoh, tempat, era & kostum:** Naskah menempatkan figur manusia pada latar **masa kini** di Magdeburg, Jerman (jembatan diresmikan 10 Oktober 2003 dan aktif hingga sekarang). Figur tanpa nama berperan sebagai pejalan kaki / pengunjung tepi Sungai Elbe dan trotoar jembatan (Beat 1, Beat 2 akhir, dan Beat 5) sebagai pembanding skala nyata (`1,7 m`) terhadap palung baja selebar `34 m` dan lambung kapal kargo. Karena latarnya masa kini, figur memakai pakaian harian modern Eropa yang wajar (jaket kasual hangat dan celana panjang polos lewat rig `Person` standar), sehingga tidak memerlukan kostum sejarah tambahan di `costumes.ts`. Pada Beat 3 (kendala rute memutar 12 km sebelum 2003) dan Beat 4 (peraga baskom timbangan serta potongan palung), visual berfokus pada sungai, kapal kargo, pilar beton, meja peraga, dan penampang air tanpa figur manusia. Penggunaan pakaian modern untuk latar masa kini ini dicatat untuk persetujuan Gate 3.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`, `#292522`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Environment & architectural grammar:** Tepi Sungai Elbe berumput dengan jalur pejalan kaki berbatu, pilar beton raksasa menopang palung baja jembatan sepanjang `918 m` (lebar total `34 m`, alur air `32 m`, kedalaman `4,25 m`, tinggi bebas bawah `6,25 m`), pagar pengaman trotoar jembatan di sisi palung, kapal kargo sungai Eropa (*Binnenschiff*) bermuatan peti kemas di kanal atas dan perahu di Sungai Elbe di bawah, ruang peta dengan meja kayu dan peta Jerman (Kanal Mittelland–Magdeburg–Kanal Elbe-Havel, `affineTo`), simulasi Sungai Elbe surut pada jalur memutar `12 km`, meja peraga analogi baskom penuh air di atas timbangan jarum dengan perahu mainan kayu dan baki penampung air tumpah, serta penampang 3D palung baja terbuka yang memperlihatkan aliran air tergeser dan meteran beban pilar konstan — seluruhnya digambar dari komponen SVG 3D baru berbasis semantic tokens dan `projectExtensions` (tanpa warna hex hardcoded di komponen adegan).

## 3. Depth & Spatial World Stack (`pov-3d` + `Cinema`)

Karena panggung adalah `pov-3d`, kedalaman dibangun nyata dalam koordinat meter dunia 3D (tetap memakai `Cinema` untuk mood cahaya, *light beat*, *depth of field*, dan *motion blur*). Aturan kamera `pov-3d`: sudut dongak/tunduk tidak melebihi `70°` tanpa alasan khusus, tiap potongan mengubah minimal dua dari tinggi/sudut/jarak, teks/peta/layar di permukaan dipetakan dengan `affineTo`, dan langit siang memakai `daySky`.

### Set A — Sungai Elbe, Pilar Beton & Bentangan Jembatan Air Magdeburg (Beat 1, Beat 2 akhir, Beat 3, Beat 5)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Langit lembah Elbe (`daySky` cerah berawan di Beat 1 & Beat 2 akhir, langit mendung tegang di Beat 3, langit senja keemasan di Beat 5):** cakrawala tepian hijau datar khas Saxony-Anhalt, pepohonan jauh, dan siluet gerbang kanal di kejauhan.
  2. **Aliran Sungai Elbe bawah & dataran banjir:** sungai lebar mengalir di bawah bentang utama `228 m`, lengkap dengan perahu sungai kecil di Beat 1/5 atau hamparan endapan gosong pasir dangkal saat sungai surut dengan kapal barang tertahan di Beat 3.
  3. **Struktur pilar beton & palung baja `918 m`:** deretan pilar beton abu hangat menopang palung baja biru-kelabu selebar `34 m` berisi air kanal sedalam `4,25 m`, dengan kapal kargo bermuatan meluncur tenang di atas jembatan sementara pagar dan trotoar pejalan kaki terbentang di tepi luar palung.
  4. **Zona subjek utama:** figur pejalan kaki modern (`1,7 m` di Beat 1, Beat 2 akhir, dan Beat 5), indikator `Beban Tetap`, mistar panjang `918 m`, skala `Air 4,25 m · Lebar 34 m`, rambu `Sungai Surut`, penanda `Memutar 12 km`, panah beban merah `? Ton` di pilar (Beat 3), kartu `24.000 Ton Baja · 68.000 m³ Beton`, serta lencana `Mittelland ↔ Elbe-Havel`.
  5. **Foreground bawah (pengisi sepertiga bawah 9:16 di luar pita caption `y ≈ 1344`):** tepian jalur batu tepi sungai (`patches` + `sand`), rumpun rumput tepi sungai (`GrassTuft`), bangku/tonggak tambat kayu (`wood`), gulungan kain terpal pelabuhan (`fabric`), dan bibir pagar trotoar jembatan pada bidikan dek atas.
- **Sumber cahaya bermotivasi:** Cahaya matahari siang cerah memantul di dua lapisan air (atas dan bawah) pada Beat 1 & Beat 2 akhir, cahaya langit mendung dingin dan sorot peringatan merah pada Beat 3, serta cahaya senja miring keemasan berkilau di atas palung air dan lambung kapal pada Beat 5.
- **Ambient hidup:** Awan bergeser di `daySky`, riak arus Sungai Elbe di bawah dan permukaan air kanal di atas, pergerakan halus dua kapal di dua ketinggian berbeda (Beat 1), riak dangkal sekitar gosong pasir (Beat 3), serta pantulan cahaya senja keemasan di permukaan air kanal (Beat 5).

### Set B — Ruang Peta Jerman, Meja Peraga Baskom Timbangan & Penampang 3D Palung Air (Beat 2 awal, Beat 4)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Dinding ruang teknik berjendela / ruang bedah mekanika biru analitis:** dinding plaster ruang teknik dengan jendela menghadap kanal (Beat 2 awal) dan dinding beton ruang analitis bernuansa biru dingin (Beat 4, mood `aha` / `cold`).
  2. **Meja peta Jerman & meja peraga Archimedes:** meja kayu lebar (`wood`) beralas kain lipat (`fabric`) memuat peta Jerman (Kanal Mittelland–Magdeburg–Sungai Elbe–Kanal Elbe-Havel + pin `Magdeburg, Jerman`, dipetakan dengan `affineTo`) dan papan tahun `2003` (Beat 2 awal), serta meja kayu peraga berisi timbangan jarum, baskom penuh air, baki samping penampung air tumpah, dan perahu mainan kayu yang diturunkan perlahan (Beat 4 awal).
  3. **Penampang 3D palung baja terbuka `4,25 m`:** irisan melintang palung jembatan baja di atas pilar beton memperlihatkan lambung kapal kargo masuk ke air, panah aliran air biru cerah menggeser keluar ke jaringan kanal di kedua ujung, garis muka air tetap di `4,25 m`, dan meteran beban pilar menyala hijau konstan (Beat 4 tengah–akhir).
  4. **Foreground bawah:** tepi meja kayu (`wood`), kain alas meja (`fabric`), panel `Baskom + Timbangan`, kartu `Prinsip Archimedes`, meteran `Beban Pilar = Konstan`, serta kartu sumber kecil (`WSV; TU Dresden; OpenStax`) yang mengisi sepertiga bawah frame secara rapi di luar zona caption.
- **Sumber cahaya bermotivasi:** Cahaya jendela siang di atas meja peta pada Beat 2 awal, lalu sorot analitis atas dan *light beat* kilau biru-keemasan tepat saat air tumpah seberat perahu dan meteran beban pilar mengunci hijau stabil pada Beat 4.
- **Ambient hidup:** Riak air di dalam baskom dan tetesan air meluap ke baki samping, jarum timbangan yang bergetar tipis lalu tetap diam di angka awal, partikel aliran air bergeser horizontal keluar dari penampang palung, dan denyut lembut indikator `Beban Pilar = Konstan`.

## 4. Storybook Texture (`Texture.tsx` + `texTf`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, mencakup 4 permukaan wajib `wall`, `floor`, `wood`, `fabric`). Pada `pov-3d`, setiap `TexOver` pada dinding, pilar beton, jalur tepi sungai, meja kayu, atau kain WAJIB dipetakan ke permukaan dunianya memakai `tf={texTf(cs, worldPts)}` agar tekstur ikut bergerak bersama kamera 3D:

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding ruang peta, pilar beton jembatan & dinding luar palung baja (`wall`) | `plaster` + `stone` | Memberi karakter permukaan beton pilar, baja berdimensi, dan dinding ruang buku cerita |
| Trotoar dek jembatan, jalur tepi Sungai Elbe & gosong pasir dangkal (`floor`) | `patches` + `sand` | Tekstur jalur pejalan kaki dan tepian sungai |
| Meja peta ruang teknik, meja peraga baskom & tonggak/bangku kayu tepi sungai (`wood`) | `wood` / `woodV` | Serat kayu hangat pada meja kerja dan properti tepi sungai |
| Kain alas meja peta/peraga & terpal pelabuhan (`fabric`) | `fabric` | Memenuhi daftar permukaan wajib kain pada dunia set |
| Rumput tepian Sungai Elbe & lembah datar jauh | `GrassTuft` (`grass`) | Vegetasi tepi Sungai Elbe di foreground bawah |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, peta Jerman, angka dan teks pada papan (`2003`, `918 m`, `4,25 m`, `34 m`, `12 km`, `24.000 Ton Baja`, `68.000 m³ Beton`), label `Sungai Elbe`, `Beban Tetap`, `Prinsip Archimedes`, `Beban Pilar = Konstan`, skala jarum timbangan, kartu sumber kecil, panah gaya dan arah aliran, figur pejalan kaki, dan wajah.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): siang cerah hangat teal-krem untuk pembuka persilangan Sungai Elbe (Beat 1 awal) dan peta serta skala jembatan (Beat 2).
  - `night`: biru gelap analitis tanpa hitam pekat untuk sorot indikator beban (Beat 1 akhir), kendala Sungai Elbe surut dan ancaman beban pilar (Beat 3, mood `tension`), serta bedah analogi baskom timbangan dan potongan palung terbuka `4,25 m` (Beat 4, mood `aha` / `cold`).
  - `gold`: cahaya senja hangat keemasan untuk Beat 5 (kapal meluncur menyambung dua kanal utama Jerman, kartu `24.000 Ton Baja · 68.000 m³ Beton`, dan pertanyaan penutup).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan di `y ≈ 1344` (di dalam safe zone `bottom >= 320px`).
  - Properti angka (`2003`, `918 m`, `4,25 m`, `12 km`, `24.000 Ton`): Nunito tebal ukuran `type.size.hero` / `type.size.title`, angka kunci memakai `color.accent.primary`, dipetakan ke permukaan papan/meja/meteran 3D lewat `affineTo` bila menempel di set.
  - Label pendukung dan lokasi (`Magdeburg, Jerman`, `Sungai Elbe`, `Prinsip Archimedes`, `Mittelland ↔ Elbe-Havel`): `type.family.body` (Inter), `type.size.body` (`30`), panel `color.surface.panel`.
  - Badge channel: `CoverBadge` `THE ARCHITALES` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan & tempo channel; dialog kopi dalam kabin mobil 2D datar tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Panggung 3D POV persilangan dua jalur air bertingkat (`motion-kit/pov/`):** Kamera bergerak dari tepi Sungai Elbe mendongak ke kapal kargo yang meluncur di udara di atas sungai lain, naik ke trotoar di samping palung `918 m`, lalu membelah potongan palung terbuka `4,25 m` — bukan panggung 2D datar samping kabin mobil.
  2. **Tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dan langit `daySky`:** Pilar beton, palung baja, trotoar jembatan, tepian rumput Elbe, meja peta kayu, dan kain alas memakai tekstur yang bergerak selaras dengan kamera 3D.
  3. **Properti hidraulika dan fisika daya apung di dunia (`affineTo`):** Mengganti cangkir kopi dan timer HP dengan peta jaringan kanal Jerman, kapal kargo bertingkat, model sungai surut rute `12 km`, peraga baskom penuh air di atas timbangan jarum, potongan palung air `4,25 m`, dan meteran beban pilar konstan.
  4. **Koreografi cahaya lintas 4 suasana perairan:** Cahaya siang tepi sungai (`day`), mendung tegang saat sungai surut dan tanda tanya beban pilar (`tension`), biru analitis jernih dengan *light beat* saat air tergeser seberat kapal (`aha` / `cold`), hingga senja keemasan berkilau di dua kanal yang tersambung (`gold`).

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel The Architales (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna material & atmosfer khusus Jembatan Air Magdeburg `pov-3d`):** `color.prop.skyTop`, `color.prop.skyDeep`, `color.prop.skyLow`, `color.prop.sunLight`, `color.prop.stormSkyTop`, `color.prop.stormSkyLow`, `color.prop.waterElbeDeep`, `color.prop.waterElbeMid`, `color.prop.waterElbeShallow`, `color.prop.waterCanalDeep`, `color.prop.waterCanalSurface`, `color.prop.waterHighlight`, `color.prop.waterDisplaced`, `color.prop.sandbarMud`, `color.prop.steelTroughLight`, `color.prop.steelTroughMid`, `color.prop.steelTroughDark`, `color.prop.steelRailing`, `color.prop.concretePierLight`, `color.prop.concretePierMid`, `color.prop.concretePierDark`, `color.prop.walkwayPaving`, `color.prop.hullRed`, `color.prop.hullNavy`, `color.prop.deckCream`, `color.prop.cabinWhite`, `color.prop.cargoOrange`, `color.prop.cargoBlue`, `color.prop.cargoGreen`, `color.prop.bankGrass`, `color.prop.bankGrassDark`, `color.prop.bankSoil`, `color.prop.woodDesk`, `color.prop.woodDark`, `color.prop.clothAccent`, `color.prop.mapPaper`, `color.prop.mapLand`, `color.prop.mapRiver`, `color.prop.mapCanal`, `color.prop.mapDetourRed`, `color.prop.basinBlue`, `color.prop.basinRim`, `color.prop.scaleBody`, `color.prop.scaleFace`, `color.prop.scaleNeedle`, `color.prop.toyBoatWood`, `color.prop.trayCatch`, `color.prop.forceDownRed`, `color.prop.forceBuoyancyCyan`, `color.prop.meterGreen`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3)
- **Date:** 2026-12-30
