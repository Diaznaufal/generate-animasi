# Creative Brief: Sistem Irigasi Dujiangyan — Pengendali Banjir Tanpa Tembok Bendungan Sejak 256 SM

## 1. Project Specifications
- **Channel:** The Architales (`output/the-architales/`)
- **Project slug:** `sistem-irigasi-dujiangyan`
- **Topic:** Sistem Irigasi Dujiangyan di Sichuan, Tiongkok (dibangun sekitar tahun 256 SM oleh Li Bing, gubernur sekaligus insinyur hidraulika Negara Qin) — rekayasa pengairan tanpa tembok bendungan yang membelah Sungai Min lewat tanggul pulau berbentuk moncong ikan (*Yuzui*), saluran pelimpah rendah (*Feishayan*), dan bukaan tebing berpahat (*Baopingkou* selebar sekitar 20–30 meter). Alih-alih menyumbat sungai dengan dinding penahan, sistem ini memanfaatkan bentuk belokan sungai dan keranjang bambu berisi batu (*zhulong*) agar saat kemarau sekitar 60% air mengalir ke kanal dalam untuk sawah, sementara saat banjir rasio berbalik membuang sekitar 60% air bah beserta pasir dan kerikil ke kanal luar secara otomatis. Sistem ini telah bekerja lebih dari 2.250 tahun, tetap mengairi lebih dari 530.000 hektar lahan Dataran Chengdu hingga hari ini, dan ditetapkan sebagai Warisan Dunia UNESCO pada tahun 2000.
- **Usulan topik alternatif (jika pemilik memilih lain):**
  1. `menara-angin-yazd` — Menara Angin Badgir Dowlat Abad, Yazd, Iran (~1750): menara tanah liat segi delapan setinggi 33,8 meter yang menyejukkan ruangan di tengah gurun panas tanpa listrik dengan menangkap angin dari delapan arah lalu mengalirkannya melintasi kanal air bawah tanah *qanat* (Warisan Dunia UNESCO).
  2. `terowongan-aungan-subak-bali` — Terowongan Air Aungan Subak, Bali (tercatat sejak Prasasti Bebetin 896 M): terowongan irigasi bawah tanah yang dipahat menembus bukit vulkanik tanpa pompa dan hanya mengandalkan kemiringan gravitasi serta lubang udara vertikal (*song udara*) untuk mengairi persawahan berundak (Warisan Dunia UNESCO 2012).
- **Formula:** Paradox Reveal, varian `kisah-sejarah` (default dari `motion-video-plugin/style-library/channel-defaults.json`, struktur 5 beat di `motion-scriptwriting/references/formats/kisah-sejarah.md`)
- **Core conflict / misconception:** Banyak orang mengira satu-satunya cara menjinakkan sungai rawan banjir adalah menutup alirannya dengan tembok bendungan tinggi dan pintu baja. Faktanya, sejak tahun 256 SM, Li Bing membiarkan Sungai Min tetap mengalir terbuka dan mengarahkan arus lewat bentuk tanggul serta belokan sungai, sehingga pembagian air irigasi dan pembuangan banjir beserta lumpur bekerja otomatis oleh gravitasi.
- **Target audience:** Penonton Indonesia usia 16–40 tahun yang menyukai arsitektur, rekayasa sipil, sejarah teknologi kuno, dan mekanisme kerja bangunan dalam format video singkat.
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
- **Opening line (draft):** "Di Sichuan, Tiongkok, sistem pengendali banjir dari tahun 256 SM masih mengairi ratusan ribu hektar sawah hari ini tanpa satu pun tembok bendungan yang menyumbat sungainya."
- **Visual opportunity:** Layar membuka dari ujung pulau tanggul batu *Yuzui* di tengah Sungai Min yang deras, kamera berdiri di atas tanggul membelah dua cabang sungai di kanan-kiri lalu meluncur menuju bukaan tebing berpahat *Baopingkou* dan melihat air bah meluap melewati ambang rendah *Feishayan* sementara kerikil tersapu keluar.
- **Curiosity anchor:** Bagaimana sebuah sistem pengairan dari abad ke-3 SM bisa membagi air irigasi, membuang banjir, dan menyaring kerikil secara otomatis selama lebih dari 2.250 tahun tanpa tembok penutup?

## 3. Lolos Tes Topik & Fakta Awal (untuk diverifikasi penuh di Gate 2)
1. **Visual nyata terlihat kamera:** Ya. Peta lokasi Sichuan (Sungai Min menuju Dataran Chengdu), ancaman banjir musiman Sungai Min yang dulu menenggelamkan lembah, figur pekerja menyusun keranjang bambu berisi batu (*zhulong*) membentuk pulau tanggul *Yuzui*, skala bukaan tebing *Baopingkou* (~20–30 m lebar) dengan figur pekerja sebagai pembanding ukuran, animasi aliran air kemarau vs banjir (~60/40) serta limpasan sedimen lewat *Feishayan*, dan hamparan sawah subur Dataran Chengdu masa kini.
2. **Sebab teknik dalam dua kalimat:** Ya. Pulau tanggul *Yuzui* membelah Sungai Min di tikungan alami menjadi saluran dalam yang sempit-dalam dan saluran luar yang lebar-dangkal. Saat kemarau sekitar 60% air mengalir ke saluran dalam untuk irigasi, sedangkan saat banjir arus deras dan pusaran belokan sungai membalikkan pembagian sehingga sekitar 60% air bah bersama pasir serta kerikil terbuang ke saluran luar melewati ambang *Feishayan*, sementara mulut tebing *Baopingkou* menahan debit agar tidak meluap ke kota.
3. **Analogi sehari-hari Indonesia:** Ya. Seperti selokan berbelok yang punya bibir pembuangan rendah di tepinya: saat hujan kecil air tenang mengalir masuk ke saluran sawah, tapi saat banjir deras air berlebih dan lumpur otomatis meluap keluar lewat bibir samping tanpa perlu pintu besi.
4. **Konsekuensi visual untuk payoff:** Ya. Dibangun sekitar tahun 256 SM, Dujiangyan mengubah Dataran Chengdu yang dulu rawan banjir-kering menjadi lumbung pangan subur, tetap berfungsi lebih dari 2.250 tahun dengan cakupan irigasi modern lebih dari 530.000 hektar, dan ditetapkan sebagai Warisan Dunia UNESCO pada tahun 2000.
5. **Sumber awal & batas bukti untuk diverifikasi penuh di Gate 2:**
   - UNESCO World Heritage Centre (*Mount Qingcheng and the Dujiangyan Irrigation System*, terdaftar tahun 2000) untuk mengunci tahun pembangunan (~256 SM), perancang Li Bing (Negara Qin), tiga komponen utama (*Yuzui*, *Feishayan*, *Baopingkou*), lebar bukaan *Baopingkou* (~20 m), serta luas irigasi modern (>530.000–668.700 ha).
   - Publikasi teknik hidraulika akademis (kajian mekanika fluida aliran belokan dan pemisahan sedimen pada Dujiangyan di jurnal hidrologi/teknik sipil) untuk memverifikasi mekanisme rasio aliran ~60/40 (kemarau vs banjir) dan penyapuan sedimen tanpa melebih-lebihkan.
   - Batas fakta yang wajib dijaga di Gate 2: jangan mengklaim sistem ini "tidak pernah butuh perawatan" atau "tidak pernah banjir sama sekali" (pengerukan sedimen berkala dan perbaikan tanggul tetap dilakukan dari dulu hingga kini); bedakan kisah rinci rakyat/mitos (seperti pemecahan batu api-air atau kisah putra Li Bing) dengan penanda tradisi bila disebut, atau fokus pada mekanisme hidraulika yang terverifikasi; catat rekonstruksi kostum era Negara Qin di `Fakta & Sumber`.

## 4. Visual & Motion Intent (not final style selection)
- **Desired mood:** Gagah-segar lalu tegang-deras dan jernih-teknis: biru-toska arus Sungai Min dengan tebing hangat saat membuka kejutan sungai tanpa tembok bendungan, biru-kelabu penuh ketegangan saat banjir musiman meluap mengancam Dataran Chengdu, jernih-presisi saat membedah cara kerja *Yuzui*, *Feishayan*, *Baopingkou*, dan analogi selokan berbelok, lalu hangat keemasan saat sawah Dataran Chengdu terairi tenang selama lebih dari 2.250 tahun.
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; alternatif `stage-2d`, serta opsi tambahan `cel-3d` dengan peringatan berat dan lama), karena cerita bergerak di tempat nyata yang bisa dimasuki penonton (ujung pulau tanggul *Yuzui*, ambang *Feishayan*, dan celah tebing *Baopingkou*), skala ruang sungai dan luapan banjir membawa drama utama, pekerja menyusun keranjang batu langsung di tepi tanggul, serta adegan pembuka dan klimaks terjadi di lanskap sungai tersebut.
  - *Alternatif (`stage-2d`):* panggung datar 2D dengan 4–7 bidang kedalaman (`DepthStage`) dan diagram pembagian aliran 60/40 yang lebih cepat dibangun.
  - *Opsi tambahan (`cel-3d`, dengan peringatan):* Berat dan lama. Setiap tempat, properti dan tokoh dimodel dengan kode per video, jadi pembuatannya jauh lebih lama daripada `stage-2d` atau `pov-3d`. Render butuh GPU (`--gl=angle`): 21 detik untuk 10 detik video di PC dengan GTX 1060; di laptop tanpa GPU khusus belum pernah diukur dan bisa jauh lebih lama. Belum ada video `cel-3d` yang terbit.
- **Motion package:** `explorer-2-5d` (default dari `style-library/channel-defaults.json`)
- **Preferred camera presets:** none (pov-3d, world shots at Gate 4)
- **Preferred object motion presets:** `puppet-sway`, `spring-pop`, `pulse-ripple` (default dari `style-library/channel-defaults.json`)
- **Sound:** Musik bed rendah sintetis, naik di titik balik dan payoff. SFX di tiap aksi fisik (deru arus Sungai Min, hempasan banjir di tanggul, gesekan keranjang bambu dan batu *zhulong* dijatuhkan ke air, pusaran air meluap di ambang *Feishayan*, aliran tenang masuk ke saluran sawah). (default dari `style-library/channel-defaults.json`)
- **Humor:** Tidak diperlukan; nada utama tegas, antusias, dan informatif menghormati sejarah rekayasa (default dari `style-library/channel-defaults.json`).
- **Visual references:** `output/the-architales/_look-reference` (acuan tampilan dan tempo saja; seluruh adegan ditulis baru dari storyboard Sistem Irigasi Dujiangyan).
- **Must preserve:** Karakter tanpa wajah (termasuk Li Bing dikenali dari pakaian dan kartu nama, tanpa wajah karikatur), badge `THE ARCHITALES` dan judul cover dari frame 0 (`CoverBadge`), caption `NarrationCaptions` 1–2 kata, peta lokasi Sichuan (Sungai Min–Dujiangyan–Dataran Chengdu) di awal, angka teknik jadi properti dengan pembanding skala manusia nyata, ruang 3D bertekstur (`pov-3d` + `Texture`) atau 4–7 bidang kedalaman (`DepthStage`) bila `stage-2d`, tekstur buku cerita hanya di set (bukan di tokoh/caption/kartu), serta pakaian pekerja dan pejabat Tiongkok era Negara Qin (~256 SM) yang bersumber (tambah entri kostum bersumber dengan status `rekonstruksi` di `costumes.ts` & `Fakta & Sumber` sebelum Gate 4).
- **Must avoid:** Meniru gaya lama `_legacy` (TimeForge, stickman, atau latar perkamen lama), menyalin struktur adegan `tes-edge-15s`/`tes-edge-15s-3d`/`_look-reference`, klaim superlatif tanpa sumber ("terkuat di dunia", "tak pernah rusak"), wajah karikatur tokoh nyata, pola kalimat AI ("bukan X, tapi Y"), dan outro/ajakan follow generik.

Style preset selection and token values are resolved separately in `.motion/style-selection.yaml`, `.motion/style-direction.md`, and `.motion/style-tokens.json`.

## 5. Sign-Off
- **Status:** APPROVED (Gate 1; staging dikunci ke `pov-3d`)
- **Date:** 2026-12-31
