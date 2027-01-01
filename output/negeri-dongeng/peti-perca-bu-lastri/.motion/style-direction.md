# Style Direction: Peti Perca Bu Lastri — Potongan Kain Merah Putih di Bawah Meja Penjahit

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
- **Why this preset:** Mengikuti identitas visual resmi channel Negeri Dongeng (`channel-defaults.json`), memadukan tokoh tanpa wajah yang hangat, tekstur halaman buku cerita pada set kayu kios pasar dan kain perca, serta kontras cahaya pagi kerja menuju malam hujan redup hingga pagi keemasan saat pintu kios terbuka.

## 2. Character, Costume & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Figure` (`motion-kit/art/Kit.tsx`) pada panggung `stage-2d` dengan artikulasi bahu, siku, pinggul, lutut, dan leher. Kepala berbentuk lingkaran polos tanpa mata, alis, hidung, mulut, atau titik; emosi disampaikan lewat postur, kemiringan kepala, gestur tangan, jarak antartokoh, dan arah cahaya. Pada bidikan lebar, posisi tangan dijaga agar tidak terbaca seperti wajah.
- **Peran tokoh, tempat, era & kostum (dicatat untuk konfirmasi Gate 3):** Seluruh cerita berlatar lorong pasar lama dan kios penjahit kampung di Indonesia pada **masa kini** (rentang 15 tahun terakhir hingga sekarang). Karena naskah menempatkan semua tokoh pada masa kini di Indonesia, seluruh tokoh mengenakan pakaian kerja, seragam sekolah, dan pakaian harian Indonesia modern (bukan kostum adat sejarah di `costumes.ts`):
  1. **Bu Lastri (penjahit kios kampung, Indonesia, masa kini):** blus kerja sederhana hijau-abu hangat (`color.prop.lastriBlouse`) dengan pita meteran kuning melingkar di leher (`color.prop.tapeYellow`) dan rok/celana panjang gelap; pada Babak 4–5 (15 tahun kemudian) rambut memutih tipis (`color.prop.lastriHairGray`), memakai kacamata tebal sederhana, bahu sedikit membungkuk saat menyelimuti mesin jahit tua lalu kembali tegap hangat saat bekas anak-anak sekolah datang.
  2. **Orang tua buruh & anak sekolah (warga sekitar pasar, Indonesia, masa kini, Babak 2b):** orang tua mengenakan kaus/kemeja harian pudar (`color.prop.parentShirt`) dan celana sederhana; anak mengenakan seragam sekolah dasar merah putih (`color.prop.scrapWhiteWorn` dan `color.prop.scrapRedDark` saat lusuh/robek, berubah menjadi `color.prop.scrapWhite` dan `color.prop.scrapRed` yang rapi setelah disambung Bu Lastri).
  3. **Pemilik kios penjahit sebelah (Indonesia, masa kini, Babak 1 & 2b):** pakaian kerja rapi modern di dalam etalase berkaca terang penuh gaun pesta.
  4. **Bekas anak sekolah yang kini dewasa (Indonesia, masa kini, Babak 5):** mengenakan seragam kerja dan pakaian profesi rapi yang mudah dikenali—seragam guru khaki (`color.prop.uniformKhaki`), seragam perawat putih (`color.prop.uniformNurse`), dan kemeja kantor biru (`color.prop.uniformOffice`)—membawa mesin jahit baru (`color.prop.sewingNewWhite`) dan gulungan kain utuh.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Props & environment grammar:** Seluruh properti sesuai kios penjahit pasar lama Indonesia masa kini — kios modern berkaca terang dengan manekin gaun pesta sebagai pembanding, kios kayu sempit Bu Lastri, meja mesin jahit kayuh besi hitam bergaris emas klasik, peti kayu terbuka penuh kain perca merah putih di bawah meja, jam dinding `07.00`, gunting kain besi, pita meteran kuning, seragam sekolah merah putih bekas lalu rapi, uang receh seikhlasnya, rak benang menyisakan `2` gulung benang di malam hujan, gantungan baju pesanan kosong, kartu lompatan waktu `15 TAHUN`, kain penutup mesin jahit tua, kotak mesin jahit listrik baru, dan gulungan kain utuh baru. Semua warna berasal dari `.motion/style-tokens.json` (`tokens`, `lightStates`, `projectExtensions`); tidak ada hex hardcoded di komponen adegan.

## 3. Depth Stack (`stage-2d` + `DepthStage.tsx` & `Cinema.tsx`)

Panggung memakai `stage-2d` berlapis kedalaman dengan skala `k` (`motion-kit/cinema/DepthStage.tsx`: `k = 1` bidang tokoh, `k > 1` semakin jauh, `k < 1` semakin dekat / foreground). Setiap set memiliki 5–6 bidang kedalaman dengan bukaan nyata (pintu kayu kios, jendela kaca menghadap lorong pasar) agar latar jauh terlihat saat kamera melakukan `pull-back`, `dolly-zoom`, `crane`, dan `land`, serta sepertiga bawah 9:16 selalu terisi bidang foreground di luar pita caption (`y ≈ 1344`) dan zona kartu.

### Set A — Lorong Pasar Lama & Dua Kios Penjahit (Babak 1 pembuka, Babak 5a transisi pintu)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `sky` (`k = 40`): langit pagi cerah kota (Babak 1) hingga langit pagi keemasan (Babak 5), awan tipis bergerak pelan.
  2. `far-market-roofs` (`k = 5.5`): siluet atap seng pasar lama, tiang kabel, dan bangunan ruko di kejauhan.
  3. `mid-alley-walls` (`k = 2.2`): dinding plester lorong pasar kiri-kanan, papan rambu pasar tanpa merek nyata, dan kanopi kain jauh.
  4. `two-shops-facade` (`k = 1.25`): sisi kiri kios penjahit modern berkaca terang memajang dua gaun pesta pada manekin; sisi kanan kios kayu Bu Lastri dengan pintu dan jendela terbuka yang memperlihatkan meja mesin jahit kayuh dan peti kayu perca merah putih di bawah meja.
  5. `actors` (`k = 1.0`): pelanggan melihat gaun pesta di kiri, Bu Lastri di pintu kios kayunya, lalu barisan bekas anak sekolah berseragam profesi melangkah menuju pintu kios (Babak 5a).
  6. `fg-alley-curb` (`k = 0.65`): tepi lantai semen/paving lorong pasar, pot tanaman depan kios (`Foliage`), dan rumput tepi parit (`GrassTuft`) yang mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Cahaya pagi pasar cerah (`day`) berpadu pendar dingin lampu etalase kaca kios sebelah dan lampu bohlam kuning hangat di dalam kios kayu Bu Lastri; pada Babak 5a berganti sinar matahari pagi keemasan (`gold`) menembus lorong pasar.
- **Ambient hidup:** Awan tipis bergerak, daun pot tanaman bergoyang pelan, kilau lembut pada kaca etalase gaun pesta, dan debu pagi berkilau di cahaya lorong.

### Set B — Interior Kios Penjahit Bu Lastri (Babak 1 akhir, 2a, 2b, 3, 4, 5a, 5b)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `outside-sky` (`k = 40`): langit pagi, sore, hujan malam, dan pagi keemasan yang terlihat lewat bukaan jendela dan pintu kayu kios.
  2. `outside-alley` (`k = 3.5`): dinding kios seberang lorong dan bayangan pemilik kios sebelah melirik lewat jendela (membesar halus saat `dolly-zoom` dan terbuka lebar saat `pull-back`).
  3. `kiosk-back-wall` (`k = 1.25`): dinding papan kayu dan plester dalam kios, jam dinding `07.00`, rak kayu benang warna-warni (penuh di pagi hari -> menyisakan `2` gulung di Babak 3), gantungan baju pesanan (kosong di Babak 3), dan poster pola jahitan sederhana.
  4. `actors-station` (`k = 1.0`): meja mesin jahit kayuh tua dan peti kayu perca merah putih di bawah meja; Bu Lastri menyusun perca ke peti (Babak 2a), menyambung seragam merah putih dan menyerahkannya kepada anak (`"Coba pakai, Nak."`, Babak 2b), duduk sendiri menatap peti perca saat hujan malam di depan `2` gulung benang tersisa (Babak 3), Bu Lastri berambut putih berkacamata menyelimuti mesin jahit tua dengan kain penutup (Babak 4), hingga menerima mesin jahit baru dan peti kayu terisi gulungan kain baru bersama barisan seragam rapi (Babak 5a–5b).
  5. `fg-kiosk-floor-stool` (`k = 0.62`): lantai semen kios bermotif `patches` dekat kamera, sudut bangku kayu kecil, dan tepi keranjang potongan kain di sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Sinar matahari pagi dari jendela kios (`day`/`warm`) saat menyusun perca jam 07.00, lampu gantung kuning meja jahit saat menjahit seragam, meredup ke bayangan biru malam hujan dan bohlam meja redup (`night`/`tension`) saat benang tinggal 2 gulung dan saat menyelimuti mesin jahit tua, lalu berkas cahaya pagi menerobos pintu terbuka (`light beat` sweep `day` -> `gold` + `land` bloom).
- **Ambient hidup:** Debu kain halus melayang di kerucut lampu meja jahit, jarum jam dinding bergerak, rintik hujan miring di balik kaca jendela pada Babak 3, ayunan halus kain gantung di dinding, dan berkas cahaya pagi berkilau menembus pintu (Babak 5).

## 4. Storybook Texture (`Texture.tsx`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, minimal 3 permukaan set mencakup `wall`, `floor`, `wood`, `fabric`).

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding lorong pasar & tembok plester dalam kios (`wall`) | `plaster` / `stucco` | Tekstur dinding plester hangat khas bangunan pasar lama |
| Lantai semen/paving lorong pasar & lantai kios (`floor`) | `stone` + `patches` / `sand` | Permukaan lantai pasar dan kios agar tidak rata polos |
| Papan dinding kios, meja mesin jahit, peti kayu perca, rak benang, pintu & bangku (`wood`) | `wood` / `woodV` | Serat kayu hangat khas kios penjahit kampung |
| Kain perca merah putih di peti, kain penutup mesin jahit, gulungan kain & kanopi kios (`fabric`) | `fabric` | Tekstur tenun kain halus pada elemen set dan tumpukan kain |
| Pot tanaman depan lorong & rumput tepi parit | `Foliage` (`leaf`), `GrassTuft` (`grass`, `grass2`) | Vegetasi hidup di depan kios dan tepi lorong |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, kartu lompatan waktu `15 TAHUN`, teks jam dinding `07.00`, angka label `2`, tokoh `Figure`, dan wajah polos.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): pagi lorong pasar, rutinitas menyusun kain perca jam 07.00, dan menjahit seragam keluarga buruh (Babak 1, 2a, 2b awal).
  - `night`: biru malam dingin tanpa hitam pekat untuk sore meredup, malam hujan saat benang tinggal 2 gulung di bawah lampu redup, dan sore redup saat Bu Lastri menyelimuti mesin jahit tuanya (Babak 2b akhir, 3, 4), dipadukan mood `cold`, `night`, dan `tension` di `Cinema.tsx`.
  - `gold`: keemasan hangat untuk pintu kios yang ramai di pagi hari, kedatangan bekas anak sekolah berseragam kerja membawa mesin jahit baru, dan peti kayu yang terisi kain baru (Babak 5a–5b).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan pada `y ≈ 1344` (aman di dalam safe zone `bottom >= 320px`).
  - Kartu lompatan waktu (`15 TAHUN`) dan properti angka (`07.00`, `2`): Nunito tebal ukuran `type.size.hero` / `type.size.title` dengan aksen `color.accent.primary`.
  - Badge channel: `CoverBadge` `NEGERI DONGENG` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan dan tempo channel; cerita dialog kopi di kabin mobil, 2D datar 3 bidang tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Tumpukan kedalaman `DepthStage` 5–6 bidang dengan bukaan pintu dan jendela ke lorong pasar nyata:** Berbeda dari kabin mobil 3 bidang tertutup di `_look-reference`, kedua set memakai 5–6 bidang berjarak `k` (0,62 hingga 40) dengan bukaan jendela dan pintu kayu yang memperlihatkan lorong pasar luar untuk gerak `pull-back`, `dolly-zoom`, dan `land`.
  2. **Tekstur halaman buku cerita aktif (`Texture.tsx`):** Mengaktifkan `storybook-paper` (`paper: 0.4`, `line: 0.32`) pada dinding kayu kios, peti perca, lantai semen pasar, dan tumpukan kain, bukan bidang vektor datar tanpa tekstur.
  3. **Peti kayu kain perca merah putih sebagai jangkar visual berulang:** Mengganti cangkir kopi dan dasbor mobil dengan peti kayu berisi potongan kain merah putih di bawah meja mesin jahit yang berevolusi sepanjang lima babak (terbuka di pembuka -> disusun rapi jam 07.00 -> dipakai menyambung seragam robek -> ditatap sendu di malam hujan -> terisi gulungan kain baru di penutup).
  4. **Busur cahaya pasar pagi menuju malam hujan lampu meja redup hingga pagi keemasan:** Mengganti peralihan siang-tidur-bangun dengan pagi lorong pasar (`day`/`warm`), sore meredup (`cold`), malam hujan remang (`night`/`tension`), senja penutupan mesin jahit tua (`cold`/`night`), lalu berkas matahari pagi keemasan (`gold`) saat barisan berseragam kerja masuk ke kios.

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel Negeri Dongeng (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna properti khusus Peti Perca Bu Lastri):** `color.prop.chestWood`, `color.prop.chestWoodDark`, `color.prop.scrapRed`, `color.prop.scrapRedDark`, `color.prop.scrapWhite`, `color.prop.scrapWhiteWorn`, `color.prop.gownCream`, `color.prop.gownRose`, `color.prop.modernShopGlass`, `color.prop.modernShopFrame`, `color.prop.kioskWood`, `color.prop.kioskWoodDark`, `color.prop.sewingCastIron`, `color.prop.sewingGoldTrim`, `color.prop.sewingNewWhite`, `color.prop.sewingNewAccent`, `color.prop.tapeYellow`, `color.prop.scissorsSteel`, `color.prop.threadSpoolRed`, `color.prop.threadSpoolBlue`, `color.prop.dustCoverCloth`, `color.prop.lastriBlouse`, `color.prop.lastriHairGray`, `color.prop.parentShirt`, `color.prop.uniformKhaki`, `color.prop.uniformNurse`, `color.prop.uniformOffice`, `color.prop.marketWall`, `color.prop.marketFloor`, `color.prop.foliageGreen`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3 — persetujuan pemilik)
- **Date:** 2027-01-01
