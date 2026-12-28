# Creative Brief: Kubah Pantheon Roma — Kubah Beton Tanpa Besi Berlubang di Puncaknya

## 1. Project Specifications
- **Channel:** The Architales (`output/the-architales/`)
- **Project slug:** `kubah-pantheon-roma`
- **Topic:** Kubah Pantheon di Roma, Italia (rampung sekitar 126 M pada masa Kaisar Hadrianus) — kubah beton murni tanpa sebatang besi tulangan selebar 43,3 meter yang tetap berdiri utuh hampir 1.900 tahun, meski puncaknya dibiarkan berlubang terbuka (*oculus*) selebar hampir 9 meter ke langit.
- **Usulan topik alternatif (jika pemilik memilih lain):**
  1. `jembatan-cirahong` — Jembatan Cirahong (Tasikmalaya–Ciamis, 1893): jembatan rangka baja dua tingkat sepanjang 202 meter dan setinggi 66 meter di atas Sungai Citanduy, tempat kereta api melintas di dek atas sementara kendaraan warga melintas bergantian di kolong rel pada dek bawah.
  2. `jembatan-akashi-kaikyo` — Jembatan Akashi Kaikyo (Selat Akashi, Jepang, 1998): jembatan gantung yang jarak dua menaranya bergeser hampir 1 meter akibat gempa Kobe 1995 saat masih dibangun, namun tetap berdiri dan rampung dengan bentang utama 1.991 meter.
- **Formula:** Paradox Reveal, varian `kisah-sejarah` (default dari `motion-video-plugin/style-library/channel-defaults.json`, struktur 5 beat di `motion-scriptwriting/references/formats/kisah-sejarah.md`)
- **Core conflict / misconception:** Banyak orang mengira kubah beton raksasa tanpa rangka besi tulangan pasti retak lalu runtuh menimpa ruang di bawahnya, apalagi jika puncaknya dibiarkan bolong selebar hampir 9 meter. Faktanya, kubah Pantheon justru mampu menopang bobotnya sendiri hampir 1.900 tahun berkat beton bergradasi dari batu berat hingga batu apung, 140 cekungan pengurang beban, dan cincin tekan di sekeliling lubang puncak.
- **Target audience:** Penonton Indonesia usia 16–40 tahun yang menyukai arsitektur, rekayasa sipil, dan sejarah bangunan ikonik dalam format video singkat.
- **Platform:** YouTube Shorts, TikTok, Instagram Reels
- **Aspect ratio:** `9:16` Portrait
- **Resolution:** `1080x1920`
- **Safe zones:** `top >= 220px, bottom >= 320px, side >= 40px`
- **Target duration:** Maksimal 60 detik (~53–59 detik total termasuk jeda penutup 15–25 frame / ~0,7–0,8 detik; <= 1.800 frames @ 30fps; batas maksimal 60 detik dari pemilik menimpa default `kisah-sejarah` 60–70 detik)
- **Voiceover:** Ya, Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS; tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)
- **Target TTS WPM:** ~140 WPM (~2,33 kata/detik, sesuai kecepatan nyata Edge-TTS), anggaran **~120–135 kata** (~52–58 detik narasi + buffer penutup <= 1 detik agar total <= 60 detik; dikalibrasi ulang dari durasi audio nyata via `ffprobe` di Gate 2/5)
- **Burned-in captions:** Ya (`NarrationCaptions` dari `motion-kit`, 1–2 kata per tampilan, posisi tengah ~70% tinggi frame)

## 2. Narrative Hook
- **Hook archetype:** Inversion Hook (`formats/kisah-sejarah.md`, pernyataan fakta mengejutkan tanpa pembuka generik)
- **Opening line (draft):** "Kubah beton raksasa selebar empat puluh tiga meter di Roma ini dibangun tanpa sebatang besi tulangan pun, dan puncaknya dibiarkan bolong ke langit terbuka."
- **Visual opportunity:** Layar membuka langsung pada potongan kubah raksasa Pantheon yang dramatis: sorot cahaya matahari (dan rintik hujan) jatuh menembus lubang *oculus* di puncak menuju lantai marmer tempat figur pengunjung kecil berdiri, memperlihatkan bentang raksasa tanpa satu pun tiang di tengah ruang.
- **Curiosity anchor:** Bagaimana kubah beton tanpa besi dan berlubang besar di puncaknya bisa bertahan utuh hampir 1.900 tahun tanpa runtuh?

## 3. Lolos Tes Topik & Fakta Awal (untuk diverifikasi penuh di Gate 2)
1. **Visual nyata terlihat kamera:** Ya. Tampak depan portico dan rotunda Pantheon di Roma, potongan melintang kubah selebar 43,3 m dengan bola imajiner pembanding skala dan figur pengunjung kecil, irisan gradasi lapisan batu dari travertin gelap di dasar sampai batu apung terang di puncak, 140 cekungan kotak (*coffer*), serta cincin tekan di bibir *oculus*.
2. **Sebab teknik dalam dua kalimat:** Ya. Arsitek Romawi menipiskan dinding kubah dari sekitar 6 meter di dasar hingga sekitar 1,5 meter di puncak sekaligus mengganti campuran batunya dari travertin dan tufa yang berat ke batu apung ringan, lalu melubangi langit-langit dengan 140 cekungan kotak agar bobotnya menyusut drastis. Lubang *oculus* di puncak dikelilingi cincin tekan batu bata yang mengunci gaya dorong melingkar kubah dan menyalurkannya ke dinding silinder tebal di bawahnya.
3. **Analogi sehari-hari Indonesia:** Ya. Seperti mangkuk batu terbalik yang dasarnya tebal dan berat sementara bibir atasnya tipis dan ringan, dengan cincin keras di lubang puncaknya agar sisi-sisinya saling mengunci saat ditekan.
4. **Konsekuensi visual untuk payoff:** Ya. Hampir 1.900 tahun sejak selesai dibangun, Pantheon masih berdiri utuh dengan kubah beton aslinya dan tetap tercatat sebagai kubah beton tanpa tulangan terbesar di dunia hingga hari ini.
5. **Sumber awal & batas bukti untuk diverifikasi penuh di Gate 2:**
   - Masa pembangunan dan peresmian Pantheon (dibangun ulang pada masa Kaisar Hadrianus, selesai sekitar 126 M; menggantikan bangunan awal Marcus Agrippa) — diverifikasi dari sumber akademis arsitektur Romawi (misalnya Lynne Lancaster, *Concrete Vaulted Construction in Imperial Rome*, Cambridge University Press; Robert Mark & Paul Hutchinson, *Art Bulletin* 1986).
   - Dimensi utama: diameter kubah 43,3 m (150 kaki Romawi), tinggi interior setara diameter sehingga bola sempurna muat di dalamnya, diameter *oculus* sekitar 8,7–8,9 m, ketebalan kubah menyusut dari ~5,9–6 m di pangkal hingga ~1,2–1,5 m di tepi *oculus*, serta 140 cekungan (*coffer*, 5 baris × 28 kolom) — wajib dikunci angka pastinya dari minimal dua sumber (satu akademis/primer) di Gate 2.
   - Gradasi agregat beton (*opus caementicium*): travertin dan tufa di dasar, tufa dan pecahan bata di tengah, hingga batu apung (*pumice*/*scoria*) vulkanik ringan di dekat puncak, serta cincin tekan bata di *oculus* dan busur pelepas beban (*relieving arches*) di dinding silinder.
   - Drainase lantai marmer untuk air hujan yang masuk lewat *oculus* (lantai sedikit cembung dengan lubang saluran kecil, umumnya disebut 22 lubang) — verifikasi ulang angka pasti sebelum masuk naskah jika dipakai.

## 4. Visual & Motion Intent (not final style selection)
- **Desired mood:** Megah, tenang, dan membangkitkan rasa kagum rekayasa: cerah hangat saat membuka kemegahan Pantheon di Roma, tegang-gelap saat memaparkan berat ribuan ton beton tanpa besi dan hujan yang menerobos lubang puncak, dingin-teknis saat membedah irisan lapisan batu dan cincin tekan, lalu hangat keemasan saat menutup warisan 1.900 tahun yang masih berdiri hari ini.
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; rekomendasi awal `stage-2d`, pilihan tambahan `cel-3d` dengan peringatan), because pemilik memilih kamera berdiri di dalam ruang rotunda Pantheon yang nyata sehingga penonton langsung merasakan skala kubah 43,3 meter, sorot cahaya dan hujan dari *oculus*, serta potongan dinding kubah dari sudut 3D tiga perempat.
- **Motion package:** `explorer-2-5d` (default dari `style-library/channel-defaults.json`)
- **Preferred camera presets:** none (pov-3d, world shots at Gate 4)
- **Preferred object motion presets:** `puppet-sway`, `spring-pop`, `pulse-ripple` (default dari `style-library/channel-defaults.json`)
- **Sound:** Musik bed rendah sintetis, naik di titik balik dan payoff. SFX di tiap aksi fisik. (default dari `style-library/channel-defaults.json`)
- **Visual references:** `output/the-architales/_look-reference` (acuan tampilan dan tempo saja; seluruh adegan ditulis baru dari storyboard Kubah Pantheon Roma).
- **Must preserve:** Karakter tanpa wajah, badge `THE ARCHITALES` dan judul cover dari frame 0 (`CoverBadge`), caption `NarrationCaptions` 1–2 kata, peta lokasi Roma/Italia di awal, angka teknik jadi properti dengan pembanding skala manusia nyata, 4–7 bidang kedalaman (`DepthStage`), tekstur buku cerita hanya di set (bukan di tokoh/caption/kartu).
- **Must avoid:** Meniru gaya lama `_legacy` (TimeForge, stickman, atau latar perkamen lama), menyalin struktur adegan `tes-edge-15s`/`tes-edge-15s-3d`/`_look-reference`, wajah karikatur tokoh nyata (Kaisar Hadrianus/Agrippa jika muncul), anakronisme pakaian (kostum Romawi kuno wajib bersumber di `costumes.ts` bila menampilkan figur zaman itu), klaim superlatif tanpa sumber, dan outro/ajakan follow generik.

Style preset selection and token values are resolved separately in `.motion/style-selection.yaml`, `.motion/style-direction.md`, and `.motion/style-tokens.json`.

## 5. Sign-Off
- **Status:** APPROVED (Gate 1; staging dikunci ke `pov-3d`)
- **Date:** 2026-12-29
