# Creative Brief: Rel Kereta Bergigi Ambarawa–Bedono — Kereta Uap Pendaki Tanjakan Curam Lewat Rel Ketiga

## 1. Project Specifications
- **Channel:** The Architales (`output/the-architales/`)
- **Project slug:** `rel-bergigi-ambarawa-bedono`
- **Topic:** Jalur kereta api rel bergigi (*rack railway*) segmen Jambu–Bedono pada lintas Ambarawa–Secang, Kabupaten Semarang, Jawa Tengah (dibangun *Nederlandsch-Indische Spoorweg Maatschappij* / NIS dan dibuka resmi 1 Februari 1905) — jalur pegunungan curam dengan kemiringan mencapai sekitar 6,5% (65 permil) yang menaikkan rangkaian kereta dari Stasiun Jambu (+479 mdpl) ke Stasiun Bedono (+711 mdpl) menggunakan rel ketiga bergigi sistem Riggenbach di tengah jalur serta lokomotif uap bergigi seri B25 buatan Esslingen, Jerman.
- **Usulan topik alternatif (jika pemilik memilih lain):**
  1. `bendungan-bawah-tanah-bribin` — Bendungan Bawah Tanah Gua Bribin (Gunungkidul, Yogyakarta): bendungan beton di kedalaman sekitar 100 meter di dalam gua kapur yang membendung sungai bawah tanah lalu memompa air ke permukaan kering memakai tenaga arus airnya sendiri (*pump-as-turbine*) tanpa pasokan listrik eksternal.
  2. `jembatan-terapung-evergreen-point` — Jembatan Terapung Evergreen Point SR 520 (Danau Washington, Seattle, AS): jalan tol sepanjang sekitar 2,3 kilometer yang mengapung di atas 77 ponton beton berongga tanpa pilar ke dasar danau (kedalaman air ~60 m plus lumpur lunak ~60 m) dan ditahan 58 kabel jangkar baja.
- **Pola data tayangan yang diikuti:** Video dengan laju tayangan tertinggi di channel ini (Teknik Sosrobahu 1.405/hari, Jembatan Akar Bayang 1.159/hari, Fondasi Cakar Ayam 725/hari, Jembatan Cirahong 1.994 total / 665/hari) sama-sama mengangkat infrastruktur/rekayasa nyata di Indonesia dengan kontras fisik yang langsung kebayang dalam satu gambar dan interaksi langsung antara kendaraan/kereta dengan struktur mekanisnya.
- **Formula:** Paradox Reveal, varian `kisah-sejarah` (default dari `motion-video-plugin/style-library/channel-defaults.json`, struktur 5 beat di `motion-scriptwriting/references/formats/kisah-sejarah.md`)
- **Core conflict / misconception:** Banyak orang mengira semua kereta api hanya mengandalkan gesekan roda besi di atas dua rel baja licin sehingga mustahil mendaki lereng gunung curam tanpa tergelincir mundur. Faktanya, sejak 1905 jalur Ambarawa–Bedono memasang bilah rel ketiga bergigi (sistem Riggenbach) tepat di tengah rel, yang dicengkeram roda gigi (*pinion*) di kolong lokomotif uap B25 untuk menarik rangkaian saat menanjak sekaligus menahannya secara mekanis saat menurun.
- **Target audience:** Penonton Indonesia usia 16–40 tahun yang menyukai arsitektur, rekayasa sipil, perkeretaapian, dan sejarah infrastruktur Nusantara dalam format video singkat.
- **Platform:** YouTube Shorts, TikTok, Instagram Reels
- **Aspect ratio:** `9:16` Portrait
- **Resolution:** `1080x1920`
- **Safe zones:** `top >= 220px, bottom >= 320px, side >= 40px`
- **Target duration:** Maksimal 60 detik (~53–57 detik total termasuk jeda penutup 15–25 frame / ~0,5–0,8 detik; <= 1.800 frames @ 30fps; batas maksimal 60 detik dari pemilik menimpa default `kisah-sejarah` 60–70 detik)
- **Voiceover:** Ya, Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS; tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)
- **Target TTS WPM:** ~140 WPM (~2,33 kata/detik, sesuai kecepatan nyata Edge-TTS), anggaran **120–130 kata** (~52–56 detik narasi + buffer akhir <= 0,8 detik agar total pasti <= 60 detik; dikalibrasi ulang dari durasi audio nyata via `ffprobe` di Gate 2/5)
- **Burned-in captions:** Ya (`NarrationCaptions` dari `motion-kit`, 1–2 kata per tampilan, posisi tengah ~70% tinggi frame)

## 2. Narrative Hook
- **Hook archetype:** Inversion Hook (`formats/kisah-sejarah.md`, pernyataan fakta mengejutkan tanpa pembuka generik)
- **Opening line (draft):** "Roda kereta api dari besi licin seharusnya tergelincir di lereng gunung curam, tapi di Jawa Tengah lokomotif uap tua ini justru mendaki tanjakan enam koma lima persen berkat rel ketiga bergigi di tengah jalurnya."
- **Visual opportunity:** Layar membuka dari sudut tepi rel menanjak curam di lereng hijau pegunungan Jawa Tengah saat lokomotif uap hitam B25 merangkak naik sambil menyemburkan asap putih, lalu kamera merunduk ke kolong lokomotif memperlihatkan roda gigi baja besar yang mencengkeram gigi-gigi rel ketiga di antara dua rel biasa.
- **Curiosity anchor:** Bagaimana lokomotif uap berbobot puluhan ton bisa mendaki tanjakan gunung 6,5% tanpa selip dan turun kembali tanpa meluncur lepas kendali selama lebih dari 120 tahun?

## 3. Lolos Tes Topik & Fakta Awal (untuk diverifikasi penuh di Gate 2)
1. **Visual nyata terlihat kamera:** Ya. Peta lokasi lintasan Ambarawa–Jambu–Bedono (Kabupaten Semarang, Jawa Tengah), profil tanjakan +479 mdpl ke +711 mdpl, lokomotif uap seri B25 merangkak di lereng pegunungan, potongan kolong lokomotif yang memperlihatkan dua silinder roda biasa plus roda gigi (*pinion*) tengah mencengkeram bilah rel tangga Riggenbach, serta kereta wisata sejarah KAI Heritage yang masih berjalan hari ini.
2. **Sebab teknik dalam dua kalimat:** Ya. Pada kemiringan di atas batas gesekan roda-rel konvensional, gesekan baja-ketemu-baja tidak cukup kuat menahan bobot kereta agar tidak selip mundur. Dengan memasang rel ketiga berbentuk tangga baja bergigi (sistem Riggenbach) di tengah jalur, roda bergigi di kolong lokomotif B25 mengunci secara mekanis pada setiap anak gigi sehingga gaya dorong tidak lagi bergantung pada gesekan licin roda biasa.
3. **Analogi sehari-hari Indonesia:** Ya. Seperti ritsleting jaket atau rantai sepeda di atas gir: permukaan licin akan mudah meleset saat ditarik menanjak, tapi begitu gigi baja saling mengait, setiap langkah terkunci kuat dan tidak bisa merosot mundur.
4. **Konsekuensi visual untuk payoff:** Ya. Lebih dari 120 tahun sejak resmi dibuka pada 1 Februari 1905, jalur bergigi Jambu–Bedono masih terawat sebagai bagian dari Museum Kereta Api Ambarawa (KAI Heritage) dan menjadi satu-satunya jalur kereta rel bergigi yang masih beroperasi di Indonesia (dari segelintir yang tersisa di dunia).
5. **Sumber awal & batas bukti untuk diverifikasi penuh di Gate 2:**
   - Arsip resmi PT KAI Heritage (`heritage.kai.id` / `kai.id`) dan literatur sejarah perkeretaapian Indonesia (IRPS / buku sejarah NIS) untuk mengunci tanggal peresmian lintas Ambarawa–Secang / segmen Jambu–Bedono (1 Februari 1905), tujuan historis pembangunan NIS (termasuk keterkaitannya dengan akses pedalaman dan Benteng Willem I Ambarawa), serta panjang pasti segmen rel bergigi (sumber populer menyebut 5,6 km hingga ~6,5 km — wajib dikunci angka pastinya di Gate 2).
   - Spesifikasi teknis kemiringan maksimum (6,5% / 65 permil), ketinggian Stasiun Ambarawa, Stasiun Jambu (+479 mdpl), dan Stasiun Bedono (+711 mdpl), serta spesifikasi Lokomotif Uap Seri B25 buatan Maschinenfabrik Esslingen Jerman (tahun pembuatan 1902, bobot kerja, susunan 4 silinder / 2 silinder adhesi + 2 silinder roda gigi, sistem rem penahan saat turunan) dari minimal dua sumber (termasuk arsip KAI/akademis teknik perkeretaapian).
   - Verifikasi klaim "satu-satunya yang masih aktif di Indonesia" dan status operasional terkini rute wisata Ambarawa–Bedono (bukan sekadar Ambarawa–Tuntang) serta jumlah unit B25 yang masih operasional (seperti B2502 / B2503) sebelum ditulis ke naskah. Hindari klaim superlatif tanpa sumber (misalnya "tercuram di dunia").

## 4. Visual & Motion Intent (not final style selection)
- **Desired mood:** Tegas, bersejarah, dan mekanis-taktil: cerah sejuk pegunungan Jawa Tengah saat membuka lokomotif uap mendaki lereng hijau, tegang-dingin saat memaparkan kecuraman 6,5% dan risiko selip roda baja biasa, terang-presisi saat menyelam ke kolong lokomotif untuk membedah kait roda gigi *pinion* dengan rel tangga Riggenbach serta analogi gir/ritsleting, lalu hangat keemasan saat menutup warisan lebih dari 120 tahun yang masih melaju hari ini.
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; alternatif `stage-2d`, serta pilihan tambahan `cel-3d` dengan peringatan berat dan lama). Rekomendasi `pov-3d` dipilih karena cerita berlangsung di tempat nyata yang bisa dimasuki penonton (lereng pegunungan Ambarawa–Bedono dan kolong lokomotif di atas rel), ruang tiga dimensi membawa drama kecuraman tanjakan +479 ke +711 mdpl serta kedalaman rel, dan adegan pembuka maupun klimaks terjadi langsung di jalur lereng tersebut.
- **Motion package:** `explorer-2-5d` (default dari `style-library/channel-defaults.json`)
- **Preferred camera presets:** none (pov-3d, world shots at Gate 4)
- **Preferred object motion presets:** `puppet-sway`, `spring-pop`, `pulse-ripple` (default dari `style-library/channel-defaults.json`)
- **Sound:** Musik bed rendah sintetis, naik di titik balik dan payoff. SFX di tiap aksi fisik (hembusan uap lokomotif, ritme besi roda menapaki rel, bunyi klik-kait logam roda gigi mencengkeram rel tengah, peluit kereta uap pendek). (default dari `style-library/channel-defaults.json`)
- **Visual references:** `output/the-architales/_look-reference` (acuan tampilan dan tempo saja; seluruh adegan ditulis baru dari storyboard Rel Kereta Bergigi Ambarawa–Bedono).
- **Must preserve:** Karakter tanpa wajah, badge `THE ARCHITALES` dan judul cover dari frame 0 (`CoverBadge`), caption `NarrationCaptions` 1–2 kata, peta lokasi Ambarawa–Jambu–Bedono di awal, angka teknik jadi properti dengan pembanding skala manusia dan lokomotif nyata, ruang 3D bertekstur (`pov-3d` + `Texture`) atau 4–7 bidang kedalaman (`DepthStage`) bila `stage-2d`, tekstur buku cerita hanya di set (bukan di tokoh/caption/kartu), serta pakaian figur masinis/pekerja kereta era 1905 maupun penumpang modern yang bersumber wajar (`motion-kit/art/costumes.ts`).
- **Must avoid:** Meniru gaya lama `_legacy` (TimeForge, stickman, atau latar perkamen lama), menyalin struktur adegan `tes-edge-15s`/`tes-edge-15s-3d`/`_look-reference`, wajah karikatur tokoh nyata, klaim superlatif tanpa sumber ("tercuram/satu-satunya di dunia"), anakronisme pakaian atau kereta modern pada adegan 1905, pola kalimat AI ("bukan X, tapi Y"), dan outro/ajakan follow generik.

Style preset selection and token values are resolved separately in `.motion/style-selection.yaml`, `.motion/style-direction.md`, and `.motion/style-tokens.json`.

## 5. Sign-Off
- **Status:** APPROVED (Gate 1; staging dikunci ke `pov-3d`)
- **Date:** 2027-01-01
