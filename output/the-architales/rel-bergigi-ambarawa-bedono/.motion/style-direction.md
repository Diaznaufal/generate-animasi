# Style Direction: Rel Kereta Bergigi Ambarawa–Bedono — Kereta Uap Pendaki Tanjakan Curam Lewat Rel Ketiga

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
- **Why this preset:** Menjaga identitas visual resmi channel The Architales (`channel-defaults.json`) sekaligus memaksimalkan panggung `pov-3d` agar penonton berdiri langsung di sisi rel menanjak lereng pegunungan Jawa Tengah melihat lokomotif uap `B25` seberat 31 ton merangkak naik, menyelam ke kolong lokomotif untuk melihat roda gigi (*pinion*) mencengkeram rel tangga *Riggenbach*, lalu menyaksikan kereta wisata sejarah masih melaju di peron pegunungan.

## 2. Character & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Person` dari `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx` (`actor()`, `figure`, `sitFor`, `faceTurn`) yang sudah menyediakan tampak depan, samping, dan belakang dengan garis tinta konsisten tanpa mata, alis, hidung, mulut, atau titik. Ekspresi dan fokus dibaca dari postur tubuh yang mendongak mengikuti tanjakan rel, tangan memberi isyarat lintas, dan gerak melambai di peron wisata.
- **Peran tokoh, tempat, era & kostum:** Tidak ada tokoh sejarah bernama yang digambar wajahnya. Figur manusia tanpa nama hanya muncul pada latar **masa kini** di lintasan wisata aktif Ambarawa–Bedono (Beat 1 dan Beat 5):
  1. **Petugas pemeriksa jalur rel (Beat 1, lereng Ambarawa–Bedono, masa kini):** figur tanpa nama (`1,7 m`) sebagai pembanding skala lokomotif uap `B25` dan lebar rel, mengenakan pakaian kerja modern polos lewat rig `Person` standar (kemeja kerja biru tua, celana gelap, dan rompi keselamatan kuning cerah).
  2. **Wisatawan di peron dan dekat gerbong kayu (Beat 5, Stasiun pegunungan jalur Ambarawa–Bedono, masa kini):** figur tanpa nama mengenakan pakaian harian santai modern polos lewat rig `Person` standar.
  3. **Adegan sejarah 1905 dan bedah mekanika (Beat 2, Beat 3, Beat 4):** visual berfokus pada ruang stasiun kayu dan meja peta Jawa Tengah, lanskap profil tanjakan `+474 → +711 mdpl`, roda lokomotif biasa yang selip di rel licin, meja peraga gir dan rantai sepeda, serta potongan 3D kolong lokomotif `B25` dan rel tangga baja *Riggenbach* — tanpa figur manusia era 1905, sehingga bebas anakronisme dan tidak memerlukan tambahan kostum baru di `costumes.ts`.
  4. **Persetujuan Gate 3:** Penggunaan pakaian modern polos khusus untuk figur latar masa kini di Beat 1 dan Beat 5 dicatat eksplisit di sini untuk persetujuan pemilik pada Gate 3.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`, `#292522`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Environment & architectural grammar:** Jalur rel berbatu kricak (*ballast*) dan bantalan kayu jati yang menanjak `6,5%` di lereng hijau pegunungan Kabupaten Semarang, bilah rel ketiga bergigi sistem *Riggenbach* berbentuk tangga baja di tengah rel, lokomotif uap seri `B25` (badan ketel hitam-abu baja, garis kuningan, cerobong berkepul uap putih, roda merah-baja, silinder uap luar dan roda gigi kolong), gerbong penumpang kayu jati wisata, peron serta bangunan stasiun bergaya kolonial kayu-plaster dengan meja peta Jawa Tengah (`affineTo`), meja peraga gir dan rantai sepeda, serta potongan 3D kolong lokomotif ber-4 silinder (`2` khusus roda gigi) — seluruhnya digambar dari komponen SVG 3D baru berbasis semantic tokens dan `projectExtensions` (tanpa warna hex hardcoded di komponen adegan).

## 3. Depth & Spatial World Stack (`pov-3d` + `Cinema`)

Karena panggung adalah `pov-3d`, kedalaman dibangun nyata dalam koordinat meter dunia 3D (tetap memakai `Cinema` untuk mood cahaya, *light beat*, *depth of field*, dan *motion blur*). Aturan kamera `pov-3d`: sudut dongak/tunduk tidak melebihi `70°` tanpa alasan khusus, tiap potongan mengubah minimal dua dari tinggi/sudut/jarak, teks/peta/papan di permukaan dipetakan dengan `affineTo`, dan langit siang memakai `daySky`.

### Set A — Lereng Pegunungan Ambarawa–Bedono, Jalur Rel Bergigi & Peron Wisata (Beat 1, Beat 2 akhir, Beat 3, Beat 5)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Langit pegunungan Jawa Tengah (`daySky` cerah berawan di Beat 1 & Beat 2 akhir, langit mendung berkabut gelap di Beat 3, langit senja keemasan di Beat 5):** siluet deretan gunung dan lembah berkabut tipis di cakrawala jauh.
  2. **Tebing, lereng hijau & stasiun pegunungan:** punggungan bukit bertingkat dengan pepohonan rindang (`Foliage`), pilar elevasi `+474 mdpl` hingga `+711 mdpl`, dan bangunan peron kayu-plaster stasiun pegunungan (Beat 5).
  3. **Badan jalan rel menanjak & rangkaian kereta:** hamparan batu kricak (*ballast*), bantalan kayu jati, dua rel baja utama, dan bilah rel ketiga bergigi *Riggenbach* di tengah jalur (Beat 1, Beat 2 akhir, Beat 5) atau rel baja polos licin pada tanjakan curam uji selip (Beat 3); dilintasi lokomotif uap `B25` (`31 ton`) dan gerbong kayu wisata.
  4. **Zona subjek utama:** figur petugas rel masa kini (`1,7 m`, Beat 1) dan wisatawan di peron (Beat 5), pelat `31 Ton`, label `Rel Ketiga Bergigi`, papan elevasi `+474 → +711 mdpl`, penanda `6,5% (65‰)`, tanda `Selip` dan panah gaya gravitasi di Beat 3, lencana `>120 Tahun`, papan `B25 02 & B25 03 · Museum KA Ambarawa`, dan penanda `~10 km/jam`.
  5. **Foreground bawah (pengisi sepertiga bawah 9:16 di luar pita caption `y ≈ 1344`):** tepian tanah dan batu kricak (`patches` + `sand`), rumpun rumput lereng (`GrassTuft`), ujung bantalan kayu (`wood`), peti sinyal kayu di sisi rel, serta kain bendera sinyal atau taplak meja peron (`fabric`).
- **Sumber cahaya bermotivasi:** Matahari siang pegunungan yang miring menyapu lereng dan permukaan baja rel di Beat 1 dan Beat 2 akhir, cahaya mendung biru-gelap berkabut dengan kilat percikan gesekan roda di Beat 3, serta cahaya matahari sore keemasan yang menyorot kepulan uap lokomotif dan peron kayu pada Beat 5.
- **Ambient hidup:** Awan bergeser di `daySky`, kepulan uap putih naik dari cerobong dan katup silinder lokomotif `B25`, percikan api gesekan saat roda kereta biasa selip di Beat 3, dedaunan lereng bergoyang pelan, serta lambaian kain bendera sinyal stasiun.

### Set B — Ruang Stasiun Peta Jawa Tengah, Meja Peraga Gir Sepeda & Potongan Kolong Lokomotif B25 (Beat 2 awal, Beat 4)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Dinding stasiun kayu-plaster berjendela / ruang bedah mekanika biru analitis:** dinding plaster krem ruang stasiun dengan bukaan jendela menghadap lereng rel (Beat 2 awal) dan dinding ruang bedah teknik berwarna biru analitis (Beat 4, mood `aha` / `cold`).
  2. **Meja peta & meja peraga analogi:** meja kerja kayu jati (`wood`) beralas kain taplak jalur (`fabric`) yang menampilkan peta Jawa Tengah + rute `Ambarawa–Jambu–Bedono` (`affineTo`) dan papan `1 Februari 1905` (Beat 2 awal), serta meja peraga kayu yang menampilkan gir dan rantai sepeda saling mengunci (Beat 4 awal).
  3. **Struktur potongan 3D kolong lokomotif `B25`:** penampang bagian bawah lokomotif `B25 · Esslingen 1902` tepat di atas rel tangga baja *Riggenbach*, memperlihatkan 2 silinder uap khusus memutar roda gigi (*pinion*) tengah sehingga tiap giginya mengait anak tangga rel untuk mendorong naik, lalu menahan laju secara mekanis saat turun (Beat 4 tengah–akhir).
  4. **Foreground bawah:** bibir meja kayu (`wood`), kain alas kerja (`fabric`), lencana `Gir & Rantai Sepeda`, papan `Rel Tangga Riggenbach`, kartu `B25 · Esslingen 1902`, label `4 Silinder · 2 Khusus Roda Gigi`, serta kartu sumber kecil (`KAI Heritage; Kemenhub; PWI; Kompas`) yang mengisi sepertiga bawah frame di luar pita caption.
- **Sumber cahaya bermotivasi:** Cahaya jendela siang dan lampu gantung stasiun di atas meja peta pada Beat 2 awal, serta sorot analitis atas dan *light beat* kilau keemasan tepat saat gigi *pinion* mengunci anak tangga rel *Riggenbach* pada Beat 4.
- **Ambient hidup:** Putaran sinkron rantai dan gir sepeda, piston dua silinder uap bergerak ritmis memutar roda gigi *pinion*, titik sorot kontak gigi-rel menyala berurutan setiap kali gigi mengait, dan hembusan uap halus di belakang silinder.

## 4. Storybook Texture (`Texture.tsx` + `texTf`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, mencakup 4 permukaan wajib `wall`, `floor`, `wood`, `fabric`). Pada `pov-3d`, setiap `TexOver` pada dinding, tebing, lantai batu kricak, bantalan kayu, meja, atau kain WAJIB dipetakan ke permukaan dunianya memakai `tf={texTf(cs, worldPts)}` agar tekstur ikut bergerak bersama kamera 3D:

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding stasiun, tebing batu lereng & dinding ruang bedah (`wall`) | `plaster` + `stone` | Memberi karakter permukaan plaster stasiun kolonial dan dinding batuan lereng pegunungan |
| Hamparan batu kricak (*ballast*), lantai peron & tepi tanah rel (`floor`) | `patches` + `sand` | Tekstur permukaan ballast jalur kereta dan lantai peron stasiun |
| Bantalan rel kayu jati, meja peta stasiun, meja peraga & badan gerbong kayu (`wood`) | `wood` / `woodV` | Serat kayu hangat khas rel pegunungan dan peron Ambarawa |
| Taplak meja ruang stasiun, kain bendera sinyal & kanopi/kain peron (`fabric`) | `fabric` | Memenuhi daftar permukaan wajib kain pada dunia set |
| Lereng rumput pegunungan & pepohonan tepi rel | `GrassTuft` (`grass`) + `Foliage` | Vegetasi lereng Ambarawa–Bedono di midground dan foreground bawah |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, peta Jawa Tengah, teks dan angka pada papan (`31 Ton`, `1 Februari 1905`, `+474 → +711 mdpl`, `6,5% (65‰)`, `Selip`, `Rel Tangga Riggenbach`, `B25 · Esslingen 1902`, `4 Silinder · 2 Khusus Roda Gigi`, `>120 Tahun`, `B25 02 & B25 03 · Museum KA Ambarawa`, `~10 km/jam`), kartu sumber kecil, panah gaya dan garis sudut kemiringan, figur manusia, dan wajah.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): siang pegunungan cerah teal-krem untuk pembuka lereng Ambarawa–Bedono (Beat 1) serta ruang stasiun peta Jawa Tengah dan profil elevasi (Beat 2).
  - `night`: biru gelap mendung dan analitis tanpa hitam pekat untuk risiko selip dan meluncur di tanjakan curam (Beat 3, mood `tension`) serta bedah analogi gir sepeda dan kolong lokomotif `B25` di atas rel tangga *Riggenbach* (Beat 4, mood `aha` / `cold`).
  - `gold`: cahaya sore hangat keemasan untuk Beat 5 (warisan lebih dari 120 tahun kereta wisata di peron dan lereng Ambarawa–Bedono).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan di `y ≈ 1344` (di dalam safe zone `bottom >= 320px`).
  - Properti angka (`31 Ton`, `1905`, `+474 → +711 mdpl`, `6,5%`, `4 Silinder`, `>120 Tahun`): Nunito tebal ukuran `type.size.hero` / `type.size.title`, angka kunci memakai `color.accent.primary`, dipetakan ke permukaan papan/meja 3D lewat `affineTo` bila menempel di set.
  - Label pendukung dan lokasi (`Ambarawa–Bedono, Kab. Semarang`, `Rel Ketiga Bergigi`, `Rel Tangga Riggenbach`, `Museum KA Ambarawa`): `type.family.body` (Inter), `type.size.body` (`30`), panel `color.surface.panel`.
  - Badge channel: `CoverBadge` `THE ARCHITALES` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan & tempo channel; dialog kopi dalam kabin mobil 2D datar tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Panggung 3D POV di jalur rel miring pegunungan hingga kolong mesin lokomotif (`motion-kit/pov/`):** Kamera berdiri rendah di sisi bantalan kayu rel menanjak `6,5%`, meluncur menyusuri lembah elevasi `+474 → +711 mdpl`, lalu merunduk tepat ke kolong lokomotif uap `B25` di atas rel tangga *Riggenbach* — bukan panggung 2D datar samping kabin mobil.
  2. **Tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dan langit `daySky`:** Batu kricak *ballast*, bantalan kayu jati, dinding plaster stasiun, lereng rumput, serta kain sinyal memakai tekstur yang bergerak selaras dengan kamera 3D.
  3. **Properti perkeretaapian bergigi dan analogi mekanis di dunia (`affineTo`):** Mengganti cangkir kopi dan timer HP dengan peta rute Jawa Tengah di ruang stasiun kayu, papan profil elevasi, percikan selip roda besi biasa, peraga gir dan rantai sepeda, serta potongan kolong 4 silinder dan roda gigi *pinion* mengait tangga baja.
  4. **Koreografi cahaya lintas 4 suasana lintasan gunung:** Cahaya siang sejuk pegunungan (`day`), mendung gelap berkabut dengan kilat percikan gesekan roda (`tension`), biru analitis dengan *light beat* emas saat gigi *pinion* mengunci rel (`aha`), hingga cahaya sore keemasan di atas kepulan uap kereta wisata (`gold`).

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel The Architales (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna material & atmosfer khusus Rel Kereta Bergigi Ambarawa–Bedono `pov-3d`):** `color.prop.locoBlack`, `color.prop.locoDarkSteel`, `color.prop.locoBrass`, `color.prop.locoWheelRed`, `color.prop.locoSteam`, `color.prop.locoSteamWarm`, `color.prop.railSteel`, `color.prop.railTop`, `color.prop.rackTooth`, `color.prop.rackGlow`, `color.prop.pinionSteel`, `color.prop.pinionHighlight`, `color.prop.sleeperWood`, `color.prop.sleeperDark`, `color.prop.ballastLight`, `color.prop.ballastDark`, `color.prop.coachWood`, `color.prop.coachRoof`, `color.prop.stationWall`, `color.prop.stationGreen`, `color.prop.hillFar`, `color.prop.hillMid`, `color.prop.hillNear`, `color.prop.grassLight`, `color.prop.grassDark`, `color.prop.woodDesk`, `color.prop.woodDark`, `color.prop.clothSignal`, `color.prop.mapPaper`, `color.prop.mapWater`, `color.prop.mapRoute`, `color.prop.bikeGear`, `color.prop.bikeChain`, `color.prop.sparkYellow`, `color.prop.slipDanger`, `color.prop.forceClimb`, `color.prop.forceBrake`, `color.prop.safetyYellow`, `color.prop.uniformNavy`, `color.prop.skyTop`, `color.prop.skyDeep`, `color.prop.skyLow`, `color.prop.sunLight`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3)
- **Date:** 2027-01-01
