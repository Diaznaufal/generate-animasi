# Storyboard: Sistem Irigasi Dujiangyan — Pengendali Banjir Tanpa Tembok Bendungan Sejak 256 SM

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `pov-3d` (`motion-kit/pov/` + `motion-kit/cinema/Cinema.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`, serta `motion-kit/NameTag.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) kamera 3D POV nyata berpindah dari ujung tanggul batu *Yuzui* membelah Sungai Min, menatap celah tebing berpahat *Baopingkou* selebar `20 m`, masuk ke ancaman banjir Dataran Chengdu dan irisan tembok tersumbat lumpur, lalu naik melihat pembalikan arus 60/40 dan lemparan kerikil melewati ambang *Feishayan* — bukan panggung 2D datar kabin mobil, (2) tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dengan batu tebing pahatan, keranjang batu *zhulong*, tanah retak, meja kayu, dan langit `daySky`, (3) kostum era Negara Qin bersumber (`qin-pejabat-256sm`, `qin-pekerja-256sm`), peta Sichuan (`affineTo`), peraga selokan berbelok berbibir rendah, dan irisan tembok buntu menggantikan cangkir kopi/timer HP, (4) koreografi cahaya lintas 4 suasana lembah Sichuan (`day`, `tension`, `aha`, `gold`).
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `THE ARCHITALES` & judul cover dari frame 0), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama, `NameTag`, dan kartu dijaga bebas dari pita caption dan sudut lencana atas.
- **Stand-in, label dunia (`affineTo`), `NameTag`, dan kostum:**
  - `Pengunjung` (S01a, S05a — masa kini): rig `Person` standar (`motion-kit/pov/person.tsx`, tinggi `1,72 m`) dengan tampak depan, samping, dan belakang (`actor()`, `faceTurn` >= 14 frame), pakaian harian modern yang wajar sesuai latar masa kini (disetujui pada Gate 3).
  - `Pekerja Qin` (S02b, S04b — era ~256 SM): rig `Person` memakai kostum baru `qin-pekerja-256sm` (`costumes.ts`, status `rekonstruksi`, tinggi `1,70 m`), tanpa wajah karikatur.
  - `Li Bing` (S04b — era ~256 SM): rig `Person` memakai kostum baru `qin-pejabat-256sm` (`costumes.ts`, status `rekonstruksi`, tinggi `1,72 m`), tanpa wajah karikatur, diberi `NameTag` dunia `Li Bing` (`motion-kit/NameTag.tsx`) sejak kemunculan pertama agar penonton langsung mengenali siapa tokohnya.
  - Label dunia dipetakan ke permukaan papan/meja 3D memakai `affineTo`: `Sungai Min`, `Tanpa Tembok Bendungan`, peta Sichuan + pin `Dujiangyan, Sichuan`, papan `256 SM`, label `Yuzui`, `Baopingkou`, mistar `20 m`, label `Dataran Chengdu`, `Banjir & Kemarau`, indikator `Lumpur Menumpuk`, label `Selokan Berbelok · Bibir Rendah`, label `Feishayan`, meteran `Kemarau: 60% Sawah`, `Banjir: 60% Luar`, `~80% Kerikil Terbuang`, kartu sumber kecil (`UNESCO 2000; MDPI Water`), kartu `>2.250 Tahun · 668.700 ha`, dan lencana `Warisan Dunia UNESCO · 2000`.

---

## Set Dunia 3D (Satuan Meter, `+y` Atas, `+z` Hilir Menuju Dataran Chengdu)

### Set A: `minjiang-dujiangyan-valley` (Lembah Sungai Min, Tanggul Yuzui, Ambang Feishayan, Celah Baopingkou & Sawah Chengdu — S01, S02b, S03a, S04b, S04c, S04d, S05)
- **Ukuran ruang:**
  - **Aliran Sungai Min & cabang saluran (`y = 0,0 m` muka air normal/kemarau, `y = +2,6 m` muka air banjir):** Sungai pegunungan lebar mengalir sepanjang `+z` (`x = -24..+26 m`, `z = -36..+56 m`) dengan dasar kerikil (`sand` + `stone`), tepian rumput (`GrassTuft`), dan perbukitan hijau Bukit Lidui (`Foliage`, `cliffRockLight`/`cliffRockDark`).
  - **Pulau tanggul moncong ikan *Yuzui*:** Tanggul batu meruncing di tengah tikungan sungai pada `x = -1,8..+1,8 m`, `z = -14..+10 m`, tinggi puncak `y = +3,2 m`, membelah Sungai Min menjadi **Saluran Dalam (*Neijiang*)** yang sempit-dalam di sisi kanan (`x = +2..+12 m`) dan **Saluran Luar (*Waijiang*)** yang lebar-dangkal di sisi kiri (`x = -18..-2 m`). Pada era ~256 SM (`S04b`), tepi tanggul memperlihatkan deretan keranjang bambu berisi batu (*zhulong*).
  - **Ambang pelimpah rendah *Feishayan*:** Tanggul pembatas rendah setinggi `y = +2,1 m` di `x = 0`, `z = +10..+24 m` yang memungkinkan air bah berlebih dan kerikil dari Saluran Dalam melompat kembali ke Saluran Luar (`-x`).
  - **Celah tebing berpahat *Baopingkou*:** Bukaan batu tebing setinggi `14 m` dan lebar `20 m` (`x = +2..+22 m`, `z = +26..+36 m`) yang membatasi debit maksimal masuk ke jaringan sawah Dataran Chengdu.
  - **Jembatan kayu tepi kanal & hamparan sawah Dataran Chengdu (`S05`):** Dek kayu pinggir saluran (`y = +3,2 m`, `z = +34..+46 m`) dengan pagar kayu (`wood`) menghadap petak-petak sawah hijau keemasan yang terairi tenang.
  - **Foreground bawah (sepertiga bawah 9:16 di luar pita caption `y ≈ 1344`):** Batu tanggul *Yuzui* (`stone`), pasir kerikil tepi sungai (`sand` + `patches`), rumpun rumput (`GrassTuft`), patok/papan jembatan kayu (`wood` / `woodV`), dan kain penutup perlengkapan kerja tepi tanggul (`fabric`, `color.prop.clothAccent`).
- **Posisi tokoh (`Person`):**
  - `Pengunjung` (modern, `1,72 m`) berdiri di ujung tanggul *Yuzui* `(-0.4, 3.2, -13.2)` pada `S01a` (tampak 3/4 belakang menghadap percabangan sungai, `faceTurn` 14 frame), dan di dek jembatan kayu tepi kanal `(10.8, 3.2, 38.6)` pada `S05a` (menoleh halus ke hamparan sawah, `faceTurn` 14 frame).
  - `Pekerja Qin` (`qin-pekerja-256sm`, `1,70 m`) berdiri di tepi tebing *Baopingkou* `(2.4, 3.2, 25.5)` pada `S02b` sebagai pembanding skala celah `20 m`, serta berdua di tepi tanggul *Yuzui* `(-0.8, 3.2, -8.5)` dan `(0.8, 3.2, -7.2)` pada `S04b` sambil menyusun keranjang batu *zhulong*.
  - `Li Bing` (`qin-pejabat-256sm`, `1,72 m`, `NameTag` `Li Bing`) berdiri di ujung tanggul *Yuzui* `(0.2, 3.2, -10.5)` pada `S04b` sambil menunjuk arah belokan sungai ke arah saluran dalam dan ambang pelimpah.
- **Sumber cahaya:** Matahari siang lembah Sichuan menerangi Sungai Min dan *Baopingkou* (`S01`, `S02b`), langit hujan mendung dingin di atas banjir Dataran Chengdu (`S03a`), sorot analitis jernih dengan *light beat* pada pembalikan aliran 60/40 dan lemparan kerikil (`S04b`–`S04d`), serta sinar sore keemasan di atas saluran sawah Dataran Chengdu (`S05`).

### Set B: `sichuan-map-and-hydraulics-lab` (Ruang Peta Sichuan, Irisan Tembok Bendungan Tersumbat & Meja Peraga Selokan Berbelok — S02a, S03b, S04a)
- **Ruang peta & meja peraga (`S02a`, `S04a`):** Dinding plester ruang kerja (`plaster`), lantai papan/tanah (`patches`), jendela menghadap bukit hijau Sichuan, dan meja kayu (`wood`, tinggi `0,78 m`, ukuran `2,2 m × 1,3 m` di `(3.0, 0, -0.4)`) beralas kain lipat (`fabric`, `color.prop.clothAccent`):
  - Pada `S02a`: peta Tiongkok–Sichuan dengan jalur Sungai Min menuju Dataran Chengdu, pin `Dujiangyan, Sichuan`, dan papan tahun `256 SM` (`affineTo`).
  - Pada `S04a`: peraga analogi `Selokan Berbelok · Bibir Rendah` di atas meja — alur air miniatur berbelok dengan bibir pembuangan rendah di tepi luar; saat debit tenang air mengalir masuk ke saluran sawah, saat debit naik air berlebih dan butiran kerikil otomatis meluap keluar lewat bibir samping.
- **Irisan 3D tembok bendungan buntu (`S03b`):** Di ruang analisis gelap (`tension`) berpusat di `(0, 3.2, 0)`, sebuah tembok bendungan abu-abu (`damWallGrey`/`damWallDark`) menyumbat aliran sungai pegunungan; lumpur kecokelatan (`siltBrown`) dan kerikil (`gravelLight`) menumpuk cepat di belakang tembok hingga mendorong permukaan air meluap dan memunculkan retakan (`Lumpur Menumpuk`, `affineTo`).

---

## Ringkasan 5 Adegan & 12 Shot `pov-3d` (Estimasi 53,1 dtk / 1.593 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5. Semua 12 shot mematuhi batas `check-camera-plan.mjs` (pitch `<= 70°`, setiap potong mengubah minimal 2 dari tinggi/sudut/jarak, roll `<= 2,8°`, drift `<= 3,6`).

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Shot `pov-3d` | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_SungaiTanpaBendungan` | 1 | 0,0–6,9 | 0–207 | `establishing-shot` | `S01a` (OTS ujung tanggul *Yuzui* membelah Sungai Min), `S01b` (3/4 tinggi saluran terbuka `Tanpa Tembok Bendungan`) | `day` / `aha` (`warm`→`night`) |
| `S02_Skala_Dujiangyan256SM` | 2 | 6,9–17,6 | 207–528 | `close-up-detail` | `S02a` (dekat meja peta `Dujiangyan, Sichuan · 256 SM`), `S02b` (lebar celah tebing `Baopingkou · 20 m` & pembanding `1,7 m`) | `day` (`warm`) |
| `S03_Ancaman_BanjirLumpur` | 3 | 17,6–25,7 | 528–771 | `comparison` | `S03a` (banjir & sawah kering `Dataran Chengdu`), `S03b` (irisan tembok bendungan buntu `Lumpur Menumpuk`) | `tension` (`night`) |
| `S04_Rahasia_LiBingYuzuiFeishayan` | 4 | 25,7–41,1 | 771–1233 | `cutaway` | `S04a` (meja analogi `Selokan Berbelok · Bibir Rendah`), `S04b` (`Li Bing` & pekerja menyusun `Zhulong` di `Yuzui`), `S04c` (3/4 tinggi fase `Kemarau: 60% Sawah`), `S04d` (ambang `Feishayan` fase `Banjir: 60% Luar` & `~80% Kerikil Terbuang` + kartu sumber) | `aha` (`night`) |
| `S05_Warisan_ChengduUNESCO` | 5 | 41,1–53,1 | 1233–1593 | `establishing-shot` | `S05a` (sedang dek kayu tepi *Baopingkou* senja, `>2.250 Tahun · 668.700 ha` & `UNESCO 2000`), `S05b` (lebar tarik mundur senja emas sawah Dataran Chengdu) | `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_SungaiTanpaBendungan` (Beat 1 — Inversion Hook)
- **Frame range:** `0–207` (est. 6,9 dtk; 16 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:minjiang-yuzui-valley-3d`, `new:open-river-no-dam-callout-3d`, `kit:Person(modern-visitor)`
- **Cerita terbaca tanpa suara:** Di ujung pulau tanggul batu *Yuzui*, seorang pengunjung menatap arus deras Sungai Min terbelah mulus ke kiri dan kanan tanpa satu pun dinding bendungan (`S01a`), lalu kamera naik ke sudut tinggi memperlihatkan aliran sungai terbuka terus mengalir menuju saluran sawah luas bertanda `Tanpa Tembok Bendungan` (`S01b`).
- **Composition intent:** Membalik asumsi umum dalam 3 detik pertama: pengendali banjir kuno ini tidak menutup sungainya dengan tembok. `CoverBadge` `THE ARCHITALES` dan judul cover tampil sejak frame 0.
- **Focal point:** Punggung `Pengunjung` (`1,72 m`) di ujung runcing *Yuzui* yang membelah Sungai Min (`S01a`), lalu percabangan terbuka dua aliran sungai dengan penanda `Tanpa Tembok Bendungan` (`S01b`).
- **Environment and subject arrangement:** Set A (`minjiang-dujiangyan-valley`). Di `S01a`, kamera berdiri 3/4 di belakang ujung tanggul *Yuzui* (`y = 4,7 → 4,9 m`) menampilkan batu tanggul (`stone`), pasir kerikil (`sand`), rumput tepi (`GrassTuft`), patok kayu (`wood`), kain perlengkapan tepi tanggul (`fabric`), `Pengunjung`, arus Sungai Min biru-toska berbusa putih terbelah dua, label `Sungai Min` (`affineTo`), dan langit `daySky`. Potong ke `S01b` tinggi-sedang (`y = 9,2 → 8,6 m`) memperlihatkan bentang sungai yang tetap terbuka lebar mengalir menuju saluran sawah tanpa sekat tembok (`Tanpa Tembok Bendungan`).
- **Lighting & ambient:** Mood `day` pada `S01a` (`warm`) bergeser sedikit kontras analitis (`aha`) pada `S01b`; motivated lights: cahaya matahari siang lembah Sichuan (`minjiang-day-sun`) + kilau pantulan arus terbelah di ujung *Yuzui* (`yuzui-split-glint`); `lightBeat` `sweep` pada f=111 saat memotong ke pandangan tinggi sungai terbuka; ambient: awan bergeser di `daySky`, riak arus deras dan buih Sungai Min, rumput tepi bergoyang lembut.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `puppet-sway`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S01a` (`0–111`, OTS 3/4 ujung tanggul *Yuzui* menghadap Sungai Min terbelah): `keys: [{ at: 0, pos: [-4.2, 4.7, -20.0], target: [1.2, 2.8, 4.0], ease: "glide" }, { at: 111, pos: [-2.8, 4.9, -15.6], target: [1.2, 2.9, 5.5], ease: "settle" }]`, `drift: 2.0`, `focus: 24`, `dof: 0.16`.
  2. `S01b` (`111–207`, 3/4 tinggi-sedang sungai terbuka `Tanpa Tembok Bendungan`, mengubah tinggi +4,3 m, sudut ~42°, jarak 1,21x): `keys: [{ at: 111, pos: [12.5, 9.2, -12.0], target: [0.0, 2.2, 10.0], ease: "glide" }, { at: 207, pos: [9.6, 8.6, -8.8], target: [0.0, 2.4, 11.5], ease: "settle" }]`, `drift: 1.6`, `focus: 25`, `dof: 0.16`.
- **focusPulls:** none
- **Transition:** Potong bersih pada ketukan beat minus 4 frame menuju meja peta Sichuan S02 (`reason`: peralihan dari paradoks hook ke lokasi geografis, tahun 256 SM, dan skala celah tebing 20 m).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Skala_Dujiangyan256SM` (Beat 2 — Peta Sichuan 256 SM & Skala Celah Baopingkou 20 m)
- **Frame range:** `207–528` (est. 10,7 dtk; 25 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:sichuan-dujiangyan-map-table-3d`, `new:baopingkou-cliff-scale-20m-3d`, `kit:Person(qin-pekerja-256sm)`
- **Cerita terbaca tanpa suara:** Di atas meja kayu berpetakan Tiongkok–Sichuan, pin menyala di `Dujiangyan, Sichuan` bersama papan `256 SM` (`S02a`), lalu kamera memotong lebar menghadap bukaan tebing batu berpahat `Baopingkou` selebar `20 m` dengan figur `Pekerja Qin` (`1,70 m`) berdiri di tepi tebing sebagai pembanding skala manusia nyata (`S02b`).
- **Composition intent:** Menunjukkan lokasi geografis Dujiangyan di Sichuan dan usianya sejak 256 SM, lalu memberi skala nyata celah batu pahatan *Baopingkou* terhadap tubuh manusia.
- **Focal point:** Peta Sichuan + pin `Dujiangyan, Sichuan` dan papan `256 SM` rata di meja kayu (`S02a`), lalu celah batu berpahat *Baopingkou* dengan mistar `20 m` dan figur `Pekerja Qin` (`1,70 m`) (`S02b`).
- **Environment and subject arrangement:** Set B (`sichuan-map-and-hydraulics-lab`) di `S02a` dan Set A (`minjiang-dujiangyan-valley`) di `S02b`. Di `S02a`, kamera 3/4 mendekat ke meja kayu (`y = 0,78 m`, pitch `-25°`) beralas kain (`fabric`) di ruang berdinding plester (`plaster`); peta menampilkan aliran Sungai Min menuju Dataran Chengdu, pin `Dujiangyan, Sichuan`, dan papan `256 SM` (`affineTo`). Potong ke `S02b` lebar sisi tebing (`y = 6,4 → 6,9 m`) di bawah `daySky` cerah: tanggul batu *Yuzui* membelah arus menuju celah batu pahatan Bukit Lidui (`Baopingkou`) dengan mistar bentang `20 m` dan figur `Pekerja Qin` (`qin-pekerja-256sm`, `1,70 m`) di tepi batu.
- **Lighting & ambient:** Mood `day` (`warm`) pada kedua shot; motivated lights: cahaya jendela ruang peta (`map-window-light`) + cahaya matahari siang menyinari dinding tebing pahatan *Baopingkou* (`cliff-day-sun`); `lightBeat` `pulse` pada f=268 saat pin `Dujiangyan, Sichuan` & `256 SM` terkunci; ambient: cincin lokasi peta berdenyut, debu tipis di cahaya jendela, awan `daySky`, arus deras melewati celah *Baopingkou*.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S02a` (`207–354`, 3/4 dekat meja peta Sichuan & papan `256 SM`, mengubah tinggi -6,55 m, sudut ~78°, jarak 8,0x): `keys: [{ at: 207, pos: [1.1, 2.05, -2.5], target: [3.0, 0.78, -0.4], ease: "glide" }, { at: 354, pos: [1.55, 1.82, -2.0], target: [3.0, 0.78, -0.4], ease: "settle" }]`, `drift: 1.5`, `focus: 2.9`, `dof: 0.28`.
  2. `S02b` (`354–528`, lebar 3/4 celah tebing `Baopingkou · 20 m` & pembanding `Pekerja Qin`, mengubah tinggi +4,58 m, sudut ~28°, jarak 10,0x): `keys: [{ at: 354, pos: [-8.5, 6.4, 10.0], target: [11.5, 4.6, 30.0], ease: "glide" }, { at: 528, pos: [-5.2, 6.9, 13.8], target: [11.5, 4.8, 30.5], ease: "settle" }]`, `drift: 1.9`, `focus: 26`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Crossfade 12 frame menuju ancaman banjir dan kekeringan Dataran Chengdu S03 (`reason`: peralihan suasana dari penjelasan skala ke masa krisis banjir-kemarau sebelum Dujiangyan).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Ancaman_BanjirLumpur` (Beat 3 — Banjir-Kemarau Dataran Chengdu & Tembok Tersumbat Lumpur)
- **Frame range:** `528–771` (est. 8,1 dtk; 19 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `new:chengdu-flood-and-drought-3d`, `new:silt-clogged-dam-cutaway-3d`
- **Cerita terbaca tanpa suara:** Di bawah langit hujan mendung, luapan kecokelatan Sungai Min menghantam tepi `Dataran Chengdu` lalu bergeser ke petak sawah kering retak (`Banjir & Kemarau`, `S03a`), kemudian kamera memotong ke irisan 3D tembok bendungan buntu yang cepat tertimbun kerikil-lumpur kecokelatan hingga meluap retak bertanda `Lumpur Menumpuk` (`S03b`).
- **Composition intent:** Menjelaskan dua ancaman nyata sekaligus — banjir dan kemarau — serta alasan teknik mengapa solusi paling umum (tembok bendungan penuh) gagal karena endapan lumpur dan kerikil gunung.
- **Focal point:** Luapan banjir Sungai Min melawan sawah kering retak di `Dataran Chengdu` (`S03a`), lalu tumpukan sedimen kecokelatan mendorong tembok bendungan buntu di `S03b`.
- **Environment and subject arrangement:** Set A (`S03a`) dan Set B (`S03b`) dalam suasana mendung tegang (`tension`). Di `S03a`, kamera sedang 3/4 (`y = 4,8 → 4,4 m`, Dutch roll `-2,4° → 1,8°`) menghadap tepi Dataran Chengdu dengan sisi kiri terendam luapan Sungai Min cokelat keruh dan sisi kanan petak sawah retak kecokelatan (`dryEarthLight`/`dryEarthCrack`), dilengkapi label `Dataran Chengdu` dan `Banjir & Kemarau` (`affineTo`). Potong ke `S03b` dekat 3/4 (`y = 4,9 → 4,5 m`, Dutch roll `-2,8° → 2,2°`) pada irisan tembok bendungan abu-abu (`damWallGrey`) di ruang gelap: lapisan lumpur dan kerikil (`siltBrown`, `gravelLight`) naik cepat di balik tembok hingga menyumbat aliran dan memunculkan retakan dengan tanda `Lumpur Menumpuk`.
- **Lighting & ambient:** Mood `tension` (`night`); motivated lights: langit badai mendung (`storm-valley-sky`) + sorot merah-amber tegang pada tumpukan lumpur di balik tembok (`silt-warning-spot`); `lightBeat` `flash` dingin-amber pada f=702 tepat saat tumpukan lumpur mencapai puncak tembok dan muncul retakan; ambient: hujan miring deras, ombak banjir cokelat, butiran kerikil-lumpur terus menumpuk di belakang tembok, getaran genggam (`drift: 3,4–3,6`).
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `pulse-ripple`, `kinetic-whip`, `spring-pop`
- **Shots (`pov-3d`, frame absolut):**
  1. `S03a` (`528–651`, sedang 3/4 banjir dan sawah kering `Dataran Chengdu`, mengubah tinggi -2,1 m, sudut ~95°, jarak 1,50x): `keys: [{ at: 528, pos: [15.5, 4.8, 18.0], target: [0.0, 2.0, 28.0], roll: -2.4, ease: "glide" }, { at: 651, pos: [12.0, 4.4, 21.0], target: [0.0, 2.0, 28.5], roll: 1.8, ease: "snap" }]`, `drift: 3.4`, `focus: 17`, `dof: 0.16`.
  2. `S03b` (`651–771`, dekat 3/4 irisan tembok bendungan buntu `Lumpur Menumpuk`, mengubah tinggi +0,5 m, sudut ~85°, jarak 2,40x): `keys: [{ at: 651, pos: [-4.6, 4.9, -5.8], target: [0.0, 3.2, 0.0], roll: -2.8, ease: "glide" }, { at: 771, pos: [-3.6, 4.5, -4.4], target: [0.0, 3.2, 0.0], roll: 2.2, ease: "snap" }]`, `drift: 3.6`, `focus: 7.2`, `dof: 0.24`.
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.48]`, 18 frame) terbuka dari arus sungai yang terhambat menuju meja peraga analogi `Selokan Berbelok · Bibir Rendah` pada S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Rahasia_LiBingYuzuiFeishayan` (Beat 4 — Analogi Selokan Berbelok, Li Bing, Kemarau 60% & Banjir Feishayan)
- **Frame range:** `771–1233` (est. 15,4 dtk; 36 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `product-ui-panel`, `new:bent-gutter-analogy-desk-3d`, `new:li-bing-yuzui-zhulong-3d`, `new:dujiangyan-dry-60-40-flow-3d`, `new:feishayan-flood-sediment-spill-3d`, `new:source-card-mini`, `kit:Person(qin-pejabat-256sm)`, `kit:Person(qin-pekerja-256sm)`
- **Cerita terbaca tanpa suara:** Di meja kayu peraga, air miniatur mengalir tenang di `Selokan Berbelok · Bibir Rendah` lalu air berlebih dan kerikil meluap keluar lewat bibir samping (`S04a`), potong ke tepi tanggul *Yuzui* menampilkan `Li Bing` (`NameTag` `Li Bing`, kostum `qin-pejabat-256sm`) bersama dua `Pekerja Qin` (`qin-pekerja-256sm`) menyusun keranjang batu `Zhulong` (`S04b`), naik tinggi melihat fase `Kemarau: 60% Sawah` mengalir ke saluran dalam (`S04c`), lalu memotong dekat ambang `Feishayan` saat pusaran belokan membalik aliran menjadi `Banjir: 60% Luar` dan melempar `~80% Kerikil Terbuang` melompati ambang bersama kartu sumber (`UNESCO 2000; MDPI Water`, `S04d`).
- **Composition intent:** Membedah rahasia hidraulika Dujiangyan secara berurutan dalam 4 potongan 3D mengikuti kalimat naskah: analogi akrab Indonesia (`S04a`), rancangan Li Bing dan keranjang batu *zhulong* (`S04b`), pembagian air kemarau 60% ke sawah (`S04c`), dan pembalikan banjir plus lemparan kerikil lewat *Feishayan* (`S04d`).
- **Focal point:** Bibir pelimpah samping pada peraga selokan berbelok (`S04a`), figur `Li Bing` menunjuk arah belokan sungai di ujung *Yuzui* (`S04b`), panah arus biru `Kemarau: 60% Sawah` memasuki saluran dalam (`S04c`), serta pusaran belokan melempar kerikil melewati ambang *Feishayan* (`S04d`).
- **Environment and subject arrangement:** Set B (`S04a`) dan Set A (`S04b`, `S04c`, `S04d`) dalam suasana biru analitis (`aha`).
  - `S04a` memotong 3/4 ke meja kayu (`wood`) beralas kain (`fabric`): model selokan berbelok berbibir rendah memperlihatkan air kecil masuk lurus, lalu luapan deras dan kerikil melompati bibir samping (`Selokan Berbelok · Bibir Rendah`, `affineTo`).
  - `S04b` berpindah ke tanggul *Yuzui* era `256 SM`: figur tanpa wajah `Li Bing` (`qin-pejabat-256sm`, `1,72 m`) dengan `NameTag` dunia `Li Bing` mengarahkan dua `Pekerja Qin` (`qin-pekerja-256sm`) yang menurunkan keranjang bambu berisi batu (`Zhulong`) ke tepi tanggul moncong ikan (`Yuzui`).
  - `S04c` naik ke sudut 3/4 tinggi-sedang di atas tikungan *Yuzui*: sungai tampak rendah-jernih (musim kemarau), panah aliran (`flow-arrow-connector`, `flowBlue`) mengarahkan `60%` air ke saluran dalam menuju sawah dan `40%` ke saluran luar (`Kemarau: 60% Sawah`).
  - `S04d` memotong 3/4 dekat-sedang ke ambang rendah *Feishayan* saat musim banjir: arus naik kecokelatan, panah melengkung menunjukkan pusaran belokan membalik aliran (`Banjir: 60% Luar`), butiran kerikil (`gravelLight`/`gravelDark`) terlempar melompati ambang *Feishayan* kembali ke sungai luar (`~80% Kerikil Terbuang`), panel `product-ui-panel` menyala hijau stabil, dan kartu sumber kecil (`UNESCO 2000; MDPI Water`) tampil rapi di luar pita caption.
- **Lighting & ambient:** Mood `aha` (`night`); motivated lights: lampu meja peraga (`hydraulics-desk-lamp`) + sorot tanggul *Yuzui* (`yuzui-work-spot`) + pendar analitis pusaran belokan di ambang *Feishayan* (`feishayan-vortex-glow`); `lightBeats`: `pulse` biru-sian pada f=1035 saat rasio `Kemarau: 60% Sawah` terkunci, serta `sweep` terang pada f=1168 saat pusaran belokan membalik aliran dan melempar kerikil melompati *Feishayan*; ambient: air miniatur mengalir di meja peraga, arus sungai membelah tanggul, panah aliran bergerak, butiran kerikil bergulir melompati ambang.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S04a` (`771–867`, 3/4 dekat meja analogi `Selokan Berbelok · Bibir Rendah`, mengubah tinggi -2,62 m, sudut ~30°, jarak 2,0x): `keys: [{ at: 771, pos: [1.2, 1.88, -2.5], target: [3.0, 0.86, -0.4], ease: "glide" }, { at: 867, pos: [1.55, 1.72, -2.0], target: [3.0, 0.86, -0.4], ease: "settle" }]`, `drift: 1.5`, `focus: 2.8`, `dof: 0.28`.
  2. `S04b` (`867–987`, sedang 3/4 `Li Bing` & pekerja menyusun `Zhulong` di tanggul `Yuzui`, mengubah tinggi +3,18 m, sudut ~35°, jarak 4,2x): `keys: [{ at: 867, pos: [-6.4, 4.9, -15.5], target: [0.6, 3.9, -6.5], ease: "glide" }, { at: 987, pos: [-4.8, 4.7, -13.2], target: [0.6, 3.9, -6.5], ease: "settle" }]`, `drift: 1.8`, `focus: 10.5`, `dof: 0.22`.
  3. `S04c` (`987–1104`, 3/4 tinggi-sedang fase `Kemarau: 60% Sawah` di tikungan *Yuzui*, mengubah tinggi +8,8 m, sudut ~62°, jarak 3,3x): `keys: [{ at: 987, pos: [14.0, 13.5, -16.0], target: [1.5, 1.5, 4.0], ease: "glide" }, { at: 1104, pos: [11.2, 12.6, -12.5], target: [1.5, 1.5, 5.0], ease: "snap" }]`, `drift: 1.5`, `focus: 24`, `dof: 0.16`.
  4. `S04d` (`1104–1233`, 3/4 dekat-sedang ambang `Feishayan` fase `Banjir: 60% Luar` & `~80% Kerikil Terbuang` + kartu sumber, mengubah tinggi -5,0 m, sudut ~78°, jarak 1,5x): `keys: [{ at: 1104, pos: [-9.2, 7.6, 6.0], target: [1.0, 2.2, 16.5], ease: "glide" }, { at: 1233, pos: [-6.8, 6.9, 8.8], target: [1.0, 2.2, 16.5], ease: "snap" }]`, `drift: 1.6`, `focus: 14.5`, `dof: 0.20`.
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (42 frame sapuan cahaya sore keemasan, tanpa memendekkan timeline) membawa penonton ke warisan sawah Dataran Chengdu masa kini di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Warisan_ChengduUNESCO` (Beat 5 — >2.250 Tahun Dirawat Berkala, 668.700 ha & UNESCO 2000)
- **Frame range:** `1233–1593` (est. 12,0 dtk termasuk buffer penutup 24 frame; 26 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:golden-hour-chengdu-canal-3d`, `new:unesco-heritage-badges-3d`, `kit:Person(modern-visitor)`
- **Cerita terbaca tanpa suara:** Bermandikan cahaya sore keemasan, seorang pengunjung berdiri di jembatan kayu tepi saluran *Baopingkou* menyaksikan air mengalir tenang menuju petak sawah luas di samping kartu `>2.250 Tahun · 668.700 ha` dan lencana `Warisan Dunia UNESCO · 2000` (`S05a`), lalu kamera menarik mundur lebar memperlihatkan celah tebing, kanal terbuka, dan hamparan sawah hijau subur Dataran Chengdu (`S05b`).
- **Composition intent:** Menutup kisah dengan payoff visual yang megah sekaligus jujur (tetap dirawat berkala, bukan tanpa perawatan) — memperlihatkan air dari sistem 256 SM benar-benar menghidupi ratusan ribu hektar sawah hingga hari ini — lalu berhenti tenang tanpa outro atau ajakan follow.
- **Focal point:** `Pengunjung` di jembatan kayu tepi saluran *Baopingkou* bersama kartu `>2.250 Tahun · 668.700 ha` dan lencana `Warisan Dunia UNESCO · 2000` (`S05a`), lalu panorama senja emas saluran dan hamparan sawah Dataran Chengdu (`S05b`).
- **Environment and subject arrangement:** Kembali ke Set A (`minjiang-dujiangyan-valley`) dalam state `gold`. `S05a` membingkai sedang dek jembatan kayu (`wood`, `stone`, `patches`, `fabric`) bersama `Pengunjung` (menoleh halus via `faceTurn` 14 frame), air kanal berkilau emas keluar dari celah *Baopingkou*, kartu `>2.250 Tahun · Dirawat Berkala`, angka `668.700 ha`, dan lencana `Warisan Dunia UNESCO · 2000` (`affineTo`). Potong ke `S05b` lebar tinggi (`pos: [22.0, 11.2, 24.0] → [30.5, 14.1, 15.0]`) menarik mundur halus membuka keseluruhan lanskap saluran terbuka Dujiangyan dan hamparan sawah hijau keemasan Dataran Chengdu hingga akhir buffer penutup 24 frame.
- **Lighting & ambient:** Mood `gold` (`gold`); motivated lights: sinar matahari sore miring di atas Bukit Lidui (`chengdu-sunset-sun`) + pantulan emas di permukaan saluran dan petak sawah (`paddy-gold-sheen`); `lightBeat` `pulse` bloom emas hangat pada f=1500 saat tarik mundur melambat; ambient: partikel debu sore keemasan, riak tenang saluran irigasi, petak sawah dan pepohonan tepi kanal bergoyang lembut.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `staggered-cascade`, `spring-pop`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S05a` (`1233–1416`, sedang 3/4 jembatan kayu tepi *Baopingkou* senja bersama `Pengunjung` & kartu `UNESCO 2000`, mengubah tinggi -2,0 m, sudut ~35°, jarak 1,30x): `keys: [{ at: 1233, pos: [6.8, 4.9, 32.0], target: [11.5, 4.2, 41.0], ease: "glide" }, { at: 1416, pos: [8.2, 5.1, 34.4], target: [11.5, 4.2, 41.5], ease: "settle" }]`, `drift: 1.5`, `focus: 10.5`, `dof: 0.22`.
  2. `S05b` (`1416–1593`, lebar tarik mundur senja emas saluran & hamparan sawah Dataran Chengdu termasuk 24 frame buffer akhir, mengubah tinggi +6,1 m, sudut ~60°, jarak 3,30x): `keys: [{ at: 1416, pos: [22.0, 11.2, 24.0], target: [6.0, 4.0, 44.0], ease: "glide" }, { at: 1569, pos: [29.5, 13.8, 16.0], target: [6.0, 4.2, 45.0], ease: "settle" }, { at: 1593, pos: [30.5, 14.1, 15.0], target: [6.0, 4.2, 45.4], ease: "glide" }]`, `drift: 1.5`, `focus: 38`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Tidak ada (tahan tenang pada gambar payoff sampai akhir buffer 24 frame; tanpa outro).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit

Setiap pasangan adegan berurutan mengubah minimal 2 dimensi komposisi dan sudut ruang 3D:
1. **S01 -> S02:** Skala & ruang (OTS ujung tanggul *Yuzui* membelah Sungai Min + tinggi-sedang sungai terbuka -> dekat miring ke bawah pada meja peta Sichuan `256 SM`, lalu melebar sisi tebing menampilkan celah pahatan *Baopingkou* `20 m` bersama pembanding manusia).
2. **S02 -> S03:** Cahaya & fokus (siang cerah lembah -> langit mendung `tension` dengan Dutch roll `-2,4° → 1,8°` membandingkan banjir dan sawah retak Dataran Chengdu, lalu memotong dekat ke irisan 3D tembok bendungan buntu yang tertimbun lumpur).
3. **S03 -> S04:** Suasana & gerak kamera (gelap krisis tembok lumpur -> kit transition `iris` menuju biru analitis `aha` yang bergerak dari meja analogi `Selokan Berbelok`, ke tepi tanggul tempat `Li Bing` dan pekerja menyusun `Zhulong`, naik tinggi ke fase `Kemarau: 60% Sawah`, lalu dekat ke ambang `Feishayan` melempar kerikil saat banjir).
4. **S04 -> S05:** Cahaya & jarak (bedah hidraulika biru -> kit transition `light-leak` emas menuju dek kayu tepi *Baopingkou* masa kini bersama pengunjung dan lencana UNESCO, lalu tarik mundur lebar panorama senja emas sawah Dataran Chengdu).

---

## Texture Plan (`Texture.tsx` + `texTf` untuk Gate 5 `production-spec.json`)
Mengikuti `style-direction.md` & `channel-defaults.json` (`motion-kit/cinema/Texture.tsx`, `paper: 0.4`, `line: 0.32`; setiap `TexOver` 3D memakai `tf={texTf(cs, worldPts)}`):
1. `map-room-walls-and-baopingkou-cliffs` (`wall`, S01–S05): `["plaster", "stone"]`
2. `levee-paths-dry-soil-and-river-gravel` (`floor`, S01–S05): `["patches", "sand"]`
3. `map-desk-canal-bridge-and-bamboo-stakes` (`wood`, S01, S02, S04, S05): `["wood", "woodV"]`
4. `desk-cloth-and-levee-work-cloth` (`fabric`, S01, S02, S04, S05): `["fabric"]`
5. `lidui-hill-foliage-and-bank-grass` (S01, S02, S03, S05): `["leaf", "grass"]`

**Bebas tekstur:** `NarrationCaptions`, `CoverBadge`, peta Sichuan, semua angka/teks pada papan, kartu, dan `NameTag` (`Li Bing`, `256 SM`, `20 m`, `Kemarau: 60% Sawah`, `Banjir: 60% Luar`, `~80% Kerikil Terbuang`, `>2.250 Tahun · 668.700 ha`, `Warisan Dunia UNESCO · 2000`), kartu sumber kecil, panah aliran air/sedimen, serta seluruh figur `Person` (`Pengunjung`, `Pekerja Qin`, `Li Bing`).

---

## Audio Plan (Target ~1,90 dtk/cue, 28 cue pada ~53,1 dtk)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik (S04) dan payoff (S05). SFX di tiap aksi fisik, semua dibuat lokal via generator SFX (`sfxlib.py`).
- **Narasi:** Satu trek utuh Edge-TTS `id-ID-ArdiNeural`, buffer akhir 24 frame pada gambar payoff.
- **Planned cues (28 cue lintas 5 adegan, mengikuti rentang volume `channel-defaults.json`):**
  - **S01 (4 cue):** `minjiang-rush-loop` deru deras Sungai Min terbelah di *Yuzui* (loop `0.06`, f=0), `water-split-swell` arus memecah di ujung batu tanggul (movement `0.16`, f=40), `whoosh-high` potong naik ke sudut tinggi saluran terbuka (movement `0.16`, f=111), `no-dam-accent` penanda `Tanpa Tembok Bendungan` muncul (accent `0.30`, f=156).
  - **S02 (5 cue):** `whoosh` potong ke meja peta Sichuan (movement `0.16`, f=209), `ping` pin `Dujiangyan, Sichuan` & papan `256 SM` terkunci (accent `0.30`, f=268), `whoosh` potong lebar ke celah tebing *Baopingkou* (movement `0.17`, f=356), `ruler-sweep` mistar celah `20 m` membentang antar-tebing (movement `0.15`, f=420), `chisel-stone-tap` bunyi batu pahatan ringan saat skala terkunci (accent `0.29`, f=474).
  - **S03 (5 cue):** `flood-rain-loop` hujan deras dan luapan banjir Dataran Chengdu (loop `0.08`, f=530), `flood-wave-surge` ombak luapan cokelat menghantam tepi (movement `0.17`, f=582), `whoosh` potong ke irisan tembok bendungan buntu (movement `0.17`, f=653), `gravel-pile-rumble` kerikil dan lumpur menumpuk cepat di balik tembok (movement `0.16`, f=682), `wall-crack-impact` retakan muncul saat lumpur mencapai puncak (accent `0.34`, f=702).
  - **S04 (9 cue):** `iris-whoosh` masuk meja peraga `Selokan Berbelok · Bibir Rendah` (movement `0.16`, f=775), `mini-spill-splash` air dan kerikil kecil meluap lewat bibir samping peraga (movement `0.15`, f=824), `whoosh-levee` potong ke tepi tanggul *Yuzui* bersama `Li Bing` (movement `0.17`, f=869), `zhulong-basket-drop` keranjang batu *zhulong* diturunkan ke tanggul (accent `0.31`, f=926), `whoosh-overhead` naik ke sudut tinggi fase kemarau (movement `0.16`, f=989), `dry-ratio-ding` penanda `Kemarau: 60% Sawah` menyala (accent `0.30`, f=1035), `whoosh-weir` potong dekat ke ambang *Feishayan* saat banjir (movement `0.17`, f=1106), `vortex-gravel-flush` pusaran belokan melempar kerikil melompati ambang (movement `0.18`, f=1150), `flood-ratio-chime` indikator `Banjir: 60% Luar · ~80% Kerikil` mengunci hijau (accent `0.34`, f=1168).
  - **S05 (5 cue):** `light-leak-swell` sapuan cahaya sore keemasan (movement `0.17`, f=1235), `canal-calm-loop` aliran tenang saluran irigasi dan angin sore (loop `0.04`, f=1274), `wood-step-gentle` langkah pelan pengunjung di dek jembatan kayu (movement `0.14`, f=1326), `unesco-heritage-chime` kartu `>2.250 Tahun · 668.700 ha` & `UNESCO 2000` tampil (accent `0.31`, f=1368), `warm-land-swell` tarik mundur lebar dan bloom emas pada payoff (movement `0.17`, f=1500).

---

## Motion & Timing
- **Frame rate:** `30 fps`
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.*`, `motion.duration.*`, `motion.transition.overlapFrames: 20`).
- **Safe zones:** Dibaca dari `.motion/creative-brief.md` (`top >= 220px`, `bottom >= 320px`, `side >= 40px`).

## Sign-Off
- **Status:** APPROVED (Gate 4)
- **Date:** 2026-12-31
