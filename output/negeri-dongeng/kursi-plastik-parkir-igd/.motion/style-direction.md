# Style Direction: Kursi Plastik Parkir IGD — Enam Kursi Merah di Depan Pos Pak Soleh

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
- **Why this preset:** Mengikuti identitas visual resmi channel Negeri Dongeng (`channel-defaults.json`), memadukan tokoh tanpa wajah yang hangat, tekstur halaman buku cerita pada pos parkir kayu, trotoar rumah sakit, dan ruang rawat, serta peralihan cahaya malam dingin pelataran IGD, gerimis sunyi dini hari, hingga pagi keemasan saat kursi di samping ranjang Pak Soleh tak pernah kosong.

## 2. Character, Costume & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Figure` (`motion-kit/art/Kit.tsx`) pada panggung `stage-2d` dengan artikulasi bahu, siku, pinggul, lutut, dan leher. Kepala berbentuk lingkaran polos tanpa mata, alis, hidung, mulut, atau titik; emosi disampaikan lewat postur, kemiringan kepala, gestur tangan menata kursi plastik merah, menuang termos air hangat, menolak lembut uang parkir, dan duduk hangat di samping ranjang. Pada bidikan lebar, posisi tangan dijaga agar tidak terbaca seperti wajah.
- **Peran tokoh, tempat, era & kostum (dicatat untuk konfirmasi Gate 3):** Seluruh cerita berlatar pelataran parkir depan IGD dan ruang rawat rumah sakit daerah di Indonesia pada **masa kini** (rentang 15 tahun terakhir hingga sekarang). Karena naskah menempatkan seluruh tokoh pada masa kini di Indonesia, semua tokoh mengenakan pakaian kerja dan pakaian harian Indonesia modern (bukan kostum adat sejarah di `costumes.ts`):
  1. **Pak Soleh (petugas parkir shift malam depan IGD, Indonesia, masa kini):** kemeja kerja sederhana (`color.prop.solehShirt`), rompi parkir oranye pudar bergaris reflektif (`color.prop.solehVest`), dan celana gelap (`color.prop.darkTrousers`) di Babak 1–3; pada Babak 4–5 (15 tahun kemudian) rambut memutih (`color.prop.solehHairGray`) mengenakan kemeja pasien sederhana yang rapi (`color.prop.patientShirt`) saat dirawat di ruang rawat inap.
  2. **Petugas pos parkir pertama (petugas parkir, Indonesia, masa kini, Babak 1):** kemeja kerja abu-biru sederhana (`color.prop.guardOther`) bekerja normal menjaga palang besi di pos sebelah (digambarkan netral dan profesional, bukan mengejek).
  3. **Ibu pasien & anak kecil (keluarga pasien IGD, Indonesia, masa kini, Babak 2a–2b & kilas Babak 5a):** jaket kain hangat (`color.prop.motherJacket`) untuk ibu dan kaus hangat (`color.prop.childShirt`) untuk anak kecil yang duduk menunggu di kursi plastik merah.
  4. **Ayah pasien (keluarga pasien IGD, Indonesia, masa kini, Babak 2b):** kemeja harian sederhana (`color.prop.fatherShirt`) sambil memegang kantong obat apotek (`color.prop.medicineBag`) saat Pak Soleh menolak pelan uang parkirnya.
  5. **Perawat jaga muda (perawat rumah sakit, Indonesia, masa kini, Babak 5a–5b):** seragam perawat putih-biru lembut rapi (`color.prop.nurseUniform`) yang masuk membawa termos air hangat untuk Pak Soleh.
  6. **Warga pengunjung (bekas keluarga pasien IGD, Indonesia, masa kini, Babak 5b):** pakaian harian Indonesia sederhana dalam palet hangat teredam yang datang bergantian membawa buah dan minuman hangat ke ruang rawat.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Props & environment grammar:** Seluruh properti sesuai keseharian rumah sakit daerah di Indonesia masa kini — palang parkir bergaris merah-putih (`color.prop.barrierRed`, `color.prop.barrierWhite`), pos kayu parkir (`color.prop.woodBooth`, `color.prop.woodDark`), enam kursi plastik merah (`color.prop.chairRed`, `color.prop.chairRedDark`) dan retakan tipis pada satu kursi di Babak 3 (`color.prop.chairCrack`), termos air panas (`color.prop.thermosBody`, `color.prop.thermosCap`), gelas kertas mengepul (`color.prop.paperCup`, `color.prop.steamSoft`), papan lampu `IGD` di latar jauh (`color.prop.igdSignRed`), jam dinding pos menunjuk `02.00` (`color.prop.clockFace`), karcis parkir (`color.prop.ticketPaper`), kantong obat apotek (`color.prop.medicineBag`), laci uang receh tipis (`color.prop.coinSilver`, `color.prop.smallNote`), kartu lompatan waktu `15 TAHUN`, serta ranjang ruang rawat bersih bersprei terang (`color.prop.bedSheet`, `color.prop.blanketSoft`) dan kursi tamu samping ranjang (`color.prop.visitorChair`) tanpa darah atau peralatan medis yang menyeramkan. Semua warna berasal dari `.motion/style-tokens.json` (`tokens`, `lightStates`, `projectExtensions`); tidak ada hex hardcoded di komponen adegan.

## 3. Depth Stack (`stage-2d` + `DepthStage.tsx` & `Cinema.tsx`)

Panggung memakai `stage-2d` berlapis kedalaman dengan skala `k` (`motion-kit/cinema/DepthStage.tsx`: `k = 1` bidang tokoh, `k > 1` semakin jauh, `k < 1` semakin dekat / foreground). Setiap set memiliki 5–6 bidang kedalaman dengan bukaan nyata (pelataran terbuka menghadap gedung IGD, jendela kaca pos parkir kayu, dan jendela lebar ruang rawat inap) agar latar jauh bergerak alami saat kamera melakukan `pull-back`, `dolly-zoom`, `crane`, dan `land`, serta sepertiga bawah 9:16 selalu terisi bidang foreground di luar pita caption (`y ≈ 1344`) dan zona kartu.

### Set A — Pelataran Parkir Depan IGD & Dua Pos Malam (Babak 1 pembuka dua pos, Babak 2b menuang air hangat & menolak ongkos parkir)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `outside-night-sky` (`k = 40`): langit malam biru dalam (`night`) dengan pendar samar awan tipis dan cahaya kota.
  2. `hospital-igd-facade` (`k = 5.0`): gedung depan IGD rumah sakit daerah di kejauhan dengan jendela terang, kanopi pintu masuk, papan lampu merah-hangat bertuliskan `IGD`, dan tajuk pepohonan halaman (`Foliage`).
  3. `parking-yard-wall` (`k = 2.0`): tembok pagar pelataran berplester (`plaster`/`stucco`), tiang lampu pelataran, dan rambu keluar parkir.
  4. `two-booths-props` (`k = 1.25`): pos parkir pertama di kiri dengan palang besi merah-putih dan loket karcis; pos kayu kecil Pak Soleh di kanan (`wood`/`woodV`) di bawah lingkaran cahaya bohlam kuning hangat dengan `6` kursi plastik merah berjajar rapi, meja kayu kecil, dan termos air panas.
  5. `actors-parking` (`k = 1.0`): petugas pos pertama menjaga palang di kiri; Pak Soleh berrompi oranye pudar di kanan menuang air hangat ke gelas kertas untuk ibu dan anak kecil yang duduk di kursi merah, lalu mengangkat tangan menolak pelan uang parkir ayah pasien yang membawa kantong obat.
  6. `fg-curb-asphalt` (`k = 0.62`): pita aspal dan tepi trotoar beton bertekstur `stone`/`patches`, marka kuning pudar, serta ujung bangku/tas keluarga pasien yang mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Pendar papan lampu `IGD` dan tiang lampu pelataran (`night`/`cold`) kontras dengan kerucut cahaya bohlam kuning hangat tepat di depan pos kayu Pak Soleh (`warm`).
- **Ambient hidup:** Uap hangat mengepul dari gelas kertas, serangga kecil berputar pelan di sekitar bohlam pos parkir, daun pohon halaman bergoyang lembut, dan pendar halus lampu di kanopi IGD.

### Set B — Dalam & Depan Pos Parkir Kayu Pak Soleh (Babak 2a jam `02.00` menata kursi di trotoar, Babak 3 malam gerimis, rompi basah, kursi retak & laci receh tipis)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `outside-night-sky` (`k = 40`): langit malam pukul `02.00` (Babak 2a) berubah lebih gelap dan basah gerimis dini hari (Babak 3) terlihat melalui pintu dan jendela kaca pos.
  2. `distant-igd-glow` (`k = 4.2`): pendar jauh kanopi dan papan lampu `IGD` beserta siluet pohon halaman rumah sakit (`Foliage`) yang bereaksi saat `pull-back` dan `dolly-zoom`.
  3. `booth-interior-wall` (`k = 1.3`): dinding papan kayu pos (`woodV`) dan bagian bawah plester (`plaster`), jam dinding menunjuk `02.00`, tirai kain kecil di samping jendela (`fabric`), papan tarif parkir pudar, dan paku tempat rompi basah menggantung di Babak 3.
  4. `actors-booth` (`k = 1.0`): Pak Soleh menata kursi plastik merah di trotoar lalu mempersilakan ibu dan anak kecil duduk (Babak 2a); di Babak 3 ia duduk sendiri di dalam pos menatap laci kayu terbuka berisi uang receh tipis sementara di luar jendela tampak `1` kursi plastik merah retak basah oleh gerimis.
  5. `fg-booth-counter` (`k = 0.60`): tepi meja loket kayu dekat kamera (`wood`), bundel karcis parkir, gelas kertas, dan pita lantai semen pos (`patches`) mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Bohlam kuning hangat pos parkir memeluk area kursi plastik di trotoar melawan biru malam (`night` -> `warm`) pada Babak 2a; menyempit menjadi satu lampu redup di dalam pos melawan tirai gerimis dingin di luar (`night` -> `tension`) pada Babak 3.
- **Ambient hidup:** Jarum jam dinding berdetak di angka `02.00`, rintik gerimis miring di bawah cahaya lampu tiang dan tetesan air di kaca jendela (Babak 3), serta tirai kain pos berayun tipis.

### Set C — Ruang Rawat Inap Rumah Sakit (Babak 4 akhir Pak Soleh berambut putih dirawat sendirian, Babak 5a perawat muda membawa termos hangat + kilas anak kecil, Babak 5b warga datang bergantian)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `outside-morning-sky` (`k = 40`): langit pagi sejuk (`cold`/`day`) di akhir Babak 4 yang merekah menjadi langit pagi keemasan penuh (`gold`) pada Babak 5a–5b lewat jendela lebar ruang rawat.
  2. `outside-trees-yard` (`k = 5.2`): pepohonan halaman rumah sakit yang rindang (`Foliage`) bermandikan sinar matahari pagi.
  3. `ward-back-wall` (`k = 2.0`): dinding plester ruang rawat yang tenang dan bersih (`color.prop.wardWall`), jendela kaca tinggi bertirai kain krem (`fabric`), dan rel tirai pemisah kamar.
  4. `ward-bed-furniture` (`k = 1.25`): ranjang rawat bersih bersprei terang, meja nakas kayu (`wood`) tempat termos hangat diletakkan, serta kursi tamu di samping ranjang yang awalnya kosong di akhir Babak 4 lalu selalu terisi di Babak 5a–5b.
  5. `actors-ward` (`k = 1.0`): Pak Soleh berambut putih bersandar tenang di bantal ranjang (Babak 4 akhir); perawat muda berseragam putih rapi masuk membawa termos hangat dan menuang air ke gelas (Babak 5a, disertai kilas lembut dirinya saat anak kecil di kursi plastik merah depan pos parkir); lalu warga yang dulu ia bantu datang bergantian membawa buah dan duduk hangat mengisi kursi di samping ranjangnya (Babak 5b).
  6. `fg-ward-floor` (`k = 0.64`): pita lantai ubin terang memantulkan berkas cahaya pagi (`patches`), tepi kaki kursi dekat, dan keranjang buah/pot sudut mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Cahaya pagi tenang lewat jendela kamar (`cold` -> `day`) pada Babak 4 akhir yang terbuka lebar menjadi sinar pagi keemasan hangat (`gold` + `land` bloom) saat tirai dibuka dan para pengunjung memenuhi kursi di samping ranjang Pak Soleh pada Babak 5a–5b.
- **Ambient hidup:** Tirai jendela bergerak lembut diterpa angin pagi, partikel debu berkilau halus di berkas sinar matahari, uap tipis naik dari termos hangat di nakas, dan daun pohon di luar jendela bergoyang tenang.

## 4. Storybook Texture (`Texture.tsx`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, minimal 3 permukaan set mencakup `wall`, `floor`, `wood`, `fabric`).

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding gedung IGD, pagar pelataran & ruang rawat (`wall`) | `plaster` / `stucco` | Tekstur dinding plester khas bangunan rumah sakit daerah |
| Aspal parkir, trotoar beton & lantai ubin kamar (`floor`) | `patches` + `stone` | Permukaan lantai dan trotoar bertekstur halus agar tidak polos rata |
| Pos parkir kayu, meja termos, laci receh & nakas (`wood`) | `wood` / `woodV` | Serat kayu hangat pada pos malam dan perabot ruang rawat |
| Tirai jendela pos parkir, tirai ruang rawat & selimut (`fabric`) | `fabric` | Tekstur kain tenun lembut pada elemen set |
| Pohon & semak halaman rumah sakit di latar jauh | `Foliage` (`leaf`), `GrassTuft` (`grass`, `grass2`) | Vegetasi hidup yang terlihat di luar pelataran dan jendela |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, kartu lompatan waktu `15 TAHUN`, angka jam dinding `02.00`, tulisan papan `IGD`, tokoh `Figure`, dan wajah polos.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): pendar hangat bohlam kuning pos kayu Pak Soleh saat menyapa keluarga pasien dan menuang air hangat (Babak 1 sisi kanan, Babak 2a–2b).
  - `night`: biru malam dingin tanpa hitam pekat untuk pelataran depan IGD pukul `02.00`, malam gerimis saat rompi basah, kursi retak, dan laci receh tipis, serta transisi kartu `15 TAHUN` (Babak 1 pembuka, Babak 3, Babak 4 awal), dipadukan mood `night`, `cold`, dan `tension` di `Cinema.tsx`.
  - `gold`: keemasan hangat untuk pagi cerah di ruang rawat inap saat perawat muda membawa termos hangat dan warga datang bergantian mengisi kursi di samping ranjang Pak Soleh (Babak 5a–5b).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan pada `y ≈ 1344` (aman di dalam safe zone `bottom >= 320px`).
  - Kartu lompatan waktu (`15 TAHUN`) dan properti angka (`02.00`, `6`, papan `IGD`): Nunito tebal ukuran `type.size.hero` / `type.size.title` dengan aksen `color.accent.primary`.
  - Badge channel: `CoverBadge` `NEGERI DONGENG` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan dan tempo channel; cerita dialog kopi di kabin mobil, 2D datar 3 bidang tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Tumpukan kedalaman `DepthStage` 5–6 bidang dengan pelataran terbuka dan jendela ruang rawat:** Berbeda dari kabin mobil 3 bidang tertutup di `_look-reference`, seluruh set memakai 5–6 bidang berjarak `k` (0,60 hingga 40) dengan gedung IGD dan pepohonan halaman di latar jauh yang bereaksi alami terhadap `pull-back`, `dolly-zoom`, dan `land`.
  2. **Tekstur halaman buku cerita aktif (`Texture.tsx`):** Mengaktifkan `storybook-paper` (`paper: 0.4`, `line: 0.32`) pada dinding plester, trotoar batu, pos kayu, tirai ruang rawat, dan pepohonan halaman, bukan vektor datar polos tanpa tekstur.
  3. **Jangkar properti enam kursi plastik merah dan termos air panas:** Mengganti cangkir kopi dan dasbor mobil dengan motif kursi dan termos yang berevolusi di lima babak (enam kursi merah & termos di depan pos kayu -> ditata di trotoar jam `02.00` dan dituangkan untuk ibu dan anak kecil -> satu kursi retak di malam gerimis -> kursi kosong di samping ranjang rawat -> termos hangat dibawa perawat muda dan kursi samping ranjang tak pernah kosong).
  4. **Busur cahaya malam pelataran IGD hingga pagi keemasan ruang rawat:** Mengganti siklus siang-tidur-bangun dengan kontras dingin pelataran IGD malam melawan bohlam kuning pos kayu (`night`/`warm`), menyempit saat gerimis pukul tiga dini hari (`tension`), lalu merekah menjadi sinar matahari pagi keemasan (`gold`) di ruang rawat inap.

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel Negeri Dongeng (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna properti khusus Kursi Plastik Parkir IGD):** `color.prop.asphaltNight`, `color.prop.curbStone`, `color.prop.hospitalWall`, `color.prop.wardWall`, `color.prop.woodBooth`, `color.prop.woodDark`, `color.prop.woodNightstand`, `color.prop.igdSignRed`, `color.prop.barrierRed`, `color.prop.barrierWhite`, `color.prop.chairRed`, `color.prop.chairRedDark`, `color.prop.chairCrack`, `color.prop.thermosBody`, `color.prop.thermosCap`, `color.prop.paperCup`, `color.prop.steamSoft`, `color.prop.clockFace`, `color.prop.ticketPaper`, `color.prop.medicineBag`, `color.prop.coinSilver`, `color.prop.smallNote`, `color.prop.lampGlow`, `color.prop.rainDrop`, `color.prop.bedSheet`, `color.prop.blanketSoft`, `color.prop.visitorChair`, `color.prop.curtainCloth`, `color.prop.foliageGreen`, `color.prop.solehShirt`, `color.prop.solehVest`, `color.prop.solehHairGray`, `color.prop.patientShirt`, `color.prop.guardOther`, `color.prop.motherJacket`, `color.prop.fatherShirt`, `color.prop.childShirt`, `color.prop.nurseUniform`, `color.prop.darkTrousers`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3 — persetujuan pemilik)
- **Date:** 2026-12-30
