# Style Direction: Termos Merah Ibu Kos — Tiga Termos Jahe di Teras Bu Ratna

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
- **Why this preset:** Mengikuti identitas visual resmi channel Negeri Dongeng (`channel-defaults.json`), memadukan tokoh tanpa wajah yang hangat, tekstur halaman buku cerita pada set rumah kos kayu dan gang kampus, serta busur cahaya malam hujan dengan bohlam teras kuning menuju pagi Lebaran keemasan.

## 2. Character, Costume & Environment Grammar
- **Character construction:** Memakai rig faceless standar `Figure` (`motion-kit/art/Kit.tsx`) pada panggung `stage-2d` dengan artikulasi bahu, siku, pinggul, lutut, dan leher. Kepala berbentuk lingkaran polos tanpa mata, alis, hidung, mulut, atau titik; emosi disampaikan lewat postur, kemiringan kepala, gestur tangan, jarak antartokoh, dan arah cahaya. Pada bidikan lebar, posisi tangan dijaga agar tidak terbaca seperti wajah.
- **Peran tokoh, tempat, era & kostum (dicatat untuk konfirmasi Gate 3):** Seluruh cerita berlatar gang kampus/kota dan rumah kos sederhana di Indonesia pada **masa kini** (rentang 12 tahun terakhir hingga sekarang). Karena naskah menempatkan seluruh tokoh pada masa kini di Indonesia, semua tokoh mengenakan pakaian rumahan, pakaian hujan harian, dan busana rapi Lebaran Indonesia modern (bukan kostum adat sejarah di `costumes.ts`):
  1. **Bu Ratna (pemilik rumah kos tua, Indonesia, masa kini):** blus rumahan/kardigan tipis hijau-sage hangat (`color.prop.ratnaBlouse`) dan rok/celana panjang rumah gelap (`color.prop.ratnaSarung`); pada Babak 4–5 (12 tahun kemudian) rambut memutih (`color.prop.ratnaHairGray`), postur bahu sedikit membungkuk saat duduk sendiri di teras lalu kembali tegap hangat saat bekas anak kosnya datang.
  2. **Anak kos perantau (mahasiswa/pekerja muda, Indonesia, masa kini, Babak 2b):** jaket hujan biru tua basah (`color.prop.rainJacketNavy`) dengan ransel saat pulang kehujanan, serta kaus rumah sederhana dan handuk kompres dahi (`color.prop.compressCloth`) saat demam sendirian di kamar.
  3. **Tetangga seberang pagar (warga gang, Indonesia, masa kini, Babak 2b):** baju harian rumah cokelat hangat (`color.prop.neighborShirt`) yang berdiri di balik pagar melihat Bu Ratna.
  4. **Bekas anak kos yang kini dewasa (Indonesia, masa kini, Babak 5):** busana Lebaran dan silaturahmi rapi Indonesia modern — krem (`color.prop.lebaranCream`), biru kehijauan (`color.prop.lebaranTeal`), dan terakota (`color.prop.lebaranTerracotta`) — membawa rantang susun (`color.prop.rantangEnamel`, `color.prop.rantangRim`) dan termos merah baru (`color.prop.thermosRed`).
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Props & environment grammar:** Seluruh properti sesuai rumah kos di gang Indonesia masa kini — gedung kos modern berkaca terang dengan pembaca kunci kartu (`color.prop.keycardBlue`) sebagai pembanding, rumah kos tua Bu Ratna berteras kayu dan dinding plester hangat, bangku kayu teras, `3` termos merah mengilap (`color.prop.thermosRed`) lalu sedikit pudar di Babak 3–4 (`color.prop.thermosRedFaded`), jam dinding `22.00`, panci rebusan air jahe dengan uap tipis, pintu kamar kos kayu dengan celah cahaya, papan tarif sewa tetap, `4` pintu kamar gelap bergembok kuningan (`color.prop.padlockBrass`), kartu lompatan waktu `12 TAHUN`, rantang makanan susun, dan `3` termos merah baru. Semua warna berasal dari `.motion/style-tokens.json` (`tokens`, `lightStates`, `projectExtensions`); tidak ada hex hardcoded di komponen adegan.

## 3. Depth Stack (`stage-2d` + `DepthStage.tsx` & `Cinema.tsx`)

Panggung memakai `stage-2d` berlapis kedalaman dengan skala `k` (`motion-kit/cinema/DepthStage.tsx`: `k = 1` bidang tokoh, `k > 1` semakin jauh, `k < 1` semakin dekat / foreground). Setiap set memiliki 5–6 bidang kedalaman dengan bukaan nyata (pintu teras, jendela dapur, lorong gang terbuka) agar latar jauh terlihat saat kamera melakukan `pull-back`, `dolly-zoom`, `crane`, dan `land`, serta sepertiga bawah 9:16 selalu terisi bidang foreground di luar pita caption (`y ≈ 1344`) dan zona kartu.

### Set A — Gang Kampus & Dua Rumah Kos (Babak 1 pembuka, Babak 4 akhir, Babak 5a–5b)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `sky` (`k = 40`): langit malam hujan biru tua (Babak 1), pagi Lebaran tenang (Babak 4), hingga langit pagi keemasan (Babak 5) dengan awan tipis bergerak pelan.
  2. `far-kampung-roofs` (`k = 5.5`): siluet atap rumah gang, tiang listrik, dan pepohonan kota di kejauhan.
  3. `mid-alley-walls` (`k = 2.2`): tembok pagar gang plester kiri-kanan, lampu jalan gang, dan gerbang masuk ujung gang.
  4. `two-kos-facade` (`k = 1.25`): sisi kiri gedung kos modern berdinding rapi dan pintu kaca berpembaca kunci kartu menyala dingin; sisi kanan rumah kos tua Bu Ratna berteras kayu hangat dengan bangku depan berisi `3` termos merah di bawah bohlam kuning.
  5. `actors` (`k = 1.0`): Bu Ratna menata termos merah di bangku teras (Babak 1), duduk sendiri berambut putih di pagi Lebaran (Babak 4), lalu barisan belasan bekas anak kos berpakaian rapi datang membawa rantang dan termos merah baru (Babak 5a–5b).
  6. `fg-alley-curb` (`k = 0.64`): tepi paving gang basah/hangat, pot tanaman teras (`Foliage`), dan rumput tepi got (`GrassTuft`) yang mengisi sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Lampu dingin pintu kunci kartu kos sebelah kontras dengan kerucut cahaya bohlam kuning hangat teras Bu Ratna (`night` -> `warm`) di Babak 1; berganti sinar matahari pagi tenang (`cold` -> `day`) di Babak 4, lalu berkas cahaya pagi keemasan (`gold` + `land` bloom) menerobos ujung gang di Babak 5.
- **Ambient hidup:** Rintik hujan malam tipis (Babak 1), uap halus naik dari tutup termos, daun pot teras bergoyang pelan, awan pagi bergerak, dan butir debu berkilau di cahaya pagi Lebaran (Babak 5).

### Set B — Dapur Kecil & Koridor Kamar Kos Bu Ratna (Babak 2a, 2b, 3)
- **Bidang kedalaman (jauh ke dekat, skala `k`):**
  1. `outside-night-sky` (`k = 40`): langit malam hujan biru tua yang tampak lewat jendela dapur dan bukaan ujung koridor.
  2. `outside-neighbor-fence` (`k = 3.4`): pagar rumah tetangga dan siluet tetangga di seberang halaman yang terlihat lewat bukaan koridor (membesar halus saat `dolly-zoom` dan terbuka saat `pull-back`).
  3. `interior-back-wall` (`k = 1.25`): dinding plester dapur dengan jam dinding `22.00` dan rak gelas (Babak 2a), berlanjut ke deretan pintu kamar kos kayu dan papan tarif sewa tetap (Babak 2b), hingga `4` pintu kamar kos gelap bergembok berjajar di malam hujan (Babak 3).
  4. `actors-action` (`k = 1.0`): meja dapur kayu dengan panci jahe mengepul dan `3` termos merah saat Bu Ratna menuang air jahe (Babak 2a); ambang pintu kamar tempat Bu Ratna menyerahkan termos merah kepada perantau berjaket hujan dan penghuni yang demam (`"Minum selagi hangat."`, Babak 2b); bangku kayu teras redup tempat Bu Ratna duduk memegangi lutut menatap `3` termos merah pudar (Babak 3).
  5. `fg-floor-porch` (`k = 0.62`): lantai keramik/semen tua bermotif `patches`, keset kain depan pintu, dan tepi pot tanaman koridor di sepertiga bawah 9:16 di luar pita caption.
- **Sumber cahaya termotivasi:** Bohlam dapur kuning hangat (`warm`) menyorot uap jahe jam `22.00`, pendar hangat dari celah pintu kamar kos melawan udara malam biru dingin (`warm` -> `cold`), lalu meredup ke bayangan biru malam hujan dengan satu lampu teras temaram (`night` -> `tension`) pada Babak 3.
- **Ambient hidup:** Uap air jahe mengepul pelan, jarum jam dinding `22.00` bergerak, rintik hujan miring di luar koridor, genangan tipis di halaman teras, dan debu halus di kerucut lampu bohlam.

## 4. Storybook Texture (`Texture.tsx`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, minimal 3 permukaan set mencakup `wall`, `floor`, `wood`, `fabric`).

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Tembok gang, dinding plester rumah kos & dinding dapur (`wall`) | `plaster` / `stucco` | Tekstur dinding rumah kos kampung yang hangat dan alami |
| Paving gang, lantai teras & lantai koridor kos (`floor`) | `stone` + `patches` / `sand` | Permukaan lantai luar dan teras agar berdimensi |
| Bangku teras, meja dapur, daun pintu kamar kos & tiang teras (`wood`) | `wood` / `woodV` | Serat kayu hangat khas rumah kos lama |
| Tirai jendela kamar kos, keset depan pintu & taplak meja dapur (`fabric`) | `fabric` | Tekstur tenun kain halus pada elemen set rumah |
| Pot tanaman depan teras & rumput tepi gang | `Foliage` (`leaf`), `GrassTuft` (`grass`, `grass2`) | Vegetasi hidup di sekitar pagar dan tepi gang |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, kartu lompatan waktu `12 TAHUN`, teks jam dinding `22.00`, angka label `3` dan `4`, tokoh `Figure`, dan wajah polos.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): sorot bohlam dapur jam 22.00 saat menyeduh air jahe dan momen hangat di ambang pintu kamar kos saat menyerahkan termos merah (Babak 2a, 2b awal).
  - `night`: biru malam hujan tanpa hitam pekat untuk kontras gang pembuka, pagar tetangga dingin, dan momen keraguan sunyi saat 4 kamar kosong dan lutut Bu Ratna nyeri di teras redup (Babak 1 malam, 2b akhir, 3), dipadukan mood `night`, `cold`, dan `tension` di `Cinema.tsx`.
  - `gold`: keemasan pagi Lebaran yang lapang dan hangat saat belasan bekas anak kos memasuki gang membawa rantang dan 3 termos merah baru (Babak 5a–5b).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan pada `y ≈ 1344` (aman di dalam safe zone `bottom >= 320px`).
  - Kartu lompatan waktu (`12 TAHUN`) dan properti angka (`3`, `22.00`, `4`): Nunito tebal ukuran `type.size.hero` / `type.size.title` dengan aksen `color.accent.primary`.
  - Badge channel: `CoverBadge` `NEGERI DONGENG` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan dan tempo channel; cerita dialog kopi di kabin mobil, 2D datar 3 bidang tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Tumpukan kedalaman `DepthStage` 5–6 bidang dengan bukaan gang, koridor, dan jendela dapur:** Berbeda dari kabin mobil 3 bidang tertutup di `_look-reference`, kedua set memakai 5–6 bidang berjarak `k` (0,62 hingga 40) dengan bukaan nyata ke gang dan halaman luar untuk gerak `pull-back`, `dolly-zoom`, dan `land`.
  2. **Tekstur halaman buku cerita aktif (`Texture.tsx`):** Mengaktifkan `storybook-paper` (`paper: 0.4`, `line: 0.32`) pada dinding plester kos, bangku dan pintu kayu, lantai paving gang, dan tirai kain, bukan bidang vektor datar tanpa tekstur.
  3. **Tiga termos merah mengepul sebagai jangkar visual berulang:** Mengganti cangkir kopi dan dasbor mobil dengan tiga termos merah yang berevolusi sepanjang lima babak (berjejer di bangku teras pembuka -> diisi air jahe jam 22.00 -> diserahkan di depan pintu kamar -> catnya memudar saat 4 kamar kosong -> diganti tiga termos merah baru di pagi Lebaran).
  4. **Busur cahaya malam hujan dengan bohlam teras kuning menuju pagi Lebaran keemasan:** Mengganti peralihan siang-tidur-bangun dengan malam hujan gang (`night`/`warm`), dapur hangat jam sepuluh (`warm`), dingin keraguan di depan empat kamar bergembok (`night`/`tension`), pagi Lebaran lengang (`cold`/`day`), lalu matahari pagi keemasan (`gold`) saat bekas anak kos memenuhi teras.

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel Negeri Dongeng (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna properti khusus Termos Merah Ibu Kos):** `color.prop.thermosRed`, `color.prop.thermosRedFaded`, `color.prop.thermosCap`, `color.prop.thermosChrome`, `color.prop.gingerSteam`, `color.prop.gingerTea`, `color.prop.kettleSteel`, `color.prop.modernKosGlass`, `color.prop.modernKosWall`, `color.prop.modernKosFrame`, `color.prop.keycardBlue`, `color.prop.kosWood`, `color.prop.kosWoodDark`, `color.prop.kosPlaster`, `color.prop.alleyPaving`, `color.prop.padlockBrass`, `color.prop.rainJacketNavy`, `color.prop.compressCloth`, `color.prop.ratnaBlouse`, `color.prop.ratnaSarung`, `color.prop.ratnaHairGray`, `color.prop.neighborShirt`, `color.prop.lebaranCream`, `color.prop.lebaranTeal`, `color.prop.lebaranTerracotta`, `color.prop.rantangEnamel`, `color.prop.rantangRim`, `color.prop.foliageGreen`, `color.prop.bulbGlow`, `color.prop.rainDrop`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3 — persetujuan pemilik)
- **Date:** 2027-01-02
