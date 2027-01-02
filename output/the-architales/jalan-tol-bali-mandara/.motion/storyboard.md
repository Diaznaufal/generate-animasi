# Storyboard: Jalan Tol Bali Mandara — Tol di Tengah Laut dengan Jalur Motor dan Sensor Angin

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `pov-3d` (`motion-kit/pov/` + `motion-kit/cinema/Cinema.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Render effects:** `.motion/render-fx.json` (`the-architales / pov-3d`)
- **Reference deviations:** (1) kamera 3D POV nyata berpindah dari jalur khusus sepeda motor di atas ombak Teluk Benoa menuju pos gerbang sensor angin lalu menukik ke kolong hutan 13.991 tiang pancang di atas arus pasang surut (bukan panggung 2D datar kabin mobil), (2) tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dengan langit pesisir tropis `daySky`, (3) peta segitiga Teluk Benoa (`Nusa Dua · Ngurah Rai · Benoa`) di pos pantau (`affineTo`), miniatur `Rumah Panggung Pesisir`, irisan `Lapisan Antikorosi` tiang beton, serta tiang `Anemometer` berputar dengan panel ambang `40 / 80 km/jam` dan palang gerbang menggantikan cangkir kopi/timer HP, (4) koreografi cahaya lintas 4 suasana cuaca pesisir Bali (`day`, `tension`, `aha`, `gold`).
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `THE ARCHITALES` & judul cover dari frame 0), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga bebas dari pita caption dan sudut lencana atas.
- **Stand-in, label dunia (`affineTo`), dan kostum:**
  - Figur `Pengendara Motor` (S01a, S03b, S05a) dan `Petugas Tol` (S04d) modern tanpa nama pada latar **masa kini** (2012–sekarang, Teluk Benoa, Bali): rig `Person` (`motion-kit/pov/person.tsx`, tinggi `1,72 m`, duduk di sadel motor via `sitFor` dan memegang setang via `handAt` pada S01a/S03b/S05a, tampak depan/samping/belakang lewat `actor()`, `faceTurn` >= 14 frame), mengenakan jaket berkendara dan helm modern (pengendara motor) atau kemeja kerja biru tua dan rompi keselamatan kuning (petugas tol) sesuai persetujuan Gate 3. Tidak ada karikatur wajah tokoh nyata.
  - Label dunia dipetakan ke permukaan papan/meja/struktur 3D memakai `affineTo`: rambu `Jalur Khusus Motor`, tiang & panel `Anemometer`, peta Bali selatan + pin `Teluk Benoa`, label `Nusa Dua · Ngurah Rai · Benoa`, papan `23 September 2013`, mistar `12,7 km`, tanda silang `Timbunan Laut`, penanda `Korosi Air Garam`, panah `Angin Laut Kencang`, papan `Rumah Panggung Pesisir`, papan `13.991 Tiang Pancang`, papan `14 Bulan`, label `Lapisan Antikorosi`, panel ukur `40 km/jam` & `80 km/jam`, kartu sumber kecil (`Jasamarga Bali Tol; Setneg; Jurnal TS ITP`), lencana `>10 Tahun Beroperasi`, dan label `Karya Insinyur Indonesia`.

---

## Set Dunia 3D (Satuan Meter, `+y` Atas, `+z` Membentang Melintasi Perairan Teluk Benoa)

### Set A: `teluk-benoa-toll-3d` (Bentang Jalan Tol Bali Mandara di Atas Laut, Jalur Khusus Motor & Gerbang Sensor Angin — S01, S02b, S03, S04d, S05)
- **Ukuran ruang:**
  - **Permukaan perairan Teluk Benoa (`y = 0,0 m`, `x = -55..+55 m`, `z = -45..+85 m`):** ombak bergelombang bergradasi (`seaDeep`, `seaMid`, `seaLight`, `seaFoam`) dengan siluet pesisir Bali selatan dan rimbunan mangrove kejauhan (`coastFar`, `mangroveFar`, `Foliage`).
  - **Dek Jalan Tol *Pile Slab* (`y = +3,8 m`, lebar total `18 m` memanjang sepanjang `+z`):** dua jalur mobil di sisi tengah-kanan (`asphalt`, `laneWhite`, deretan mobil `carSilver`, `carBlue`, `carGold`) dipisahkan dinding pagar beton (`concreteLight`, `concreteMid`) dari `Jalur Khusus Motor` di sisi tepi laut (`x = -6,5..-2,0 m`) beserta pembatas tepi setinggi `1,05 m`, pagar pengaman kayu/baja pos gerbang (`wood`), dan bendera kain indikator angin (`fabric`).
  - **Pos gerbang & tiang `Anemometer` (`z = -1,0..+3,0 m`):** kanopi gerbang tol dan pos petugas (`officeWall`, `plaster`), tiang `Anemometer` setinggi `4,6 m` bermangkuk berputar (`anemometerMetal`, `anemometerCup`), panel penunjuk ambang `40 km/jam` (`warnAmber`) dan `80 km/jam` (`stopRed`), serta dua palang penutup jalur merah-putih (`barrierRed`, `barrierWhite`) untuk jalur motor dan jalur mobil.
  - **Cakrawala & langit (`daySky`):** langit siang pesisir cerah `daySky` (S01, S02b), langit badai biru-kelabu tegang (S03), biru analitis pengawasan gerbang (S04d), dan senja keemasan Bali (S05).
- **Posisi tokoh (`Person`, tinggi `1,72 m`):**
  - `Pengendara Motor` duduk di atas sepeda motor (`sitFor(0.75)`, `handAt` pada setang) di jalur motor `(-3.8, 3.8, -5.0)` pada S01a, `(-3.5, 3.8, 1.0)` pada S03b (condong menahan terpaan angin laut), dan `(-3.6, 3.8, -4.0)` pada S05a (melaju tenang dalam senja emas).
  - `Petugas Tol` berdiri di samping pos gerbang dan panel anemometer `(-1.2, 3.8, 0.5)` pada S04d (menoleh antara panel `Anemometer` dan palang jalur motor yang turun, `faceTurn` 14 frame).
- **Sumber cahaya:** Matahari siang pesisir Bali (S01, S02b), awan badai dengan kilatan peringatan merah pada tanda timbunan/korosi/angin (S03), sorot biru analitis dengan *light beat* kuning-merah pada panel anemometer 40/80 km/jam (S04d), serta matahari senja keemasan Bali memantul di permukaan ombak dan jalur motor (S05).

### Set B: `benoa-control-room-and-piles-3d` (Pos Pantau Peta Teluk Benoa, Peraga Rumah Panggung Pesisir & Kolong 13.991 Tiang Pancang — S02a, S04a, S04b, S04c)
- **Pos pantau peta proyek (`S02a`):** Dinding plaster terang (`plaster`, `officeWall`) berjendela menghadap Teluk Benoa, lantai kerja (`patches`), meja peta kayu (`wood`, tinggi `0,78 m`, ukuran `2,2 m × 1,2 m` di `(3.0, 0, -0.4)`) beralas kain biru laut (`fabric`, `clothBlue`), menampilkan peta Bali selatan dengan rute Y merah `Nusa Dua · Ngurah Rai · Benoa`, pin `Teluk Benoa`, dan papan `23 September 2013` (`affineTo`).
- **Ruang peraga analogi rumah panggung (`S04a`):** Ruang analitis biru (`aha`) berdinding plaster (`plaster`), lantai berpasir/air (`sand` + `patches`), dan kain alas peraga (`fabric`) dengan miniatur `Rumah Panggung Pesisir` dari kayu (`wood`, `stiltWood`, `stiltRoof`) berdiri di atas 8 kaki tiang sementara garis arus air mengalir mulus di kolongnya (`affineTo`).
- **Kolong hutan `13.991 Tiang Pancang` & irisan `Lapisan Antikorosi` (`S04b`, `S04c`):** Ruang nyata di bawah pelat dek tol (`y = 0,0..+3,8 m`) di atas permukaan laut Teluk Benoa: puluhan baris tiang pancang beton (`concreteMid`, `concreteDark`, `stone`) memanjang hingga cakrawala menancap ke dasar laut berpasir (`seaBed`, `sand`) sementara arus pasang surut mengalir lancar di antara sela tiang (`S04b`), lalu irisan dekat satu tiang pancang di garis air laut tempat selubung `Lapisan Antikorosi` (`coatingCyan`, `coatingShield`) menyala menyelubungi beton dan memantulkan partikel garam korosif (`S04c`).

---

## Ringkasan 5 Adegan & 12 Shot `pov-3d` (Estimasi 54,8 dtk / 1.644 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5. Semua 12 shot sudah teruji matematis mematuhi batas `check-camera-plan.mjs` (pitch antara `-27,6°` hingga `+0,3°`, setiap potong mengubah minimal 2 dari tinggi/sudut/jarak, roll `<= 3,2°`, drift `<= 3,8`).

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Shot `pov-3d` | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_TolLautJalurMotor` | 1 | 0,0–8,1 | 0–243 | `establishing-shot` | `S01a` (OTS rendah jalur motor di atas ombak Teluk Benoa), `S01b` (menengah-tinggi gerbang tol: `Anemometer` berputar & palang motor turun) | `day` (`warm`) |
| `S02_Lokasi_TelukBenoa2013` | 2 | 8,1–18,9 | 243–567 | `close-up-detail` | `S02a` (dekat meja peta Bali selatan, `Teluk Benoa` & `23 September 2013`), `S02b` (lebar tinggi panorama bentang tol `12,7 km` di atas laut terbuka) | `day` (`warm`) |
| `S03_Ancaman_TimbunanKorosiAngin` | 3 | 18,9–27,4 | 567–822 | `comparison` | `S03a` (sedang permukaan laut: coretan merah `Timbunan Laut` & `Korosi Air Garam`), `S03b` (dekat menyamping jalur motor diterpa `Angin Laut Kencang`) | `tension` (`night`) |
| `S04_Rahasia_TiangPancangAnemometer` | 4 | 27,4–45,4 | 822–1362 | `cutaway` | `S04a` (peraga `Rumah Panggung Pesisir`), `S04b` (kolong `13.991 Tiang Pancang` & `14 Bulan`), `S04c` (irisan `Lapisan Antikorosi`), `S04d` (gerbang `Anemometer 40 / 80 km/jam` + kartu sumber) | `aha` (`night`) |
| `S05_Warisan_TolLautBaliMandara` | 5 | 45,4–54,8 | 1362–1644 | `establishing-shot` | `S05a` (sedang senja emas jalur motor & mobil, `>10 Tahun Beroperasi`), `S05b` (lebar tarik mundur senja emas panorama Tol Bali Mandara di Teluk Benoa) | `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_TolLautJalurMotor` (Beat 1 — Inversion Hook)
- **Frame range:** `0–243` (est. 8,1 dtk; 19 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:bali-mandara-sea-toll-3d`, `new:motorcycle-lane-anemometer-gate-3d`, `kit:Person(modern-rider)`
- **Cerita terbaca tanpa suara:** Di tengah hamparan laut terbuka, seorang pengendara motor melaju di jalur khusus berpagar beton tepat di samping mobil dan ombak (`S01a`), lalu di gerbang tol mangkuk pengukur angin berputar kencang saat angin laut menerpa hingga palang jalur motor turun menutup jalan (`S01b`).
- **Composition intent:** Membuka paradoks jalan tol dalam 3 detik pertama: motor melintas di jalan tol tengah laut, namun jalur ditutup ketika sensor angin mendeteksi badai. `CoverBadge` `THE ARCHITALES` dan judul cover tampil sejak frame 0.
- **Focal point:** Punggung `Pengendara Motor` (`1,72 m`) melaju di samping ombak laut (`S01a`), lalu tiang `Anemometer` berputar kencang dan palang jalur motor yang menutup (`S01b`).
- **Environment and subject arrangement:** Set A (`teluk-benoa-toll-3d`). Di `S01a`, kamera berdiri rendah di jalur motor (`y = 1,55 → 1,70 m` relatif dek) memperlihatkan aspal bertekstur (`patches` + `sand`), pagar pembatas beton (`plaster` + `stone`), `Pengendara Motor` (`sitFor`, `handAt`), mobil melintas di jalur sebelah, rambu `Jalur Khusus Motor`, ombak Teluk Benoa, siluet mangrove jauh (`Foliage`), dan langit tropis `daySky`. Potong ke `S01b` di sudut menengah-tinggi seberang gerbang tol (`y = 4,6 → 4,2 m`) menampakkan pos gerbang, pagar pengaman kayu (`wood`), bendera kain angin berkibar (`fabric`), tiang `Anemometer` berputar kencang, dan palang jalur motor yang turun.
- **Lighting & ambient:** Mood `day` (`warm`); motivated lights: matahari siang Bali (`bali-day-sun`) + kilau pantulan air laut pada bodi motor dan gerbang tol (`sea-glint-rim`); `lightBeat` `sweep` sorot angin-peringatan pada tiang `Anemometer` dan palang turun saat potong ke `S01b` pada f=126; ambient: awan bergeser di `daySky`, ombak dan buih laut bergerak, mobil dan motor melaju, bendera angin berkibar, mangkuk anemometer berputar cepat.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `puppet-sway`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S01a` (`0–126`, OTS rendah 3/4 jalur khusus motor di atas ombak Teluk Benoa): `keys: [{ at: 0, pos: [-4.2, 1.55, -10.5], target: [0.5, 1.35, 8.0], ease: "glide" }, { at: 126, pos: [-3.6, 1.70, -8.2], target: [0.8, 1.40, 10.0], ease: "settle" }]`, `drift: 2.2`, `focus: 18`, `dof: 0.16`.
  2. `S01b` (`126–243`, menengah-tinggi 3/4 gerbang tol: `Anemometer` berputar & palang motor turun, mengubah tinggi +2,90 m, sudut 39,5°): `keys: [{ at: 126, pos: [7.8, 4.6, -15.0], target: [0.5, 2.2, 0.0], ease: "glide" }, { at: 243, pos: [6.2, 4.2, -12.0], target: [0.5, 2.1, 0.5], ease: "snap" }]`, `drift: 2.0`, `focus: 15`, `dof: 0.18`.
- **focusPulls:** none
- **Transition:** Potong bersih pada ketukan beat minus 4 frame menuju meja peta pos pantau proyek S02 (`reason`: peralihan dari paradoks jalur motor dan sensor angin ke peta lokasi Teluk Benoa dan skala 12,7 km).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Lokasi_TelukBenoa2013` (Beat 2 — Peta Teluk Benoa, Peresmian 2013 & Bentang 12,7 km)
- **Frame range:** `243–567` (est. 10,8 dtk; 25 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:teluk-benoa-map-table-3d`, `new:bali-mandara-12-7km-panorama-3d`
- **Cerita terbaca tanpa suara:** Di meja kayu pos pantau, pin merah menyala di peta `Teluk Benoa` dengan tiga cabang `Nusa Dua · Ngurah Rai · Benoa` dan papan `23 September 2013` (`S02a`), lalu kamera meluncur tinggi ke panorama laut biru menampakkan seluruh bentang Tol Bali Mandara sepanjang `12,7 km` membelah lautan terbuka (`S02b`).
- **Composition intent:** Menempatkan lokasi Teluk Benoa Bali sekali di awal secara jelas, mencatat tahun peresmian 2013 sebagai properti meja, lalu memperlihatkan skala panjang 12,7 km di tengah laut terbuka.
- **Focal point:** Peta Bali selatan + pin `Teluk Benoa`, rute Y `Nusa Dua · Ngurah Rai · Benoa`, dan papan `23 September 2013` rata di meja kayu (`S02a`), lalu garis bentang tol dan mistar `12,7 km` di atas hamparan laut (`S02b`).
- **Environment and subject arrangement:** Set B (`benoa-control-room-and-piles-3d`) di `S02a` dan Set A (`teluk-benoa-toll-3d`) di `S02b`. Di `S02a`, kamera mendekat 3/4 ke meja peta kayu (`y = 0,78 m`, pitch `-25,6° → -27,6°`) beralas kain biru laut (`fabric`) di pos berdinding plaster (`plaster`) berjendela menghadap laut; peta Teluk Benoa dan papan `23 September 2013` dipetakan rata via `affineTo`. Potong ke `S02b` di sudut lebar tinggi 3/4 (`y = 19,5 → 21,0 m`) menampakkan jalan tol memanjang lurus melintasi Teluk Benoa bersama mistar `12,7 km`.
- **Lighting & ambient:** Mood `day` (`warm`); motivated lights: cahaya jendela pesisir dan lampu meja pos pantau (`control-room-lamp`) + matahari siang Bali menyapu hamparan laut (`benoa-midday-sun`); `lightBeat` `pulse` pada f=308 saat pin `Teluk Benoa` dan `23 September 2013` terkunci, serta `sweep` pada f=485 saat mistar `12,7 km` membentang di atas laut; ambient: denyut cincin pin peta, debu sinar jendela, riak ombak laut, kendaraan kecil melaju di bentang tol, awan bergeser di `daySky`.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S02a` (`243–408`, dekat 3/4 meja peta Bali selatan, `Teluk Benoa` & `23 September 2013`, mengubah tinggi -2,10 m, sudut 68,0°, jarak 4,54x): `keys: [{ at: 243, pos: [1.1, 2.10, -2.4], target: [3.0, 0.78, -0.4], ease: "glide" }, { at: 408, pos: [1.55, 1.85, -1.85], target: [3.0, 0.78, -0.4], ease: "settle" }]`, `drift: 1.5`, `focus: 2.8`, `dof: 0.28`.
  2. `S02b` (`408–567`, lebar tinggi 3/4 panorama bentang tol `12,7 km` melintasi laut terbuka, mengubah tinggi +17,65 m, jarak 25,95x): `keys: [{ at: 408, pos: [-24.0, 19.5, -38.0], target: [1.0, 3.0, 14.0], ease: "glide" }, { at: 567, pos: [-18.5, 21.0, -32.0], target: [1.0, 3.2, 16.0], ease: "settle" }]`, `drift: 2.0`, `focus: 55`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Crossfade 12 frame menuju langit badai gelap tegang S03 (`reason`: peralihan dari skala laut terbuka ke tiga ancaman nyata teluk, air garam, dan angin laut kencang di Beat 3).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Ancaman_TimbunanKorosiAngin` (Beat 3 — Ancaman Timbunan, Korosi Air Garam & Angin Laut)
- **Frame range:** `567–822` (est. 8,5 dtk; 20 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `new:reclamation-blockage-corrosion-3d`, `new:sea-crosswind-rider-3d`
- **Cerita terbaca tanpa suara:** Di permukaan laut yang gelap, tembok timbunan fiktif menyumbat aliran arus pasang surut langsung dicoret merah (`Timbunan Laut`) sementara ombak air garam mengikis beton tiang dengan noda karat (`Korosi Air Garam`, `S03a`), lalu di atas dek jalur motor garis `Angin Laut Kencang` menghantam menyamping membuat pengendara motor oleng (`S03b`).
- **Composition intent:** Memvisualkan tiga musuh fisik yang menghalangi pembangunan tol bermotor di atas laut: timbunan yang mematikan arus teluk, korosi air garam pada beton, dan terpaan angin laut lintas bentang pada pengendara motor.
- **Focal point:** Tanda silang merah pada `Timbunan Laut` yang menahan arus + bintik `Korosi Air Garam` di kaki beton (`S03a`), lalu `Pengendara Motor` oleng melawan garis panah `Angin Laut Kencang` di jalur motor (`S03b`).
- **Environment and subject arrangement:** Set A (`teluk-benoa-toll-3d`) dalam suasana badai biru-kelabu tegang (`tension`). Di `S03a`, kamera sedang 3/4 dekat permukaan laut (`y = 4,2 → 3,6 m`, Dutch roll `-2,0° → 1,5°`) memperlihatkan bayangan tembok urugan menyumbat panah arus pasang surut yang langsung dicoret merah `Timbunan Laut`, diikuti sorotan partikel garam mengikis beton `Korosi Air Garam`. Potong ke `S03b` dekat menyamping sejajar jalur motor (`y = 2,3 → 2,1 m` relatif dek, Dutch roll `-3,2° → 2,8°`) saat panah angin putih-biru `Angin Laut Kencang` menghantam menyamping menggoyangkan `Pengendara Motor` dan bendera kain tepi jalan.
- **Lighting & ambient:** Mood `tension` (`night`); motivated lights: langit badai gelap (`storm-sea-sky`) + kilatan merah peringatan pada tanda timbunan, karat korosi, dan terpaan angin (`hazard-warning-glow`); `lightBeat` `flash` merah pada f=630 saat `Timbunan Laut` dicoret dan `Korosi Air Garam` menyala, serta `flash` pada f=752 saat embusan `Angin Laut Kencang` menggoyangkan motor; ambient: ombak bergolak gelap, partikel cipratan garam, garis angin menyamping, getar genggam tegang (`drift: 3,8`).
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `pulse-ripple`, `kinetic-whip`, `spring-pop`
- **Shots (`pov-3d`, frame absolut):**
  1. `S03a` (`567–696`, sedang 3/4 permukaan laut: coretan `Timbunan Laut` & `Korosi Air Garam`, mengubah tinggi -16,80 m, sudut 56,9°, jarak 2,48x): `keys: [{ at: 567, pos: [11.5, 4.2, -16.0], target: [-1.0, 1.6, 2.0], roll: -2.0, ease: "glide" }, { at: 696, pos: [9.0, 3.6, -12.5], target: [-1.0, 1.5, 2.5], roll: 1.5, ease: "snap" }]`, `drift: 3.4`, `focus: 21`, `dof: 0.18`.
  2. `S03b` (`696–822`, dekat menyamping jalur motor diterpa `Angin Laut Kencang`, mengubah tinggi -1,30 m, sudut 74,7°, jarak 1,61x): `keys: [{ at: 696, pos: [-6.8, 2.3, -6.5], target: [0.6, 1.5, 2.0], roll: -3.2, ease: "glide" }, { at: 822, pos: [-5.2, 2.1, -4.6], target: [0.8, 1.45, 2.5], roll: 2.8, ease: "snap" }]`, `drift: 3.8`, `focus: 10`, `dof: 0.22`.
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.50]`, 18 frame) terbuka dari pusat adegan menuju miniatur `Rumah Panggung Pesisir` pada S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Rahasia_TiangPancangAnemometer` (Beat 4 — Analogi Rumah Panggung, 13.991 Tiang, Antikorosi & Anemometer)
- **Frame range:** `822–1362` (est. 18,0 dtk; 42 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `product-ui-panel`, `new:coastal-stilt-house-analogy-3d`, `new:underdeck-13991-piles-sea-3d`, `new:pile-anticorrosion-coating-cutaway-3d`, `new:toll-gate-anemometer-panel-3d`, `new:source-card-mini`
- **Cerita terbaca tanpa suara:** Di ruang peraga biru analitis, miniatur kayu `Rumah Panggung Pesisir` berdiri di atas tiang sementara ombak mengalir bebas di kolongnya (`S04a`); di bawah dek Tol Bali Mandara, barisan panjang `13.991 Tiang Pancang` yang selesai dalam `14 Bulan` membiarkan arus laut mengalir di antaranya (`S04b`); irisan dekat satu tiang menampakkan selubung biru-hijau `Lapisan Antikorosi` memantulkan partikel air garam (`S04c`); lalu di gerbang tol bersama petugas, tiang `Anemometer` berputar kencang mendorong jarum melewati `40 km/jam` (palang motor turun) dan `80 km/jam` (palang mobil ikut turun) di samping kartu sumber (`Jasamarga Bali Tol; Setneg; Jurnal TS ITP`, `S04d`).
- **Composition intent:** Puncak "aha!" rekayasa dalam 4 potongan 3D yang menjawab seluruh ancaman Beat 3 secara berurutan: analogi rumah panggung (`S04a`), hutan 13.991 tiang pancang dalam 14 bulan (`S04b`), proteksi lapisan antikorosi (`S04c`), dan sistem jaga sensor angin `40 / 80 km/jam` di gerbang tol (`S04d`).
- **Focal point:** Arus air bebas di kolong `Rumah Panggung Pesisir` (`S04a`), perspektif barisan panjang `13.991 Tiang Pancang` + `14 Bulan` (`S04b`), selubung menyala `Lapisan Antikorosi` menahan garam (`S04c`), dan panel `Anemometer` `40 / 80 km/jam` beserta palang gerbang yang menutup (`S04d`).
- **Environment and subject arrangement:** Set B (`S04a`, `S04b`, `S04c`) dan Set A (`S04d`) dalam suasana biru analitis (`aha`).
  - `S04a` membingkai sedang miniatur `Rumah Panggung Pesisir` dari kayu (`wood`) di atas panggung beralas kain (`fabric`) dan lantai pasir-air (`sand`, `patches`) berdinding plaster (`plaster`), dengan panah arus mengalir lancar di kolong tiangnya (`affineTo`).
  - `S04b` memotong sedang-lebar rendah di bawah pelat dek Tol Bali Mandara tepat di atas permukaan ombak: deretan panjang `13.991 Tiang Pancang` beton berjajar menembus dasar laut (`stone`, `sand`) dengan panah arus pasang surut mengalir mulus di antara tiang serta papan `13.991 Tiang Pancang` dan `14 Bulan` (`affineTo`).
  - `S04c` menyelam dekat ke irisan 3D satu tiang pancang di garis air laut: selubung `Lapisan Antikorosi` (`coatingCyan`, `coatingShield`) menyala melapisi beton dan memantulkan butiran air garam korosif (`product-ui-panel` via `affineTo`).
  - `S04d` memotong sedang 3/4 ke gerbang tol bersama `Petugas Tol` (`Person`, `1,72 m`, `faceTurn` 14 frame): tiang `Anemometer` berputar cepat, panel jarum bergerak melewati `40 km/jam` (lampu `warnAmber` menyala, palang motor turun) lalu melewati `80 km/jam` (lampu `stopRed` menyala, palang mobil ikut turun), disertai kartu sumber kecil (`Jasamarga Bali Tol; Setneg; Jurnal TS ITP`, `affineTo`).
- **Lighting & ambient:** Mood `aha` (`night`); motivated lights: lampu sorot ruang peraga (`stilt-analogy-spot`) + pantulan cahaya air biru-emas di kolong tiang pancang (`underdeck-water-bounce`) + sorot panel anemometer kuning-merah (`anemometer-panel-glow`); `lightBeats`: `pulse` biru-hijau pada f=1122 saat `Lapisan Antikorosi` menyala menyelubungi tiang pancang, dan `sweep` kuning-merah pada f=1262 & f=1318 saat jarum melewati `40 km/jam` dan `80 km/jam`; ambient: arus pasang surut mengalir mulus, buih ombak di kaki tiang, putaran mangkuk anemometer, kedip lampu peringatan gerbang.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S04a` (`822–927`, sedang 3/4 ruang peraga `Rumah Panggung Pesisir`, mengubah sudut 71,5°, jarak 1,72x): `keys: [{ at: 822, pos: [2.8, 1.80, -4.6], target: [0.0, 1.15, 0.0], ease: "glide" }, { at: 927, pos: [2.2, 1.65, -3.7], target: [0.0, 1.15, 0.0], ease: "settle" }]`, `drift: 1.5`, `focus: 4.8`, `dof: 0.24`.
  2. `S04b` (`927–1077`, sedang-lebar rendah 3/4 kolong `13.991 Tiang Pancang` & `14 Bulan`, mengubah tinggi +0,75 m, sudut 53,1°, jarak 8,48x): `keys: [{ at: 927, pos: [-12.5, 2.4, -22.0], target: [1.5, 2.6, 12.0], ease: "glide" }, { at: 1077, pos: [-9.0, 2.9, -17.5], target: [1.5, 2.8, 14.0], ease: "snap" }]`, `drift: 1.8`, `focus: 35`, `dof: 0.16`.
  3. `S04c` (`1077–1194`, dekat 3/4 irisan `Lapisan Antikorosi` pada tiang pancang, mengubah tinggi -0,80 m, sudut 58,6°, jarak 5,60x): `keys: [{ at: 1077, pos: [3.8, 2.1, -4.5], target: [0.0, 1.4, 0.0], ease: "glide" }, { at: 1194, pos: [3.0, 1.95, -3.4], target: [0.0, 1.4, 0.0], ease: "snap" }]`, `drift: 1.6`, `focus: 5.5`, `dof: 0.24`.
  4. `S04d` (`1194–1362`, sedang 3/4 gerbang tol: `Petugas Tol`, `Anemometer 40 / 80 km/jam` & kartu sumber, mengubah tinggi +1,65 m, sudut 78,0°, jarak 3,83x): `keys: [{ at: 1194, pos: [-9.2, 3.6, -12.5], target: [1.2, 2.2, 1.5], ease: "glide" }, { at: 1362, pos: [-7.4, 3.8, -10.2], target: [1.2, 2.3, 1.8], ease: "settle" }]`, `drift: 1.6`, `focus: 16`, `dof: 0.18`.
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (42 frame sapuan cahaya senja keemasan Bali, tanpa memendekkan timeline) membawa penonton ke permukaan tol saat matahari terbenam di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Warisan_TolLautBaliMandara` (Beat 5 — Lebih dari 10 Tahun Operasi & Payoff Senja Bali)
- **Frame range:** `1362–1644` (est. 9,4 dtk termasuk buffer penutup 24 frame; 20 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:bali-mandara-golden-hour-traffic-3d`, `new:teluk-benoa-sunset-panorama-3d`, `kit:Person(modern-rider)`
- **Cerita terbaca tanpa suara:** Di bawah cahaya senja keemasan Bali, barisan pengendara motor melaju tenang di jalur khusus berdampingan dengan mobil di atas ombak berkilau bersama lencana `>10 Tahun Beroperasi` dan `Karya Insinyur Indonesia` (`S05a`), lalu kamera menarik mundur lebar memperlihatkan siluet utuh Jalan Tol Bali Mandara membelah Teluk Benoa yang keemasan (`S05b`).
- **Composition intent:** Menutup kisah dengan kebanggaan karya insinyur Indonesia yang tetap ramai dilintasi motor dan mobil lebih dari satu dekade, menggemakan hook jalur motor di tengah laut dalam cahaya senja hangat Bali, dan berhenti bersih pada gambar payoff tanpa outro atau ajakan follow.
- **Focal point:** `Pengendara Motor` melaju tenang di jalur khusus berdampingan dengan mobil bersama lencana `>10 Tahun Beroperasi` (`S05a`), lalu panorama lebar siluet tol membelah Teluk Benoa saat senja (`S05b`).
- **Environment and subject arrangement:** Kembali ke Set A (`teluk-benoa-toll-3d`) dalam state `gold`. `S05a` membingkai sedang 3/4 di sisi bentang tol bertekstur (`patches` + `sand` pada aspal, `plaster` + `stone` pada pagar beton, pagar kayu pos `wood`, bendera kain tenang `fabric`) saat `Pengendara Motor` melaju tenang bersama mobil dan lencana `>10 Tahun Beroperasi` + `Karya Insinyur Indonesia` (`affineTo`). Potong ke `S05b` lebar tinggi (`pos: [-18.0, 15.5, -30.0] → [-26.5, 19.5, -42.0]`) menarik mundur tenang membuka panorama utuh Tol Bali Mandara di atas Teluk Benoa berkilau senja hingga akhir buffer penutup 24 frame.
- **Lighting & ambient:** Mood `gold` (`gold`); motivated lights: cahaya matahari senja rendah Bali (`bali-sunset-sun`) + pantulan emas di permukaan air Teluk Benoa dan helm pengendara (`golden-sea-shimmer`); `lightBeat` `pulse` bloom keemasan pada f=1566 saat tarik mundur melambat; ambient: lampu jalan tol dan lampu kendaraan mulai menyala hangat, riak laut berkilau emas, motor dan mobil melaju mulus, awan senja bergeser.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `staggered-cascade`, `spring-pop`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S05a` (`1362–1500`, sedang 3/4 senja emas jalur motor & mobil bersama lencana `>10 Tahun Beroperasi`, mengubah tinggi -1,40 m, sudut 58,9°, jarak 1,25x): `keys: [{ at: 1362, pos: [6.8, 2.4, -12.0], target: [-0.5, 1.7, 5.0], ease: "glide" }, { at: 1500, pos: [5.6, 2.6, -10.2], target: [-0.5, 1.8, 6.0], ease: "settle" }]`, `drift: 1.5`, `focus: 18`, `dof: 0.2`.
  2. `S05b` (`1500–1644`, lebar tarik mundur senja keemasan panorama Tol Bali Mandara membelah Teluk Benoa termasuk 24 frame buffer akhir, mengubah tinggi +12,90 m, sudut 45,0°, jarak 2,75x): `keys: [{ at: 1500, pos: [-18.0, 15.5, -30.0], target: [1.0, 3.5, 12.0], ease: "glide" }, { at: 1620, pos: [-25.5, 19.0, -40.5], target: [1.0, 3.8, 14.0], ease: "settle" }, { at: 1644, pos: [-26.5, 19.5, -42.0], target: [1.0, 3.9, 14.5], ease: "glide" }]`, `drift: 1.5`, `focus: 48`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Tidak ada (tahan tenang pada gambar payoff sampai akhir buffer 24 frame; tanpa outro).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit

Setiap pasangan adegan berurutan mengubah minimal 2 dimensi komposisi dan sudut ruang 3D:
1. **S01 -> S02:** Skala & ruang (OTS rendah jalur motor di atas ombak + menengah-tinggi gerbang anemometer -> dekat miring ke bawah pada meja peta Teluk Benoa di pos pantau, lalu melebar tinggi ke panorama bentang `12,7 km`).
2. **S02 -> S03:** Cahaya & sudut (siang cerah panorama laut -> badai gelap tegang `tension` di permukaan air menyorot coretan `Timbunan Laut` dan `Korosi Air Garam`, lalu dekat menyamping dengan Dutch roll `-3,2° → 2,8°` saat `Angin Laut Kencang` menggoyangkan pengendara motor).
3. **S03 -> S04:** Suasana & framing (gelap badai angin -> kit transition `iris` menuju biru analitis `aha` dari ruang peraga `Rumah Panggung Pesisir`, meluncur rendah ke kolong hutan `13.991 Tiang Pancang` + `14 Bulan`, menyelam dekat ke irisan `Lapisan Antikorosi`, hingga sedang gerbang tol bersama `Petugas Tol` dan panel `Anemometer 40 / 80 km/jam`).
4. **S04 -> S05:** Cahaya & jarak (bedah analitis biru gerbang anemometer -> kit transition `light-leak` emas menuju jalur motor dan mobil bermandikan senja Bali bersama lencana `>10 Tahun Beroperasi`, lalu tarik mundur lebar panorama senja emas membelah Teluk Benoa).

---

## Texture Plan (`Texture.tsx` + `texTf` untuk Gate 5 `production-spec.json`)
Mengikuti `style-direction.md` & `channel-defaults.json` (`motion-kit/cinema/Texture.tsx`, `paper: 0.4`, `line: 0.32`; setiap `TexOver` 3D memakai `tf={texTf(cs, worldPts)}`):
1. `control-room-walls-and-concrete-piles` (`wall`, S01–S05): `["plaster", "stone"]`
2. `toll-asphalt-and-seabed-sand` (`floor`, S01–S05): `["patches", "sand"]`
3. `map-desk-stilt-house-and-gate-railings` (`wood`, S01, S02, S04, S05): `["wood", "woodV"]`
4. `map-cloth-and-wind-flags` (`fabric`, S01, S02, S03, S04, S05): `["fabric"]`
5. `benoa-mangrove-and-coastal-grass` (S01, S02, S05): `["grass", "leaf"]`

**Bebas tekstur:** `NarrationCaptions`, `CoverBadge`, peta Bali selatan, semua angka/teks pada papan dan kartu (`affineTo`), rambu `Jalur Khusus Motor`, panel `Anemometer`, pin `Teluk Benoa`, label `Nusa Dua · Ngurah Rai · Benoa`, papan `23 September 2013`, mistar `12,7 km`, tanda `Timbunan Laut`, penanda `Korosi Air Garam`, panah `Angin Laut Kencang`, papan `13.991 Tiang Pancang`, papan `14 Bulan`, label `Lapisan Antikorosi`, panel `40 / 80 km/jam`, kartu sumber kecil, lencana `>10 Tahun Beroperasi`, label `Karya Insinyur Indonesia`, dan figur manusia `Person`.

---

## Audio Plan (Target ~2,0 dtk/cue, 28 cue pada ~54,8 dtk)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik (S04) dan payoff (S05). SFX di tiap aksi fisik, semua dibuat lokal via generator SFX (`sfxlib.py`).
- **Narasi:** Satu trek utuh Edge-TTS `id-ID-ArdiNeural`, buffer akhir 24 frame pada gambar payoff.
- **Planned cues (28 cue lintas 5 adegan, mengikuti rentang volume `channel-defaults.json`):**
  - **S01 (4 cue):** `sea-breeze-traffic-loop` deru halus motor dan ombak Teluk Benoa (loop `0.06`, f=0), `moto-pass-whoosh` laju sepeda motor di jalur khusus (movement `0.16`, f=44), `anemometer-whir` putaran kencang mangkuk anemometer saat potong ke gerbang (movement `0.17`, f=128), `gate-barrier-clank` bunyi palang jalur motor menutup (accent `0.32`, f=190).
  - **S02 (5 cue):** `whoosh` potong ke meja peta pos pantau (movement `0.16`, f=245), `ping` pin `Teluk Benoa` dan rute Y menyala (accent `0.30`, f=308), `tap` papan `23 September 2013` muncul (accent `0.26`, f=362), `whoosh` potong lebar ke panorama laut `12,7 km` (movement `0.17`, f=410), `span-measure-chime` mistar `12,7 km` terkunci (accent `0.30`, f=485).
  - **S03 (5 cue):** `storm-waves-loop` gulungan ombak dan angin badai laut (loop `0.07`, f=569), `reclamation-buzz` tanda silang merah `Timbunan Laut` ditolak (accent `0.32`, f=612), `salt-corrosion-crackle` pengikisan `Korosi Air Garam` pada beton (accent `0.28`, f=658), `whoosh-wind` potong menyamping ke terpaan angin jalur motor (movement `0.17`, f=698), `crosswind-gust-snap` embusan `Angin Laut Kencang` menggoyangkan motor (accent `0.33`, f=752).
  - **S04 (9 cue):** `iris-whoosh` terbuka ke ruang peraga `Rumah Panggung Pesisir` (movement `0.16`, f=826), `water-flow-soft` aliran air lancar di kolong rumah panggung (movement `0.14`, f=878), `whoosh-dive` menyelam ke kolong hutan `13.991 Tiang Pancang` (movement `0.17`, f=929), `pile-drive-thud` hentakan pemancangan deretan tiang beton (accent `0.31`, f=982), `timeline-chime` papan `13.991 Tiang Pancang` & `14 Bulan` terkunci (accent `0.29`, f=1032), `whoosh` potong dekat ke irisan tiang antikorosi (movement `0.16`, f=1079), `coating-shield-zing` selubung `Lapisan Antikorosi` menyala menolak garam (accent `0.33`, f=1122), `warn-beep-40` peringatan `40 km/jam` dan palang motor turun (accent `0.31`, f=1262), `stop-alarm-80` ambang `80 km/jam` dan palang mobil ikut turun (accent `0.34`, f=1318).
  - **S05 (5 cue):** `light-leak-swell` sapuan cahaya senja keemasan Bali (movement `0.17`, f=1364), `golden-sea-traffic-loop` suasana senja laut dan laju kendaraan tenang (loop `0.05`, f=1398), `decade-badge-chime` lencana `>10 Tahun Beroperasi` & `Karya Insinyur Indonesia` tampil (accent `0.30`, f=1442), `whoosh-soft` tarik mundur lebar panorama Teluk Benoa (movement `0.15`, f=1504), `warm-land-swell` bloom senja keemasan pada gambar payoff (movement `0.17`, f=1566).

---

## Motion & Timing
- **Frame rate:** `30 fps`
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.*`, `motion.duration.*`, `motion.transition.overlapFrames: 20`).
- **Safe zones:** Dibaca dari `.motion/creative-brief.md` (`top >= 220px`, `bottom >= 320px`, `side >= 40px`).

## Sign-Off
- **Status:** APPROVED (Gate 4)
- **Date:** 2027-01-02
