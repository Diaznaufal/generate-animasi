# Style Direction: Jembatan Ampera Palembang — Jembatan Raksasa yang Dulunya Bisa Terangkat

## 1. Selected Preset & Traits
- **Base preset ID:** `faceless-2d-cutout` (terdaftar di `motion-video-plugin/style-library/catalog.json`, bawaan channel The Architales di `channel-defaults.json`)
- **Supported renderers (preset contract):** `svg`, `html-css` (tanpa Three.js; panggung `stage-2d`)
- **Compatible archetypes allow-list (untuk Gate 4):** `establishing-shot`, `close-up-detail`, `cutaway`, `comparison`, `split-screen`, `kinetic-interlude`
- **Composition trait:** `editorial-illustration`
- **Depth trait:** `layered-2d`
- **Texture trait:** `storybook-paper`
- **Typography trait:** `rounded-caption`
- **Lighting trait:** `midday-to-night-to-gold`
- **Motion trait:** `cutout-puppet`
- **Why this preset:** Mengikuti identitas visual resmi channel The Architales (`channel-defaults.json`), memadukan ilustrasi editorial buku cerita berlapis dengan kejelasan irisan mekanisme rekayasa angkat vertikal dan figur pembanding skala tanpa wajah.

## 2. Character & Environment Grammar
- **Character construction:** Memakai rig faceless standar (`motion-kit/art/Kit.tsx`) dengan siluet geometris sederhana, sendi membulat, dan kepala polos tanpa mata, alis, hidung, mulut, atau titik. Ekspresi dan arah perhatian dibaca dari postur, kemiringan kepala, dan gestur.
- **Peran tokoh, tempat, era & kostum:** Tidak ada tokoh sejarah bernama dan tidak ada dialog kutipan. Satu figur pengamat tanpa nama muncul di dermaga tepi Sungai Musi (Palembang, Sumatera Selatan) sebagai pembanding skala tinggi menara 63 meter dan penutup suasana Palembang hari ini (Beat 2 & Beat 4). Karena figur tersebut ditempatkan pada masa kini sebagai pengamat modern, ia memakai pakaian modern kasual polos lewat rig standar `Kit.tsx` (bukan kostum kerajaan/perang). Catatan ini dimintakan persetujuan pemilik di Gate 3.
- **Outline & stroke rules:** Garis luar organik gelap (`color.character.outline`) dengan ketebalan dari token `stroke.width.character` (`4.5`), `stroke.width.environment` (`4`), dan `stroke.width.panel` (`4`).
- **Environment & architectural grammar:** Siluet dua menara baja Jembatan Ampera setinggi 63 meter, rangka bentang tengah angkat vertikal, kabel dan roda katrol, dua bandul pemberat 500 ton, Sungai Musi, kapal barang, serta peta Sumatera Selatan digambar dari komponen SVG baru berbasis semantic tokens dan `projectExtensions` (tanpa warna hex hardcoded di komponen adegan).

## 3. Depth Stack (`DepthStage` — Skala `k`, `stage-2d`)

Semua set memakai skala `k` (`1` = bidang subjek/aktor, `k > 1` = lebih jauh, `k < 1` = foreground lebih dekat; 4–7 bidang per set; minimal satu bidang jauh `k >= 1.5` dan satu foreground `k < 1`).

### Set A — Lanskap Sungai Musi & Jembatan Ampera (Beat 1, Beat 2, Beat 4)
- **Bidang (jauh ke dekat):**
  1. `sky` (`k: 40`): gradien langit sesuai mood (`day` siang tropis di Beat 1–2, `gold` sore keemasan di Beat 4), matahari, dan awan bergeser.
  2. `far-city` (`k: 5.5`): siluet cakrawala tepian Seberang Ilir dan Seberang Ulu Palembang di kejauhan.
  3. `musi-river-far` (`k: 2.2`): bentangan permukaan Sungai Musi jauh, riak air bergerak, serta kapal barang yang melintas di bawah bentang tengah.
  4. `bridge-back` (`k: 1.3`): rangka baja belakang menara Ampera dan bukaan lengkung antar-tiang sehingga langit dan kota jauh terlihat jelas saat kamera bergerak.
  5. `actors` (`k: 1.0`): struktur utama Jembatan Ampera (dua menara 63 m dan bentang tengah yang terangkat naik di Beat 1 lalu terkunci untuk kendaraan di Beat 4), kartu peta lokasi Sumatera Selatan + pin Palembang (awal Beat 2), mistar skala `63 m`, papan `1970`, serta figur pengamat pembanding skala di dermaga.
  6. `foreground` (`k: 0.62`): pita dermaga kayu/beton tepi Sungai Musi dekat, tiang tambat rendah, kain peneduh tepi dermaga, dan rumpun rumput tepi sungai (`GrassTuft`) yang mengisi sepertiga bawah 9:16 di luar pita caption (`y ≈ 1344`) dan zona kartu atas.
- **Sumber cahaya:** Matahari tropis kanan-atas (Beat 1–2) dan matahari rendah sore keemasan di ufuk Sungai Musi (Beat 4), ditambah *light beat* kilau pada momen bentang terangkat dan momen terkunci `1970`.
- **Ambient hidup:** Riak air Sungai Musi mengalir, awan bergeser, burung sungai melintas, kapal dan kendaraan bergerak, serta rumput tepi sungai bergoyang.

### Set B — Irisan Mekanisme Menara & Bandul Pemberat (Beat 3)
- **Bidang (jauh ke dekat):**
  1. `sky` (`k: 40`): langit biru analitis (`aha` / `cold`) terlihat melalui jendela dan bukaan rangka baja menara.
  2. `far-river` (`k: 3.8`): garis permukaan Sungai Musi jauh dan siluet kapal kargo besar yang melintas tepat di bawah bentang tengah.
  3. `tower-shaft-back` (`k: 1.3`): dinding dan balok rangka baja bagian dalam menara dengan bukaan nyata untuk menopang efek *dolly-zoom*.
  4. `actors` (`k: 1.0`): irisan dekat dua menara menampilkan dua bandul pemberat (`2 x 500 ton`) yang bergerak turun saat roda katrol dan kabel baja menarik bentang tengah naik vertikal, panah arah beban, serta inset kecil analogi cara kerja lift.
  5. `foreground` (`k: 0.62`): balok baja dekat dan tepi lantai ruang mesin bawah yang mengisi sepertiga bawah 9:16 tanpa mengganggu caption.
- **Sumber cahaya:** Berkas cahaya miring menembus bukaan menara + *light beat* denyut hangat pada roda katrol dan label `500 ton`.
- **Ambient hidup:** Partikel debu halus melayang di berkas cahaya menara, putaran roda katrol dan getaran mikro kabel baja, serta gerak kapal melintas di bawah bentang.

## 4. Storybook Texture (`Texture.tsx`)

Mengikuti blok `texture` di `channel-defaults.json` (`paper: 0.4`, `line: 0.32`, `rough: false`, minimal 3 permukaan set mencakup `wall`, `floor`, `wood`, `fabric`):

| Permukaan Set | Layer `Texture.tsx` | Keterangan |
| :--- | :--- | :--- |
| Pilar beton penyangga & bangunan tepi sungai (`wall`) | `plaster` / `stucco` + `slab` | Menjaga rasa ilustrasi buku cerita pada struktur beton dan dinding kota |
| Lantai dermaga, tepian sungai & permukaan jalan (`floor`) | `stone` + `patches` / `sand` | Permukaan dermaga dan bahu jalan jembatan |
| Papan dermaga tepi Sungai Musi & perahu kayu (`wood`) | `wood` / `woodV` | Tekstur kayu dermaga dan perahu sungai |
| Kain peneduh / bendera kecil dermaga (`fabric`) | `fabric` | Elemen kain tepi dermaga agar memenuhi daftar permukaan wajib |
| Pepohonan tepi kota & rumput tepi sungai | `Foliage` (`leaf`), `GrassTuft` (`grass`, `grass2`) | Vegetasi tepian Sungai Musi |

- **Wajib tanpa tekstur (polos):** `NarrationCaptions`, `CoverBadge`, peta inset, kartu/papan angka (`63 m`, `500 ton`, `1970`), inset analogi lift, tokoh manusia, dan wajah.

## 5. Light States & Typography
- **Light States (`lightStates` di `.motion/style-tokens.json`):**
  - `warm` (default): siang cerah tropis teal-krem untuk Beat 1 dan Beat 2.
  - `night`: biru gelap analitis tanpa hitam pekat untuk Beat 3 (dipadukan mood `aha` / `cold` di `Cinema.tsx` saat membedah mekanisme bandul pemberat).
  - `gold`: sore keemasan untuk Beat 4 (status tetap sejak 1970 dan payoff Sungai Musi).
- **Typography:**
  - Caption (`NarrationCaptions`): `type.family.display` (Nunito tebal), `type.size.caption` (`60`), warna `color.text.primary`, outline tipis `color.surface.panel`, 1–2 kata per tampilan di `y ≈ 1344` (di dalam safe zone `bottom >= 320px`).
  - Properti angka (`63 m`, `500 ton`, `1970`): Nunito tebal ukuran `type.size.hero` / `type.size.title`, angka kunci memakai `color.accent.primary`.
  - Label pendukung dan nama lokasi (`Palembang, Sumsel`, `Lift`): `type.family.body` (Inter), `type.size.body` (`30`), panel `color.surface.panel`.
  - Badge channel: `CoverBadge` `THE ARCHITALES` + judul cover tampil sejak frame 0.

## 6. Originality & Reference Deviations
- **Reference summary:** `output/the-architales/_look-reference` (video acuan tampilan & tempo channel; cerita dialog kopi di kabin mobil, 3 bidang datar tanpa tekstur).
- **Deliberate deviations (4 penyimpangan terencana):**
  1. **Tekstur buku cerita & kedalaman multi-bidang nyata:** Mengaktifkan `storybook-paper` (`Texture.tsx`, paper `0.4`, line `0.32`) dan 5–6 bidang `DepthStage` dengan bukaan struktur menara, bukan bidang datar polos tanpa tekstur.
  2. **Panggung infrastruktur sungai vertikal & *cutaway* mekanisme angkat:** Mengganti interior mobil dan dialog dua tokoh dengan dua menara baja 63 m di atas Sungai Musi serta irisan ruang katrol dan bandul pemberat 500 ton.
  3. **Properti geografi & teknik terintegrasi di koordinat set:** Mengganti timer HP dan cangkir kopi dengan peta Sumatera Selatan + pin Palembang, mistar skala `63 m`, panah gaya bandul, inset analogi lift, dan papan tahun `1970`.
  4. **Lengkung pencahayaan 3 suasana bermotivasi fisik:** Memakai matahari Sungai Musi (`day`), cahaya celah menara analitis (`aha`/`cold`), dan sinar sore keemasan (`gold`) dengan *light beat* pada momen angkat dan kunci bentang.

## 7. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json` (dihasilkan lewat `motion-video-plugin/scripts/resolve-style-tokens.mjs`)
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** 16 override bawaan channel The Architales (`color.background.*`, `color.environment.*`, `color.accent.*`, `color.surface.panel`, `color.text.*`, `type.family.display`, `type.size.caption`, `type.size.body`, `space.safe.*`, `motion.transition.overlapFrames`).
- **Project extensions (warna properti khusus Jembatan Ampera):** `color.prop.amperaRed`, `color.prop.amperaRedDark`, `color.prop.steelCable`, `color.prop.counterweight`, `color.prop.musiWater`, `color.prop.musiWaterDeep`, `color.prop.shipHull`, `color.prop.riverFoliage`.

## 8. Sign-Off
- **Status:** APPROVED (Gate 3)
- **Date:** 2026-12-25
