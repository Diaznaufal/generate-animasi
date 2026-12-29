# Creative Brief: Fondasi Cakar Ayam Prof. Sedyatmo — Pipa Pendek Penopang Landasan Pesawat di Atas Rawa

## 1. Project Specifications
- **Channel:** The Architales (`output/the-architales/`)
- **Project slug:** `fondasi-cakar-ayam`
- **Topic:** Fondasi Cakar Ayam karya insinyur Indonesia Prof. Dr. Ir. Sedijatmo (diciptakan 1961 di Ancol, Jakarta Utara, untuk 7 menara listrik SUTT menjelang Asian Games IV 1962, lalu diterapkan pada landasan pacu dan pelataran pesawat Bandara Internasional Soekarno-Hatta, Cengkareng) — sistem pelat beton tipis dengan pipa-pipa beton vertikal pendek sedalam sekitar 2 meter yang mengunci lumpur rawa tanpa tiang pancang dalam ke lapisan tanah keras.
- **Usulan topik alternatif (jika pemilik memilih lain):**
  1. `gerbang-laut-maeslantkering` — Gerbang Laut Maeslantkering (Rotterdam, Belanda, 1997): dua lengan baja berongga raksasa yang mengapung menutup kanal pelayaran saat badai Laut Utara lalu mengisi diri dengan air agar tenggelam menahan gelombang.
  2. `sistem-irigasi-dujiangyan` — Sistem Irigasi Dujiangyan (Sichuan, Tiongkok, 256 SM): rekayasa hidraulika kuno tanpa tembok bendungan yang membelah arus Sungai Min dengan pulau batu berbentuk moncong ikan agar banjir dan sedimen terbuang otomatis lebih dari 2.200 tahun.
- **Formula:** Paradox Reveal, varian `kisah-sejarah` (default dari `motion-video-plugin/style-library/channel-defaults.json`, struktur 5 beat di `motion-scriptwriting/references/formats/kisah-sejarah.md`)
- **Core conflict / misconception:** Banyak orang mengira bangunan berat atau landasan pesawat di atas tanah rawa berlumpur wajib ditopang tiang pancang yang menembus puluhan meter hingga mencapai lapisan batu keras. Faktanya, Prof. Sedijatmo menggabungkan pelat beton tipis dengan pipa-pipa beton pendek yang justru memanfaatkan tekanan tanah pasif di sekelilingnya sehingga pelat mengambang kaku di atas lumpur dan mampu menahan beban ratusan ton.
- **Target audience:** Penonton Indonesia usia 16–40 tahun yang menyukai arsitektur, rekayasa sipil, inovasi teknologi Indonesia, dan sejarah bangunan dalam format video singkat.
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
- **Opening line (draft):** "Di atas bekas rawa berlumpur Cengkareng, landasan pesawat seberat ratusan ton berdiri kokoh hanya di atas pelat beton tipis dan ribuan pipa pendek sedalam dua meter."
- **Visual opportunity:** Layar membuka dari pesawat berbadan lebar yang mendarat mantap di landasan pacu Bandara Soekarno-Hatta, lalu kamera menyelam menembus aspal dan memperlihatkan potongan tanah rawa gelap berisi pelat beton tipis dengan deretan pipa beton pendek vertikal yang mencengkeram lumpur tanpa mencapai dasar batu.
- **Curiosity anchor:** Mengapa pelat beton tipis dengan pipa sedalam 2 meter bisa menahan menara listrik hingga pesawat ratusan ton di atas lumpur tanpa ambles atau patah?

## 3. Lolos Tes Topik & Fakta Awal (untuk diverifikasi penuh di Gate 2)
1. **Visual nyata terlihat kamera:** Ya. Peta lokasi Ancol (Jakarta Utara)–Senayan–Cengkareng (Tangerang), tujuh menara listrik SUTT di rawa berlumpur tahun 1961, siluet pohon kelapa diterpa angin di tanah lembek, potongan melintang pelat beton tipis (~10–20 cm) dengan pipa beton vertikal (diameter ~1,2 m, panjang ~1,5–2,5 m) dan panah tekanan tanah pasif, serta landasan pacu Bandara Soekarno-Hatta dengan pesawat pembanding skala.
2. **Sebab teknik dalam dua kalimat:** Ya. Saat beban berat menekan dari atas, pelat beton tipis cenderung melengkung, tetapi pipa-pipa beton yang dicor menyatu di bawahnya langsung menahan gaya lentur dengan bertumpu pada tekanan pasif tanah lumpur di sekelilingnya. Akibatnya, pelat dan massa tanah yang terkurung di dalam maupun sekitar pipa bekerja bersama sebagai rakit kaku yang menyebarkan beban secara merata di tanah lunak.
3. **Analogi sehari-hari Indonesia:** Ya. Seperti pohon kelapa yang tetap berdiri tegak diterpa angin pantai di tanah lunak: bukan karena satu pasak panjang ke dasar batu, melainkan serabut akar pendek yang mencengkeram gumpalan tanah di sekelilingnya.
4. **Konsekuensi visual untuk payoff:** Ya. Sistem buatan Indonesia tahun 1961 ini menjadi pondasi landasan pacu dan pelataran Bandara Internasional Soekarno-Hatta, jalan tol akses bandara yang menyandang nama Prof. Dr. Ir. Sedyatmo, serta memperoleh hak paten di Indonesia dan sejumlah negara industri dunia.
5. **Sumber awal & batas bukti untuk diverifikasi penuh di Gate 2:**
   - Sejarah penciptaan 1961 oleh Prof. Dr. Ir. Sedijatmo saat membangun 7 menara transmisi listrik PLN di rawa Ancol menjelang Asian Games IV 1962 — wajib diverifikasi dari minimal dua sumber (satu akademis/jurnal teknik sipil ITB/UI/HATTI atau buku biografi teknik resmi) di Gate 2.
   - Spesifikasi dimensi standar sistem Cakar Ayam (ketebalan pelat ~10–20 cm, diameter pipa ~1,2 m, tebal dinding pipa ~7–8 cm, panjang pipa ~1,5–2,5 m, jarak antar-pipa ~2–2,5 m) serta spesifikasi khusus penerapan pada landasan pacu/taxiway/apron Bandara Soekarno-Hatta (termasuk jumlah pipa jika disebut) — wajib dikunci dari publikasi teknik sipil akademis / makalah HATTI atau PU di Gate 2.
   - Daftar dan jumlah negara pemegang paten internasional (sumber populer sering menyebut "sekitar 40 negara", sedangkan catatan resmi menyebut paten di AS, Inggris, Jerman, Prancis, Belanda, Kanada, Belgia, Italia, dan Indonesia) — wajib memverifikasi angka paten resmi agar tidak melebihi bukti.
   - Catatan inspirasi pohon kelapa: verifikasi dari dokumentasi resmi/tulisan Prof. Sedijatmo atau narasi sejarah ITB agar ditulis sesuai kekuatan sumbernya.

## 4. Visual & Motion Intent (not final style selection)
- **Desired mood:** Tegas, membangkitkan rasa kagum rekayasa, dan hangat membanggakan: cerah lapang saat membuka pesawat di landasan Bandara Soekarno-Hatta, lembap-gelap dan mendesak saat mundur ke rawa berlumpur Ancol tahun 1961 menjelang Asian Games, dingin-teknis dan jernih saat membedah irisan pelat beton, pipa vertikal, dan analogi akar pohon kelapa, lalu hangat keemasan saat menampilkan warisan infrastruktur yang masih bekerja hingga kini.
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; rekomendasi awal `stage-2d`, pilihan tambahan `cel-3d` dengan peringatan), karena pemilik memilih kamera berdiri di dalam ruang 3D sehingga penonton langsung merasakan skala pesawat di landasan Bandara Soekarno-Hatta, rawa berlumpur Ancol dengan menara listrik, dan irisan 3D pelat beton beserta deretan pipa cakar ayam dari sudut tiga perempat.
- **Motion package:** `explorer-2-5d` (default dari `style-library/channel-defaults.json`)
- **Preferred camera presets:** none (pov-3d, world shots at Gate 4)
- **Preferred object motion presets:** `puppet-sway`, `spring-pop`, `pulse-ripple` (default dari `style-library/channel-defaults.json`)
- **Sound:** Musik bed rendah sintetis, naik di titik balik dan payoff. SFX di tiap aksi fisik (deru mesin pesawat mendarat, cipratan lumpur rawa, dentuman cor beton, semilir angin pohon kelapa). (default dari `style-library/channel-defaults.json`)
- **Visual references:** `output/the-architales/_look-reference` (acuan tampilan dan tempo saja; seluruh adegan ditulis baru dari storyboard Fondasi Cakar Ayam).
- **Must preserve:** Karakter tanpa wajah, badge `THE ARCHITALES` dan judul cover dari frame 0 (`CoverBadge`), caption `NarrationCaptions` 1–2 kata, peta lokasi Ancol–Senayan–Cengkareng di awal, angka teknik jadi properti dengan pembanding skala manusia/pesawat nyata, 4–7 bidang kedalaman (`DepthStage`) bila `stage-2d` atau ruang 3D bertekstur bila `pov-3d`, tekstur buku cerita hanya di set (bukan di tokoh/caption/kartu), serta pakaian figur insinyur/pekerja proyek Indonesia era 1961 dan era modern yang wajar sesuai konteks.
- **Must avoid:** Meniru gaya lama `_legacy` (TimeForge, stickman, atau latar perkamen lama), menyalin struktur adegan `tes-edge-15s`/`tes-edge-15s-3d`/`_look-reference`, wajah karikatur tokoh nyata (Prof. Sedijatmo dikenali lewat pakaian dan kartu nama jika muncul), klaim angka paten atau superlatif tanpa sumber terverifikasi, pola kalimat AI ("bukan X, tapi Y"), dan outro/ajakan follow generik.

Style preset selection and token values are resolved separately in `.motion/style-selection.yaml`, `.motion/style-direction.md`, and `.motion/style-tokens.json`.

## 5. Sign-Off
- **Status:** APPROVED (Gate 1; staging dikunci ke `pov-3d`)
- **Date:** 2026-12-29
