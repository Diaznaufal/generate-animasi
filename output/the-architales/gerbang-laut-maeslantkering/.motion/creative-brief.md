# Creative Brief: Gerbang Laut Maeslantkering — Gerbang Baja Berongga yang Sengaja Ditenggelamkan untuk Menahan Badai

## 1. Project Specifications
- **Channel:** The Architales (`output/the-architales/`)
- **Project slug:** `gerbang-laut-maeslantkering`
- **Topic:** Gerbang Laut Maeslantkering (*Maeslant Barrier*) di mulut kanal pelayaran *Nieuwe Waterweg*, Hoek van Holland dekat Rotterdam, Belanda (diresmikan 10 Mei 1997 sebagai bagian akhir proyek *Delta Works* yang dikelola *Rijkswaterstaat*) — dua gerbang baja lengkung berongga sepanjang 210 meter dan setinggi 22 meter yang disambung lengan rangka 237 meter ke engsel bola baja berdiameter 10 meter seberat 680 ton, dikendalikan otomatis oleh sistem komputer BOS untuk mengapung menutup kanal lalu diisi air agar tenggelam menahan gelombang badai Laut Utara.
- **Usulan topik alternatif (jika pemilik memilih lain):**
  1. `teknik-putar-sosrobahu` — Teknik Putar Sosrobahu (Jakarta, 1988, Ir. Tjokorda Raka Sukawati): inovasi rekayasa Indonesia yang membangun kepala pilar jalan layang sejajar jalan lalu memutarnya 90 derajat di atas lapisan oli bertekanan tinggi tanpa menutup jalan macet di bawahnya.
  2. `sistem-irigasi-dujiangyan` — Sistem Irigasi Dujiangyan (Sichuan, Tiongkok, 256 SM): rekayasa hidraulika kuno tanpa tembok bendungan yang membelah Sungai Min lewat pulau batu berbentuk moncong ikan agar banjir dan lumpur terbuang otomatis selama lebih dari 2.200 tahun.
- **Formula:** Paradox Reveal, varian `kisah-sejarah` (default dari `motion-video-plugin/style-library/channel-defaults.json`, struktur 5 beat di `motion-scriptwriting/references/formats/kisah-sejarah.md`)
- **Core conflict / misconception:** Banyak orang mengira penghalang badai laut raksasa harus berupa tembok bendungan permanen atau pintu baja pejal yang diturunkan dari atas. Faktanya, menutup kanal pelayaran utama menuju Pelabuhan Rotterdam secara permanen akan melumpuhkan kapal kargo, sehingga insinyur Belanda membuat dua gerbang baja berongga yang bisa mengapung keluar seperti kapal, lalu diisi air sungai agar tenggelam kokoh di dasar kanal saat badai datang.
- **Target audience:** Penonton Indonesia usia 16–40 tahun yang menyukai arsitektur, rekayasa sipil, mega-proyek infrastruktur, dan inovasi penahan banjir/badai dalam format video singkat.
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
- **Opening line (draft):** "Di mulut Pelabuhan Rotterdam, dua gerbang baja berongga setinggi gedung tujuh lantai justru diisi air agar tenggelam menahan badai Laut Utara."
- **Visual opportunity:** Layar membuka dari sudut tepi kanal *Nieuwe Waterweg* di tengah angin badai, memperlihatkan dua gerbang baja putih lengkung setinggi 22 meter yang perlahan berayun menutup jalur kapal kargo, lalu kamera menyelam memperlihatkan katup ruang pemberat terbuka sehingga air membanjiri bagian dalam gerbang hingga tenggelam mengunci dasar beton kanal.
- **Curiosity anchor:** Mengapa gerbang penahan badai seberat ribuan ton dibuat berongga lalu sengaja ditenggelamkan, dan bagaimana engsel raksasa di darat menahan dorongan ombak Laut Utara tanpa patah?

## 3. Lolos Tes Topik & Fakta Awal (untuk diverifikasi penuh di Gate 2)
1. **Visual nyata terlihat kamera:** Ya. Peta lokasi Laut Utara–Hoek van Holland–kanal *Nieuwe Waterweg*–Rotterdam, kapal kargo besar melintas kanal selebar 360 meter, dok kering di kedua tepi kanal, dua gerbang lengkung baja (panjang 210 m, tinggi 22 m, tebal 15 m) dengan lengan rangka baja (~237 m) dan figur teknisi pembanding skala, engsel bola baja berdiameter 10 meter seberat 680 ton, potongan ruang pemberat yang terisi air saat gerbang tenggelam ke dasar kanal, serta layar sistem komputer otomatis BOS.
2. **Sebab teknik dalam dua kalimat:** Ya. Saat sistem komputer BOS memprediksi pasang badai mencapai tiga meter di atas permukaan rujukan NAP di Rotterdam, dok kering dibanjiri agar dua gerbang berongga yang kosong mengapung dan mudah digeser melintasi kanal selebar 360 meter. Begitu keduanya bertemu di tengah, katup membuka untuk mengisi ruang dalam dengan air sehingga gerbang tenggelam duduk di ambang beton dasar kanal, sementara engsel bola 10 meter menyalurkan tekanan gelombang ke fondasi darat tanpa membuat rangka baja patah.
3. **Analogi sehari-hari Indonesia:** Ya. Seperti botol kosong di atas air: saat kosong ia ringan mengapung dan gampang digeser, tetapi begitu diisi penuh air ia langsung tenggelam berat dan susah didorong arus.
4. **Konsekuensi visual untuk payoff:** Ya. Diresmikan tahun 1997 sebagai penutup proyek *Delta Works*, Maeslantkering menjaga Rotterdam tetap aman tanpa menghalangi jalur kapal sehari-hari, dan pada Desember 2023 saat Badai Pia untuk pertama kalinya menutup penuh secara otomatis pada ambang darurat sebenarnya.
5. **Sumber awal & batas bukti untuk diverifikasi penuh di Gate 2:**
   - Dokumen resmi pengelola *Rijkswaterstaat* (`rijkswaterstaat.nl`) dan *Delta Programme* untuk mengunci dimensi resmi: lebar kanal 360 m, panjang tiap gerbang 210 m, tinggi 22 m, tebal 15 m, panjang lengan rangka ~237 m, berat gerbang/struktur baja, serta dimensi engsel bola (*bolscharnier*: diameter 10 m, berat 680 ton).
   - Verifikasi cara kerja sistem komputer otomatis BOS (*Beslissings- en Ondersteuningssysteem*) dan ambang penutupan resmi (+3,0 m NAP di Rotterdam / +2,9 m NAP di Dordrecht), waktu penutupan (~2 jam: ~30 menit berayun mengapung + ~1,5 jam pengisian air hingga tenggelam), serta beban horizontal maksimum yang ditahan (~35.000 ton / ~350 MN) dari publikasi teknik *Rijkswaterstaat* dan kontraktor *Hollandia* / literatur rekayasa sipil di Gate 2.
   - Verifikasi sejarah penutupan resmi: peresmian 10 Mei 1997, penutupan uji/verifikasi saat badai 2007 dan 2018 (ambang diturunkan sementara), serta penutupan darurat otomatis pertama pada ambang penuh saat Badai Pia 21 Desember 2023 — pastikan rincian status penutupan ditulis akurat sesuai sumber resmi *Rijkswaterstaat*.

## 4. Visual & Motion Intent (not final style selection)
- **Desired mood:** Tenang-sibuk lalu mendebarkan dan presisi: cerah berangin saat kapal kargo melintas kanal Rotterdam di pembuka, gelap-badai biru dingin saat gelombang Laut Utara naik dan komputer BOS memberi sinyal penutupan, jernih-teknis saat membedah ruang pemberat yang diisi air dan engsel bola 10 meter yang bekerja seperti sendi bahu, lalu hangat keemasan saat menampilkan kanal yang tenang kembali setelah badai berlalu.
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; alternatif `stage-2d`, serta opsi tambahan `cel-3d` dengan peringatan berat dan lama), karena cerita bergerak di ruang nyata berskala kolosal (tepi kanal *Nieuwe Waterweg*, ruang engsel bola 10 meter, dan bentangan dua gerbang setinggi 22 meter), sudut pandang manusia mendongak memberi rasa skala yang kuat, serta adegan pembuka dan klimaks sama-sama bertumpu pada kedalaman ruang arsitektur tempat gerbang berayun dan tenggelam.
- **Motion package:** `explorer-2-5d` (default dari `style-library/channel-defaults.json`)
- **Preferred camera presets:** none (pov-3d, world shots at Gate 4)
- **Preferred object motion presets:** `puppet-sway`, `spring-pop`, `pulse-ripple` (default dari `style-library/channel-defaults.json`)
- **Sound:** Musik bed rendah sintetis, naik di titik balik dan payoff. SFX di tiap aksi fisik (klakson kapal kargo, deru angin badai dan ombak, bunyi bip sistem BOS, derit engsel baja, gemuruh air mengisi tangki pemberat). (default dari `style-library/channel-defaults.json`)
- **Visual references:** `output/the-architales/_look-reference` (acuan tampilan dan tempo saja; seluruh adegan ditulis baru dari storyboard Gerbang Laut Maeslantkering).
- **Must preserve:** Karakter tanpa wajah, badge `THE ARCHITALES` dan judul cover dari frame 0 (`CoverBadge`), caption `NarrationCaptions` 1–2 kata, peta lokasi Laut Utara–Hoek van Holland–Rotterdam di awal, angka teknik jadi properti dengan pembanding skala manusia/kapal nyata, ruang 3D bertekstur (`pov-3d` + `Texture`) atau 4–7 bidang kedalaman (`DepthStage`) bila `stage-2d`, tekstur buku cerita hanya di set (bukan di tokoh/caption/kartu), serta pakaian figur teknisi pelabuhan/insinyur Belanda modern yang wajar.
- **Must avoid:** Meniru gaya lama `_legacy` (TimeForge, stickman, atau latar perkamen lama), menyalin struktur adegan `tes-edge-15s`/`tes-edge-15s-3d`/`_look-reference`, klaim superlatif tanpa sumber, melebih-lebihkan jumlah penutupan darurat (bedakan uji tahunan/verifikasi dari penutupan darurat Desember 2023), pola kalimat AI ("bukan X, tapi Y"), dan outro/ajakan follow generik.

Style preset selection and token values are resolved separately in `.motion/style-selection.yaml`, `.motion/style-direction.md`, and `.motion/style-tokens.json`.

## 5. Sign-Off
- **Status:** APPROVED (Gate 1; staging dikunci ke `pov-3d`)
- **Date:** 2026-12-30
