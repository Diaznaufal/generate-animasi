# Creative Brief: Atap Temu Gelang Stadion Utama Gelora Bung Karno — Cincin Baja Tanpa Tiang Tengah

## 1. Project Specifications
- **Channel:** The Architales (`output/the-architales/`)
- **Project slug:** `atap-temu-gelang-gbk`
- **Topic:** Atap "Temu Gelang" Stadion Utama Gelora Bung Karno (SUGBK) di Senayan, Jakarta (1960–1962) — atap baja melingkar penuh yang menaungi tribun puluhan meter ke dalam stadion tanpa satu pun tiang penyangga di depan kursi penonton.
- **Usulan topik alternatif (jika pemilik memilih lain):**
  1. `jembatan-cirahong` — Jembatan Cirahong (Tasikmalaya–Ciamis, 1893): jembatan rangka baja dua tingkat setinggi 66 meter di atas Sungai Citanduy, tempat kereta api melintas di dek atas sementara kendaraan lewat di kolong rel pada dek bawah.
  2. `kubah-pantheon-roma` — Kubah Pantheon Roma (Italia, 126 M): kubah beton tanpa besi tulangan selebar 43,3 meter yang tetap berdiri hampir 1.900 tahun meski memiliki lubang terbuka selebar 9 meter di puncaknya.
- **Formula:** Paradox Reveal, varian `kisah-sejarah` (default dari `motion-video-plugin/style-library/channel-defaults.json`, struktur 5 beat di `motion-scriptwriting/references/formats/kisah-sejarah.md`)
- **Core conflict / misconception:** Banyak orang mengira atap stadion raksasa sepanjang puluhan meter mustahil bertahan tanpa tiang penyangga di bagian depan tribun, apalagi di awal dekade 1960-an. Padahal rangka baja atap SUGBK saling mengunci dalam satu cincin melingkar penuh (*temu gelang*) sehingga seluruh tribun bebas dari tiang penghalang pandangan.
- **Target audience:** Penonton Indonesia usia 16–40 tahun yang menyukai arsitektur, rekayasa sipil, dan sejarah bangunan ikonik dalam format video singkat.
- **Platform:** YouTube Shorts, TikTok, Instagram Reels
- **Aspect ratio:** `9:16` Portrait
- **Resolution:** `1080x1920`
- **Safe zones:** `top >= 220px, bottom >= 320px, side >= 40px`
- **Target duration:** Maksimal 60 detik (~53–59 detik total termasuk jeda penutup 15–25 frame / ~0,7–0,8 detik; <= 1.800 frames @ 30fps; batas maksimal 60 detik dari pemilik menimpa default `kisah-sejarah` 60–70 detik)
- **Voiceover:** Ya, Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS; tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)
- **Target TTS WPM:** ~140 WPM (~2,33 kata/detik, sesuai kecepatan nyata Edge-TTS), anggaran **~120–135 kata** (~52–58 detik narasi + buffer akhir <= 1 detik agar total <= 60 detik; dikalibrasi ulang dari durasi audio nyata via `ffprobe` di Gate 2/5)
- **Burned-in captions:** Ya (`NarrationCaptions` dari `motion-kit`, 1–2 kata per tampilan, posisi tengah ~70% tinggi frame)

## 2. Narrative Hook
- **Hook archetype:** Inversion Hook (`formats/kisah-sejarah.md`, pernyataan fakta mengejutkan tanpa pembuka generik)
- **Opening line (draft):** "Atap baja seberat lima ribu ton di Stadion Utama Gelora Bung Karno Jakarta melayang puluhan meter di atas tribun tanpa satu pun tiang penyangga di depan penonton."
- **Visual opportunity:** Layar membuka dari tampak atas oval cincin atap baja GBK di Senayan lalu menukik ke bawah tribun: ribuan kursi dan figur penonton kecil terlihat lapang ke arah lapangan tanpa tiang penghalang, sementara rangka baja raksasa membentang jauh di atas kepala mereka.
- **Curiosity anchor:** Bagaimana atap baja melingkar seberat ribuan ton dari tahun 1962 bisa menggantung puluhan meter di atas penonton tanpa patah atau runtuh ke lapangan?

## 3. Lolos Tes Topik & Fakta Awal (untuk diverifikasi penuh di Gate 2)
1. **Visual nyata terlihat kamera:** Ya. Cincin oval atap baja penuh dari tampak atas, potongan melintang rangka baja yang menjorok ke dalam stadion dan ke luar sebagai penyeimbang, figur penonton kecil di tribun untuk pembanding skala, serta panah gaya melingkar.
2. **Sebab teknik dalam dua kalimat:** Ya. Setiap rangka atap baja dipasang sebagai kantilever berimbang dengan ekor di luar stadion untuk menahan bentang yang menjorok ke dalam, lalu seluruh rangkaiannya dikunci melingkar 360 derajat membentuk sistem cincin tekan dan cincin tarik (*temu gelang*). Karena seluruh cincin saling menarik dan menahan, beban atap dan terpaan angin tersebar merata ke kolom-kolom di lingkar luar stadion tanpa perlu tiang di tengah tribun.
3. **Analogi sehari-hari Indonesia:** Ya. Seperti deretan jungkat-jungkit yang semua ujungnya diikat melingkar menjadi satu gelang—atau seperti jari-jari velg roda sepeda yang saling menarik seimbang sehingga kokoh menahan beban tanpa tiang di tengah.
4. **Konsekuensi visual untuk payoff:** Ya. Lebih dari enam puluh tahun sejak Asian Games IV 1962, atap temu gelang asli SUGBK masih menaungi penonton hingga hari ini dan ditetapkan sebagai bangunan Cagar Budaya DKI Jakarta.
5. **Sumber awal & batas bukti untuk diverifikasi penuh di Gate 2:**
   - Sejarah pembangunan & peresmian SUGBK (8 Februari 1960 – 21 Juli 1962) untuk Asian Games IV 1962, gagasan atap *temu gelang* Presiden Soekarno, serta kolaborasi tim perancang Uni Soviet dan arsitek Indonesia (termasuk Friedrich Silaban) — perlu dikunci peran pastinya dari arsip primer/akademis (misalnya publikasi arsitektur ITB/UI/arsip PPKGBK).
   - Angka struktur teknis yang tercatat di literatur sekunder: berat rangka baja ~5.000 ton, 96 kapstan/rangka penopang, bentang total ~65–66 meter (kantilever dalam ~48 m, kantilever luar ~18 m), kapasitas awal ~100.000–110.000 penonton — wajib diverifikasi minimal dua sumber (satu primer/akademis) di Gate 2 sebelum angka masuk naskah.
   - Status Cagar Budaya: SK Gubernur DKI Jakarta No. 475 Tahun 1993 — perlu verifikasi status peringkat kota/nasional yang akurat dan catatan renovasi 2016–2018 yang mempertahankan struktur atap temu gelang asli.
   - Klaim "sempat dianggap mustahil oleh insinyur Soviet" perlu diperiksa kekuatan buktinya di Gate 2 agar tidak melebihi sumber.

## 4. Visual & Motion Intent (not final style selection)
- **Desired mood:** Megah, tegas, dan penuh rasa kagum rekayasa: cerah hangat saat membuka ikon GBK di Jakarta, dramatis-tegang saat memaparkan beban baja dan ancaman angin/gempa tanpa tiang tengah, dingin-teknis saat membedah irisan kantilever dan cincin tarik-tekan, lalu hangat keemasan saat menutup warisan cagar budaya hari ini.
- **Staging:** `stage-2d` (disetujui pemilik di Gate 1; pilihan lain yang ditawarkan: `pov-3d` dan `cel-3d` dengan peringatan), because `stage-2d` cocok pada 3 kriteria di `staging.md`: (1) inti cerita adalah bedah mekanisme gaya tarik-tekan dan kantilever berimbang, (2) membutuhkan peta lokasi Jakarta/Senayan, potongan melintang struktur baja, analogi visual, serta kartu angka teknik sebagai properti, dan (3) selaras dengan format `kisah-sejarah`. Alternatif `pov-3d` cocok pada 2 kriteria (tempat nyata di dalam stadion dan skala tinggi saat kamera berdiri di tribun mendongak ke atap baja tanpa tiang). Pilihan tambahan `cel-3d` (dunia 3D bernada rata dengan garis tinta, three.js di dalam Remotion) juga ditawarkan dengan peringatan berat dan lama.
- **Motion package:** `explorer-2-5d` (default dari `style-library/channel-defaults.json`)
- **Preferred camera presets:** `slow-push-in`, `parallax-2-5d`, `focus-dive` (default dari `style-library/channel-defaults.json`)
- **Preferred object motion presets:** `puppet-sway`, `spring-pop`, `pulse-ripple` (default dari `style-library/channel-defaults.json`)
- **Sound:** Musik bed rendah sintetis, naik di titik balik dan payoff. SFX di tiap aksi fisik. (default dari `style-library/channel-defaults.json`)
- **Visual references:** `output/the-architales/_look-reference` (acuan tampilan dan tempo saja; seluruh adegan ditulis baru dari storyboard Atap Temu Gelang GBK).
- **Must preserve:** Karakter tanpa wajah, badge `THE ARCHITALES` dan judul cover dari frame 0 (`CoverBadge`), caption `NarrationCaptions` 1–2 kata, peta lokasi Jakarta/Senayan di awal, angka teknik jadi properti dengan pembanding skala manusia nyata, 4–7 bidang kedalaman (`DepthStage`), tekstur buku cerita hanya di set (bukan di tokoh/caption/kartu).
- **Must avoid:** Meniru gaya lama `_legacy` (TimeForge, stickman, atau latar perkamen lama), menyalin struktur adegan `tes-edge-15s`/`tes-edge-15s-3d`/`_look-reference`, wajah karikatur tokoh nyata (Soekarno/arsitek; kenali hanya lewat pakaian dan kartu nama jika muncul), klaim superlatif tanpa sumber, dan outro/ajakan follow generik.

Style preset selection and token values are resolved separately in `.motion/style-selection.yaml`, `.motion/style-direction.md`, and `.motion/style-tokens.json`.

## 5. Sign-Off
- **Status:** APPROVED (Gate 1; staging dikunci ke `stage-2d`)
- **Date:** 2026-12-26
