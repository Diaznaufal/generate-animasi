# Creative Brief: Jembatan Cirahong — Rel Kereta di Atas, Jalan Warga Tepat di Kolongnya

## 1. Project Specifications
- **Channel:** The Architales (`output/the-architales/`)
- **Project slug:** `jembatan-cirahong`
- **Topic:** Jembatan Cirahong di perbatasan Kabupaten Tasikmalaya dan Kabupaten Ciamis, Jawa Barat (dibangun mulai 1893 oleh *Staatsspoorwegen*) — jembatan rangka baja dua tingkat sepanjang 202 meter dan setinggi 66 meter di atas lembah Sungai Citanduy, tempat kereta api melintas di dek atas sementara warga melintas tepat di kolong relnya pada dek bawah.
- **Usulan topik alternatif (jika pemilik memilih lain):**
  1. `jembatan-akashi-kaikyo` — Jembatan Akashi Kaikyo (Selat Akashi, Jepang, 1998): jembatan gantung yang jarak dua menaranya bergeser hampir 1 meter akibat gempa Kobe 1995 saat masih dibangun, namun proyek tetap dilanjutkan hingga rampung dengan bentang utama 1.991 meter.
  2. `kota-bawah-tanah-derinkuyu` — Kota Bawah Tanah Derinkuyu (Kapadokia, Turki): kota batu 18 tingkat sedalam sekitar 85 meter yang tersembunyi di balik dinding ruang bawah tanah rumah warga hingga 1963, lengkap dengan puluhan sumur ventilasi vertikal dan pintu batu bundar yang hanya bisa dibuka dari dalam.
- **Formula:** Paradox Reveal, varian `kisah-sejarah` (default dari `motion-video-plugin/style-library/channel-defaults.json`, struktur 5 beat di `motion-scriptwriting/references/formats/kisah-sejarah.md`)
- **Core conflict / misconception:** Banyak orang mengira kolong rel kereta api di jembatan setinggi puluhan meter adalah ruang kosong yang berbahaya dan mustahil dijadikan jalur lalu lintas umum, apalagi pada jembatan baja buatan abad ke-19. Faktanya, konstruksi rangka batang baja menerus (*continuous steel truss*) Jembatan Cirahong dirancang menyalurkan beban kereta ke empat pilar tinggi di lembah sehingga ruang di dalam rangka bawah cukup kuat untuk menopang dek kayu jalur warga selama lebih dari 130 tahun.
- **Target audience:** Penonton Indonesia usia 16–40 tahun yang menyukai arsitektur, rekayasa sipil, perkeretaapian, dan sejarah bangunan ikonik dalam format video singkat.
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
- **Opening line (draft):** "Di atas jurang Sungai Citanduy setinggi enam puluh enam meter, kereta api melaju di atas jembatan baja tua, sementara pengendara motor justru melintas tepat di kolong relnya."
- **Visual opportunity:** Layar membuka dari tampak samping dramatis Jembatan Cirahong melintasi lembah hijau curam Sungai Citanduy: rangkaian kereta api meluncur di dek atas, kamera menukik cepat ke kolong rangka baja di bawahnya dan memperlihatkan pengendara motor melintas di dek kayu sempit satu jalur sementara sungai mengalir jauh 66 meter di bawah.
- **Curiosity anchor:** Bagaimana jembatan rangka baja buatan tahun 1893 mampu memikul gerbong kereta di atas sekaligus jalur kendaraan warga di kolongnya di atas lembah sedalam 66 meter?

## 3. Lolos Tes Topik & Fakta Awal (untuk diverifikasi penuh di Gate 2)
1. **Visual nyata terlihat kamera:** Ya. Peta lokasi perbatasan Kabupaten Tasikmalaya–Kabupaten Ciamis, tampak utuh jembatan panjang 202 m dengan 4 pilar raksasa di atas Sungai Citanduy, potongan melintang dua tingkat (rel kereta di dek atas, dek bantalan kayu satu jalur di kolong rangka bawah), serta diagram penyaluran beban segitiga rangka batang baja (*truss*).
2. **Sebab teknik dalam dua kalimat:** Ya. Rangka baja Jembatan Cirahong disusun dari rangkaian segitiga kaku (*steel truss*) yang membagi beban vertikal dan getaran kereta api lalu menyalurkannya ke empat pilar penopang tinggi di lembah. Karena batang-batang baja di sisi kiri dan kanan membentuk kotak kaku yang saling mengunci, ruang bawah di dalam rangka dapat dipasangi gelagar dan dek kayu terpisah bagi warga tanpa membangun jembatan kedua di jurang yang curam.
3. **Analogi sehari-hari Indonesia:** Ya. Seperti rak besi bertingkat yang disangga rangka segitiga menyilang di kedua sisinya: beban berat ditaruh di rak paling atas dan diteruskan langsung ke empat kaki tiang, sehingga ruang kosong di rak bawah tetap aman menopang barang ringan.
4. **Konsekuensi visual untuk payoff:** Ya. Lebih dari 130 tahun sejak dibangun pada 1893, Jembatan Cirahong masih aktif dilintasi kereta api jalur selatan Pulau Jawa setiap hari; sejak September 2021 akses dek bawah dibatasi hanya untuk sepeda motor dan pejalan kaki demi menjaga keawetan struktur bajanya.
5. **Sumber awal & batas bukti untuk diverifikasi penuh di Gate 2:**
   - Sejarah pembangunan oleh *Staatsspoorwegen* (SS) pada jalur selatan Priangan (pemasangan pilar pertama 19 Agustus 1893, tanggal selesai/peresmian jalur Manonjaya–Ciamis) — wajib diverifikasi dari arsip resmi PT KAI Heritage (`heritage.kai.id` / `kai.id`) dan sumber sejarah perkeretaapian akademis di Gate 2.
   - Dimensi utama & jumlah pilar: panjang total ~202 m, ketinggian ~66 m dari dasar/permukaan Sungai Citanduy (sebagian sumber menyebut tinggi pilar ~46 m; wajib dikunci definisi dan angka pastinya dari dokumen teknis KAI/jurnal teknik sipil di Gate 2), serta rincian 4 pilar (2 pilar rangka besi tengah dan 2 pilar batu/beton tepi).
   - Alasan historis dek ganda (*double deck*) dan peran tokoh lokal (seperti catatan mengenai Bupati Galuh/Ciamis) — wajib diperiksa apakah terverifikasi di arsip primer atau masuk kategori tradisi lisan/catatan lokal (bila belum ada sumber primer, gunakan penanda atau fokus pada efisiensi rekayasa di lembah curam).
   - Kebijakan pembatasan kendaraan roda empat sejak September 2021 berdasarkan rekomendasi keselamatan KNKT dan PT KAI Daop 2 Bandung, serta status penetapan cagar budaya resmi (tingkat kabupaten/provinsi/nasional) — wajib diverifikasi ke rilis resmi KAI / Kemendikbudristek di Gate 2.

## 4. Visual & Motion Intent (not final style selection)
- **Desired mood:** Tegas, historis, dan membangkitkan rasa kagum rekayasa: cerah-hijau hangat lembah Priangan saat membuka pemandangan jembatan di atas Sungai Citanduy, tegang-gelap saat memaparkan jurang dalam, derasnya sungai, dan bobot kereta api di atas kepala warga, dingin-teknis saat membedah rangka segitiga *truss* dan penyaluran gaya ke empat pilar, lalu hangat keemasan saat menutup warisan 130 tahun yang masih beroperasi hari ini.
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; rekomendasi awal `stage-2d`, pilihan tambahan `cel-3d` dengan peringatan), karena pemilik memilih kamera berdiri di dalam dunia 3D Jembatan Cirahong sehingga penonton langsung merasakan ketinggian 66 meter di atas lembah Sungai Citanduy, sempitnya lorong kolong rangka baja, dan sudut tiga perempat antara kereta di dek atas dan pengendara motor di dek bawah.
- **Motion package:** `explorer-2-5d` (default dari `style-library/channel-defaults.json`)
- **Preferred camera presets:** none (pov-3d, world shots at Gate 4)
- **Preferred object motion presets:** `puppet-sway`, `spring-pop`, `pulse-ripple` (default dari `style-library/channel-defaults.json`)
- **Sound:** Musik bed rendah sintetis, naik di titik balik dan payoff. SFX di tiap aksi fisik (deru kereta di atas rel, denting baja, desau angin lembah, mesin motor di dek kayu). (default dari `style-library/channel-defaults.json`)
- **Visual references:** `output/the-architales/_look-reference` (acuan tampilan dan tempo saja; seluruh adegan ditulis baru dari storyboard Jembatan Cirahong).
- **Must preserve:** Karakter tanpa wajah, badge `THE ARCHITALES` dan judul cover dari frame 0 (`CoverBadge`), caption `NarrationCaptions` 1–2 kata, peta lokasi Tasikmalaya–Ciamis di awal, angka teknik jadi properti dengan pembanding skala manusia/motor nyata, 4–7 bidang kedalaman (`DepthStage`), tekstur buku cerita hanya di set (bukan di tokoh/caption/kartu), serta pakaian figur sesuai konteks zaman/daerah (warga pengendara motor modern di adegan masa kini; bila ada figur era 1893 Priangan/pekerja SS, kostum wajib bersumber di `costumes.ts`).
- **Must avoid:** Meniru gaya lama `_legacy` (TimeForge, stickman, atau latar perkamen lama), menyalin struktur adegan `tes-edge-15s`/`tes-edge-15s-3d`/`_look-reference`, wajah karikatur tokoh nyata, klaim superlatif tanpa sumber ("terkuat/satu-satunya di dunia"), informasi keliru seolah mobil masih boleh melintas di dek bawah hari ini, dan outro/ajakan follow generik.

Style preset selection and token values are resolved separately in `.motion/style-selection.yaml`, `.motion/style-direction.md`, and `.motion/style-tokens.json`.

## 5. Sign-Off
- **Status:** APPROVED (Gate 1; staging dikunci ke `pov-3d`)
- **Date:** 2026-12-29
