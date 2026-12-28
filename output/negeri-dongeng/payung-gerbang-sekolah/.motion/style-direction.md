# Style Direction: Payung Gerbang Sekolah — Dua Puluh Payung Tambalan di Gudang Pak Yanto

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
- **Why this preset:** Mengikuti identitas visual resmi channel Negeri Dongeng (`channel-defaults.json`), memadukan tokoh tanpa wajah yang hangat, tekstur halaman buku cerita pada set, dan kontras cahaya hujan sore menuju malam bocor hingga gerimis pagi keemasan.

## 2. Character, Costume & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Figure` (`motion-kit/art/Kit.tsx`) pada panggung `stage-2d` dengan artikulasi bahu, siku, pinggul, lutut, dan leher. Kepala berbentuk lingkaran polos tanpa mata, alis, hidung, mulut, atau titik; emosi disampaikan lewat postur, kemiringan kepala, gestur tangan, jarak antartokoh, dan arah cahaya. Pada bidikan lebar, posisi tangan selalu dijaga tidak terbaca seperti wajah.
- **Peran tokoh, tempat, era & kostum (dicatat untuk konfirmasi Gate 3):** Seluruh cerita berlatar lingkungan sekolah dasar negeri dan rumah kontrakan gang sempit di Indonesia pada **masa kini** (rentang 15 tahun terakhir hingga sekarang). Karena naskah menempatkan semua tokoh pada masa kini di Indonesia, seluruh tokoh mengenakan pakaian kerja dan pakaian harian Indonesia modern (bukan kostum adat kerajaan/sejarah di `costumes.ts`):
  1. **Pak Yanto (penjaga sekolah dasar, Indonesia, masa kini):** kemeja kerja lengan pendek hijau-abu kusam (`color.prop.janitorShirt`), celana kerja gelap, alas kaki kerja sederhana; pada Babak 4–5 (15 tahun kemudian, pensiun) rambut memutih tipis, bahu sedikit membungkuk, mengenakan kemeja rumahan polos dan celana panjang santai.
  2. **Murid-murid sekolah dasar (Indonesia, masa kini):** seragam sekolah dasar Indonesia — kemeja putih hangat (`color.prop.uniformWhite`), bawahan merah (`color.prop.uniformRed`), dan tas ransel sekolah sederhana.
  3. **Warga dan penjemput di gerbang (Indonesia, masa kini):** kaus, kemeja santai, atau jaket hujan harian saat berteduh di bawah atap gerbang dan melintas di depan gudang.
  4. **Bekas murid yang sudah dewasa (Indonesia, masa kini, Babak 5):** kemeja kasual, jaket kerja ringan, dan celana panjang harian warga Indonesia saat membawa tangga kayu, tumpukan genteng baru, dan payung terbuka di gang rumah Pak Yanto.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Props & environment grammar:** Seluruh properti sesuai latar sekolah dasar dan rumah kontrakan Indonesia masa kini — 20 payung bekas warna-warni berlilit lakban hitam, ember besar penyimpanan payung, gulungan lakban hitam, meja kerja dan rak kayu gudang, jam dinding koridor `14.00`, payung terakhir yang kainnya robek, kartu lompatan waktu `15 TAHUN`, atap genteng bocor dengan 3 ember plastik penadah air, pintu kayu kontrakan, tangga kayu, dan tumpukan genteng tanah liat baru. Semua warna berasal dari `.motion/style-tokens.json` (`tokens`, `lightStates`, `projectExtensions`); tidak ada hex hardcoded di komponen adegan.

## 3. Depth Stack (`stage-2d` + `DepthStage.tsx` & `Cinema.tsx`)

Panggung memakai `stage-2d` berlapis kedalaman dengan skala `k` (`motion-kit/cinema/DepthStage.tsx`: `k = 1` bidang tokoh, `k > 1` semakin jauh, `k < 1` semakin dekat / foreground). Setiap set memiliki 5–6 bidang kedalaman dengan bukaan nyata (gerbang, jendela gudang, pintu kontrakan) agar latar jauh terlihat saat kamera melakukan `pull-back`, `dolly-zoom`, `crane`, dan `land`, serta sepertiga bawah 9:16 selalu terisi bidang foreground di luar pita caption (`y ≈ 1344`) dan zona kartu.

### Set A — Gerbang Sekolah & Halaman Depan (Babak 1, 2b, 3 pembuka)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `sky` (`k = 40`): langit hujan sore mendung ke senja redup, awan mendung bergerak pelan.
  2. `far-roofs-trees` (`k = 5.0`): siluet atap rumah warga sekitar dan tajuk pepohonan tinggi di kejauhan.
  3. `school-building` (`k = 2.2`): bangunan kelas sekolah dasar berlantai satu, jendela koridor, papan pengumuman, dan jam dinding `14.00`.
  4. `gate-shed-wall` (`k = 1.25`): tembok pagar sekolah plester krem, gerbang besi terbuka dengan bukaan jalan ke latar jauh, dan pintu gudang kecil Pak Yanto di sisi kanan.
  5. `actors` (`k = 1.0`): Pak Yanto keluar membawa ember berisi 20 payung tambalan, murid berseragam merah-putih menerima payung di gerbang, serta orang-orang berteduh di sisi kiri.
  6. `fg-curb-puddles` (`k = 0.65`): tepi aspal basah dengan riak genangan, batu pembatas jalan, dan rumput tepi pagar (`GrassTuft`) yang mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Cahaya langit mendung dingin (`cold`) di halaman, kontras dengan pendar lampu teras gudang hangat (`day` -> `aha`) saat Pak Yanto menyerahkan payung kepada murid, lalu meredup menuju senja (`night`) saat gerbang kosong.
- **Ambient hidup:** Garis hujan miring berlapis di dua kedalaman, riak konsentris di genangan air, dedaunan pohon halaman bergoyang, dan goyang halus kain payung tertiup angin.

### Set B — Gudang Kecil Penjaga Sekolah (Babak 2a, 3 inti)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `window-sky` (`k = 40`): langit hujan sore berubah gelap senja, terlihat lewat bukaan jendela gudang.
  2. `outside-yard` (`k = 3.2`): siluet pohon halaman dan tirai hujan di luar jendela gudang yang membesar halus saat `dolly-zoom`.
  3. `shed-back-wall` (`k = 1.25`): dinding plester gudang dengan bukaan jendela berkisi kayu, rak kayu panjang berisi deretan payung tambalan, dan gantungan perkakas.
  4. `actors-workbench` (`k = 1.0`): meja kerja kayu, Pak Yanto duduk/membungkuk melilit lakban hitam pada rangka payung patah (Babak 2a) lalu duduk terdiam memandangi payung terakhir yang robek dan meletakkan gulungan lakban di meja (Babak 3).
  5. `fg-bucket-edge` (`k = 0.62`): tepi ember payung dan sudut bangku kayu dekat di sepertiga bawah layar, menjaga bidang bawah tetap berisi tanpa menutupi pita caption.
- **Sumber cahaya termotivasi:** Lampu gantung kuning hangat di atas meja kerja (`day`) saat merawat payung, meredup ke bayangan biru dingin dan tegang (`night`/`tension`) saat gerbang sudah sepi dan tangan meletakkan lakban.
- **Ambient hidup:** Debu halus melayang di kerucut lampu gantung, bayangan hujan merayap di kaca jendela, dan ayunan pelan lampu gantung gudang.

### Set C — Rumah Kontrakan & Gang Sempit (Babak 4, 5a, 5b)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `sky` (`k = 40`): langit malam hujan gelap (Babak 4) berganti langit pagi cerah berembun keemasan (Babak 5a–5b).
  2. `far-alley-houses` (`k = 5.5`): barisan atap genteng kampung dan tiang listrik di ujung gang, terlihat melalui bukaan pintu rumah dan sepanjang lorong gang.
  3. `alley-walls-mid` (`k = 2.2`): dinding plester rumah tetangga kiri-kanan gang, pot tanaman, dan tali jemuran.
  4. `kontrakan-wall-door` (`k = 1.25`): dinding dalam kontrakan dengan balok atap genteng bocor dan jendela tirai (Babak 4), serta kusen pintu kayu yang membuka lebar ke cahaya pagi (Babak 5a).
  5. `actors-buckets-umbrellas` (`k = 1.0`): Pak Yanto berambut putih menaruh tiga ember penadah bocor (Babak 4), membuka pintu menyambut bekas murid membawa tangga kayu dan genteng baru (Babak 5a), lalu barisan warga dewasa berpayung warna-warni memadati gang (Babak 5b).
  6. `fg-floor-alley-edge` (`k = 0.62`): tikar lantai kontrakan dan tepi ember dekat (Babak 4), lalu tepi kanopi payung dan jalan paving basah berkilau emas di sepertiga bawah (Babak 5a–5b).
- **Sumber cahaya termotivasi:** Remang lampu kontrakan dan kilat/cahaya dingin malam hujan (`cold`/`night`), disusul berkas sinar matahari pagi menerobos saat pintu kayu dibuka (`light beat` sweep `day` -> `gold`), hingga pendar keemasan lembut menembus gerimis pagi (`gold` + `land` bloom).
- **Ambient hidup:** Tetesan air jatuh berirama ke permukaan 3 ember dengan riak air (Babak 4), tirai jendela bergerak lembut, debu berkilau dalam berkas sinar pintu pagi, serta gerimis halus berkilau keemasan di atas barisan payung (Babak 5b).

## 4. Storybook Texture (`Texture.tsx`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, minimal 3 permukaan set mencakup `wall`, `floor`, `wood`, `fabric`).

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Tembok sekolah, dinding gudang & dinding gang kontrakan (`wall`) | `plaster` / `stucco` | Tekstur dinding plester hangat khas bangunan kampung dan sekolah |
| Halaman aspal basah, lantai semen gudang, lantai kontrakan & paving gang (`floor`) | `stone` + `patches` / `sand` | Permukaan basah dan lantai sederhana tanpa bidang polos rata |
| Meja kerja gudang, rak payung, pintu kontrakan, kusen & tangga kayu (`wood`) | `wood` / `woodV` | Serat kayu hangat pada perabot gudang dan rumah |
| Tirai jendela kontrakan, keset pintu & kain payung tersimpan di rak latar (`fabric`) | `fabric` | Tekstur tenun kain halus pada elemen set |
| Pohon halaman sekolah & rumput tepi pagar | `Foliage` (`leaf`), `GrassTuft` (`grass`, `grass2`) | Vegetasi halaman sekolah dan pinggir gang |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, kartu lompatan waktu `15 TAHUN`, jam dinding/teks penanda, tokoh `Figure`, dan wajah polos.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): cahaya lampu kerja gudang (Babak 2a) dan transisi pagi saat pintu kontrakan dibuka (Babak 5a).
  - `night`: biru malam dingin tanpa hitam pekat untuk hujan gerbang, gudang temaram saat ragu, dan malam atap kontrakan bocor (Babak 1, 2b, 3, 4), dipadukan mood `cold`, `night`, dan `tension` di `Cinema.tsx`.
  - `gold`: keemasan hangat untuk kedatangan bekas murid dan bentangan deretan payung di gang saat gerimis pagi (Babak 5a akhir & 5b).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan pada `y ≈ 1344` (aman di dalam safe zone `bottom >= 320px`).
  - Kartu lompatan waktu (`15 TAHUN`) & properti angka (`20`, `14.00`, `3`): Nunito tebal ukuran `type.size.hero` / `type.size.title` dengan aksen `color.accent.primary`.
  - Badge channel: `CoverBadge` `NEGERI DONGENG` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan & tempo channel; cerita dialog kopi di kabin mobil, 2D datar 3 bidang tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Tumpukan kedalaman `DepthStage` 5–6 bidang dengan bukaan nyata:** Berbeda dari kabin mobil 3 bidang tertutup di `_look-reference`, setiap lokasi memakai 5–6 bidang berjarak `k` (0,62 hingga 40) dengan bukaan gerbang, jendela gudang, dan pintu rumah yang membuka ke latar jauh untuk gerak `pull-back`, `dolly-zoom`, dan `land`.
  2. **Tekstur halaman buku cerita aktif (`Texture.tsx`):** Mengaktifkan `storybook-paper` (`paper: 0.4`, `line: 0.32`) pada dinding plester, lantai basah, kayu rak/meja/pintu, dan tirai kain, bukan bidang vektor datar tanpa tekstur.
  3. **Payung tambalan lakban sebagai jangkar visual dan warna berulang:** Mengganti cangkir kopi dan dasbor mobil dengan 20 payung warna-warni berlilit lakban hitam yang berevolusi dari rak gudang, gerbang hujan, satu payung robek di gelap, hingga barisan payung emas memadati gang sempit.
  4. **Busur cuaca hujan sore ke malam bocor hingga gerimis pagi keemasan:** Mengganti peralihan siang-tidur-bangun dengan hujan sore (`cold`/`day`), gudang temaram saat keraguan (`night`/`tension`), atap bocor malam (`cold`/`night`), lalu sinar pagi menerobos pintu dan gerimis keemasan (`gold`).

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel Negeri Dongeng (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna properti khusus Payung Gerbang Sekolah):** `color.prop.umbrellaRed`, `color.prop.umbrellaTeal`, `color.prop.umbrellaOchre`, `color.prop.umbrellaSage`, `color.prop.ductTape`, `color.prop.schoolGate`, `color.prop.schoolWall`, `color.prop.shedWood`, `color.prop.uniformRed`, `color.prop.uniformWhite`, `color.prop.janitorShirt`, `color.prop.rainStreak`, `color.prop.wetPavement`, `color.prop.roofTile`, `color.prop.bucketBlue`, `color.prop.alleyWall`, `color.prop.foliageGreen`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3 — persetujuan pemilik)
- **Date:** 2026-12-28
