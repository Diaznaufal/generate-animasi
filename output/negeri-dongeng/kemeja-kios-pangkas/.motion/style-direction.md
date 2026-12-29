# Style Direction: Kemeja Kios Pangkas — Tiga Kemeja Putih di Balik Tirai Pak Karno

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
- **Why this preset:** Mengikuti identitas visual resmi channel Negeri Dongeng (`channel-defaults.json`), memadukan tokoh tanpa wajah yang hangat, tekstur halaman buku cerita pada set kayu dan gang, serta kontras cahaya pagi kerja menuju malam remang hingga pagi keemasan saat pintu kios terbuka.

## 2. Character, Costume & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Figure` (`motion-kit/art/Kit.tsx`) pada panggung `stage-2d` dengan artikulasi bahu, siku, pinggul, lutut, dan leher. Kepala berbentuk lingkaran polos tanpa mata, alis, hidung, mulut, atau titik; emosi disampaikan lewat postur, kemiringan kepala, gestur tangan, jarak antartokoh, dan arah cahaya. Pada bidikan lebar, posisi tangan dijaga agar tidak terbaca seperti wajah.
- **Peran tokoh, tempat, era & kostum (dicatat untuk konfirmasi Gate 3):** Seluruh cerita berlatar gang kota dan kios pangkas rambut kampung di Indonesia pada **masa kini** (rentang 10 tahun terakhir hingga sekarang). Karena naskah menempatkan semua tokoh pada masa kini di Indonesia, seluruh tokoh mengenakan pakaian kerja dan pakaian harian Indonesia modern (bukan kostum adat kerajaan/sejarah di `costumes.ts`):
  1. **Pak Karno (tukang pangkas rambut kios kampung, Indonesia, masa kini):** kemeja kerja cokelat hangat (`color.prop.karnoShirt`), celemek pangkas biru-hijau gelap (`color.prop.barberApron`), celana kerja gelap; pada Babak 4–5 (10 tahun kemudian) rambut memutih tipis (`color.prop.karnoHairGray`), bahu agak membungkuk saat berkemas, mengenakan kemeja kerja polos tanpa celemek lalu kembali tegap saat bekas pelanggannya datang.
  2. **Pemuda perantau (pencari kerja, Indonesia, masa kini):** kaus/kemeja tipis sederhana (`color.prop.applicantShirt`) dan celana panjang gelap sambil membawa map cokelat lamaran (`color.prop.folderBrown`), lalu mengenakan kemeja putih bersih pinjaman Pak Karno (`color.prop.shirtWhite`).
  3. **Warga gang sekitar kios (Indonesia, masa kini):** kaus atau kemeja santai harian saat melintas di luar jendela kios dan melihat gantungan kemeja.
  4. **Bekas pelanggan yang kini bekerja (karyawan, Indonesia, masa kini, Babak 5):** kemeja kerja rapi (putih, biru muda, krem) dan celana bahan rapi saat berbaris di pintu kios membawa amplop pelunasan sewa (`color.prop.envelopeCream`) dan tiga kemeja putih baru (`color.prop.shirtWhite`).
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Props & environment grammar:** Seluruh properti sesuai kios pangkas rambut kampung Indonesia masa kini — kios modern berkaca terang dengan poster gaya rambut sebagai pembanding, kios kayu Pak Karno, kursi putar pangkas, meja cermin kayu, gunting dan sisir, kain penutup pangkas, tirai kain biru-hijau di sudut kios, 3 gantungan kayu dengan 3 kemeja putih bersih, jam dinding `06.00`, setrika dan alas meja setrika, map lamaran cokelat, kemeja kusut, 3 gantungan kosong, kartu lompatan waktu `10 TAHUN`, kertas tagihan kenaikan sewa bertanda `2x`, kardus cokelat, dan amplop pelunasan sewa. Semua warna berasal dari `.motion/style-tokens.json` (`tokens`, `lightStates`, `projectExtensions`); tidak ada hex hardcoded di komponen adegan.

## 3. Depth Stack (`stage-2d` + `DepthStage.tsx` & `Cinema.tsx`)

Panggung memakai `stage-2d` berlapis kedalaman dengan skala `k` (`motion-kit/cinema/DepthStage.tsx`: `k = 1` bidang tokoh, `k > 1` semakin jauh, `k < 1` semakin dekat / foreground). Setiap set memiliki 5–6 bidang kedalaman dengan bukaan nyata (pintu kios, jendela kaca menghadap gang, celah tirai) agar latar jauh terlihat saat kamera melakukan `pull-back`, `dolly-zoom`, `crane`, dan `land`, serta sepertiga bawah 9:16 selalu terisi bidang foreground di luar pita caption (`y ≈ 1344`) dan zona kartu.

### Set A — Gang Kota & Dua Tempat Pangkas (Babak 1 pembuka, Babak 5a transisi pintu)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `sky` (`k = 40`): langit pagi cerah kota (Babak 1) hingga langit pagi keemasan (Babak 5), awan tipis bergerak pelan.
  2. `far-city-roofs` (`k = 5.5`): siluet atap rumah padat dan tiang kabel gang di kejauhan.
  3. `mid-alley-walls` (`k = 2.2`): dinding plester rumah tetangga kiri-kanan gang, pot tanaman pinggir teras, dan jemuran jauh.
  4. `two-shops-facade` (`k = 1.25`): sisi kiri kios pangkas modern berkaca terang penuh poster gaya rambut; sisi kanan kios kayu Pak Karno dengan jendela dan pintu terbuka yang memperlihatkan meja cermin dan sudut tirai di dalamnya.
  5. `actors` (`k = 1.0`): pelanggan masuk ke kios sebelah, Pak Karno di pintu kios kayunya, lalu barisan bekas pelanggan berkemeja rapi berjalan menuju pintu kios (Babak 5a).
  6. `fg-alley-curb` (`k = 0.65`): tepi jalan paving gang, pot tanaman dekat (`Foliage`), dan rumput celah pagar (`GrassTuft`) yang mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Cahaya pagi kota cerah (`day`) berpadu pendar dingin kaca kios sebelah dan lampu kuning hangat di dalam kios kayu Pak Karno; pada Babak 5a berganti sinar matahari pagi keemasan (`gold`) menembus lorong gang.
- **Ambient hidup:** Awan tipis bergerak, daun pot tanaman bergoyang pelan, pantulan kilau lembut pada kaca kios sebelah, dan debu pagi berkilau di cahaya gang.

### Set B — Interior Kios Kayu Pak Karno (Babak 1 akhir, 2a, 2b, 3, 4, 5a, 5b)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `outside-sky` (`k = 40`): langit pagi, sore, malam, dan pagi keemasan yang terlihat lewat bukaan jendela dan pintu kayu kios.
  2. `outside-alley` (`k = 3.5`): dinding rumah seberang gang dan bayangan warga melintas di luar jendela kios (membesar halus saat `dolly-zoom` dan terbuka lebar saat `pull-back`).
  3. `kiosk-back-wall` (`k = 1.25`): dinding papan kayu dan plester bagian dalam kios, jam dinding `06.00`, bingkai cermin meja pangkas, rak gunting dan sisir, serta rel tirai kain sudut kanan dengan 3 gantungan kayu (berubah dari 3 kemeja putih rapi -> berkurang -> 3 gantungan kosong -> 3 kemeja putih baru).
  4. `actors-station` (`k = 1.0`): Pak Karno menyetrika kemeja putih di meja kayu (Babak 2a), memotong rambut perantau muda di kursi putar lalu menyerahkan kemeja putih (Babak 2b), duduk sendiri menatap setrika dingin di depan 3 gantungan kosong (Babak 3), Pak Karno berambut putih memegang surat sewa `2x` sambil memasukkan gunting ke kardus cokelat (Babak 4), hingga membuka pintu menerima amplop pelunasan sewa dan kemeja putih baru (Babak 5a–5b).
  5. `fg-kiosk-floor-bench` (`k = 0.62`): lantai semen/ubin kios bermotif `patches` dekat kamera, sudut bangku kayu tunggu, dan tepi keranjang kain di sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Sinar matahari pagi dari jendela kios (`day`/`warm`) saat menyetrika jam 06.00, lampu bohlam meja cermin hangat saat melayani perantau, meredup ke bayangan biru malam dan lampu meja redup (`night`/`tension`) saat gantungan kosong dan saat membaca kertas sewa `2x`, lalu berkas cahaya pagi menerobos pintu terbuka (`light beat` sweep `day` -> `gold` + `land` bloom).
- **Ambient hidup:** Kepulan uap tipis dari setrika panas (Babak 2a), ayunan lembut tirai kain sudut kios, debu halus melayang di kerucut lampu meja cermin, jarum jam dinding bergerak, dan sinar pagi berkilau menembus ambang pintu (Babak 5).

## 4. Storybook Texture (`Texture.tsx`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, minimal 3 permukaan set mencakup `wall`, `floor`, `wood`, `fabric`).

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding gang kota & tembok plester dalam kios (`wall`) | `plaster` / `stucco` | Tekstur dinding plester hangat khas rumah dan kios kampung |
| Jalan paving gang & lantai semen kios (`floor`) | `stone` + `patches` / `sand` | Permukaan jalan gang dan lantai kios agar tidak rata polos |
| Papan dinding kios, meja cermin, meja setrika, pintu kayu, bangku tunggu & gantungan (`wood`) | `wood` / `woodV` | Serat kayu hangat khas kios pangkas sederhana |
| Tirai sudut kios, kain penutup pangkas & alas meja setrika (`fabric`) | `fabric` | Tekstur tenun kain halus pada elemen set |
| Pot tanaman depan gang & rumput tepi jalan | `Foliage` (`leaf`), `GrassTuft` (`grass`, `grass2`) | Vegetasi hidup di depan kios dan pinggir gang |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, kartu lompatan waktu `10 TAHUN`, teks jam dinding `06.00`, tanda `2x` pada kertas sewa, tokoh `Figure`, dan wajah polos.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): pagi gang kota, rutinitas menyetrika jam 06.00, dan melayani perantau di kursi pangkas (Babak 1, 2a, 2b awal).
  - `night`: biru malam dingin tanpa hitam pekat untuk momen sore meredup, tiga gantungan kosong di malam sunyi, dan malam kertas kenaikan sewa `2x` saat mengemasi gunting ke kardus (Babak 2b akhir, 3, 4), dipadukan mood `cold`, `night`, dan `tension` di `Cinema.tsx`.
  - `gold`: keemasan hangat untuk pintu kios yang didorong terbuka, barisan bekas pelanggan berkemeja rapi membawa amplop sewa, dan tiga kemeja putih baru tergantung di balik tirai (Babak 5a–5b).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan pada `y ≈ 1344` (aman di dalam safe zone `bottom >= 320px`).
  - Kartu lompatan waktu (`10 TAHUN`) dan properti angka (`3`, `06.00`, `2x`): Nunito tebal ukuran `type.size.hero` / `type.size.title` dengan aksen `color.accent.primary`.
  - Badge channel: `CoverBadge` `NEGERI DONGENG` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan dan tempo channel; cerita dialog kopi di kabin mobil, 2D datar 3 bidang tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Tumpukan kedalaman `DepthStage` 5–6 bidang dengan bukaan pintu dan jendela ke gang nyata:** Berbeda dari kabin mobil 3 bidang tertutup di `_look-reference`, kedua set memakai 5–6 bidang berjarak `k` (0,62 hingga 40) dengan bukaan jendela dan pintu kayu yang memperlihatkan gang luar untuk gerak `pull-back`, `dolly-zoom`, dan `land`.
  2. **Tekstur halaman buku cerita aktif (`Texture.tsx`):** Mengaktifkan `storybook-paper` (`paper: 0.4`, `line: 0.32`) pada dinding kayu kios, plester gang, lantai semen, dan tirai kain, bukan bidang vektor datar tanpa tekstur.
  3. **Tiga kemeja putih di balik tirai sebagai jangkar visual berulang:** Mengganti cangkir kopi dan dasbor mobil dengan tiga kemeja putih di gantungan kayu yang berevolusi sepanjang lima babak (tersibak di pembuka -> disetrika mengepul uap -> dipinjamkan lalu kusut -> tiga gantungan kosong di malam sunyi -> tiga kemeja putih baru di penutup).
  4. **Busur cahaya kerja pagi menuju malam setrika dingin hingga pagi keemasan pintu terbuka:** Mengganti peralihan siang-tidur-bangun dengan pagi cerah (`day`/`warm`), sore meredup (`cold`), malam remang gantungan kosong (`night`/`tension`), malam pengemasan kardus (`cold`/`night`), lalu berkas matahari pagi keemasan (`gold`) saat pintu kios dibuka.

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel Negeri Dongeng (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna properti khusus Kemeja Kios Pangkas):** `color.prop.shirtWhite`, `color.prop.shirtCreased`, `color.prop.curtainTeal`, `color.prop.curtainFold`, `color.prop.kioskWood`, `color.prop.kioskWoodDark`, `color.prop.modernShopGlass`, `color.prop.modernShopFrame`, `color.prop.barberApron`, `color.prop.karnoShirt`, `color.prop.karnoHairGray`, `color.prop.applicantShirt`, `color.prop.folderBrown`, `color.prop.mirrorGlass`, `color.prop.metalSteel`, `color.prop.ironBody`, `color.prop.cardboard`, `color.prop.rentNoticePaper`, `color.prop.rentNoticeStamp`, `color.prop.envelopeCream`, `color.prop.alleyWall`, `color.prop.alleyAsphalt`, `color.prop.foliageGreen`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3 — persetujuan pemilik)
- **Date:** 2026-12-29
