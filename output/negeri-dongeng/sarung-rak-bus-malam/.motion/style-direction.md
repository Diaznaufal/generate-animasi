# Style Direction: Sarung Rak Bus Malam — Empat Kain Sarung di Rak Atas Pak Tarno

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
- **Why this preset:** Mengikuti identitas visual resmi channel Negeri Dongeng (`channel-defaults.json`), memadukan tokoh tanpa wajah yang hangat, tekstur halaman buku cerita pada pelataran terminal, kabin bus ekonomi malam, dan kain sarung kotak-kotak, serta peralihan cahaya malam terminal yang dingin, hujan subuh yang sunyi, hingga pagi keemasan saat kursi paling depan terlipat sarung bersih untuk Pak Tarno.

## 2. Character, Costume & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Figure` (`motion-kit/art/Kit.tsx`) pada panggung `stage-2d` dengan artikulasi bahu, siku, pinggul, lutut, dan leher. Kepala berbentuk lingkaran polos tanpa mata, alis, hidung, mulut, atau titik; emosi disampaikan lewat postur, kemiringan kepala, gestur tangan melipat sarung di rak atas, menyodorkan sarung kepada ibu menggendong anak, menggenggam tiang besi pintu bus di hujan malam, memijat lutut saat ragu, dan meletakkan tangan dengan tenang di atas sarung bersih di kursi depan. Pada bidikan lebar, posisi tangan dijaga agar tidak terbaca seperti wajah.
- **Peran tokoh, tempat, era & kostum (dicatat untuk konfirmasi Gate 3):** Seluruh cerita berlatar terminal dan bus ekonomi antarkota di Indonesia pada **masa kini** (rentang 15 tahun terakhir hingga sekarang). Karena naskah menempatkan seluruh tokoh pada masa kini di Indonesia, semua tokoh mengenakan pakaian kerja dan pakaian harian Indonesia modern (bukan kostum adat sejarah di `costumes.ts`):
  1. **Pak Tarno (kondektur bus ekonomi malam, Indonesia, masa kini):** kemeja berkerah biru pudar (`color.prop.tarnoShirt`), tas pinggang kulit kecil tempat karcis (`color.prop.ticketPouch`), dan celana panjang gelap (`color.prop.darkTrousers`) pada Babak 1–3; pada Babak 4–5 (15 tahun kemudian) rambut memutih (`color.prop.tarnoHairGray`) mengenakan kemeja harian cokelat hangat sederhana (`color.prop.tarnoOldShirt`) sambil menenteng tas kain lusuh (`color.prop.clothBag`).
  2. **Kondektur & penumpang bus pertama (Indonesia, masa kini, Babak 1):** kemeja kerja abu-biru sederhana (`color.prop.crewOther`) dan pakaian penumpang dalam palet teredam (`color.prop.passengerMuted`), bekerja normal mengisi kursi dan lorong (digambarkan netral, tanpa mengejek).
  3. **Ibu & anak kecil (penumpang tepi jalan hujan, Indonesia, masa kini, Babak 2a–2b & kilas Babak 5a):** jaket kain hangat (`color.prop.motherJacket`) dan kerudung sederhana (`color.prop.motherScarf`) untuk ibu serta kaus hangat (`color.prop.childShirt`) untuk anak kecil yang tidur berselimut kain sarung kotak-kotak Pak Tarno.
  4. **Kondektur muda (kondektur bus antarkota, Indonesia, masa kini, Babak 5a–5b):** kemeja seragam kondektur biru-krim rapi (`color.prop.youngCrewShirt`) dengan tas pinggang karcis, dulu anak kecil yang tidur berselimut sarung Pak Tarno.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Props & environment grammar:** Seluruh properti sesuai keseharian bus ekonomi antarkota di Indonesia masa kini — badan bus ekonomi malam (`color.prop.busBodyBlue`, `color.prop.busStripeAmber`, `color.prop.busBodyOther`), pelataran aspal terminal (`color.prop.asphaltNight`, `color.prop.curbStone`), kanopi dan tiang beton terminal (`color.prop.terminalWall`, `color.prop.canopyRoof`), jam dinding terminal menunjuk `22.00` (`color.prop.clockFace`), rak bagasi atas berbilah kayu-aluminium (`color.prop.woodRack`, `color.prop.metalRail`), empat kain sarung kotak-kotak hangat (`color.prop.sarungBase`, `color.prop.sarungStripe`, `color.prop.sarungAccent`) dan satu kain sarung lusuh robek di Babak 3 (`color.prop.sarungTear`), kursi bus bersandaran vinil (`color.prop.seatVinyl`, `color.prop.seatVinylDark`), bundel karcis kertas sobek (`color.prop.ticketPaper`), rintik hujan malam (`color.prop.rainDrop`), tirai jendela kain (`color.prop.curtainCloth`), kartu lompatan waktu `15 TAHUN`, tas kain lusuh Pak Tarno (`color.prop.clothBag`), serta kursi paling depan bus pagi dengan kain sarung bersih terlipat rapi (`color.prop.sarungClean`, `color.prop.sarungCleanStripe`). Semua warna berasal dari `.motion/style-tokens.json` (`tokens`, `lightStates`, `projectExtensions`); tidak ada hex hardcoded di komponen adegan.

## 3. Depth Stack (`stage-2d` + `DepthStage.tsx` & `Cinema.tsx`)

Panggung memakai `stage-2d` berlapis kedalaman dengan skala `k` (`motion-kit/cinema/DepthStage.tsx`: `k = 1` bidang tokoh, `k > 1` semakin jauh, `k < 1` semakin dekat / foreground). Setiap set memiliki 5–6 bidang kedalaman dengan bukaan nyata (pelataran terminal terbuka, deretan jendela panjang bus yang memperlihatkan jalan raya hujan di luar, serta kaca depan lebar bus pagi) agar latar jauh bergerak alami saat kamera melakukan `pull-back`, `dolly-zoom`, `crane`, dan `land`, serta sepertiga bawah 9:16 selalu terisi bidang foreground di luar pita caption (`y ≈ 1344`) dan zona kartu.

### Set A — Pelataran Terminal Bus Malam & Dua Bus Berdampingan (Babak 1 pembuka kontras dua bus)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `outside-night-sky` (`k = 40`): langit malam biru dalam (`night`) dengan pendar samar awan tipis dan cahaya lampu kota.
  2. `terminal-canopy-far` (`k = 5.0`): atap kanopi terminal bus, papan jalur keberangkatan di kejauhan, tiang lampu pelataran, dan tajuk pepohonan tepi terminal (`Foliage`).
  3. `terminal-pillars-wall` (`k = 2.0`): deretan tiang beton terminal berplester (`plaster`/`stucco`), loket samar, dan bangku tunggu kayu terminal (`wood`).
  4. `two-buses-body` (`k = 1.25`): bus pertama di kiri penuh penumpang sampai lorong di balik jendelanya; bus ekonomi Pak Tarno di kanan dengan jendela terbuka memperlihatkan lampu kabin kuning hangat, `4` kain sarung kotak-kotak terlipat di rak bagasi atas (`wood`/`fabric`), dan `2` kursi dekat pintu yang masih kosong.
  5. `actors-terminal` (`k = 1.0`): kondektur bus pertama memanggil penumpang di pintu kiri; Pak Tarno berkemeja biru pudar di pintu kanan merapikan sarung di rak atas dan menjaga dua kursi kosong dekat pintu.
  6. `fg-terminal-curb` (`k = 0.62`): pita aspal pelataran dan tepi trotoar beton bertekstur `stone`/`patches`, marka kuning jalur bus, serta ujung bangku/tas tunggu penumpang mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Lampu neon dingin pelataran terminal (`night`/`cold`) kontras dengan pendar lampu kabin kuning hangat dari jendela dan pintu bus Pak Tarno (`warm`).
- **Ambient hidup:** Asap knalpot tipis mengepul halus di udara malam, serangga kecil berputar di sekitar lampu tiang terminal, daun pohon pinggir terminal bergoyang pelan, dan lampu sein bus berkedip lembut.

### Set B — Interior Kabin & Tangga Pintu Bus Ekonomi Malam (Babak 2a jam `22.00` melipat sarung & menyerahkan sarung, Babak 2b ibu-anak berselimut di kursi sementara Pak Tarno berdiri di tangga pintu berangin, Babak 3 subuh sepi kemeja basah, sarung robek & memijat lutut)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `outside-road-night` (`k = 40`): langit malam pukul `22.00` (Babak 2a), jalanan gelap diguyur hujan saat bus melaju (Babak 2b), lalu langit subuh gerimis kelabu di terminal sepi (Babak 3), terlihat nyata melalui deretan jendela panjang bus dan kaca pintu.
  2. `roadside-trees-lamps` (`k = 4.5`): deretan pohon pinggir jalan (`Foliage`), jam dinding terminal menunjuk `22.00` di luar jendela saat sebelum berangkat (Babak 2a), tiang lampu jalan basah hujan yang melintas (Babak 2b), serta kanopi terminal sunyi di luar jendela saat subuh (Babak 3).
  3. `bus-cabin-shell` (`k = 1.3`): dinding interior kabin bus berplester/panel tertekstur (`plaster`), tirai jendela kain berayun tipis (`fabric`), rak bagasi atas berbilah kayu (`wood`/`woodV`) tempat `4` kain sarung kotak-kotak berjajar, dan deretan sandaran kursi penumpang.
  4. `actors-cabin` (`k = 1.0`): Pak Tarno merapikan `4` sarung di rak atas lalu menyodorkan sehelai sarung kepada ibu yang menggendong anak kecil di pintu bus (Babak 2a); ibu dan anak tidur tenang berselimut sarung di kursi dekat pintu sementara Pak Tarno berdiri di tangga pintu menggenggam tiang besi diterpa angin hujan sambil memegang bundel karcis tipis (Babak 2b); pada Babak 3, Pak Tarno duduk sendiri di bangku bus kosong memijat lutut dengan kemeja basah di samping `1` sarung robek.
  5. `fg-cabin-floor-rail` (`k = 0.60`): pita lantai kabin bus dan anak tangga pintu bertekstur `patches`/`stone`, ujung sandaran kursi depan, dan palang besi pegangan dekat kamera mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Lampu kabin kuning hangat menerangi deretan sarung di rak dan kursi dekat pintu melawan biru malam terminal dan jalanan hujan (`night` -> `warm` -> `cold`); pada Babak 3 menyempit menjadi satu lampu kabin redup di atas Pak Tarno melawan tirai gerimis subuh di luar jendela (`night` -> `tension`).
- **Ambient hidup:** Jarum jam terminal berdetak di `22.00` (Babak 2a), rintik hujan miring dan tetesan air menuruni kaca jendela bus (Babak 2b–3), tirai kain jendela berayun pelan tertiup angin pintu, dan cahaya tiang lampu jalan menyapu dinding kabin.

### Set C — Terminal Pagi & Kabin Depan Bus Baru (Babak 4 akhir Pak Tarno berambut putih naik bus sebagai penumpang biasa, Babak 5a kondektur muda menahannya di pintu + kilas anak kecil berselimut sarung, Babak 5b dituntun ke kursi depan bersarung bersih)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `outside-morning-sky` (`k = 40`): langit pagi sejuk (`cold`/`day`) di akhir Babak 4 yang merekah menjadi langit pagi keemasan penuh (`gold`) pada Babak 5a–5b lewat kaca depan lebar dan pintu bus.
  2. `outside-terminal-trees` (`k = 5.2`): pepohonan rindang di tepi terminal (`Foliage`) dan atap kanopi pagi bermandikan sinar matahari.
  3. `new-bus-interior-wall` (`k = 1.8`): dinding interior kabin bus pagi yang terang dan bersih (`plaster`), kaca depan lebar, panel kayu tipis di tepi dasbor (`wood`), serta tirai jendela kain krem (`fabric`).
  4. `front-seat-sarung` (`k = 1.25`): kursi paling depan di sisi kanan dekat jendela dengan sehelai kain sarung kotak-kotak bersih terlipat rapi (`fabric`) tertimpa berkas cahaya pagi keemasan.
  5. `actors-morning-bus` (`k = 1.0`): Pak Tarno berambut putih menenteng tas kain lusuh perlahan naik tangga bus (Babak 4 akhir); kondektur muda berseragam rapi menahannya lembut di pintu sambil membantu tasnya disertai kilas hangat dirinya saat anak kecil tidur berselimut sarung (Babak 5a); lalu kondektur muda menuntun Pak Tarno duduk di kursi paling depan tempat sarung bersih terlipat rapi (Babak 5b).
  6. `fg-new-bus-floor` (`k = 0.64`): pita lantai kabin bersih memantulkan berkas cahaya pagi (`patches`), tepi sandaran kursi dekat, dan ujung pegangan tangga mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Cahaya pagi tenang dari pintu dan kaca depan bus (`cold` -> `day`) pada Babak 4 akhir yang terbuka lebar menjadi berkas sinar pagi keemasan (`gold` + `land` bloom) menerangi kursi depan bersarung bersih pada Babak 5a–5b.
- **Ambient hidup:** Tirai jendela bus bergerak pelan diterpa angin pagi, partikel debu berkilau halus di berkas cahaya matahari kaca depan, dan daun pohon di luar kaca depan bergoyang tenang.

## 4. Storybook Texture (`Texture.tsx`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, minimal 3 permukaan set mencakup `wall`, `floor`, `wood`, `fabric`).

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding beton terminal, tiang pelataran & panel interior kabin (`wall`) | `plaster` / `stucco` | Tekstur dinding plester halus pada terminal dan kabin bus |
| Aspal pelataran terminal, trotoar beton & lantai kabin bus (`floor`) | `patches` + `stone` | Permukaan lantai dan pelataran bertekstur agar tidak polos rata |
| Bangku tunggu terminal, bilah rak bagasi atas & trim dasbor (`wood`) | `wood` / `woodV` | Serat kayu hangat pada elemen terminal dan rak kabin |
| Tirai jendela bus & kain sarung kotak-kotak (`fabric`) | `fabric` | Tekstur kain tenun lembut pada tirai dan properti sarung set |
| Pohon pinggir terminal & jalan raya antarkota | `Foliage` (`leaf`), `GrassTuft` (`grass`, `grass2`) | Vegetasi hidup yang terlihat di luar pelataran dan jendela bus |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, kartu lompatan waktu `15 TAHUN`, angka jam dinding `22.00`, angka/label papan jalur terminal, tokoh `Figure`, dan wajah polos.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): pendar hangat lampu kabin kuning di bus Pak Tarno saat menata sarung dan menyelimuti ibu-anak (Babak 1 sisi kanan, Babak 2a–2b).
  - `night`: biru malam dingin tanpa hitam pekat untuk pelataran terminal malam, hujan deras di tangga pintu, subuh sepi saat satu sarungnya robek, serta transisi kartu `15 TAHUN` (Babak 1 pembuka, Babak 2b luar pintu, Babak 3, Babak 4 awal), dipadukan mood `night`, `cold`, dan `tension` di `Cinema.tsx`.
  - `gold`: keemasan hangat untuk pagi cerah di terminal dan kabin depan bus baru saat kondektur muda menuntun Pak Tarno ke kursi depan bersarung bersih (Babak 5a–5b).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan pada `y ≈ 1344` (aman di dalam safe zone `bottom >= 320px`).
  - Kartu lompatan waktu (`15 TAHUN`) dan properti angka (`22.00`, `4`, `2`, `1`): Nunito tebal ukuran `type.size.hero` / `type.size.title` dengan aksen `color.accent.primary`.
  - Badge channel: `CoverBadge` `NEGERI DONGENG` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan dan tempo channel; cerita dialog kopi di kabin mobil, 2D datar 3 bidang tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Tumpukan kedalaman `DepthStage` 5–6 bidang dengan bukaan jendela panjang bus & pelataran terminal:** Berbeda dari kabin mobil 3 bidang tertutup di `_look-reference`, seluruh set memakai 5–6 bidang berjarak `k` (0,60 hingga 40) dengan kanopi terminal, pepohonan pinggir jalan hujan, dan kaca depan lebar bus pagi di latar jauh yang bereaksi alami terhadap `pull-back`, `dolly-zoom`, dan `land`.
  2. **Tekstur halaman buku cerita aktif (`Texture.tsx`):** Mengaktifkan `storybook-paper` (`paper: 0.4`, `line: 0.32`) pada beton terminal, lantai kabin, bilah rak bagasi kayu, tirai jendela, kain sarung kotak-kotak, dan pepohonan luar, bukan vektor datar polos tanpa tekstur.
  3. **Jangkar properti empat kain sarung kotak-kotak dan dua kursi dekat pintu:** Mengganti cangkir kopi dan dasbor mobil dengan motif kain sarung dan kursi bus yang berevolusi di lima babak (empat sarung di rak atas & dua kursi kosong -> dilipat jam `22.00` dan diselimutkan ke anak kecil di kursi pintu -> satu sarung robek di bangku kosong subuh sepi -> tas kain lusuh Pak Tarno naik bus 15 tahun kemudian -> sarung bersih terlipat rapi di kursi paling depan).
  4. **Busur cahaya terminal malam dan jalanan hujan hingga pagi keemasan kaca depan bus:** Mengganti siklus siang-tidur-bangun dengan kontras biru dingin pelataran terminal melawan lampu kabin kuning (`night`/`warm`), menyempit saat subuh gerimis di kabin kosong (`tension`), lalu merekah menjadi berkas sinar pagi keemasan (`gold`) menembus kaca depan bus baru.

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel Negeri Dongeng (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna properti khusus Sarung Rak Bus Malam):** `color.prop.asphaltNight`, `color.prop.curbStone`, `color.prop.terminalWall`, `color.prop.canopyRoof`, `color.prop.busBodyBlue`, `color.prop.busStripeAmber`, `color.prop.busBodyOther`, `color.prop.busInteriorWall`, `color.prop.newBusWall`, `color.prop.woodRack`, `color.prop.woodDark`, `color.prop.metalRail`, `color.prop.seatVinyl`, `color.prop.seatVinylDark`, `color.prop.frontSeatClean`, `color.prop.sarungBase`, `color.prop.sarungStripe`, `color.prop.sarungAccent`, `color.prop.sarungTear`, `color.prop.sarungClean`, `color.prop.sarungCleanStripe`, `color.prop.curtainCloth`, `color.prop.clockFace`, `color.prop.ticketPaper`, `color.prop.ticketPouch`, `color.prop.clothBag`, `color.prop.lampGlow`, `color.prop.rainDrop`, `color.prop.foliageGreen`, `color.prop.tarnoShirt`, `color.prop.tarnoOldShirt`, `color.prop.tarnoHairGray`, `color.prop.crewOther`, `color.prop.passengerMuted`, `color.prop.motherJacket`, `color.prop.motherScarf`, `color.prop.childShirt`, `color.prop.youngCrewShirt`, `color.prop.darkTrousers`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3 — persetujuan pemilik)
- **Date:** 2026-12-31
