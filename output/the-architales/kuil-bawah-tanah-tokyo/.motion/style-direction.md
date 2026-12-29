# Style Direction: Kuil Bawah Tanah Tokyo — Aula 59 Pilar Penelan Banjir di Bawah Lapangan Bola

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
- **Why this preset:** Menjaga identitas visual resmi channel The Architales (`channel-defaults.json`) sekaligus memaksimalkan panggung `pov-3d` agar penonton berdiri langsung di lantai beton aula bawah tanah Kasukabe, merasakan skala 59 pilar setinggi 18 meter dari ketinggian manusia, serta menyaksikan aliran banjir dan gaya apung air tanah secara jelas.

## 2. Character & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Person` dari `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx` (`actor()`, `figure`, `sitFor`, `faceTurn`) yang sudah menyediakan tampak depan, samping, dan belakang dengan garis tinta konsisten tanpa mata, alis, hidung, mulut, atau titik. Ekspresi dan fokus dibaca dari postur, kemiringan kepala menengadah ke pilar 18 m, dan gestur tangan.
- **Peran tokoh, tempat, era & kostum:** Tidak ada tokoh sejarah bernama dan tidak ada wajah karikatur. Seluruh figur tanpa nama adalah teknisi pemeriksa fasilitas dan pengunjung wisata edukasi di Kota Kasukabe, Prefektur Saitama, Jepang pada **masa kini** (fasilitas rampung 2006 dan beroperasi hari ini) sebagai pembanding skala pilar 18 m pada Beat 1, Beat 4, dan Beat 5. Karena naskah menempatkan figur pada masa kini, figur memakai pakaian kerja/kasual modern polos lewat rig `Person` standar (teknisi dengan helm pengaman kuning dan rompi, pengunjung dengan jaket kasual polos) tanpa memerlukan kostum sejarah tambahan di `costumes.ts`. Catatan ini dinyatakan untuk persetujuan Gate 3.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`, `#292522`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Environment & architectural grammar:** Lapangan sepak bola warga di permukaan (gawang, bangku kayu, tenda/bendera kain, pepohonan pinggiran Kasukabe), ruang kendali bermaterial kayu dengan meja peta Jepang–Saitama (`affineTo`), aula penyeimbang tekanan berukuran 177 m × 78 m × 18 m berisi deretan 59 pilar beton (7 m × 2 m × 18 m), 5 sumur silinder raksasa (`~65 m`) terhubung terowongan `6,3 km` (`-50 m`), ruang pompa 4 turbin pembuang `200 ton/detik` ke Sungai Edo, serta meja peraga analogi ember kosong di bak air digambar dari komponen SVG 3D baru berbasis semantic tokens dan `projectExtensions` (tanpa warna hex hardcoded di komponen adegan).

## 3. Depth & Spatial World Stack (`pov-3d` + `Cinema`)

Karena panggung adalah `pov-3d`, kedalaman dibangun nyata dalam koordinat meter dunia 3D (tetap memakai `Cinema` untuk mood cahaya, *light beat*, *depth of field*, dan *motion blur*). Aturan kamera `pov-3d`: sudut dongak/tunduk tidak melebihi `70°` tanpa alasan khusus, tiap potongan mengubah minimal dua dari tinggi/sudut/jarak, teks/peta di permukaan dipetakan dengan `affineTo`, dan langit siang memakai `daySky`.

### Set A — Lapangan Bola Permukaan & Aula 59 Pilar Kasukabe (Beat 1 & Beat 5)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Langit pinggiran Tokyo (`daySky` di Beat 1) / dinding ujung aula & celah tangga akses bercahaya senja (Beat 5):** langit biru-krem berawan di atas lapangan sepak bola, lalu kedalaman lorong panjang `177 m` yang meredup lembut ke belakang di dalam aula.
  2. **Barisan pohon, pagar & rumah rendah Kasukabe / deretan jauh pilar beton aula:** baris pilar belakang dan tengah menciptakan perspektif lorong raksasa.
  3. **Struktur utama:** gawang & lapangan bola hijau di permukaan, lalu 59 pilar beton masif setinggi `18 m` berpotongan persegi panjang (`7 m × 2 m`), langit-langit beton balok, dan lantai beton berjejak saluran air.
  4. **Zona subjek utama:** figur teknisi pemeriksa (`1,7 m`, helm kuning) di Beat 1 dan rombongan kecil pengunjung edukasi di Beat 5, papan dimensi `22 m`, `59 Pilar · 500 Ton/Pilar`, lencana `Aktif Sejak 2006`, dan papan `Kunjungan Edukasi · Musim Kering`.
  5. **Foreground bawah (pengisi sepertiga bawah 9:16 di luar pita caption `y ≈ 1344`):** rumput tepi lapangan (`GrassTuft`), bangku kayu pemain (`wood`), kain bendera/tenda pinggir lapangan (`fabric`), lalu di bawah tanah berupa bibir saluran lantai beton basah (`patches`), pagar pengaman kuning, dan pangkal pilar beton depan (`stone` + `plaster`).
- **Sumber cahaya bermotivasi:** Matahari siang di lapangan bola (Beat 1 pembuka), sorot lampu gantung industri dan cahaya miring dari bukaan akses atas yang memotong kabut tipis aula beton (Beat 1 & Beat 5 keemasan), ditambah *light beat* saat mengungkap angka `59 Pilar · 500 Ton`.
- **Ambient hidup:** Awan bergeser dan daun pohon berayun di permukaan, partikel debu/embun melayang di berkas cahaya bukaan atas aula, serta riak air tipis di saluran tepi lantai beton.

### Set B — Ruang Kendali Peta, Tepi Sungai Topan & Bedah Alur Air + Pemberat (Beat 2, Beat 3, Beat 4)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Jendela panorama / langit badai topan / ruang bedah biru analitis:** dinding ruang kendali bermaterial plaster dengan bukaan jendela ke langit terang (Beat 2), langit gelap berhujan miring di atas tanggul sungai dan rumah warga saat topan (Beat 3, mood `tension` / `night`), lalu ruang bedah struktur biru analitis (Beat 4, mood `aha` / `cold`).
  2. **Peta lokasi & potongan tanah 50 meter:** meja peta kayu Jepang–Saitama (`affineTo`, Beat 2), penampang melintang tanah berair di bawah tanggul (Beat 3), serta miniatur 3D 5 sumur silinder (`~65 m`) dan terowongan `6,3 km` (`-50 m`) menuju aula dan Sungai Edo (Beat 4).
  3. **Struktur teknis utama:** pintu terowongan beton berdiameter besar (Beat 2), aula kosong yang bergetar ditekan panah merah gaya apung dari bawah lantai (Beat 3), 4 rumah pompa turbin baja menyemburkan air `200 ton/detik`, dan barisan pilar 500 ton yang menyala menekan gaya apung (Beat 4).
  4. **Meja peraga analogi & foreground dekat:** meja kayu ruang kendali (`wood`) berlapis kain alas (`fabric`) membawa peraga 3D ember kosong ditekan di bak air dengan pemberat batu (Beat 4), papan angka `2006`, `177 × 78 × 18 m`, `6,3 km · -50 m`, `5 Sumur`, `4 Pompa Turbin`, `200 ton/detik`, kartu sumber kecil (`MLIT Edogawa; Ebara`), serta dinding beton tepi yang mengisi sepertiga bawah frame.
- **Sumber cahaya bermotivasi:** Lampu meja peta ruang kendali (Beat 2), kilat halus & lampu peringatan tanggul saat hujan topan (Beat 3), sorot analitis atas dan *light beat* denyut biru-emas saat aliran air 5 sumur → 4 pompa menyala dan pemberat pilar mengunci gaya apung (Beat 4).
- **Ambient hidup:** Rintik hujan topan miring dan arus sungai naik (Beat 3), putaran baling-baling pompa turbin, buih arus air mengalir lewat terowongan, getaran panah daya apung, dan kilau permukaan bak air analogi (Beat 4).

## 4. Storybook Texture (`Texture.tsx` + `texTf`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, mencakup 4 permukaan wajib `wall`, `floor`, `wood`, `fabric`). Pada `pov-3d`, setiap `TexOver` pada dinding, pilar, lantai, atau meja WAJIB dipetakan ke permukaan dunianya memakai `tf={texTf(cs, worldPts)}` agar tekstur ikut bergerak bersama kamera 3D:

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Pilar beton 500 ton, dinding aula, dinding silo & ruang kendali (`wall`) | `plaster` + `stone` | Memberi karakter permukaan beton cor monumental bergaya buku cerita |
| Lantai beton aula, jalan tanggul & irisan tanah bawah lapangan (`floor`) | `patches` + `sand` / `stone` | Tekstur lantai beton lembap dan lapisan tanah bawah permukaan |
| Meja peta ruang kendali, bangku lapangan bola & meja peraga analogi (`wood`) | `wood` / `woodV` | Serat kayu hangat pada perabot ruang kendali dan tepi lapangan |
| Kain penutup meja peraga ruang kendali & kain tenda/bendera lapangan (`fabric`) | `fabric` | Memenuhi daftar permukaan wajib kain pada dunia set |
| Pohon tepi lapangan Kasukabe & rumput pinggir lapangan | `Foliage` (`leaf`), `GrassTuft` (`grass`) | Vegetasi permukaan di atas aula bawah tanah |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, peta Jepang–Saitama, teks/angka pada papan (`22 m`, `59 Pilar`, `500 Ton`, `2006`, `177 × 78 × 18 m`, `6,3 km`, `-50 m`, `5 Sumur`, `4 Pompa`, `200 ton/detik`, `Aktif Sejak 2006`), kartu sumber kecil, panah gaya, tokoh teknisi/pengunjung, dan wajah.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): siang hangat cerah teal-krem untuk permukaan lapangan bola (Beat 1 awal) dan ruang kendali/skala (Beat 2).
  - `night`: biru gelap analitis tanpa hitam pekat untuk kedalaman aula monumental (Beat 1 akhir), ancaman topan & tekanan air tanah (Beat 3, mood `tension`), dan bedah rekayasa alur air + gaya apung (Beat 4, mood `aha` / `cold`).
  - `gold`: cahaya hangat keemasan dari bukaan atas aula untuk Beat 5 (warisan aktif sejak 2006 dan kunjungan wisata edukasi saat musim kering).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan di `y ≈ 1344` (di dalam safe zone `bottom >= 320px`).
  - Properti angka (`22 m`, `59 Pilar`, `500 Ton`, `2006`, `177 m`, `6,3 km`, `5 Sumur`, `4 Pompa`, `200 ton/detik`): Nunito tebal ukuran `type.size.hero` / `type.size.title`, angka kunci memakai `color.accent.primary`, dipetakan ke permukaan papan/meja 3D lewat `affineTo` bila menempel di set.
  - Label pendukung dan lokasi (`Kasukabe, Saitama`, `Sungai Edo`, `Tekanan Air Tanah`, `Ember & Pemberat`): `type.family.body` (Inter), `type.size.body` (`30`), panel `color.surface.panel`.
  - Badge channel: `CoverBadge` `THE ARCHITALES` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan & tempo channel; dialog kopi dalam kabin mobil 2D datar tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Panggung 3D POV dari lapangan terbuka masuk ke aula beton raksasa (`motion-kit/pov/`):** Kamera beralih dari permukaan lapangan sepak bola Kasukabe ke lantai beton sedalam 22 meter di antara 59 pilar setinggi 18 meter, bukan panggung 2D datar samping kabin mobil.
  2. **Tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dan langit `daySky`:** Seluruh pilar beton, lantai lembap, meja kayu ruang kendali, kain tenda/alas, dan irisan tanah memakai tekstur yang bergerak selaras dengan kamera 3D.
  3. **Properti rekayasa hidraulika dan geoteknik terintegrasi di dunia (`affineTo`):** Mengganti cangkir kopi dan timer HP dengan meja peta Jepang–Saitama, 5 sumur silinder, terowongan 6,3 km, 4 pompa turbin 200 ton/detik, dan peraga 3D analogi ember kosong ditekan di bak air.
  4. **Koreografi cahaya vertikal bawah tanah dalam 4 suasana bermotivasi:** Cahaya siang terbuka (`day`), sorot lorong beton dingin monumental (`cold`), kilat hujan topan dan panah gaya apung (`tension`), sinar bedah alur pompa & pemberat (`aha`), hingga berkas cahaya hangat bukaan atas saat kunjungan edukasi (`gold`).

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel The Architales (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna material & atmosfer khusus Kuil Bawah Tanah Tokyo `pov-3d`):** `color.prop.concreteLight`, `color.prop.concreteMid`, `color.prop.concreteDark`, `color.prop.concreteWet`, `color.prop.pitchGrass`, `color.prop.pitchDark`, `color.prop.pitchLine`, `color.prop.soilCross`, `color.prop.soilDeep`, `color.prop.floodWater`, `color.prop.floodFoam`, `color.prop.groundWater`, `color.prop.stormCloud`, `color.prop.turbineSteel`, `color.prop.turbineAccent`, `color.prop.safetyYellow`, `color.prop.woodDesk`, `color.prop.woodDark`, `color.prop.clothAccent`, `color.prop.forceUplift`, `color.prop.forceFlow`, `color.prop.skyTop`, `color.prop.skyDeep`, `color.prop.skyLow`, `color.prop.sunLight`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3)
- **Date:** 2026-12-29
