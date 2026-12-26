# Creative Brief: Jembatan Ampera Palembang — Jembatan Raksasa yang Dulunya Bisa Terangkat

## 1. Project Specifications
- **Channel:** The Architales (`output/the-architales/`)
- **Project slug:** `jembatan-ampera`
- **Topic:** Jembatan Ampera di Palembang, Sumatera Selatan — jembatan baja di atas Sungai Musi yang dibangun pada 1962–1965 dengan bentang tengah angkat vertikal (*vertical lift bridge*) seberat sekitar 944 ton yang diimbangi dua bandul pemberat 500 ton agar kapal besar bisa melintas, sebelum fungsi angkatnya dihentikan pada 1970.
- **Formula:** Paradox Reveal, varian `kisah-sejarah` (default dari `motion-video-plugin/style-library/channel-defaults.json`, diringkas untuk video uji singkat maksimal 20 detik: Hook -> Lokasi & Skala -> Mekanisme Angkat -> Kondisi Hari Ini)
- **Core conflict / misconception:** Banyak orang mengira Jembatan Ampera sejak awal hanyalah jembatan jalan raya biasa yang diam. Padahal pada 1965–1970, bagian tengah jembatan ini bisa naik secara vertikal puluhan meter ke udara supaya kapal besar dapat melintasi Sungai Musi.
- **Target audience:** Penonton Indonesia usia 16–40 tahun yang menyukai sejarah Nusantara, arsitektur, dan rekayasa sipil dalam format video singkat.
- **Platform:** YouTube Shorts, TikTok, Instagram Reels
- **Aspect ratio:** `9:16` Portrait
- **Resolution:** `1080x1920`
- **Safe zones:** `top >= 220px, bottom >= 320px, side >= 40px`
- **Target duration:** Maksimal 20 seconds (~18–20 detik, ~540–600 frames @ 30fps; permintaan khusus pemilik untuk video uji singkat, menimpa default `kisah-sejarah` 60–70 detik)
- **Voiceover:** Ya, Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS; tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)
- **Target TTS WPM:** ~160 WPM (~2,7 kata/detik), anggaran ~42–50 kata agar selesai di bawah 20 detik termasuk buffer akhir 15–25 frame (dikalibrasi ulang dari audio nyata di Gate 2/5)
- **Burned-in captions:** Ya (`NarrationCaptions` dari `motion-kit`, 1–2 kata per tampilan, posisi tengah ~70% tinggi frame)

## 2. Narrative Hook
- **Hook archetype:** Inversion Hook (`formats/kisah-sejarah.md`, pernyataan fakta mengejutkan tanpa pembuka generik)
- **Opening line (draft):** "Pada 1965, jalan raya di tengah Jembatan Ampera Palembang bisa terangkat ke udara agar kapal besar lewat di bawahnya."
- **Visual opportunity:** Layar membuka langsung di atas Sungai Musi dengan peta lokasi Palembang muncul cepat; bentang tengah jembatan baja terangkat vertikal di antara dua menara 63 meter saat dua bandul pemberat raksasa turun di dalam menara, memberi ruang kapal melintas, lalu kembali turun dan diam untuk lalu lintas darat.
- **Curiosity anchor:** Bagaimana bentang jalan baja seberat hampir seribu ton bisa diangkat ke udara, dan kenapa sekarang tidak pernah naik lagi?

## 3. Lolos Tes Topik & Fakta Awal (untuk diverifikasi penuh di Gate 2)
1. **Visual nyata terlihat kamera:** Ya. Dua menara setinggi 63 meter, bentang tengah yang bergerak naik-turun secara vertikal, dua bandul pemberat di dalam menara, dan kapal melintas di Sungai Musi.
2. **Sebab teknik dalam dua kalimat:** Ya. Bentang tengah baja Jembatan Ampera digantung dengan kabel ke dua bandul pemberat di dalam menara, seperti sistem penyeimbang lift. Saat bandul turun, beban dek sekitar 944 ton menjadi seimbang sehingga motor listrik bisa menarik bagian tengah jembatan naik ke udara.
3. **Analogi sehari-hari Indonesia:** Ya. Seperti lift di gedung bertingkat yang memakai bandul penyeimbang agar kabin berat bisa naik dengan tenaga motor lebih kecil.
4. **Konsekuensi visual untuk payoff:** Ya. Pengangkatan dihentikan sejak 1970 karena satu siklus buka-tutup memakan waktu sekitar 30 menit dan menghambat lalu lintas Palembang, ditambah berkurangnya kapal besar di Sungai Musi; kedua bandul pemberat dibongkar pada 1990 agar tidak membahayakan struktur.
5. **Catatan verifikasi untuk Gate 2:** Semua angka teknis dan tanggal (peresmian 30 September 1965 vs 10 November 1965, panjang total 1.117 m vs 1.177 m dengan jalan pendekat, panjang bentang tengah ~71–75 m, tinggi bebas saat terangkat ~44,5 m, serta bobot bentang tengah ~944 ton dan bandul ~500 ton per menara) wajib dikunci dari minimal dua sumber terpercaya termasuk sumber resmi/akademis sebelum naskah final ditulis.

## 4. Visual & Motion Intent (not final style selection)
- **Desired mood:** Tegas dan penuh rasa kagum rekayasa: hangat cerah saat memperkenalkan Jembatan Ampera di Sungai Musi, dingin-teknis saat menyorot mekanisme kabel dan bandul pemberat, lalu hangat keemasan saat menutup warisan jembatan hari ini.
- **Staging:** `stage-2d` (`stage-2d` | `pov-3d`; pilihan tambahan dengan peringatan: `cel-3d`), because `stage-2d` cocok pada 3 kriteria di `staging.md` (menjelaskan mekanisme potong-lintang bentang angkat dan bandul pemberat, memakai peta lokasi Palembang serta kartu angka teknik sebagai properti, dan pas untuk durasi uji singkat maksimal 20 detik) serta sesuai permintaan pemilik. Alternatif `pov-3d` cocok pada 2 kriteria (tempat nyata Sungai Musi dan skala tinggi menara 63 meter bila kamera mendongak dari atas air). Pilihan tambahan `cel-3d` juga dimungkinkan, namun berat dan lama: setiap tempat, properti, dan tokoh dimodel dengan kode per video, render butuh GPU (`--gl=angle`, 21 detik untuk 10 detik video di GTX 1060; belum diukur di laptop tanpa GPU khusus), dan belum ada video `cel-3d` yang terbit.
- **Motion package:** `explorer-2-5d` (default dari `style-library/channel-defaults.json`)
- **Preferred camera presets:** `slow-push-in`, `parallax-2-5d`, `focus-dive` (default dari `style-library/channel-defaults.json`)
- **Preferred object motion presets:** `puppet-sway`, `spring-pop`, `pulse-ripple` (default dari `style-library/channel-defaults.json`)
- **Sound:** Musik bed rendah sintetis, naik di titik balik dan payoff. SFX di tiap aksi fisik. (default dari `style-library/channel-defaults.json`)
- **Visual references:** `output/the-architales/_look-reference` (acuan tampilan dan tempo saja; seluruh adegan ditulis baru dari storyboard Jembatan Ampera).
- **Must preserve:** Karakter tanpa wajah, badge `THE ARCHITALES` dan judul cover dari frame 0 (`CoverBadge`), caption `NarrationCaptions` 1–2 kata, peta lokasi Palembang/Sumatera Selatan di awal, angka teknik jadi properti dengan pembanding skala nyata, 4–7 bidang kedalaman (`DepthStage`), tekstur buku cerita hanya di set (bukan di tokoh/caption/kartu).
- **Must avoid:** Meniru gaya lama `_legacy` (termasuk `JembatanAmperaExplainer` di `_legacy`, TimeForge, stickman, atau latar perkamen lama), menyalin struktur adegan `tes-edge-15s`/`tes-edge-15s-3d`/`_look-reference`, klaim superlatif tanpa sumber, wajah karikatur tokoh nyata, dan outro/ajakan follow generik.

Style preset selection and token values are resolved separately in `.motion/style-selection.yaml`, `.motion/style-direction.md`, and `.motion/style-tokens.json`.

## 5. Sign-Off
- **Status:** APPROVED (Gate 1)
- **Date:** 2026-12-25
