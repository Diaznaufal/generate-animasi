# Style Direction: Lampu Bengkel Malam — Satu Bohlam Kuning di Pinggir Jalan Sepi

## 1. Selected Preset & Traits
- **Base preset ID:** `faceless-2d-cutout` (terdaftar di `motion-video-plugin/style-library/catalog.json`, bawaan channel Negeri Dongeng di `channel-defaults.json`)
- **Supported renderers (preset contract):** `svg`, `html-css` (tanpa Three.js; selaras dengan panggung `pov-3d` berbasis proyeksi SVG/HTML `motion-kit/pov/`)
- **Compatible archetypes allow-list (untuk Gate 4):** `establishing-shot`, `close-up-detail`, `cutaway`, `comparison`, `split-screen`, `kinetic-interlude`
- **Composition trait:** `editorial-illustration`
- **Depth trait:** `layered-2d`
- **Texture trait:** `storybook-paper`
- **Typography trait:** `rounded-caption`
- **Lighting trait:** `midday-to-night-to-gold`
- **Motion trait:** `cutout-puppet`
- **Why this preset:** Mengikuti identitas visual resmi channel Negeri Dongeng (`channel-defaults.json`), memadukan karakter tanpa wajah yang hangat dengan tekstur buku cerita dan kontras cahaya bohlam kuning di malam hujan menuju pagi keemasan.

## 2. Character, Costume & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Person` (`motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx` dengan `actor()`, `sitFor()`, `hipAt()`, `handAt()`, dan `faceTurn()` minimal 8 frame untuk putaran tubuh di ruang 3D). Kepala polos tanpa mata, alis, hidung, mulut, atau titik; emosi lahir dari bahu, kemiringan kepala, tangan yang bekerja, dan ritme gerak.
- **Peran tokoh, tempat, era & kostum (wajib persetujuan di Gate 3):** Seluruh cerita berlatar jalan penghubung antarkecamatan di Indonesia pada **masa kini** (rentang 12 tahun terakhir sampai sekarang). Karena latar cerita adalah Indonesia masa kini, tokoh mengenakan pakaian harian dan pakaian kerja Indonesia modern yang sederhana (bukan kostum adat kerajaan/sejarah; tidak memerlukan entri kostum daerah sejarah baru di `costumes.ts`):
  1. **Pak Wawan (tukang tambal ban, Indonesia, masa kini):** kaus kerja/kemeja pendek warna tanah sederhana, celana kerja gelap, sandal kerja; pada Babak 4–5 (12 tahun kemudian) rambut memutih tipis, postur sedikit membungkuk, serta memakai selimut kain saat terbaring demam (`legs={false}` di atas dipan).
  2. **Pemilik bengkel seberang (Indonesia, masa kini):** kaus dan celana kerja harian saat menutup pintu besi lipat pada jam 5 sore (Babak 1).
  3. **Buruh pabrik shift malam (Indonesia, masa kini):** jaket motor gelap di atas kaus kerja dan helm saat mendorong motor bocor (Babak 2b), lalu kaus/jaket santai membawa termos bubur hangat di pagi hari (Babak 5a).
  4. **Perawat pulang jaga (Indonesia, masa kini):** jaket luar tipis di atas seragam jaga terang sederhana dan tas selempang (Babak 2b), lalu membawa kantong obat dan amplop (Babak 5a).
  5. **Warga/tetangga (Indonesia, masa kini):** pakaian santai malam Indonesia (kaus, kemeja santai, celana panjang/sarung) saat duduk menemani di bangku kayu (Babak 5b).
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Props & environment grammar:** Seluruh properti sesuai bengkel tambal ban pinggir jalan Indonesia masa kini — bohlam kuning gantung, bak air karet hitam, ban dalam, kunci pas, bangku kayu panjang, pintu besi lipat bengkel seberang, meja kayu, lembar tagihan listrik, gelas teh, jam dinding analog, sakelar dinding, dipan ruang dalam, termos bubur, kantong obat, dan amplop. Tidak ada warna hex hardcoded di komponen adegan; semua warna mengambil dari `.motion/style-tokens.json` (`tokens`, `lightStates`, `projectExtensions`).

## 3. Depth Stack & 3D World Sets (`pov-3d` + `Cinema.tsx`)

Panggung memakai `pov-3d` (`motion-kit/pov/`, koordinat meter 3D + dinding 3/4 + `Cinema.tsx` sejak awal). Setiap set tetap menjaga minimal 4–6 lapisan kedalaman nyata (langit/cakrawala jauh hingga elemen foreground sepertiga bawah di luar pita caption `y ≈ 1344`), sumber cahaya termotivasi di koordinat dunia, dan ambient hidup di setiap adegan.

### Set A — Ruas Jalan Raya & Dua Bengkel Berhadapan (Babak 1, 2a, 2b, 4 akhir, 5b)
- **Lapisan kedalaman (jauh ke dekat, koordinat ruang 3D):**
  1. `sky-horizon` (tak hingga / `daySky` untuk senja/pagi, gradien malam untuk `night`): langit senja -> malam biru gelap -> pagi/magrib keemasan, awan bergerak, bulan/matahari rendah.
  2. `far-silhouettes` (z = 16–24 m): siluet pepohonan pinggir jalan, tiang listrik berjajar, dan atap rumah warga di kejauhan.
  3. `opposite-shop` (z = 11–14 m): bengkel tambal ban seberang jalan dengan pintu besi lipat tertutup, papan nama pudar, dan dinding plester gelap.
  4. `road-asphalt` (z = 4–11 m): aspal jalan raya basah memantulkan kerucut cahaya kuning dan sorot lampu motor yang mendekat dari kejauhan.
  5. `workshop-stage` (z = 1.5–4.5 m, bidang aksi utama): teras bengkel Pak Wawan beratap seng miring, tiang kayu, dinding belakang plester dengan sakelar dan jam dinding, bangku kayu, bak air hitam, kompresor tua, dan tokoh `Person`.
  6. `foreground-edge` (z = 0.6–1.4 m): bahu jalan berbatu, tepi bangku/tiang teras dekat, dan rumpun rumput tepi jalan (`GrassTuft`) yang mengisi sepertiga bawah 9:16 tanpa menutupi pita caption (`y ≈ 1344`).
- **Sumber cahaya termotivasi:** Matahari senja rendah (Babak 1), kerucut cahaya hangat bohlam kuning gantung bengkel Pak Wawan (Babak 1–2, 5b), sorot kerucut lampu motor menyapu aspal (Babak 2b), lalu pendar keemasan bohlam + langit magrib hangat di penutup (Babak 5b).
- **Ambient hidup:** Rintik hujan jatuh miring di kerucut cahaya, riak dan gelembung air di bak hitam, debu halus menari di bawah bohlam, daun pohon bergoyang, dan bayangan lampu kendaraan lewat di kejauhan.

### Set B — Teras Hujan & Meja Sudut Bengkel (Babak 3 — Keraguan Sunyi)
- **Lapisan kedalaman (jauh ke dekat):**
  1. `night-rain-sky` (tak hingga): langit malam hujan biru dingin terlihat dari bukaan teras dan celah atap seng.
  2. `empty-road-far` (z = 7–14 m): jalanan basah kosong berkilau redup dan siluet gelap bengkel seberang.
  3. `workshop-wall` (z = 2.8–3.6 m): dinding plester teras dengan jam dinding `01.00`, kabel listrik terbuka, dan sakelar dinding (`affineTo` untuk angka jam dan teks permukaan).
  4. `table-and-actor` (z = 1.6–2.6 m): meja kayu kecil dengan lembar tagihan listrik dan gelas teh dingin, Pak Wawan berdiri/duduk menatap sakelar.
  5. `foreground-rain` (z = 0.7–1.3 m): tirai air hujan jatuh dari tepi atap seng dan sudut tiang kayu dekat di sepertiga bawah layar.
- **Sumber cahaya termotivasi:** Bohlam kuning redup di atas meja yang padam seketika saat tangan menekan sakelar (`light beat` cut gelap menuju mood `tension`/`cold`), menyisakan kilau biru dingin hujan dari jalan.
- **Ambient hidup:** Garis hujan deras menerpa atap seng, tetesan air dari talang, dan gerak pelan napas/bahu Pak Wawan saat menatap gelap.

### Set C — Ruang Dalam Rumah Bengkel & Pintu Teras (Babak 4 & Babak 5a)
- **Lapisan kedalaman (jauh ke dekat):**
  1. `outside-sky-road` (terlihat lewat bukaan jendela dan pintu kayu yang terbuka): malam redup (Babak 4) berganti pagi cerah keemasan (Babak 5a).
  2. `porch-threshold` (z = 4.5–6.5 m): teras depan tempat buruh pabrik dan perawat berdiri mengetuk pintu.
  3. `interior-walls` (z = 2.6–4.2 m): dinding plester ruang dalam, tirai kain pemisah, dan jendela kayu.
  4. `bed-and-table` (z = 1.5–2.6 m): dipan kayu dengan Pak Wawan terbaring berselimut (`legs={false}`), meja kayu tempat termos bubur, kantong obat, dan amplop diletakkan.
  5. `foreground-frame` (z = 0.7–1.3 m): tepi tikar lantai dekat dan bingkai pintu/meja bawah yang mengisi sepertiga bawah 9:16.
- **Sumber cahaya termotivasi:** Remang malam dari celah jendela (Babak 4), lalu berkas cahaya pagi keemasan menerobos saat pintu kayu dibuka (Babak 5a, `light beat` sweep hangat).
- **Ambient hidup:** Uap tipis naik dari termos bubur hangat, debu melayang di berkas sinar pintu pagi, dan gerak lembut tirai kain tertiup angin pagi.

## 4. Storybook Texture (`Texture.tsx` + `texTf`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, minimal 3 permukaan set mencakup `wall`, `floor`, `wood`, `fabric`). Pada `pov-3d`, setiap `TexOver` pada dinding atau lantai wajib menerima `tf={texTf(cs, worldPts)}` agar tekstur menempel pada bidang ruang 3D saat kamera bergerak.

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding bengkel Pak Wawan, ruang dalam & bengkel seberang (`wall`) | `plaster` / `stucco` | Dinding plester kusam khas bangunan pinggir jalan |
| Aspal jalan raya, bahu jalan & lantai semen bengkel (`floor`) | `stone` + `patches` / `sand` | Permukaan aspal basah dan lantai semen teras |
| Bangku kayu, meja kayu, pintu kayu, dipan & tiang teras (`wood`) | `wood` / `woodV` | Serat kayu hangat pada perabot bengkel |
| Tirai kain pemisah ruang, kain lap oli & selimut Pak Wawan (`fabric`) | `fabric` | Elemen kain untuk kehangatan rumah dan bengkel |
| Pepohonan seberang jalan & rumput bahu jalan | `Foliage` (`leaf`), `GrassTuft` (`grass`, `grass2`) | Vegetasi pinggir jalan antarkecamatan |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, kartu lompatan waktu `12 TAHUN`, penanda `3 MALAM`, tokoh `Person`, dan wajah polos.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): senja awal (Babak 1 pembuka) dan pagi cerah saat pintu dibuka (Babak 5a).
  - `night`: biru malam gelap tanpa hitam pekat untuk rutinitas malam, hujan deras, dan 3 malam lampu padam (Babak 1 akhir, 2a, 2b, 3, 4), dipadukan mood `night`, `cold`, dan `tension` di `Cinema.tsx`.
  - `gold`: cahaya hangat keemasan untuk kedatangan warga dan momen sakelar menyalakan kembali bohlam kuning di penutup (Babak 5a akhir & 5b).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan pada `y ≈ 1344` (di dalam safe zone `bottom >= 320px`).
  - Kartu lompatan waktu (`12 TAHUN`) & properti angka (`17.00`, `01.00`, `3 MALAM`): Nunito tebal ukuran `type.size.hero` / `type.size.title` dengan sorotan `color.accent.primary`; angka pada benda fisik ruang 3D (jam dinding, papan bengkel, lembar tagihan) dipetakan ke bidang permukaannya lewat `affineTo`.
  - Badge channel: `CoverBadge` `NEGERI DONGENG` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan & tempo channel; cerita dialog kopi di kabin mobil, 2D datar 3 bidang tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Panggung `pov-3d` ruang nyata dengan kamera 3/4:** Berbeda dari panggung 2D datar interior mobil di `_look-reference`, kamera berdiri di dalam ruang jalan raya, teras bengkel, dan ruang dalam rumah (`motion-kit/pov/`), melihat tokoh dari depan, samping, dan belakang.
  2. **Tekstur buku cerita menempel pada bidang 3D (`Texture.tsx` + `texTf`):** Mengaktifkan `storybook-paper` (`paper: 0.4`, `line: 0.32`) pada dinding plester, lantai semen/aspal, kayu bangku, dan kain tirai/selimut, bukan bidang vektor polos tanpa tekstur.
  3. **Satu bohlam kuning sebagai poros cahaya dan emosi:** Mengganti cahaya kabin mobil yang merata dengan satu bohlam kuning gantung yang menyala menembus malam, padam mendadak saat ragu (`tension`), padam 3 malam saat sakit, lalu menyala keemasan kembali (`gold`) di akhir.
  4. **Dunia bengkel tambal ban Indonesia & properti taktil:** Mengganti cangkir kopi dan layar HP dengan bak air hitam bergelembung, ban dalam, kunci pas, sakelar dinding, tagihan listrik, kartu `12 TAHUN`, termos bubur, dan bangku kayu penuh warga.

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel Negeri Dongeng (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna properti khusus Lampu Bengkel Malam):** `color.prop.asphaltWet`, `color.prop.asphaltDry`, `color.prop.bulbGlow`, `color.prop.bulbCore`, `color.prop.zincRoof`, `color.prop.waterTub`, `color.prop.waterSurface`, `color.prop.woodBench`, `color.prop.woodDoor`, `color.prop.billPaper`, `color.prop.thermosWarm`, `color.prop.envelopeCream`, `color.prop.rainStreak`, `color.prop.roadFoliage`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3 — preset, palet, ruang `pov-3d`, tekstur, dan pakaian harian masa kini disetujui)
- **Date:** 2026-12-26
