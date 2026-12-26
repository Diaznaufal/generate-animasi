# Storyboard: Lampu Bengkel Malam — Satu Bohlam Kuning di Pinggir Jalan Sepi

## Project Style Contract
- **Preset ID:** `faceless-2d-cutout` (renderer yang dipakai: `svg` dan `html-css`; tanpa Three.js)
- **Staging:** `pov-3d` (`motion-kit/pov/` + `motion-kit/cinema/Cinema.tsx`, `Texture.tsx`, `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`)
- **Resolved direction:** `.motion/style-direction.md` (APPROVED Gate 3)
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** (1) panggung `pov-3d` ruang nyata dengan kamera tiga perempat menggantikan 2D datar kabin mobil di `_look-reference`, (2) tekstur buku cerita `storybook-paper` menempel pada bidang ruang 3D lewat `texTf`, (3) satu bohlam kuning sebagai poros cahaya dan emosi (`day` -> `night` -> `cold`/`tension` -> `gold`), (4) dunia bengkel tambal ban Indonesia dan properti taktil (bak air, ban dalam, sakelar, tagihan listrik, kartu `12 TAHUN`, termos bubur, bangku kayu).
- **Safe zones & caption band (`1080x1920`, 9:16):** Top margin `>= 220px` (zona `CoverBadge` `NEGERI DONGENG` dan judul cover dari frame 0), bottom margin `>= 320px`, side margin `>= 40px`. Pita caption (`NarrationCaptions`, 1–2 kata) berpusat di `y ≈ 1344`. Subjek utama dijaga pada `y 260–1220` agar tidak bertabrakan dengan badge atas atau caption.
- **Stand-in, label dunia, dan pakaian:**
  - Semua tokoh memakai rig faceless `Person` (`actor()` dengan gambar tampak depan, samping, dan belakang; putaran tubuh memakai `faceTurn()` minimal 8 frame) dalam pakaian harian dan pakaian kerja Indonesia masa kini (disetujui pada Gate 3).
  - Tidak ada tokoh sejarah atau stand-in abstrak yang butuh `NameTag`; peran tiap tokoh terbaca jelas dari lokasi, pakaian kerja, motor, termos bubur, dan kantong obat.
  - Teks/angka pada benda fisik 3D (`17.00`, `01.00`, lembar tagihan listrik, papan tambal ban) dipetakan ke bidang permukaannya lewat `affineTo`. Kartu lompatan waktu `12 TAHUN` dan penanda `3 MALAM` tampil bersih bebas tekstur di zona atas-tengah.

---

## Peta Ruang 3D (`pov-3d`, satuan meter — `x` sepanjang jalan, `y` ke atas, `z` melintang jalan)

- **Set A — Ruas Jalan Raya & Dua Bengkel Berhadapan (S01, S02, S03, S05.1, S05.3, S07):**
  - Teras bengkel Pak Wawan: `x: -3.2 .. 3.2 m`, `z: -3.2 .. -0.4 m`, lantai semen `y = 0.08 m`, atap seng miring `y = 2.55 m` (depan) ke `3.05 m` (belakang).
  - Dinding belakang plester (`z = -3.2 m`): pintu kayu ke ruang dalam `(-0.2, 0..2.05, -3.2)`, jam dinding `(0.65, 1.95, -3.15)`, sakelar dinding `(1.25, 1.32, -3.15)`.
  - Perabot & sumber cahaya: bohlam kuning gantung `(0.0, 2.38, -1.65)`, bangku kayu panjang `(-1.4..0.4, seat y = 0.45 m, z = -2.2)`, bak air karet hitam `(1.15, h = 0.42 m, z = -1.35)`, kompresor tua `(-2.35, h = 0.65 m, z = -2.35)`, meja sudut `(1.85, h = 0.76 m, z = -2.45)`.
  - Jalan raya aspal `z: 0.0 .. 7.6 m`; bengkel seberang jalan `x: -3.0 .. 3.0 m`, `z: 8.4 .. 11.4 m` dengan pintu besi lipat di `z = 8.4 m` (`y: 0..2.4 m`) dan pepohonan belakang `z = 12..18 m`.
- **Set B — Sudut Hujan & Meja Sakelar (S04, bagian kanan Set A):**
  - Memakai koordinat teras kanan (`x: 0.2 .. 3.2 m`, `z: -3.2 .. 1.0 m`): meja kayu `y = 0.76 m` dengan tagihan listrik dan gelas teh dingin di `(1.85, 0.76, -2.45)`, jam dinding `01.00` di `(0.65, 1.95, -3.15)`, sakelar dinding di `(1.25, 1.32, -3.15)`, tirai hujan di tepi atap `z = -0.35 m`.
- **Set C — Ruang Dalam Rumah Bengkel & Pintu Teras (S05.2, S06):**
  - Ruang dalam `x: -2.8 .. 2.8 m`, `z: -6.8 .. -3.2 m`, plafon `y = 2.85 m`, dinding plester, tirai kain pemisah di `x = -1.6 m`, jendela kayu di `(1.6, 1.1..2.0, -3.2)`, pintu kayu ke teras di `(-0.2, 0..2.05, -3.2)`.
  - Dipan kayu Pak Wawan di `(-1.15, mattress y = 0.62 m, z = -5.2)` (`legs={false}` di bawah selimut, anchor `0.62 - hipAt(1)`), meja kayu dalam di `(1.15, h = 0.76 m, z = -4.6)`.

---

## Ringkasan 7 Adegan (Estimasi 79,0 dtk / 2370 frame @ 30fps)

Frame pasti akan dikalibrasi ulang dari durasi audio Edge-TTS nyata (`id-ID-ArdiNeural`) dan pemetaan kata sebelum Gate 5.

| Scene | Babak | Est. Waktu (dtk) | Est. Frame | Archetype | Shots | Mood / LightState |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `S01_Kontras_Dua_Bengkel` | 1 | 0,0–10,0 | 0–300 | `comparison` | 2 | `day` -> `night` (`warm` -> `night`) |
| `S02_Rutinitas_Sepi` | 2a | 10,0–20,0 | 300–600 | `establishing-shot` | 2 | `night` (`night`) |
| `S03_Menolong_Malam` | 2b | 20,0–31,5 | 600–945 | `close-up-detail` | 3 | `night` -> `aha` (`night`) |
| `S04_Keraguan_Hujan` | 3 | 31,5–46,0 | 945–1380 | `close-up-detail` | 2 | `cold` -> `tension` (`night`) |
| `S05_Lompatan_12_Tahun` | 4 | 46,0–57,5 | 1380–1725 | `kinetic-interlude` | 3 | `cold` -> `night` (`night`) |
| `S06_Ketukan_Pagi` | 5a | 57,5–68,0 | 1725–2040 | `split-screen` | 2 | `day` -> `gold` (`warm` -> `gold`) |
| `S07_Lampu_Menyala_Lagi` | 5b | 68,0–79,0 | 2040–2370 | `establishing-shot` | 2 | `gold` (`gold`) |

---

## Scene Breakdown

### Scene 01: `S01_Kontras_Dua_Bengkel` (Babak 1 — Kontras & Lompatan Waktu)
- **Frame range:** `0–300` (est. 10,0 dtk; 27 kata)
- **archetypeId:** `comparison` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `building-shell-basic`, `new:workshop-roadside-3d`, `new:folding-iron-gate`, `new:hanging-bulb-glow`, `kit:Person(pak-wawan)`, `kit:Person(opposite-owner)`
- **Cerita terbaca tanpa suara:** Saat senja pukul `17.00`, pemilik bengkel seberang menurunkan pintu besi hingga gelap, sementara di sisi seberang jalan Pak Wawan menyalakan satu bohlam kuning di teras bengkelnya saat malam turun.
- **Composition intent:** Memperkenalkan kontras dua bengkel secara spasial di dunia 3D; `CoverBadge` `NEGERI DONGENG` dan judul cover tampil sejak frame 0 tanpa menghalangi tokoh.
- **Focal point:** Pintu besi bengkel seberang yang ditutup (Shot 1), lalu bohlam kuning menyala di atas Pak Wawan di teras bengkelnya (Shot 2).
- **Environment and subject arrangement:** Set A. Shot 1 memakai `daySky` senja hangat di atas jalan raya saat pemilik bengkel seberang menurunkan gerendel pintu besi (`17.00`). Shot 2 memotong ke seberang jalan saat langit menjadi biru malam (`night`), menampilkan teras Pak Wawan yang terang oleh satu bohlam kuning gantung.
- **cameraPreset:** none (`pov-3d`, world shots)
- **objectMotionPresets:** `puppet-sway`, `spring-pop`
- **Shots (`pov-3d`, koordinat meter, `drift: 2`):**
  1. **Shot 1 (`0–145`):** Wide 3/4 dari pinggir jalan menghadap bengkel seberang (`z=8.4`) saat pintu besi tertutup rapat pada `17.00`.
     - `keys`: `[{ at: 0, pos: [-4.2, 1.75, 2.2], target: [0.0, 1.35, 8.4], ease: "glide", roll: 0 }, { at: 90, pos: [-3.4, 1.65, 3.0], target: [0.2, 1.30, 8.4], ease: "settle", roll: 0 }, { at: 145, pos: [-3.1, 1.62, 3.2], target: [0.3, 1.28, 8.4], ease: "glide", roll: 0 }]`
  2. **Shot 2 (`145–300`):** Sudut rendah 3/4 dari seberang aspal menghadap teras Pak Wawan (`z=-1.8`) saat bohlam kuning menyala (`snap` di f=55).
     - `keys`: `[{ at: 0, pos: [3.6, 1.05, 3.8], target: [-0.2, 1.45, -1.8], ease: "glide", roll: 0 }, { at: 55, pos: [2.8, 1.18, 2.6], target: [-0.2, 1.40, -1.8], ease: "snap", roll: 0 }, { at: 155, pos: [2.1, 1.25, 1.6], target: [-0.2, 1.35, -1.8], ease: "settle", roll: 0 }]`
- **Lighting & ambient:** Mood `day` (Shot 1) -> `night` (Shot 2); motivated lights: matahari senja rendah + bohlam kuning teras `(0, 2.38, -1.65)`; `lightBeat` pulse hangat saat bohlam menyala (f=200); ambient: awan senja bergerak, daun pohon seberang bergoyang, debu halus di kerucut lampu.
- **focusPulls:** none
- **Transition:** Hard cut bersih ke sudut dalam teras S02 (`reason`: pergeseran dari perbandingan dua bengkel menuju rutinitas malam Pak Wawan).
- **tokenOverrides:** `lightStates.warm` (Shot 1) -> `lightStates.night` (Shot 2)

---

### Scene 02: `S02_Rutinitas_Sepi` (Babak 2a — Rutinitas Malam & Jalan Sepi)
- **Frame range:** `300–600` (est. 10,0 dtk; 27 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `new:workshop-roadside-3d`, `new:water-tub-tire`, `new:wooden-bench-3d`, `new:counter-badge-3malam`, `kit:Person(pak-wawan)`
- **Cerita terbaca tanpa suara:** Pak Wawan duduk sabar di bangku kayu samping bak air hitam di bawah satu bohlam kuning, sementara aspal di depannya kosong selama `3 MALAM` tanpa satu motor pun berhenti.
- **Composition intent:** Memperlihatkan kesabaran sekaligus rasa sepi lewat kontras lingkaran kecil cahaya hangat di tengah bentangan aspal gelap yang panjang.
- **Focal point:** Pak Wawan duduk di bangku kayu (`sitFor(0.45)`) di dekat bak air hitam (Shot 1), lalu jalan raya kosong yang memanjang dengan penanda `3 MALAM` (Shot 2).
- **Environment and subject arrangement:** Set A malam hari. Pak Wawan duduk rileks mencondongkan badan sedikit ke depan di bangku kayu; bak air hitam memantulkan cahaya bohlam. Shot 2 meletakkan kamera rendah di tepi aspal basah untuk menekankan panjangnya jalan kosong yang sepi.
- **cameraPreset:** none (`pov-3d`, world shots)
- **objectMotionPresets:** `puppet-sway`, `pulse-ripple`
- **Shots (`pov-3d`, koordinat meter, `drift: 3`):**
  1. **Shot 1 (`0–150`):** Medium 3/4 di sisi kanan teras melihat Pak Wawan duduk di bangku kayu samping bak air hitam.
     - `keys`: `[{ at: 0, pos: [2.4, 1.55, -0.2], target: [-0.5, 0.95, -2.2], ease: "glide", roll: 0 }, { at: 95, pos: [1.9, 1.48, -0.5], target: [-0.4, 0.95, -2.1], ease: "settle", roll: 0 }, { at: 150, pos: [1.7, 1.45, -0.6], target: [-0.3, 0.96, -2.0], ease: "glide", roll: 0 }]`
  2. **Shot 2 (`150–300`):** Low-angle road wide shot dari bahu jalan kiri melihat jalan basah kosong dan teras kecil menyala di kanan dengan penanda `3 MALAM`.
     - `keys`: `[{ at: 0, pos: [-6.5, 0.72, 2.4], target: [0.0, 1.15, -1.4], ease: "glide", roll: 0 }, { at: 90, pos: [-5.2, 0.80, 2.1], target: [0.1, 1.12, -1.5], ease: "glide", roll: 0 }, { at: 150, pos: [-4.5, 0.85, 1.9], target: [0.2, 1.10, -1.6], ease: "settle", roll: 0 }]`
- **Lighting & ambient:** Mood `night`; motivated lights: kerucut cahaya bohlam kuning + pantulan samar di aspal basah; ambient: riak kecil di bak air, serangga/debu di sekitar bohlam, goyang napas pelan pada Pak Wawan, rumput bahu jalan tertiup angin malam.
- **focusPulls:** none
- **Transition:** Hard cut saat sorot lampu motor memecah jalan gelap menuju S03 (`reason`: kedatangan pengendara pertama memutus kesepian).
- **tokenOverrides:** `lightStates.night`

---

### Scene 03: `S03_Menolong_Malam` (Babak 2b — Menolong Pengendara & Ketimpangan)
- **Frame range:** `600–945` (est. 11,5 dtk; 31 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `new:motorcycle-flat-tire`, `new:water-tub-tire`, `new:inner-tube-bubbles`, `kit:Person(pak-wawan)`, `kit:Person(factory-worker)`, `kit:Person(night-nurse)`
- **Cerita terbaca tanpa suara:** Seorang buruh pabrik mendorong motor bocor masuk ke cahaya bengkel, Pak Wawan merendam ban dalam ke bak air hingga gelembung bocor tampak, lalu melambai tenang menolak bayaran kurang sebelum kamera melirik bengkel seberang yang gelap.
- **Composition intent:** Memperlihatkan tindakan nyata Pak Wawan bekerja di dunianya dan kehangatan gesturnya ("Sudah, pulang saja dulu.") dalam ruang 3D taktil.
- **Focal point:** Sorot lampu motor masuk dari jalan gelap (Shot 1), tangan Pak Wawan di bak air lalu lambaian tenang ke buruh pabrik (Shot 2), dan bengkel seberang yang gelap (Shot 3).
- **Environment and subject arrangement:** Set A malam hari. Shot 1 over-the-shoulder dari belakang bahu Pak Wawan (memakai gambar tampak belakang `Person`) menghadap jalan saat buruh pabrik mendorong motor masuk; Pak Wawan memutar badan (`faceTurn`, 12 frame) menyambutnya. Shot 2 close-up 3/4 tinggi di bak air saat tangan (`handAt`) menekan ban dalam hingga gelembung muncul, lalu gestur tangan melambai ramah. Shot 3 whip ke seberang jalan yang gelap tertutup saat motor berlalu.
- **cameraPreset:** none (`pov-3d`, world shots)
- **objectMotionPresets:** `puppet-sway`, `spring-pop`, `pulse-ripple`
- **Shots (`pov-3d`, koordinat meter, `drift: 3`):**
  1. **Shot 1 (`0–135`):** Over-the-shoulder dari belakang Pak Wawan menghadap sorot lampu motor buruh pabrik yang mendekat.
     - `keys`: `[{ at: 0, pos: [-1.4, 1.42, -2.9], target: [1.6, 1.10, 1.2], ease: "glide", roll: 0 }, { at: 75, pos: [-1.1, 1.45, -2.5], target: [1.2, 1.05, 0.2], ease: "settle", roll: 0 }, { at: 135, pos: [-0.9, 1.46, -2.3], target: [1.1, 0.95, -0.6], ease: "glide", roll: 0 }]`
  2. **Shot 2 (`135–245`):** Close-up 3/4 tinggi (pitch -31°, aman di bawah 70°) pada tangan di bak air bergelembung, lalu naik ke gestur melambai Pak Wawan.
     - `keys`: `[{ at: 0, pos: [2.35, 1.25, -0.35], target: [1.10, 0.52, -1.35], ease: "glide", roll: 0 }, { at: 55, pos: [2.05, 1.18, -0.55], target: [0.95, 0.72, -1.45], ease: "snap", roll: 0 }, { at: 110, pos: [1.95, 1.22, -0.65], target: [0.65, 1.05, -1.65], ease: "settle", roll: 0 }]`
  3. **Shot 3 (`245–345`):** Wide 3/4 dengan gerak `whip` cepat melirik bengkel seberang jalan yang gelap tertutup.
     - `keys`: `[{ at: 0, pos: [-2.8, 1.85, 0.4], target: [0.4, 1.25, 8.4], ease: "whip", roll: 0 }, { at: 50, pos: [-2.2, 1.78, 0.8], target: [0.3, 1.25, 8.4], ease: "settle", roll: 0 }, { at: 100, pos: [-1.8, 1.75, 1.0], target: [0.2, 1.25, 8.4], ease: "glide", roll: 0 }]`
- **Lighting & ambient:** Mood `night` (Shot 1 & 3) -> `aha` hangat lembut (Shot 2); motivated lights: sorot lampu depan motor + bohlam kuning teras; `lightBeat` sweep sorot lampu motor (f=625) dan pulse hangat saat lambaian tangan (f=805); ambient: gelembung udara naik dari ban dalam, riak bak air, hujan gerimis tipis.
- **focusPulls:** none
- **Transition:** Hard cut saat hujan malam mengguyur deras ke S04 (`reason`: pergeseran ke malam badai sunyi dan momen keraguan).
- **tokenOverrides:** `lightStates.night`

---

### Scene 04: `S04_Keraguan_Hujan` (Babak 3 — Keraguan Sunyi di Malam Hujan)
- **Frame range:** `945–1380` (est. 14,5 dtk; 39 kata)
- **archetypeId:** `close-up-detail` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `new:corner-table-bill-tea`, `new:wall-clock-0100`, `new:wall-light-switch`, `new:heavy-rain-curtain`, `kit:Person(pak-wawan)`
- **Cerita terbaca tanpa suara:** Di tengah hujan deras, lembar tagihan listrik dan gelas teh dingin tergeletak di meja, jam dinding menunjuk `01.00`, lalu tangan berminyak Pak Wawan menekan sakelar hingga bohlam kuning padam dan ia berdiri dalam gelap.
- **Composition intent:** Puncak emosi sunyi (Babak 3): kamera merapat, sedikit miring (`roll` maks 3,5°) untuk rasa ragu, lalu `light beat` padam mendadak menciptakan kontras gelap yang akan dibalas di S07.
- **Focal point:** Tagihan listrik + teh dingin naik ke jam `01.00` (Shot 1), lalu jari berminyak menekan sakelar dinding hingga lampu padam (Shot 2).
- **Environment and subject arrangement:** Set B (sudut meja & dinding kanan bengkel). Tirai hujan jatuh deras di tepi atap luar (`z=-0.35`). Lembar tagihan listrik terbaring datar di meja (`affineTo`), jam dinding `01.00` menempel di dinding (`affineTo`). Pada Shot 2, tangan Pak Wawan menekan sakelar di `(1.25, 1.32, -3.15)` lalu kamera mundur pelan meninggalkan siluet Pak Wawan di remang biru hujan.
- **cameraPreset:** none (`pov-3d`, world shots)
- **objectMotionPresets:** `puppet-sway`, `spring-pop`
- **Shots (`pov-3d`, koordinat meter, `drift: 4`):**
  1. **Shot 1 (`0–210`):** Medium close-up di meja sudut melihat tagihan listrik dan gelas teh dingin, lalu kamera mendongak halus ke jam dinding `01.00`.
     - `keys`: `[{ at: 0, pos: [0.55, 1.18, -1.25], target: [1.85, 0.78, -2.45], ease: "glide", roll: 0 }, { at: 115, pos: [0.65, 1.24, -1.35], target: [1.75, 0.86, -2.45], ease: "glide", roll: 1.5 }, { at: 210, pos: [0.75, 1.52, -1.45], target: [0.70, 1.92, -3.15], ease: "settle", roll: 2.5 }]`
  2. **Shot 2 (`210–435`):** Macro/close-up tangan berminyak menekan sakelar (`snap` saat lampu padam), lalu mundur perlahan ke siluet Pak Wawan menatap gelap sendirian.
     - `keys`: `[{ at: 0, pos: [1.85, 1.55, -2.35], target: [1.25, 1.32, -3.15], ease: "glide", roll: 2.5 }, { at: 75, pos: [1.72, 1.48, -2.48], target: [1.25, 1.32, -3.15], ease: "snap", roll: 3.5 }, { at: 155, pos: [2.45, 1.35, -1.15], target: [0.45, 1.25, -2.45], ease: "settle", roll: 2.0 }, { at: 225, pos: [2.75, 1.32, -0.75], target: [0.35, 1.22, -2.35], ease: "glide", roll: 0 }]`
- **Lighting & ambient:** Mood `cold` (Shot 1) -> `tension` (Shot 2 setelah lampu padam); motivated lights: bohlam kuning redup yang padam mendadak + bias biru hujan dari luar atap; `lightBeat` flash-off mendadak saat sakelar ditekan (f=1230); ambient: garis hujan deras miring, tetesan air dari talang seng, gerak bahu Pak Wawan menghela napas.
- **focusPulls:** none
- **Transition:** Hard cut ke kartu lompatan waktu `12 TAHUN` di S05 (`reason`: menutup malam keraguan sebelum melompat 12 tahun ke depan).
- **tokenOverrides:** `lightStates.night`

---

### Scene 05: `S05_Lompatan_12_Tahun` (Babak 4 — Lompatan Waktu 12 Tahun & Jatuh Sakit)
- **Frame range:** `1380–1725` (est. 11,5 dtk; 31 kata)
- **archetypeId:** `kinetic-interlude` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:time-leap-card-12tahun`, `new:sick-bed-interior`, `new:dark-bulb-3malam`, `kit:Person(pak-wawan-older)`
- **Cerita terbaca tanpa suara:** Kartu besar `12 TAHUN` berputar di atas jalan raya yang makin ramai, lalu di ruang dalam tampak Pak Wawan yang menua terbaring demam di dipan sementara bohlam kuning di teras luar padam `3 MALAM`.
- **Composition intent:** Memenuhi aturan format `kisah-hidup` (kartu lompatan waktu besar dengan jam dan siklus matahari-bulan) lalu masuk ke ketegangan sunyi saat Pak Wawan tumbang sakit.
- **Focal point:** Kartu waktu `12 TAHUN` di atas lalu lintas jalan (Shot 1), Pak Wawan menua terbaring berselimut di dipan (Shot 2), dan bohlam teras yang gelap dengan penanda `3 MALAM` (Shot 3).
- **Environment and subject arrangement:** Shot 1 di Set A (sudut tinggi 3/4 melihat jalan makin ramai dengan kartu `12 TAHUN` bersih di zona atas-tengah). Shot 2 di Set C (ruang dalam rumah): Pak Wawan dengan rambut memutih terbaring di dipan `y=0.62` (`legs={false}` di bawah selimut, kompres kain di dahi). Shot 3 kembali ke luar teras Set A melihat bohlam yang gelap 3 malam berturut-turut.
- **cameraPreset:** none (`pov-3d`, world shots)
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `pulse-ripple`
- **Shots (`pov-3d`, koordinat meter, `drift: 2`):**
  1. **Shot 1 (`0–145`):** High 3/4 di atas jalan raya yang makin ramai saat kartu `12 TAHUN` dan ikon jam/matahari-bulan berputar.
     - `keys`: `[{ at: 0, pos: [-5.4, 2.55, 3.6], target: [0.5, 1.25, -1.0], ease: "glide", roll: 0 }, { at: 85, pos: [-4.0, 2.30, 2.8], target: [0.3, 1.25, -1.4], ease: "settle", roll: 0 }, { at: 145, pos: [-3.4, 2.20, 2.4], target: [0.2, 1.25, -1.6], ease: "glide", roll: 0 }]`
  2. **Shot 2 (`145–245`):** Medium 3/4 di ruang dalam Set C melihat Pak Wawan terbaring berselimut demam di dipan kayu.
     - `keys`: `[{ at: 0, pos: [1.45, 1.38, -3.85], target: [-1.15, 0.85, -5.20], ease: "glide", roll: 0 }, { at: 100, pos: [1.05, 1.30, -4.05], target: [-1.15, 0.82, -5.20], ease: "settle", roll: 0 }]`
  3. **Shot 3 (`245–345`):** Low-angle 3/4 mendongak halus (pitch +23°, aman di bawah 70°) ke bohlam teras yang gelap dengan penanda `3 MALAM`.
     - `keys`: `[{ at: 0, pos: [-2.15, 0.95, 1.45], target: [0.0, 2.25, -1.65], ease: "glide", roll: 0 }, { at: 100, pos: [-1.85, 1.02, 1.05], target: [0.0, 2.30, -1.65], ease: "glide", roll: 0 }]`
- **Lighting & ambient:** Mood `cold` (Shot 1–2) -> `night` (Shot 3); motivated lights: berkas cahaya jendela malam di ruang dalam + kilau lampu kendaraan lewat di kejauhan; ambient: arus kendaraan bergerak di jalan, goyang lembut tirai kain ruang dalam, bohlam padam bergoyang tipis tertiup angin.
- **focusPulls:** none
- **Transition:** Kit transition **`light-leak`** (36 frame) menyapu layar dari malam ketiga yang gelap menuju pagi keempat yang cerah di S06.
- **tokenOverrides:** `lightStates.night`

---

### Scene 06: `S06_Ketukan_Pagi` (Babak 5a — Kedatangan Warga di Pagi Keempat)
- **Frame range:** `1725–2040` (est. 10,5 dtk; 32 kata)
- **archetypeId:** `split-screen` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `room-module-basic`, `new:wooden-door-morning-ray`, `new:porridge-thermos-steam`, `new:medicine-bag-envelope`, `kit:Person(factory-worker)`, `kit:Person(night-nurse)`
- **Cerita terbaca tanpa suara:** Pintu kayu terbuka diterobos sinar pagi emas memperlihatkan buruh pabrik membawa termos bubur beruap hangat, lalu perawat meletakkan kantong obat dan amplop rapi di meja kayu.
- **Composition intent:** Pembalikan suasana dari dingin-gelap menuju hangat-keemasan: cahaya pagi masuk bersama orang-orang yang dulu pernah ditolong.
- **Focal point:** Pintu kayu terbuka dengan siluet buruh pabrik memegang termos bubur hangat (Shot 1), lalu meja kayu penuh bubur, kantong obat, dan amplop (Shot 2).
- **Environment and subject arrangement:** Set C pagi hari (`daySky` tampak dari bukaan pintu terbuka). Shot 1 kamera berada di dalam ruangan menghadap pintu kayu (`z=-3.2`): saat pintu terbuka, berkas sinar pagi (`rays`) menyapu lantai kayu dan tikar depan; buruh pabrik berdiri membawa termos bubur. Shot 2 sudut tinggi 3/4 ke meja kayu (`y=0.76`) saat tangan perawat meletakkan kantong obat dan amplop di samping termos beruap.
- **cameraPreset:** none (`pov-3d`, world shots)
- **objectMotionPresets:** `spring-pop`, `staggered-cascade`, `puppet-sway`
- **Shots (`pov-3d`, koordinat meter, `drift: 2`):**
  1. **Shot 1 (`0–160`):** Wide interior menghadap pintu kayu yang terbuka diterobos sinar pagi, memperlihatkan buruh pabrik dengan termos bubur hangat.
     - `keys`: `[{ at: 0, pos: [-1.65, 1.42, -5.65], target: [-0.20, 1.25, -3.20], ease: "glide", roll: 0 }, { at: 75, pos: [-1.35, 1.40, -5.20], target: [-0.20, 1.28, -3.05], ease: "settle", roll: 0 }, { at: 160, pos: [-1.05, 1.38, -4.85], target: [-0.15, 1.25, -2.95], ease: "glide", roll: 0 }]`
  2. **Shot 2 (`160–315`):** High 3/4 (pitch -35°, aman di bawah 70°) di meja kayu saat perawat menaruh kantong obat dan amplop di samping termos beruap.
     - `keys`: `[{ at: 0, pos: [2.25, 1.82, -3.65], target: [1.15, 0.85, -4.60], ease: "glide", roll: 0 }, { at: 85, pos: [1.95, 1.65, -3.80], target: [1.15, 0.82, -4.60], ease: "settle", roll: 0 }, { at: 155, pos: [1.75, 1.55, -3.95], target: [1.15, 0.82, -4.60], ease: "glide", roll: 0 }]`
- **Lighting & ambient:** Mood `day` (Shot 1) -> `gold` (Shot 2); motivated lights: berkas sinar matahari pagi menerobos pintu terbuka + cahaya hangat jendela; `lightBeat` sweep cahaya pagi saat pintu terbuka (f=1770); ambient: uap tipis naik dari termos bubur, debu emas menari di berkas cahaya pintu, tirai kain bergoyang pelan.
- **focusPulls:** none
- **Transition:** Hard cut ke gema sakelar dinding di teras S07 (`reason`: jeda dramatis singkat `[Pause]` sebelum tangan warga menyalakan kembali lampu bengkel).
- **tokenOverrides:** `lightStates.warm` (Shot 1) -> `lightStates.gold` (Shot 2)

---

### Scene 07: `S07_Lampu_Menyala_Lagi` (Babak 5b — Lampu Menyala & Penutup Hangat)
- **Frame range:** `2040–2370` (est. 11,0 dtk termasuk buffer akhir 25 frame; 23 kata)
- **archetypeId:** `establishing-shot` (kompatibel dengan `faceless-2d-cutout`)
- **rendererRequirements:** `svg`, `html-css`
- **assetIds:** `new:wall-light-switch`, `new:hanging-bulb-glow`, `new:wooden-bench-3d`, `kit:Person(pak-wawan-older)`, `kit:Person(factory-worker)`, `kit:Person(night-nurse)`, `kit:Person(neighbors)`
- **Cerita terbaca tanpa suara:** Tangan warga menekan sakelar dinding hingga bohlam kuning bengkel menyala terang keemasan lagi, lalu kamera mundur memperlihatkan bangku kayu teras penuh orang yang duduk hangat menemani Pak Wawan.
- **Composition intent:** Menggemakan langsung dua gambar kunci cerita (sakelar Babak 3 dan bangku teras Babak 1–2) lalu mendarat tenang pada gambar payoff tanpa nasihat atau outro.
- **Focal point:** Tangan menekan sakelar menyala (Shot 1), lalu teras terang bohlam kuning dengan bangku kayu penuh warga bersama Pak Wawan (Shot 2).
- **Environment and subject arrangement:** Set A menjelang magrib-malam hangat (`gold`). Shot 1 close-up tangan warga menekan sakelar dinding di `(1.25, 1.32, -3.15)` dan kamera menengok sedikit ke atas melihat bohlam menyala terang. Shot 2 menarik kamera mundur ke pinggir jalan memperlihatkan teras bengkel yang hangat terang dengan Pak Wawan duduk bersama buruh pabrik, perawat, dan tetangga di bangku kayu (`sitFor(0.45)`), lalu tahan 25 frame di gambar akhir.
- **cameraPreset:** none (`pov-3d`, world shots)
- **objectMotionPresets:** `spring-pop`, `puppet-sway`, `pulse-ripple`
- **Shots (`pov-3d`, koordinat meter, `drift: 2`):**
  1. **Shot 1 (`0–115`):** Close-up tangan warga menekan sakelar dinding (`snap` klik menyala) lalu naik menatap pendar bohlam kuning.
     - `keys`: `[{ at: 0, pos: [0.55, 1.22, -2.30], target: [1.25, 1.32, -3.15], ease: "glide", roll: 0 }, { at: 65, pos: [0.68, 1.28, -2.42], target: [1.25, 1.32, -3.15], ease: "snap", roll: 0 }, { at: 115, pos: [0.62, 1.32, -2.25], target: [0.85, 1.75, -2.65], ease: "settle", roll: 0 }]`
  2. **Shot 2 (`115–330`):** Payoff pull-back pelan ke sudut lebar 3/4 dari pinggir jalan melihat bangku kayu penuh warga menemani Pak Wawan di bawah lampu kuning keemasan, lalu tahan 25 frame.
     - `keys`: `[{ at: 0, pos: [2.25, 1.68, 0.85], target: [-0.35, 1.22, -2.05], ease: "glide", roll: 0 }, { at: 130, pos: [3.45, 1.78, 2.55], target: [-0.30, 1.28, -1.95], ease: "settle", roll: 0 }, { at: 215, pos: [3.85, 1.82, 3.05], target: [-0.28, 1.30, -1.90], ease: "glide", roll: 0 }]`
- **Lighting & ambient:** Mood `gold`; motivated lights: bohlam kuning menyala terang `(0, 2.38, -1.65)` + langit magrib keemasan; `lightBeat` bloom emas saat sakelar menyala (f=2105) dan pendar hangat saat kamera mendarat (f=2285); ambient: debu emas menari di cahaya bohlam, uap teh hangat di meja, goyang lembut tubuh warga berbincang, daun pohon pinggir jalan bergoyang pelan.
- **focusPulls:** none
- **Transition:** Tidak ada (berhenti bersih pada gambar payoff setelah buffer 25 frame; tanpa outro atau ajakan follow).
- **tokenOverrides:** `lightStates.gold`

---

## Composition Variation Audit

Setiap pasangan adegan berurutan mengubah minimal 2 dimensi komposisi (dan setiap potongan shot `pov-3d` mengubah minimal 2 dari tinggi kamera `>= 0,35 m`, sudut yaw `>= 20°`, dan rasio jarak `>= 1,25`):
1. **S01 -> S02:** Skala & sudut (lebar menyeberang jalan -> medium dalam teras lalu sudut rendah aspal), fokus (dua bengkel -> satu tokoh duduk di bawah lampu).
2. **S02 -> S03:** Arah pandang & jarak (wide jalan sepi -> over-the-shoulder dari belakang Pak Wawan lalu close-up bak air bergelembung), energi gerak (tenang -> sorot lampu motor & `whip`).
3. **S03 -> S04:** Ruang & mood (aksi luar menolong -> sudut meja hujan `cold` + `roll` tipis lalu `tension` gelap saat sakelar padam).
4. **S04 -> S05:** Skala & waktu (macro sakelar -> high 3/4 jalan ramai + kartu `12 TAHUN`, lalu interior dipan rumah sakit).
5. **S05 -> S06:** Cahaya & framing (bohlam luar gelap `night` -> `light-leak` menuju interior pagi `day` dengan pintu terbuka lebar lalu sudut tinggi meja).
6. **S06 -> S07:** Jarak & arah gerak (high 3/4 meja dalam -> macro sakelar teras `snap` menyala lalu pull-back lebar `gold` penuh warga di bangku kayu).

---

## Texture Plan (untuk Gate 5 `production-spec.json`)
Mengikuti `style-direction.md` dan `channel-defaults.json` (`motion-kit/cinema/Texture.tsx` dengan `texTf` menempel di bidang 3D, `paper: 0.4`, `line: 0.32`):
1. `workshop-and-interior-walls` (`wall`, S01–S07): `["plaster", "stucco"]`
2. `road-asphalt-and-cement-floor` (`floor`, S01–S07): `["stone", "patches", "sand"]`
3. `bench-table-door-and-bed-wood` (`wood`, S01–S07): `["wood", "woodV"]`
4. `curtain-rag-and-blanket-cloth` (`fabric`, S02, S04, S05, S06, S07): `["fabric"]`
5. `roadside-trees-and-grass` (S01, S02, S03, S05, S07): `["leaf", "grass", "grass2"]`

**Bebas tekstur:** `NarrationCaptions`, `CoverBadge`, kartu `12 TAHUN`, penanda `3 MALAM`, tokoh `Person`, dan wajah polos.

---

## Audio Plan (Target ~2 dtk/cue, 40 cue pada ~79 dtk)
- **Rule:** Musik bed rendah sintetis (`volume: 0.2`), melemah di momen keraguan hujan (S04), lalu naik hangat di titik balik kedatangan warga (S06) dan payoff (S07). Semua SFX disintesis lokal dengan skrip generator SFX.
- **Narasi:** Satu trek utuh Edge-TTS `id-ID-ArdiNeural` dengan satu jeda singkat sebelum "Menjelang magrib", buffer akhir 25 frame pada gambar payoff.
- **Planned cues (40 cue lintas 7 adegan, sesuai rentang volume `channel-defaults.json`: loop `0.03–0.11`, movement `0.13–0.19`, accent `0.24–0.36`):**
  - **S01 (5 cue):** `evening-road-loop` (loop `0.05`), `iron-gate-shut` pintu besi ditutup (movement `0.17`), `lock-clink` gerendel (accent `0.28`), `bulb-switch-on` sakelar menyala (accent `0.32`), `bulb-hum-loop` dengung halus lampu (loop `0.04`).
  - **S02 (5 cue):** `night-crickets-loop` (loop `0.06`), `bench-creak` kayu bangku (accent `0.25`), `water-ripple` riak bak air (accent `0.24`), `distant-motor-pass` motor lewat jauh tidak berhenti (movement `0.15`), `tick-night-3` penanda 3 malam (accent `0.26`).
  - **S03 (7 cue):** `motor-approach` sorot motor mendekat (movement `0.18`), `kickstand-clank` standar motor (accent `0.30`), `tire-dunk-splash` ban masuk bak air (accent `0.32`), `air-bubbles-loop` gelembung bocor (loop `0.08`), `wrench-clink` kunci pas (accent `0.28`), `motor-leave` motor pulang (movement `0.16`), `whip-whoosh` lirikan ke bengkel seberang (movement `0.16`).
  - **S04 (7 cue):** `heavy-rain-loop` hujan deras atap seng (loop `0.09`), `paper-rustle` tagihan listrik di meja (accent `0.25`), `tea-cup-set` gelas teh dingin (accent `0.26`), `clock-tick-loop` detak jam 01.00 (loop `0.06`), `switch-click-off` sakelar ditekan padam (accent `0.35`), `power-drop-thud` suasana gelap mendadak (movement `0.17`), `rain-drip` tetesan talang (accent `0.24`).
  - **S05 (5 cue):** `time-leap-whoosh` masuk kartu 12 tahun (movement `0.18`), `clock-spin` putaran waktu 12 tahun (movement `0.16`), `busy-traffic-loop` jalan makin ramai (loop `0.07`), `blanket-rustle` selimut ruang dalam (accent `0.24`), `wind-bulb-creak` bohlam padam bergoyang 3 malam (movement `0.14`).
  - **S06 (6 cue):** `light-leak-swell` transisi pagi keempat (movement `0.17`), `wood-door-knock` ketukan pintu kayu (accent `0.33`), `door-creak-open` pintu dibuka (movement `0.16`), `morning-birds-loop` suasana pagi (loop `0.06`), `thermos-set-down` termos bubur ditaruh (accent `0.29`), `paper-envelope-place` obat & amplop di meja (accent `0.26`).
  - **S07 (5 cue):** `switch-click-on-payoff` sakelar dinyalakan warga (accent `0.35`), `warm-bulb-bloom` pendar bohlam emas (accent `0.30`), `chatter-warm-loop` suasana hangat bangku penuh (loop `0.06`), `pullback-whoosh` kamera mundur lembut (movement `0.14`), `warm-payoff-chord` penutup hangat (accent `0.28`).

---

## Motion & Timing
- **Frame rate:** `30 fps`
- **Easing / motion tokens:** Dibaca dari `.motion/style-tokens.json` (`motion.easing.*`, `motion.duration.*`, `motion.transition.overlapFrames: 20`).
- **Safe zones:** Dibaca dari `.motion/creative-brief.md` (`top >= 220px`, `bottom >= 320px`, `side >= 40px`).

## Sign-Off
- **Status:** APPROVED (Gate 4)
- **Date:** 2026-12-26
