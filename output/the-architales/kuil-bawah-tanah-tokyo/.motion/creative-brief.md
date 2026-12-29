# Creative Brief: Kuil Bawah Tanah Tokyo — Aula 59 Pilar Penelan Banjir di Bawah Lapangan Bola

## 1. Project Specifications
- **Channel:** The Architales (`output/the-architales/`)
- **Project slug:** `kuil-bawah-tanah-tokyo`
- **Topic:** *Metropolitan Area Outer Underground Discharge Channel* (dikenal sebagai G-Cans) di Kasukabe, Prefektur Saitama, pinggiran Tokyo, Jepang (dibangun 1993–2006 oleh Kementerian MLIT Jepang) — sistem pengendali banjir bawah tanah dengan terowongan sedalam sekitar 50 meter yang terhubung ke aula penyeimbang tekanan sedalam 22 meter sepanjang 177 meter bertiang 59 pilar beton seberat 500 ton per pilar tepat di bawah lapangan sepak bola warga.
- **Usulan topik alternatif (jika pemilik memilih lain):**
  1. `fondasi-cakar-ayam` — Fondasi Cakar Ayam Prof. Sedyatmo (Ancol & Bandara Soekarno-Hatta, Indonesia, 1961): sistem pelat beton tipis dengan pipa-pipa pendek pencengkeram lumpur buatan insinyur Indonesia yang mengunci tanah rawa lunak agar menara listrik hingga landasan pesawat ratusan ton berdiri kokoh tanpa tiang pancang dalam.
  2. `gerbang-laut-maeslantkering` — Gerbang Laut Maeslantkering (Rotterdam, Belanda, 1997): dua lengan baja berongga yang masing-masing menyaingi skala Menara Eiffel, mengapung menutup kanal pelayaran secara otomatis lalu mengisi diri dengan air agar tenggelam menahan gelombang badai Laut Utara.
- **Formula:** Paradox Reveal, varian `kisah-sejarah` (default dari `motion-video-plugin/style-library/channel-defaults.json`, struktur 5 beat di `motion-scriptwriting/references/formats/kisah-sejarah.md`)
- **Core conflict / misconception:** Banyak orang mengira aula beton raksasa dengan 59 pilar di bawah pinggiran Tokyo itu sekadar bak penampung air biasa dan pilarnya hanya bertugas menyangga atap lapangan sepak bola di atasnya. Faktanya, saat aula raksasa itu kosong di dalam tanah berair dangkal, gaya angkat air tanah justru bisa mendorong seluruh bangunan beton naik ke permukaan—sehingga 59 pilar seberat 500 ton per batang dirancang sekaligus sebagai pemberat raksasa, sementara empat pompa turbin membuang banjir hingga 200 ton air per detik ke Sungai Edo.
- **Target audience:** Penonton Indonesia usia 16–40 tahun yang menyukai arsitektur, rekayasa sipil, mega-proyek infrastruktur, dan solusi penanganan banjir dalam format video singkat.
- **Platform:** YouTube Shorts, TikTok, Instagram Reels
- **Aspect ratio:** `9:16` Portrait
- **Resolution:** `1080x1920`
- **Safe zones:** `top >= 220px, bottom >= 320px, side >= 40px`
- **Target duration:** Maksimal 60 detik (~53–58 detik total termasuk jeda penutup 15–25 frame / ~0,5–0,8 detik; <= 1.800 frames @ 30fps; batas maksimal 60 detik dari pemilik menimpa default `kisah-sejarah` 60–70 detik)
- **Voiceover:** Ya, Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS; tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)
- **Target TTS WPM:** ~140 WPM (~2,33 kata/detik, sesuai kecepatan nyata Edge-TTS), anggaran **120–132 kata** (~52–57 detik narasi + buffer akhir <= 0,8 detik agar total pasti <= 60 detik; dikalibrasi ulang dari durasi audio nyata via `ffprobe` di Gate 2/5)
- **Burned-in captions:** Ya (`NarrationCaptions` dari `motion-kit`, 1–2 kata per tampilan, posisi tengah ~70% tinggi frame)

## 2. Narrative Hook
- **Hook archetype:** Inversion Hook (`formats/kisah-sejarah.md`, pernyataan fakta mengejutkan tanpa pembuka generik)
- **Opening line (draft):** "Lima puluh meter di bawah lapangan sepak bola pinggiran Tokyo, berdiri aula beton bertiang lima puluh sembilan pilar seberat lima ratus ton untuk menelan banjir satu kota."
- **Visual opportunity:** Layar membuka dari lapangan sepak bola hijau yang tenang di Kasukabe, lalu kamera menyelam menembus lapisan tanah sedalam 50 meter dan langsung memperlihatkan aula bawah tanah megah dengan deretan 59 pilar beton setinggi 18 meter yang membuat figur teknisi di lantai tampak sangat kecil.
- **Curiosity anchor:** Bagaimana ruang bawah tanah sedalam 50 meter ini menelan luapan sungai saat topan, dan mengapa setiap pilarnya harus dibuat seberat 500 ton?

## 3. Lolos Tes Topik & Fakta Awal (untuk diverifikasi penuh di Gate 2)
1. **Visual nyata terlihat kamera:** Ya. Peta lokasi Kasukabe (Prefektur Saitama)–Tokyo–Sungai Edo, lapangan sepak bola di permukaan, 5 silo silinder vertikal sedalam ~65 m berdiameter 32 m, terowongan penghubung sepanjang 6,3 km, aula penyeimbang tekanan berukuran 177 m × 78 m × 18 m berisi 59 pilar raksasa dengan figur teknisi pembanding skala, serta 4 turbin pompa berdaya buang 200 m³/detik.
2. **Sebab teknik dalam dua kalimat:** Ya. Lima silo raksasa menangkap luapan sungai kecil saat topan lalu menyalurkannya melalui terowongan sepanjang 6,3 kilometer menuju aula penyeimbang tekanan agar arus melambat sebelum dipompa 200 ton per detik ke Sungai Edo. Di dalam aula itu, 59 pilar beton seberat 500 ton per batang berfungsi menahan atap sekaligus menjadi pemberat agar tekanan air tanah di sekelilingnya tidak mendorong bangunan kosong terangkat ke permukaan.
3. **Analogi sehari-hari Indonesia:** Ya. Seperti menekan ember kosong ke dalam bak mandi penuh air: tanpa pemberat batu di dalamnya, ember terdorong naik ke permukaan; 59 pilar seberat 500 ton itulah pemberatnya.
4. **Konsekuensi visual untuk payoff:** Ya. Beroperasi penuh sejak 2006 dan aktif beberapa kali setiap tahun saat musim hujan dan topan, fasilitas ini terus menjaga kawasan cekungan pinggiran utara Tokyo dari banjir besar dan terbuka untuk kunjungan edukasi saat musim kering.
5. **Sumber awal & batas bukti untuk diverifikasi penuh di Gate 2:**
   - Dokumen resmi pengelola fasilitas, *Edogawa River Office — Ministry of Land, Infrastructure, Transport and Tourism (MLIT)* Jepang (`ktr.mlit.go.jp/edogawa`), untuk mengunci angka dimensi resmi: panjang terowongan 6,3 km di kedalaman ~50 m, 5 silo (kedalaman ~65–70 m, diameter ~32 m), aula penyeimbang tekanan (*Pressure-Adjusting Water Tank*) 177 m × 78 m × 18 m, serta 59 pilar beton (panjang 7 m, lebar 2 m, tinggi 18 m, berat ~500 ton per pilar).
   - Verifikasi fungsi ganda pilar terhadap gaya apung air tanah (*buoyancy / uplift pressure*) dan spesifikasi 4 pompa turbin (debit maksimum total 200 m³/detik, setara mengosongkan kolam renang sekolah 25 m dalam sekitar satu detik; jenis mesin turbin gas modifikasi) dari publikasi resmi MLIT dan sumber teknik sipil akademis/pabrikan pompa (Ebara) di Gate 2.
   - Verifikasi periode konstruksi (1993–2006), jumlah aktivasi tahunan rata-rata, dan data resmi penurunan kerugian banjir dari laporan evaluasi MLIT sebelum angka persentase mana pun masuk naskah.

## 4. Visual & Motion Intent (not final style selection)
- **Desired mood:** Tenang lalu megah dan menegangkan: cerah kasual di permukaan lapangan sepak bola Kasukabe saat membuka, dingin-gelap dan kolosal saat menyelam ke ruang bawah tanah 50 meter yang dipenuhi pilar raksasa, tegang saat badai topan membanjiri sungai dan mengisi silo, tajam-teknis saat membedah mekanisme gaya apung air tanah dan pompa 200 m³/detik, lalu hangat keemasan saat menampilkan kota yang kering dan fasilitas yang beroperasi hingga kini.
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; alternatif `stage-2d`, serta opsi tambahan `cel-3d` dengan peringatan berat dan lama), karena cerita berlangsung di ruang nyata yang bisa dimasuki penonton (aula bawah tanah 18 meter dan silo 65 meter), drama utamanya bertumpu pada skala ruang dan ketinggian 59 pilar dari sudut pandang manusia, serta adegan pembuka dan klimaks sama-sama terjadi di dalam ruang arsitektur tersebut.
- **Motion package:** `explorer-2-5d` (default dari `style-library/channel-defaults.json`)
- **Preferred camera presets:** none (pov-3d, world shots at Gate 4)
- **Preferred object motion presets:** `puppet-sway`, `spring-pop`, `pulse-ripple` (default dari `style-library/channel-defaults.json`)
- **Sound:** Musik bed rendah sintetis, naik di titik balik dan payoff. SFX di tiap aksi fisik (riuh hujan topan, gemuruh air masuk silo, gema ruang beton, deru turbin pompa). (default dari `style-library/channel-defaults.json`)
- **Visual references:** `output/the-architales/_look-reference` (acuan tampilan dan tempo saja; seluruh adegan ditulis baru dari storyboard Kuil Bawah Tanah Tokyo).
- **Must preserve:** Karakter tanpa wajah, badge `THE ARCHITALES` dan judul cover dari frame 0 (`CoverBadge`), caption `NarrationCaptions` 1–2 kata, peta lokasi Kasukabe–Tokyo–Sungai Edo di awal, angka teknik jadi properti dengan pembanding skala manusia nyata, 4–7 bidang kedalaman (`DepthStage`) atau ruang 3D bertekstur (`pov-3d` + `Texture`), tekstur buku cerita hanya di set (bukan di tokoh/caption/kartu), serta pakaian figur teknisi/warga modern yang wajar.
- **Must avoid:** Meniru gaya lama `_legacy` (TimeForge, stickman, atau latar perkamen lama), menyalin struktur adegan `tes-edge-15s`/`tes-edge-15s-3d`/`_look-reference`, klaim superlatif tanpa sumber, istilah keliru seolah fasilitas ini adalah kuil beneran, pola kalimat AI ("bukan X, tapi Y"), dan outro/ajakan follow generik.

Style preset selection and token values are resolved separately in `.motion/style-selection.yaml`, `.motion/style-direction.md`, and `.motion/style-tokens.json`.

## 5. Sign-Off
- **Status:** APPROVED (Gate 1; staging dikunci ke `pov-3d`)
- **Date:** 2026-12-29
