# Storyboard: Teknik Putar Sosrobahu — Balok Beton 480 Ton yang Diputar 90 Derajat di Atas Lapisan Oli

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `pov-3d` (`motion-kit/pov/` + `motion-kit/cinema/Cinema.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) kamera 3D POV nyata berpindah dari tepi Jalan Ahmad Yani mendongak ke kepala tiang beton 22 meter yang berputar horizontal `90°` di atas arus mobil menuju potongan dua piringan besi `80 cm` hingga bentangan tol layang aktif (bukan panggung 2D datar kabin mobil), (2) tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dengan langit siang `daySky` di koridor Jakarta, (3) peta koridor Cawang–Tanjung Priok (`affineTo`), antrean truk kontainer dan perancah melintang, peraga piring di atas meja berminyak, potongan dua piringan besi LPBH `80 cm` ber-oli, meteran jarum `78 kg/cm²`, dan kartu paten internasional menggantikan cangkir kopi/timer HP, (4) koreografi cahaya lintas 4 suasana konstruksi (`day`, `night`, `tension`, `aha`, `gold`).
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `THE ARCHITALES` & judul cover dari frame 0), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga bebas dari pita caption dan sudut lencana atas.
- **Stand-in, label dunia (`affineTo`), dan kostum:**
  - Figur `Teknisi Proyek` (S01a, S05a) modern tanpa nama di koridor Tol Wiyoto Wiyono / Jalan Ahmad Yani masa kini: rig `Person` (`motion-kit/pov/person.tsx`, tinggi `1,72 m`) dengan tampak depan, samping, dan belakang (`actor()`, `faceTurn` >= 14 frame), berpakaian kerja proyek jalan layang modern polos (rompi keselamatan kuning cerah, celana kerja gelap, dan helm proyek kuning) sesuai latar masa kini (disetujui pada Gate 3). Tidak ada tokoh sejarah bernama yang digambar wajahnya (Ir. Tjokorda Raka Sukawati dikenali melalui kartu nama di meja peta pada S02a), dan tidak ada figur manusia pada kilas balik 1988 (S02b, S03a–b) sehingga bebas anakronisme.
  - Label dunia dipetakan ke permukaan papan/meja/meteran 3D memakai `affineTo`: busur sudut `90°`, label `Ratusan Ton`, label `Di Atas Lapisan Oli`, peta Jakarta Timur–Tanjung Priok + pin `Jalan Ahmad Yani, Jakarta Timur`, kartu nama `Ir. Tjokorda Raka Sukawati`, papan `27 Juli 1988`, mistar `22 m`, label `Hingga 480 Ton`, papan arah `Pelabuhan Tanjung Priok`, palang `Jalan Tertutup`, label `Piring + Minyak`, mistar `Piringan Besi 80 cm`, meteran `78 kg/cm²`, label `LPBH · Hukum Pascal`, kartu sumber kecil (`ITB; UGM; UB; Kompas`), kartu `Paten: Jepang 1992 · Malaysia · Filipina · Indonesia 1995`, lencana `Manila & Kuala Lumpur`, papan `Tol Wiyoto Wiyono`.

---

## Set Dunia 3D (Satuan Meter, `+y` Atas, `+z` Sepanjang Koridor Jalan Ahmad Yani menuju Tanjung Priok)

### Set A: `ahmad-yani-sosrobahu-corridor` (Koridor Jalan Ahmad Yani, Pilar & Balok Kepala Tiang 22 m, Perancah Konvensional & Tol Layang Aktif — S01, S02b, S03, S04b, S04d, S05)
- **Ukuran ruang:**
  - **Koridor aspal & median (`y = 0,0 m` muka aspal, `y = +0,25 m` median & trotoar):** Jalan arteri enam lajur (bentang visual `x = -18..+18 m`, `z = -54..+68 m`) dengan marka putih (`roadLine`), median berumput (`GrassTuft`, `medianGrass`), trotoar beton bertekstur (`patches`), peti alat kayu proyek (`wood`, tinggi `0,68 m` di `(-3.8, 0.25, -12.5)`), dan panji keselamatan kain (`fabric`, `color.prop.clothAccent`) di `(-5.6, 0.25, -10.0)`, di bawah langit `daySky` (S01a), malam lampu sorot proyek (S02b), langit mendung padat (S03), analitis terang (S04b, S04d), atau senja keemasan (S05).
  - **Tiang pilar median & balok kepala tiang `22 m`:** Tiang pilar beton berdiri di tengah median (`x = 0, z = +2..+26 m`, tinggi tiang `6,6 m`, permukaan `plaster` + `stone`) menopang balok kepala tiang (*pier head*) beton sepanjang `22 m` (hingga `480 ton`) yang dapat dicor sejajar koridor (`0°`, S04b) lalu berputar mulus `90°` melintang di atas arus kendaraan (S01a, S02b, S04d) hingga tersambung penuh menjadi tol layang aktif (S05).
  - **Puncak tiang & piringan LPBH `80 cm` (`y = 6,6 m`, S01b & S04c):** Unit dua piringan besi cor (`ironDiscLight`/`ironDiscMid`) berdiameter `80 cm` yang menumpu balok kepala tiang dengan lapisan oli keemasan (`hydraulicOil`/`oilGlow`) menyala di celahnya.
  - **Kendaraan & perancah (S01a, S03a–b, S04b, S04d, S05):** Mobil kota (merah, biru, krem) dan truk kontainer menuju Pelabuhan Tanjung Priok melaju lancar di bawah balok berputar (S01a, S04b, S04d, S05), atau terhenti memanjang di depan perancah besi melintang bertanda `Jalan Tertutup` (S03b).
- **Posisi tokoh (`Person`, tinggi `1,72 m`):**
  - `Teknisi Proyek` berdiri di tepi trotoar `(-2.8, 0.25, -12.0)` pada S01a (tampak 3/4 belakang mendongak melihat balok berputar `90°`, `faceTurn` 14 frame) dan di `(-3.2, 0.25, -14.0)` pada S05a (menoleh halus melihat tol layang aktif di cahaya senja, `faceTurn` 14 frame).
- **Sumber cahaya:** Cahaya siang koridor Jakarta (S01a), sorot dingin puncak piringan oli (S01b), sorot lampu kerja kuning hangat di malam `27 Juli 1988` (S02b), mendung tegang dan lampu merah penutupan jalan (S03), sorot analitis biru-emas saat oli mengangkat balok (S04b–d), serta cahaya senja miring keemasan (S05).

### Set B: `project-office-and-lpbh-lab` (Ruang Gambar Peta Jakarta, Meja Peraga Piring Berminyak & Potongan 3D LPBH 80 cm — S02a, S04a, S04c)
- **Ruang gambar & meja peraga (`S02a`, `S04a`):** Dinding plester ruang proyek (`plaster`), lantai beton (`patches`), jendela lebar menghadap koridor jalan, dan meja gambar kayu (`wood`, tinggi `0,78 m`, ukuran `2,0 m × 1,2 m` di `(3.0, 0, -0.4)`) beralas kain lipat (`fabric`, `color.prop.clothAccent`):
  - Pada `S02a`: peta koridor Jakarta Timur–Pelabuhan Tanjung Priok dengan pin `Jalan Ahmad Yani, Jakarta Timur` dan kartu nama `Ir. Tjokorda Raka Sukawati` (`affineTo`).
  - Pada `S04a`: meja kayu peraga berisi piring keramik berat (`plateCeramic`) di atas genangan minyak goreng keemasan (`hydraulicOil`) yang meluncur berputar enteng saat didorong (`Piring + Minyak`, `affineTo`).
- **Potongan 3D LPBH `80 cm` (`S04c`):** Irisan melintang skala besar dua piringan besi cor FCD-50 (`ironDiscLight`/`ironDiscMid`, diameter `80 cm`, tebal `5 cm`) yang saling menangkup dengan sekat karet (`rubberSeal`) dan rongga `20 mm`, dihubungkan pipa pompa hidrolik menuju meteran jarum (`gaugeFace`/`gaugeNeedle`) yang naik dan menyala di angka `78 kg/cm²` (`LPBH · Hukum Pascal`, `affineTo`).

---

## Ringkasan 5 Adegan & 12 Shot `pov-3d` (Estimasi 54,4 dtk / 1.632 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5. Semua 12 shot mematuhi batas `check-camera-plan.mjs` (pitch `<= 70°`, setiap potong mengubah minimal 2 dari tinggi/sudut/jarak, roll `<= 4°`, drift `<= 4,5`).

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Shot `pov-3d` | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_BalokBerputar` | 1 | 0,0–7,7 | 0–231 | `establishing-shot` | `S01a` (OTS trotoar balok berputar `90°`), `S01b` (dekat celah piringan oli di puncak tiang) | `day` / `aha` (`warm`→`night`) |
| `S02_Lokasi_AhmadYani1988` | 2 | 7,7–21,9 | 231–657 | `close-up-detail` | `S02a` (dekat meja peta Jalan Ahmad Yani & kartu nama), `S02b` (lebar malam sorot `27 Juli 1988`, balok `22 m` hingga `480 ton`) | `day` / `night` (`warm`→`night`) |
| `S03_Ancaman_MacetTanjungPriok` | 3 | 21,9–29,1 | 657–873 | `comparison` | `S03a` (koridor padat menuju Tanjung Priok), `S03b` (perancah melintang & palang `Jalan Tertutup`) | `tension` (`night`) |
| `S04_Rahasia_PiringanOli80cm` | 4 | 29,1–43,3 | 873–1299 | `cutaway` | `S04a` (meja peraga `Piring + Minyak`), `S04b` (balok dicor sejajar median jalan), `S04c` (irisan dua piringan besi `80 cm` & meteran `78 kg/cm²`), `S04d` (balok berputar `90°` mulus di atas arus mobil) | `aha` (`night`) |
| `S05_Warisan_PatenSosrobahu` | 5 | 43,3–54,4 | 1299–1632 | `establishing-shot` | `S05a` (sedang teknisi, kartu paten & Manila–Kuala Lumpur), `S05b` (lebar tarik mundur senja emas Tol Wiyoto Wiyono) | `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_BalokBerputar` (Beat 1 — Inversion Hook)
- **Frame range:** `0–231` (est. 7,7 dtk; 18 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:ahmad-yani-pillar-rotating-beam-3d`, `new:lpbh-oil-sheen-detail-3d`, `kit:Person(modern-road-technician)`
- **Cerita terbaca tanpa suara:** Di tepi Jalan Ahmad Yani yang ramai mobil, seorang teknisi proyek mendongak ke kepala tiang beton ratusan ton yang perlahan berputar `90°` melintang di atas kendaraan yang tetap melaju, lalu kamera memotong dekat ke celah dua piringan besi di puncak pilar yang berkilau lapisan oli.
- **Composition intent:** Membuka paradoks rekayasa dalam 3 detik pertama: balok beton ratusan ton melayang berputar di atas jalan macet tanpa menutup lalu lintas. `CoverBadge` `THE ARCHITALES` dan judul cover tampil sejak frame 0.
- **Focal point:** Punggung `Teknisi Proyek` (`1,72 m`) mendongak ke kepala tiang beton berputar dengan busur sudut `90°` (`S01a`), lalu kilau lapisan oli keemasan di celah dua piringan besi (`S01b`).
- **Environment and subject arrangement:** Set A (`ahmad-yani-sosrobahu-corridor`). Di `S01a`, kamera berdiri rendah di tepi trotoar (`y = 2,1 → 2,2 m`) menampilkan trotoar beton (`patches`), median berumput (`GrassTuft`), peti alat kayu (`wood`), panji keselamatan kain (`fabric`), `Teknisi Proyek`, barisan mobil melaju, tiang pilar median dengan balok beton berputar `90°`, busur `90°`, label `Ratusan Ton`, dan langit `daySky`. Potong ke `S01b` dekat puncak tiang (`y = 7,6 → 7,4 m`) menyorot celah piringan besi cor (`ironDiscLight`/`ironDiscMid`) berkilau `hydraulicOil` dengan label `Di Atas Lapisan Oli`.
- **Lighting & ambient:** Mood `day` pada `S01a` (`warm`) beralih ke sorot analitis (`aha`) pada `S01b`; motivated lights: cahaya matahari koridor Jakarta (`corridor-sun`) + kilau celah oli hidrolik (`oil-gap-key`); `lightBeat` `sweep` saat memotong ke kilau oli pada f=120; ambient: awan bergeser di `daySky`, mobil melaju di dua arah, panji keselamatan berkibar, kilau minyak berdenyut di celah piringan.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `puppet-sway`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S01a` (`0–120`, OTS rendah 3/4 di trotoar Jalan Ahmad Yani menengadah ke balok berputar `90°`): `keys: [{ at: 0, pos: [-5.2, 2.1, -20.5], target: [1.5, 7.8, 10.0], ease: "glide" }, { at: 120, pos: [-4.0, 2.2, -16.5], target: [1.5, 8.2, 12.0], ease: "settle" }]`, `drift: 2.2`, `focus: 30`, `dof: 0.16`.
  2. `S01b` (`120–231`, dekat 3/4 puncak tiang menyorot celah piringan oli, mengubah tinggi +5,4 m, sudut ~54°, jarak 4,8x): `keys: [{ at: 120, pos: [4.2, 7.6, -4.5], target: [0.0, 6.8, 0.0], ease: "glide" }, { at: 231, pos: [3.2, 7.4, -3.4], target: [0.0, 6.8, 0.0], ease: "settle" }]`, `drift: 1.8`, `focus: 5.5`, `dof: 0.24`.
- **focusPulls:** none
- **Transition:** Potong bersih pada ketukan beat minus 4 frame menuju meja peta ruang gambar S02 (`reason`: peralihan dari kilau celah oli ke lokasi geografis dan skala proyek di ruang gambar).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Lokasi_AhmadYani1988` (Beat 2 — Peta Jalan Ahmad Yani & Uji Malam 27 Juli 1988)
- **Frame range:** `231–657` (est. 14,2 dtk; 33 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:jakarta-bypass-map-table-3d`, `new:night-floodlight-pier-rotation-3d`
- **Cerita terbaca tanpa suara:** Di meja peta kayu ruang proyek, pin menyala di `Jalan Ahmad Yani, Jakarta Timur` di sebelah kartu nama `Ir. Tjokorda Raka Sukawati`, lalu adegan bergeser ke malam sorot proyek `27 Juli 1988` saat balok beton `22 m` (`Hingga 480 Ton`) berputar penuh di puncak pilar di atas jalan.
- **Composition intent:** Menempatkan lokasi koridor Jakarta Timur–Tanjung Priok secara jelas sejak awal, mengenalkan penemu tanpa karikatur wajah, lalu memamerkan skala balok `22 m` dan bobot `480 ton` pada malam bersejarah `27 Juli 1988`.
- **Focal point:** Peta koridor Jakarta Timur + pin `Jalan Ahmad Yani, Jakarta Timur` dan kartu `Ir. Tjokorda Raka Sukawati` rata di meja kayu (`S02a`), lalu balok `22 m` bermandikan lampu sorot malam dengan papan `27 Juli 1988` dan label `Hingga 480 Ton` (`S02b`).
- **Environment and subject arrangement:** Set B (`project-office-and-lpbh-lab`) di `S02a` dan Set A (`ahmad-yani-sosrobahu-corridor`) di `S02b`. Di `S02a`, kamera mendekat 3/4 ke meja peta kayu (`y = 0,78 m`, pitch `-25°`) beralas kain (`fabric`) di ruang berdinding plester (`plaster`) berjendela terang; pin lokasi berdenyut bersama kartu nama `Ir. Tjokorda Raka Sukawati` (`affineTo`). Potong ke `S02b` di posisi sedang-tinggi 3/4 (`y = 8,4 → 9,2 m`) pada malam proyek `27 Juli 1988`: dua menara lampu sorot memancarkan berkas `floodlightBeam` ke balok `22 m` (`Hingga 480 Ton`) yang sukses berputar di puncak tiang median (tanpa figur manusia era 1988).
- **Lighting & ambient:** Mood `day` pada `S02a` (`warm`) beralih ke `night` sorot proyek pada `S02b`; motivated lights: lampu meja gambar (`drafting-desk-lamp`) + berkas menara lampu sorot malam (`night-site-floodlight`); `lightBeat` `pulse` pada f=295 saat pin `Jalan Ahmad Yani, Jakarta Timur` terkunci dan `sweep` lampu sorot pada f=510 saat balok `22 m` menuntaskan putaran; ambient: denyut cincin peta, debu lembut di cahaya jendela, kilau lampu kendaraan malam, debu proyek di berkas lampu sorot.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S02a` (`231–444`, 3/4 dekat meja peta Jakarta & kartu nama penemu, mengubah tinggi -5,35 m, sudut ~84°, jarak 1,55x): `keys: [{ at: 231, pos: [1.2, 2.05, -2.5], target: [3.0, 0.78, -0.4], ease: "glide" }, { at: 444, pos: [1.65, 1.82, -2.0], target: [3.0, 0.78, -0.4], ease: "settle" }]`, `drift: 1.5`, `focus: 2.8`, `dof: 0.3`.
  2. `S02b` (`444–657`, lebar tinggi 3/4 malam sorot `27 Juli 1988` menampilkan balok `22 m` hingga `480 ton`, mengubah tinggi +6,58 m, sudut ~63°, jarak 22x): `keys: [{ at: 444, pos: [19.0, 8.4, -34.0], target: [-1.0, 7.2, 14.0], ease: "glide" }, { at: 657, pos: [14.0, 9.2, -26.0], target: [-1.0, 7.6, 16.0], ease: "settle" }]`, `drift: 2.0`, `focus: 48`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Crossfade 12 frame menuju langit mendung tegang S03 (`reason`: peralihan dari keberhasilan uji malam ke kilas balik tekanan kemacetan jalur Tanjung Priok dan kendala perancah biasa di Beat 3).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Ancaman_MacetTanjungPriok` (Beat 3 — Jalur Padat Tanjung Priok & Blokade Perancah)
- **Frame range:** `657–873` (est. 7,2 dtk; 17 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `new:tanjung-priok-traffic-corridor-3d`, `new:conventional-scaffolding-blockade-3d`
- **Cerita terbaca tanpa suara:** Di jalur arteri padat menuju papan arah `Pelabuhan Tanjung Priok`, truk kontainer dan mobil berdesakan memenuhi semua lajur (`S03a`), lalu rangka perancah besi metode biasa turun melintang menutup seluruh jalan dengan rambu palang merah `Jalan Tertutup` sehingga kendaraan berhenti total (`S03b`).
- **Composition intent:** Menunjukkan konflik rekayasa secara instan: mengapa metode pengecoran kepala tiang konvensional tidak bisa dipakai di koridor logistik utama menuju pelabuhan.
- **Focal point:** Arus truk kontainer dan mobil padat di bawah papan `Pelabuhan Tanjung Priok` (`S03a`), lalu perancah besi melintang bertanda palang merah `Jalan Tertutup` yang memblokir barisan kendaraan (`S03b`).
- **Environment and subject arrangement:** Set A (`ahmad-yani-sosrobahu-corridor`) dalam suasana mendung tegang (`tension`). Di `S03a`, kamera berdiri sedang-miring (`y = 4,6 → 4,1 m`, roll `-2,5° → 2°`) menyusuri antrean padat truk kontainer dan mobil kota ke arah papan hijau `Pelabuhan Tanjung Priok` (tanpa figur manusia era 1988). Potong ke `S03b` rendah di muka aspal (`y = 2,1 → 2,4 m`, Dutch roll `-3,5° → 3°`) saat struktur perancah besi melintang turun penuh menutup jalan dengan barikade merah-putih dan palang `Jalan Tertutup` sementara lampu rem antrean kendaraan menyala merah.
- **Lighting & ambient:** Mood `tension` (`night`); motivated lights: langit mendung dingin koridor pelabuhan (`overcast-corridor`) + rambu merah penutupan dan deret lampu rem (`traffic-brake-beacon`); `lightBeat` `flash` merah-dingin pada f=792 saat perancah melintang menutup jalan; ambient: kedip lampu rem antrean panjang, asap knalpot tipis, getaran kamera genggam (`drift: 4,2`), kedip lampu peringatan barikade.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `pulse-ripple`, `kinetic-whip`, `spring-pop`
- **Shots (`pov-3d`, frame absolut):**
  1. `S03a` (`657–765`, sedang 3/4 koridor padat truk menuju `Pelabuhan Tanjung Priok`, mengubah tinggi -4,6 m, sudut ~43°, jarak 1,21x): `keys: [{ at: 657, pos: [-12.5, 4.6, -24.0], target: [2.0, 2.6, 10.0], roll: -2.5, ease: "glide" }, { at: 765, pos: [-9.5, 4.1, -18.5], target: [2.0, 2.5, 11.5], roll: 2.0, ease: "snap" }]`, `drift: 3.8`, `focus: 34`, `dof: 0.16`.
  2. `S03b` (`765–873`, rendah 3/4 perancah konvensional melintang bertanda `Jalan Tertutup`, mengubah tinggi -2,0 m, sudut ~51°, jarak 1,24x): `keys: [{ at: 765, pos: [11.5, 2.1, -16.5], target: [-1.5, 3.6, 6.0], roll: -3.5, ease: "glide" }, { at: 873, pos: [9.0, 2.4, -13.0], target: [-1.5, 3.8, 7.0], roll: 3.0, ease: "snap" }]`, `drift: 4.2`, `focus: 24`, `dof: 0.18`.
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.48]`, 18 frame) terbuka dari pusat barikade jalan untuk menyingkap analogi piring berminyak dan rahasia piringan besi LPBH pada S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Rahasia_PiringanOli80cm` (Beat 4 — Analogi Piring Berminyak, Cor Sejajar, LPBH 80 cm & Putar 90° Mulus)
- **Frame range:** `873–1299` (est. 14,2 dtk; 33 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `product-ui-panel`, `new:oiled-plate-analogy-table-3d`, `new:parallel-cast-pier-head-3d`, `new:lpbh-80cm-cutaway-gauge-3d`, `new:smooth-90deg-rotation-over-traffic-3d`, `new:source-card-mini`
- **Cerita terbaca tanpa suara:** Di meja peraga, piring keramik berat langsung meluncur berputar enteng di atas lapisan minyak (`Piring + Minyak`, `S04a`), di atas median jalan balok beton `22 m` dicor sejajar koridor tanpa memakan lajur mobil (`S04b`), potongan 3D dua piringan besi `80 cm` terisi oli hingga meteran menyala `78 kg/cm²` dan lapisan oli mengangkat tipis balok (`LPBH · Hukum Pascal`, `S04c`), lalu balok berputar mulus `90°` melintang sementara mobil tetap melaju di bawahnya di samping kartu sumber (`ITB; UGM; UB; Kompas`, `S04d`).
- **Composition intent:** Puncak "aha!" rekayasa dalam 4 potongan 3D berurutan mengikuti kalimat naskah persis: analogi sehari-hari (`S04a`), pengecoran sejajar median (`S04b`), mekanisme dua piringan besi `80 cm` + tekanan oli `78 kg/cm²` (`S04c`), dan hasil putaran `90°` mulus di atas arus mobil (`S04d`).
- **Focal point:** Piring keramik meluncur di atas minyak pada meja kayu (`S04a`), balok beton `22 m` dicor sejajar median di atas puncak tiang (`S04b`), irisan dua piringan besi `80 cm` dengan aliran oli keemasan dan meteran `78 kg/cm²` (`S04c`), serta gerak rotasi `90°` melintang di atas kendaraan yang tetap lancar beserta kartu sumber kecil (`S04d`).
- **Environment and subject arrangement:** Set B (`S04a`, `S04c`) dan Set A (`S04b`, `S04d`) dalam suasana biru analitis (`aha`).
  - `S04a` memotong dekat ke meja kayu ruang proyek (`wood`) beralas kain (`fabric`): piring keramik (`plateCeramic`) di atas genangan minyak (`hydraulicOil`) berputar dan meluncur ringan saat didorong (`Piring + Minyak`).
  - `S04b` memotong tinggi 3/4 ke koridor jalan: balok beton `22 m` dicor lurus sejajar median di atas dua piringan besi `80 cm` sehingga semua lajur mobil kiri-kanan tetap terbuka.
  - `S04c` menyelam dekat ke potongan 3D dua piringan besi cor (`ironDiscLight`/`ironDiscMid`, diameter `80 cm`) bersekat karet (`rubberSeal`) dengan pipa pompa hidrolik dan meteran `product-ui-panel` (`affineTo`) yang jarumnya naik menyala di `78 kg/cm²` saat lapisan oli keemasan mengangkat tipis piringan atas (`LPBH · Hukum Pascal`).
  - `S04d` memotong tinggi-sedang 3/4 di atas koridor: balok beton berputar mulus `90°` mengikuti panah emas (`flow-arrow-connector`) sementara mobil melintas lancar di bawahnya, disertai kartu sumber kecil (`ITB; UGM; UB; Kompas`, `affineTo`).
- **Lighting & ambient:** Mood `aha` (`night`); motivated lights: lampu meja peraga (`analogy-bench-light`) + sorot biru-emas potongan piringan LPBH (`lpbh-cutaway-spot`) + pendar meteran hidrolik (`gauge-glow`); `lightBeats`: `pulse` emas-biru pada f=1140 saat meteran menyentuh `78 kg/cm²` dan lapisan oli mengangkat balok, serta `sweep` terang pada f=1245 saat balok tuntas berputar `90°`; ambient: kilau minyak di bawah piring, aliran oli keemasan di rongga `20 mm`, getar halus jarum meteran, panah rotasi berdenyut, arus mobil tetap mengalir.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S04a` (`873–975`, 3/4 dekat meja peraga `Piring + Minyak`, mengubah tinggi -0,45 m, sudut ~68°, jarak 7,7x): `keys: [{ at: 873, pos: [1.25, 1.95, -2.5], target: [3.0, 0.90, -0.4], ease: "glide" }, { at: 975, pos: [1.60, 1.80, -2.0], target: [3.0, 0.90, -0.4], ease: "settle" }]`, `drift: 1.5`, `focus: 2.8`, `dof: 0.3`.
  2. `S04b` (`975–1083`, sedang-tinggi 3/4 melihat balok `22 m` dicor sejajar median jalan, mengubah tinggi +8,4 m, sudut ~67°, jarak 15,4x): `keys: [{ at: 975, pos: [14.0, 10.2, -24.0], target: [-1.5, 7.2, 8.0], ease: "glide" }, { at: 1083, pos: [10.5, 9.6, -18.5], target: [-1.5, 7.4, 9.0], ease: "settle" }]`, `drift: 1.8`, `focus: 33`, `dof: 0.16`.
  3. `S04c` (`1083–1191`, dekat 3/4 potongan dua piringan besi `80 cm` & meteran `78 kg/cm²`, mengubah tinggi -2,5 m, sudut ~66°, jarak 4,2x): `keys: [{ at: 1083, pos: [-4.8, 7.1, -5.2], target: [0.0, 6.4, 0.0], ease: "glide" }, { at: 1191, pos: [-3.6, 6.9, -4.0], target: [0.0, 6.4, 0.0], ease: "snap" }]`, `drift: 1.8`, `focus: 6.2`, `dof: 0.24`.
  4. `S04d` (`1191–1299`, tinggi-sedang 3/4 balok berputar mulus `90°` di atas arus mobil + kartu sumber, mengubah tinggi +4,5 m, sudut ~69°, jarak 5,9x): `keys: [{ at: 1191, pos: [13.5, 11.4, -22.0], target: [-1.0, 6.4, 6.0], ease: "glide" }, { at: 1299, pos: [10.2, 10.6, -17.0], target: [-1.0, 6.6, 7.5], ease: "snap" }]`, `drift: 1.6`, `focus: 29`, `dof: 0.18`.
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (42 frame sapuan cahaya senja keemasan, tanpa memendekkan timeline) membawa penonton ke warisan Tol Wiyoto Wiyono dan pengakuan internasional di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Warisan_PatenSosrobahu` (Beat 5 — Paten Jepang–Indonesia, Manila–Kuala Lumpur & Payoff)
- **Frame range:** `1299–1632` (est. 11,1 dtk termasuk buffer penutup 24 frame; 24 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:completed-flyover-corridor-3d`, `new:patent-and-cities-badges-3d`, `kit:Person(modern-road-technician)`
- **Cerita terbaca tanpa suara:** Bermandikan cahaya senja keemasan, seorang teknisi proyek berdiri di tepi Tol Wiyoto Wiyono saat kartu `Paten: Jepang 1992 · Malaysia · Filipina · Indonesia 1995` dan lencana `Manila & Kuala Lumpur` muncul di samping pilar jalan layang aktif, lalu kamera menarik mundur lebar memperlihatkan kendaraan melintas lancar di atas dan di bawah bentangan tol layang melewati papan `Tol Wiyoto Wiyono`.
- **Composition intent:** Menutup kisah dengan kebanggaan inovasi teknik Indonesia yang dipatenkan lintas negara, menggemakan kembali koridor jalan layang dari hook pembuka dalam wujud utuh aktif, dan berhenti bersih pada gambar payoff tanpa outro atau ajakan follow.
- **Focal point:** `Teknisi Proyek` menoleh halus di samping kartu paten internasional dan lencana `Manila & Kuala Lumpur` (`S05a`), lalu panorama senja keemasan deretan pilar Sosrobahu yang menopang jalan tol layang aktif (`S05b`).
- **Environment and subject arrangement:** Kembali ke Set A (`ahmad-yani-sosrobahu-corridor`) dalam state `gold`. `S05a` membingkai sedang tepi trotoar beton (`patches`) dengan peti alat kayu (`wood`), panji keselamatan kain (`fabric`), `Teknisi Proyek` (menoleh halus via `faceTurn` 14 frame), kartu `Paten: Jepang 1992 · Malaysia · Filipina · Indonesia 1995`, dan lencana `Manila & Kuala Lumpur` (`affineTo`) di depan pilar jalan layang aktif. Potong ke `S05b` lebar tinggi (`pos: [16.5, 8.8, -36.0] → [24.2, 11.5, -49.2]`) menarik mundur halus membuka deretan panjang jalan layang Tol Wiyoto Wiyono dengan arus kendaraan lancar di atas dan di bawah hingga akhir buffer penutup 24 frame.
- **Lighting & ambient:** Mood `gold` (`gold`); motivated lights: sinar matahari senja rendah di cakrawala Jakarta (`jakarta-sunset-sun`) + kilau pantulan keemasan di badan jalan layang (`flyover-gold-sheen`); `lightBeat` `pulse` bloom emas hangat pada f=1542 saat tarik mundur melambat; ambient: partikel debu senja keemasan, panji keselamatan berayun lembut, arus mobil mengalir tenang di dek atas dan bawah.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `staggered-cascade`, `spring-pop`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S05a` (`1299–1467`, sedang 3/4 di trotoar senja emas bersama `Teknisi Proyek` & kartu paten, mengubah tinggi -8,4 m, sudut ~43°, jarak 1,07x): `keys: [{ at: 1299, pos: [-6.4, 2.2, -22.0], target: [1.5, 4.4, 2.0], ease: "glide" }, { at: 1467, pos: [-4.8, 2.4, -17.5], target: [1.2, 4.6, 3.5], ease: "settle" }]`, `drift: 1.5`, `focus: 24`, `dof: 0.22`.
  2. `S05b` (`1467–1632`, lebar tarik mundur senja keemasan bentangan Tol Wiyoto Wiyono termasuk 24 frame buffer akhir, mengubah tinggi +6,4 m, sudut ~36°, jarak 2,43x): `keys: [{ at: 1467, pos: [16.5, 8.8, -36.0], target: [-1.5, 5.2, 14.0], ease: "glide" }, { at: 1608, pos: [23.5, 11.2, -48.0], target: [-1.5, 5.6, 18.0], ease: "settle" }, { at: 1632, pos: [24.2, 11.5, -49.2], target: [-1.5, 5.6, 18.4], ease: "glide" }]`, `drift: 1.5`, `focus: 56`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Tidak ada (tahan tenang pada gambar payoff sampai akhir buffer 24 frame; tanpa outro).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit

Setiap pasangan adegan berurutan mengubah minimal 2 dimensi komposisi dan sudut ruang 3D:
1. **S01 -> S02:** Skala & ruang (OTS rendah trotoar balok berputar `90°` + dekat celah oli -> dekat miring ke bawah pada meja peta kayu Jakarta Timur & kartu penemu, lalu melebar tinggi ke malam lampu sorot proyek `27 Juli 1988`).
2. **S02 -> S03:** Cahaya & sudut (malam sorot proyek berfokus pada satu pilar `22 m` -> mendung tegang `tension` di koridor padat truk menuju Tanjung Priok, lalu rendah di permukaan aspal dengan Dutch roll `-3,5° → 3°` saat perancah melintang menutup jalan).
3. **S03 -> S04:** Suasana & framing (gelap blokade jalan -> kit transition `iris` menuju biru analitis `aha` yang bergerak dari dekat meja peraga `Piring + Minyak`, ke sudut tinggi balok dicor sejajar, menyelam ke potongan piringan besi `80 cm` & meteran `78 kg/cm²`, hingga sudut tinggi melihat putaran `90°` mulus di atas arus mobil).
4. **S04 -> S05:** Cahaya & jarak (bedah analitis biru putaran balok -> kit transition `light-leak` emas menuju trotoar senja modern dengan teknisi dan kartu paten internasional, lalu tarik mundur lebar bentangan Tol Wiyoto Wiyono bermandikan cahaya senja keemasan).

---

## Texture Plan (`Texture.tsx` + `texTf` untuk Gate 5 `production-spec.json`)
Mengikuti `style-direction.md` & `channel-defaults.json` (`motion-kit/cinema/Texture.tsx`, `paper: 0.4`, `line: 0.32`; setiap `TexOver` 3D memakai `tf={texTf(cs, worldPts)}`):
1. `office-walls-piers-and-pier-heads` (`wall`, S01–S05): `["plaster", "stone"]`
2. `ahmad-yani-asphalt-and-sidewalks` (`floor`, S01–S05): `["patches", "sand"]`
3. `map-desk-analogy-table-and-crates` (`wood`, S01, S02, S04, S05): `["wood", "woodV"]`
4. `desk-cloth-and-safety-pennant` (`fabric`, S01, S02, S04, S05): `["fabric"]`
5. `median-corridor-grass` (S01, S02, S03, S05): `["grass"]`

**Bebas tekstur:** `NarrationCaptions`, `CoverBadge`, peta Jakarta Timur–Tanjung Priok, semua angka/teks pada papan, kartu, dan meteran (`affineTo`), kartu nama `Ir. Tjokorda Raka Sukawati`, kartu paten internasional, kartu sumber kecil, busur sudut & panah gaya, dan figur `Teknisi Proyek` `Person`.

---

## Audio Plan (Target ~2,0 dtk/cue, 28 cue pada ~54,4 dtk)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik (S04) dan payoff (S05). SFX di tiap aksi fisik, semua dibuat lokal via generator SFX (`sfxlib.py`).
- **Narasi:** Satu trek utuh Edge-TTS `id-ID-ArdiNeural`, buffer akhir 24 frame pada gambar payoff.
- **Planned cues (28 cue lintas 5 adegan, mengikuti rentang volume `channel-defaults.json`):**
  - **S01 (4 cue):** `city-traffic-loop` deru lalu lintas Jalan Ahmad Yani (loop `0.05`, f=0), `beam-rotate-hum` dengung lembut balok beton berputar `90°` (movement `0.17`, f=34), `whoosh-detail` potong dekat ke celah piringan oli (movement `0.16`, f=120), `oil-sheen-chime` kilau lapisan oli di puncak tiang (accent `0.30`, f=172).
  - **S02 (6 cue):** `whoosh` potong ke meja peta ruang gambar (movement `0.16`, f=233), `ping` pin `Jalan Ahmad Yani, Jakarta Timur` (accent `0.30`, f=295), `tap` kartu nama `Ir. Tjokorda Raka Sukawati` (accent `0.26`, f=365), `whoosh` potong ke malam sorot proyek `27 Juli 1988` (movement `0.17`, f=446), `floodlight-hum` nyala lampu sorot & mistar `22 m` (movement `0.15`, f=510), `scale-lock-chime` balok hingga `480 Ton` tuntas berputar (accent `0.31`, f=590).
  - **S03 (5 cue):** `heavy-traffic-loop` kepadatan truk dan klakson jauh menuju Tanjung Priok (loop `0.08`, f=659), `truck-horn-soft` klakson pendek truk di lajur padat (movement `0.16`, f=710), `whoosh` potong rendah ke perancah melintang (movement `0.16`, f=767), `scaffold-slam-thud` perancah besi menutup penuh jalan (accent `0.33`, f=792), `barrier-beep` palang merah `Jalan Tertutup` (accent `0.29`, f=832).
  - **S04 (8 cue):** `iris-whoosh` masuk meja peraga `Piring + Minyak` (movement `0.16`, f=877), `plate-slide-glide` piring keramik meluncur ringan di atas minyak (accent `0.28`, f=922), `whoosh` buka sudut tinggi balok dicor sejajar median (movement `0.16`, f=977), `concrete-set-tap` penanda dua piringan besi `80 cm` (accent `0.27`, f=1030), `whoosh-dive` potong ke irisan 3D LPBH `80 cm` (movement `0.17`, f=1085), `hydraulic-pump-rise` pompa oli mendorong tekanan naik (movement `0.18`, f=1112), `gauge-78-ping` meteran menyala `78 kg/cm²` & gesekan lenyap (accent `0.34`, f=1140), `smooth-turn-lock` balok tuntas berputar `90°` di atas arus mobil (accent `0.32`, f=1245).
  - **S05 (5 cue):** `light-leak-swell` sapuan cahaya senja keemasan (movement `0.17`, f=1301), `highway-flow-loop` arus kendaraan lancar di tol layang (loop `0.04`, f=1336), `chime` kartu `Paten: Jepang 1992 · Indonesia 1995` & `Manila & Kuala Lumpur` (accent `0.30`, f=1395), `whoosh-soft` tarik mundur lebar bentangan Tol Wiyoto Wiyono (movement `0.15`, f=1470), `warm-land-swell` bloom senja emas pada gambar payoff (movement `0.17`, f=1542).

---

## Motion & Timing
- **Frame rate:** `30 fps`
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.*`, `motion.duration.*`, `motion.transition.overlapFrames: 20`).
- **Safe zones:** Dibaca dari `.motion/creative-brief.md` (`top >= 220px`, `bottom >= 320px`, `side >= 40px`).

## Sign-Off
- **Status:** APPROVED (Gate 4)
- **Date:** 2026-12-30
