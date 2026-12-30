# Style Direction: Kacamata Loket Kelurahan — Dua Kacamata Baca di Meja Pak Haris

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
- **Why this preset:** Mengikuti identitas visual resmi channel Negeri Dongeng (`channel-defaults.json`), memadukan tokoh tanpa wajah yang hangat, tekstur halaman buku cerita pada dinding kantor kelurahan, meja kayu loket, dan tirai jendela, serta peralihan cahaya pagi sibuk, sore sepi yang redup, hingga pagi keemasan di ruang layanan baru saat kotak "Kacamata Loket Pak Haris" hadir di tiap meja.

## 2. Character, Costume & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Figure` (`motion-kit/art/Kit.tsx`) pada panggung `stage-2d` dengan artikulasi bahu, siku, pinggul, lutut, dan leher. Kepala berbentuk lingkaran polos tanpa mata, alis, hidung, mulut, atau titik; emosi disampaikan lewat postur, kemiringan kepala, gestur tangan menunjuk formulir atau menyodorkan kacamata, jarak antartokoh, dan arah cahaya. Pada bidikan lebar, posisi tangan dijaga agar tidak terbaca seperti wajah.
- **Peran tokoh, tempat, era & kostum (dicatat untuk konfirmasi Gate 3):** Seluruh cerita berlatar kantor kelurahan di Indonesia pada **masa kini** (rentang 15 tahun terakhir hingga sekarang). Karena naskah menempatkan seluruh tokoh pada masa kini di Indonesia, semua tokoh mengenakan pakaian kerja dan pakaian harian Indonesia modern (bukan kostum adat sejarah di `costumes.ts`):
  1. **Pak Haris (petugas honorer loket kelurahan, Indonesia, masa kini):** kemeja dinas khaki sederhana (`color.prop.harisUniform`) dan celana gelap (`color.prop.darkTrousers`) di Babak 1–3; pada Babak 4–5 (15 tahun kemudian) rambut memutih (`color.prop.harisHairGray`) mengenakan kemeja kasual rapi (`color.prop.harisRetired`) saat datang sebagai warga pensiunan.
  2. **Petugas loket pertama (petugas kelurahan, Indonesia, masa kini, Babak 1):** kemeja kerja abu-biru rapi (`color.prop.clerkOther`) bekerja cepat menggeser formulir kosong di loket sebelah (digambarkan netral dan profesional, bukan mengejek).
  3. **Ibu sepuh & anak kecil (warga kelurahan, Indonesia, masa kini, Babak 2a–2b & kilas Babak 5a):** baju harian hangat (`color.prop.elderShirt`), selendang/kerudung sederhana (`color.prop.elderScarf`), membawa map kertas; di sisinya anak kecil mengenakan baju kaus hangat (`color.prop.childShirt`).
  4. **Petugas loket muda (petugas kelurahan baru, Indonesia, masa kini, Babak 5a–5b):** seragam pelayanan biru-abu bersih (`color.prop.youngClerk`) dan celana gelap (`color.prop.darkTrousers`), tersenyum menyodorkan kacamata dari kotak kaca kepada Pak Haris.
  5. **Warga antrean (warga kelurahan, Indonesia, masa kini, Babak 2b & 5b):** pakaian harian Indonesia sederhana yang beragam dalam palet teredam agar fokus tetap pada Pak Haris dan loketnya.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Props & environment grammar:** Seluruh properti sesuai keseharian kantor kelurahan Indonesia masa kini — sekat kaca loket (`color.prop.glassPane`, `color.prop.glassShine`) dengan celah bawah di atas meja kayu (`color.prop.woodCounter`, `color.prop.woodDark`), dua pasang kacamata baca (`color.prop.glassesFrame`, `color.prop.glassesFrameWarm`, `color.prop.glassesLens`) lalu versi gagang retak terlilit selotip (`color.prop.tapeFix`), gelas wadah pulpen (`color.prop.penCup`) berisi pulpen biru (`color.prop.penBlue`), formulir kertas tipis (`color.prop.paperForm`), tumpukan berkas (`color.prop.paperStack`), stempel merah (`color.prop.stampRed`), jam dinding menunjuk `07.00`, uang receh fotokopi (`color.prop.coinSilver`), mesin fotokopi sudut (`color.prop.photocopier`), kotak makan siang tertutup (`color.prop.lunchBox`), amplop honor tipis (`color.prop.envelopeBrown`), kartu lompatan waktu `15 TAHUN`, serta kotak kaca kacamata berplakat emas "Kacamata Loket Pak Haris" (`color.prop.labelGold`) di atas meja kayu baru (`color.prop.woodNew`). Semua warna berasal dari `.motion/style-tokens.json` (`tokens`, `lightStates`, `projectExtensions`); tidak ada hex hardcoded di komponen adegan.

## 3. Depth Stack (`stage-2d` + `DepthStage.tsx` & `Cinema.tsx`)

Panggung memakai `stage-2d` berlapis kedalaman dengan skala `k` (`motion-kit/cinema/DepthStage.tsx`: `k = 1` bidang tokoh, `k > 1` semakin jauh, `k < 1` semakin dekat / foreground). Setiap set memiliki 5–6 bidang kedalaman dengan bukaan nyata (jendela kantor kelurahan menghadap halaman berpohon, kaca sekat loket transparan, dan pintu ruang pelayanan) agar latar jauh bergerak alami saat kamera melakukan `pull-back`, `dolly-zoom`, `crane`, dan `land`, serta sepertiga bawah 9:16 selalu terisi bidang foreground di luar pita caption (`y ≈ 1344`) dan zona kartu.

### Set A — Ruang Pelayanan & Dua Loket Kelurahan Lama (Babak 1 pembuka, Babak 2b antrean & fotokopi)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `outside-sky` (`k = 40`): langit pagi cerah (Babak 1) bergeser ke siang redup sejuk (Babak 2b) terlihat melalui jendela lebar ruang pelayanan.
  2. `outside-yard-trees` (`k = 5.0`): siluet atap gerbang dan pepohonan hijau halaman kelurahan (`Foliage`) di luar jendela.
  3. `interior-back-wall` (`k = 2.0`): dinding plester kantor kelurahan lama (`color.prop.wallOld`), papan nomor loket `LOKET 1` dan `LOKET 2`, tirai kain jendela (`fabric`), serta mesin fotokopi di sudut ruang.
  4. `loket-counters` (`k = 1.25`): dua meja kayu loket bersekat kaca — loket kiri penuh tumpukan formulir kosong dan stempel, loket kanan Pak Haris memajang `2` pasang kacamata baca dan gelas pulpen biru di depan celah kaca.
  5. `actors` (`k = 1.0`): petugas loket pertama menggeser formulir cepat di kiri, Pak Haris membungkuk menuntun ibu sepuh mengisi formulir bersama anak kecil dan membayar fotokopi di kanan, disusul barisan antrean warga panjang sementara kotak bekal makan siang tetap tertutup di sudut meja.
  6. `fg-waiting-bench` (`k = 0.62`): sandaran kursi tunggu ruang pelayanan (`color.prop.benchSeat`), tas/map plastik warga, dan pita lantai keramik bertekstur `patches` yang mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Sinar matahari pagi masuk miring lewat jendela ruang pelayanan (`day`), ditambah lampu gantung/meja di atas loket Pak Haris; meredup sejuk (`cold`) saat jam makan siang lewat.
- **Ambient hidup:** Partikel debu melayang di berkas cahaya jendela pagi, tirai kain berayun tipis, dan daun pohon di luar jendela bergoyang pelan.

### Set B — Bilik Meja Loket Pak Haris (Babak 2a jam `07.00` mengelap kacamata & menyodorkan ke ibu sepuh, Babak 3 keraguan sunyi sore sepi)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `outside-sky` (`k = 40`): langit pagi hangat jam `07.00` (Babak 2a) berubah menjadi langit senja biru gelap (Babak 3) di balik jendela kantor.
  2. `outside-trees` (`k = 4.2`): siluet pohon halaman dan tiang teras kantor di luar jendela (bereaksi saat `pull-back` dan `dolly-zoom`).
  3. `booth-wall-clock` (`k = 1.3`): dinding plester bilik loket, jam dinding menunjuk `07.00` (Babak 2a) lalu sore sepi (Babak 3), jendela bertirai kain, dan rak map kayu.
  4. `actors-desk` (`k = 1.0`): Pak Haris mengelap `2` kacamata baca lalu menyodorkan satu lewat celah kaca kepada ibu sepuh (Babak 2a); di Babak 3 ia duduk sendiri menatap tumpukan berkas tinggi, kacamata gagang retak terlilit selotip, dan amplop honor tipis di bawah lampu meja redup.
  5. `fg-desk-edge` (`k = 0.60`): tepi meja loket kayu dekat kamera (`wood`), kain lap kacamata (`fabric`), formulir terlipat, dan lantai ubin dekat mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Cahaya pagi keemasan lembut dari jendela pada jam `07.00` (`warm` -> `day`) pada Babak 2a; menyempit menjadi satu kerucut lampu meja redup melawan biru senja dingin (`night` -> `tension`) pada Babak 3.
- **Ambient hidup:** Jarum jam dinding berdetak, kilau halus lensa kacamata saat dilap, tirai jendela bergerak pelan, dan debu lembut di sorot lampu meja sore (Babak 3).

### Set C — Ruang Pelayanan Gedung Kelurahan Baru (Babak 4 akhir kedatangan Pak Haris, Babak 5a–5b pengakuan & payoff)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `outside-sky` (`k = 40`): langit pagi cerah beranjak keemasan penuh (`day` -> `gold`) melalui deretan jendela kaca lebar gedung baru.
  2. `outside-yard` (`k = 5.2`): pepohonan halaman kelurahan yang kini lebih rindang (`Foliage`) bermandikan sinar pagi keemasan.
  3. `new-hall-wall` (`k = 2.0`): dinding plester bersih terang (`color.prop.wallNew`), deretan papan nomor loket `1`, `2`, `3`, dan jendela tinggi bertirai tipis.
  4. `new-counters` (`k = 1.25`): deretan meja loket kayu baru yang rapi (`color.prop.woodNew`), masing-masing dilengkapi kotak kaca kecil berplakat emas "Kacamata Loket Pak Haris" berisi kacamata baca.
  5. `actors-new` (`k = 1.0`): Pak Haris berambut putih berdiri sebagai warga biasa menyipitkan mata menatap formulir (Babak 4 akhir), petugas loket muda tersenyum menyodorkan kacamata dari kotak kaca (Babak 5a, disertai kilas halus anak kecil dan ibunya di loket lama), lalu Pak Haris memakai kacamata itu dengan hangat di tengah ruang pelayanan yang terang (Babak 5b).
  6. `fg-new-floor` (`k = 0.64`): pita lantai ruang pelayanan yang memantulkan sinar pagi (`patches`), tepi bangku tunggu rapi, dan pot tanaman sudut mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Sinar pagi cerah masuk lewat jendela besar (`day`) yang merekah menjadi cahaya pagi keemasan penuh (`gold` + `land` bloom) memantul pada kotak-kotak kaca kacamata di sepanjang deretan loket pada Babak 5b.
- **Ambient hidup:** Sinar matahari pagi menembus jendela lebar, partikel debu pagi berkilau lembut, kilau kaca kotak kacamata, dan gerak samar warga tertib di ruang tunggu.

## 4. Storybook Texture (`Texture.tsx`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, minimal 3 permukaan set mencakup `wall`, `floor`, `wood`, `fabric`).

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding ruang pelayanan & bilik kelurahan (`wall`) | `plaster` / `stucco` | Tekstur dinding plester hangat khas kantor kelurahan Indonesia |
| Lantai ubin/keramik ruang tunggu & bilik loket (`floor`) | `patches` + `stone` | Permukaan lantai bertekstur halus agar tidak polos rata |
| Meja loket, kusen kaca, rak map & bangku kayu (`wood`) | `wood` / `woodV` | Serat kayu hangat pada meja loket lama dan baru |
| Tirai jendela kantor & kain lap kacamata (`fabric`) | `fabric` | Tekstur tenun kain halus pada elemen set |
| Pohon & semak halaman kelurahan di luar jendela | `Foliage` (`leaf`), `GrassTuft` (`grass`, `grass2`) | Vegetasi hidup yang terlihat melalui bukaan jendela |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, kartu lompatan waktu `15 TAHUN`, angka jam dinding `07.00`, label plakat "Kacamata Loket Pak Haris", tokoh `Figure`, dan wajah polos.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): cahaya pagi hangat ruang pelayanan kelurahan dan bilik loket jam `07.00` (Babak 1, Babak 2a, Babak 2b awal).
  - `night`: biru sejuk hingga sore temaram tanpa hitam pekat untuk jam makan siang terlewat, momen keraguan sunyi di depan berkas menumpuk, kacamata retak, dan amplop honor tipis, serta transisi kartu `15 TAHUN` (Babak 2b akhir, Babak 3, Babak 4 awal), dipadukan mood `cold`, `night`, dan `tension` di `Cinema.tsx`.
  - `gold`: keemasan hangat untuk pagi cerah di gedung kelurahan baru saat petugas muda menyerahkan kacamata dan kamera melebar memperlihatkan kotak "Kacamata Loket Pak Haris" di tiap meja (Babak 5a–5b).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan pada `y ≈ 1344` (aman di dalam safe zone `bottom >= 320px`).
  - Kartu lompatan waktu (`15 TAHUN`) dan properti angka (`07.00`, `2`, nomor loket `1`/`2`): Nunito tebal ukuran `type.size.hero` / `type.size.title` dengan aksen `color.accent.primary`.
  - Badge channel: `CoverBadge` `NEGERI DONGENG` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan dan tempo channel; cerita dialog kopi di kabin mobil, 2D datar 3 bidang tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Tumpukan kedalaman `DepthStage` 5–6 bidang dengan jendela ruang pelayanan nyata:** Berbeda dari kabin mobil 3 bidang tertutup di `_look-reference`, seluruh set kantor kelurahan memakai 5–6 bidang berjarak `k` (0,60 hingga 40) dengan bukaan jendela halaman berpohon dan kaca loket transparan yang bereaksi alami saat kamera melakukan `pull-back`, `dolly-zoom`, dan `land`.
  2. **Tekstur halaman buku cerita aktif (`Texture.tsx`):** Mengaktifkan `storybook-paper` (`paper: 0.4`, `line: 0.32`) pada dinding plester kantor kelurahan, lantai ubin, meja kayu loket, tirai jendela, dan pepohonan halaman, bukan vektor datar polos tanpa tekstur.
  3. **Jangkar properti dua pasang kacamata baca dan kotak kaca:** Mengganti cangkir kopi dan dasbor mobil dengan sepasang kacamata baca yang berevolusi di lima babak (dua kacamata di depan kaca loket -> dilap jam `07.00` dan dipinjamkan ke ibu sepuh -> gagang retak terlilit selotip di samping amplop honor tipis -> Pak Haris sepuh datang tanpa kacamata -> kotak kaca "Kacamata Loket Pak Haris" hadir di tiap meja).
  4. **Busur cahaya pagi ruang pelayanan hingga sore kantor sepi dan pagi keemasan gedung baru:** Mengganti siklus siang-tidur-bangun dengan kontras cahaya pagi loket (`day`/`warm`), meredup sejuk saat antrean panjang melewati jam makan (`cold`), lampu meja redup di sore kantor kosong (`night`/`tension`), lalu sinar pagi keemasan penuh (`gold`) yang memantul di deretan kotak kaca kacamata pada gedung baru.

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel Negeri Dongeng (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna properti khusus Kacamata Loket Kelurahan):** `color.prop.wallOld`, `color.prop.wallNew`, `color.prop.woodCounter`, `color.prop.woodDark`, `color.prop.woodNew`, `color.prop.glassPane`, `color.prop.glassShine`, `color.prop.tileFloor`, `color.prop.benchSeat`, `color.prop.glassesFrame`, `color.prop.glassesFrameWarm`, `color.prop.glassesLens`, `color.prop.tapeFix`, `color.prop.paperForm`, `color.prop.paperStack`, `color.prop.penCup`, `color.prop.penBlue`, `color.prop.stampRed`, `color.prop.envelopeBrown`, `color.prop.coinSilver`, `color.prop.lunchBox`, `color.prop.photocopier`, `color.prop.labelGold`, `color.prop.lampGlow`, `color.prop.curtainCloth`, `color.prop.foliageGreen`, `color.prop.harisUniform`, `color.prop.harisRetired`, `color.prop.harisHairGray`, `color.prop.clerkOther`, `color.prop.youngClerk`, `color.prop.elderShirt`, `color.prop.elderScarf`, `color.prop.childShirt`, `color.prop.darkTrousers`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3 — persetujuan pemilik)
- **Date:** 2026-12-30
