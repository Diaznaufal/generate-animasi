# Style Direction: Rak Buku Tukang Loak — Tumpukan Buku yang Tak Pernah Ditimbang Pak Darman

## 1. Selected Preset & Traits
- **Base preset ID:** `faceless-2d-cutout` (terdaftar di `motion-video-plugin/style-library/catalog.json`, bawaan channel Negeri Dongeng di `channel-defaults.json`)
- **Supported renderers (preset contract):** `svg`, `html-css` (tanpa Three.js; selaras dengan panggung `stage-2d` pilihan pemilik di Gate 1)
- **Compatible archetypes allow-list (untuk Gate 4):** `establishing-shot`, `close-up-detail`, `cutaway`, `comparison`, `split-screen`, `kinetic-interlude`
- **Composition trait:** `editorial-illustration`
- **Depth trait:** `layered-2d`
- **Texture trait:** `storybook-paper`
- **Typography trait:** `rounded-caption`
- **Lighting trait:** `midday-to-night-to-gold`
- **Motion trait:** `cutout-puppet`
- **Why this preset:** Mengikuti identitas visual resmi channel Negeri Dongeng (`channel-defaults.json`), memadukan tokoh tanpa wajah yang hangat, tekstur halaman buku cerita pada teras kayu dan gang kampung, serta peralihan cahaya pagi kerja, sore hangat, malam hujan redup, hingga pagi keemasan saat papan taman baca terpasang.

## 2. Character, Costume & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Figure` (`motion-kit/art/Kit.tsx`) pada panggung `stage-2d` dengan artikulasi bahu, siku, pinggul, lutut, dan leher. Kepala berbentuk lingkaran polos tanpa mata, alis, hidung, mulut, atau titik; emosi disampaikan lewat postur, kemiringan kepala, gestur tangan, jarak antartokoh, dan arah cahaya. Pada bidikan lebar, posisi tangan dijaga agar tidak terbaca seperti wajah.
- **Peran tokoh, tempat, era & kostum (dicatat untuk konfirmasi Gate 3):** Seluruh cerita berlatar gang kampung dan teras rumah sederhana di Indonesia pada **masa kini** (rentang 18 tahun terakhir hingga sekarang). Karena naskah menempatkan semua tokoh pada masa kini di Indonesia, seluruh tokoh mengenakan pakaian kerja lapangan dan pakaian harian Indonesia modern (bukan kostum adat kerajaan/sejarah di `costumes.ts`):
  1. **Pak Darman (pengepul kertas bekas, Indonesia, masa kini):** kaus/kemeja kerja polos warna hangat pudar (`color.prop.darmanShirt`), celana kerja gelap (`color.prop.darmanTrousers`), dan topi kain kerja lusuh (`color.prop.darmanCap`) saat mendorong gerobak; pada Babak 4–5 (18 tahun kemudian) rambut memutih (`color.prop.darmanHairGray`), bahu agak melengkung saat duduk sendiri di teras, mengenakan kemeja rumah santai, lalu berdiri hangat saat bekas anak kampung datang memasang papan nama.
  2. **Pengepul lapak sebelah (Indonesia, masa kini, Babak 1):** kaus kerja biru-abu sederhana (`color.prop.neighborCollectorShirt`) dan celana panjang gelap saat mengaitkan karung kertas ke timbangan gantung di lapak kiri.
  3. **Anak-anak kampung (Indonesia, masa kini, Babak 2b):** kaus santai harian warna kalem (`color.prop.kidShirtA`, `color.prop.kidShirtB`) dan celana sederhana duduk bersila di tikar/ubin teras sambil membuka buku cerita.
  4. **Tetangga gang (Indonesia, masa kini, Babak 2b):** pakaian santai harian melintas di jalan gang di luar teras sambil menggeleng heran melihat tumpukan buku di rak.
  5. **Bekas anak kampung yang kini dewasa (Indonesia, masa kini, Babak 5):** kemeja kerja dan pakaian harian rapi (`color.prop.visitorShirtA`, `color.prop.visitorShirtB`) saat berjalan memenuhi gang membawa rak kayu baru, kardus buku bersih, dan papan kayu `Taman Baca Pak Darman`.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Props & environment grammar:** Seluruh properti sesuai lingkungan pengepul kertas bekas dan teras kampung Indonesia masa kini — lapak beratap seng dengan timbangan gantung besi dan karung goni penuh kertas kiloan sebagai pembanding, gerobak kayu bertumpuk kardus ikatan tali rafia, kain lap katun, rak kayu bertingkat di teras, buku cerita dan buku pelajaran warna-warni (`color.prop.bookRed`, `color.prop.bookTeal`, `color.prop.bookYellow`, `color.prop.bookBlue`), jam dinding teras `17.00`, tikar anyaman, lembaran uang tipis, `2` buku bersampul sobek, `1` buku yang ditahan di atas karung timbangan, kartu lompatan waktu `18 TAHUN`, rak kayu baru, kardus buku bersih, dan papan kayu bertuliskan `Taman Baca Pak Darman`. Semua warna berasal dari `.motion/style-tokens.json` (`tokens`, `lightStates`, `projectExtensions`); tidak ada hex hardcoded di komponen adegan.

## 3. Depth Stack (`stage-2d` + `DepthStage.tsx` & `Cinema.tsx`)

Panggung memakai `stage-2d` berlapis kedalaman dengan skala `k` (`motion-kit/cinema/DepthStage.tsx`: `k = 1` bidang tokoh, `k > 1` semakin jauh, `k < 1` semakin dekat / foreground). Setiap set memiliki 5–6 bidang kedalaman dengan bukaan nyata (lorong gang, teras terbuka berpilarkan kayu, jendela rumah) agar latar jauh terlihat saat kamera melakukan `pull-back`, `dolly-zoom`, `crane`, dan `land`, serta sepertiga bawah 9:16 selalu terisi bidang foreground di luar pita caption (`y ≈ 1344`) dan zona kartu.

### Set A — Gang Kampung & Dua Lapak (Babak 1 pembuka, Babak 5a kedatangan di gang)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `sky` (`k = 40`): langit pagi cerah kampung (Babak 1) hingga langit pagi keemasan (Babak 5a), awan tipis bergerak pelan.
  2. `far-kampung-roofs` (`k = 5.5`): siluet genteng rumah kampung, pepohonan jauh, dan tiang listrik gang.
  3. `mid-alley-houses` (`k = 2.2`): dinding plester rumah tetangga kiri-kanan gang, pagar pendek, pot tanaman, dan jemuran jauh.
  4. `two-stalls-facade` (`k = 1.25`): sisi kiri lapak pengepul lain beratap seng dengan tumpukan karung goni dan timbangan gantung besi penuh; sisi kanan teras kayu sederhana rumah Pak Darman dengan jendela dan pintu terbuka yang memperlihatkan rak kayu penuh buku warna-warni.
  5. `actors` (`k = 1.0`): pengepul sebelah mengaitkan karung kertas ke timbangan, Pak Darman menaruh buku utuh ke rak terasnya (Babak 1), lalu barisan bekas anak kampung dewasa berjalan ramai menyusuri gang membawa rak kayu baru dan kardus buku bersih (Babak 5a).
  6. `fg-alley-curb` (`k = 0.65`): tepi jalan paving gang, pot tanaman dekat (`Foliage`), dan rumput celah pagar (`GrassTuft`) yang mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Cahaya pagi cerah gang kampung (`day`) berpadu lampu kuning hangat kecil di bawah atap teras Pak Darman; pada Babak 5a berganti berkas sinar matahari pagi keemasan (`gold`) menembus lorong gang.
- **Ambient hidup:** Awan tipis bergerak, daun pot tanaman bergoyang pelan, tali jemuran bergoyang ringan, dan debu pagi berkilau di sorot matahari gang.

### Set B — Teras Rumah & Gerobak Pak Darman (Babak 2a, 2b, 3, 4, 5b)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `outside-sky` (`k = 40`): langit sore hangat (`warm`), senja dingin (`cold`), malam hujan biru gelap (`night`), hingga pagi keemasan (`gold`) terlihat lewat bukaan sisi teras menghadap gang.
  2. `outside-alley` (`k = 3.5`): dinding rumah seberang gang, pagar kayu, dan tetangga melintas di luar pilar teras (bereaksi halus saat `dolly-zoom` dan `pull-back`).
  3. `porch-wall-shelf` (`k = 1.25`): dinding plester dan papan kayu depan rumah Pak Darman, jendela kayu, jam dinding teras `17.00`, rak kayu bertingkat (berubah: penuh buku warna-warni -> kusam dan jarang -> rak kayu baru penuh buku dengan papan `Taman Baca Pak Darman`), serta tiang timbangan gantung besi di samping gerobak kayu.
  4. `actors-porch` (`k = 1.0`): Pak Darman mengambil buku dari gerobak kardus dan mengelap sampulnya dengan kain lap (Babak 2a), anak-anak kampung duduk bersila di tikar teras sementara tetangga lewat menggeleng (Babak 2b), Pak Darman berdiri di malam hujan menatap `2` buku sobek dan menahan `1` buku di atas karung timbangan (Babak 3), Pak Darman berambut putih duduk sendiri di kursi kayu di samping gerobak tua yang diam (Babak 4), lalu berdiri hangat bersama bekas anak kampung di depan rak baru dan papan `Taman Baca Pak Darman` (Babak 5b).
  5. `fg-porch-tiles-crates` (`k = 0.62`): ubin semen teras bermotif `patches`, ujung tikar anyaman (`fabric`), ikatan kardus/buku dekat kamera, dan daun pot teras di sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Cahaya sore rendah menyapu ubin teras (`warm`) saat mengelap buku jam 17.00, meredup ke senja dingin (`cold`), berubah menjadi bohlam kuning gantung yang redup di tengah hujan malam (`night`/`tension`) saat ragu di depan timbangan, cahaya sore kelabu tenang (`cold`/`night`) saat duduk sendiri 18 tahun kemudian, lalu berkas matahari pagi keemasan penuh (`gold` + `land` bloom) menerangi papan `Taman Baca Pak Darman`.
- **Ambient hidup:** Debu halus di sorot sore saat kain lap menyeka buku, rintik hujan malam dan tetesan di tepi atap seng (Babak 3), ayunan pelan timbangan besi kosong, jarum jam dinding `17.00`, dan kilau cahaya pagi pada papan kayu baru (Babak 5b).

## 4. Storybook Texture (`Texture.tsx`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, minimal 3 permukaan set mencakup `wall`, `floor`, `wood`, `fabric`).

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding rumah gang & tembok plester depan teras (`wall`) | `plaster` / `stucco` | Tekstur dinding plester hangat khas rumah kampung |
| Jalan paving gang & ubin semen teras (`floor`) | `stone` + `patches` / `sand` | Permukaan jalan gang dan ubin teras agar tidak rata polos |
| Gerobak kayu, rak buku, tiang teras, kursi kayu & papan nama (`wood`) | `wood` / `woodV` | Serat kayu hangat khas perabot teras dan gerobak kampung |
| Tikar anyaman teras, kain lap & karung goni timbangan (`fabric`) | `fabric` | Tekstur tenun kain dan goni halus pada elemen set |
| Pot tanaman depan gang & rumput tepi pagar | `Foliage` (`leaf`), `GrassTuft` (`grass`, `grass2`) | Vegetasi hidup di depan teras dan pinggir gang |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, kartu lompatan waktu `18 TAHUN`, angka jam dinding `17.00`, tanda jumlah `2` buku sobek dan `1` buku, tokoh `Figure`, dan wajah polos.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): pagi gang kampung, rutinitas mengelap buku jam 17.00, dan anak kampung bersila membaca di teras (Babak 1, 2a, 2b awal).
  - `night`: biru malam dingin tanpa hitam pekat untuk senja yang mendingin, malam hujan dengan uang tipis dan dua buku sobek saat ragu di depan karung timbangan, serta sore tenang 18 tahun kemudian saat gerobak diam di teras sepi (Babak 2b akhir, 3, 4), dipadukan mood `cold`, `night`, dan `tension` di `Cinema.tsx`.
  - `gold`: keemasan hangat untuk gang pagi yang ramai langkah kaki, kedatangan rak kayu baru dan kardus buku, serta terpasangnya papan `Taman Baca Pak Darman` (Babak 5a–5b).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan pada `y ≈ 1344` (aman di dalam safe zone `bottom >= 320px`).
  - Kartu lompatan waktu (`18 TAHUN`), papan `Taman Baca Pak Darman`, dan properti angka (`17.00`, `2`, `1`): Nunito tebal ukuran `type.size.hero` / `type.size.title` dengan aksen `color.accent.primary`.
  - Badge channel: `CoverBadge` `NEGERI DONGENG` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan dan tempo channel; cerita dialog kopi di kabin mobil, 2D datar 3 bidang tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Tumpukan kedalaman `DepthStage` 5–6 bidang dengan teras terbuka menghadap gang nyata:** Berbeda dari kabin mobil 3 bidang tertutup di `_look-reference`, kedua set memakai 5–6 bidang berjarak `k` (0,62 hingga 40) dengan bukaan pilar teras dan lorong gang yang terlihat bergerak saat kamera melakukan `pull-back`, `dolly-zoom`, dan `land`.
  2. **Tekstur halaman buku cerita aktif (`Texture.tsx`):** Mengaktifkan `storybook-paper` (`paper: 0.4`, `line: 0.32`) pada kayu gerobak, rak buku, plester dinding kampung, ubin teras, dan karung goni timbangan, bukan bidang vektor datar tanpa tekstur.
  3. **Kontras dua jangkar properti fisik — timbangan gantung vs rak buku teras:** Mengganti cangkir kopi dan dasbor mobil dengan timbangan besi penuh karung kertas kiloan melawan rak kayu buku warna-warni yang berevolusi sepanjang lima babak (tersusun rapi -> berkurang berat timbangan -> 2 buku sobek & 1 buku ditahan di atas karung -> rak kusam & gerobak diam -> rak baru + papan `Taman Baca Pak Darman`).
  4. **Busur cahaya kerja lapangan kampung menuju malam hujan hingga pagi keemasan:** Mengganti peralihan siang-tidur-bangun dengan pagi cerah (`day`), sore hangat jam 17.00 (`warm`), senja meredup (`cold`), malam hujan bohlam redup (`night`/`tension`), sore tua sepi (`cold`/`night`), lalu matahari pagi keemasan (`gold`) saat papan taman baca terpasang.

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel Negeri Dongeng (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna properti khusus Rak Buku Tukang Loak):** `color.prop.woodWarm`, `color.prop.woodDark`, `color.prop.woodNew`, `color.prop.cardboard`, `color.prop.cardboardDark`, `color.prop.sackCloth`, `color.prop.metalSteel`, `color.prop.zincRoof`, `color.prop.darmanShirt`, `color.prop.darmanTrousers`, `color.prop.darmanCap`, `color.prop.darmanHairGray`, `color.prop.neighborCollectorShirt`, `color.prop.kidShirtA`, `color.prop.kidShirtB`, `color.prop.visitorShirtA`, `color.prop.visitorShirtB`, `color.prop.bookRed`, `color.prop.bookTeal`, `color.prop.bookYellow`, `color.prop.bookBlue`, `color.prop.bookPaper`, `color.prop.clothRag`, `color.prop.matWoven`, `color.prop.moneyNote`, `color.prop.signBoard`, `color.prop.alleyWall`, `color.prop.alleyPaving`, `color.prop.rainDrop`, `color.prop.foliageGreen`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3 — persetujuan pemilik)
- **Date:** 2026-12-29
