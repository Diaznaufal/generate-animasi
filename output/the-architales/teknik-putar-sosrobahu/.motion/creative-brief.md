# Creative Brief: Teknik Putar Sosrobahu — Balok Beton 480 Ton yang Diputar 90 Derajat di Atas Lapisan Oli

## 1. Project Specifications
- **Channel:** The Architales (`output/the-architales/`)
- **Project slug:** `teknik-putar-sosrobahu`
- **Topic:** Teknik Putar Sosrobahu (*Landasan Putar Bebas Hambatan* / LPBH) karya insinyur sipil Indonesia Ir. Tjokorda Raka Sukawati (PT Hutama Karya) pada pembangunan jalan tol layang Cawang–Tanjung Priok (Tol Wiyoto Wiyono) di atas Jalan By Pass Ahmad Yani, Jakarta, dengan pemutaran perdana 27 Juli 1988 — metode mengecor balok kepala pilar (*pier head*) beton sepanjang sekitar 22 meter seberat sekitar 480 ton dalam posisi sejajar median jalan, lalu memompa oli hidrolik bertekanan tinggi (~78 kg/cm²) ke celah dua piringan baja agar balok berputar mulus 90 derajat melintang tanpa menutup arus lalu lintas padat di bawahnya.
- **Usulan topik alternatif (jika pemilik memilih lain):**
  1. `jembatan-air-magdeburg` — Jembatan Air Magdeburg (Jerman, 2003): jembatan kanal beton-baja sepanjang 918 meter tempat kapal kargo berlayar menyeberangi Sungai Elbe di bawahnya, sementara beban total jembatan tidak bertambah saat kapal melintas berkat prinsip Archimedes.
  2. `sistem-irigasi-dujiangyan` — Sistem Irigasi Dujiangyan (Sichuan, Tiongkok, 256 SM): rekayasa hidraulika kuno tanpa tembok bendungan yang membelah Sungai Min lewat pulau batu berbentuk moncong ikan sehingga air irigasi masuk teratur serta banjir dan lumpur terbuang otomatis lebih dari 2.200 tahun.
- **Formula:** Paradox Reveal, varian `kisah-sejarah` (default dari `motion-video-plugin/style-library/channel-defaults.json`, struktur 5 beat di `motion-scriptwriting/references/formats/kisah-sejarah.md`)
- **Core conflict / misconception:** Banyak orang mengira membangun jalan layang melintang di atas jalan raya padat pasti memaksa penutupan jalan total atau pembongkaran besar agar perancah kepala pilar bisa dipasang. Faktanya, Ir. Tjokorda Raka Sukawati mengecor kepala pilar beton ratusan ton sejajar median jalan, lalu memanfaatkan lapisan tipis oli hidrolik bertekanan tinggi di antara dua piringan baja sehingga gesekan nyaris hilang dan balok bisa diputar 90 derajat di atas kendaraan yang tetap melintas.
- **Target audience:** Penonton Indonesia usia 16–40 tahun yang menyukai arsitektur, rekayasa sipil, inovasi teknologi Indonesia, dan kisah konstruksi infrastruktur dalam format video singkat.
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
- **Opening line (draft):** "Di atas Jalan Ahmad Yani Jakarta yang macet tahun 1988, balok beton jalan layang seberat empat ratus delapan puluh ton diputar sembilan puluh derajat di atas lapisan oli tanpa menutup jalan di bawahnya."
- **Visual opportunity:** Layar membuka dari sudut tepi Jalan Ahmad Yani tahun 1988 yang padat mobil dan bus kota, kamera mendongak ke pilar beton di median jalan tempat balok kepala pilar sepanjang 22 meter perlahan berputar 90 derajat dari posisi sejajar menjadi melintang di atas arus kendaraan, lalu menyelam ke irisan dua piringan baja LPBH yang dialiri oli hidrolik bertekanan tinggi.
- **Curiosity anchor:** Bagaimana balok beton seberat 480 ton bisa diputar mulus 90 derajat di udara tanpa derek raksasa dan tanpa menghentikan lalu lintas di bawahnya?

## 3. Lolos Tes Topik & Fakta Awal (untuk diverifikasi penuh di Gate 2)
1. **Visual nyata terlihat kamera:** Ya. Peta lokasi koridor Cawang–Jalan Ahmad Yani–Tanjung Priok (Jakarta), ruas jalan padat kendaraan era akhir 1980-an, tiang pilar di median jalan dengan kepala pilar beton (~22 m, ~480 ton) dicor sejajar jalan, potongan mekanisme dua piringan baja LPBH (*Landasan Putar Bebas Hambatan*) dengan pompa oli hidrolik dan meteran tekanan (~78 kg/cm²), gerakan putar 90 derajat melintang di atas mobil yang tetap lewat, serta contoh penerapan di jalan layang luar negeri.
2. **Sebab teknik dalam dua kalimat:** Ya. Kepala pilar beton dicor sejajar median jalan agar tidak memakan lajur kendaraan, sambil ditumpu dua piringan baja khusus (LPBH) di puncak tiang. Saat oli hidrolik dipompa ke ruang antar-piringan bertekanan sekitar 78 kg/cm² sesuai hukum Pascal, lapisan tipis oli sedikit mengangkat balok beton sehingga gesekannya nyaris hilang dan beban ratusan ton dapat diputar 90 derajat dengan dorongan ringan sebelum ruang oli dicor mati.
3. **Analogi sehari-hari Indonesia:** Ya. Seperti piring kaca berat di atas meja yang baru disiram minyak goreng: semula seret tidak bergeming, lalu langsung meluncur enteng diputar hanya dengan dorongan pelan.
4. **Konsekuensi visual untuk payoff:** Ya. Setelah pemutaran perdana sukses pada malam 27 Juli 1988 dan diberi nama Sosrobahu pada 1989, teknologi Indonesia ini dipakai pada ratusan pilar Tol Cawang–Tanjung Priok, meraih hak paten di Jepang, Malaysia, Filipina, dan Indonesia, serta diadopsi untuk jalan layang luar negeri seperti Metro Manila Skyway dan proyek di Malaysia.
5. **Sumber awal & batas bukti untuk diverifikasi penuh di Gate 2:**
   - Arsip PT Hutama Karya, Kementerian PUPR, dan publikasi akademis teknik sipil (ITB/UGM/UB) untuk mengunci spesifikasi resmi Tol Cawang–Tanjung Priok (Tol Wiyoto Wiyono): tanggal pemutaran perdana (27 Juli 1988), dimensi dan rentang berat kepala pilar (~22 m, ~480 ton; cek apakah 480 ton adalah bobot uji perdana atau bobot rata-rata), serta jumlah total pilar Sosrobahu pada proyek tersebut.
   - Dokumen teknik LPBH (*Landasan Putar Bebas Hambatan*) dan dokumen paten Ir. Tjokorda Raka Sukawati (termasuk tahun paten Jepang 1992, Indonesia 1995, Malaysia, dan Filipina; verifikasi juga status paten AS jika ingin disebut) untuk mengunci prinsip kerja dua piringan baja, tekanan hidrolik 78 kg/cm², durasi putaran, dan cara penguncian permanen setelah berputar 90 derajat.
   - Verifikasi angka penerapan luar negeri (seperti jumlah pilar di Metro Manila Skyway Filipina dan Kuala Lumpur Malaysia) dari minimal dua sumber (termasuk satu sumber akademis/resmi) sebelum angka spesifik masuk naskah; klaim anekdot "angka 78 dari inspirasi/wangsit" atau kisah proyek Seattle tidak dipakai kecuali terkonfirmasi sumber primer yang kredibel.

## 4. Visual & Motion Intent (not final style selection)
- **Desired mood:** Padat-sibuk lalu tegang-malam dan kagum-presisi: cerah sibuk khas jalan raya Jakarta akhir 1980-an saat membuka kemacetan Jalan Ahmad Yani, biru malam penuh ketegangan pada adegan uji putar malam 27 Juli 1988 di bawah lampu sorot proyek, jernih-teknis saat membedah piringan baja LPBH, aliran oli hidrolik, dan analogi piring di atas minyak, lalu hangat keemasan saat jalan layang selesai terbentang dan dipakai di berbagai kota.
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; alternatif `stage-2d`, serta pilihan tambahan `cel-3d` dengan peringatan berat dan lama), karena cerita berlangsung di ruang nyata yang bisa dimasuki penonton (tepi dan median Jalan Ahmad Yani Jakarta di bawah pilar beton), penonton mendongak merasakan skala balok 22 meter di atas kepala, ruang tiga dimensi menjadi inti drama saat balok 480 ton berputar horizontal 90 derajat dari sejajar menjadi melintang di atas arus mobil, dan adegan pembuka serta klimaks sama-sama terjadi di ruang jalan layang tersebut.
- **Motion package:** `explorer-2-5d` (default dari `style-library/channel-defaults.json`)
- **Preferred camera presets:** none (pov-3d, world shots at Gate 4)
- **Preferred object motion presets:** `puppet-sway`, `spring-pop`, `pulse-ripple` (default dari `style-library/channel-defaults.json`)
- **Sound:** Musik bed rendah sintetis, naik di titik balik dan payoff. SFX di tiap aksi fisik (deru lalu lintas dan klakson jalan raya, dengung pompa hidrolik, bunyi desis tekanan oli, derit pelan baja berputar, bunyi kunci klik saat pas 90 derajat). (default dari `style-library/channel-defaults.json`)
- **Visual references:** `output/the-architales/_look-reference` (acuan tampilan dan tempo saja; seluruh adegan ditulis baru dari storyboard Teknik Putar Sosrobahu).
- **Must preserve:** Karakter tanpa wajah, badge `THE ARCHITALES` dan judul cover dari frame 0 (`CoverBadge`), caption `NarrationCaptions` 1–2 kata, peta lokasi koridor Cawang–Ahmad Yani–Tanjung Priok di awal, angka teknik jadi properti dengan pembanding skala manusia dan mobil nyata, ruang 3D bertekstur (`pov-3d` + `Texture`) atau 4–7 bidang kedalaman (`DepthStage`) bila `stage-2d`, tekstur buku cerita hanya di set (bukan di tokoh/caption/kartu), serta pakaian figur insinyur/pekerja konstruksi Indonesia era 1988 (helm proyek, kemeja kerja) yang wajar.
- **Must avoid:** Meniru gaya lama `_legacy` (TimeForge, stickman, atau latar perkamen lama), menyalin struktur adegan `tes-edge-15s`/`tes-edge-15s-3d`/`_look-reference`, wajah karikatur tokoh nyata (Ir. Tjokorda Raka Sukawati dikenali lewat pakaian kerja dan kartu nama jika muncul), klaim superlatif atau angka paten/pilar luar negeri tanpa sumber terverifikasi, pola kalimat AI ("bukan X, tapi Y"), dan outro/ajakan follow generik.

Style preset selection and token values are resolved separately in `.motion/style-selection.yaml`, `.motion/style-direction.md`, and `.motion/style-tokens.json`.

## 5. Sign-Off
- **Status:** APPROVED (Gate 1; staging dikunci ke `pov-3d`)
- **Date:** 2026-12-30
