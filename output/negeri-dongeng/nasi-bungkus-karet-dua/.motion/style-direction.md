# Style Direction: Nasi Bungkus Karet Dua — Porsi Rahasia di Meja Warung Bu Marni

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
- **Why this preset:** Mengikuti identitas visual resmi channel Negeri Dongeng (`channel-defaults.json`), memadukan tokoh tanpa wajah yang hangat, tekstur halaman buku cerita pada meja kayu warung dan dapur subuh, serta peralihan cahaya pagi kerja, dapur malam redup, hingga pagi keemasan saat bekas perantau kembali membawa etalase baru dan karung beras.

## 2. Character, Costume & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Figure` (`motion-kit/art/Kit.tsx`) pada panggung `stage-2d` dengan artikulasi bahu, siku, pinggul, lutut, dan leher. Kepala berbentuk lingkaran polos tanpa mata, alis, hidung, mulut, atau titik; emosi disampaikan lewat postur, kemiringan kepala, gestur tangan, jarak antartokoh, dan arah cahaya. Pada bidikan lebar, posisi tangan dijaga agar tidak terbaca seperti wajah.
- **Peran tokoh, tempat, era & kostum (dicatat untuk konfirmasi Gate 3):** Seluruh cerita berlatar warung makan kayu sederhana dan gang kampung Indonesia pada **masa kini** (rentang 15 tahun terakhir hingga sekarang). Karena naskah menempatkan seluruh tokoh pada masa kini di Indonesia, semua tokoh mengenakan pakaian kerja dan pakaian harian Indonesia modern (bukan kostum adat kerajaan/sejarah di `costumes.ts`):
  1. **Bu Marni (penjual nasi bungkus subuh, Indonesia, masa kini):** baju rumah lengan tiga perempat warna hijau lembut (`color.prop.marniShirt`), rok/bawahan gelap sederhana, dan celemek kain hangat (`color.prop.marniApron`) saat memasak dan melayani di meja warung; pada Babak 4–5 (15 tahun kemudian) rambut memutih (`color.prop.marniHairGray`), bahu agak melengkung saat menutup daun pintu kayu warungnya dengan tangan gemetar, lalu berdiri tegak hangat saat bekas perantau datang membawa etalase baru.
  2. **Perantau muda / pekerja harian & anak kos (Indonesia, masa kini, Babak 2b):** kaus kerja/kemeja santai warna biru abu (`color.prop.migrantShirtA`), celana gelap, dan ransel sederhana (`color.prop.migrantBag`) berdiri menunduk menghitung koin receh di telapak tangan di depan meja warung.
  3. **Pedagang kios sebelah (Indonesia, masa kini, Babak 2b):** kaus kerja cokelat hangat (`color.prop.neighborVendorShirt`) berdiri di pintu kios seberang gang sambil melirik heran melihat Bu Marni menggeser bungkus berkaret dua merah.
  4. **Bekas perantau yang kini dewasa (Indonesia, masa kini, Babak 5):** kemeja kerja rapi warna terang dan biru kerah (`color.prop.adultShirtA`, `color.prop.adultShirtB`) saat datang ramai-ramai ke depan warung membawa etalase kaca baru dan karung beras.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Props & environment grammar:** Seluruh properti sesuai keseharian warung nasi bungkus Indonesia masa kini — meja saji kayu warung, dua tumpukan nasi bungkus kertas cokelat (`color.prop.wrapPaper`), satu karet kuning (`color.prop.rubberYellow`) vs dua karet merah (`color.prop.rubberRed`), porsi nasi putih hangat (`color.prop.riceWhite`) dan telur (`color.prop.eggWhite`, `color.prop.eggYolk`), panci dandang aluminium beruap (`color.prop.metalPot`), jam dinding dapur `04.00`, `5` bungkus khusus berkaret merah ganda, koin receh perak (`color.prop.coinSilver`), laci uang kayu tipis, catatan harga beras naik (`color.prop.priceNote`), keranjang anyaman (`color.prop.basketWeave`) berisi sisa `2` butir telur (`color.prop.eggShell`), kartu lompatan waktu `15 TAHUN`, daun pintu kayu warung yang lapuk, etalase kaca baru (`color.prop.glassCase`, `color.prop.glassFrame`), dan karung beras (`color.prop.riceSack`). Semua warna berasal dari `.motion/style-tokens.json` (`tokens`, `lightStates`, `projectExtensions`); tidak ada hex hardcoded di komponen adegan.

## 3. Depth Stack (`stage-2d` + `DepthStage.tsx` & `Cinema.tsx`)

Panggung memakai `stage-2d` berlapis kedalaman dengan skala `k` (`motion-kit/cinema/DepthStage.tsx`: `k = 1` bidang tokoh, `k > 1` semakin jauh, `k < 1` semakin dekat / foreground). Setiap set memiliki 5–6 bidang kedalaman dengan bukaan nyata (lorong gang, jendela warung terbuka, pintu kayu, tirai dapur) agar latar jauh terlihat bergerak saat kamera melakukan `pull-back`, `dolly-zoom`, `crane`, dan `land`, serta sepertiga bawah 9:16 selalu terisi bidang foreground di luar pita caption (`y ≈ 1344`) dan zona kartu.

### Set A — Depan Warung Kayu & Gang Subuh (Babak 1 pembuka, Babak 2b melayani perantau, Babak 4 menutup pintu, Babak 5a–5b kedatangan & payoff)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `sky` (`k = 40`): langit subuh cerah hangat (Babak 1 & 2b), sore kelabu dingin 15 tahun kemudian (Babak 4), hingga langit pagi keemasan (Babak 5a–5b) dengan awan tipis melintas.
  2. `far-kampung-roofs` (`k = 5.5`): siluet genteng rumah kampung, pepohonan jauh, dan kabel listrik gang.
  3. `mid-alley-stalls` (`k = 2.2`): kios pedagang sebelah di seberang gang dengan dinding plester, jendela terbuka, dan pagar kampung.
  4. `warung-facade-counter` (`k = 1.25`): bangunan warung kayu Bu Marni berjendela lebar, meja saji depan dengan dua tumpukan nasi bungkus (karet kuning di kiri, dua karet merah di kanan), rak termos, pintu kayu yang kelak lapuk di Babak 4 lalu diganti etalase kaca baru dan tumpukan karung beras di Babak 5.
  5. `actors` (`k = 1.0`): Bu Marni berdiri di balik meja warung menggeser bungkus berkaret merah ganda ke perantau muda yang menghitung koin receh, pedagang sebelah melirik heran (Babak 2b), Bu Marni berambut putih pelan menutup pintu kayu warungnya (Babak 4), lalu barisan bekas perantau berkemeja rapi mengangkat etalase kaca baru, menurunkan karung beras, dan meletakkan `2` karet merah di meja depan (Babak 5a–5b).
  6. `fg-alley-bench` (`k = 0.64`): tepi jalan paving gang, bangku kayu depan warung, pot tanaman dekat (`Foliage`), dan rumput celah pagar (`GrassTuft`) yang mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Cahaya pagi hangat dari ujung gang (`day`) dipadu bohlam gantung kuning di bawah atap warung; meredup ke sore dingin (`cold`/`night`) saat pintu warung hampir tertutup di Babak 4; lalu sinar matahari pagi keemasan penuh (`gold` + `land` bloom) menerobos gang dan memantul lembut di etalase kaca baru pada Babak 5.
- **Ambient hidup:** Awan pagi bergerak pelan, uap tipis dari termos dan nasi hangat di meja warung, tirai pintu berkibar halus, daun pot bergoyang ringan, dan debu pagi berkilau di sorot matahari keemasan.

### Set B — Dapur Belakang Warung Bu Marni (Babak 2a rutinitas jam 04.00, Babak 3 keraguan sunyi malam)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `outside-sky` (`k = 40`): langit biru subuh (Babak 2a) dan langit malam gelap tanpa hitam pekat (Babak 3) terlihat melalui bukaan jendela dapur berteralis kayu.
  2. `outside-alley-wall` (`k = 3.5`): dinding rumah tetangga dan siluet daun di luar jendela dapur (bereaksi saat `pull-back` dan `dolly-zoom`).
  3. `kitchen-wall-shelf` (`k = 1.25`): dinding plester dapur hangat, papan kayu rak bumbu, jam dinding dapur menunjuk `04.00` (Babak 2a), catatan harga beras naik tertempel di dinding, dan tirai kain menuju depan warung.
  4. `actors-kitchen` (`k = 1.0`): Bu Marni berdiri di depan kompor dan panci nasi beruap sambil melipat kertas cokelat dan mengikat `2` karet merah di `5` bungkus khusus (Babak 2a); pada Babak 3 ia duduk sunyi di meja dapur redup di samping keranjang berisi `2` butir telur sambil menggenggam karet merah.
  5. `fg-kitchen-table` (`k = 0.62`): tepi meja persiapan kayu dekat kamera, gulungan kertas pembungkus cokelat, kain lap dapur (`fabric`), dan ubin semen bermotif `patches` mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Bohlam kuning gantung dapur subuh (`warm`) berpadu semburat biru subuh dari jendela terbuka saat jam `04.00` (Babak 2a); menyempit menjadi lingkaran cahaya bohlam redup dengan dinding biru malam dingin (`night`/`tension`) saat momen keraguan di depan keranjang berisi `2` telur (Babak 3).
- **Ambient hidup:** Kepulan uap lembut naik dari panci nasi panas (Babak 2a), jarum jam dinding `04.00`, debu halus melayang di sorot bohlam dapur malam, dan tirai kain dapur bergoyang pelan (Babak 3).

## 4. Storybook Texture (`Texture.tsx`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, minimal 3 permukaan set mencakup `wall`, `floor`, `wood`, `fabric`).

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding dapur & tembok rumah gang seberang (`wall`) | `plaster` / `stucco` | Tekstur dinding plester hangat khas warung dan gang Indonesia |
| Paving gang depan warung & ubin semen dapur (`floor`) | `stone` + `patches` / `sand` | Permukaan lantai dan jalan gang agar tidak rata polos |
| Meja saji warung, daun pintu, bangku depan & rak dapur (`wood`) | `wood` / `woodV` | Serat kayu hangat khas perabot warung kampung |
| Tirai pembatas dapur, kain lap meja & karung beras (`fabric`) | `fabric` | Tekstur tenun kain dan karung halus pada elemen set |
| Pot tanaman depan warung & rumput tepi gang | `Foliage` (`leaf`), `GrassTuft` (`grass`, `grass2`) | Vegetasi hidup di depan warung dan sepanjang gang |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, kartu lompatan waktu `15 TAHUN`, angka jam dinding `04.00`, tanda jumlah `5` bungkus dan `2` telur, catatan harga beras, tokoh `Figure`, dan wajah polos.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): pembuka di meja warung, rutinitas subuh jam `04.00`, dan melayani perantau di pagi hari (Babak 1, 2a, 2b awal).
  - `night`: biru malam dingin tanpa hitam pekat untuk ketimpangan modal yang mulai meredup, malam harga beras naik dengan keranjang berisi `2` telur di dapur redup, serta sore tenang 15 tahun kemudian saat pintu kayu warung hampir tertutup (Babak 2b akhir, 3, 4), dipadukan mood `cold`, `night`, dan `tension` di `Cinema.tsx`.
  - `gold`: keemasan hangat untuk pagi ramai saat bekas perantau datang membawa etalase kaca baru dan karung beras hingga dua karet merah kembali di meja (Babak 5a–5b).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan pada `y ≈ 1344` (aman di dalam safe zone `bottom >= 320px`).
  - Kartu lompatan waktu (`15 TAHUN`) dan properti angka (`04.00`, `5`, `2`): Nunito tebal ukuran `type.size.hero` / `type.size.title` dengan aksen `color.accent.primary`.
  - Badge channel: `CoverBadge` `NEGERI DONGENG` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan dan tempo channel; cerita dialog kopi di kabin mobil, 2D datar 3 bidang tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Tumpukan kedalaman `DepthStage` 5–6 bidang dengan bukaan warung dan jendela dapur nyata:** Berbeda dari kabin mobil 3 bidang tertutup di `_look-reference`, kedua set memakai 5–6 bidang berjarak `k` (0,62 hingga 40) dengan jendela dapur terbuka dan lorong gang yang bergerak alami saat kamera melakukan `pull-back`, `dolly-zoom`, dan `land`.
  2. **Tekstur halaman buku cerita aktif (`Texture.tsx`):** Mengaktifkan `storybook-paper` (`paper: 0.4`, `line: 0.32`) pada meja kayu warung, plester dinding dapur, ubin semen, paving gang, tirai kain, dan karung beras, bukan vektor datar polos tanpa tekstur.
  3. **Jangkar properti kode karet gelang khas warung Indonesia:** Mengganti cangkir kopi dan dasbor mobil dengan kontras visual nasi bungkus kertas cokelat berkaret kuning vs dua karet merah bertelur penuh yang berevolusi di lima babak (dua tumpukan di meja -> `5` bungkus diikat subuh jam `04.00` -> digeser ke perantau yang menghitung receh -> karet merah digenggam di samping `2` butir telur -> kembali rapi di meja baru di samping etalase kaca).
  4. **Busur cahaya subuh dapur hingga malam keraguan dan pagi keemasan:** Mengganti siklus siang-tidur-bangun dengan cahaya subuh hangat beruap (`warm`/`day`), siang mulai mendingin saat modal menipis (`cold`), dapur malam bohlam redup saat harga beras naik (`night`/`tension`), sore tua sepi saat menutup pintu kayu (`cold`/`night`), lalu matahari pagi keemasan (`gold`) saat bekas perantau merenovasi warung.

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel Negeri Dongeng (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna properti khusus Nasi Bungkus Karet Dua):** `color.prop.woodWarm`, `color.prop.woodDark`, `color.prop.woodNew`, `color.prop.wrapPaper`, `color.prop.wrapPaperFold`, `color.prop.rubberYellow`, `color.prop.rubberRed`, `color.prop.riceWhite`, `color.prop.eggWhite`, `color.prop.eggYolk`, `color.prop.eggShell`, `color.prop.marniShirt`, `color.prop.marniApron`, `color.prop.marniHairGray`, `color.prop.migrantShirtA`, `color.prop.migrantBag`, `color.prop.neighborVendorShirt`, `color.prop.adultShirtA`, `color.prop.adultShirtB`, `color.prop.metalPot`, `color.prop.glassCase`, `color.prop.glassFrame`, `color.prop.riceSack`, `color.prop.coinSilver`, `color.prop.priceNote`, `color.prop.basketWeave`, `color.prop.steamGlow`, `color.prop.alleyWall`, `color.prop.alleyPaving`, `color.prop.foliageGreen`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3 — persetujuan pemilik)
- **Date:** 2026-12-30
