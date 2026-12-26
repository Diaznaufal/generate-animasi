# Style Direction: Atap Temu Gelang Stadion Utama Gelora Bung Karno — Cincin Baja Tanpa Tiang Tengah

## 1. Selected Preset & Traits
- **Base preset ID:** `faceless-2d-cutout` (terdaftar di `motion-video-plugin/style-library/catalog.json`, bawaan channel The Architales di `channel-defaults.json`)
- **Supported renderers (preset contract):** `svg`, `html-css` (tanpa Three.js; panggung `stage-2d` sesuai persetujuan Gate 1)
- **Compatible archetypes allow-list (untuk Gate 4):** `establishing-shot`, `close-up-detail`, `cutaway`, `comparison`, `split-screen`, `kinetic-interlude`
- **Composition trait:** `editorial-illustration`
- **Depth trait:** `layered-2d`
- **Texture trait:** `storybook-paper`
- **Typography trait:** `rounded-caption`
- **Lighting trait:** `midday-to-night-to-gold`
- **Motion trait:** `cutout-puppet`
- **Why this preset:** Mengikuti identitas visual resmi channel The Architales (`channel-defaults.json`), memadukan ilustrasi editorial buku cerita berlapis dengan kejelasan potongan struktur kantilever baja, diagram cincin 360 derajat, dan figur penonton tanpa wajah sebagai pembanding skala nyata.

## 2. Character & Environment Grammar
- **Character construction:** Memakai rig faceless standar (`motion-kit/art/Kit.tsx`) dengan siluet geometris sederhana, sendi membulat, dan kepala polos tanpa mata, alis, hidung, mulut, atau titik. Ekspresi dan arah pandang dibaca dari postur, kemiringan kepala, dan gestur menunjuk.
- **Peran tokoh, tempat, era & kostum:** Tidak ada tokoh sejarah bernama dan tidak ada wajah karikatur tokoh nyata (Soekarno/arsitek). Figur penonton tanpa nama muncul di kursi tribun dan pelataran Stadion Utama Gelora Bung Karno (Senayan, Jakarta) sebagai pembanding skala bentang 48 meter dan simulasi sudut pandang lapangan pada Beat 1, Beat 2, Beat 3, dan Beat 5. Karena figur ditempatkan sebagai penonton masa kini (bukan era kerajaan/perang), figur memakai pakaian kasual modern polos lewat rig standar `Kit.tsx`. Catatan ini disampaikan di Gate 3.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Environment & architectural grammar:** Oval cincin atap baja temu gelang, 96 kapstan rangka baja, kolom lingkar luar beton, tribun bertingkat dengan kursi penonton, lapangan rumput hijau Senayan, peta Jakarta/Senayan, serta panah gaya tarik-tekan digambar dari komponen SVG baru berbasis semantic tokens dan `projectExtensions` (tanpa warna hex hardcoded di komponen adegan).

## 3. Depth Stack (`DepthStage` — Skala `k`, `stage-2d`)

Semua set memakai skala `k` (`1` = bidang subjek/aktor, `k > 1` = lebih jauh, `k < 1` = foreground lebih dekat; 5–6 bidang per set; minimal satu bidang jauh `k >= 1.5` dan satu foreground `k < 1`).

### Set A — Stadion Utama GBK, Tribun & Pelataran Senayan (Beat 1, Beat 2, Beat 5)
- **Bidang (jauh ke dekat):**
  1. `sky` (`k: 40`): gradien langit sesuai mood (`day` siang tropis di Beat 1–2, `gold` sore keemasan di Beat 5), matahari, dan awan bergeser.
  2. `senayan-skyline` (`k: 5.5`): siluet pepohonan taman Senayan dan cakrawala Jakarta jauh yang terlihat melalui celah bukaan atas stadion dan antar-kolom luar.
  3. `stadium-far-bowl` (`k: 2.2`): lengkungan tribun seberang, permukaan lapangan rumput hijau bergaris, dan sisi jauh cincin atap temu gelang.
  4. `truss-mid-frame` (`k: 1.3`): barisan rangka baja kapstan menengah dan tiang kolom lingkar luar dengan bukaan nyata agar latar jauh bergerak jelas saat kamera bergeser.
  5. `actors` (`k: 1.0`): struktur utama bentang atap baja menjulur `48 m` tanpa tiang depan, figur penonton pembanding skala `1,7 m`, peta Jakarta + pin `Senayan, Jakarta` (Beat 2), papan tahun `1962`, penghitung `100.000`, kartu `5.000 ton`, mistar `48 m`, serta lencana `Cagar Budaya · 1993` (Beat 5).
  6. `foreground` (`k: 0.62`): pita langkan beton tribun dekat, deretan kursi depan, bendera kain penonton (`fabric`), bangku kayu/papan tepi pelataran (`wood`), dan rumpun semak taman Senayan (`GrassTuft`) yang mengisi sepertiga bawah 9:16 di luar pita caption (`y ≈ 1344`) dan zona kartu atas.
- **Sumber cahaya:** Matahari siang kanan-atas menembus celah cincin atap (Beat 1–2) dan sinar matahari sore rendah keemasan menyapu oval GBK (Beat 5), ditambah *light beat* kilau pada momen bentang 5.000 ton dan lencana `1993`.
- **Ambient hidup:** Awan bergeser, burung melintas di atas oval stadion, bendera kain penonton berkibar pelan, cahaya matahari bergeser di rumput, dan partikel debu halus di berkas sinar tribun.

### Set B — Irisan Kantilever Berimbang & Diagram Cincin Temu Gelang (Beat 3 & Beat 4)
- **Bidang (jauh ke dekat):**
  1. `sky` (`k: 40`): langit gelap tegang (`tension` / `night` pada Beat 3) lalu biru analitis (`aha` / `cold` pada Beat 4) terlihat melalui bukaan struktur rangka baja.
  2. `far-senayan` (`k: 4.0`): siluet pepohonan dan tiang lampu luar stadion di kejauhan.
  3. `outer-ring-back` (`k: 1.35`): deretan kolom lingkar luar beton dan sambungan rangka belakang dengan bukaan nyata untuk mendukung *dolly-zoom*.
  4. `actors` (`k: 1.0`): potongan melintang rangka baja (Beat 3: kantilever tunggal tertekan panah `Gravitasi` dan `Angin` hingga melengkung retak, plus simulasi tiang depan memotong garis pandang penonton; Beat 4: kantilever berimbang `18 m` ekor luar menahan `48 m` bentang dalam di titik tumpu kolom luar, inset analogi `Jungkat-Jungkit`, lalu tampak oval 360 derajat `96` rangka saling mengunci dengan panah cincin gaya).
  5. `foreground` (`k: 0.62`): balok lantai beton dekat, papan kayu tepi perancah/bangku, dan pita rumput tepi luar stadion mengisi sepertiga bawah 9:16 tanpa mengganggu caption.
- **Sumber cahaya:** Berkas cahaya tajam dari bukaan atap stadion + *light beat* denyut peringatan saat beban menekuk baja (Beat 3) dan kilau biru-emas saat 96 rangka mengunci menjadi cincin penuh (Beat 4).
- **Ambient hidup:** Garis embusan angin melintas (Beat 3), partikel debu melayang di berkas cahaya analitis, dan denyut aliran gaya melingkar sepanjang cincin 360 derajat (Beat 4).

## 4. Storybook Texture (`Texture.tsx`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, mencakup 4 permukaan wajib `wall`, `floor`, `wood`, `fabric`):

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Kolom beton lingkar luar & dinding tribun (`wall`) | `plaster` / `stucco` + `slab` | Memberi karakter halaman buku cerita pada beton fasad dan dinding stadion |
| Pelataran Senayan, lantai tribun & jalan luar (`floor`) | `stone` + `patches` | Permukaan pelataran beton dan jalur akses penonton |
| Bangku kayu tribun era 1962 / papan perancah (`wood`) | `wood` / `woodV` | Tekstur kayu hangat pada elemen bangku dan perancah |
| Kain bendera/syal penonton & spanduk tribun (`fabric`) | `fabric` | Elemen kain di tepi tribun agar memenuhi daftar permukaan wajib |
| Pepohonan taman Senayan & rumput tepi stadion | `Foliage` (`leaf`), `GrassTuft` (`grass`, `grass2`) | Vegetasi di sekitar kompleks Gelora Bung Karno |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, peta lokasi Jakarta/Senayan, kartu/papan angka (`5.000 ton`, `1962`, `100.000`, `48 m`, `96`, `18 m`, `1993`), inset analogi `Jungkat-Jungkit`, panah gaya, tokoh manusia, dan wajah.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): siang cerah tropis teal-krem untuk Beat 1 dan Beat 2.
  - `night`: biru gelap analitis tanpa hitam pekat untuk Beat 3 (dipadukan mood `tension` saat beban menekan baja) dan Beat 4 (dipadukan mood `aha` / `cold` saat membedah kantilever dan cincin temu gelang).
  - `gold`: sore keemasan untuk Beat 5 (warisan Cagar Budaya 1993 dan payoff oval GBK).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan di `y ≈ 1344` (di dalam safe zone `bottom >= 320px`).
  - Properti angka (`5.000 ton`, `1962`, `100.000`, `48 m`, `96`, `18 m`, `1993`): Nunito tebal ukuran `type.size.hero` / `type.size.title`, angka kunci memakai `color.accent.primary`.
  - Label pendukung dan nama lokasi (`Senayan, Jakarta`, `Jungkat-Jungkit`, `Cagar Budaya`): `type.family.body` (Inter), `type.size.body` (`30`), panel `color.surface.panel`.
  - Badge channel: `CoverBadge` `THE ARCHITALES` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan & tempo channel; cerita dialog kopi di kabin mobil, 3 bidang datar tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Tekstur buku cerita & kedalaman multi-bidang nyata:** Mengaktifkan `storybook-paper` (`Texture.tsx`, paper `0.4`, line `0.32`) dan 5–6 bidang `DepthStage` dengan bukaan antar-rangka baja stadion, bukan bidang datar polos tanpa tekstur.
  2. **Panggung stadion monumental & irisan struktur melingkar:** Mengganti interior mobil dan dialog dua tokoh dengan stadion berskala 100.000 penonton, potongan melintang kantilever baja `48 m` / `18 m`, serta diagram cincin oval 360 derajat dari 96 rangka.
  3. **Properti geografi & teknik terintegrasi di koordinat set:** Mengganti timer HP dan cangkir kopi dengan peta Jakarta + pin Senayan, mistar skala `48 m` & `18 m`, inset analogi `Jungkat-Jungkit`, panah gaya tekan-tarik, dan lencana `Cagar Budaya · 1993`.
  4. **Lengkung pencahayaan 4 suasana bermotivasi fisik:** Memakai matahari siang Senayan (`day`), langit tegang beban angin (`tension`), sinar analitis irisan baja (`aha`), dan senja keemasan (`gold`) dengan *light beat* pada momen cincin terkunci.

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel The Architales (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna properti khusus Atap Temu Gelang GBK):** `color.prop.steelRoof`, `color.prop.steelTruss`, `color.prop.steelDark`, `color.prop.concreteLight`, `color.prop.pitchGreen`, `color.prop.pitchStripe`, `color.prop.seatRed`, `color.prop.forceTension`, `color.prop.forceStress`, `color.prop.senayanFoliage`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3)
- **Date:** 2026-12-26
