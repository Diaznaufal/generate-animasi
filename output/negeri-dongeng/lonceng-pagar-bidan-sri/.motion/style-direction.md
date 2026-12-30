# Style Direction: Lonceng Pagar Bidan Sri — Tali Kuningan di Depan Rumah Ujung Desa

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
- **Why this preset:** Mengikuti identitas visual resmi channel Negeri Dongeng (`channel-defaults.json`), memadukan tokoh tanpa wajah yang hangat, tekstur halaman buku cerita pada rumah kayu desa dan pagar kampung, serta peralihan cahaya malam hujan, fajar dingin, ruang kerja redup, hingga pagi keemasan saat anak-anak desa kembali membenahi teras dan menggantung lonceng kuningan baru.

## 2. Character, Costume & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Figure` (`motion-kit/art/Kit.tsx`) pada panggung `stage-2d` dengan artikulasi bahu, siku, pinggul, lutut, dan leher. Kepala berbentuk lingkaran polos tanpa mata, alis, hidung, mulut, atau titik; emosi disampaikan lewat postur, kemiringan kepala, gestur tangan, jarak antartokoh, dan arah cahaya. Pada bidikan lebar, posisi tangan dijaga agar tidak terbaca seperti wajah.
- **Peran tokoh, tempat, era & kostum (dicatat untuk konfirmasi Gate 3):** Seluruh cerita berlatar desa pinggir bukit Indonesia pada **masa kini** (rentang 20 tahun terakhir hingga sekarang). Karena naskah menempatkan seluruh tokoh pada masa kini di Indonesia, semua tokoh mengenakan pakaian kerja dan pakaian harian desa Indonesia modern (bukan kostum adat sejarah di `costumes.ts`):
  1. **Bidan Sri (bidan desa, Indonesia, masa kini):** baju dinas bidan berwarna putih krem bersih (`color.prop.bidanCoat`), bawahan gelap (`color.prop.darkTrousers`), dan selendang/kerudung biru lembut (`color.prop.bidanScarf`) saat jaga malam dan melayani warga; pada Babak 4–5 (20 tahun kemudian) rambut/tampilan menua memutih (`color.prop.sriHairGray`) dengan bahu sedikit melengkung duduk di teras tua, lalu berdiri hangat saat anak-anak desa kembali di pagi hari.
  2. **Ayah / warga malam hujan (warga desa, Indonesia, masa kini, Babak 2a):** jaket kain gelap (`color.prop.villagerJacket`) dan sarung/celana sederhana saat berdiri di luar pagar kayu menarik tali lonceng di bawah rintik hujan.
  3. **Ibu warga desa fajar (warga desa, Indonesia, masa kini, Babak 2b):** baju rumah sederhana warna hangat (`color.prop.motherShirt`) saat menyerahkan keranjang berisi `3` telur dan singkong di pintu rumah kayu sederhana.
  4. **Anak-anak desa yang kini dewasa (dokter muda, perawat, tukang/warga desa, Indonesia, masa kini, Babak 5):** jas putih dokter (`color.prop.doctorCoat`), seragam kerja biru lembut (`color.prop.nurseShirt`), dan kaus kerja cokelat hangat (`color.prop.carpenterShirt`) saat datang beramai-ramai membawa papan kayu, tas kulit medis baru, dan menggantung lonceng kuningan baru.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Props & environment grammar:** Seluruh properti sesuai keseharian desa Indonesia masa kini — deretan pagar kayu warga gelap bergembok besi (`color.prop.padlockIron`), pagar kayu rumah Bidan Sri (`color.prop.woodWarm`, `color.prop.woodDark`), lonceng kuningan mengilap (`color.prop.brassBell`, `color.prop.brassShine`) dan lonceng berkarat 20 tahun kemudian (`color.prop.brassRust`), tali rami menjuntai ke jalan (`color.prop.hempRope`), bohlam kuning teras (`color.prop.lampGlow`), jam dinding `02.00`, tas kulit medis cokelat tua (`color.prop.leatherBag`) lalu versi sobek dan tas kulit baru (`color.prop.leatherNew`), keranjang anyaman (`color.prop.basketWeave`) berisi `3` butir telur (`color.prop.eggShell`) dan singkong (`color.prop.cassavaBrown`), botol obat & kapas (`color.prop.medicineBottle`, `color.prop.cottonWhite`), laci uang tipis (`color.prop.banknoteMuted`), kartu lompatan waktu `20 TAHUN`, serta papan kayu baru (`color.prop.woodNew`). Semua warna berasal dari `.motion/style-tokens.json` (`tokens`, `lightStates`, `projectExtensions`); tidak ada hex hardcoded di komponen adegan.

## 3. Depth Stack (`stage-2d` + `DepthStage.tsx` & `Cinema.tsx`)

Panggung memakai `stage-2d` berlapis kedalaman dengan skala `k` (`motion-kit/cinema/DepthStage.tsx`: `k = 1` bidang tokoh, `k > 1` semakin jauh, `k < 1` semakin dekat / foreground). Setiap set memiliki 5–6 bidang kedalaman dengan bukaan nyata (jalan desa memanjang, gerbang pagar kayu, pintu rumah dan jendela kaca terbuka) agar latar jauh terlihat bergerak saat kamera melakukan `pull-back`, `dolly-zoom`, `crane`, dan `land`, serta sepertiga bawah 9:16 selalu terisi bidang foreground di luar pita caption (`y ≈ 1344`) dan zona kartu.

### Set A — Jalan Desa, Deretan Pagar & Teras Rumah Bidan Sri (Babak 1 pembuka, Babak 2a keluar hujan, Babak 4 teras tua, Babak 5a–5b kedatangan & payoff)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `sky` (`k = 40`): langit malam desa biru tua tanpa hitam pekat (Babak 1 & 2a), langit sore kelabu dingin 20 tahun kemudian (Babak 4), hingga langit pagi keemasan (Babak 5a–5b) dengan awan lembut melintas.
  2. `far-hills-roofs` (`k = 5.5`): siluet bukit ujung desa, pepohonan jauh, dan atap rumah warga yang lampunya padam di malam hari.
  3. `mid-neighbor-fences` (`k = 2.2`): barisan pagar kayu rumah tetangga yang gelap dan tergembok besi di sisi kiri jalan desa dengan dinding plester dan semak pinggir jalan.
  4. `bidan-house-gate` (`k = 1.25`): rumah kayu sederhana dan teras Bidan Sri berlampu bohlam kuning, tiang pagar kayu kanan tempat lonceng kuningan bertali rami menggantung ke luar jalan (mengilap di Babak 1–2, lapuk dan berkarat di Babak 4, dibenahi dengan papan kayu baru dan lonceng kuningan mengilap di Babak 5).
  5. `actors` (`k = 1.0`): ayah warga desa menarik tali lonceng di bawah hujan sementara Bidan Sri melangkah keluar menyandang tas kulit medis (Babak 2a), Bidan Sri berambut putih duduk sunyi di kursi kayu teras tua (Babak 4), lalu barisan anak desa yang kini dewasa datang mengangkat papan kayu, menyerahkan tas baru, dan memasang lonceng kuningan baru di pagar bersama Bidan Sri (Babak 5a–5b).
  6. `fg-village-road` (`k = 0.64`): tepi jalan tanah berbatu desa, rumput pinggir parit (`GrassTuft`), semak rendah (`Foliage`), dan pot kayu teras dekat kamera yang mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Kontras jalan desa malam dingin (`night`/`cold`) melawan kerucut cahaya hangat bohlam kuning di teras Bidan Sri (`warm`); meredup dingin di sore tua (Babak 4); lalu cahaya matahari pagi keemasan penuh (`gold` + `land` bloom) menerobos pepohonan desa dan memantul di lonceng kuningan baru pada Babak 5.
- **Ambient hidup:** Rintik hujan miring dan genangan berkilau di malam hari (Babak 1–2a), ayunan halus tali dan lonceng kuningan tertiup angin, daun semak bergoyang pelan, serta debu pagi berkilau dalam sorot matahari keemasan (Babak 5).

### Set B — Ruang Kerja Bidan Sri & Pintu Rumah Warga Fajar (Babak 2a jam 02.00, Babak 2b menerima 3 telur & obat, Babak 3 keraguan sunyi malam)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `outside-sky` (`k = 40`): langit hujan malam gelap (Babak 2a & 3) dan langit fajar biru-jingga pucat (Babak 2b) terlihat melalui bukaan jendela kaca dan pintu kayu.
  2. `outside-gate-trees` (`k = 3.5`): siluet tiang pagar, tali lonceng yang bergoyang di luar jendela hujan, dan pohon halaman desa (bereaksi saat `pull-back` dan `dolly-zoom`).
  3. `interior-wall-shelf` (`k = 1.25`): dinding plester ruang kerja hangat, jam dinding menunjuk `02.00` (Babak 2a), rak lemari kayu berisi botol obat dan gulungan kapas (Babak 2b), serta jendela kayu berkaca basah hujan menghadap tali lonceng (Babak 3).
  4. `actors-interior` (`k = 1.0`): Bidan Sri meraih tas kulit medis saat lonceng berdenting jam `02.00` (Babak 2a), menerima keranjang berisi `3` telur dan singkong dari ibu warga lalu menaruh kantong obat di meja kerja (Babak 2b), serta duduk diam di samping laci kayu berisi uang tipis dan tas kulit sobek sambil menatap tali lonceng di jendela (Babak 3).
  5. `fg-work-table` (`k = 0.62`): tepi meja kerja kayu dekat kamera, kain taplak/lap katun (`fabric`), buku catatan persalinan, dan lantai semen bermotif `patches` mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Bohlam hangat ruang depan menyala saat jam `02.00` melawan biru malam dari pintu terbuka (Babak 2a); cahaya fajar sejuk masuk melalui pintu terbuka saat menerima telur dan singkong (Babak 2b); menyempit menjadi lingkaran lampu meja redup dengan dinding biru dingin (`night`/`tension`) saat momen keraguan di depan laci tipis dan jendela hujan (Babak 3).
- **Ambient hidup:** Garis hujan menetes di kaca jendela, jarum jam dinding `02.00`, getaran bunyi lonceng masuk lewat pintu/jendela, tirai jendela berkibar pelan, dan partikel debu halus di sorot lampu meja malam (Babak 3).

## 4. Storybook Texture (`Texture.tsx`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, minimal 3 permukaan set mencakup `wall`, `floor`, `wood`, `fabric`).

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding ruang kerja bidan & rumah warga desa (`wall`) | `plaster` / `stucco` | Tekstur dinding plester hangat khas rumah desa Indonesia |
| Jalan tanah desa & lantai semen rumah (`floor`) | `sand` + `stone` / `patches` | Permukaan jalan kampung dan ubin agar tidak rata polos |
| Pagar kayu, tiang teras, daun pintu, meja kerja & papan baru (`wood`) | `wood` / `woodV` | Serat kayu hangat khas pagar dan teras kampung |
| Tirai jendela, kain taplak meja & karung/pembungkus obat (`fabric`) | `fabric` | Tekstur tenun kain halus pada elemen set |
| Pohon ujung desa, semak pagar & rumput pinggir jalan | `Foliage` (`leaf`), `GrassTuft` (`grass`, `grass2`) | Vegetasi hidup di pinggir jalan desa dan halaman rumah |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, kartu lompatan waktu `20 TAHUN`, angka jam dinding `02.00`, tanda jumlah `3` telur, tokoh `Figure`, dan wajah polos.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): sorot bohlam kuning teras Bidan Sri di tengah malam desa dan cahaya kerja ruang depan (Babak 1 sisi kanan, Babak 2a ruang kerja, Babak 2b akhir meja obat).
  - `night`: biru malam dingin tanpa hitam pekat untuk deretan pagar gelap di pembuka, hujan jam `02.00`, fajar sejuk, malam keraguan di depan laci tipis dan tas sobek, serta sore tua 20 tahun kemudian saat lonceng berkarat diam (Babak 1 sisi kiri, 2a luar, 2b awal, 3, 4), dipadukan mood `cold`, `night`, dan `tension` di `Cinema.tsx`.
  - `gold`: keemasan hangat untuk pagi cerah saat anak-anak desa yang kini dewasa datang membawa papan kayu dan tas baru hingga lonceng kuningan baru berbunyi di pagar (Babak 5a–5b).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan pada `y ≈ 1344` (aman di dalam safe zone `bottom >= 320px`).
  - Kartu lompatan waktu (`20 TAHUN`) dan properti angka (`02.00`, `3`): Nunito tebal ukuran `type.size.hero` / `type.size.title` dengan aksen `color.accent.primary`.
  - Badge channel: `CoverBadge` `NEGERI DONGENG` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan dan tempo channel; cerita dialog kopi di kabin mobil, 2D datar 3 bidang tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Tumpukan kedalaman `DepthStage` 5–6 bidang dengan jalan desa dan jendela hujan nyata:** Berbeda dari kabin mobil 3 bidang tertutup di `_look-reference`, kedua set memakai 5–6 bidang berjarak `k` (0,62 hingga 40) dengan jalan desa memanjang, bukit jauh, dan jendela kaca hujan menghadap tali lonceng yang bergerak alami saat kamera melakukan `pull-back`, `dolly-zoom`, dan `land`.
  2. **Tekstur halaman buku cerita aktif (`Texture.tsx`):** Mengaktifkan `storybook-paper` (`paper: 0.4`, `line: 0.32`) pada pagar kayu, dinding plester rumah desa, jalan tanah berbatu, lantai semen, tirai jendela, dan pepohonan desa, bukan vektor datar polos tanpa tekstur.
  3. **Jangkar properti lonceng kuningan bertali dan tas kulit medis:** Mengganti cangkir kopi dan dasbor mobil dengan lonceng kuningan bertali rami di luar pagar serta tas kulit medis yang berevolusi di lima babak (pagar bergembok vs lonceng bertali -> berdenting jam `02.00` menembus hujan -> tas kulit sobek di samping laci tipis -> lonceng berkarat diam di teras tua -> tas baru dan lonceng kuningan mengilap terpasang di pagar yang dibenahi).
  4. **Busur cahaya malam desa hujan hingga fajar dan pagi keemasan:** Mengganti siklus siang-tidur-bangun dengan kontras malam hujan gelap melawan lingkaran cahaya teras hangat (`night`/`warm`), fajar sejuk saat pulang menolong warga (`cold`/`day`), lampu meja redup saat ragu (`night`/`tension`), sore tua sepi (`cold`/`night`), lalu sinar matahari pagi keemasan penuh (`gold`) saat warga ramai datang di pagi hari.

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel Negeri Dongeng (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna properti khusus Lonceng Pagar Bidan Sri):** `color.prop.woodWarm`, `color.prop.woodDark`, `color.prop.woodNew`, `color.prop.padlockIron`, `color.prop.brassBell`, `color.prop.brassShine`, `color.prop.brassRust`, `color.prop.hempRope`, `color.prop.lampGlow`, `color.prop.leatherBag`, `color.prop.leatherNew`, `color.prop.bidanCoat`, `color.prop.bidanScarf`, `color.prop.darkTrousers`, `color.prop.sriHairGray`, `color.prop.villagerJacket`, `color.prop.motherShirt`, `color.prop.doctorCoat`, `color.prop.nurseShirt`, `color.prop.carpenterShirt`, `color.prop.basketWeave`, `color.prop.eggShell`, `color.prop.cassavaBrown`, `color.prop.medicineBottle`, `color.prop.cottonWhite`, `color.prop.banknoteMuted`, `color.prop.rainDrop`, `color.prop.villageWall`, `color.prop.villageRoad`, `color.prop.foliageGreen`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3 — persetujuan pemilik)
- **Date:** 2026-12-30
