# Storyboard: Rel Kereta Bergigi Ambarawa–Bedono — Kereta Uap Pendaki Tanjakan Curam Lewat Rel Ketiga

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `pov-3d` (`motion-kit/pov/` + `motion-kit/cinema/Cinema.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) kamera 3D POV nyata berpindah dari tepi bantalan kayu rel menanjak `6,5%` di lereng pegunungan menuju potongan kolong lokomotif uap `B25` di atas rel tangga *Riggenbach* hingga peron wisata aktif (bukan panggung 2D datar kabin mobil), (2) tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dengan langit siang `daySky` di pegunungan Jawa Tengah, (3) peta rute Jawa Tengah di ruang stasiun kayu (`affineTo`), papan elevasi `+474 → +711 mdpl`, percikan selip roda besi biasa, meja peraga gir dan rantai sepeda, serta potongan kolong 4 silinder (`2` khusus roda gigi) menggantikan cangkir kopi/timer HP, (4) koreografi cahaya lintas 4 suasana lintasan pegunungan (`day`, `tension`, `aha`, `gold`).
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `THE ARCHITALES` & judul cover dari frame 0), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga bebas dari pita caption dan sudut lencana atas.
- **Stand-in, label dunia (`affineTo`), dan kostum:**
  - Figur `Petugas Jalur` (S01a) dan `Wisatawan Peron` (S05a) modern tanpa nama pada latar **masa kini** di lintasan wisata aktif Ambarawa–Bedono: rig `Person` (`motion-kit/pov/person.tsx`, tinggi `1,72 m`) dengan tampak depan, samping, dan belakang (`actor()`, `faceTurn` >= 14 frame), mengenakan pakaian kerja petugas rel modern (rompi keselamatan kuning, kemeja biru tua, celana gelap) dan pakaian santai wisatawan masa kini sesuai persetujuan Gate 3. Tidak ada tokoh sejarah bernama yang digambar wajahnya, dan tidak ada figur manusia pada adegan kilas balik 1905 maupun bedah mekanika (S02, S03, S04) sehingga bebas anakronisme.
  - Label dunia dipetakan ke permukaan papan/meja/stasiun 3D memakai `affineTo`: pelat `31 Ton`, label `Rel Ketiga Bergigi`, peta Jawa Tengah + rute `Ambarawa–Bedono, Kab. Semarang`, papan `1 Februari 1905`, papan elevasi `+474 → +711 mdpl`, papan `>200 m`, penanda sudut `6,5% (65‰)`, label `Roda Besi + Rel Licin`, tanda peringatan `Selip`, panah gaya `Gravitasi · Turunan`, label `Gir & Rantai Sepeda`, papan `Rel Tangga Riggenbach`, kartu `B25 · Esslingen 1902`, label `4 Silinder · 2 Khusus Roda Gigi`, label `Tahan Laju ~10 km/jam`, kartu sumber kecil (`KAI Heritage; Kemenhub; PWI; Kompas`), lencana `>120 Tahun`, dan papan `B25 02 & B25 03 · Museum KA Ambarawa`.

---

## Set Dunia 3D (Satuan Meter, `+y` Atas, `+z` Menanjak Sepanjang Jalur Rel Ambarawa menuju Bedono)

### Set A: `ambarawa-bedono-mountain-rail` (Lereng Pegunungan Ambarawa–Bedono, Rel Bergigi Riggenbach, Uji Selip Rel Polos & Peron Wisata — S01, S02b, S03, S04b, S04d, S05)
- **Ukuran ruang:**
  - **Badan jalan rel menanjak (`z = -36..+54 m`, tanjakan `6,5%`, muka ballast `y = 0,0 m` di `z = 0` naik sepanjang `+z`):** Hamparan batu kricak *ballast* (`patches` + `sand`), bantalan kayu jati (`wood`/`woodV`), dua rel baja utama (`railSteel`/`railTop`), dan bilah rel ketiga bergigi sistem *Riggenbach* (`rackTooth`/`rackGlow`) tepat di tengah jalur (S01, S02b, S04b, S04d, S05) atau rel baja polos tanpa gigi pada uji selip (S03).
  - **Lereng pegunungan & vegetasi (`x = -26..+26 m`):** Punggungan bukit bertingkat (`hillFar`, `hillMid`, `hillNear`), pepohonan lereng (`Foliage`), rumpun rumput tepi rel (`GrassTuft`), tebing batu (`stone`), peti peralatan sinyal kayu (`wood`, tinggi `0,72 m` di `(-3.2, 0.0, -9.5)`), serta tiang bendera sinyal kain merah (`fabric`, `clothSignal`) di `(-4.4, 0.0, -8.0)`, di bawah langit `daySky` (S01, S02b), mendung berkabut gelap (S03), biru analitis (S04b, S04d), atau senja keemasan (S05).
  - **Lokomotif uap `B25` (`31 ton`) & gerbong kayu wisata:** Lokomotif uap ketel hitam-abu baja dengan aksen kuningan, cerobong berkepul uap putih (`locoSteam`), roda besi merah, silinder luar dan mekanisme roda gigi kolong (S01a, S04d, S05), serta lokomotif uji roda polos tanpa gigi (S03) dan gerbong kayu jati berjendela (S05).
  - **Peron stasiun pegunungan (S05a):** Lantai peron batu-beton (`patches`, tinggi `0,42 m`), tiang kanopi kayu (`wood`), dinding stasiun kolonial plaster krem-hijau (`plaster`, `stationWall`/`stationGreen`), dan kain tirai/panji stasiun (`fabric`).
- **Posisi tokoh (`Person`, tinggi `1,72 m`):**
  - `Petugas Jalur` berdiri di tepi ballast `(-2.5, 0.0, -8.6)` pada S01a (tampak 3/4 belakang mendongak mengikuti lokomotif `B25` menanjak, `faceTurn` 14 frame).
  - `Wisatawan Peron` berdiri di peron kayu `(2.6, 0.42, -5.8)` pada S05a (menoleh halus dan melambai ke kereta wisata yang melintas pelan, `faceTurn` 14 frame).
- **Sumber cahaya:** Cahaya matahari siang pegunungan (S01, S02b), cahaya mendung gelap berkabut plus kilat percikan gesekan roda besi (S03), sorot biru-emas analitis menyorot gigi rel dan rem mekanis (S04b, S04d), serta cahaya matahari sore keemasan di peron dan kepulan uap (S05).

### Set B: `station-map-room-and-riggenbach-lab` (Ruang Stasiun Peta Jawa Tengah, Meja Peraga Gir Sepeda & Potongan Kolong Lokomotif B25 — S02a, S04a, S04c)
- **Ruang stasiun kayu & meja peraga (`S02a`, `S04a`):** Dinding plaster krem-hijau stasiun (`plaster`), lantai papan kayu dan batu (`patches` + `wood`), bukaan jendela menghadap lereng rel, serta meja kerja kayu jati (`wood`, tinggi `0,78 m`, ukuran `2,0 m × 1,2 m` di `(3.0, 0, -0.4)`) beralas kain taplak jalur (`fabric`, `clothSignal`):
  - Pada `S02a`: peta Jawa Tengah + garis rute merah `Ambarawa–Bedono, Kab. Semarang` dan papan `1 Februari 1905` dipetakan rata ke permukaan meja (`affineTo`).
  - Pada `S04a`: meja peraga kayu berisi mekanisme gir baja (`bikeGear`) dan rantai sepeda (`bikeChain`) yang berputar saling mengunci rapat (`Gir & Rantai Sepeda`, `affineTo`).
- **Potongan 3D kolong lokomotif `B25` (`S04c`):** Penampang kolong lokomotif `B25 · Esslingen 1902` tepat di atas rel tangga baja *Riggenbach* (`rackTooth`), menampilkan `4 Silinder · 2 Khusus Roda Gigi` yang mendorong piston memutar roda gigi *pinion* (`pinionSteel`/`pinionHighlight`) di tengah poros agar setiap giginya mengait rapat pada anak tangga rel baja (`affineTo`).

---

## Ringkasan 5 Adegan & 12 Shot `pov-3d` (Estimasi 53,9 dtk / 1.617 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5. Semua 12 shot mematuhi batas `check-camera-plan.mjs` (pitch `<= 70°`, setiap potong mengubah minimal 2 dari tinggi/sudut/jarak, roll `<= 3,5°`, drift `<= 4,2`).

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Shot `pov-3d` | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_LokomotifMendaki` | 1 | 0,0–7,3 | 0–219 | `establishing-shot` | `S01a` (OTS rendah tepi rel lokomotif `B25` 31 ton mendaki), `S01b` (dekat rel ketiga bergigi di tengah jalur) | `day` (`warm`) |
| `S02_Lokasi_AmbarawaBedono1905` | 2 | 7,3–19,7 | 219–591 | `close-up-detail` | `S02a` (dekat meja peta Jawa Tengah & `1 Februari 1905`), `S02b` (lebar lereng elevasi `+474 → +711 mdpl` & sudut `6,5%`) | `day` (`warm`) |
| `S03_Ancaman_RodaSelipLereng` | 3 | 19,7–28,7 | 591–861 | `comparison` | `S03a` (rendah roda besi selip berpercik di rel licin), `S03b` (sedang miring kereta merosot ditarik gravitasi) | `tension` (`night`) |
| `S04_Rahasia_RelTanggaRiggenbach` | 4 | 28,7–42,9 | 861–1287 | `cutaway` | `S04a` (meja peraga `Gir & Rantai Sepeda`), `S04b` (susur bilah `Rel Tangga Riggenbach`), `S04c` (irisan kolong `B25` 2 silinder & roda gigi *pinion*), `S04d` (fungsi tahan laju turunan + kartu sumber) | `aha` (`night`) |
| `S05_Warisan_KeretaWisataAmbarawa` | 5 | 42,9–53,9 | 1287–1617 | `establishing-shot` | `S05a` (sedang peron senja emas, wisatawan, `>120 Tahun` & `B25 02/03`), `S05b` (lebar tarik mundur senja emas kereta wisata mendaki gunung) | `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_LokomotifMendaki` (Beat 1 — Inversion Hook)
- **Frame range:** `0–219` (est. 7,3 dtk; 17 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:b25-steam-loco-climbing-slope-3d`, `new:riggenbach-center-rack-detail-3d`, `kit:Person(modern-rail-inspector)`
- **Cerita terbaca tanpa suara:** Di tepi jalur rel yang menanjak curam di lereng gunung, seorang petugas jalur mendongak melihat lokomotif uap hitam berpelat `31 Ton` merangkak naik sambil menyemburkan uap putih, lalu kamera memotong dekat ke sela dua rel utama yang memiliki bilah `Rel Ketiga Bergigi` di tengahnya.
- **Composition intent:** Membuka paradoks mekanis dalam 3 detik pertama: lokomotif besi 31 ton mendaki lereng gunung curam lewat rel ketiga bergigi. `CoverBadge` `THE ARCHITALES` dan judul cover tampil sejak frame 0.
- **Focal point:** Punggung `Petugas Jalur` (`1,72 m`) mendongak ke lokomotif uap `B25` berpelat `31 Ton` yang merangkak naik (`S01a`), lalu barisan anak gigi baja `Rel Ketiga Bergigi` di antara dua rel utama (`S01b`).
- **Environment and subject arrangement:** Set A (`ambarawa-bedono-mountain-rail`). Di `S01a`, kamera berdiri rendah di sisi ballast (`y = 1,9 → 2,3 m`) menampilkan hamparan batu kricak (`patches` + `sand`), bantalan kayu jati (`wood`), peti sinyal kayu, bendera sinyal kain (`fabric`), rumpun rumput lereng (`GrassTuft`), `Petugas Jalur`, lokomotif uap `B25` (`31 Ton`) mendaki di lereng hijau pegunungan, dan langit `daySky`. Potong ke `S01b` dekat rendah di atas bantalan kayu (`y = 1,15 → 1,05 m`) menyorot bilah `Rel Ketiga Bergigi` baja berkilau di tengah jalur saat roda melintas.
- **Lighting & ambient:** Mood `day` (`warm`); motivated lights: cahaya matahari siang pegunungan (`mountain-day-sun`) + kilau pantulan baja di bilah rel bergigi (`rack-steel-glint`); `lightBeat` `sweep` kilau baja saat potong ke rel ketiga bergigi pada f=114; ambient: awan bergeser di `daySky`, kepulan uap putih dari cerobong `B25`, bendera sinyal berkibar pelan, goyang lembut rumput lereng.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `puppet-sway`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S01a` (`0–114`, OTS rendah 3/4 di tepi rel menanjak mendongak ke lokomotif `B25` 31 ton): `keys: [{ at: 0, pos: [-4.6, 1.9, -15.5], target: [0.8, 3.8, 9.0], ease: "glide" }, { at: 114, pos: [-3.4, 2.3, -12.0], target: [0.8, 4.4, 11.0], ease: "settle" }]`, `drift: 2.2`, `focus: 24`, `dof: 0.16`.
  2. `S01b` (`114–219`, dekat rendah 3/4 menyorot rel ketiga bergigi di tengah bantalan, mengubah tinggi -1,15 m, sudut ~45°, jarak 4,05x): `keys: [{ at: 114, pos: [2.8, 1.15, -3.2], target: [0.0, 0.35, 1.8], ease: "glide" }, { at: 219, pos: [2.1, 1.05, -2.2], target: [0.0, 0.35, 2.4], ease: "settle" }]`, `drift: 1.8`, `focus: 5.2`, `dof: 0.24`.
- **focusPulls:** none
- **Transition:** Potong bersih pada ketukan beat minus 4 frame menuju meja peta ruang stasiun kayu S02 (`reason`: peralihan dari detail rel ketiga bergigi ke lokasi geografis dan skala tanjakan).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Lokasi_AmbarawaBedono1905` (Beat 2 — Peta Jawa Tengah & Profil Tanjakan 6,5%)
- **Frame range:** `219–591` (est. 12,4 dtk; 29 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:central-java-rail-map-table-3d`, `new:ambarawa-bedono-elevation-slope-3d`
- **Cerita terbaca tanpa suara:** Di meja kayu ruang stasiun kolonial, garis merah menyala menghubungkan `Ambarawa–Bedono, Kab. Semarang` di peta Jawa Tengah bersama papan `1 Februari 1905` (`S02a`), lalu kamera meluncur keluar ke lereng pegunungan memperlihatkan tanjakan rel dari `+474 mdpl` naik lebih dari `200 m` menuju `+711 mdpl` dengan sudut `6,5% (65‰)` (`S02b`).
- **Composition intent:** Menempatkan lokasi Ambarawa–Bedono di peta Jawa Tengah sekali dengan jelas, lalu memvisualkan ketinggian nyata lebih dari 200 meter dan kemiringan ekstrem 6,5% di medan pegunungan.
- **Focal point:** Peta Jawa Tengah dengan garis rute `Ambarawa–Bedono, Kab. Semarang` dan papan `1 Februari 1905` rata di meja kayu (`S02a`), lalu profil lereng 3D dengan papan `+474 → +711 mdpl`, `>200 m`, dan sudut `6,5% (65‰)` (`S02b`).
- **Environment and subject arrangement:** Set B (`station-map-room-and-riggenbach-lab`) di `S02a` dan Set A (`ambarawa-bedono-mountain-rail`) di `S02b`. Di `S02a`, kamera mendekat 3/4 ke meja peta kayu (`y = 0,78 m`, pitch `-25°`) beralas kain (`fabric`) di ruang stasiun berdinding plaster krem-hijau (`plaster`) berjendela terang; rute merah menyala dari Ambarawa ke Bedono bersama papan `1 Februari 1905` (`affineTo`). Potong ke `S02b` di sudut lebar tinggi 3/4 (`y = 8,6 → 9,4 m`) menatap lereng pegunungan berlapis (`hillFar`/`hillMid`/`hillNear`) dengan garis tanjakan elevasi `+474 → +711 mdpl` (`>200 m`) dan penanda sudut `6,5% (65‰)` (tanpa figur manusia era 1905).
- **Lighting & ambient:** Mood `day` (`warm`); motivated lights: cahaya jendela stasiun dan lampu gantung meja peta (`station-map-lamp`) + matahari siang pegunungan di lereng (`slope-ridge-sun`); `lightBeat` `pulse` pada f=278 saat pin `Ambarawa–Bedono` terkunci di peta dan `sweep` sinar miring pada f=485 saat garis elevasi `+711 mdpl` dan `6,5%` menyala penuh; ambient: denyut cincin rute peta, debu lembut di cahaya jendela, awan pegunungan bergeser, kabut tipis lembah.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S02a` (`219–405`, 3/4 dekat meja peta Jawa Tengah & papan `1 Februari 1905`, mengubah tinggi +1,10 m, sudut ~68°, jarak 1,47x): `keys: [{ at: 219, pos: [1.1, 2.15, -2.6], target: [3.0, 0.78, -0.4], ease: "glide" }, { at: 405, pos: [1.55, 1.90, -2.05], target: [3.0, 0.78, -0.4], ease: "settle" }]`, `drift: 1.5`, `focus: 2.8`, `dof: 0.28`.
  2. `S02b` (`405–591`, lebar tinggi 3/4 profil lereng `+474 → +711 mdpl` & sudut `6,5%`, mengubah tinggi +6,70 m, sudut ~62°, jarak 17,8x): `keys: [{ at: 405, pos: [16.5, 8.6, -28.0], target: [-1.5, 5.2, 12.0], ease: "glide" }, { at: 591, pos: [11.5, 9.4, -20.5], target: [-1.0, 6.2, 15.0], ease: "settle" }]`, `drift: 2.0`, `focus: 42`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Crossfade 12 frame menuju langit mendung berkabut gelap S03 (`reason`: peralihan dari profil kecuraman tanjakan ke ancaman fisik roda besi selip pada kereta konvensional di Beat 3).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Ancaman_RodaSelipLereng` (Beat 3 — Gesekan Rel Licin, Roda Selip & Ancaman Merosot)
- **Frame range:** `591–861` (est. 9,0 dtk; 21 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `new:adhesion-wheel-slip-sparks-3d`, `new:gravity-slide-back-slope-3d`
- **Cerita terbaca tanpa suara:** Di lereng curam berkabut gelap pada rel baja polos tanpa gigi, roda besi kereta biasa berputar kencang di tempat memercikkan api di bawah tanda `Selip` (`S03a`), lalu panah merah besar `Gravitasi · Turunan` menarik rangkaian kereta biasa merosot mundur menuruni lereng (`S03b`).
- **Composition intent:** Memperlihatkan batas fisika gesekan baja-ketemu-baja secara dramatis dan instan: tanpa gigi pengait, kereta berat gagal mendaki sekaligus berbahaya saat menurun.
- **Focal point:** Kontak roda besi yang berputar selip memercikkan api kuning di rel polos (`S03a`), lalu siluet lokomotif miring yang terseret panah merah `Gravitasi · Turunan` (`S03b`).
- **Environment and subject arrangement:** Set A (`ambarawa-bedono-mountain-rail`) dalam suasana mendung gelap tegang (`tension`) dengan rel baja polos (tanpa rel tengah bergigi). Di `S03a`, kamera rendah 3/4 di samping roda (`y = 1,6 → 1,5 m`, Dutch roll `-2,5° → 2°`) menyorot roda besi berputar di tempat memercikkan `sparkYellow` di atas rel licin bersama label `Roda Besi + Rel Licin` dan tanda `Selip`. Potong ke `S03b` sedang-miring dari sisi seberang lereng (`y = 4,4 → 3,6 m`, Dutch roll `-3,5° → 3°`) saat rangkaian kereta meluncur mundur searah panah `slipDanger` bertuliskan `Gravitasi · Turunan` (tanpa figur manusia).
- **Lighting & ambient:** Mood `tension` (`night`); motivated lights: langit mendung kabut gunung (`storm-fog-overhead`) + kilat percikan api gesekan roda besi (`wheel-slip-sparks`); `lightBeat` `flash` kuning-merah pada f=665 saat percikan selip memuncak dan `flash` merah bahaya pada f=780 saat kereta mulai merosot; ambient: hujan kabut tipis miring, percikan api roda memancar, getar genggam tegang (`drift: 4,0`).
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `pulse-ripple`, `kinetic-whip`, `spring-pop`
- **Shots (`pov-3d`, frame absolut):**
  1. `S03a` (`591–726`, rendah 3/4 di samping roda besi selip di rel polos, mengubah tinggi -7,8 m, sudut ~46°, jarak 3,02x): `keys: [{ at: 591, pos: [-5.8, 1.6, -8.5], target: [0.2, 1.4, 2.5], roll: -2.5, ease: "glide" }, { at: 726, pos: [-4.2, 1.5, -6.2], target: [0.2, 1.5, 3.0], roll: 2.0, ease: "snap" }]`, `drift: 3.6`, `focus: 11.5`, `dof: 0.2`.
  2. `S03b` (`726–861`, sedang-miring 3/4 sisi seberang kereta biasa merosot mundur, mengubah tinggi +2,9 m, sudut ~54°, jarak 2,05x): `keys: [{ at: 726, pos: [8.8, 4.4, -14.0], target: [-0.8, 2.4, 4.5], roll: -3.5, ease: "glide" }, { at: 861, pos: [6.6, 3.6, -10.5], target: [-0.8, 2.1, 3.0], roll: 3.0, ease: "snap" }]`, `drift: 4.0`, `focus: 18`, `dof: 0.18`.
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.50]`, 18 frame) terbuka dari pusat roda kereta untuk menyingkap meja peraga analogi gir dan rantai sepeda pada S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Rahasia_RelTanggaRiggenbach` (Beat 4 — Analogi Gir Sepeda, Rel Tangga Riggenbach & Roda Gigi Kolong B25)
- **Frame range:** `861–1287` (est. 14,2 dtk; 33 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `product-ui-panel`, `new:bicycle-chain-gear-analogy-3d`, `new:riggenbach-ladder-track-3d`, `new:b25-underbody-pinion-cutaway-3d`, `new:rack-braking-descent-3d`, `new:source-card-mini`
- **Cerita terbaca tanpa suara:** Di meja kayu peraga, rantai sepeda mengunci erat gigi gir saat berputar (`Gir & Rantai Sepeda`, `S04a`), di sepanjang bantalan jalur terpasang bilah tangga baja di tengah rel (`Rel Tangga Riggenbach`, `S04b`), potongan 3D kolong lokomotif `B25 · Esslingen 1902` memperlihatkan `4 Silinder · 2 Khusus Roda Gigi` memutar roda gigi tengah yang mengait setiap anak tangga baja untuk mendorong naik (`S04c`), lalu saat turunan gigi yang sama berbalik menahan laju rangkaian stabil `~10 km/jam` di samping kartu sumber (`KAI Heritage; Kemenhub; PWI; Kompas`, `S04d`).
- **Composition intent:** Puncak "aha!" rekayasa dalam 4 potongan 3D yang bergerak tepat mengikuti setiap kalimat Beat 4: analogi gir sepeda (`S04a`), bentuk rel tangga baja di tengah jalur (`S04b`), bedah kolong 2 silinder khusus dan roda gigi *pinion* mengait naik (`S04c`), dan fungsi penahan laju saat turunan (`S04d`).
- **Focal point:** Gigi gir mengait mata rantai sepeda (`S04a`), bilah tangga baja *Riggenbach* di antara dua rel utama (`S04b`), tautan roda gigi *pinion* baja yang menyala emas setiap kali mengait anak tangga rel digerakkan 2 silinder uap (`S04c`), serta panah tahan rem mekanis saat kereta menuruni lereng disertai kartu sumber kecil (`S04d`).
- **Environment and subject arrangement:** Set B (`S04a`, `S04c`) dan Set A (`S04b`, `S04d`) dalam suasana biru analitis (`aha`).
  - `S04a` memotong dekat ke meja kayu ruang stasiun (`wood`) beralas kain (`fabric`): model gir (`bikeGear`) dan rantai sepeda (`bikeChain`) berputar mulus tanpa selip bersama papan `Gir & Rantai Sepeda`.
  - `S04b` memotong sedang-rendah 3/4 ke badan rel menanjak: menyorot bilah tengah `Rel Tangga Riggenbach` yang terpasang kokoh di atas bantalan kayu jati dan batu kricak di antara dua rel utama.
  - `S04c` menyelam dekat ke potongan 3D kolong lokomotif `B25 · Esslingen 1902`: dua silinder uap khusus menggerakkan tuas piston memutar roda gigi *pinion* (`pinionSteel`/`pinionHighlight`) di tengah poros hingga tiap giginya mengunci anak tangga `rackTooth` dengan panah dorong `forceClimb` (`4 Silinder · 2 Khusus Roda Gigi`, `product-ui-panel` via `affineTo`).
  - `S04d` memotong sedang-tinggi 3/4 di lereng turunan: roda gigi tengah menahan laju lokomotif menuruni lereng curam dengan panah penahan `forceBrake` bertuliskan `Tahan Laju ~10 km/jam` serta kartu sumber kecil (`KAI Heritage; Kemenhub; PWI; Kompas`, `affineTo`).
- **Lighting & ambient:** Mood `aha` (`night`); motivated lights: lampu meja peraga (`analogy-bench-light`) + sorot biru-emas potongan kolong `B25` (`pinion-cutaway-spot`) + kilau kontak gigi-rel (`rack-engagement-glow`); `lightBeats`: `pulse` emas-biru pada f=1118 saat gigi *pinion* pertama kali mengunci anak tangga *Riggenbach*, dan `sweep` terang pada f=1225 saat mode rem mekanis menahan turunan; ambient: gerak ritmis rantai sepeda, langkah piston uap berirama, pendar kontak tiap gigi rel yang bergeser, semburan uap rem tipis.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S04a` (`861–957`, 3/4 dekat meja peraga `Gir & Rantai Sepeda`, mengubah tinggi -1,65 m, sudut ~62°, jarak 5,2x): `keys: [{ at: 861, pos: [1.2, 1.95, -2.5], target: [3.0, 0.90, -0.4], ease: "glide" }, { at: 957, pos: [1.55, 1.80, -2.0], target: [3.0, 0.90, -0.4], ease: "settle" }]`, `drift: 1.5`, `focus: 2.8`, `dof: 0.28`.
  2. `S04b` (`957–1065`, sedang-rendah 3/4 menyusuri bilah `Rel Tangga Riggenbach`, mengubah tinggi +1,30 m, sudut ~32°, jarak 6,1x): `keys: [{ at: 957, pos: [-4.6, 3.1, -9.8], target: [0.2, 0.7, 3.5], ease: "glide" }, { at: 1065, pos: [-3.4, 2.7, -7.2], target: [0.2, 0.7, 4.5], ease: "settle" }]`, `drift: 1.8`, `focus: 13`, `dof: 0.18`.
  3. `S04c` (`1065–1182`, dekat 3/4 irisan kolong `B25` 2 silinder & roda gigi *pinion* mengait naik, mengubah tinggi -0,95 m, sudut ~64°, jarak 1,98x): `keys: [{ at: 1065, pos: [4.2, 1.75, -4.6], target: [0.0, 1.05, 0.0], ease: "glide" }, { at: 1182, pos: [3.1, 1.65, -3.5], target: [0.0, 1.05, 0.0], ease: "snap" }]`, `drift: 1.8`, `focus: 5.5`, `dof: 0.24`.
  4. `S04d` (`1182–1287`, sedang-tinggi 3/4 roda gigi menahan laju turunan + kartu sumber, mengubah tinggi +3,75 m, sudut ~68°, jarak 4,84x): `keys: [{ at: 1182, pos: [-9.8, 5.4, -15.5], target: [0.6, 2.2, 4.5], ease: "glide" }, { at: 1287, pos: [-7.6, 4.8, -12.0], target: [0.6, 2.4, 5.5], ease: "snap" }]`, `drift: 1.6`, `focus: 21`, `dof: 0.18`.
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (42 frame sapuan cahaya sore keemasan, tanpa memendekkan timeline) membawa penonton ke peron wisata bersejarah Ambarawa–Bedono di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Warisan_KeretaWisataAmbarawa` (Beat 5 — Warisan >120 Tahun, B25 02 & B25 03 & Payoff)
- **Frame range:** `1287–1617` (est. 11,0 dtk termasuk buffer penutup 24 frame; 24 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:ambarawa-heritage-station-platform-3d`, `new:b25-tourist-train-golden-climb-3d`, `kit:Person(modern-tourist)`
- **Cerita terbaca tanpa suara:** Di peron stasiun pegunungan bermandikan cahaya sore keemasan, figur wisatawan melambai saat lokomotif uap `B25` menarik gerbong kayu wisata melintas pelan di samping lencana `>120 Tahun` dan papan `B25 02 & B25 03 · Museum KA Ambarawa` (`S05a`), lalu kamera menarik mundur lebar memperlihatkan rangkaian kereta uap menapaki lereng gunung hijau di bawah cahaya keemasan (`S05b`).
- **Composition intent:** Menutup kisah dengan warisan perkeretaapian Nusantara yang masih hidup lebih dari 120 tahun, menggemakan kembali adegan lokomotif uap mendaki gunung di hook pembuka dalam cahaya sore keemasan, dan berhenti bersih pada gambar payoff tanpa outro atau ajakan follow.
- **Focal point:** `Wisatawan Peron` melambai di samping lokomotif uap `B25` dan papan `>120 Tahun` serta `B25 02 & B25 03 · Museum KA Ambarawa` (`S05a`), lalu panorama lebar kereta uap berkepul uap hangat mendaki lereng hijau Ambarawa–Bedono (`S05b`).
- **Environment and subject arrangement:** Kembali ke Set A (`ambarawa-bedono-mountain-rail`) dalam state `gold`. `S05a` membingkai sedang peron stasiun pegunungan bertekstur (`patches` + `plaster` dinding stasiun krem-hijau + tiang kanopi `wood` + panji kain `fabric`), `Wisatawan Peron` (menoleh halus via `faceTurn` 14 frame), gerbong kayu jati berjendela, lokomotif `B25` melintas pelan, lencana `>120 Tahun`, dan papan `B25 02 & B25 03 · Museum KA Ambarawa` (`affineTo`). Potong ke `S05b` lebar tinggi (`pos: [-13.5, 7.6, -24.0] → [-20.1, 10.0, -34.4]`) menarik mundur tenang membuka panorama rangkaian kereta uap mendaki lereng pegunungan hingga akhir buffer penutup 24 frame.
- **Lighting & ambient:** Mood `gold` (`gold`); motivated lights: cahaya matahari sore rendah pegunungan (`mountain-sunset-sun`) + pendar hangat di kepulan uap dan kuningan lokomotif (`steam-gold-rim`); `lightBeat` `pulse` bloom keemasan pada f=1528 saat tarik mundur melambat; ambient: kepulan uap hangat keemasan melayang naik, panji stasiun berayun pelan, partikel debu sore berkilau, dedaunan bukit bergerak lembut.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `staggered-cascade`, `spring-pop`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S05a` (`1287–1452`, sedang 3/4 di peron sore emas bersama wisatawan, lencana `>120 Tahun` & papan `B25 02 & B25 03`, mengubah tinggi -2,70 m, sudut ~48°, jarak 1,29x): `keys: [{ at: 1287, pos: [5.2, 2.1, -11.2], target: [-1.2, 2.5, 2.2], ease: "glide" }, { at: 1452, pos: [4.2, 2.25, -10.5], target: [-1.0, 2.6, 4.0], ease: "settle" }]`, `drift: 1.5`, `focus: 15.5`, `dof: 0.22`.
  2. `S05b` (`1452–1617`, lebar tarik mundur senja keemasan rangkaian kereta wisata mendaki lereng gunung termasuk 24 frame buffer akhir, mengubah tinggi +5,35 m, sudut ~46°, jarak 2,54x): `keys: [{ at: 1452, pos: [-13.5, 7.6, -24.0], target: [1.5, 4.2, 12.0], ease: "glide" }, { at: 1593, pos: [-19.5, 9.8, -33.5], target: [1.5, 4.6, 15.0], ease: "settle" }, { at: 1617, pos: [-20.1, 10.0, -34.4], target: [1.5, 4.6, 15.3], ease: "glide" }]`, `drift: 1.5`, `focus: 45`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Tidak ada (tahan tenang pada gambar payoff sampai akhir buffer 24 frame; tanpa outro).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit

Setiap pasangan adegan berurutan mengubah minimal 2 dimensi komposisi dan sudut ruang 3D:
1. **S01 -> S02:** Skala & ruang (OTS rendah tepi rel lokomotif `B25` mendaki + dekat rel ketiga bergigi -> dekat miring ke bawah pada meja peta Jawa Tengah ruang stasiun, lalu melebar tinggi ke profil lereng elevasi `+474 → +711 mdpl`).
2. **S02 -> S03:** Cahaya & sudut (siang cerah profil lereng gunung -> mendung gelap tegang `tension` rendah di samping roda besi selip dengan Dutch roll `-2,5° → 2°`, lalu sisi seberang kereta biasa merosot mundur).
3. **S03 -> S04:** Suasana & framing (gelap ancaman selip -> kit transition `iris` menuju biru analitis `aha` yang bergerak dari dekat meja peraga `Gir & Rantai Sepeda`, menyusuri bilah `Rel Tangga Riggenbach`, menyelam dekat ke potongan kolong 2 silinder & roda gigi *pinion*, hingga sedang-tinggi menampakkan fungsi penahan laju saat turunan).
4. **S04 -> S05:** Cahaya & jarak (bedah analitis biru kolong lokomotif -> kit transition `light-leak` emas menuju peron sore modern dengan wisatawan dan papan `B25 02 & B25 03`, lalu tarik mundur lebar panorama senja emas rangkaian kereta uap mendaki gunung).

---

## Texture Plan (`Texture.tsx` + `texTf` untuk Gate 5 `production-spec.json`)
Mengikuti `style-direction.md` & `channel-defaults.json` (`motion-kit/cinema/Texture.tsx`, `paper: 0.4`, `line: 0.32`; setiap `TexOver` 3D memakai `tf={texTf(cs, worldPts)}`):
1. `station-walls-and-mountain-cliff` (`wall`, S01–S05): `["plaster", "stone"]`
2. `rail-ballast-and-station-platform` (`floor`, S01–S05): `["patches", "sand"]`
3. `rail-sleepers-map-desk-and-coach-wood` (`wood`, S01, S02, S04, S05): `["wood", "woodV"]`
4. `station-desk-cloth-and-signal-flag` (`fabric`, S01, S02, S04, S05): `["fabric"]`
5. `mountain-slope-grass-and-foliage` (S01, S02, S03, S05): `["grass", "leaf"]`

**Bebas tekstur:** `NarrationCaptions`, `CoverBadge`, peta Jawa Tengah, semua angka/teks pada papan dan kartu (`affineTo`), pelat `31 Ton`, papan `1 Februari 1905`, papan `+474 → +711 mdpl`, penanda `6,5% (65‰)`, tanda `Selip`, kartu `B25 · Esslingen 1902`, kartu sumber kecil, panah gaya, dan figur manusia `Person`.

---

## Audio Plan (Target ~2,0 dtk/cue, 28 cue pada ~53,9 dtk)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik (S04) dan payoff (S05). SFX di tiap aksi fisik, semua dibuat lokal via generator SFX (`sfxlib.py`).
- **Narasi:** Satu trek utuh Edge-TTS `id-ID-ArdiNeural`, buffer akhir 24 frame pada gambar payoff.
- **Planned cues (28 cue lintas 5 adegan, mengikuti rentang volume `channel-defaults.json`):**
  - **S01 (4 cue):** `steam-chug-loop` deru ritmis uap lokomotif `B25` mendaki (loop `0.06`, f=0), `steam-hiss-climb` hembusan uap silinder (movement `0.17`, f=32), `whoosh-detail` potong dekat ke rel ketiga bergigi (movement `0.16`, f=114), `rack-metal-clink` kilau dan klik baja rel bergigi (accent `0.30`, f=160).
  - **S02 (6 cue):** `whoosh` potong ke meja peta ruang stasiun (movement `0.16`, f=221), `ping` rute `Ambarawa–Bedono, Kab. Semarang` menyala (accent `0.30`, f=278), `tap` papan `1 Februari 1905` muncul (accent `0.26`, f=340), `whoosh` potong lebar ke profil lereng pegunungan (movement `0.17`, f=407), `slope-wind-rise` angin lembah dan kenaikan elevasi `+474 → +711 mdpl` (movement `0.15`, f=485), `angle-lock-chime` penanda kemiringan `6,5% (65‰)` mengunci (accent `0.31`, f=540).
  - **S03 (5 cue):** `mountain-fog-wind-loop` desau kabut mendung lereng curam (loop `0.07`, f=593), `wheel-spin-screech` derit roda besi berputar selip di rel licin (movement `0.18`, f=628), `spark-burst-snap` percikan api gesekan memuncak & tanda `Selip` (accent `0.33`, f=665), `whoosh` potong ke sudut kereta merosot (movement `0.16`, f=728), `gravity-slide-thud` sentakan kereta meluncur mundur (accent `0.32`, f=780).
  - **S04 (8 cue):** `iris-whoosh` masuk meja peraga `Gir & Rantai Sepeda` (movement `0.16`, f=865), `bike-chain-click` putaran rantai sepeda mengunci gir (accent `0.28`, f=908), `whoosh` susur bilah `Rel Tangga Riggenbach` (movement `0.16`, f=959), `rack-bar-tap` penanda tangga baja di tengah jalur (accent `0.27`, f=1012), `whoosh-dive` potong ke irisan kolong `B25` (movement `0.17`, f=1067), `piston-steam-drive` dua silinder uap memompa roda gigi (movement `0.18`, f=1092), `pinion-lock-clack` gigi *pinion* mengait erat anak tangga baja (accent `0.34`, f=1118), `mech-brake-hold` roda gigi menahan laju turunan `~10 km/jam` (accent `0.31`, f=1225).
  - **S05 (5 cue):** `light-leak-swell` sapuan cahaya sore keemasan (movement `0.17`, f=1289), `heritage-train-loop` laju tenang kereta wisata dan uap lembut (loop `0.05`, f=1322), `whistle-warm-chime` peluit uap pendek hangat & papan `>120 Tahun` / `B25 02 & B25 03` (accent `0.30`, f=1378), `whoosh-soft` tarik mundur lebar panorama lereng gunung (movement `0.15`, f=1455), `warm-land-swell` bloom sore keemasan pada gambar payoff (movement `0.17`, f=1528).

---

## Motion & Timing
- **Frame rate:** `30 fps`
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.*`, `motion.duration.*`, `motion.transition.overlapFrames: 20`).
- **Safe zones:** Dibaca dari `.motion/creative-brief.md` (`top >= 220px`, `bottom >= 320px`, `side >= 40px`).

## Sign-Off
- **Status:** APPROVED (Gate 4)
- **Date:** 2027-01-01
