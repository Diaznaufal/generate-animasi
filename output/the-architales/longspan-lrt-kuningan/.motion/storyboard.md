# Storyboard: Longspan LRT Kuningan — Jembatan Kereta Beton Lengkung 148 Meter Tanpa Tiang Tengah

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `pov-3d` (`motion-kit/pov/` + `motion-kit/cinema/Cinema.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Render effects:** `.motion/render-fx.json` (`the-architales / pov-3d`)
- **Reference deviations:** (1) kamera 3D POV nyata berpindah dari trotoar Simpang Kuningan menengadah melewati 4 lapis jalan ke bentang lengkung `148 m` tanpa tiang tengah hingga masuk ke potongan rongga boks beton berkabel baja prategang (bukan panggung 2D datar kabin mobil), (2) tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dengan langit siang `daySky` kota Jakarta, (3) peta Simpang Kuningan di ruang gambar proyek (`affineTo`), kartu nama `Ir. Arvilla Delitriana (ITB)`, busur `Radius 115 m`, figur peraga `Pikulan 2 Ember`, animasi *balanced cantilever* di atas arus mobil tol, serta irisan kabel prategang menggantikan cangkir kopi/timer HP, (4) koreografi cahaya lintas 4 suasana kota Jakarta (`day`, `tension`, `aha`, `gold`).
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `THE ARCHITALES` & judul cover dari frame 0), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga bebas dari pita caption dan sudut lencana atas.
- **Stand-in, label dunia (`affineTo`), dan kostum:**
  - Figur `Insinyur Lapangan` (S01a, S05a) dan `Peraga Pikulan` (S04a) modern tanpa nama pada latar **masa kini** (2019–sekarang, Jakarta Selatan): rig `Person` (`motion-kit/pov/person.tsx`, tinggi `1,72 m`) dengan tampak depan, samping, dan belakang (`actor()`, `faceTurn` >= 14 frame), mengenakan kemeja kerja biru tua, rompi keselamatan kuning, celana gelap, dan helm proyek (S01a, S05a) atau pakaian harian modern polos sambil memikul dua ember air sama berat (S04a) sesuai persetujuan Gate 3. Tidak ada karikatur wajah tokoh nyata; perancang jembatan dikenalkan melalui kartu nama `Ir. Arvilla Delitriana (ITB)` di meja peta proyek pada S02a.
  - Label dunia dipetakan ke permukaan papan/meja/struktur 3D memakai `affineTo`: mistar lengkung `148 m`, penanda `Tanpa Tiang Tengah`, peta Jakarta Selatan + pin `Simpang Kuningan`, kartu nama `Ir. Arvilla Delitriana (ITB)`, papan `11 November 2019`, label `9.688,8 Ton`, busur `Radius 115 m`, label `4 Lapis Jalan`, tanda silang `Tiang Tengah`, panah melingkar `Gaya Puntir (Torsi)`, label `Pikulan 2 Ember`, papan `Balanced Cantilever`, papan pilar `20 m & 16 m`, label `Kabel Baja Prategang`, kartu sumber kecil (`ITB; Antara; Kompas; Clapeyron`), lencana `2 Rekor MURI · 2019`, papan `Uji Pondasi 4.400 Ton`, dan penanda `LRT Jabodebek`.

---

## Set Dunia 3D (Satuan Meter, `+y` Atas, `+z` Membentang Menyeberangi Simpang Kuningan Gatot Subroto–HR Rasuna Said)

### Set A: `simpang-kuningan-longspan-3d` (Simpang Kuningan 4 Lapis Jalan, Jembatan Lengkung Beton 148 m, Konstruksi Balanced Cantilever & Senja LRT — S01, S02b, S03, S04b, S04d, S05)
- **Ukuran ruang:**
  - **Empat lapis lalu lintas vertikal (`x = -28..+28 m`, `z = -38..+48 m`):**
    1. *Underpass* Kuningan di bawah permukaan (`y = -4,5 m`, aspal gelap `asphaltDark`).
    2. Jalan arteri Gatot Subroto–HR Rasuna Said & trotoar median (`y = 0,0 m`, aspal `asphalt`, marka `laneWhite`, taman median `GrassTuft` & `Foliage`, pagar kayu pembatas proyek `wood`, spanduk/kain proyek `fabric`).
    3. *Flyover* Tol Dalam Kota melintang (`y = +6,5 m`, deretan mobil `carRed`, `carBlue`, `carSilver`, `carYellow` mengalir terus).
    4. Jembatan lengkung *concrete box girder* LRT Jabodebek di level 4 (`y = +16,0..+20,0 m`, bentang utama `148 m`, radius lengkung `115 m`, bobot `9.688,8 ton`, ditopang dua pilar utama `20 m` dan `16 m` di kedua sisi persimpangan tanpa satu pun tiang di tengah tol).
  - **Cakrawala menara Kuningan & langit (`daySky`):** Barisan gedung bertingkat Jakarta Selatan (`towerFar`, `towerMid`, `towerGlass`, dan pantulan `towerGold` di senja S05) di bawah langit siang Jakarta `daySky` (S01, S02b), mendung gelap tegang (S03), biru analitis konstruksi (S04b, S04d), atau senja keemasan (S05).
  - **Subjek dinamis per adegan:** Rangkaian kereta LRT Jabodebek berlivery putih-merah (`lrtBody`, `lrtRed`, `lrtDark`) meluncur di kurva level 4 (S01, S02b, S05); siluet tiang tengah fiktif dicoret merah & panah merah gaya puntir (*torsi*) pada tikungan (S03); sepasang rangka *form traveler* (`formTraveler`) yang menumbuhkan segmen beton kiri-kanan seimbang dari dua pilar (`20 m & 16 m`) hingga bertemu presisi di atas arus mobil tol (S04b); serta kilau jalur tendon vertikal di pangkal pilar mengunci puntiran (S04d).
- **Posisi tokoh (`Person`, tinggi `1,72 m`):**
  - `Insinyur Lapangan` berdiri di tepi trotoar aman `(-3.2, 0.0, -14.5)` pada S01a (tampak 3/4 belakang mendongak melihat LRT melintas di level 4, `faceTurn` 14 frame).
  - `Insinyur Lapangan` berdiri di anjungan pandang tepi *flyover* `(4.4, 6.5, -12.0)` pada S05a (menoleh halus ke rangkaian LRT dan papan rekor MURI, `faceTurn` 14 frame).
- **Sumber cahaya:** Matahari siang Jakarta (S01, S02b), mendung gelap dengan kilat merah gaya puntir (S03), sorot biru analitis & *light beat* hijau-emas pertemuan segmen dan kunci tendon pilar (S04b, S04d), serta cahaya matahari senja keemasan memantul di menara dan kereta LRT (S05).

### Set B: `kuningan-design-office-and-box-cutaway` (Ruang Gambar Peta Jakarta Selatan, Ruang Peraga Pikulan & Irisan Rongga Boks Beton Prategang — S02a, S04a, S04c)
- **Ruang gambar proyek (`S02a`):** Dinding plaster krem (`plaster`, `officeWall`) dengan jendela menghadap siluet menara Kuningan, lantai panel bertekstur (`patches`), meja gambar kayu (`wood`, tinggi `0,78 m`, ukuran `2,2 m × 1,2 m` di `(3.0, 0, -0.4)`) beralas kain biru (`fabric`, `clothBlue`), menampilkan peta Jakarta Selatan + rute lengkung merah `Simpang Kuningan`, kartu nama `Ir. Arvilla Delitriana (ITB)`, dan papan `11 November 2019` (`affineTo`).
- **Ruang peraga analogi pikulan (`S04a`):** Ruang analitis biru (`aha`) berdinding plaster (`plaster`) dan lantai kerja (`patches`) dengan figur `Peraga Pikulan` (`Person`, `1,72 m` di `(0.0, 0.0, 0.0)`) berdiri tegak memikul batang kayu/bambu (`wood`, `bambooPole`) berujung dua ember air sama berat (`bucketBlue`, `bucketWater`) yang berayun halus seimbang kiri-kanan di atas satu tumpuan bahu, disertai kain alas peraga (`fabric`) dan papan `Pikulan 2 Ember` (`affineTo`).
- **Potongan 3D rongga boks beton berongga (`S04c`):** Irisan penampang melintang & memanjang *concrete box girder* melengkung (`concreteLight`, `concreteMid`, `concreteInner`) dalam skala dekat, menampilkan deretan saluran `Kabel Baja Prategang` (`tendonGold`, `tendonCyan`) yang ditarik kencang di dinding dan pelat boks beton untuk menahan momen lentur dan gaya puntir (`affineTo`).

---

## Ringkasan 5 Adegan & 12 Shot `pov-3d` (Estimasi 54,0 dtk / 1.620 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5. Semua 12 shot mematuhi batas `check-camera-plan.mjs` (pitch `<= 70°`, setiap potong mengubah minimal 2 dari tinggi/sudut/jarak, roll `<= 3,5°`, drift `<= 4,0`).

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Shot `pov-3d` | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_JembatanLengkungTol` | 1 | 0,0–7,7 | 0–231 | `establishing-shot` | `S01a` (OTS rendah trotoar mendongak ke LRT di level 4), `S01b` (lebar menengah bentang `148 m` `Tanpa Tiang Tengah` di atas arus tol) | `day` (`warm`) |
| `S02_Lokasi_SimpangKuningan2019` | 2 | 7,7–20,6 | 231–618 | `close-up-detail` | `S02a` (dekat meja peta Jakarta Selatan, `Ir. Arvilla Delitriana (ITB)` & `11 November 2019`), `S02b` (lebar tinggi panorama `Radius 115 m` & `9.688,8 Ton`) | `day` (`warm`) |
| `S03_Ancaman_EmpatLapisTorsi` | 3 | 20,6–28,8 | 618–864 | `comparison` | `S03a` (tinggi 3/4 tumpukan `4 Lapis Jalan` & coretan merah `Tiang Tengah`), `S03b` (miring menyamping panah merah `Gaya Puntir (Torsi)` di tikungan tajam) | `tension` (`night`) |
| `S04_Rahasia_BalancedCantileverPrategang` | 4 | 28,8–42,9 | 864–1287 | `cutaway` | `S04a` (ruang peraga `Pikulan 2 Ember`), `S04b` (animasi `Balanced Cantilever` dari pilar `20 m & 16 m` di atas tol aktif), `S04c` (irisan rongga boks `Kabel Baja Prategang`), `S04d` (tendon vertikal pilar mengunci torsi + kartu sumber) | `aha` (`night`) |
| `S05_Warisan_RekorMuriLrtKuningan` | 5 | 42,9–54,0 | 1287–1620 | `establishing-shot` | `S05a` (sedang anjungan senja emas, `2 Rekor MURI · 2019` & `Uji Pondasi 4.400 Ton`), `S05b` (lebar tarik mundur senja emas LRT melaju di atas Simpang Kuningan) | `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_JembatanLengkungTol` (Beat 1 — Inversion Hook)
- **Frame range:** `0–231` (est. 7,7 dtk; 18 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:kuningan-curved-longspan-3d`, `new:lrt-jabodebek-train-3d`, `kit:Person(modern-project-engineer)`
- **Cerita terbaca tanpa suara:** Dari trotoar Simpang Kuningan, seorang insinyur proyek mendongak melewati deretan mobil di *flyover* tol saat kereta LRT putih-merah meluncur di atas jembatan beton lengkung level 4, lalu kamera memotong melebar memperlihatkan bentang kosong `148 m` bertanda `Tanpa Tiang Tengah` melayang di atas arus tol padat.
- **Composition intent:** Membuka paradoks struktural dalam 3 detik pertama: jembatan kereta beton 148 meter menikung tajam di atas tol padat Jakarta tanpa satu pun tiang di tengah jalan. `CoverBadge` `THE ARCHITALES` dan judul cover tampil sejak frame 0.
- **Focal point:** Punggung `Insinyur Lapangan` (`1,72 m`) mendongak ke kereta LRT di tikungan beton level 4 (`S01a`), lalu ruang kosong di bawah bentang lengkung `148 m` dengan tanda `Tanpa Tiang Tengah` di atas arus mobil (`S01b`).
- **Environment and subject arrangement:** Set A (`simpang-kuningan-longspan-3d`). Di `S01a`, kamera berdiri rendah di trotoar (`y = 2,0 → 2,5 m`) menampilkan aspal dan trotoar (`patches` + `sand`), taman median (`GrassTuft` + `Foliage`), pagar kayu pembatas (`wood`), spanduk kain proyek (`fabric`), `Insinyur Lapangan`, mobil melintas di *flyover*, lengkungan boks beton level 4 bersama kereta LRT, menara Kuningan, dan langit `daySky`. Potong ke `S01b` di sudut menengah-tinggi seberang (`y = 8,2 → 9,0 m`) menampakkan seluruh bentang kosong `148 m` di atas arus tol dengan mistar lengkung `148 m` dan label `Tanpa Tiang Tengah`.
- **Lighting & ambient:** Mood `day` (`warm`); motivated lights: matahari siang Jakarta (`jakarta-day-sun`) + pantulan sinar di badan kereta LRT dan sisi boks beton (`viaduct-rim-sun`); `lightBeat` `sweep` sorot terang menyusuri busur `148 m` saat potong ke `S01b` pada f=117; ambient: awan bergeser di `daySky`, mobil melaju mulus di *flyover* dan jalan arteri, kereta LRT meluncur mengikuti tikungan, daun taman median bergoyang pelan.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `puppet-sway`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S01a` (`0–117`, OTS rendah 3/4 dari trotoar mendongak ke LRT di jembatan lengkung level 4): `keys: [{ at: 0, pos: [-5.8, 2.0, -22.5], target: [1.5, 13.5, 12.0], ease: "glide" }, { at: 117, pos: [-4.6, 2.5, -18.5], target: [2.0, 14.5, 14.0], ease: "settle" }]`, `drift: 2.2`, `focus: 36`, `dof: 0.16`.
  2. `S01b` (`117–231`, menengah-tinggi 3/4 sisi seberang menampakkan bentang kosong `148 m` tanpa tiang tengah, mengubah tinggi +5,70 m, sudut ~50°, jarak 1,28x): `keys: [{ at: 117, pos: [24.0, 8.2, -32.0], target: [-2.0, 11.5, 8.0], ease: "glide" }, { at: 231, pos: [21.0, 9.0, -28.0], target: [-2.0, 12.0, 9.0], ease: "settle" }]`, `drift: 1.8`, `focus: 45`, `dof: 0.15`.
- **focusPulls:** none
- **Transition:** Potong bersih pada ketukan beat minus 4 frame menuju meja peta ruang gambar proyek S02 (`reason`: peralihan dari paradoks bentang 148 m ke lokasi peta Simpang Kuningan dan perancangnya).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Lokasi_SimpangKuningan2019` (Beat 2 — Peta Simpang Kuningan, Arvilla Delitriana & Skala 9.688,8 Ton)
- **Frame range:** `231–618` (est. 12,9 dtk; 30 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:kuningan-map-drafting-table-3d`, `new:longspan-curve-scale-panorama-3d`
- **Cerita terbaca tanpa suara:** Di meja kayu ruang gambar proyek, pin merah menyala pada peta pertemuan jalan `Simpang Kuningan` Jakarta Selatan bersama kartu nama `Ir. Arvilla Delitriana (ITB)` dan papan `11 November 2019` (`S02a`), lalu kamera meluncur ke panorama atas Simpang Kuningan menampakkan busur `Radius 115 m` dan papan bobot beton `9.688,8 Ton` (`S02b`).
- **Composition intent:** Menempatkan lokasi Simpang Kuningan di peta Jakarta Selatan sekali dengan jelas, mengenalkan perancang Indonesia tanpa karikatur wajah, lalu memvisualkan skala ekstrem bobot beton hampir 9.700 ton pada tikungan radius 115 meter.
- **Focal point:** Peta Jakarta Selatan + pin `Simpang Kuningan`, kartu nama `Ir. Arvilla Delitriana (ITB)`, dan papan `11 November 2019` rata di meja kayu (`S02a`), lalu busur lengkung `Radius 115 m` dan label `9.688,8 Ton` di atas persimpangan (`S02b`).
- **Environment and subject arrangement:** Set B (`kuningan-design-office-and-box-cutaway`) di `S02a` dan Set A (`simpang-kuningan-longspan-3d`) di `S02b`. Di `S02a`, kamera mendekat 3/4 ke meja gambar kayu (`y = 0,78 m`, pitch `-28°`) beralas kain biru (`fabric`) di ruang berdinding plaster (`plaster`) berjendela terang; peta pertemuan Gatot Subroto–HR Rasuna Said, kartu nama `Ir. Arvilla Delitriana (ITB)`, dan papan `11 November 2019` dipetakan rata via `affineTo`. Potong ke `S02b` di sudut lebar tinggi 3/4 (`y = 26,0 → 27,5 m`) memperlihatkan tikungan beton penuh melingkungi simpangan dengan busur `Radius 115 m` dan papan `9.688,8 Ton`.
- **Lighting & ambient:** Mood `day` (`warm`); motivated lights: cahaya jendela ruang gambar & lampu arsitek (`drafting-table-lamp`) + matahari siang Jakarta menyapu boks beton (`kuningan-midday-sun`); `lightBeat` `pulse` pada f=295 saat pin `Simpang Kuningan` dan kartu `Ir. Arvilla Delitriana (ITB)` terkunci, serta `sweep` pada f=510 saat busur `Radius 115 m` dan `9.688,8 Ton` menyala penuh; ambient: denyut cincin peta, debu halus di berkas sinar jendela, awan Jakarta bergeser, arus mobil kecil di tol bawah.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S02a` (`231–420`, dekat 3/4 meja peta Jakarta Selatan, `Ir. Arvilla Delitriana (ITB)` & `11 November 2019`, mengubah tinggi -6,85 m, sudut ~68°, jarak 14,5x): `keys: [{ at: 231, pos: [1.1, 2.15, -2.5], target: [3.0, 0.78, -0.4], ease: "glide" }, { at: 420, pos: [1.55, 1.90, -1.95], target: [3.0, 0.78, -0.4], ease: "settle" }]`, `drift: 1.5`, `focus: 2.8`, `dof: 0.28`.
  2. `S02b` (`420–618`, lebar tinggi 3/4 panorama lengkungan penuh `Radius 115 m` & `9.688,8 Ton`, mengubah tinggi +24,1 m, sudut ~64°, jarak 22,5x): `keys: [{ at: 420, pos: [-26.0, 26.0, -40.0], target: [2.0, 14.0, 10.0], ease: "glide" }, { at: 618, pos: [-20.0, 27.5, -34.0], target: [2.0, 14.5, 11.0], ease: "settle" }]`, `drift: 2.0`, `focus: 56`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Crossfade 12 frame menuju langit mendung tegang S03 (`reason`: peralihan dari skala struktur ke ancaman nyata persimpangan bertingkat padat dan gaya puntir torsi di Beat 3).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Ancaman_EmpatLapisTorsi` (Beat 3 — Persimpangan 4 Lapis Padat & Gaya Puntir / Torsi)
- **Frame range:** `618–864` (est. 8,2 dtk; 19 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `new:four-level-intersection-stack-3d`, `new:curved-box-torsion-arrows-3d`
- **Cerita terbaca tanpa suara:** Di persimpangan gelap bertingkat yang dipadati kendaraan pada empat lapis jalan (`4 Lapis Jalan`), siluet tiang beton baru di tengah tol langsung dicoret merah (`Tiang Tengah`, `S03a`), lalu di dekat tikungan tajam panah merah melingkar `Gaya Puntir (Torsi)` memelintir sisi boks beton ke arah luar (`S03b`).
- **Composition intent:** Memvisualkan dua musuh rekayasa secara simultan: tidak ada sejengkal pun ruang di persimpangan empat lapis untuk tiang baru, sementara kurva tajam memicu gaya puntir (*torsi*) raksasa pada balok beton.
- **Focal point:** Irisan 4 tingkat jalan padat dan tanda silang merah di atas `Tiang Tengah` fiktif (`S03a`), lalu panah merah melingkar `Gaya Puntir (Torsi)` yang menekan dan memelintir penampang boks beton melengkung (`S03b`).
- **Environment and subject arrangement:** Set A (`simpang-kuningan-longspan-3d`) dalam suasana mendung gelap tegang (`tension`). Di `S03a`, kamera 3/4 sedang-tinggi (`y = 14,5 → 13,2 m`, Dutch roll `-2,0° → 1,5°`) menyorot penampang vertikal `4 Lapis Jalan` (*underpass*, arteri, *flyover* tol penuh mobil, jalur LRT) saat siluet tiang tengah muncul lalu dicoret tanda silang merah `Tiang Tengah`. Potong ke `S03b` sedang-dekat menyamping sejajar boks beton (`y = 17,5 → 16,8 m`, Dutch roll `-3,2° → 2,8°`) saat panah merah melingkar `Gaya Puntir (Torsi)` memutar dan menggetarkan siluet boks beton melengkung.
- **Lighting & ambient:** Mood `tension` (`night`); motivated lights: langit mendung gelap kota (`storm-overcast-sky`) + lampu sorot kendaraan tol & kilat peringatan merah pada panah torsi (`torsion-warning-glow`); `lightBeat` `flash` merah pada f=680 saat tiang fiktif dicoret dan `flash` merah puntiran pada f=790 saat panah `Gaya Puntir (Torsi)` memuncak; ambient: deretan lampu mobil melaju padat di bawah, getar genggam tegang (`drift: 3,8`), denyut lingkaran panah torsi.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `pulse-ripple`, `kinetic-whip`, `spring-pop`
- **Shots (`pov-3d`, frame absolut):**
  1. `S03a` (`618–741`, sedang-tinggi 3/4 irisan `4 Lapis Jalan` & coretan merah `Tiang Tengah`, mengubah tinggi -13,0 m, sudut ~52°, jarak 1,68x): `keys: [{ at: 618, pos: [18.0, 14.5, -24.0], target: [-1.0, 7.5, 4.0], roll: -2.0, ease: "glide" }, { at: 741, pos: [15.5, 13.2, -20.0], target: [-1.0, 7.0, 4.5], roll: 1.5, ease: "snap" }]`, `drift: 3.4`, `focus: 31`, `dof: 0.18`.
  2. `S03b` (`741–864`, sedang-dekat menyamping sejajar boks beton berpanah merah `Gaya Puntir (Torsi)`, mengubah tinggi +4,3 m, sudut ~60°, jarak 2,26x): `keys: [{ at: 741, pos: [-9.5, 17.5, -8.0], target: [1.0, 16.5, 2.5], roll: -3.2, ease: "glide" }, { at: 864, pos: [-7.8, 16.8, -5.8], target: [1.0, 16.2, 3.0], roll: 2.8, ease: "snap" }]`, `drift: 3.8`, `focus: 13`, `dof: 0.22`.
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.50]`, 18 frame) terbuka dari pusat penampang boks beton untuk menyingkap figur peraga `Pikulan 2 Ember` pada S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Rahasia_BalancedCantileverPrategang` (Beat 4 — Analogi Pikulan, Balanced Cantilever & Kabel Baja Prategang)
- **Frame range:** `864–1287` (est. 14,1 dtk; 33 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `product-ui-panel`, `new:pikulan-two-buckets-analogy-3d`, `new:balanced-cantilever-casting-3d`, `new:box-girder-prestress-tendons-cutaway-3d`, `new:pier-vertical-tendons-lock-3d`, `new:source-card-mini`
- **Cerita terbaca tanpa suara:** Di ruang peraga biru analitis, seorang figur memikul batang bambu dengan dua ember air sama berat yang seimbang di kiri-kanan bahunya (`Pikulan 2 Ember`, `S04a`); di Simpang Kuningan, segmen boks beton tumbuh berpasangan ke kiri dan kanan dari pilar `20 m & 16 m` (`Balanced Cantilever`) hingga menyatu tepat di atas mobil tol yang terus melaju (`S04b`); potongan rongga dalam boks beton menampakkan jalur `Kabel Baja Prategang` horizontal menyala terang (`S04c`), lalu tendon vertikal pada pilar mengunci panah torsi merah hingga sirna dan struktur tegak stabil di samping kartu sumber (`ITB; Antara; Kompas; Clapeyron`, `S04d`).
- **Composition intent:** Puncak "aha!" rekayasa dalam 4 potongan 3D berirama mengikuti setiap kalimat Beat 4: analogi pikulan dua ember (`S04a`), pengecoran berimbang kiri-kanan di atas tol aktif (`S04b`), irisan kabel baja prategang di dalam rongga boks (`S04c`), dan penguncian tendon vertikal di pilar + kartu sumber (`S04d`).
- **Focal point:** Keseimbangan kiri-kanan `Peraga Pikulan` (`S04a`), pertemuan segmen kiri-kanan *balanced cantilever* di atas arus tol (`S04b`), berkas kabel baja prategang menyala emas-biru di dalam dinding boks beton berongga (`S04c`), dan tendon vertikal di pilar yang mengunci gaya puntir disertai kartu sumber kecil (`S04d`).
- **Environment and subject arrangement:** Set B (`S04a`, `S04c`) dan Set A (`S04b`, `S04d`) dalam suasana biru analitis (`aha`).
  - `S04a` membingkai sedang figur `Peraga Pikulan` (`Person`, `1,72 m`) di ruang peraga berdinding plaster (`plaster`), lantai kerja (`patches`), dan kain alas peraga (`fabric`) memikul batang bambu (`wood`) dengan dua ember air sama berat berlabel `Pikulan 2 Ember` (`affineTo`).
  - `S04b` memotong sedang-lebar 3/4 di atas persimpangan Simpang Kuningan: dua pilar (`20 m & 16 m`) dipasangi rangka *form traveler* oranye (`formTraveler`) yang menumbuhkan segmen beton sepasang demi sepasang ke kiri dan kanan secara sinkron (`balanceGreen`) hingga segmen penutup bertemu di tengah di atas arus mobil tol aktif (`Balanced Cantilever`, `affineTo`).
  - `S04c` menyelam dekat ke potongan 3D rongga boks beton (`concreteInner`): kabel baja prategang horizontal (`tendonGold`, `tendonCyan`) di dinding dan pelat boks menegang menyala (`Kabel Baja Prategang`, `product-ui-panel` via `affineTo`).
  - `S04d` memotong sedang-rendah 3/4 di sambungan kepala pilar dan badan boks: deretan tendon vertikal di dalam pilar menyala biru-emas menarik kencang hingga panah merah torsi mereda menjadi kunci hijau stabil, disertai kartu sumber kecil (`ITB; Antara; Kompas; Clapeyron`, `affineTo`).
- **Lighting & ambient:** Mood `aha` (`night`); motivated lights: lampu sorot ruang peraga (`analogy-spot`) + sorot biru analitis pertemuan segmen (`cantilever-meeting-light`) + pendar emas-biru kabel prategang di dalam boks & pilar (`tendon-tension-glow`); `lightBeats`: `pulse` hijau-emas pada f=1052 saat dua lengan *balanced cantilever* bertemu presisi di tengah tol, dan `sweep` emas-biru pada f=1140 serta f=1238 saat kabel prategang boks dan pilar mengunci gaya puntir; ambient: ayunan seimbang ember air, mobil terus mengalir di bawah tol, alur cahaya menyusuri kabel prategang.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S04a` (`864–966`, sedang 3/4 ruang peraga `Pikulan 2 Ember`, mengubah tinggi -15,05 m, sudut ~48°, jarak 2,26x): `keys: [{ at: 864, pos: [2.8, 1.75, -4.6], target: [0.0, 1.25, 0.0], ease: "glide" }, { at: 966, pos: [2.2, 1.65, -3.8], target: [0.0, 1.25, 0.0], ease: "settle" }]`, `drift: 1.5`, `focus: 4.8`, `dof: 0.24`.
  2. `S04b` (`966–1086`, sedang-lebar 3/4 konstruksi `Balanced Cantilever` pilar `20 m & 16 m` di atas tol aktif, mengubah tinggi +16,85 m, sudut ~56°, jarak 9,95x): `keys: [{ at: 966, pos: [-22.0, 18.5, -34.0], target: [2.0, 14.0, 8.0], ease: "glide" }, { at: 1086, pos: [-17.5, 17.8, -28.0], target: [2.0, 14.5, 9.0], ease: "snap" }]`, `drift: 1.8`, `focus: 44`, `dof: 0.16`.
  3. `S04c` (`1086–1194`, dekat 3/4 potongan rongga boks `Kabel Baja Prategang`, mengubah tinggi -15,35 m, sudut ~62°, jarak 6,75x): `keys: [{ at: 1086, pos: [4.6, 2.45, -5.2], target: [0.0, 1.6, 0.0], ease: "glide" }, { at: 1194, pos: [3.6, 2.25, -4.0], target: [0.0, 1.6, 0.0], ease: "snap" }]`, `drift: 1.6`, `focus: 6.2`, `dof: 0.24`.
  4. `S04d` (`1194–1287`, sedang-rendah 3/4 tendon vertikal pilar mengunci torsi + kartu sumber, mengubah tinggi +8,25 m, sudut ~64°, jarak 4,62x): `keys: [{ at: 1194, pos: [-14.0, 10.5, -18.0], target: [1.5, 14.0, 3.0], ease: "glide" }, { at: 1287, pos: [-11.5, 11.2, -15.0], target: [1.5, 14.2, 3.5], ease: "settle" }]`, `drift: 1.6`, `focus: 24`, `dof: 0.18`.
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (42 frame sapuan cahaya senja keemasan Jakarta, tanpa memendekkan timeline) membawa penonton ke Simpang Kuningan saat LRT beroperasi di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Warisan_RekorMuriLrtKuningan` (Beat 5 — Dua Rekor MURI, Uji Pondasi 4.400 Ton & Payoff Senja)
- **Frame range:** `1287–1620` (est. 11,1 dtk termasuk buffer penutup 24 frame; 24 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:kuningan-muri-monument-overpass-3d`, `new:lrt-golden-hour-curve-panorama-3d`, `kit:Person(modern-project-engineer)`
- **Cerita terbaca tanpa suara:** Di tepi *flyover* bermandikan cahaya senja keemasan Jakarta, figur insinyur proyek menoleh ke rangkaian LRT Jabodebek yang melaju mulus di tikungan beton di atas arus kota bersama lencana `2 Rekor MURI · 2019` dan papan `Uji Pondasi 4.400 Ton` (`S05a`), lalu kamera menarik mundur lebar memperlihatkan lengkungan megah 148 meter di atas Simpang Kuningan pada cahaya senja keemasan (`S05b`).
- **Composition intent:** Menutup kisah dengan prestasi rekayasa insinyur Indonesia yang tercatat resmi di MURI dan beroperasi melayani warga Jakarta setiap hari, menggemakan kembali hook jembatan lengkung di atas tol dalam cahaya senja keemasan, dan berhenti bersih pada gambar payoff tanpa outro atau ajakan follow.
- **Focal point:** `Insinyur Lapangan`, lencana `2 Rekor MURI · 2019`, papan `Uji Pondasi 4.400 Ton`, dan rangkaian `LRT Jabodebek` melaju di level 4 (`S05a`), lalu panorama lebar lengkungan 148 m di atas arus tol senja Jakarta (`S05b`).
- **Environment and subject arrangement:** Kembali ke Set A (`simpang-kuningan-longspan-3d`) dalam state `gold`. `S05a` membingkai sedang 3/4 dari anjungan tepi *flyover* bertekstur (`patches`, pagar kayu/panel `wood`, kain spanduk proyek `fabric`, dinding pilar `plaster`) bersama `Insinyur Lapangan` (`faceTurn` 14 frame), lencana `2 Rekor MURI · 2019`, papan `Uji Pondasi 4.400 Ton` (`affineTo`), dan rangkaian kereta LRT meluncur di tikungan level 4. Potong ke `S05b` lebar tinggi (`pos: [-20.0, 21.0, -34.0] → [-28.5, 25.0, -45.5]`) menarik mundur tenang membuka panorama lengkungan utuh 148 m di atas Simpang Kuningan hingga akhir buffer penutup 24 frame.
- **Lighting & ambient:** Mood `gold` (`gold`); motivated lights: cahaya matahari senja rendah Jakarta (`jakarta-sunset-sun`) + pantulan emas di menara kaca Kuningan dan badan LRT (`lrt-gold-rim`); `lightBeat` `pulse` bloom keemasan pada f=1532 saat tarik mundur melambat; ambient: lampu kota dan kendaraan mulai menyala hangat, rangkaian LRT melaju mulus, awan senja bergeser, partikel cahaya sore lembut.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `staggered-cascade`, `spring-pop`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S05a` (`1287–1455`, sedang 3/4 anjungan tepi *flyover* senja emas bersama insinyur, `2 Rekor MURI · 2019` & `Uji Pondasi 4.400 Ton`, mengubah tinggi -2,80 m, sudut ~52°, jarak 1,28x): `keys: [{ at: 1287, pos: [8.4, 8.4, -18.5], target: [0.5, 13.5, 6.0], ease: "glide" }, { at: 1455, pos: [7.2, 8.8, -16.8], target: [0.5, 14.0, 7.5], ease: "settle" }]`, `drift: 1.5`, `focus: 25`, `dof: 0.2`.
  2. `S05b` (`1455–1620`, lebar tarik mundur senja keemasan lengkungan 148 m & LRT melintas termasuk 24 frame buffer akhir, mengubah tinggi +12,2 m, sudut ~46°, jarak 2,05x): `keys: [{ at: 1455, pos: [-20.0, 21.0, -34.0], target: [2.0, 14.5, 10.0], ease: "glide" }, { at: 1596, pos: [-27.5, 24.5, -44.0], target: [2.0, 15.0, 12.0], ease: "settle" }, { at: 1620, pos: [-28.5, 25.0, -45.5], target: [2.0, 15.2, 12.5], ease: "glide" }]`, `drift: 1.5`, `focus: 55`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Tidak ada (tahan tenang pada gambar payoff sampai akhir buffer 24 frame; tanpa outro).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit

Setiap pasangan adegan berurutan mengubah minimal 2 dimensi komposisi dan sudut ruang 3D:
1. **S01 -> S02:** Skala & ruang (OTS rendah trotoar mendongak ke LRT + bentang kosong `148 m` -> dekat miring ke bawah pada meja peta Jakarta Selatan di ruang gambar proyek, lalu melebar tinggi ke panorama `Radius 115 m` & `9.688,8 Ton`).
2. **S02 -> S03:** Cahaya & sudut (siang cerah panorama lengkungan -> mendung gelap tegang `tension` menatap penampang padat `4 Lapis Jalan`, lalu menyamping dekat dengan Dutch roll `-3,2° → 2,8°` pada panah merah `Gaya Puntir (Torsi)`).
3. **S03 -> S04:** Suasana & framing (gelap ancaman torsi -> kit transition `iris` menuju biru analitis `aha` bergerak dari ruang peraga `Pikulan 2 Ember`, melebar ke animasi `Balanced Cantilever` pilar `20 m & 16 m` di atas tol aktif, menyelam dekat ke potongan rongga boks `Kabel Baja Prategang`, hingga sedang-rendah penguncian tendon vertikal di pilar).
4. **S04 -> S05:** Cahaya & jarak (bedah analitis biru kabel prategang -> kit transition `light-leak` emas menuju anjungan senja bersama insinyur dan lencana `2 Rekor MURI · 2019`, lalu tarik mundur lebar panorama senja emas LRT melintasi Simpang Kuningan).

---

## Texture Plan (`Texture.tsx` + `texTf` untuk Gate 5 `production-spec.json`)
Mengikuti `style-direction.md` & `channel-defaults.json` (`motion-kit/cinema/Texture.tsx`, `paper: 0.4`, `line: 0.32`; setiap `TexOver` 3D memakai `tf={texTf(cs, worldPts)}`):
1. `office-walls-and-concrete-viaduct` (`wall`, S01–S05): `["plaster", "stone"]`
2. `toll-asphalt-and-work-floor` (`floor`, S01–S05): `["patches", "sand"]`
3. `drafting-desk-pikulan-and-barriers` (`wood`, S01, S02, S04, S05): `["wood", "woodV"]`
4. `blueprint-cloth-and-project-banners` (`fabric`, S01, S02, S04, S05): `["fabric"]`
5. `median-greenery-and-city-foliage` (S01, S02, S03, S05): `["grass", "leaf"]`

**Bebas tekstur:** `NarrationCaptions`, `CoverBadge`, peta Jakarta Selatan, semua angka/teks pada papan dan kartu (`affineTo`), mistar `148 m`, penanda `Tanpa Tiang Tengah`, kartu `Ir. Arvilla Delitriana (ITB)`, papan `11 November 2019`, label `9.688,8 Ton`, busur `Radius 115 m`, tanda `Tiang Tengah`, panah `Gaya Puntir (Torsi)`, kartu sumber kecil, lencana `2 Rekor MURI · 2019`, papan `Uji Pondasi 4.400 Ton`, panah gaya, dan figur manusia `Person`.

---

## Audio Plan (Target ~2,0 dtk/cue, 28 cue pada ~54,0 dtk)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik (S04) dan payoff (S05). SFX di tiap aksi fisik, semua dibuat lokal via generator SFX (`sfxlib.py`).
- **Narasi:** Satu trek utuh Edge-TTS `id-ID-ArdiNeural`, buffer akhir 24 frame pada gambar payoff.
- **Planned cues (28 cue lintas 5 adegan, mengikuti rentang volume `channel-defaults.json`):**
  - **S01 (4 cue):** `city-toll-traffic-loop` deru halus lalu lintas Tol Dalam Kota (loop `0.06`, f=0), `lrt-glide-whoosh` desis mulus kereta LRT melintas di level 4 (movement `0.17`, f=34), `whoosh-reveal` potong lebar menampakkan bentang kosong `148 m` (movement `0.16`, f=117), `span-measure-ping` mistar `148 m` & `Tanpa Tiang Tengah` terkunci (accent `0.30`, f=165).
  - **S02 (6 cue):** `whoosh` potong ke meja peta ruang gambar (movement `0.16`, f=233), `ping` pin `Simpang Kuningan` & kartu `Ir. Arvilla Delitriana (ITB)` muncul (accent `0.30`, f=295), `tap` papan `11 November 2019` muncul (accent `0.26`, f=358), `whoosh` potong lebar ke panorama tikungan (movement `0.17`, f=422), `concrete-weight-swell` bobot `9.688,8 Ton` & busur `Radius 115 m` tergambar (movement `0.16`, f=510), `radius-lock-chime` penanda `Radius 115 m` mengunci (accent `0.31`, f=565).
  - **S03 (5 cue):** `heavy-traffic-hum-loop` dengung padat 4 lapis kendaraan (loop `0.07`, f=620), `stack-layer-whoosh` tampilan 4 lapis jalan bertumpuk (movement `0.16`, f=650), `no-pier-buzz` coretan merah `Tiang Tengah` ditolak (accent `0.32`, f=680), `whoosh` potong menyamping ke boks beton melengkung (movement `0.16`, f=743), `torsion-creak-snap` tekanan puntiran `Gaya Puntir (Torsi)` memuncak (accent `0.33`, f=790).
  - **S04 (8 cue):** `iris-whoosh` terbuka ke ruang peraga `Pikulan 2 Ember` (movement `0.16`, f=868), `bucket-balance-clink` ayunan seimbang dua ember air (accent `0.27`, f=916), `whoosh` potong ke konstruksi `Balanced Cantilever` pilar `20 m & 16 m` (movement `0.16`, f=968), `segment-cast-tap` segmen beton kiri-kanan bertambah seimbang (accent `0.28`, f=1012), `cantilever-join-chime` dua lengan beton bertemu presisi di atas tol (accent `0.33`, f=1052), `whoosh-dive` menyelam ke irisan rongga boks beton (movement `0.17`, f=1088), `tendon-pull-zing` kabel baja prategang horizontal menegang (accent `0.34`, f=1140), `pier-tendon-lock` tendon vertikal pilar mengunci gaya puntir (accent `0.31`, f=1238).
  - **S05 (5 cue):** `light-leak-swell` sapuan cahaya senja keemasan Jakarta (movement `0.17`, f=1289), `golden-lrt-loop` laju halus LRT dan suasana senja kota (loop `0.05`, f=1322), `muri-badge-chime` lencana `2 Rekor MURI · 2019` & `Uji Pondasi 4.400 Ton` tampil (accent `0.31`, f=1378), `whoosh-soft` tarik mundur lebar panorama Simpang Kuningan (movement `0.15`, f=1458), `warm-land-swell` bloom senja keemasan pada gambar payoff (movement `0.17`, f=1532).

---

## Motion & Timing
- **Frame rate:** `30 fps`
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.*`, `motion.duration.*`, `motion.transition.overlapFrames: 20`).
- **Safe zones:** Dibaca dari `.motion/creative-brief.md` (`top >= 220px`, `bottom >= 320px`, `side >= 40px`).

## Sign-Off
- **Status:** APPROVED (Gate 4)
- **Date:** 2027-01-01
