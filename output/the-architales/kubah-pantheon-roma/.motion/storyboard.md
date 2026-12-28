# Storyboard: Kubah Pantheon Roma — Kubah Beton Tanpa Besi Berlubang di Puncaknya

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `pov-3d` (`motion-kit/pov/` + `motion-kit/cinema/Cinema.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) kamera 3D POV nyata di dalam rotunda dan irisan kubah Pantheon (bukan bidang 2D datar kabin mobil), (2) tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dengan langit siang `daySky` di balik *oculus*, (3) meja peta Italia–Roma (`affineTo`), potongan gradasi beton `6 m → 1,5 m`, analogi mangkuk terbalik, 140 cekungan, cincin tekan bata, dan lantai marmer cembung menggantikan cangkir kopi/timer HP, (4) koreografi sorot cahaya *oculus* lintas 4 suasana (`day`, `tension`, `aha`, `gold`).
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `THE ARCHITALES` & judul cover dari frame 0), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga bebas dari pita caption dan sudut lencana atas.
- **Stand-in, label dunia (`affineTo`), dan kostum:**
  - Figur pengunjung modern tanpa nama di lantai marmer rotunda (S01, S02, S05): rig `Person` (`motion-kit/pov/person.tsx`, tinggi `1,72 m`) dengan tampak depan, samping, dan belakang (`actor()`, `faceTurn` >= 8 frame), berpakaian kasual modern polos sesuai latar Pantheon hari ini (disetujui pada Gate 3). Tidak ada tokoh sejarah bernama dan tidak ada wajah karikatur tokoh nyata.
  - Label dunia dipetakan ke permukaan papan/meja/dinding 3D memakai `affineTo`: `Tanpa Besi Tulangan`, peta Italia + pin `Kota Roma, Italia`, `126 M`, mistar `43,3 m`, `~8,9 m`, `Tekanan Samping`, `6 m → 1,5 m`, `Batu Berat → Batu Apung`, `Mangkuk Terbalik Tipis`, `140 Cekungan`, `Cincin Tekan`, kartu sumber kecil (`Mark & Hutchinson; Lancaster; Britannica`), `~1.900 Tahun`, `Warisan Dunia UNESCO · 1980`.

---

## Set Dunia 3D (Satuan Meter, `+y` Atas, `+z` Kedalaman)

### Set A: `pantheon-rotunda` (Serambi Pilar & Ruang Rotunda — S01, S02, S05)
- **Ukuran ruang:** Rotunda silinder berdiameter **43,3 m** (`R = 21,65 m`, titik pusat lantai `(0, 0, 0)`), drum dinding setinggi `21,65 m`, kubah setengah bola naik hingga `y = 43,3 m` dengan 5 tingkat cekungan kotak (*coffer*) dan lubang terbuka *oculus* di puncak (`R = 4,45 m`, diameter `~8,9 m`) berbingkai cincin tekan batu bata.
- **Bukaan & luar ruang:** Pintu serambi selatan di `z = -21,65 m` (lebar `7,0 m`, tinggi `11,0 m`) membuka ke barisan pilar serambi (*portico*, `z = -23..-31 m`), pelataran Roma, cemara Mediterania (`Foliage`, `z = -36..-44 m`), dan langit `daySky` dengan pendar matahari serta awan bergerak yang terlihat lewat serambi dan *oculus*.
- **Lantai & perabot (tinggi nyata dalam meter):**
  - Lantai marmer cembung halus (`y = 0,08 m` di pusat melandai ke `y = 0,0 m` di tepi dinding).
  - Meja peta marmer di dekat serambi (`x = -2,2, z = -14,5`, tinggi meja `0,78 m`, ukuran `1,8 m × 1,1 m`) memetakan peta Italia–Roma dan angka `126 M` via `affineTo`.
  - Bangku kayu pengunjung (`wood`, `x = ±13,5, z = -6,0`, tinggi dudukan `0,45 m`, panjang `2,6 m`).
  - Tirai/tali pembatas ruang museum (`fabric`, `x = ±6,5, z = -18,5`, tinggi `1,05 m`, warna `color.prop.clothAccent`).
- **Posisi tokoh (`Person`, tinggi `1,72 m`):**
  - `Pengunjung A` berdiri di `(0.8, 0.08, -2.2)` menghadap kubah/depan (tampak belakang tiga perempat di S01a, tampak depan/samping di S01b & S02b, siluet senja di S05b).
  - `Pengunjung B` berdiri di `(-3.4, 0.06, 3.5)`, menoleh halus (`faceTurn` selama 14 frame) ke arah plakat dinding dan *oculus* sehingga terlihat dari depan maupun belakang.
- **Sumber cahaya:** Sorot matahari nyata masuk miring dari *oculus* (`(0, 43.3, 0)`), cahaya pintu serambi, dan pendar lembut lampu dinding relung pilaster.

### Set B: `pantheon-cutaway` (Irisan Kubah Beton, Uji Beban & Lantai Cembung — S03, S04)
- **Ukuran ruang:** Rotunda berdiameter `43,3 m` dan tinggi `43,3 m` yang dibelah terbuka pada separuh depan (`z < 0`) agar kamera 3D melihat penampang ketebalan dinding dari sudut tiga perempat sambil tetap melihat setengah kubah bercekungan di belakangnya.
- **Irisan ketebalan cangkang & lapisan material:**
  - Pangkal drum dan bawah kubah (`y = 0..24 m`): tebal **6,0 m**, batu travertin dan tufa berat (`color.prop.travertine`, `color.prop.tuffStone`).
  - Zona tengah (`y = 24..34 m`): menipis ke `~3,2 m`, tufa dan lapisan bata Romawi (`color.prop.romanBrick`).
  - Zona puncak (`y = 34..43,3 m`): menipis ke **1,5 m**, batu apung vulkanik terang (`color.prop.pumiceLight`), diakhiri cincin tekan bata melingkar di bibir *oculus*.
- **Perabot & lantai:** Meja peraga kayu (`wood`) beralas kain (`fabric`) di `(6.5, 0, -8.5)` setinggi `0,76 m` berisi model fisik analogi mangkuk terbalik tipis (`Mangkuk Terbalik Tipis`) dan kartu sumber kecil (`affineTo`); lantai marmer cembung (`y = 0,08 → 0,0 m`) menampung tetes hujan di S03b dan riak air mengalir keluar di S04d.
- **Sumber cahaya:** Cahaya awan badai dingin dari *oculus* (S03), lalu sorot analitis atas dan pendar biru-emas cincin tekan *oculus* (S04).

---

## Ringkasan 5 Adegan & 10 Shot `pov-3d` (Estimasi 55,2 dtk / 1.656 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5. Semua 10 shot lolos batas `check-camera-plan.mjs` (pitch `<= 70°`, setiap potong mengubah minimal 2 dari tinggi/sudut/jarak, gerak kamera mulus).

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Shot `pov-3d` | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_KubahTerbuka` | 1 | 0,0–6,4 | 0–192 | `establishing-shot` | `S01a` (OTS rendah), `S01b` (lebar tinggi 3/4) | `day` (`warm`) |
| `S02_Lokasi_Skala43m` | 2 | 6,4–17,1 | 192–513 | `close-up-detail` | `S02a` (dekat meja peta), `S02b` (lebar skala 43,3 m) | `day` (`warm`) |
| `S03_Ancaman_RetakHujan` | 3 | 17,1–25,3 | 513–759 | `comparison` | `S03a` (irisan retak miring), `S03b` (rendah hujan di lantai) | `tension` (`night`) |
| `S04_Rahasia_SusunanBeton` | 4 | 25,3–42,4 | 759–1272 | `cutaway` | `S04a` (daki irisan), `S04b` (meja mangkuk), `S04c` (cincin puncak), `S04d` (lantai cembung) | `aha` (`night`) |
| `S05_Warisan_Unesco` | 5 | 42,4–55,2 | 1272–1656 | `establishing-shot` | `S05a` (sedang plakat UNESCO), `S05b` (lebar tarik mundur senja) | `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_KubahTerbuka` (Beat 1 — Inversion Hook)
- **Frame range:** `0–192` (est. 6,4 dtk; 15 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:pantheon-rotunda-3d`, `new:oculus-sunbeam-3d`, `new:no-rebar-plaque`, `kit:Person(modern-visitor)`
- **Cerita terbaca tanpa suara:** Seorang pengunjung berdiri kecil di lantai marmer Pantheon mendongak ke kubah beton raksasa bercekungan dengan papan besi tulangan dicoret dan sorot matahari jatuh langsung dari lubang terbuka di puncak.
- **Composition intent:** Membuka paradoks secara spasial sejak frame 0: merasakan langsung skala manusia kecil di bawah bentang beton murni terbuka tanpa tiang tengah. `CoverBadge` `THE ARCHITALES` dan judul cover tampil sejak frame 0.
- **Focal point:** Siluet `Pengunjung A` mengarah ke lengkung kubah bercekungan dan sorot cahaya *oculus* (`S01a`), lalu sudut tinggi tiga perempat menyeberangi ruang bundar memperlihatkan bentang bebas tiang (`S01b`).
- **Environment and subject arrangement:** Set A (`pantheon-rotunda`). Di `S01a` kamera berdiri rendah di belakang bahu `Pengunjung A` (tampak belakang) memandang dinding melingkar 3/4, papan `Tanpa Besi Tulangan` (`affineTo`), dan lubang langit terbuka di atas. Potong ke `S01b` di sisi seberang pada ketinggian 4,8 m agar `Pengunjung A` terlihat dari depan-samping bersama bangku kayu (`wood`) dan tirai pembatas (`fabric`) di tepi lantai marmer.
- **Lighting & ambient:** Mood `day` (`warm`); motivated lights: sinar matahari *oculus* (`oculus-sun`) + berkas cahaya miring (`oculus-beam`); `lightBeat` `sweep` hangat pada f=48 saat *oculus* disorot; ambient: awan meluncur di `daySky` lewat lubang puncak, partikel debu berkilau dalam berkas sinar.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `puppet-sway`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S01a` (`0–96`, OTS rendah 3/4 di belakang `Pengunjung A`): `keys: [{ at: 0, pos: [-2.6, 1.35, -7.2], target: [0.6, 14.5, 8.5], ease: "glide" }, { at: 96, pos: [-1.4, 1.55, -5.8], target: [0.2, 22.0, 6.0], ease: "glide" }]`, `drift: 2`, `focus: 16`, `dof: 0.2`.
  2. `S01b` (`96–192`, lebar tinggi 3/4 menyeberangi rotunda, mengubah tinggi +3,45 m, sudut ~135°, dan jarak): `keys: [{ at: 96, pos: [12.5, 4.8, 9.5], target: [-0.8, 12.0, -3.5], ease: "glide" }, { at: 192, pos: [10.2, 5.4, 8.2], target: [0.0, 15.5, -2.0], ease: "settle" }]`, `drift: 2`, `focus: 18`, `dof: 0.15`.
- **focusPulls:** none
- **Transition:** Potong langsung bersih pada ketukan beat minus 4 frame menuju meja peta di serambi S02 (`reason`: perpindahan dari ruang utama rotunda ke meja peta lokasi serambi pada satu bangunan yang sama).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Lokasi_Skala43m` (Beat 2 — Peta Roma, Tahun 126 M & Skala 43,3 m / ~8,9 m)
- **Frame range:** `192–513` (est. 10,7 dtk; 25 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:italy-rome-map-table-3d`, `new:scale-ruler-43m-3d`, `kit:Person(modern-visitor)`
- **Cerita terbaca tanpa suara:** Di meja peta marmer dekat serambi, pin menyala di `Kota Roma, Italia` dengan angka `126 M`, lalu sudut melebar di dalam rotunda menampilkan mistar `43,3 m` di lantai marmer jauh melampaui tinggi pengunjung dan bingkai ukur `~8,9 m` di puncak kubah.
- **Composition intent:** Memenuhi syarat peta lokasi di awal dan perbandingan skala bangunan nyata terhadap tubuh manusia (`1,72 m`) dalam ruang 3D `pov-3d`.
- **Focal point:** Peta Italia–Roma dan papan `126 M` terbaring rata di atas meja marmer (`S02a`), lalu garis ukur bentang `43,3 m` melintasi lantai dan bingkai *oculus* `~8,9 m` di atas `Pengunjung A` dan `Pengunjung B` (`S02b`).
- **Environment and subject arrangement:** Set A (`pantheon-rotunda`). Di `S02a` kamera mendekat sudut 3/4 ke meja peta (`y = 0,78 m`, pitch `-24°..-29°`) dengan pilar serambi dan cemara Mediterania terlihat di bukaan belakang; pin `Kota Roma, Italia` berdenyut dan plakat `126 M` muncul. Potong ke `S02b` di sisi barat-selatan rotunda (`y = 3,2 → 4,2 m`) membuka seluruh ruang 43,3 m dengan mistar lantai `43,3 m` (`affineTo`), `Pengunjung B` menoleh halus (`faceTurn` 14 frame), dan penanda diameter *oculus* `~8,9 m`.
- **Lighting & ambient:** Mood `day` (`warm`); motivated light: cahaya pintu serambi (`portico-daylight`) + `lightBeat` `pulse` pada f=245 saat pin Roma terkunci; ambient: denyut cincin peta, debu di cahaya serambi, awan bergerak di langit `daySky`.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S02a` (`192–345`, 3/4 dekat meja peta di serambi, mengubah tinggi -2,65 m, sudut ~85°, dan jarak 6x): `keys: [{ at: 192, pos: [-4.2, 2.15, -16.8], target: [-2.2, 0.78, -14.5], ease: "glide" }, { at: 345, pos: [-3.5, 1.85, -15.9], target: [-2.2, 0.78, -14.5], ease: "settle" }]`, `drift: 1.5`, `focus: 3.1`, `dof: 0.35`.
  2. `S02b` (`345–513`, lebar rotunda menyorot mistar `43,3 m` dan *oculus* `~8,9 m`, mengubah tinggi +1,05 m dan jarak 7,7x): `keys: [{ at: 345, pos: [-13.5, 3.2, -13.0], target: [2.5, 9.5, 6.0], ease: "glide" }, { at: 513, pos: [-9.5, 4.2, -11.5], target: [1.0, 14.0, 4.5], ease: "glide" }]`, `drift: 2`, `focus: 21`, `dof: 0.15`.
- **focusPulls:** none
- **Transition:** Crossfade 12 frame menuju Set B gelap (`reason`: peralihan dari ruang rotunda utuh siang hari ke model irisan kubah gelap untuk uji ancaman retak dan hujan di Beat 3).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Ancaman_RetakHujan` (Beat 3 — Ancaman Dorongan Melebar, Retak & Hujan)
- **Frame range:** `513–759` (est. 8,2 dtk; 19 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `new:pantheon-cutaway-3d`, `new:stress-crack-overlay-3d`, `new:oculus-rain-3d`
- **Cerita terbaca tanpa suara:** Pada irisan dinding kubah yang gelap, panah merah `Tekanan Samping` mendorong sisi beton melebar hingga muncul garis retak di pangkalnya, lalu di sudut rendah lantai marmer hujan turun langsung menembus lubang puncak.
- **Composition intent:** Memvisualisasikan dua ancaman fisik nyata tanpa besi tulangan: tegangan tarik melingkar yang mendorong sisi kubah melebar serta air hujan yang masuk langsung lewat *oculus*.
- **Focal point:** Pangkal irisan dinding kubah bergetar dengan panah merah dan garis retak (`S03a`), lalu rintik hujan memercik jatuh di atas ubin marmer gelap (`S03b`).
- **Environment and subject arrangement:** Set B (`pantheon-cutaway`) dalam suasana gelap mendung (`tension`). Di `S03a` kamera berada di elevasi `13,5 → 15,0 m` dengan sudut miring Dutch `roll: -4° → 3°` menyorot sisi irisan kubah yang didorong panah merah melebar (`flow-arrow-connector`) hingga garis retak uji menyala. Potong ke `S03b` sangat rendah (`y = 0,95 m`) menyapu lantai marmer gelap saat garis hujan turun miring dari *oculus* memunculkan percikan di lantai.
- **Lighting & ambient:** Mood `tension` (`night`); motivated light: cahaya badai dingin dari *oculus* (`storm-oculus`) + `lightBeat` `flash` dingin pada f=575 saat retak menyala; ambient: getaran genggam (`drift: 5`), garis hujan miring turun dari *oculus*, percikan rintik air di lantai.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `pulse-ripple`, `kinetic-whip`, `spring-pop`
- **Shots (`pov-3d`, frame absolut):**
  1. `S03a` (`513–648`, elevasi menengah 3/4 pada pangkal irisan kubah, Dutch roll, mengubah tinggi +10,3 m dan sudut ~35°): `keys: [{ at: 513, pos: [16.5, 13.5, -18.5], target: [18.5, 19.5, 0.5], roll: -4, ease: "glide" }, { at: 648, pos: [13.0, 15.0, -14.8], target: [17.5, 20.5, 1.0], roll: 3, ease: "snap" }]`, `drift: 5`, `focus: 18`, `dof: 0.2`.
  2. `S03b` (`648–759`, sudut rendah di lantai marmer saat hujan turun, mengubah tinggi -12,55 m, sudut ~30°, dan jarak 1,5x): `keys: [{ at: 648, pos: [-6.5, 0.95, -9.5], target: [0.5, 2.8, 1.5], roll: 0, ease: "glide" }, { at: 759, pos: [-4.8, 1.15, -7.8], target: [0.0, 1.6, 0.5], roll: 0, ease: "settle" }]`, `drift: 4`, `focus: 11`, `dof: 0.25`.
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.45]`, 18 frame) terbuka dari pusat ruang irisan untuk menyingkap bedah susunan beton pada S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Rahasia_SusunanBeton` (Beat 4 — Beton 6 m → 1,5 m, Mangkuk & 140 Cekungan, Cincin Bata & Lantai Cembung)
- **Frame range:** `759–1272` (est. 17,1 dtk; 40 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `new:pantheon-cutaway-3d`, `new:graded-layers-callout-3d`, `new:bowl-analogy-bench-3d`, `new:compression-ring-3d`, `new:convex-drainage-floor-3d`, `new:source-card-mini`
- **Cerita terbaca tanpa suara:** Kamera mendaki irisan dinding yang menipis dari `6 m` batu gelap ke `1,5 m` batu apung terang, lalu menyorot model `Mangkuk Terbalik Tipis` di meja kayu bersama `140 Cekungan`, mengunci ke `Cincin Tekan` bata menyala di puncak, dan menyusuri lantai marmer cembung yang mengalirkan air hujan keluar.
- **Composition intent:** Puncak "aha!" rekayasa dalam 4 potongan 3D yang dinamis: irisan penipisan material (`S04a`), analogi meja peraga & 140 cekungan (`S04b`), cincin tekan bata puncak (`S04c`), dan solusi drainase lantai cembung (`S04d`).
- **Focal point:** Gradasi warna dan ketebalan irisan `6 m → 1,5 m` (`S04a`), mangkuk terbalik di meja peraga berlatar deretan cekungan (`S04b`), cincin bata bercahaya di *oculus* (`S04c`), serta kurva lantai cembung berriak air (`S04d`).
- **Environment and subject arrangement:** Set B (`pantheon-cutaway`) dalam suasana biru analitis (`aha`).
  - `S04a` mendaki lembut di luar sisi kiri irisan kubah (`y = 12 → 29,5 m`) menampakkan lapis travertin gelap (`6 m`), tufa-bata tengah, hingga batu apung terang (`1,5 m`) dengan label ukur.
  - `S04b` turun mendekati meja peraga kayu (`wood`) beralas kain (`fabric`) dengan model `Mangkuk Terbalik Tipis`, kartu sumber kecil (`Mark & Hutchinson; Lancaster; Britannica`, `affineTo`), dan barisan `140 Cekungan` kubah terlihat megah di belakangnya.
  - `S04c` naik ke ketinggian `31 → 27,5 m` menyorot cincin tekan batu bata di bibir *oculus* dengan panah biru-emas (`flow-arrow-connector`) saling mengunci stabil.
  - `S04d` menukik rendah (`y = 1,05 m`) menyusuri profil lantai marmer cembung yang mengalirkan riak air hujan dari bawah *oculus* menuju saluran tepi.
- **Lighting & ambient:** Mood `aha` (`night`); motivated lights: pendar cincin puncak (`analytical-ring-glow`) + sorot analitis irisan (`section-key`); `lightBeats`: `pulse` terang pada f=880 saat batu apung `1,5 m` menyala dan `sweep` biru-emas pada f=1140 saat cincin bata terkunci; ambient: partikel debu analitis, denyut aliran gaya melingkar, riak air hujan mengalir di lantai cembung.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S04a` (`759–945`, daki 3/4 menyusuri irisan `6 m → 1,5 m`, mengubah tinggi +11,05 m, sudut ~52°, jarak 2,0x): `keys: [{ at: 759, pos: [-12.0, 12.0, -24.0], target: [-20.5, 16.5, 0.5], ease: "glide" }, { at: 945, pos: [-9.5, 29.5, -19.5], target: [-16.0, 34.5, 0.5], ease: "glide" }]`, `drift: 1.5`, `focus: 23`, `dof: 0.15`.
  2. `S04b` (`945–1110`, 3/4 dekat meja peraga mangkuk & `140 Cekungan`, mengubah tinggi -9,95 m, sudut ~57°, jarak 6,8x): `keys: [{ at: 945, pos: [4.2, 2.05, -11.4], target: [6.5, 1.05, -8.5], ease: "glide" }, { at: 1110, pos: [4.9, 1.95, -10.6], target: [6.5, 1.35, -8.2], ease: "settle" }]`, `drift: 1.5`, `focus: 3.5`, `dof: 0.3`.
  3. `S04c` (`1110–1195`, tinggi 3/4 menyorot `Cincin Tekan` bata di *oculus*, mengubah tinggi +28,95 m, sudut ~70°, jarak 5,8x): `keys: [{ at: 1110, pos: [10.5, 31.0, -16.5], target: [0.0, 41.5, 0.0], ease: "glide" }, { at: 1195, pos: [9.2, 27.5, -14.5], target: [0.0, 38.0, 0.0], ease: "snap" }]`, `drift: 1.5`, `focus: 20`, `dof: 0.15`.
  4. `S04d` (`1195–1272`, rendah 3/4 menyapu lantai cembung pengalir hujan, mengubah tinggi -29,95 m, sudut ~76°, jarak 1,57x): `keys: [{ at: 1195, pos: [-7.5, 1.05, -8.0], target: [2.5, 0.15, 2.0], ease: "glide" }, { at: 1272, pos: [-5.2, 1.25, -6.5], target: [4.0, 0.10, 3.0], ease: "glide" }]`, `drift: 1.5`, `focus: 12`, `dof: 0.25`.
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (42 frame sapuan cahaya senja keemasan, tanpa memendekkan timeline) membawa penonton kembali ke rotunda utuh S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Warisan_Unesco` (Beat 5 — Warisan ~1.900 Tahun, UNESCO & Payoff Senja)
- **Frame range:** `1272–1656` (est. 12,8 dtk termasuk buffer penutup 24 frame; 28 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:pantheon-rotunda-3d`, `new:heritage-plaque-unesco-3d`, `new:oculus-sunbeam-3d`, `kit:Person(modern-visitor)`
- **Cerita terbaca tanpa suara:** Di rotunda Pantheon bermandikan cahaya sore emas, plakat dinding `~1.900 Tahun` dan `Warisan Dunia UNESCO · 1980` terlihat di samping pengunjung, lalu kamera menarik mundur lebar memperlihatkan dua pengunjung kecil berdiri tenang di bawah kubah raksasa dan sorot senja *oculus*.
- **Composition intent:** Menutup video dengan rasa takjub yang hangat, menggemakan kembali paradoks kubah beton tanpa besi yang masih berdiri hari ini, lalu berhenti tenang pada gambar payoff tanpa outro atau ajakan follow.
- **Focal point:** Plakat dinding warisan (`~1.900 Tahun`, `UNESCO · 1980`) dan `Pengunjung B` menghadap kamera (`S05a`), lalu ruang rotunda penuh bermandikan sorot senja keemasan (`S05b`).
- **Environment and subject arrangement:** Kembali ke Set A (`pantheon-rotunda`) dalam state `gold`. `S05a` membingkai sedang dinding marmer hangat berplakat `~1.900 Tahun` dan `Warisan Dunia UNESCO · 1980` (`affineTo`) dengan `Pengunjung B` di dekatnya. Potong ke `S05b` lebar di sisi kiri-depan (`pos: [-10.5, 3.8, -14.0] → [-14.0, 4.65, -17.0]`) menarik mundur halus membuka seluruh kubah bercekungan, sorot matahari sore emas jatuh miring dari *oculus*, bangku kayu (`wood`), tirai pembatas (`fabric`), dan kedua pengunjung kecil berdiri tenang hingga akhir buffer 24 frame.
- **Lighting & ambient:** Mood `gold` (`gold`); motivated lights: sinar matahari sore rendah dari *oculus* (`sunset-oculus`) + berkas cahaya emas miring (`gold-beam`); `lightBeat` `pulse` bloom emas hangat pada f=1530 saat tarik mundur selesai; ambient: partikel debu emas menari di berkas cahaya, awan senja lembut di balik *oculus*, siluet burung melintas di celah pintu serambi.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `staggered-cascade`, `spring-pop`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S05a` (`1272–1445`, sedang 3/4 ke plakat warisan & `Pengunjung B`, mengubah tinggi +1,25 m, sudut ~73°, jarak 1,55x): `keys: [{ at: 1272, pos: [-1.2, 2.3, 6.2], target: [-5.5, 4.2, 14.0], ease: "glide" }, { at: 1445, pos: [-2.4, 2.6, 5.2], target: [-5.5, 4.5, 14.0], ease: "settle" }]`, `drift: 1.5`, `focus: 9.2`, `dof: 0.2`.
  2. `S05b` (`1445–1656`, lebar tarik mundur senja termasuk 24 frame buffer akhir, mengubah tinggi +1,50 m, sudut ~60°, jarak 2,6x): `keys: [{ at: 1445, pos: [-10.5, 3.8, -14.0], target: [1.5, 15.0, 6.0], ease: "glide" }, { at: 1625, pos: [-13.8, 4.6, -16.8], target: [0.0, 16.5, 6.5], ease: "settle" }, { at: 1656, pos: [-14.0, 4.65, -17.0], target: [0.0, 16.6, 6.5], ease: "glide" }]`, `drift: 1.5`, `focus: 24`, `dof: 0.12`.
- **focusPulls:** none
- **Transition:** Tidak ada (tahan tenang pada gambar payoff sampai akhir buffer 24 frame; tanpa outro).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit

Setiap pasangan adegan berurutan mengubah minimal 2 dimensi komposisi dan sudut ruang 3D:
1. **S01 -> S02:** Skala & fokus (OTS mendongak ke *oculus* dan ruang rotunda lebar -> dekat miring ke bawah pada meja peta marmer `126 M` lalu melebar ke mistar lantai `43,3 m`).
2. **S02 -> S03:** Ruang & cahaya (rotunda utuh siang hangat `day` -> irisan dinding gelap `tension` dengan Dutch roll `-4° → 3°` + sudut sangat rendah hujan jatuh di lantai).
3. **S03 -> S04:** Suasana & gerak (retak tegang dan hujan gelap -> kit transition `iris` menuju biru analitis `aha` dengan pendakian vertikal irisan `6 m → 1,5 m`, dekat meja mangkuk, tinggi cincin tekan, dan sapuan rendah lantai cembung).
4. **S04 -> S05:** Cahaya & framing (bedah analitis biru gelap -> kit transition `light-leak` emas menuju plakat warisan `~1.900 Tahun` lalu tarik mundur lebar penuh rotunda senja).

---

## Texture Plan (`Texture.tsx` + `texTf` untuk Gate 5 `production-spec.json`)
Mengikuti `style-direction.md` & `channel-defaults.json` (`motion-kit/cinema/Texture.tsx`, `paper: 0.4`, `line: 0.32`; setiap `TexOver` 3D memakai `tf={texTf(cs, worldPts)}`):
1. `rotunda-walls-dome-brick` (`wall`, S01–S05): `["plaster", "stucco", "stone"]`
2. `convex-marble-floor-plaza` (`floor`, S01–S05): `["stone", "patches"]`
3. `museum-benches-and-workbench` (`wood`, S01, S02, S04, S05): `["wood", "woodV"]`
4. `museum-drapes-and-cloth-runner` (`fabric`, S01, S02, S04, S05): `["fabric"]`
5. `mediterranean-cypress-foliage` (S01, S02, S05): `["leaf", "grass"]`

**Bebas tekstur:** `NarrationCaptions`, `CoverBadge`, peta Italia–Roma, semua angka/teks pada plakat dan mistar (`affineTo`), kartu sumber kecil, panah gaya, dan figur pengunjung `Person`.

---

## Audio Plan (Target ~2,0 dtk/cue, 28 cue pada ~55,2 dtk)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik (S04) dan payoff (S05). SFX di tiap aksi fisik, semua dibuat lokal via generator SFX (`sfxlib.py`).
- **Narasi:** Satu trek utuh Edge-TTS `id-ID-ArdiNeural`, buffer akhir 24 frame pada gambar payoff.
- **Planned cues (28 cue lintas 5 adegan, mengikuti rentang volume `channel-defaults.json`):**
  - **S01 (4 cue):** `rotunda-air-loop` (loop `0.05`, f=0), `warm-sweep` sorot matahari *oculus* (movement `0.15`, f=48), `stamp` papan besi tulangan dicoret (accent `0.30`, f=82), `whoosh` potong ke sudut tinggi rotunda (movement `0.16`, f=96).
  - **S02 (6 cue):** `whoosh` potong ke meja peta serambi (movement `0.16`, f=194), `ping` pin `Kota Roma, Italia` (accent `0.30`, f=245), `tap` plakat tahun `126 M` (accent `0.26`, f=295), `whoosh` buka ruang lebar rotunda (movement `0.17`, f=346), `tick-scale` mistar lantai `43,3 m` (accent `0.28`, f=405), `sparkle` penanda *oculus* `~8,9 m` (accent `0.27`, f=462).
  - **S03 (6 cue):** `rain-storm-loop` (loop `0.08`, f=515), `heavy-load-thud` panah tekanan samping (accent `0.32`, f=552), `stone-crack` garis retak pangkal kubah (accent `0.34`, f=578), `wind-gust` awan badai menutup *oculus* (movement `0.18`, f=622), `whoosh` turun ke lantai marmer (movement `0.16`, f=650), `rain-splash` rintik hujan memercik di lantai (accent `0.26`, f=695).
  - **S04 (7 cue):** `iris-whoosh` masuk irisan kubah analitis (movement `0.16`, f=764), `tap` lapis `6 m` batu berat (accent `0.28`, f=815), `sparkle` lapis `1,5 m` batu apung ringan (accent `0.28`, f=880), `clunk-soft` model mangkuk terbalik di meja kayu (accent `0.27`, f=968), `tick-cascade` sorotan `140 Cekungan` (accent `0.26`, f=1042), `ring-lock-chime` cincin tekan bata mengunci *oculus* (accent `0.34`, f=1140), `water-glide` riak air hujan mengalir di lantai cembung (movement `0.15`, f=1210).
  - **S05 (5 cue):** `light-leak-swell` sapuan cahaya senja emas (movement `0.17`, f=1275), `rome-dusk-loop` (loop `0.04`, f=1305), `chime` plakat `~1.900 Tahun` & `UNESCO · 1980` (accent `0.31`, f=1365), `whoosh-soft` tarik mundur lebar rotunda (movement `0.15`, f=1450), `warm-land-swell` bloom senja pada gambar payoff (movement `0.17`, f=1535).

---

## Motion & Timing
- **Frame rate:** `30 fps`
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.*`, `motion.duration.*`, `motion.transition.overlapFrames: 20`).
- **Safe zones:** Dibaca dari `.motion/creative-brief.md` (`top >= 220px`, `bottom >= 320px`, `side >= 40px`).

## Sign-Off
- **Status:** APPROVED (Gate 4)
- **Date:** 2026-12-29
