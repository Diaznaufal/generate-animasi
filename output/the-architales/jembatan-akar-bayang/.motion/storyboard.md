# Storyboard: Jembatan Akar Bayang — Jembatan Akar Beringin Hidup yang Makin Tebal Seiring Waktu

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `pov-3d` (`motion-kit/pov/` + `motion-kit/cinema/Cinema.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`, serta `motion-kit/NameTag.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) kamera 3D POV nyata berpindah dari tepi tebing Sungai Batang Bayang melihat bentangan `~25 m` setinggi `~10 m`, mundur ke era banjir 1890, menyaksikan Pakiah Sokan melilitkan akar pada bilah bambu, lalu membelah penampang 3D penyatuan akar (*inosculation*) — bukan panggung 2D datar kabin mobil, (2) tekstur buku cerita terkunci ke permukaan 3D (`TexOver` + `texTf`) dengan vegetasi tropis (`Foliage`, `GrassTuft`, `bark`) dan langit `daySky`, (3) kostum daerah bersumber era 1890–1916 (`minang-ulama-1900`, `minang-harian-1900`), peta Sumatera Barat (`affineTo`), peraga tali ranting hidup, dan irisan kambium akar menggantikan cangkir kopi/timer HP, (4) koreografi cahaya lintas 4 suasana lembah (`day`, `tension`, `aha`, `gold`).
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `THE ARCHITALES` & judul cover dari frame 0), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Fokus visual utama, `NameTag`, dan kartu dijaga bebas dari pita caption dan sudut lencana atas.
- **Stand-in, label dunia (`affineTo`), `NameTag`, dan kostum:**
  - `Pengunjung` (S01a, S02b, S05a — masa kini): rig `Person` standar (`motion-kit/pov/person.tsx`, tinggi `1,72 m`) dengan tampak depan, samping, dan belakang (`actor()`, `faceTurn` >= 14 frame), pakaian harian modern Indonesia yang wajar sesuai latar masa kini (disetujui pada Gate 3).
  - `Warga 1890` dan `Anak Mengaji` (S03b — era ~1890): rig `Person` memakai kostum baru `minang-harian-1900` (`costumes.ts`, status `rekonstruksi`, tinggi `1,70 m` dan skala anak `1,28 m`), tanpa wajah karikatur.
  - `Pakiah Sokan` (S04b — era 1890–1916): rig `Person` memakai kostum baru `minang-ulama-1900` (`costumes.ts`, status `rekonstruksi`, tinggi `1,72 m`), tanpa wajah karikatur, diberi `NameTag` dunia `Pakiah Sokan` (`motion-kit/NameTag.tsx`) sejak kemunculan pertama agar penonton langsung mengenali siapa tokohnya.
  - Label dunia dipetakan ke permukaan papan/meja 3D memakai `affineTo`: `Sungai Batang Bayang`, `Kayu Lapuk` vs `Akar Hidup`, peta Sumatera Barat + pin `Bayang Utara, Pesisir Selatan`, mistar `~25 m`, tinggi `~10 m`, papan `~1890`, rambu `Titian Bambu Hanyut`, label `Tali Ranting Hidup`, penanda `1890–1916 · 26 Tahun`, kartu `Inosculation · Ficus`, kartu sumber kecil (`Pemkab Pesisir Selatan; Scientific Reports 2019`), papan `Titian Aka · Sejak 1916`, lencana `>100 Tahun · Warisan Budaya`, dan penanda `Jembatan Permanen`.

---

## Set Dunia 3D (Satuan Meter, `+y` Atas, `+z` Sepanjang Bentangan Jembatan Akar)

### Set A: `batang-bayang-root-bridge` (Lembah Sungai Batang Bayang, Dua Pohon Beringin & Titian Aka — S01, S02b, S03, S04b, S04d, S05)
- **Ukuran ruang:**
  - **Aliran Sungai Batang Bayang & tebing berbatu (`y = 0,0 m` muka air normal, `y = +10,0 m` bibir tebing dan dek jembatan):** Sungai mengalir melintang sumbu `x` di dasar lembah (`x = -26..+26 m`, `z = -46..+46 m`) dengan batu kali (`stone`), pasir tepi (`sand`), dan dua tebing hijau berbatu (`stone` + `patches`) yang dipisahkan celah sungai selebar ~25 m (`z = -12,5..+12,5 m`).
  - **Dua pohon beringin induk (*Ficus benjamina*) & struktur *Titian Aka*:** Dua pohon beringin raksasa berakar banir (`bark`, kanopi `Foliage`) berdiri di puncak kedua tebing pada `(0, 10.0, -14.5)` dan `(0, 10.0, +14.5)`. Anyaman akar hidup melengkung halus melintasi celah sungai sepanjang `~25 m`, lebar `~1,5 m`, setinggi `~10 m` di atas air:
    - Era masa kini (`S01`, `S02b`, `S05`): akar tua tebal lengkap dengan kawat penyangga baja (`steelCable`) dan papan pijakan kayu (`wood`), serta siluet `Jembatan Permanen` modern di latar kejauhan khusus pada `S05b`.
    - Era banjir `~1890` (`S03`): sebelum jembatan akar terbentuk, sebuah titian bambu sederhana terputus patah tersapu arus banjir cokelat keruh yang meluap naik hingga `y = +3,5 m`.
    - Era perajutan `1890–1916` (`S04b`): bilah bambu penuntun membentang antar-tebing sementara sulur-sulur akar beringin muda dililitkan bertahap dari kedua sisi.
  - **Foreground bawah (sepertiga bawah 9:16 di luar pita caption `y ≈ 1344`):** Batu tebing berlumut (`stone`), jalan setapak tanah (`patches`), rumpun rumput/pakis (`GrassTuft`, `Foliage`), patok kayu tepi tebing (`wood`), dan kain penutup/alas bakul warga (`fabric`, `color.prop.clothAccent`).
- **Posisi tokoh (`Person`):**
  - `Pengunjung` (modern, `1,72 m`) berdiri di tepi tebing `(-1.8, 10.0, -13.8)` pada `S01a` (tampak 3/4 belakang menghadap jembatan akar, `faceTurn` 14 frame), di atas titian `(0.0, 10.0, 0.0)` pada `S02b` (pembanding skala `~25 m` dan `~10 m`), dan melangkah di mulut titian `(-0.3, 10.0, -10.8)` pada `S05a` (menoleh halus ke bentangan jembatan, `faceTurn` 14 frame).
  - `Warga 1890` (`minang-harian-1900`, `1,70 m`) di `(-1.2, 10.0, -13.4)` dan `Anak Mengaji` (`minang-harian-1900`, skala `1,28 m`) di `(-0.1, 10.0, -13.0)` pada `S03b` (terhenti di tepi tebing terputus).
  - `Pakiah Sokan` (`minang-ulama-1900`, `1,72 m`, `NameTag` `Pakiah Sokan`) berdiri di ujung tebing `(-0.8, 10.0, -12.2)` pada `S04b` sambil mengarahkan dan melilitkan sulur akar beringin pada bilah bambu.
- **Sumber cahaya:** Cahaya matahari siang lembah tropis menembus kanopi beringin (`S01a`, `S02b`), sorot analitis perbandingan kayu lapuk vs akar hidup (`S01b`), langit hujan kelabu dan kilat dingin saat banjir (`S03`), cahaya jernih-teknis pada proses perajutan dan pengujian beban (`S04b`, `S04d`), serta sinar sore miring keemasan menerobos kanopi di atas sungai (`S05`).

### Set B: `sumbar-map-and-botany-lab` (Ruang Peta Sumatera Barat, Meja Peraga Ranting Hidup & Penampang 3D Akar — S02a, S04a, S04c)
- **Ruang peta & meja peraga (`S02a`, `S04a`):** Dinding plester ruang kerja (`plaster`), lantai tanah/papan (`patches`), jendela menghadap bukit hijau, dan meja kayu (`wood`, tinggi `0,78 m`, ukuran `2,0 m × 1,2 m` di `(3.0, 0, -0.4)`) beralas kain lipat (`fabric`, `color.prop.clothAccent`):
  - Pada `S02a`: peta Pulau Sumatra–Sumatera Barat dengan jalur Sungai Batang Bayang dan pin `Bayang Utara, Pesisir Selatan` (`affineTo`).
  - Pada `S04a`: peraga analogi `Tali Ranting Hidup` di atas meja kayu — dua ranting hidup berdaun saling terlilit lalu perlahan menebal seperti tambang alami.
- **Penampang 3D dua akar beringin hidup (`S04c`):** Dua batang silinder akar hidup (`rootLivingLight`/`rootLivingMid`) di ruang bedah biru analitis berpusat di `(0, 3.6, 0)` saling menekan; kulit tipis terbuka di titik kontak, cincin kambium (`cambiumGlow`) menyatu alami (*inosculation*), dan butiran nutrisi (`nutrientGreen`) mengalir dari kedua pohon induk sambil mempertebal diameter akar (`Inosculation · Ficus`, `affineTo`).

---

## Ringkasan 5 Adegan & 12 Shot `pov-3d` (Estimasi 53,9 dtk / 1.617 frame @ 30fps — Maksimal 60 dtk)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) pada tahap produksi suara sebelum Gate 5. Semua 12 shot mematuhi batas `check-camera-plan.mjs` (pitch `<= 70°`, setiap potong mengubah minimal 2 dari tinggi/sudut/jarak, roll `<= 3,0°`, drift `<= 3,8`).

| Scene | Beat | Est. Waktu (dtk) | Est. Frame | Archetype | Shot `pov-3d` | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Hook_AkarMakinTebal` | 1 | 0,0–7,3 | 0–219 | `establishing-shot` | `S01a` (OTS tebing Batang Bayang menghadap jembatan akar), `S01b` (dekat perbandingan `Kayu Lapuk` vs `Akar Hidup`) | `day` / `aha` (`warm`→`night`) |
| `S02_Skala_BayangUtara` | 2 | 7,3–16,8 | 219–504 | `close-up-detail` | `S02a` (dekat meja peta `Bayang Utara, Pesisir Selatan`), `S02b` (lebar lembah bentang `~25 m` & tinggi `~10 m`) | `day` (`warm`) |
| `S03_Ancaman_Banjir1890` | 3 | 16,8–25,4 | 504–762 | `comparison` | `S03a` (banjir `~1890` menyapu `Titian Bambu Hanyut`), `S03b` (tebing terputus bersama `Warga 1890` & `Anak Mengaji`) | `tension` (`night`) |
| `S04_Rahasia_PakiahSokanInosculation` | 4 | 25,4–41,7 | 762–1251 | `cutaway` | `S04a` (meja analogi `Tali Ranting Hidup`), `S04b` (`Pakiah Sokan` melilit akar di bambu `1890–1916`), `S04c` (makro 3D penyatuan kambium `Inosculation · Ficus`), `S04d` (anyaman akar menebal menahan beban + kartu sumber) | `aha` (`night`) |
| `S05_Warisan_TitianAka` | 5 | 41,7–53,9 | 1251–1617 | `establishing-shot` | `S05a` (sedang mulut dek senja, `Titian Aka · Sejak 1916` & kawat pengaman), `S05b` (lebar tarik mundur senja emas & siluet `Jembatan Permanen`) | `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Hook_AkarMakinTebal` (Beat 1 — Inversion Hook)
- **Frame range:** `0–219` (est. 7,3 dtk; 17 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:batang-bayang-root-bridge-3d`, `new:wood-rot-vs-living-root-3d`, `kit:Person(modern-visitor)`
- **Cerita terbaca tanpa suara:** Di tepi tebing Sungai Batang Bayang, seorang pengunjung menghadap jembatan gantung dari anyaman akar dua pohon beringin raksasa di atas arus sungai deras (`S01a`), lalu kamera memotong dekat membandingkan balok `Kayu Lapuk` yang retak rapuh dengan lilitan `Akar Hidup` yang menebal segar (`S01b`).
- **Composition intent:** Membalik asumsi umum dalam 3 detik pertama: jembatan dari akar pohon hidup justru menebal saat kayu biasa membusuk. `CoverBadge` `THE ARCHITALES` dan judul cover tampil sejak frame 0.
- **Focal point:** Punggung `Pengunjung` (`1,72 m`) menghadap mulut anyaman akar di atas Sungai Batang Bayang (`S01a`), lalu perbandingan berdampingan `Kayu Lapuk` vs `Akar Hidup` di pangkal jembatan (`S01b`).
- **Environment and subject arrangement:** Set A (`batang-bayang-root-bridge`). Di `S01a`, kamera berdiri 3/4 di atas tebing (`y = 11,4 → 11,6 m`) menampilkan batu tebing (`stone`), jalur setapak (`patches`), rumput (`GrassTuft`), patok kayu (`wood`), kain alas bakul (`fabric`), `Pengunjung`, jembatan akar membentang di atas Batang Bayang, dua pohon beringin induk (`bark` + `Foliage`), label `Sungai Batang Bayang`, dan langit `daySky`. Potong ke `S01b` dekat pangkal tebing (`y = 12,2 → 11,7 m`) membandingkan tiang kayu mati yang retak lapuk dengan sulur akar beringin yang menebal berkilau nutrisi (`affineTo`).
- **Lighting & ambient:** Mood `day` pada `S01a` (`warm`) beralih ke sorot analitis (`aha`) pada `S01b`; motivated lights: cahaya matahari siang lembah tropis (`bayang-day-sun`) + pendar segar pada lilitan akar hidup (`living-root-glow`); `lightBeat` `sweep` pada f=117 saat memotong ke perbandingan kayu lapuk vs akar hidup; ambient: awan bergeser di `daySky`, arus dan buih Sungai Batang Bayang, dedaunan beringin bergoyang lembut.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `puppet-sway`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S01a` (`0–117`, OTS 3/4 di tepi tebing menghadap Jembatan Akar di atas Batang Bayang): `keys: [{ at: 0, pos: [-6.4, 11.4, -18.5], target: [0.5, 10.6, 6.0], ease: "glide" }, { at: 117, pos: [-4.6, 11.6, -14.2], target: [0.5, 10.8, 7.5], ease: "settle" }]`, `drift: 2.0`, `focus: 24`, `dof: 0.16`.
  2. `S01b` (`117–219`, dekat 3/4 perbandingan `Kayu Lapuk` vs `Akar Hidup`, mengubah tinggi +0,6 m, sudut ~48°, jarak 4,1x): `keys: [{ at: 117, pos: [3.2, 12.2, -9.8], target: [0.0, 10.8, -5.5], ease: "glide" }, { at: 219, pos: [2.4, 11.7, -8.6], target: [0.0, 10.8, -5.5], ease: "settle" }]`, `drift: 1.6`, `focus: 5.2`, `dof: 0.24`.
- **focusPulls:** none
- **Transition:** Potong bersih pada ketukan beat minus 4 frame menuju meja peta Sumatera Barat S02 (`reason`: peralihan dari paradoks hook ke lokasi geografis dan skala nyata jembatan).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 02: `S02_Skala_BayangUtara` (Beat 2 — Peta Pesisir Selatan & Skala ~25 m × ~10 m)
- **Frame range:** `219–504` (est. 9,5 dtk; 22 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:sumbar-bayang-map-table-3d`, `new:valley-bridge-scale-25m-3d`, `kit:Person(modern-visitor)`
- **Cerita terbaca tanpa suara:** Di atas meja kayu berpetakan Pulau Sumatra dan Sumatera Barat, pin menyala di `Bayang Utara, Pesisir Selatan` (`S02a`), lalu kamera memotong lebar ke sisi lembah Sungai Batang Bayang menampilkan bentangan penuh jembatan `~25 m` dengan `Pengunjung` (`1,72 m`) di tengah titian dan garis tinggi `~10 m` turun ke permukaan sungai (`S02b`).
- **Composition intent:** Menunjukkan lokasi geografis jembatan di Sumatera Barat secara seketika, lalu memberi rasa tinggi dan bentangan nyata dengan membandingkan manusia `1,72 m` terhadap panjang `~25 m` dan ketinggian `~10 m`.
- **Focal point:** Peta Sumatera Barat + pin `Bayang Utara, Pesisir Selatan` rata di meja kayu (`S02a`), lalu bentang penuh anyaman akar `~25 m` dan garis tinggi `~10 m` di atas Sungai Batang Bayang (`S02b`).
- **Environment and subject arrangement:** Set B (`sumbar-map-and-botany-lab`) di `S02a` dan Set A (`batang-bayang-root-bridge`) di `S02b`. Di `S02a`, kamera 3/4 mendekat ke meja kayu (`y = 0,78 m`, pitch `-25°`) beralas kain (`fabric`) di ruang berdinding plester (`plaster`); peta Sumatera Barat menampilkan garis pantai barat dan aliran sungai bersama pin `Bayang Utara, Pesisir Selatan` (`affineTo`). Potong ke `S02b` lebar sisi lembah (`y = 8,2 → 8,8 m`) di bawah `daySky` cerah: mistar panjang `~25 m` membentang dari pohon beringin tebing kiri ke tebing kanan, `Pengunjung` (`1,72 m`) berdiri di tengah titian, dan garis ukur vertikal `~10 m` turun tepat ke riak permukaan sungai.
- **Lighting & ambient:** Mood `day` (`warm`) pada kedua shot; motivated lights: cahaya jendela ruang peta (`map-window-light`) + pantulan matahari siang di Sungai Batang Bayang (`valley-river-sun`); `lightBeat` `pulse` pada f=274 saat pin `Bayang Utara, Pesisir Selatan` terkunci; ambient: cincin lokasi peta berdenyut, debu tipis di cahaya jendela, awan `daySky`, riak arus sungai dan kanopi beringin bergoyang.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S02a` (`219–354`, 3/4 dekat meja peta Sumatera Barat, mengubah tinggi -9,65 m, sudut ~85°, jarak 1,5x): `keys: [{ at: 219, pos: [1.1, 2.05, -2.5], target: [3.0, 0.78, -0.4], ease: "glide" }, { at: 354, pos: [1.55, 1.82, -2.0], target: [3.0, 0.78, -0.4], ease: "settle" }]`, `drift: 1.5`, `focus: 2.9`, `dof: 0.28`.
  2. `S02b` (`354–504`, lebar sisi lembah bentang `~25 m` & tinggi `~10 m`, mengubah tinggi +6,38 m, sudut ~75°, jarak 12,8x): `keys: [{ at: 354, pos: [22.0, 8.2, -18.5], target: [0.0, 6.2, 1.0], ease: "glide" }, { at: 504, pos: [17.5, 8.8, -14.2], target: [0.0, 6.5, 1.5], ease: "settle" }]`, `drift: 2.0`, `focus: 28`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Crossfade 12 frame menuju hujan deras banjir 1890 S03 (`reason`: lompatan mundur waktu dari kondisi modern ke tahun 1890 saat banjir menyapu titian bambu lama).
- **tokenOverrides:** `lightStates.warm`

---

### Scene 03: `S03_Ancaman_Banjir1890` (Beat 3 — Banjir Deras 1890 & Kampung Terputus)
- **Frame range:** `504–762` (est. 8,6 dtk; 20 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `new:batang-bayang-flood-1890-3d`, `new:broken-bamboo-bridge-3d`, `kit:Person(minang-harian-1900)`
- **Cerita terbaca tanpa suara:** Di bawah hujan deras tahun `~1890`, luapan banjir cokelat menghantam dan mematahkan `Titian Bambu Hanyut` di Sungai Batang Bayang (`S03a`), lalu di pinggir tebing yang terputus, `Warga 1890` dan `Anak Mengaji` berpakaian harian Minangkabau berhenti menatap sungai deras yang memisahkan kampung mereka (`S03b`).
- **Composition intent:** Membangun urgensi nyata mengapa warga membutuhkan jembatan yang tidak hanyut atau lapuk: sungai berarus ganas memutus akses warga dan anak mengaji setiap kali banjir datang.
- **Focal point:** Titian bambu yang patah terbawa gelombang banjir cokelat beserta papan `~1890` (`S03a`), lalu `Warga 1890` dan `Anak Mengaji` terhenti di bibir tebing terputus (`S03b`).
- **Environment and subject arrangement:** Set A (`batang-bayang-root-bridge`) dalam era `~1890` suasana hujan tegang (`tension`). Di `S03a`, kamera sedang 3/4 (`y = 5,2 → 4,7 m`, roll `-2,4° → 1,8°`) menghadap arus banjir kecokelatan yang meluap menghantam titian bambu tradisional hingga terbelah hanyut, dilengkapi papan `~1890` dan rambu `Titian Bambu Hanyut` (`affineTo`). Potong ke `S03b` dekat-sedang 3/4 di atas tebing (`y = 11,3 → 11,5 m`, Dutch roll `-3,0° → 2,4°`): `Warga 1890` (`minang-harian-1900`, `1,70 m`) dan `Anak Mengaji` (`minang-harian-1900`, `1,28 m`) berhenti di dekat sisa pasak bambu yang putus, memandang ke tebing seberang di seberang jurang hujan.
- **Lighting & ambient:** Mood `tension` (`night`); motivated lights: langit mendung badai lembah (`storm-valley-sky`) + kilat dingin menyambar saat bambu patah (`flood-lightning-flash`); `lightBeat` `flash` biru-kelabu pada f=582 tepat saat titian bambu patah dihantam banjir; ambient: hujan miring deras, gelombang banjir dan buih cokelat, patahan bambu hanyut mengikuti arus, getaran kamera genggam (`drift: 3,8`).
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `pulse-ripple`, `kinetic-whip`, `spring-pop`
- **Shots (`pov-3d`, frame absolut):**
  1. `S03a` (`504–636`, sedang 3/4 banjir deras `~1890` menyapu titian bambu, mengubah tinggi -3,6 m, sudut ~92°, jarak 1,35x): `keys: [{ at: 504, pos: [-11.0, 5.2, -12.0], target: [0.0, 3.2, 1.5], roll: -2.4, ease: "glide" }, { at: 636, pos: [-8.6, 4.7, -9.2], target: [0.0, 3.0, 2.2], roll: 1.8, ease: "snap" }]`, `drift: 3.6`, `focus: 17`, `dof: 0.16`.
  2. `S03b` (`636–762`, dekat-sedang 3/4 `Warga 1890` & `Anak Mengaji` di tebing terputus, mengubah tinggi +6,6 m, sudut ~58°, jarak 1,57x): `keys: [{ at: 636, pos: [4.8, 11.3, -19.2], target: [-0.8, 10.9, -12.2], roll: -3.0, ease: "glide" }, { at: 762, pos: [3.6, 11.5, -17.2], target: [-0.8, 10.9, -12.2], roll: 2.4, ease: "snap" }]`, `drift: 3.8`, `focus: 8.5`, `dof: 0.22`.
- **focusPulls:** none
- **Transition:** Kit transition **`iris`** (`origin: [0.50, 0.48]`, 18 frame) terbuka dari pangkal pohon beringin di tepi tebing menuju meja peraga analogi tali ranting hidup dan rahasia teknik Pakiah Sokan pada S04.
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Rahasia_PakiahSokanInosculation` (Beat 4 — Analogi Tali Ranting, Perajutan 26 Tahun & Inosculation)
- **Frame range:** `762–1251` (est. 16,3 dtk; 38 kata)
- **archetypeId:** `cutaway` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `flow-arrow-connector`, `product-ui-panel`, `new:living-branch-rope-analogy-3d`, `new:pakiah-sokan-root-weaving-3d`, `new:ficus-inosculation-cutaway-3d`, `new:living-root-load-check-3d`, `new:source-card-mini`, `kit:Person(minang-ulama-1900)`
- **Cerita terbaca tanpa suara:** Di meja kayu peraga, dua ranting hidup saling melilit dan menebal seperti tambang (`Tali Ranting Hidup`, `S04a`), lalu di tepi tebing `Pakiah Sokan` (`NameTag` `Pakiah Sokan`, kostum `minang-ulama-1900`) melilitkan sulur akar dua beringin pada bilah bambu sambil penanda waktu berputar `1890–1916 · 26 Tahun` (`S04b`), potongan 3D dua akar memperlihatkan aliran nutrisi hijau-emas dan penyatuan cincin kambium (`Inosculation · Ficus`, `S04c`), dan sudut tinggi menunjukkan anyaman akar tebal menahan panah beban stabil bersama kartu sumber (`Pemkab Pesisir Selatan; Scientific Reports 2019`, `S04d`).
- **Composition intent:** Menjelaskan bioteknik tradisional secara jernih dalam 4 potongan 3D mengikuti urutan kalimat naskah: analogi sehari-hari (`S04a`), kerja sabar 26 tahun Pakiah Sokan (`S04b`), mekanisme botani *inosculation* (`S04c`), dan bukti penebalan penahan beban (`S04d`).
- **Focal point:** Ranting hidup menebal di meja peraga (`S04a`), tangan `Pakiah Sokan` melilitkan sulur akar ke bilah bambu (`S04b`), titik temu dua silinder akar yang menyatu kambiumnya (`S04c`), serta anyaman jembatan menebal yang menahan beban dengan kartu sumber kecil (`S04d`).
- **Environment and subject arrangement:** Set B (`S04a`, `S04c`) dan Set A (`S04b`, `S04d`) dalam suasana biru analitis (`aha`).
  - `S04a` memotong 3/4 ke meja kayu (`wood`) beralas kain (`fabric`): sepasang ranting hidup berdaun hijau melilit satu sama lain dan terus membesar diameternya (`Tali Ranting Hidup`, `affineTo`).
  - `S04b` berpindah ke bibir tebing Batang Bayang: figur tanpa wajah `Pakiah Sokan` (`minang-ulama-1900`, `1,72 m`) dengan `NameTag` dunia `Pakiah Sokan` melilitkan sulur akar dua pohon beringin induk ke bilah bambu penuntun saat papan tahun berputar `1890–1916 · 26 Tahun`.
  - `S04c` menyelam makro ke penampang 3D dua akar beringin yang bersentuhan di Set B: panah aliran nutrisi (`flow-arrow-connector`, `nutrientGreen`) bergerak masuk dari dua arah, dinding kulit tipis menyatu, cincin kambium (`cambiumGlow`) bergabung menjadi satu ikatan utuh (`Inosculation · Ficus`).
  - `S04d` memotong tinggi-sedang 3/4 ke bentangan jembatan akar yang kini tebal: panah beban dari atas ditahan mantap oleh lilitan akar yang menebal, panel `product-ui-panel` menyala hijau `Daya Tarik Bertambah`, dan kartu sumber kecil (`Pemkab Pesisir Selatan; Scientific Reports 2019`) tampil rapi di luar pita caption.
- **Lighting & ambient:** Mood `aha` (`night`); motivated lights: lampu meja peraga (`botany-desk-lamp`) + sorot tebing perajutan (`weaving-cliff-spot`) + pendar hijau-emas penyatuan kambium (`cambium-fuse-glow`); `lightBeats`: `pulse` hijau-emas pada f=1075 saat dua cincin kambium menyatu alami (*inosculation*), serta `sweep` terang pada f=1195 saat indikator `Daya Tarik Bertambah` mengunci hijau; ambient: tunas daun berayun di meja peraga, sulur akar mengencang di bilah bambu, butiran nutrisi mengalir di pembuluh akar, denyut lembut indikator kekuatan.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `pulse-ripple`
- **Shots (`pov-3d`, frame absolut):**
  1. `S04a` (`762–879`, 3/4 dekat meja analogi `Tali Ranting Hidup`, mengubah tinggi -9,65 m, sudut ~85°, jarak 2,5x): `keys: [{ at: 762, pos: [1.2, 1.85, -2.5], target: [3.0, 0.88, -0.4], ease: "glide" }, { at: 879, pos: [1.55, 1.72, -2.0], target: [3.0, 0.88, -0.4], ease: "settle" }]`, `drift: 1.5`, `focus: 2.8`, `dof: 0.28`.
  2. `S04b` (`879–1014`, sedang 3/4 `Pakiah Sokan` melilitkan sulur akar pada bilah bambu `1890–1916`, mengubah tinggi +10,08 m, sudut ~40°, jarak 4,3x): `keys: [{ at: 879, pos: [-5.8, 11.8, -16.8], target: [0.4, 10.9, -9.2], ease: "glide" }, { at: 1014, pos: [-4.2, 11.4, -14.2], target: [0.4, 10.9, -9.2], ease: "settle" }]`, `drift: 1.8`, `focus: 9.5`, `dof: 0.22`.
  3. `S04c` (`1014–1137`, makro 3/4 penampang penyatuan kambium `Inosculation · Ficus`, mengubah tinggi -7,1 m, sudut ~35°, jarak 1,35x): `keys: [{ at: 1014, pos: [-3.4, 4.3, -3.8], target: [0.0, 3.6, 0.0], ease: "glide" }, { at: 1137, pos: [-2.6, 4.1, -3.0], target: [0.0, 3.6, 0.0], ease: "snap" }]`, `drift: 1.5`, `focus: 5.0`, `dof: 0.28`.
  4. `S04d` (`1137–1251`, tinggi-sedang 3/4 anyaman akar tebal menahan beban + kartu sumber, mengubah tinggi +8,1 m, sudut ~82°, jarak 5,4x): `keys: [{ at: 1137, pos: [12.0, 12.2, -16.0], target: [0.0, 9.8, 2.0], ease: "glide" }, { at: 1251, pos: [9.4, 11.8, -13.0], target: [0.0, 9.8, 2.0], ease: "snap" }]`, `drift: 1.6`, `focus: 21`, `dof: 0.18`.
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (42 frame sapuan cahaya sore keemasan, tanpa memendekkan timeline) membawa penonton ke warisan *Titian Aka* masa kini di S05.
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Warisan_TitianAka` (Beat 5 — Titian Aka Sejak 1916, Kawat Pengaman & Jembatan Permanen)
- **Frame range:** `1251–1617` (est. 12,2 dtk termasuk buffer penutup 24 frame; 27 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:golden-hour-titian-aka-3d`, `new:heritage-and-permanent-bridge-badges-3d`, `kit:Person(modern-visitor)`
- **Cerita terbaca tanpa suara:** Bermandikan cahaya sore keemasan, seorang pengunjung berdiri di mulut *Titian Aka* yang kini dilengkapi papan pijakan rapi dan kawat pengaman baja di samping papan `Titian Aka · Sejak 1916` dan lencana `>100 Tahun · Warisan Budaya` (`S05a`), lalu kamera menarik mundur lebar memperlihatkan jembatan akar tua berdiri anggun di atas Batang Bayang dengan siluet `Jembatan Permanen` melayani arus harian di kejauhan (`S05b`).
- **Composition intent:** Menutup kisah secara jujur dan hangat — menghargai ketahanan lebih dari seabad tanpa menutupi perkuatan kawat pengaman dan kehadiran jembatan permanen — lalu berhenti tenang pada gambar payoff tanpa outro atau ajakan follow.
- **Focal point:** `Pengunjung` di mulut *Titian Aka* dengan detail kawat pengaman dan papan `Titian Aka · Sejak 1916` (`S05a`), lalu panorama sore keemasan *Titian Aka* dan siluet `Jembatan Permanen` di lembah Batang Bayang (`S05b`).
- **Environment and subject arrangement:** Kembali ke Set A (`batang-bayang-root-bridge`) dalam state `gold`. `S05a` membingkai sedang mulut jembatan (`patches`, `stone`, `wood`, `fabric`) dengan `Pengunjung` (menoleh halus via `faceTurn` 14 frame), papan pijakan kayu, kawat penyangga baja (`steelCable`), papan `Titian Aka · Sejak 1916`, dan lencana `>100 Tahun · Warisan Budaya` (`affineTo`). Potong ke `S05b` lebar tinggi (`pos: [16.5, 12.4, -28.0] → [23.8, 14.7, -39.6]`) menarik mundur halus membuka keseluruhan bentangan *Titian Aka* di antara dua beringin raksasa dengan siluet `Jembatan Permanen` modern di latar kejauhan hingga akhir buffer penutup 24 frame.
- **Lighting & ambient:** Mood `gold` (`gold`); motivated lights: sinar matahari sore miring menembus kanopi beringin (`bayang-sunset-sun`) + kilau pantulan emas di riak Sungai Batang Bayang (`river-gold-sheen`); `lightBeat` `pulse` bloom emas hangat pada f=1524 saat tarik mundur melambat; ambient: partikel debu sore keemasan, daun beringin bergoyang lembut, kilau emas di arus sungai bawah.
- **cameraPreset:** `none (pov-3d)`
- **objectMotionPresets:** `staggered-cascade`, `spring-pop`, `puppet-sway`
- **Shots (`pov-3d`, frame absolut):**
  1. `S05a` (`1251–1437`, sedang 3/4 mulut *Titian Aka* senja bersama `Pengunjung`, kawat pengaman & papan `Sejak 1916`, mengubah tinggi -0,4 m, sudut ~62°, jarak 1,33x): `keys: [{ at: 1251, pos: [-4.6, 11.4, -14.8], target: [0.6, 10.9, -2.5], ease: "glide" }, { at: 1437, pos: [-3.5, 11.6, -12.0], target: [0.6, 10.9, -2.5], ease: "settle" }]`, `drift: 1.5`, `focus: 13`, `dof: 0.22`.
  2. `S05b` (`1437–1617`, lebar tarik mundur senja emas *Titian Aka* & `Jembatan Permanen` termasuk 24 frame buffer akhir, mengubah tinggi +0,8 m, sudut ~58°, jarak 3,65x): `keys: [{ at: 1437, pos: [16.5, 12.4, -28.0], target: [0.0, 8.6, 6.0], ease: "glide" }, { at: 1593, pos: [23.0, 14.4, -38.5], target: [0.0, 8.8, 8.0], ease: "settle" }, { at: 1617, pos: [23.8, 14.7, -39.6], target: [0.0, 8.8, 8.4], ease: "glide" }]`, `drift: 1.5`, `focus: 42`, `dof: 0.14`.
- **focusPulls:** none
- **Transition:** Tidak ada (tahan tenang pada gambar payoff sampai akhir buffer 24 frame; tanpa outro).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit

Setiap pasangan adegan berurutan mengubah minimal 2 dimensi komposisi dan sudut ruang 3D:
1. **S01 -> S02:** Skala & ruang (OTS tepi tebing menghadap jembatan akar + dekat perbandingan `Kayu Lapuk` vs `Akar Hidup` -> dekat miring ke bawah pada meja peta Sumatera Barat, lalu melebar sisi lembah menampilkan bentang penuh `~25 m` & tinggi `~10 m`).
2. **S02 -> S03:** Cahaya & era (siang cerah lembah masa kini -> hujan badai `tension` era `~1890` dengan Dutch roll `-2,4° → 1,8°` saat banjir menghantam titian bambu, lalu sudut tebing terputus bersama `Warga 1890` dan `Anak Mengaji`).
3. **S03 -> S04:** Suasana & framing (gelap tebing terputus -> kit transition `iris` menuju biru analitis `aha` yang bergerak dari meja analogi `Tali Ranting Hidup`, ke tepi tebing tempat `Pakiah Sokan` melilitkan sulur akar selama 26 tahun, menyelam makro ke penampang `Inosculation · Ficus`, hingga sudut tinggi melihat anyaman tebal menahan beban).
4. **S04 -> S05:** Cahaya & jarak (bedah analitis biru akar hidup -> kit transition `light-leak` emas menuju mulut *Titian Aka* masa kini bersama pengunjung dan kawat pengaman, lalu tarik mundur lebar panorama senja emas bersama siluet `Jembatan Permanen`).

---

## Texture Plan (`Texture.tsx` + `texTf` untuk Gate 5 `production-spec.json`)
Mengikuti `style-direction.md` & `channel-defaults.json` (`motion-kit/cinema/Texture.tsx`, `paper: 0.4`, `line: 0.32`; setiap `TexOver` 3D memakai `tf={texTf(cs, worldPts)}`):
1. `map-room-walls-and-river-cliffs` (`wall`, S01–S05): `["plaster", "stone"]`
2. `cliff-paths-and-riverbank-sand` (`floor`, S01–S05): `["patches", "sand"]`
3. `map-desk-planks-and-banyan-bark` (`wood`, S01, S02, S04, S05): `["wood", "woodV", "bark"]`
4. `desk-cloth-and-village-basket-cloth` (`fabric`, S01, S02, S04, S05): `["fabric"]`
5. `tropical-banyan-canopy-and-ferns` (S01, S02, S03, S05): `["leaf", "grass"]`

**Bebas tekstur:** `NarrationCaptions`, `CoverBadge`, peta Sumatera Barat, semua angka/teks pada papan, kartu, dan `NameTag` (`Pakiah Sokan`, `~25 m`, `~10 m`, `~1890`, `1890–1916 · 26 Tahun`, `Inosculation · Ficus`, `Titian Aka · Sejak 1916`, `>100 Tahun`), kartu sumber kecil, panah beban & titik nutrisi, serta seluruh figur `Person` (`Pengunjung`, `Warga 1890`, `Anak Mengaji`, `Pakiah Sokan`).

---

## Audio Plan (Target ~1,93 dtk/cue, 28 cue pada ~53,9 dtk)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), naik di titik balik (S04) dan payoff (S05). SFX di tiap aksi fisik, semua dibuat lokal via generator SFX (`sfxlib.py`).
- **Narasi:** Satu trek utuh Edge-TTS `id-ID-ArdiNeural`, buffer akhir 24 frame pada gambar payoff.
- **Planned cues (28 cue lintas 5 adegan, mengikuti rentang volume `channel-defaults.json`):**
  - **S01 (4 cue):** `river-valley-loop` gemuruh halus Sungai Batang Bayang dan angin lembah (loop `0.05`, f=0), `canopy-rustle` desir daun beringin ditiup angin (movement `0.15`, f=36), `whoosh-detail` potong dekat ke perbandingan kayu vs akar (movement `0.16`, f=117), `wood-crack-contrast` derak kayu lapuk disusul bunyi segar akar hidup (accent `0.30`, f=165).
  - **S02 (5 cue):** `whoosh` potong ke meja peta Sumatera Barat (movement `0.16`, f=221), `ping` pin `Bayang Utara, Pesisir Selatan` terkunci (accent `0.30`, f=274), `whoosh` potong lebar ke sisi lembah `~25 m` (movement `0.17`, f=356), `ruler-sweep` mistar bentang `~25 m` membentang antar-tebing (movement `0.15`, f=408), `height-drop-chime` garis tinggi `~10 m` menyentuh air (accent `0.29`, f=458).
  - **S03 (5 cue):** `flood-rain-loop` hujan deras dan luapan banjir Batang Bayang (loop `0.08`, f=506), `year-stamp-tap` papan `~1890` muncul (accent `0.27`, f=534), `bamboo-snap-crash` titian bambu patah dihantam arus (accent `0.34`, f=582), `whoosh` potong ke bibir tebing terputus (movement `0.17`, f=638), `thunder-distant-low` guruh rendah di atas jurang terputus (movement `0.18`, f=696).
  - **S04 (9 cue):** `iris-whoosh` masuk meja peraga `Tali Ranting Hidup` (movement `0.16`, f=766), `branch-twine-creak` ranting hidup saling melilit dan menebal (movement `0.15`, f=820), `whoosh-cliff` potong ke tebing tempat `Pakiah Sokan` merajut akar (movement `0.17`, f=881), `vine-wrap-rustle` gesekan sulur akar dililitkan pada bilah bambu (movement `0.16`, f=930), `years-tick-chime` penanda waktu `1890–1916 · 26 Tahun` berputar (accent `0.28`, f=974), `whoosh-macro` menyelam ke penampang 3D `Inosculation · Ficus` (movement `0.17`, f=1016), `cambium-fuse-glow` pendar halus saat dua cincin kambium menyatu alami (accent `0.33`, f=1075), `whoosh-up` potong ke sudut tinggi jembatan akar tebal (movement `0.16`, f=1139), `load-hold-ding` indikator `Daya Tarik Bertambah` menyala hijau stabil (accent `0.34`, f=1195).
  - **S05 (5 cue):** `light-leak-swell` sapuan cahaya sore keemasan (movement `0.17`, f=1253), `valley-calm-loop` riak sungai tenang dan angin sore lembah (loop `0.04`, f=1292), `wood-step-gentle` langkah pelan pengunjung di atas papan titian (movement `0.14`, f=1344), `heritage-chime` papan `Titian Aka · Sejak 1916` & `>100 Tahun` tampil (accent `0.30`, f=1388), `warm-land-swell` tarik mundur lebar dan bloom emas pada payoff (movement `0.17`, f=1524).

---

## Motion & Timing
- **Frame rate:** `30 fps`
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.*`, `motion.duration.*`, `motion.transition.overlapFrames: 20`).
- **Safe zones:** Dibaca dari `.motion/creative-brief.md` (`top >= 220px`, `bottom >= 320px`, `side >= 40px`).

## Sign-Off
- **Status:** APPROVED (Gate 4)
- **Date:** 2026-12-31
