# Style Direction: Gerbang Laut Maeslantkering — Gerbang Baja Berongga yang Sengaja Ditenggelamkan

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
- **Why this preset:** Menjaga identitas visual resmi channel The Architales (`channel-defaults.json`) sekaligus memaksimalkan panggung `pov-3d` agar penonton berdiri langsung di tepi dermaga *Nieuwe Waterweg* mendongak ke gerbang baja putih setinggi 22 meter, menyelam ke irisan ruang pemberat yang diisi air, dan berdiri di depan engsel bola baja berdiameter 10 meter dengan skala manusia nyata.

## 2. Character & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Person` dari `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx` (`actor()`, `figure`, `sitFor`, `faceTurn`) yang sudah menyediakan tampak depan, samping, dan belakang dengan garis tinta konsisten tanpa mata, alis, hidung, mulut, atau titik. Ekspresi dan fokus dibaca dari postur, arah tubuh menghadap gerbang atau engsel bola, serta gestur tangan menunjuk ke panel kontrol dan tinggi air.
- **Peran tokoh, tempat, era & kostum:** Tidak ada tokoh sejarah bernama yang digambar wajahnya. Figur manusia tanpa nama hanya muncul pada latar **masa kini** (Hoek van Holland / Rotterdam, 1997–2023+) di Beat 1, Beat 4, dan Beat 5 sebagai teknisi pelabuhan/hidraulika modern pembanding skala gerbang `22 m` dan engsel bola `10 m`, memakai pakaian kerja pelabuhan modern polos lewat rig `Person` standar (jaket/rompi keselamatan kuning cerah, celana kerja gelap, dan helm proyek). Pada kilas sejarah banjir Laut Utara 1953 (Beat 3), visual berfokus pada tanggul pesisir yang diterjang ombak dan model kanal kargo yang diblokir tembok permanen tanpa figur manusia era 1953, sehingga bebas anakronisme dan tidak memerlukan kostum sejarah tambahan di `costumes.ts`. Pilihan pakaian modern khusus latar masa kini ini dicatat untuk persetujuan Gate 3.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`, `#292522`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Environment & architectural grammar:** Dermaga beton dan tanggul hijau *Nieuwe Waterweg*, dua dok kering melengkung di kedua sisi kanal selebar `360 m`, dua gerbang baja putih lengkung setinggi `22 m` dan sepanjang `210 m` dengan lengan rangka baja putih-abu, kapal kargo kontainer yang melintas kanal, ruang kontrol dengan meja peta Belanda (`affineTo`) dan layar `BOS` (`+3 m NAP`), meja peraga analogi botol plastik kosong/berisi di bak air, penampang 3D ruang pemberat gerbang yang terisi air hingga duduk di ambang beton dasar kanal, serta rumah beton engsel bola baja berdiameter `10 m` (`680 ton`) digambar dari komponen SVG 3D baru berbasis semantic tokens dan `projectExtensions` (tanpa warna hex hardcoded di komponen adegan).

## 3. Depth & Spatial World Stack (`pov-3d` + `Cinema`)

Karena panggung adalah `pov-3d`, kedalaman dibangun nyata dalam koordinat meter dunia 3D (tetap memakai `Cinema` untuk mood cahaya, *light beat*, *depth of field*, dan *motion blur*). Aturan kamera `pov-3d`: sudut dongak/tunduk tidak melebihi `70°` tanpa alasan khusus, tiap potongan mengubah minimal dua dari tinggi/sudut/jarak, teks/peta/layar di permukaan dipetakan dengan `affineTo`, dan langit siang memakai `daySky`.

### Set A — Dermaga & Kanal *Nieuwe Waterweg*, Dua Gerbang Baja 22 m & Irisan Tangki Pemberat (Beat 1, Beat 3 akhir, Beat 5)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Langit pesisir Laut Utara (`daySky` berangin di Beat 1 awal, langit badai biru kelabu di Beat 1 akhir & Beat 3, langit pagi keemasan pasca-badai di Beat 5):** cakrawala pelabuhan dengan siluet derek kontainer Pelabuhan Rotterdam di kejauhan.
  2. **Kanal *Nieuwe Waterweg* selebar 360 m & kapal kargo:** permukaan air laut berombak dengan jalur kapal kargo kontainer merah-biru dan sepasang dok kering beton di kedua tepian kanal.
  3. **Dua gerbang baja lengkung 22 m & lengan rangka 237 m:** struktur utama berwarna baja putih terang dengan rangka pipa baja diagonal yang berayun keluar dari dok, bertemu di tengah kanal, lalu tenggelam ke ambang beton dasar kanal (Beat 1 akhir menampilkan potongan penampang 3D tangki pemberat yang terisi air; Beat 3 akhir menampilkan tembok permanen merah-kelabu yang memutus jalur kapal).
  4. **Zona subjek utama:** figur teknisi pelabuhan modern (`1,7 m`, helm dan rompi keselamatan kuning), mistar tinggi `22 m` (~7 lantai), kartu `Gerbang Berongga`, lencana `Desember 2023 · Badai Pia`, dan kartu `Delta Works · 1997` (Beat 5).
  5. **Foreground bawah (pengisi sepertiga bawah 9:16 di luar pita caption `y ≈ 1344`):** bibir dermaga beton bertekstur (`patches`), patok tambat/bollard besi dan peti peralatan kayu (`wood`), gulungan kain terpal pelabuhan (`fabric`), tanggul berumput hijau (`GrassTuft`), serta pagar pengaman kuning.
- **Sumber cahaya bermotivasi:** Cahaya langit pesisir yang tajam di Beat 1 pembuka, sorot dingin bawah air pada irisan ruang pemberat di Beat 1 akhir, kilat samar langit badai di Beat 3, serta sinar matahari pagi miring keemasan yang memantul di dinding baja putih dan air kanal yang tenang di Beat 5.
- **Ambient hidup:** Awan bergeser di `daySky`, ombak kanal dan buih putih di bibir gerbang, panji arah angin (*windsock*) berkibar di dermaga, burung camar siluet melintas jauh, percikan air masuk katup pemberat, dan pantulan cahaya keemasan di permukaan air pada Beat 5.

### Set B — Ruang Kontrol Peta Belanda, Tanggul Badai 1953, Meja Peraga Botol & Ruang Engsel Bola 10 m (Beat 2, Beat 3 awal, Beat 4)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Dinding ruang kontrol berjendela menghadap kanal / langit badai tanggul 1953 / dinding beton lengkung rumah engsel bola:** dinding plaster ruang kontrol dengan jendela lebar ke dermaga (Beat 2), langit gelap berawan tebal di atas tanggul pesisir 1953 (Beat 3 awal, mood `tension`), dan dinding beton melengkung ruang engsel bola (Beat 4, mood `aha` / `cold`).
  2. **Meja peta, tanggul pesisir & tangki peraga:** meja kayu lebar (`wood`) beralas kain lipat (`fabric`) yang membawa peta Belanda + pin `Hoek van Holland` (`affineTo`, Beat 2), lereng tanggul rumput basah dihantam ombak Laut Utara dengan papan tahun `1953` (Beat 3 awal), meja kayu peraga berisi akuarium bening dan botol plastik kosong yang diisi air (Beat 4 awal), serta panel konsol `BOS` berkedip `+3 m NAP` (Beat 4 tengah).
  3. **Struktur teknis utama:** peta skala kanal `360 m` dan kartu dimensi `210 × 22 × 15 m` (Beat 2), simulasi botol mengapung lalu tenggelam, animasi katup air pemberat, dan engsel bola baja masif berdiameter `10 m` (`680 ton`) duduk di mangkuk beton darat dengan figur teknisi (`1,7 m`) di sampingnya sambil panah biru-oranye menunjukkan penyaluran gaya ombak ke fondasi (Beat 4 akhir).
  4. **Foreground bawah:** bibir meja kontrol kayu (`wood`), map/alas kain (`fabric`), papan status (`1997`, `360 m`, `1953`, `BOS · +3 m NAP`, `10 m · 680 Ton`), tangga inspeksi besi di depan rumah engsel, dan kartu sumber kecil (`Rijkswaterstaat; UGent`) yang mengisi sepertiga bawah frame secara rapi di luar zona caption.
- **Sumber cahaya bermotivasi:** Cahaya jendela siang dan lampu konsol ruang kontrol di Beat 2, kilatan badai dingin dan rambu peringatan merah di tanggul 1953 pada Beat 3, serta pendar layar `BOS` dan *light beat* denyut biru-emas saat katup air menenggelamkan gerbang dan saat engsel bola `10 m` menyala menahan gaya ombak di Beat 4.
- **Ambient hidup:** Lampu indikator konsol `BOS` berkedip, gelombang air di dalam akuarium peraga botol, curah hujan miring dan cipratan ombak 1953, aliran gelembung air masuk tangki pemberat, serta denyut panah distribusi gaya di sekitar engsel bola.

## 4. Storybook Texture (`Texture.tsx` + `texTf`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, mencakup 4 permukaan wajib `wall`, `floor`, `wood`, `fabric`). Pada `pov-3d`, setiap `TexOver` pada dinding, beton dok, tanggul, meja, atau kain WAJIB dipetakan ke permukaan dunianya memakai `tf={texTf(cs, worldPts)}` agar tekstur ikut bergerak bersama kamera 3D:

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding ruang kontrol, beton dok kering, rumah engsel bola & ambang dasar kanal (`wall`) | `plaster` + `stone` | Memberi karakter permukaan beton laut dan dinding kontrol bergaya buku cerita |
| Perkerasan dermaga, dasar kanal berpasir & tanggul pesisir (`floor`) | `patches` + `sand` | Tekstur permukaan lantai dermaga, dasar kanal, dan lereng tanggul |
| Meja peta ruang kontrol, meja peraga botol, peti peralatan teknisi & papan dermaga (`wood`) | `wood` / `woodV` | Serat kayu hangat pada meja kerja dan peti peralatan dermaga |
| Alas kain meja kontrol, terpal peralatan pelabuhan & panji angin dermaga (`fabric`) | `fabric` | Memenuhi daftar permukaan wajib kain pada dunia set |
| Rumput tanggul pesisir Belanda di tepi kanal | `GrassTuft` (`grass`) | Vegetasi khas tanggul pantai Belanda di foreground bawah |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, peta Belanda–Rotterdam, layar konsol `BOS`, angka/kartu (`22 m`, `7 Lantai`, `1997`, `210 × 22 × 15 m`, `360 m`, `1953`, `+3 m NAP`, `10 m`, `680 Ton`, `Desember 2023`), kartu sumber kecil, panah gaya arus/ombak, figur teknisi, dan wajah.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): siang pesisir cerah teal-krem untuk pembuka dermaga *Nieuwe Waterweg* (Beat 1 awal) dan ruang kontrol peta Belanda serta kanal 360 m (Beat 2).
  - `night`: biru gelap badai dan analitis tanpa hitam pekat untuk penampang tangki pemberat bawah air (Beat 1 akhir), badai Laut Utara 1953 & blokade jalur kapal (Beat 3, mood `tension`), serta bedah mekanisme botol, komputer `BOS`, dan engsel bola `10 m` (Beat 4, mood `aha` / `cold`).
  - `gold`: cahaya pagi hangat keemasan pasca-badai untuk Beat 5 (penutupan darurat Desember 2023, gerbang mengapung kembali, dan kapal kargo melintas tenang).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan di `y ≈ 1344` (di dalam safe zone `bottom >= 320px`).
  - Properti angka (`22 m`, `1997`, `360 m`, `1953`, `+3 m`, `10 m`, `680 Ton`, `2023`): Nunito tebal ukuran `type.size.hero` / `type.size.title`, angka kunci memakai `color.accent.primary`, dipetakan ke permukaan papan/meja/layar 3D lewat `affineTo` bila menempel di set.
  - Label pendukung dan lokasi (`Hoek van Holland, Belanda`, `Nieuwe Waterweg`, `BOS Otomatis`, `Badai Pia`): `type.family.body` (Inter), `type.size.body` (`30`), panel `color.surface.panel`.
  - Badge channel: `CoverBadge` `THE ARCHITALES` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan & tempo channel; dialog kopi dalam kabin mobil 2D datar tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Panggung 3D POV dari dermaga pelabuhan melintasi kanal 360 m hingga ruang engsel bola 10 m (`motion-kit/pov/`):** Kamera berpindah dari tepi dermaga mendongak ke dinding baja setinggi 22 m, menyelam ke potongan tangki pemberat di dasar air, hingga masuk ke ruang beton engsel bola darat — bukan panggung 2D datar samping kabin mobil.
  2. **Tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dan langit `daySky`:** Dinding beton dok, dermaga, tanggul rumput Belanda, meja peta kayu, dan kain alas kontrol memakai tekstur yang bergerak selaras dengan kamera 3D.
  3. **Properti hidraulika maritim dan analogi fisika di dunia (`affineTo`):** Mengganti cangkir kopi dan timer HP dengan peta Belanda–Laut Utara, kapal kargo kontainer, peraga botol kosong di bak air, layar komputer otomatis `BOS` (`+3 m NAP`), potongan katup tangki pemberat, dan sendi bola baja `10 m` (`680 ton`).
  4. **Koreografi cahaya lintas 4 suasana maritim:** Cahaya siang pesisir berangin (`day`), sorot dingin penampang bawah air (`cold`), gelap badai Laut Utara 1953 (`tension`), denyut biru-emas analitis saat tangki terisi air dan engsel menahan beban (`aha`), hingga cahaya pagi keemasan saat gerbang mengapung kembali setelah Badai Pia (`gold`).

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel The Architales (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna material & atmosfer khusus Gerbang Laut Maeslantkering `pov-3d`):** `color.prop.gateSteelLight`, `color.prop.gateSteelMid`, `color.prop.gateSteelShadow`, `color.prop.trussSteel`, `color.prop.ballJointSteel`, `color.prop.ballJointHighlight`, `color.prop.concreteLight`, `color.prop.concreteMid`, `color.prop.concreteDark`, `color.prop.seaSurface`, `color.prop.seaDeep`, `color.prop.seaStorm`, `color.prop.seaFoam`, `color.prop.ballastWater`, `color.prop.shipHull`, `color.prop.shipDeck`, `color.prop.containerRed`, `color.prop.containerBlue`, `color.prop.containerYellow`, `color.prop.dikeGrass`, `color.prop.dikeGrassDark`, `color.prop.woodDesk`, `color.prop.woodDark`, `color.prop.clothAccent`, `color.prop.mapPaper`, `color.prop.mapWater`, `color.prop.bottleGlass`, `color.prop.bosScreen`, `color.prop.bosGlow`, `color.prop.safetyYellow`, `color.prop.forceWave`, `color.prop.forceAnchor`, `color.prop.skyTop`, `color.prop.skyDeep`, `color.prop.skyLow`, `color.prop.sunLight`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3)
- **Date:** 2026-12-30
