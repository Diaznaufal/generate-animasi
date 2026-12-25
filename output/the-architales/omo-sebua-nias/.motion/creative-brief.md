# Creative Brief: Omo Sebua Nias — Rumah Kayu Tanpa Paku Penahan Gempa

## 1. Project Specifications
- **Channel:** The Architales (`output/the-architales/`)
- **Project slug:** `omo-sebua-nias`
- **Topic:** Omo Sebua di Desa Adat Bawömataluo, Nias Selatan — rumah adat kayu raksasa tanpa paku besi yang bertahan melewati gempa megathrust 28 Maret 2005 (Mw 8,6) berkat tiang silang *ndriwa* dan fondasi batu umpak.
- **Formula:** Paradox Reveal, varian `kisah-sejarah` (default dari `motion-video-plugin/style-library/channel-defaults.json`, struktur 5 beat di `motion-scriptwriting/references/formats/kisah-sejarah.md`)
- **Core conflict / misconception:** Orang mengira bangunan beton bertulang baja pasti lebih aman saat gempa daripada rumah kayu tradisional tanpa paku. Saat gempa Nias 2005 merobohkan banyak bangunan beton modern, struktur kayu lentur Omo Sebua justru tetap berdiri.
- **Target audience:** Penonton Indonesia usia 16–40 tahun penyuka sejarah Nusantara, arsitektur, rekayasa sipil, dan fakta sains-teknik visual berdurasi singkat.
- **Platform:** YouTube Shorts, TikTok, Instagram Reels
- **Aspect ratio:** `9:16` Portrait
- **Resolution:** `1080x1920`
- **Safe zones:** `top >= 220px, bottom >= 320px, side >= 40px`
- **Target duration:** 60–70 seconds (~1800–2100 frames @ 30fps)
- **Voiceover:** Ya, Edge-TTS `id-ID-ArdiNeural` (catatan mesin lokal: tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)
- **Target TTS WPM:** ~160 WPM (~2,7 kata/detik), ~165–190 kata (dikalibrasi ulang dari durasi audio nyata di Gate 2/5)
- **Burned-in captions:** Ya (`NarrationCaptions` dari `motion-kit`, 1–2 kata per tampilan, posisi tengah ~70% tinggi frame)

## 2. Narrative Hook
- **Hook archetype:** Inversion Hook (`formats/kisah-sejarah.md`)
- **Opening line (draft):** "Bukan gedung beton modern, rumah kayu tanpa paku di Nias ini justru bertahan melewati gempa 8,6 magnitudo."
- **Visual opportunity:** Layar membuka langsung di Desa Bawömataluo saat tanah berguncang: gedung beton di sisi kiri retak dan ambruk, sedangkan siluet atap menjulang Omo Sebua di sisi kanan bergoyang lentur lalu kembali tegak.
- **Curiosity anchor:** Bagaimana rumah kayu raksasa tanpa sebatang paku besi bisa menahan gempa megathrust yang merobohkan beton?

## 3. Lolos Tes Topik & Fakta Awal (untuk diverifikasi penuh di Gate 2)
1. **Visual nyata terlihat kamera:** Ya. Atap raksasa menjulang (proporsi vertikal pas untuk 9:16), kolong tiang miring *ndriwa*, dan batu umpak yang membiarkan tiang bergeser saat gempa.
2. **Sebab teknik dalam dua kalimat:** Ya. Tiang rumah tidak ditanam ke tanah melainkan duduk di atas batu datar sebagai peredam gerak tanah (*base isolation*), lalu dikunci tiang silang miring *ndriwa* dan pasak kayu lentur yang menyerap gaya geser gempa.
3. **Analogi sehari-hari Indonesia:** Ya. Seperti meja kayu di atas ubin licin saat lantai digoyang—ia ikut bergeser sedikit, bukan patah di kakinya seperti tiang yang dicor mati.
4. **Konsekuensi visual untuk payoff:** Ya. Omo Sebua Bawömataluo masih berdiri hingga hari ini dan kawasannya ditetapkan sebagai Cagar Budaya Nasional.
5. **Sumber awal (diverifikasi ulang ke sumber primer/akademis di Gate 2):**
   - USGS: Gempa Nias–Simeulue 28 Maret 2005 tercatat berkekuatan Mw 8,6.
   - SK Mendikbud No. 186/M/2017 (6 Juli 2017): Kawasan permukiman tradisional Desa Bawömataluo ditetapkan sebagai Kawasan Cagar Budaya Peringkat Nasional; masuk daftar tunggu (Tentative List) UNESCO sejak 2009.
   - Kajian teknik struktur vernakular Nias (Pranata, Frisda & Tobing, *IJIE* 2026; jurnal arsitektur vernakular Nias Selatan): memetakan peran tiang vertikal *ehomo*, tiang diagonal *ndriwa*, sambungan pasak tanpa paku, dan tumpuan batu umpak dalam merespons beban seismik.
   - **Batas bukti dibawa ke Gate 2:** Literatur mencatat tinggi Omo Sebua bervariasi (sekitar 16 m hingga 22 m); angka pasti dan catatan kondisi pascagempa 2005 (termasuk ada/tidaknya kerusakan ringan akibat pelapukan kayu) wajib dikunci dari dokumen teknis sebelum penulisan naskah.

## 4. Visual & Motion Intent (not final style selection)
- **Desired mood:** Tegas, penuh rasa kagum rekayasa, tegang saat gempa, lalu hangat dan bangga di warisan akhir. Pergeseran cahaya mengikuti cerita: siang hangat di awal, gelap tegang saat gempa, biru dingin saat bedah struktur, keemasan saat payoff.
- **Staging:** `stage-2d` (`stage-2d` | `pov-3d`), because `stage-2d` cocok pada 3 kriteria di `staging.md`: (1) puncak cerita adalah bedah mekanisme gaya gempa (irisan kolong *ndriwa*, batu umpak, dan arah gaya geser), (2) memakai peta lokasi Nias, kartu angka teknik, dan perbandingan sisi-ke-sisi rumah beton vs rumah kayu, serta (3) selaras dengan format `kisah-sejarah` untuk video acuan pertama channel (`feat-002`). Alternatif `pov-3d` cocok pada 2 kriteria (tempat nyata dan tinggi atap yang dramatis bila ingin kamera berdiri di tangga batu Bawömataluo mendongak ke kolong tiang).
- **Motion package:** `explorer-2-5d` (default dari `style-library/channel-defaults.json`)
- **Preferred camera presets:** `slow-push-in`, `parallax-2-5d`, `focus-dive` (default dari `style-library/channel-defaults.json`)
- **Preferred object motion presets:** `puppet-sway`, `spring-pop`, `pulse-ripple` (default dari `style-library/channel-defaults.json`)
- **Sound:** Musik bed rendah sintetis, naik di titik balik dan payoff. SFX di tiap aksi fisik. (default dari `style-library/channel-defaults.json`)
- **Visual references:** `output/the-architales/_look-reference` (acuan tampilan dan tempo saja; seluruh adegan ditulis baru dari storyboard Omo Sebua).
- **Must preserve:** Karakter tanpa wajah, badge `THE ARCHITALES` dan judul cover dari frame 0 (`CoverBadge`), caption `NarrationCaptions` 1–2 kata, peta lokasi Nias di awal, angka teknik jadi properti dengan pembanding skala manusia, 4–7 bidang kedalaman (`DepthStage`), tekstur buku cerita hanya di set (bukan di tokoh/caption/kartu).
- **Must avoid:** Meniru gaya lama `_legacy` (TimeForge, stickman, latar perkamen lama), menyalin struktur adegan `_look-reference`/`tes-edge-15s`, klaim superlatif tanpa sumber, anakronisme pakaian (jika memakai tokoh adat Nias, kostum baru wajib bersumber di `costumes.ts`), dan outro/ajakan follow generik.

Style preset selection and token values are resolved separately in `.motion/style-selection.yaml`, `.motion/style-direction.md`, and `.motion/style-tokens.json`.

## 5. Sign-Off
- **Status:** APPROVED (Gate 1)
- **Date:** 2026-12-25
