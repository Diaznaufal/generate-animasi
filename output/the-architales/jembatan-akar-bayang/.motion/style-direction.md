# Style Direction: Jembatan Akar Bayang — Jembatan Akar Beringin Hidup yang Makin Tebal Seiring Waktu

## 1. Selected Preset & Traits
- **Base preset ID:** `faceless-2d-cutout` (terdaftar di `motion-video-plugin/style-library/catalog.json`, bawaan channel The Architales di `channel-defaults.json`)
- **Supported renderers (preset contract):** `svg`, `html-css` (tanpa Three.js; panggung `pov-3d` disetujui pemilik di Gate 1, memakai proyeksi 3D SVG/HTML di `motion-kit/pov/` + `motion-kit/cinema/`)
- **Compatible archetypes allow-list (untuk Gate 4):** `establishing-shot`, `close-up-detail`, `cutaway`, `comparison`, `split-screen`, `kinetic-interlude`
- **Composition trait:** `editorial-illustration`
- **Depth trait:** `layered-2d` (diterapkan ke bidang-bidang dunia 3D dalam meter pada `pov-3d`)
- **Texture trait:** `storybook-paper`
- **Typography trait:** `rounded-caption`
- **Lighting trait:** `midday-to-night-to-gold`
- **Motion trait:** `cutout-puppet`
- **Why this preset:** Menjaga identitas visual resmi channel The Architales (`channel-defaults.json`) sekaligus memaksimalkan panggung `pov-3d` agar penonton berdiri langsung di tepi tebing Sungai Batang Bayang melihat bentangan `~25 m` setinggi `~10 m` di atas arus deras, menyaksikan proses perajutan akar beringin dari kedua tebing, lalu membedah penyatuan alami akar hidup (*inosculation*) dengan skala manusia nyata.

## 2. Character & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Person` dari `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx` (`actor()`, `figure`, `sitFor`, `faceTurn`) yang menyediakan tampak depan, samping, dan belakang dengan garis tinta konsisten tanpa mata, alis, hidung, mulut, atau titik. Ekspresi dibaca dari postur tubuh, arah pandang, serta gerak tangan saat melilitkan sulur akar pada bilah bambu atau melangkah hati-hati di atas titian.
- **Peran tokoh, tempat, era & kostum:**
  - **Pakiah Sokan (Beat 4, Bayang Utara, Pesisir Selatan, Sumatera Barat, era 1890–1916):** Memakai kostum baru `minang-ulama-1900` di `motion-video-plugin/motion-kit/art/costumes.ts` (`status: "rekonstruksi"`, sumber: koleksi diorama/wastra Museum Adityawarman Padang & kajian sejarah busana Minangkabau Dr. Suryadi, Universiteit Leiden) — baju katun putih gading longgar polos, celana longgar (*sarawa*) gelap, sarung harian, dan peci hitam. Tanpa wajah karikatur; dikenali dari pakaian dan kartu nama `Pakiah Sokan`.
  - **Warga kampung dan anak mengaji (Beat 3, Bayang Utara, Pesisir Selatan, Sumatera Barat, era ~1890):** Memakai kostum baru `minang-harian-1900` di `motion-video-plugin/motion-kit/art/costumes.ts` (`status: "rekonstruksi"`, sumber sama) — baju katun gelap polos, celana longgar, sarung harian, dan *destar* (*deta*) sederhana; anak mengaji memakai versi skala tinggi badan lebih kecil (~1,25 m) dengan pakaian katun polos dan peci hitam sederhana.
  - **Pengunjung / warga masa kini (Beat 1, Beat 2 akhir, Beat 5, Pesisir Selatan, Sumatera Barat, masa kini):** Karena naskah menempatkan pembuka, skala sekarang, dan penutup warisan budaya pada masa kini, figur pembanding skala (`1,7 m`) memakai pakaian harian modern Indonesia yang wajar (kemeja/jaket kasual dan celana panjang polos lewat rig `Person` standar). Catatan pemakaian pakaian modern untuk latar masa kini ini disampaikan untuk persetujuan Gate 3.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`, `#292522`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Environment & architectural grammar:** Lembah hijau tropis Bukit Barisan di Kecamatan Bayang Utara dengan dua pohon beringin (*Ficus benjamina*) raksasa di kedua tebing batu Sungai Batang Bayang, jalinan akar gantung alami sepanjang `~25 m` setinggi `~10 m` dan lebar `~1,5 m` (dilengkapi kawat pengaman dan papan pijakan di Beat 5 masa kini, serta jembatan permanen modern di latar belakang Beat 5), ruang peta bermeja kayu dengan peta Sumatera Barat + pin `Bayang Utara, Pesisir Selatan` (`affineTo`), titian bambu tradisional era 1890 yang patah diterjang banjir kecokelatan (Beat 3), meja peraga analogi tali ranting hidup dan potongan 3D dua sulur akar hidup yang menyatu kambiumnya (*inosculation*) dengan titik aliran nutrisi (Beat 4) — seluruhnya digambar dari komponen SVG 3D baru berbasis semantic tokens dan `projectExtensions` (tanpa warna hex hardcoded di komponen adegan).

## 3. Depth & Spatial World Stack (`pov-3d` + `Cinema`)

Karena panggung adalah `pov-3d`, kedalaman dibangun nyata dalam koordinat meter dunia 3D (tetap memakai `Cinema` untuk mood cahaya, *light beat*, *depth of field*, dan *motion blur*). Aturan kamera `pov-3d`: sudut dongak/tunduk tidak melebihi `70°` tanpa alasan khusus, tiap potongan mengubah minimal dua dari tinggi/sudut/jarak, teks/peta/papan di permukaan dipetakan dengan `affineTo`, dan langit siang memakai `daySky`.

### Set A — Lembah Sungai Batang Bayang, Dua Pohon Beringin & Titian Aka (Beat 1, Beat 2 akhir, Beat 3, Beat 4 tengah, Beat 5)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Langit lembah Sumatera Barat (`daySky` cerah berawan di Beat 1 & Beat 2 akhir, langit kelabu hujan tegang di Beat 3, langit senja keemasan di Beat 5):** barisan bukit hijau jauh Bukit Barisan, kabut tipis lembah, dan siluet jembatan permanen modern khusus pada Beat 5.
  2. **Aliran Sungai Batang Bayang & tebing berbatu:** sungai deras berwarna biru-hijau jernih berbusa putih di antara batu kali (Beat 1, 2, 5) atau meluap cokelat keruh berarus kencang saat banjir era 1890 (Beat 3).
  3. **Dua pohon beringin induk & struktur jembatan akar (`~25 m × 1,5 m`, tinggi `~10 m`):** batang beringin besar berakar banir di kedua tebing, jalinan sulur akar melengkung melintasi sungai, bilah bambu penuntun khusus pada era 1890–1916 (Beat 4 tengah), serta kawat pengaman dan papan pijakan rapi pada kondisi pelestarian masa kini (Beat 1 & Beat 5).
  4. **Zona subjek utama:** figur pengunjung masa kini (`1,7 m`, Beat 1, 2 akhir, 5), perbandingan kayu mati lapuk vs akar hidup (Beat 1), mistar bentang `~25 m` dan garis tinggi `~10 m` (Beat 2 akhir), figur warga & anak mengaji era 1890 (`minang-harian-1900`) dan papan `~1890` + `Titian Bambu Hanyut` (Beat 3), figur `Pakiah Sokan` (`minang-ulama-1900`) + kartu nama + penanda `1890–1916 · 26 Tahun` (Beat 4 tengah), serta papan `Titian Aka · Sejak 1916` dan lencana `>100 Tahun · Warisan Budaya` (Beat 5).
  5. **Foreground bawah (pengisi sepertiga bawah 9:16 di luar pita caption `y ≈ 1344`):** batu tebing berlumut (`stone` + `patches`), rumpun rumput dan pakis tepi sungai (`GrassTuft` + `Foliage`), patok/papan kayu tepi jalan setapak (`wood`), serta kain penutup gerobak/alas duduk warga (`fabric`).
- **Sumber cahaya bermotivasi:** Matahari siang menembus kanopi beringin pada Beat 1 & Beat 2 akhir, kilat lembut dan cahaya langit mendung dingin pada hujan banjir Beat 3, serta sinar sore miring keemasan menerobos dedaunan beringin dan memantul di arus Batang Bayang pada Beat 5.
- **Ambient hidup:** Awan bergeser di `daySky`, riak arus deras dan buih Sungai Batang Bayang, daun beringin bergoyang lembut tertiup angin lembah, garis hujan miring dan cipratan air banjir (Beat 3), serta partikel cahaya keemasan di sela kanopi sore (Beat 5).

### Set B — Ruang Peta Sumatera Barat, Meja Peraga Ranting Hidup & Penampang 3D Akar Beringin (Beat 2 awal, Beat 4 awal & akhir)
- **Lapisan kedalaman dunia (jauh ke dekat):**
  1. **Dinding ruang peta / ruang bedah botani biru analitis:** dinding plaster hangat dengan jendela menghadap bukit (Beat 2 awal) dan dinding gelap bernuansa biru analitis (Beat 4 awal & akhir, mood `aha` / `cold`).
  2. **Meja peta Sumatera Barat & meja peraga analogi tali ranting hidup:** meja kayu lebar (`wood`) beralas kain tenun polos (`fabric`) memuat peta Pulau Sumatra–Sumatera Barat + pin `Bayang Utara, Pesisir Selatan` (`affineTo`) pada Beat 2 awal, serta meja peraga menampilkan ranting hidup berdaun yang melilit dan menebal menjadi seperti kabel tambang (Beat 4 awal).
  3. **Penampang 3D dua akar beringin hidup (*inosculation*):** dua silinder akar hidup saling menekan, lapisan kulit tipis terbuka di titik kontak, cincin kambium menyatu dan meluas keluar saat butiran nutrisi hijau-emas mengalir dari dua sisi, sementara panah beban dari atas ditahan stabil (Beat 4 akhir).
  4. **Foreground bawah:** tepi meja kayu (`wood`), kain alas meja (`fabric`), label `Tali Ranting Hidup`, kartu `Inosculation · Ficus`, serta kartu sumber kecil (`Pemkab Pesisir Selatan; Scientific Reports 2019`) di luar zona caption.
- **Sumber cahaya bermotivasi:** Cahaya jendela siang jatuh menyamping ke meja peta pada Beat 2 awal, lalu sorot analitis atas dan *light beat* kilau hijau-keemasan tepat saat dua cincin kambium menyatu dan menebal menahan beban pada Beat 4 akhir.
- **Ambient hidup:** Debu halus di sorot jendela ruang peta, tunas kecil berayun halus pada peraga ranting hidup, aliran titik nutrisi bergerak sepanjang pembuluh akar, dan denyut lembut cincin penebalan kambium.

## 4. Storybook Texture (`Texture.tsx` + `texTf`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, mencakup 4 permukaan wajib `wall`, `floor`, `wood`, `fabric`). Pada `pov-3d`, setiap `TexOver` pada dinding, batu tebing, tanah setapak, batang kayu/meja, atau kain WAJIB dipetakan ke permukaan dunianya memakai `tf={texTf(cs, worldPts)}` agar tekstur bergerak selaras dengan kamera 3D:

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Dinding ruang peta & tebing batu Sungai Batang Bayang (`wall`) | `plaster` + `stone` | Memberi karakter permukaan tebing sungai alami dan dinding ruang peta buku cerita |
| Jalan setapak tebing, lantai ruang peta & tepian pasir berbatu (`floor`) | `patches` + `sand` | Tekstur tanah lembah, batu sungai, dan lantai kerja |
| Meja peta/peraga, papan pijakan jembatan & batang beringin (`wood`) | `wood` / `woodV` + `bark` | Serat kayu hangat pada meja, papan pijakan, dan kulit batang pohon beringin |
| Kain alas meja peta/peraga & kain penutup properti tepi kampung (`fabric`) | `fabric` | Memenuhi daftar permukaan wajib kain pada dunia set |
| Kanopi beringin, semak lembah & rumput tepi sungai | `Foliage` (`leaf`) + `GrassTuft` (`grass`) | Vegetasi tropis Sumatera Barat di latar dan foreground bawah |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, peta Sumatera Barat, angka dan teks pada papan (`~25 m`, `~10 m`, `1,5 m`, `~1890`, `1890–1916`, `26 Tahun`, `Sejak 1916`, `>100 Tahun`), label `Sungai Batang Bayang`, `Kayu Lapuk`, `Akar Hidup`, `Pakiah Sokan`, `Titian Bambu Hanyut`, `Inosculation · Ficus`, kartu sumber kecil, panah gaya dan titik aliran nutrisi, figur tokoh, dan wajah.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): siang cerah hangat teal-krem untuk pembuka Sungai Batang Bayang (Beat 1 awal) dan peta serta skala jembatan (Beat 2).
  - `night`: biru gelap analitis tanpa hitam pekat untuk sorot perbandingan kayu lapuk vs akar hidup (Beat 1 akhir), suasana hujan deras banjir 1890 (Beat 3, mood `tension`), serta bedah analogi tali ranting hidup dan penampang penyatuan kambium *inosculation* (Beat 4, mood `aha` / `cold`).
  - `gold`: cahaya sore hangat keemasan untuk Beat 5 (*Titian Aka* terawat dengan kawat pengaman di samping jembatan permanen dan pertanyaan penutup).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan di `y ≈ 1344` (di dalam safe zone `bottom >= 320px`).
  - Properti angka (`~25 m`, `~10 m`, `~1890`, `26 Tahun`, `1916`): Nunito tebal ukuran `type.size.hero` / `type.size.title`, angka kunci memakai `color.accent.primary`, dipetakan ke permukaan papan/meja 3D lewat `affineTo` bila menempel di set.
  - Label pendukung dan lokasi (`Bayang Utara, Pesisir Selatan`, `Sungai Batang Bayang`, `Pakiah Sokan`, `Inosculation · Ficus`): `type.family.body` (Inter), `type.size.body` (`30`), panel `color.surface.panel`.
  - Badge channel: `CoverBadge` `THE ARCHITALES` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan & tempo channel; dialog kopi dalam kabin mobil 2D datar tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Panggung 3D POV lembah sungai tropis dan titian akar gantung (`motion-kit/pov/`):** Kamera berdiri di tepi tebing Sungai Batang Bayang mendongak ke dua pohon beringin induk, menyusuri bentangan `~25 m` setinggi `~10 m` di atas arus deras, lalu membelah penampang 3D akar hidup yang menyatu — bukan panggung 2D datar di dalam kabin mobil.
  2. **Tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dan vegetasi tropis (`Foliage`, `GrassTuft`, `bark`):** Tebing batu, batang beringin, jalan setapak, meja peta kayu, dan kain alas memakai tekstur yang bergerak selaras dengan kamera 3D serta langit `daySky`.
  3. **Kostum daerah bersumber era 1890–1916 (`minang-ulama-1900`, `minang-harian-1900`) dan properti bioteknik tradisional (`affineTo`):** Mengganti cangkir kopi dan timer HP dengan peta Sumatera Barat, titian bambu era 1890, lilitan sulur akar pada bilah bambu, peraga tali ranting hidup, dan irisan penyatuan kambium *inosculation*.
  4. **Koreografi cahaya lintas 4 suasana lembah:** Cahaya siang rimbun lembah (`day`), kelabu hujan banjir deras (`tension`), biru analitis jernih dengan *light beat* saat dua cincin kambium menyatu dan menebal (`aha` / `cold`), hingga sinar sore keemasan di atas *Titian Aka* dan jembatan permanen di kejauhan (`gold`).

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel The Architales (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna material & atmosfer khusus Jembatan Akar Bayang `pov-3d`):** `color.prop.skyTop`, `color.prop.skyDeep`, `color.prop.skyLow`, `color.prop.sunLight`, `color.prop.stormSkyTop`, `color.prop.stormSkyLow`, `color.prop.riverClearDeep`, `color.prop.riverClearMid`, `color.prop.riverHighlight`, `color.prop.riverFloodBrown`, `color.prop.riverFloodFoam`, `color.prop.hillFar`, `color.prop.hillMid`, `color.prop.cliffRockLight`, `color.prop.cliffRockDark`, `color.prop.bankGrass`, `color.prop.bankGrassDark`, `color.prop.bankSoil`, `color.prop.foliageLight`, `color.prop.foliageMid`, `color.prop.foliageDark`, `color.prop.banyanTrunkLight`, `color.prop.banyanTrunkDark`, `color.prop.rootLivingLight`, `color.prop.rootLivingMid`, `color.prop.rootLivingDark`, `color.prop.rootCore`, `color.prop.cambiumGlow`, `color.prop.nutrientGreen`, `color.prop.woodRotLight`, `color.prop.woodRotDark`, `color.prop.bambooLight`, `color.prop.bambooDark`, `color.prop.steelCable`, `color.prop.deckPlankLight`, `color.prop.deckPlankDark`, `color.prop.modernBridgeLight`, `color.prop.modernBridgeDark`, `color.prop.woodDesk`, `color.prop.woodDark`, `color.prop.clothAccent`, `color.prop.mapPaper`, `color.prop.mapLand`, `color.prop.mapSea`, `color.prop.mapRiver`, `color.prop.mapPinRed`, `color.prop.warningRed`, `color.prop.healthyGreen`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3)
- **Date:** 2026-12-31
