# Storyboard: Jembatan Air Magdeburg — Kapal Kargo Berlayar di Atas Sungai Tanpa Menambah Beban Jembatan

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `pov-3d` (`motion-kit/pov/` + `motion-kit/cinema/Cinema.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) kamera 3D POV nyata berpindah dari tepi Sungai Elbe mendongak ke kapal kargo yang berlayar di udara di atas palung air `918 m`, naik ke trotoar di samping lambung kapal, lalu membelah penampang palung terbuka `4,25 m` (bukan panggung 2D datar kabin mobil), (2) tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dengan langit siang `daySky` di lembah Elbe, (3) peta Jerman (`affineTo`), rute memutar `12 km` di Sungai Elbe yang surut, meja peraga baskom penuh air di atas timbangan jarum, potongan palung baja `4,25 m`, dan meteran beban pilar konstan menggantikan cangkir kopi/timer HP, (4) koreografi cahaya lintas 4 suasana perairan (`day`, `tension`, `aha`, `gold`).
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `THE ARCHITALES` & judul cover dari frame 0), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama dijaga bebas dari pita caption dan sudut lencana atas.
- **Stand-in, label dunia (`affineTo`), dan kostum:**
  - Figur `Pejalan Kaki` (S01a, S02b, S05a) modern tanpa nama di Magdeburg masa kini (jembatan aktif sejak 2003): rig `Person` (`motion-kit/pov/person.tsx`, tinggi `1,72 m`) dengan tampak depan, samping, dan belakang (`actor()`, `faceTurn` >= 14 frame), berpakaian harian modern Eropa yang wajar (jaket kasual hangat dan celana panjang polos) sesuai latar masa kini (disetujui pada Gate 3). Pada S03 (kendala rute memutar sebelum 2003) dan S04 (peraga baskom timbangan serta potongan palung), tidak ada figur manusia sehingga bebas anakronisme.
  - Label dunia dipetakan ke permukaan papan/meja/meteran 3D memakai `affineTo`: label `Sungai Elbe`, indikator `Beban Tetap`, peta Jerman + pin `Magdeburg, Jerman`, papan `2003`, mistar panjang `918 m`, skala `Air 4,25 m · Lebar 34 m`, penanda `Memutar 12 km`, rambu `Sungai Surut`, panah beban `? Ton`, label `Baskom + Timbangan`, kartu `Prinsip Archimedes`, meteran `Beban Pilar = Konstan`, kartu sumber kecil (`WSV; TU Dresden; OpenStax`), kartu `24.000 Ton Baja · 68.000 m³ Beton`, lencana `Mittelland ↔ Elbe-Havel`, dan papan `Sejak 2003`.

---

## Set Dunia 3D (Satuan Meter, `+y` Atas, `+z` Sepanjang Bentangan Jembatan Air Magdeburg)

### Set A: `magdeburg-elbe-water-bridge` (Sungai Elbe, Pilar Beton, Palung Baja 918 m & Trotoar Jembatan — S01, S02b, S03, S04d, S05)
- **Ukuran ruang:**
  - **Tepian & aliran Sungai Elbe bawah (`y = 0,0 m` muka air Sungai Elbe, `y = +0,6 m` jalur tepi sungai):** Sungai lebar mengalir melintang sumbu `x` di bawah bentang jembatan (bentang visual `x = -26..+26 m`, `z = -52..+66 m`), dengan jalur tepi berbatu (`patches` + `sand`), rumpun rumput tepi sungai (`GrassTuft`, `bankGrass`), tonggak/bangku kayu (`wood`, tinggi `0,55 m` di `(-4.0, 0.6, -15.0)`), dan terpal/panji pelabuhan kain (`fabric`, `color.prop.clothAccent`) di `(-6.0, 0.6, -12.0)`, di bawah langit `daySky` (S01a, S02b), langit mendung tegang (S03), biru analitis (S04d), atau senja keemasan (S05).
  - **Pilar beton & palung baja `918 m` (`y = 6,25 m` tinggi bebas bawah, `y = 7,0..11,8 m` palung baja berisi air `4,25 m`):** Deretan pilar beton abu hangat (`plaster` + `stone`) menopang palung baja struktur (`steelTroughLight`/`steelTroughMid`, lebar total `34 m`, alur pelayaran `32 m`) yang membawa air kanal biru tenang di atas Sungai Elbe, dilengkapi trotoar pejalan kaki dan pagar baja (`steelRailing`) di sisi luar palung pada ketinggian `y = 8,4 m`.
  - **Kapal kargo atas & perahu bawah (S01a, S02b, S03a–b, S04d, S05):** Kapal kargo sungai Eropa (*Binnenschiff*, lambung merah/biru tua bermuatan peti kemas oranye-biru-hijau) meluncur tenang di kanal atas sementara perahu lebih kecil melintas di Sungai Elbe di bawahnya (S01a, S05b); pada S03a sungai terlihat surut dengan gosong pasir (`sandbarMud`) dan kapal barang tertahan.
- **Posisi tokoh (`Person`, tinggi `1,72 m`):**
  - `Pejalan Kaki` berdiri di jalur tepi Sungai Elbe `(-3.2, 0.6, -15.5)` pada S01a (tampak 3/4 belakang mendongak melihat kapal kargo melintas di atas jembatan, `faceTurn` 14 frame), di dek trotoar atas `(-4.2, 8.4, -10.5)` pada S02b (pembanding skala palung `34 m`), dan di dek trotoar atas `(-2.4, 8.4, -8.5)` pada S05a (menoleh halus ke kapal kargo di cahaya senja, `faceTurn` 14 frame).
- **Sumber cahaya:** Cahaya matahari siang lembah Elbe (S01a, S02b), sorot analitis dingin pada indikator beban pilar (S01b, S04d), langit mendung tegang dan sorot peringatan merah saat sungai surut & panah beban (S03), serta cahaya senja miring keemasan memantul di dua lapisan air (S05).

### Set B: `magdeburg-map-and-archimedes-lab` (Ruang Peta Jerman, Meja Peraga Baskom Timbangan & Penampang 3D Palung 4,25 m — S02a, S04a, S04b, S04c)
- **Ruang teknik & meja peraga (`S02a`, `S04a`, `S04b`):** Dinding plester ruang teknik (`plaster`), lantai beton (`patches`), jendela lebar menghadap kanal, dan meja kayu (`wood`, tinggi `0,78 m`, ukuran `2,0 m × 1,2 m` di `(3.0, 0, -0.4)`) beralas kain lipat (`fabric`, `color.prop.clothAccent`):
  - Pada `S02a`: peta Jerman dengan jalur Kanal Mittelland–Magdeburg–Sungai Elbe–Kanal Elbe-Havel, pin `Magdeburg, Jerman`, dan papan tahun `2003` (`affineTo`).
  - Pada `S04a–b`: timbangan jarum (`scaleBody`/`scaleFace`/`scaleNeedle`) menopang baskom penuh air (`basinBlue`) dengan baki samping penampung tumpahan (`trayCatch`) dan perahu mainan kayu (`toyBoatWood`) yang diturunkan masuk sehingga air meluap seberat perahu sementara jarum timbangan tetap diam (`Baskom + Timbangan`, `affineTo`).
- **Penampang 3D palung baja terbuka `4,25 m` (`S04c`):** Irisan melintang palung baja jembatan (`steelTroughMid`/`steelTroughDark`) berisi air sedalam `4,25 m` yang terbuka ke jaringan kanal di kedua ujung; lambung kapal kargo turun mengapung dan panah aliran biru cerah (`waterDisplaced`) mendorong air keluar ke kanal seberat bobot kapal sehingga tinggi air tetap `4,25 m` (`Prinsip Archimedes`, `affineTo`).

---

## Ringkasan 5 Adegan & 12 Shot `pov-3d` (Estimasi 53,1 dtk / 1.593 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5. Semua 12 shot mematuhi batas `check-camera-plan.mjs` (pitch `<= 70°`, setiap potong mengubah minimal 2 dari tinggi/sudut/jarak, roll `<= 3,5°`, drift `<= 4,2`).

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Shot `pov-3d` | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_KapalDiAtasSungai` | 1 | 0,0–7,3 | 0–219 | `establishing-shot` | `S01a` (OTS tepi Sungai Elbe kapal di atas jembatan), `S01b` (dekat pilar & indikator `Beban Tetap`) | `day` / `aha` (`warm`→`night`) |
| `S02_Skala_Magdeburg2003` | 2 | 7,3–16,7 | 219–501 | `close-up-detail` | `S02a` (dekat meja peta `Magdeburg, Jerman` & `2003`), `S02b` (lebar trotoar skala `918 m`, `4,25 m`, `34 m`) | `day` (`warm`) |
| `S03_Ancaman_ElbeSurutBeban` | 3 | 16,7–27,0 | 501–810 | `comparison` | `S03a` (rute `12 km` Sungai Elbe surut dangkal), `S03b` (rendah bawah pilar & panah beban `? Ton`) | `tension` (`night`) |
| `S04_Rahasia_BaskomDanArchimedes` | 4 | 27,0–41,6 | 810–1248 | `cutaway` | `S04a` (meja `Baskom + Timbangan` perahu masuk), `S04b` (dekat air tumpah & jarum timbangan diam), `S04c` (irisan 3D palung `4,25 m` air tergeser keluar), `S04d` (palung terbuka & meteran `Beban Pilar = Konstan`) | `aha` (`night`) |
| `S05_Warisan_DuaKanalJerman` | 5 | 41,6–53,1 | 1248–1593 | `establishing-shot` | `S05a` (sedang trotoar senja, kartu `24.000 Ton Baja` & dua kanal), `S05b` (lebar tarik mundur senja emas persilangan Elbe) | `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_KapalDiAtasSungai` (Beat 1 — Inversion Hook)
- **Frame range:** `0–219` (est. 7,3 dtk; 17 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:magdeburg-elbe-bridge-3d`, `new:pillar-constant-load-indicator-3d`, `kit:Person(modern-pedestrian)`
- **Cerita terbaca tanpa suara:** Di tepi Sungai Elbe, seorang pejalan kaki mendongak melihat kapal kargo besar berlayar menyeberangi jembatan berisi air di udara sementara perahu lain melintas di sungai bawah (`S01a`), lalu kamera memotong dekat ke pilar beton jembatan dengan indikator `Beban Tetap` yang tidak bergeser saat kapal lewat di atasnya (`S01b`).
- **Composition intent:** Membuka paradoks visual dan fisika dalam 3 detik pertama: dua jalur air bertingkat dengan kapal di atas dan bawah, tanpa kenaikan beban pada pilar. `CoverBadge` `THE ARCHITALES` dan judul cover tampil sejak frame 0.
- **Focal point:** Punggung `Pejalan Kaki` (`1,72 m`) mendongak ke kapal kargo yang meluncur di atas palung baja menyeberangi Sungai Elbe (`S01a`), lalu kepala pilar beton dan indikator `Beban Tetap` di bawah palung baja (`S01b`).
- **Environment and subject arrangement:** Set A (`magdeburg-elbe-water-bridge`). Di `S01a`, kamera berdiri rendah di jalur tepi sungai (`y = 2,0 → 2,2 m`) menampilkan jalur batu (`patches` + `sand`), rumpun rumput (`GrassTuft`), bangku kayu (`wood`), panji kain (`fabric`), `Pejalan Kaki`, Sungai Elbe dengan perahu bawah, pilar beton, palung baja dengan kapal kargo meluncur di atas, label `Sungai Elbe`, dan langit `daySky`. Potong ke `S01b` dekat puncak pilar beton (`y = 7,2 → 6,8 m`) menyorot tumpuan palung baja dengan indikator `Beban Tetap` (`affineTo`) menyala hijau stabil.
- **Lighting & ambient:** Mood `day` pada `S01a` (`warm`) beralih ke fokus analitis (`aha`) pada `S01b`; motivated lights: cahaya matahari siang lembah Elbe (`elbe-day-sun`) + pendar hijau indikator beban pilar (`pier-load-glow`); `lightBeat` `sweep` pada f=117 saat memotong ke indikator `Beban Tetap`; ambient: awan bergeser di `daySky`, riak arus Sungai Elbe, dua kapal meluncur halus di dua ketinggian berbeda, panji kain berkibar.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `puppet-sway`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S01a` (`0–117`, OTS rendah 3/4 di tepi Sungai Elbe menengadah ke kapal kargo di atas jembatan): `keys: [{ at: 0, pos: [-6.5, 2.0, -24.0], target: [2.0, 8.0, 12.0], ease: "glide" }, { at: 117, pos: [-4.8, 2.2, -19.0], target: [2.0, 8.4, 14.0], ease: "settle" }]`, `drift: 2.0`, `focus: 35`, `dof: 0.16`.
  2. `S01b` (`117–219`, dekat 3/4 puncak pilar beton & indikator `Beban Tetap`, mengubah tinggi +5,0 m, sudut ~65°, jarak 4,7x): `keys: [{ at: 117, pos: [5.5, 7.2, -5.0], target: [0.0, 6.4, 0.5], ease: "glide" }, { at: 219, pos: [4.2, 6.8, -3.8], target: [0.0, 6.4, 0.5], ease: "settle" }]`, `drift: 1.6`, `focus: 6.2`, `dof: 0.24`.
- **focusPulls:** none
- **Transition:** Potong bersih pada ketukan beat minus 4 frame menuju meja peta Jerman S02 (`reason`: peralihan dari paradoks hook ke lokasi geografis dan ukuran nyata jembatan).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Skala_Magdeburg2003` (Beat 2 — Peta Magdeburg & Skala 918 m × 4,25 m)
- **Frame range:** `219–501` (est. 9,4 dtk; 22 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:germany-canal-map-table-3d`, `new:bridge-walkway-scale-918m-3d`, `kit:Person(modern-pedestrian)`
- **Cerita terbaca tanpa suara:** Di meja peta kayu ruang teknik, pin menyala di `Magdeburg, Jerman` di persilangan Kanal Mittelland dan Elbe-Havel bersama papan `2003` (`S02a`), lalu kamera berpindah lebar ke sisi trotoar jembatan di samping `Pejalan Kaki` (`1,72 m`) memamerkan mistar panjang `918 m` dan garis ukur kedalaman air `4,25 m` (`lebar 34 m`) saat kapal melintas (`S02b`).
- **Composition intent:** Memperkenalkan geografi jembatan air di Jerman secara langsung lewat peta, lalu membangun rasa skala kolosal panjang `918 m` dan kedalaman air `4,25 m` dibanding manusia dan kapal kargo.
- **Focal point:** Peta Jerman + pin `Magdeburg, Jerman` dan papan `2003` rata di meja kayu (`S02a`), lalu bentangan panjang palung `918 m` dengan garis kedalaman `4,25 m` dan `Pejalan Kaki` di trotoar (`S02b`).
- **Environment and subject arrangement:** Set B (`magdeburg-map-and-archimedes-lab`) di `S02a` dan Set A (`magdeburg-elbe-water-bridge`) di `S02b`. Di `S02a`, kamera 3/4 mendekat ke meja peta kayu (`y = 0,78 m`, pitch `-26°`) beralas kain (`fabric`) di ruang berdinding plester (`plaster`) berjendela; peta Jerman menampilkan garis Kanal Mittelland, Sungai Elbe, dan Kanal Elbe-Havel bersama pin `Magdeburg, Jerman` dan papan `2003` (`affineTo`). Potong ke `S02b` lebar tinggi 3/4 (`y = 9,6 → 10,2 m`) di sepanjang jembatan air di bawah `daySky` cerah: mistar `918 m` membentang di atas palung baja, `Pejalan Kaki` (`1,72 m`) berdiri di trotoar samping, dan skala `Air 4,25 m · Lebar 34 m` tampil jelas di samping lambung kapal.
- **Lighting & ambient:** Mood `day` (`warm`) pada kedua shot; motivated lights: cahaya jendela meja peta (`map-window-light`) + pantulan matahari siang di permukaan kanal atas (`canal-surface-sun`); `lightBeat` `pulse` pada f=272 saat pin `Magdeburg, Jerman` terkunci; ambient: denyut cincin lokasi peta, debu tipis di cahaya jendela, awan `daySky` bergerak, riak air kanal sepanjang `918 m`.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S02a` (`219–357`, 3/4 dekat meja peta Jerman & papan `2003`, mengubah tinggi -4,7 m, sudut ~80°, jarak 1,8x): `keys: [{ at: 219, pos: [1.1, 2.1, -2.5], target: [3.0, 0.78, -0.4], ease: "glide" }, { at: 357, pos: [1.55, 1.85, -2.0], target: [3.0, 0.78, -0.4], ease: "settle" }]`, `drift: 1.5`, `focus: 2.9`, `dof: 0.28`.
  2. `S02b` (`357–501`, lebar tinggi 3/4 bentangan jembatan `918 m` & kedalaman `4,25 m`, mengubah tinggi +7,75 m, sudut ~62°, jarak 18,9x): `keys: [{ at: 357, pos: [18.5, 9.6, -32.0], target: [-1.0, 8.0, 14.0], ease: "glide" }, { at: 501, pos: [14.0, 10.2, -24.5], target: [-1.0, 8.2, 16.0], ease: "settle" }]`, `drift: 2.0`, `focus: 45`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Crossfade 12 frame menuju langit mendung tegang S03 (`reason`: peralihan dari skala jembatan modern ke kilas balik kendala rute memutar 12 km dan kekhawatiran beban pilar di Beat 3).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Ancaman_ElbeSurutBeban` (Beat 3 — Rute Memutar 12 km & Pertanyaan Beban Pilar)
- **Frame range:** `501–810` (est. 10,3 dtk; 24 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `new:shallow-elbe-detour-12km-3d`, `new:pillar-heavy-load-question-3d`
- **Cerita terbaca tanpa suara:** Di Sungai Elbe yang surut dangkal dengan gosong pasir terbuka, kapal barang tertahan di rute memutar merah `Memutar 12 km` di samping rambu `Sungai Surut` (`S03a`), lalu kamera turun rendah ke bawah pilar beton jembatan saat bayangan kapal kargo berat melintas di atas palung dengan panah beban merah `? Ton` menekan pilar ke bawah (`S03b`).
- **Composition intent:** Membangun dua ketegangan berurutan: mengapa jembatan air harus dibangun (rute memutar `12 km` yang sering kandas) dan pertanyaan fisika yang membuat penonton penasaran (apakah berat kapal langsung membebani pilar?).
- **Focal point:** Kapal barang tertahan di sungai dangkal dengan garis rute `Memutar 12 km` (`S03a`), lalu pilar beton di bawah palung jembatan yang ditekan panah beban merah `? Ton` (`S03b`).
- **Environment and subject arrangement:** Set A (`magdeburg-elbe-water-bridge`) dalam suasana mendung tegang (`tension`). Di `S03a`, kamera sedang 3/4 (`y = 4,4 → 3,9 m`, roll `-2,2° → 1,8°`) menghadap permukaan Sungai Elbe surut dengan gosong pasir (`sandbarMud`), kapal kargo miring tertahan, penanda `Memutar 12 km`, dan rambu `Sungai Surut` (tanpa figur manusia). Potong ke `S03b` rendah 3/4 di kaki pilar beton (`y = 2,0 → 2,3 m`, Dutch roll `-3,2° → 2,8°`) menengadah ke palung baja saat kapal berat melintas di atasnya dan panah merah `forceDownRed` bertanda `? Ton` menekan pilar ke bawah.
- **Lighting & ambient:** Mood `tension` (`night`); motivated lights: langit mendung dingin lembah Elbe (`overcast-elbe`) + pendar merah rambu surut dan panah beban (`load-warning-glow`); `lightBeat` `flash` merah-dingin pada f=702 saat panah beban `? Ton` menekan puncak pilar; ambient: riak air dangkal di sekitar gosong pasir, getaran kamera genggam (`drift: 4,0`), denyut panah beban merah di bawah palung.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `pulse-ripple`, `kinetic-whip`, `spring-pop`
- **Shots (`pov-3d`, frame absolut):**
  1. `S03a` (`501–654`, sedang 3/4 Sungai Elbe surut & rute `Memutar 12 km`, mengubah tinggi -5,8 m, sudut ~47°, jarak 1,38x): `keys: [{ at: 501, pos: [-13.0, 4.4, -22.0], target: [2.0, 1.8, 8.0], roll: -2.2, ease: "glide" }, { at: 654, pos: [-9.8, 3.9, -17.0], target: [2.0, 1.9, 9.5], roll: 1.8, ease: "snap" }]`, `drift: 3.6`, `focus: 31`, `dof: 0.16`.
  2. `S03b` (`654–810`, rendah 3/4 kaki pilar beton menengadah ke panah beban merah `? Ton`, mengubah tinggi -1,9 m, sudut ~54°, jarak 1,33x): `keys: [{ at: 654, pos: [10.5, 2.0, -14.5], target: [-1.2, 5.4, 4.0], roll: -3.2, ease: "glide" }, { at: 810, pos: [8.2, 2.3, -11.2], target: [-1.2, 5.6, 5.0], roll: 2.8, ease: "snap" }]`, `drift: 4.0`, `focus: 21`, `dof: 0.18`.
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.46]`, 18 frame) terbuka dari pusat panah beban pilar untuk menyingkap analogi baskom timbangan dan mekanika Archimedes pada S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Rahasia_BaskomDanArchimedes` (Beat 4 — Baskom Timbangan, Penampang Palung 4,25 m & Beban Konstan)
- **Frame range:** `810–1248` (est. 14,6 dtk; 34 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `product-ui-panel`, `new:basin-scale-archimedes-table-3d`, `new:scale-needle-steady-detail-3d`, `new:trough-425m-displacement-cutaway-3d`, `new:pillar-constant-meter-3d`, `new:source-card-mini`
- **Cerita terbaca tanpa suara:** Di meja peraga, baskom penuh air berdiri di atas timbangan jarum saat perahu kayu diturunkan masuk (`Baskom + Timbangan`, `S04a`), air langsung meluap ke baki samping seberat perahu sementara jarum timbangan tetap diam tak bergeser (`S04b`), potongan 3D palung baja terbuka `4,25 m` menunjukkan lambung kapal mendorong air keluar ke jaringan kanal di kedua ujung (`Prinsip Archimedes`, `S04c`), lalu sudut sedang-tinggi menampilkan tinggi air tetap `4,25 m` dengan meteran `Beban Pilar = Konstan` menyala hijau di samping kartu sumber (`WSV; TU Dresden; OpenStax`, `S04d`).
- **Composition intent:** Puncak "aha!" fisika dalam 4 potongan 3D presisi mengikuti kalimat naskah: meja baskom penuh air (`S04a`), tumpahan air dan jarum timbangan diam (`S04b`), penampang 3D palung terbuka `4,25 m` yang menggeser air ke kanal (`S04c`), dan konfirmasi beban pilar tetap sama (`S04d`).
- **Focal point:** Baskom penuh air di atas timbangan saat perahu kayu turun (`S04a`), baki air tumpah sejajar jarum timbangan diam (`S04b`), irisan 3D lambung kapal menggeser panah air biru keluar palung `4,25 m` (`S04c`), serta meteran `Beban Pilar = Konstan` menyala hijau di atas pilar beton beserta kartu sumber kecil (`S04d`).
- **Environment and subject arrangement:** Set B (`S04a–c`) dan Set A (`S04d`) dalam suasana biru analitis (`aha`).
  - `S04a` memotong 3/4 ke meja kayu (`wood`) beralas kain (`fabric`): baskom biru penuh air (`basinBlue`) bertumpu di timbangan (`scaleBody`) dengan perahu mainan kayu (`toyBoatWood`) turun menyentuh permukaan air (`Baskom + Timbangan`).
  - `S04b` memotong dekat dari sudut berlawanan: air meluap dari bibir baskom ke baki penampung samping (`trayCatch`) sementara wajah timbangan (`scaleFace`, `affineTo`) memperlihatkan jarum merah (`scaleNeedle`) bergetar tipis lalu tetap diam di garis awal.
  - `S04c` menyelam ke potongan 3D palung baja terbuka `4,25 m` (`steelTroughMid`/`steelTroughDark`): lambung kapal kargo mengapung di air kanal dan panah aliran biru cerah (`waterDisplaced`, `flow-arrow-connector`) mengalir keluar menuju kanal di kedua ujung dengan label `Prinsip Archimedes`.
  - `S04d` memotong tinggi-sedang 3/4 ke palung jembatan dan pilar beton: garis muka air tetap rata di `4,25 m`, panel `product-ui-panel` (`affineTo`) menyala hijau `Beban Pilar = Konstan`, dan kartu sumber kecil (`WSV; TU Dresden; OpenStax`) muncul rapi di luar pita caption.
- **Lighting & ambient:** Mood `aha` (`night`); motivated lights: lampu meja peraga (`analogy-desk-lamp`) + sorot analitis penampang air (`trough-cutaway-spot`) + pendar hijau meteran konstan (`constant-meter-glow`); `lightBeats`: `pulse` biru-emas pada f=966 saat jarum timbangan tetap diam meski air tumpah, serta `sweep` terang pada f=1176 saat meteran `Beban Pilar = Konstan` mengunci hijau; ambient: riak air baskom dan tetesan ke baki samping, panah aliran air tergeser keluar dari palung, denyut lembut indikator hijau pada pilar.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S04a` (`810–924`, 3/4 dekat meja `Baskom + Timbangan`, mengubah tinggi -0,45 m, sudut ~70°, jarak 5,4x): `keys: [{ at: 810, pos: [1.2, 1.85, -2.5], target: [3.0, 0.88, -0.4], ease: "glide" }, { at: 924, pos: [1.55, 1.72, -2.0], target: [3.0, 0.88, -0.4], ease: "settle" }]`, `drift: 1.5`, `focus: 2.8`, `dof: 0.28`.
  2. `S04b` (`924–1035`, dekat sudut sebaliknya pada air tumpah & jarum timbangan diam, mengubah tinggi -0,38 m, sudut ~84°, jarak 1,29x): `keys: [{ at: 924, pos: [4.65, 1.34, -1.75], target: [3.0, 0.88, -0.4], ease: "glide" }, { at: 1035, pos: [4.25, 1.30, -1.40], target: [3.0, 0.88, -0.4], ease: "snap" }]`, `drift: 1.4`, `focus: 2.0`, `dof: 0.30`.
  3. `S04c` (`1035–1146`, dekat 3/4 potongan palung terbuka `4,25 m` & `Prinsip Archimedes`, mengubah tinggi +6,3 m, sudut ~78°, jarak 4,0x): `keys: [{ at: 1035, pos: [-5.2, 7.6, -5.8], target: [0.0, 6.8, 0.0], ease: "glide" }, { at: 1146, pos: [-3.8, 7.3, -4.4], target: [0.0, 6.8, 0.0], ease: "settle" }]`, `drift: 1.8`, `focus: 6.5`, `dof: 0.24`.
  4. `S04d` (`1146–1248`, tinggi-sedang 3/4 palung terbuka & meteran `Beban Pilar = Konstan` + kartu sumber, mengubah tinggi +3,5 m, sudut ~68°, jarak 5,2x): `keys: [{ at: 1146, pos: [13.5, 10.8, -21.0], target: [-1.0, 6.8, 6.0], ease: "glide" }, { at: 1248, pos: [10.4, 10.2, -16.5], target: [-1.0, 7.0, 7.0], ease: "snap" }]`, `drift: 1.6`, `focus: 28`, `dof: 0.18`.
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (42 frame sapuan cahaya senja keemasan, tanpa memendekkan timeline) membawa penonton ke warisan dua kanal Jerman yang tersambung di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Warisan_DuaKanalJerman` (Beat 5 — 24.000 Ton Baja, Dua Kanal Utama & Payoff)
- **Frame range:** `1248–1593` (est. 11,5 dtk termasuk buffer penutup 24 frame; 25 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:golden-hour-water-bridge-panorama-3d`, `new:material-and-canals-badges-3d`, `kit:Person(modern-pedestrian)`
- **Cerita terbaca tanpa suara:** Bermandikan cahaya senja keemasan, seorang pejalan kaki berdiri di dek trotoar jembatan menoleh halus melihat kapal kargo meluncur lancar di samping kartu `24.000 Ton Baja · 68.000 m³ Beton` dan lencana `Mittelland ↔ Elbe-Havel` (`S05a`), lalu kamera menarik mundur lebar memperlihatkan seluruh bentangan Jembatan Air Magdeburg berkilau di atas Sungai Elbe (`S05b`).
- **Composition intent:** Menutup cerita dengan skala material dan fungsi nyata hingga hari ini, menggemakan kembali visual kapal di atas sungai dari Beat 1 dalam nuansa senja hangat, dan berhenti tenang pada gambar payoff tanpa outro atau ajakan follow.
- **Focal point:** `Pejalan Kaki` di dek trotoar jembatan sejajar kapal kargo dan kartu `24.000 Ton Baja · 68.000 m³ Beton` (`S05a`), lalu panorama senja keemasan persilangan dua jalur air Magdeburg (`S05b`).
- **Environment and subject arrangement:** Kembali ke Set A (`magdeburg-elbe-water-bridge`) dalam state `gold`. `S05a` membingkai sedang dek trotoar jembatan (`patches`) dengan pagar baja, bangku kayu (`wood`), panji kain (`fabric`), `Pejalan Kaki` (menoleh halus via `faceTurn` 14 frame), kapal kargo meluncur di kanal atas, kartu `24.000 Ton Baja · 68.000 m³ Beton`, dan lencana `Mittelland ↔ Elbe-Havel` (`affineTo`). Potong ke `S05b` lebar tinggi (`pos: [17.0, 11.4, -35.0] → [24.8, 14.1, -48.2]`) menarik mundur halus membuka bentangan jembatan air `918 m` di atas kilau senja Sungai Elbe bersama papan `Sejak 2003` hingga akhir buffer penutup 24 frame.
- **Lighting & ambient:** Mood `gold` (`gold`); motivated lights: sinar matahari senja rendah di cakrawala Elbe (`elbe-sunset-sun`) + kilau pantulan emas di permukaan kanal atas dan Sungai Elbe (`dual-water-gold-sheen`); `lightBeat` `pulse` bloom emas hangat pada f=1500 saat tarik mundur melambat; ambient: partikel debu senja keemasan, riak pantulan emas di dua tingkat air, kapal meluncur tenang di atas dan bawah.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `staggered-cascade`, `spring-pop`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S05a` (`1248–1422`, sedang 3/4 di dek trotoar senja bersama `Pejalan Kaki` & kartu material, mengubah tinggi -1,6 m, sudut ~45°, jarak 1,45x): `keys: [{ at: 1248, pos: [-5.2, 8.6, -14.5], target: [1.2, 9.4, 2.5], ease: "glide" }, { at: 1422, pos: [-3.9, 8.8, -11.5], target: [1.0, 9.5, 3.8], ease: "settle" }]`, `drift: 1.5`, `focus: 18`, `dof: 0.22`.
  2. `S05b` (`1422–1593`, lebar tarik mundur senja emas persilangan Jembatan Air Magdeburg termasuk 24 frame buffer akhir, mengubah tinggi +2,6 m, sudut ~45°, jarak 3,3x): `keys: [{ at: 1422, pos: [17.0, 11.4, -35.0], target: [-1.5, 6.2, 14.0], ease: "glide" }, { at: 1569, pos: [24.0, 13.8, -47.0], target: [-1.5, 6.6, 18.0], ease: "settle" }, { at: 1593, pos: [24.8, 14.1, -48.2], target: [-1.5, 6.6, 18.4], ease: "glide" }]`, `drift: 1.5`, `focus: 54`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Tidak ada (tahan tenang pada gambar payoff sampai akhir buffer 24 frame; tanpa outro).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit

Setiap pasangan adegan berurutan mengubah minimal 2 dimensi komposisi dan sudut ruang 3D:
1. **S01 -> S02:** Skala & ruang (OTS rendah tepi Sungai Elbe mendongak ke dua jalur air + dekat pilar `Beban Tetap` -> dekat miring ke bawah pada meja peta Jerman `2003`, lalu melebar tinggi di sepanjang trotoar jembatan `918 m` & `4,25 m`).
2. **S02 -> S03:** Cahaya & sudut (siang cerah sepanjang jembatan -> mendung tegang `tension` pada Sungai Elbe surut `12 km`, lalu rendah di kaki pilar beton dengan Dutch roll `-3,2° → 2,8°` di bawah panah beban `? Ton`).
3. **S03 -> S04:** Suasana & framing (gelap pertanyaan beban -> kit transition `iris` menuju biru analitis `aha` yang bergerak dari meja `Baskom + Timbangan`, ke dekat air tumpah & jarum diam, menyelam ke irisan palung `4,25 m`, hingga sudut tinggi melihat meteran `Beban Pilar = Konstan`).
4. **S04 -> S05:** Cahaya & jarak (bedah analitis biru palung air -> kit transition `light-leak` emas menuju dek trotoar senja bersama pejalan kaki dan kartu material `24.000 Ton Baja`, lalu tarik mundur lebar panorama senja emas persilangan Elbe).

---

## Texture Plan (`Texture.tsx` + `texTf` untuk Gate 5 `production-spec.json`)
Mengikuti `style-direction.md` & `channel-defaults.json` (`motion-kit/cinema/Texture.tsx`, `paper: 0.4`, `line: 0.32`; setiap `TexOver` 3D memakai `tf={texTf(cs, worldPts)}`):
1. `room-walls-piers-and-steel-trough` (`wall`, S01–S05): `["plaster", "stone"]`
2. `bridge-walkway-riverbank-and-sandbar` (`floor`, S01–S05): `["patches", "sand"]`
3. `map-desk-scale-table-and-benches` (`wood`, S01, S02, S04, S05): `["wood", "woodV"]`
4. `desk-cloth-and-harbor-pennant` (`fabric`, S01, S02, S04, S05): `["fabric"]`
5. `elbe-riverbank-grass` (S01, S02, S03, S05): `["grass"]`

**Bebas tekstur:** `NarrationCaptions`, `CoverBadge`, peta Jerman, semua angka/teks pada papan, kartu, dan meteran (`affineTo`), skala jarum timbangan, kartu sumber kecil, panah beban & arah aliran air, dan figur `Pejalan Kaki` `Person`.

---

## Audio Plan (Target ~1,97 dtk/cue, 27 cue pada ~53,1 dtk)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik (S04) dan payoff (S05). SFX di tiap aksi fisik, semua dibuat lokal via generator SFX (`sfxlib.py`).
- **Narasi:** Satu trek utuh Edge-TTS `id-ID-ArdiNeural`, buffer akhir 24 frame pada gambar payoff.
- **Planned cues (27 cue lintas 5 adegan, mengikuti rentang volume `channel-defaults.json`):**
  - **S01 (4 cue):** `river-ambience-loop` aliran Sungai Elbe dan angin lembah (loop `0.05`, f=0), `ship-horn-soft` klakson lembut kapal kargo melintas di atas jembatan (movement `0.17`, f=30), `whoosh-detail` potong dekat ke pilar beton (movement `0.16`, f=117), `steady-load-chime` indikator `Beban Tetap` menyala stabil (accent `0.30`, f=162).
  - **S02 (5 cue):** `whoosh` potong ke meja peta Jerman (movement `0.16`, f=221), `ping` pin `Magdeburg, Jerman` & `2003` (accent `0.30`, f=272), `whoosh` potong lebar ke trotoar jembatan `918 m` (movement `0.17`, f=359), `ruler-sweep` mistar panjang `918 m` terbentang (movement `0.15`, f=408), `depth-tick-chime` skala kedalaman `4,25 m` terkunci (accent `0.29`, f=456).
  - **S03 (5 cue):** `shallow-river-loop` gemericik sungai surut & angin mendung (loop `0.07`, f=503), `detour-route-tap` garis merah `Memutar 12 km` menyala (accent `0.27`, f=555), `hull-scrape-low` kapal kargo tertahan di sungai dangkal (movement `0.16`, f=604), `whoosh` potong rendah ke bawah pilar beton (movement `0.17`, f=656), `load-tension-thud` panah beban merah `? Ton` menekan pilar (accent `0.33`, f=702).
  - **S04 (8 cue):** `iris-whoosh` masuk meja peraga `Baskom + Timbangan` (movement `0.16`, f=814), `toy-boat-plop` perahu kayu turun ke baskom penuh air (accent `0.28`, f=872), `whoosh-cut` potong dekat ke baki tumpahan & jarum timbangan (movement `0.15`, f=926), `water-spill-splash` air meluap ke baki samping (movement `0.18`, f=950), `needle-hold-ping` jarum timbangan diam tak bergeser (accent `0.32`, f=966), `whoosh-dive` potong ke potongan 3D palung terbuka `4,25 m` (movement `0.17`, f=1037), `water-displace-flow` air kanal bergeser halus keluar ke kedua ujung (movement `0.17`, f=1090), `constant-meter-ding` meteran `Beban Pilar = Konstan` menyala hijau (accent `0.34`, f=1176).
  - **S05 (5 cue):** `light-leak-swell` sapuan cahaya senja keemasan (movement `0.17`, f=1250), `canal-calm-loop` riak air tenang dua kanal senja (loop `0.04`, f=1290), `chime` kartu `24.000 Ton Baja · 68.000 m³ Beton` & `Mittelland ↔ Elbe-Havel` (accent `0.30`, f=1352), `whoosh-soft` tarik mundur lebar bentangan jembatan air (movement `0.15`, f=1425), `warm-land-swell` bloom senja emas pada gambar payoff (movement `0.17`, f=1500).

---

## Motion & Timing
- **Frame rate:** `30 fps`
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.*`, `motion.duration.*`, `motion.transition.overlapFrames: 20`).
- **Safe zones:** Dibaca dari `.motion/creative-brief.md` (`top >= 220px`, `bottom >= 320px`, `side >= 40px`).

## Sign-Off
- **Status:** APPROVED (Gate 4)
- **Date:** 2026-12-30
