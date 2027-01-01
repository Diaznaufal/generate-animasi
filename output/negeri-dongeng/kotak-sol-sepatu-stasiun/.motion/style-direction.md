# Style Direction: Kotak Sol Sepatu Stasiun — Kotak Kaleng Kecil di Lapak Pak Maman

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
- **Why this preset:** Mengikuti identitas visual resmi channel Negeri Dongeng (`channel-defaults.json`), memadukan tokoh tanpa wajah yang hangat, tekstur halaman buku cerita pada trotoar depan stasiun, terpal biru lapak sol sepatu, dan kios beratap permanen, serta peralihan cahaya dari pagi stasiun yang hangat, sore hujan yang sunyi di bawah terpal bocor, hingga pagi keemasan saat kunci kios baru berpindah ke tangan Pak Maman.

## 2. Character, Costume & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Figure` (`motion-kit/art/Kit.tsx`) pada panggung `stage-2d` dengan artikulasi bahu, siku, pinggul, lutut, dan leher. Kepala berbentuk lingkaran polos tanpa mata, alis, hidung, mulut, atau titik; emosi disampaikan lewat postur, kemiringan kepala, gestur tangan membuka kotak perkakas kayu, menjahit cepat sol sepatu dengan jarum bengkok, menolak halus uang ongkos, mengurut jari kaku saat ragu, mengikat kotak kayu di tengah gerimis, dan menerima kunci kios baru dengan tenang. Pada bidikan lebar, posisi tangan dijaga agar tidak terbaca seperti wajah.
- **Peran tokoh, tempat, era & kostum (dicatat untuk konfirmasi Gate 3):** Seluruh cerita berlatar trotoar depan stasiun kereta di Indonesia pada **masa kini** (rentang 10 tahun terakhir hingga sekarang). Karena naskah menempatkan seluruh tokoh pada masa kini di Indonesia, semua tokoh mengenakan pakaian kerja dan pakaian harian Indonesia modern (bukan kostum adat sejarah di `costumes.ts`):
  1. **Pak Maman (tukang sol sepatu depan stasiun, Indonesia, masa kini):** kemeja kerja biru pudar lengan digulung (`color.prop.mamanShirt`), celemek kain sederhana (`color.prop.mamanApron`), dan celana panjang gelap (`color.prop.darkTrousers`) pada Babak 1–3; pada Babak 4–5 (10 tahun kemudian) rambut memutih (`color.prop.mamanHairGray`) mengenakan kemeja harian cokelat hangat sederhana (`color.prop.mamanOldShirt`) sambil menenteng kotak kayu sol tuanya.
  2. **Tukang sol lapak pertama & pelanggannya (Indonesia, masa kini, Babak 1):** kemeja harian abu-biru sederhana (`color.prop.cobblerOther`) dan pakaian pelanggan dalam palet teredam (`color.prop.customerMuted`), bekerja normal memasang papan tarif dan melayani pelanggan (digambarkan netral, tanpa mengejek).
  3. **Pelamar kerja muda (Indonesia, masa kini, Babak 2a–2b & kilas Babak 5a):** kemeja putih rapi (`color.prop.applicantShirt`) dan celana panjang gelap (`color.prop.darkTrousers`) sambil membawa map cokelat lamaran (`color.prop.brownFolder`) dan memakai sepatu pantofel yang solnya terlepas (`color.prop.leatherShoe`).
  4. **Pria berkemeja rapi & pelanggan lama (Indonesia, masa kini, Babak 5a–5b):** kemeja kerja biru muda rapi (`color.prop.youngManShirt`) membawa payung (`color.prop.umbrellaCloth`) bersama beberapa pelanggan lama dalam palet kasual hangat (`color.prop.customerWarm`, `color.prop.customerMuted`).
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Props & environment grammar:** Seluruh properti sesuai keseharian trotoar depan stasiun di Indonesia masa kini — dinding gerbang stasiun (`color.prop.stationWall`), kanopi stasiun (`color.prop.stationRoof`), ubin trotoar dan tepi beton (`color.prop.sidewalkTile`, `color.prop.curbStone`, `color.prop.asphaltRoad`), papan tarif lapak pertama (`color.prop.priceBoard`), bentangan terpal biru (`color.prop.tarpBlue`, `color.prop.tarpBlueDark`), kotak perkakas kayu sol sepatu dan bangku kayu rendah (`color.prop.woodBox`, `color.prop.woodDark`), `1` kaleng kecil berisi lem cepat dan tali cadangan (`color.prop.tinCan`, `color.prop.tinLid`), sepatu pantofel sobek (`color.prop.leatherShoe`, `color.prop.soleRubber`), benang nilon dan jarum sol bengkok/patah (`color.prop.nylonThread`, `color.prop.needleMetal`), plester jari bersih tanpa darah (`color.prop.bandage`), kotak receh tipis dan lembaran uang ongkos (`color.prop.coinBox`, `color.prop.banknote`), jam dinding stasiun `06.00` dan jam tangan `5` menit (`color.prop.clockFace`), ember penadah tetesan bocor (`color.prop.bucketPlastic`), rintik hujan (`color.prop.rainDrop`), kartu lompatan waktu `10 TAHUN`, payung (`color.prop.umbrellaCloth`), kios sol kecil beratap permanen (`color.prop.kioskWall`, `color.prop.kioskRoof`, `color.prop.kioskShutter`), serta kunci kios baru (`color.prop.brassKey`). Semua warna berasal dari `.motion/style-tokens.json` (`tokens`, `lightStates`, `projectExtensions`); tidak ada hex hardcoded di komponen adegan.

## 3. Depth Stack (`stage-2d` + `DepthStage.tsx` & `Cinema.tsx`)

Panggung memakai `stage-2d` berlapis kedalaman dengan skala `k` (`motion-kit/cinema/DepthStage.tsx`: `k = 1` bidang tokoh, `k > 1` semakin jauh, `k < 1` semakin dekat / foreground). Setiap set memiliki 5–6 bidang kedalaman dengan bukaan nyata (pelataran gerbang stasiun terbuka, kolong terpal biru yang menghadap jalan dan jam stasiun, serta jalan samping pintu keluar stasiun di depan kios beratap permanen) agar latar jauh bergerak alami saat kamera melakukan `pull-back`, `dolly-zoom`, `crane`, dan `land`, serta sepertiga bawah 9:16 selalu terisi bidang foreground di luar pita caption (`y ≈ 1344`) dan zona kartu.

### Set A — Trotoar Depan Stasiun Pagi Hari & Dua Lapak Berdampingan (Babak 1 pembuka kontras dua lapak)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `outside-morning-sky` (`k = 40`): langit pagi sejuk (`day`) dengan awan tipis dan cahaya matahari rendah.
  2. `station-gate-far` (`k = 5.0`): kanopi gerbang stasiun kereta, siluet kereta komuter di kejauhan, jam besar stasiun, dan tajuk pepohonan tepi stasiun (`Foliage`).
  3. `station-wall-pillars` (`k = 2.0`): dinding gerbang dan pagar beton stasiun berplester (`plaster`/`stucco`) serta tiang lampu trotoar.
  4. `two-stalls-mid` (`k = 1.25`): lapak pertama di kiri dengan papan tarif rapi (`wood`) dan meja kerja normal; lapak Pak Maman di kanan di bawah terpal biru (`fabric`) dengan kotak perkakas kayu (`wood`) dan `1` kaleng kecil cadangan lem serta tali sepatu.
  5. `actors-sidewalk` (`k = 1.0`): tukang sol lapak pertama melayani pelanggan di kiri; Pak Maman di kanan merapikan kotak perkakas kayu dan kaleng cadangan.
  6. `fg-sidewalk-curb` (`k = 0.62`): pita ubin trotoar dan tepi beton bertekstur `stone`/`patches`, rumpun rumput tepi pot (`GrassTuft`), serta ujung bangku kayu rendah mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Cahaya matahari pagi miring di gerbang stasiun (`day`) berpadu pendar hangat di sudut lapak Pak Maman (`warm`).
- **Ambient hidup:** Daun pohon tepi stasiun bergoyang pelan, siluet kereta komuter melintas halus di kejauhan, dan partikel debu pagi melayang lembut.

### Set B — Kolong Terpal Biru Lapak Pak Maman (Babak 2a jam `06.00` buka kotak kayu & sambut pelamar kerja, Babak 2b jahit cepat sepatu pantofel, tolak halus uang ongkos, jari berplester & kotak receh tipis, Babak 3 sore hujan terpal bocor, `1` jarum patah & mengurut jari kaku, Babak 4 akhir gerimis mengemasi kotak kayu)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `outside-station-street` (`k = 40`): langit pagi cerah (Babak 2a–2b) berubah menjadi langit sore hujan biru dingin (Babak 3) lalu langit pagi gerimis tenang (Babak 4 akhir), terlihat nyata di balik tepi terpal terbuka.
  2. `station-clock-trees` (`k = 4.5`): bangunan gerbang stasiun di seberang jalan dengan jam dinding menunjuk `06.00` (Babak 2a), pepohonan tepi jalan (`Foliage`), dan lampu jalan yang menyala di sore hujan (Babak 3).
  3. `tarp-canopy-frame` (`k = 1.3`): rangka kayu/bambu penyangga (`wood`/`woodV`), pagar dinding beton belakang (`plaster`), dan bentangan terpal biru bertekstur kain (`fabric`) yang meneteskan air hujan bocor ke ember (Babak 3).
  4. `actors-workbench` (`k = 1.0`): Pak Maman membuka kotak kayu sol dan mempersilakan pelamar kerja muda berkemeja putih bermap cokelat duduk di bangku kayu rendah (Babak 2a); tangan Pak Maman menjahit cepat sol sepatu pantofel dan menolak halus lembaran uang ongkos dengan jari berplester serta kotak receh tipis (Babak 2b); pada Babak 3, Pak Maman duduk sendiri di bawah satu bohlam redup mengurut jarinya yang kaku di samping `1` jarum sol patah; pada Babak 4 akhir, Pak Maman berambut putih menutup dan mengikat kotak perkakas kayunya di tengah gerimis.
  5. `fg-sidewalk-tools` (`k = 0.60`): pita lantai trotoar dan alas tikar lapak (`patches`/`stone`/`fabric`), ember penadah tetesan bocor (Babak 3), serta gulungan benang di sudut depan mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Sinar pagi hangat masuk dari samping terpal (`warm` -> `cold` saat fokus kotak receh tipis); menyempit menjadi satu bohlam kecil redup melawan hujan sore biru dingin di Babak 3 (`night` -> `tension`); lalu cahaya pagi gerimis yang mulai reda di Babak 4 akhir (`cold` -> `day`).
- **Ambient hidup:** Detak jarum jam stasiun `06.00` (Babak 2a), rintik hujan miring dan riak tetesan di ember plastik (Babak 3–4), ujung terpal bergerak pelan tertiup angin, dan debu tipis di sekitar bohlam.

### Set C — Samping Pintu Keluar Stasiun & Kios Sol Kecil Beratap Permanen (Babak 5a pria berkemeja rapi membawa payung + kilas `5` menit sebelum wawancara, Babak 5b dituntun bersama pelanggan lama & kunci kios baru berpindah ke tangannya)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `outside-golden-sky` (`k = 40`): langit pagi seusai gerimis (`day`) yang merekah menjadi langit pagi keemasan penuh (`gold`).
  2. `station-exit-trees` (`k = 5.2`): kanopi pintu keluar stasiun dan pepohonan rindang berkilau oleh cahaya pagi (`Foliage`).
  3. `permanent-kiosk-facade` (`k = 1.6`): fasad kios sol kecil beratap permanen berdinding plester hangat (`plaster`/`stucco`), atap genteng kuat, meja kerja kayu bersih di balik jendela kios (`wood`), serta tirai kain kecil (`fabric`).
  4. `actors-kiosk-handover` (`k = 1.0`): pria muda berkemeja kerja rapi berhenti memayungi Pak Maman dan ikut memegang kotak kayunya disertai kilas lembut jam tangan `5` menit saat sepatunya dulu dijahit (Babak 5a); lalu ia menuntun Pak Maman bersama para pelanggan lama ke depan kios beratap permanen dan menyerahkan kunci kios baru ke tangan Pak Maman (Babak 5b).
  5. `fg-wet-paving-warm` (`k = 0.64`): pita trotoar basah seusai hujan memantulkan sinar pagi keemasan (`patches`/`stone`), rumpun rumput tepi pot (`GrassTuft`), dan tepi payung/kotak kayu mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Cahaya pagi tenang selepas gerimis (`day`) yang terbuka menjadi berkas sinar matahari pagi keemasan (`gold` + `land` bloom) menerangi atap kios baru dan kunci kios di tangan Pak Maman.
- **Ambient hidup:** Daun pohon bergoyang pelan selepas hujan, partikel cahaya pagi berkilau lembut, dan sisa tetes air menetes tenang dari tepi atap kios.

## 4. Storybook Texture (`Texture.tsx`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, minimal 3 permukaan set mencakup `wall`, `floor`, `wood`, `fabric`).

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding gerbang stasiun, pagar beton & dinding kios baru (`wall`) | `plaster` / `stucco` | Tekstur dinding plester hangat pada stasiun dan kios permanen |
| Ubin trotoar depan stasiun, tepi beton & paving depan kios (`floor`) | `patches` + `stone` | Permukaan trotoar dan lantai bertekstur agar tidak polos rata |
| Kotak perkakas kayu sol, bangku rendah, papan tarif & meja kios (`wood`) | `wood` / `woodV` | Serat kayu hangat pada perkakas sol sepatu dan interior kios |
| Terpal biru lapak, alas kain lapak & tirai jendela kios (`fabric`) | `fabric` | Tekstur kain/anyaman lembut pada peneduh lapak dan tirai kios |
| Pohon tepi stasiun & rumput tepi pot depan kios | `Foliage` (`leaf`), `GrassTuft` (`grass`, `grass2`) | Vegetasi hidup yang terlihat di latar stasiun dan tepi trotoar |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, kartu lompatan waktu `10 TAHUN`, angka jam stasiun `06.00`, angka jam tangan `5` menit, papan angka/label tarif, tokoh `Figure`, dan wajah polos.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): cahaya pagi hangat di trotoar stasiun dan kolong terpal biru saat Pak Maman membuka kotak kayu dan menjahit sepatu pelamar kerja (Babak 1 sisi kanan, Babak 2a–2b).
  - `night`: biru dingin tanpa hitam pekat untuk sore hujan saat terpal biru bocor, `1` jarum sol patah, dan transisi awal lompatan waktu `10 TAHUN` (Babak 3, Babak 4 awal), dipadukan mood `night`, `cold`, dan `tension` di `Cinema.tsx`.
  - `gold`: keemasan hangat untuk pagi cerah seusai gerimis di samping pintu keluar stasiun saat pria berkemeja rapi dan pelanggan lama menyerahkan kunci kios baru ke tangan Pak Maman (Babak 5a–5b).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan pada `y ≈ 1344` (aman di dalam safe zone `bottom >= 320px`).
  - Kartu lompatan waktu (`10 TAHUN`) dan properti angka (`06.00`, `1`, `5`): Nunito tebal ukuran `type.size.hero` / `type.size.title` dengan aksen `color.accent.primary`.
  - Badge channel: `CoverBadge` `NEGERI DONGENG` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan dan tempo channel; cerita dialog kopi di kabin mobil, 2D datar 3 bidang tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Tumpukan kedalaman `DepthStage` 5–6 bidang di ruang terbuka trotoar stasiun, kolong terpal, dan kios baru:** Berbeda dari kabin mobil 3 bidang tertutup di `_look-reference`, seluruh set memakai 5–6 bidang berjarak `k` (0,60 hingga 40) dengan gerbang stasiun, jam dinding, pepohonan jalan, dan fasad kios beratap permanen yang bereaksi alami terhadap `pull-back`, `dolly-zoom`, dan `land`.
  2. **Tekstur halaman buku cerita aktif (`Texture.tsx`):** Mengaktifkan `storybook-paper` (`paper: 0.4`, `line: 0.32`) pada dinding stasiun, trotoar, kotak kayu perkakas, terpal biru, tirai kios, dan pepohonan tepi jalan, bukan vektor datar polos tanpa tekstur.
  3. **Jangkar properti kotak kayu sol, satu kaleng cadangan, jarum patah, dan kunci kios baru:** Mengganti cangkir kopi dan dasbor mobil dengan perjalanan benda kerja Pak Maman di lima babak (papan tarif vs kaleng cadangan -> kotak kayu dibuka jam `06.00` & sol pantofel dijahit -> terpal bocor & `1` jarum patah -> kotak kayu diikat saat gerimis -> payung terbuka & kunci kios baru berpindah ke tangannya).
  4. **Busur cahaya pagi stasiun menuju sore hujan terpal bocor hingga pagi keemasan kios baru:** Mengganti siklus siang-tidur-bangun dengan kontras pagi hangat lapak (`day`/`warm`), sore hujan biru dingin di bawah satu bohlam redup (`night`/`tension`), lalu pagi keemasan selepas hujan di depan kios beratap permanen (`gold`).

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel Negeri Dongeng (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna properti khusus Kotak Sol Sepatu Stasiun):** `color.prop.stationWall`, `color.prop.stationRoof`, `color.prop.sidewalkTile`, `color.prop.curbStone`, `color.prop.asphaltRoad`, `color.prop.kioskWall`, `color.prop.kioskRoof`, `color.prop.kioskShutter`, `color.prop.foliageGreen`, `color.prop.tarpBlue`, `color.prop.tarpBlueDark`, `color.prop.woodBox`, `color.prop.woodDark`, `color.prop.priceBoard`, `color.prop.tinCan`, `color.prop.tinLid`, `color.prop.leatherShoe`, `color.prop.soleRubber`, `color.prop.nylonThread`, `color.prop.needleMetal`, `color.prop.bandage`, `color.prop.coinBox`, `color.prop.banknote`, `color.prop.brownFolder`, `color.prop.clockFace`, `color.prop.bucketPlastic`, `color.prop.umbrellaCloth`, `color.prop.brassKey`, `color.prop.lampGlow`, `color.prop.rainDrop`, `color.prop.mamanShirt`, `color.prop.mamanApron`, `color.prop.mamanOldShirt`, `color.prop.mamanHairGray`, `color.prop.cobblerOther`, `color.prop.applicantShirt`, `color.prop.youngManShirt`, `color.prop.customerWarm`, `color.prop.customerMuted`, `color.prop.darkTrousers`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3 — persetujuan pemilik)
- **Date:** 2026-12-31
