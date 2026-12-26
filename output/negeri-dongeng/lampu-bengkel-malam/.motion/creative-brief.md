# Creative Brief: Lampu Bengkel Malam — Satu Bohlam Kuning di Pinggir Jalan Sepi

## 1. Project Specifications
- **Channel:** Negeri Dongeng (`output/negeri-dongeng/`)
- **Project slug:** `lampu-bengkel-malam`
- **Topic:** Kisah hidup sehari-hari Pak Wawan, tukang tambal ban pinggir jalan antarkecamatan yang selalu membiarkan bohlam kuning bengkelnya menyala sampai tengah malam meski sering sepi, sementara bengkel di seberangnya selalu tutup jam lima sore. Dua belas tahun kemudian, saat bengkelnya padam karena ia jatuh sakit, orang-orang yang dulu pernah ia bantu pulang selamat di malam hari datang bergantian menjaganya.
- **Formula:** Paradox Reveal, varian `kisah-hidup` (default dari `motion-video-plugin/style-library/channel-defaults.json`: 5 babak — Kontras & Lompatan Waktu, Rutinitas & Ketimpangan, Keraguan Sunyi, Lompatan Waktu, Pembalasan & Penutup)
- **Core conflict / misconception:** Menunggu pelanggan di jam sepi sampai tengah malam sering dianggap kerja sia-sia yang hanya membuang tenaga dan listrik, padahal bagi pengendara yang motornya bocor di jalan gelap, satu lampu bengkel yang menyala adalah satu-satunya jalan pulang.
- **Target audience:** Penonton Indonesia usia 18–45 tahun di Shorts, TikTok, dan Reels yang akrab dengan keseharian pekerja biasa, perjalanan malam di jalanan Indonesia, dan kisah kebaikan sunyi tanpa menggurui.
- **Platform:** YouTube Shorts, TikTok, Instagram Reels
- **Aspect ratio:** `9:16` Portrait
- **Resolution:** `1080x1920`
- **Safe zones:** `top >= 220px, bottom >= 320px, side >= 40px`
- **Target duration:** 75 seconds (~2250 frames @ 30fps; dalam rentang default `kisah-hidup` 60–90 detik)
- **Voiceover:** Ya, Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS; tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)
- **Target TTS WPM:** ~160 WPM (~2,7 kata/detik), anggaran awal ~195–210 kata (dikalibrasi ulang dari durasi audio nyata di Gate 2 dan Gate 5, termasuk buffer akhir 15–25 frame)
- **Burned-in captions:** Ya (`NarrationCaptions` dari `motion-kit`, 1–2 kata per tampilan, tengah horizontal pada ~70% tinggi frame)

## 2. Narrative Hook
- **Hook archetype:** Kontras Dua Nasib + Lompatan Waktu (`formats/kisah-hidup.md`)
- **Opening line (draft):** "Di pinggir jalan raya yang sama, ada dua bengkel tambal ban. Satu selalu tutup jam lima sore, satu lagi membiarkan lampunya menyala sampai lewat tengah malam meski sering sepi. Dua belas tahun kemudian, hanya satu yang tidak pernah kehabisan orang yang menjaganya."
- **Visual opportunity:** Dua sisi jalan raya saat senja berubah malam: satu bengkel menutup pintu besi rapat-rapat, sementara di seberang jalan satu bohlam kuning menyala di atas bangku kayu dan bak air hitam; sorot lampu motor buruh shift malam dan hujan malam menyapu jalan sebelum melompat 12 tahun ke pagi keemasan penuh tetangga dan bekas pelanggan yang datang menjenguk.
- **Curiosity anchor:** Kenapa Pak Wawan tetap menyalakan lampu bengkelnya setiap malam yang sepi, dan bagaimana kebaikan kecil itu kembali kepadanya dua belas tahun kemudian?

## 3. Tes Topik & Catatan Fakta Awal (untuk dikunci di Gate 2)
1. **Tindakan nyata terlihat kamera:** Ya. Pak Wawan menyalakan bohlam kuning bengkel, merendam ban dalam di bak air, menambal ban di tengah hujan malam, mematikan sakelar saat ragu, lalu menerima kedatangan warga di pagi hari.
2. **Sebab nyata dalam dua kalimat:** Ya. Pengendara shift malam, perawat pulang jaga, atau warga yang terburu-buru di tengah malam tidak punya tempat lain saat ban motor bocor di jalan gelap. Satu bengkel yang masih menyala menyelamatkan perjalanan pulang mereka.
3. **Pengalaman sehari-hari Indonesia:** Ya. Pengalaman akrab warga Indonesia mencari lampu bengkel tambal ban pinggir jalan saat ban motor kempis di malam hari.
4. **Konsekuensi visual untuk payoff:** Ya. Setelah 12 tahun, saat lampu bengkelnya padam tiga malam karena sakit, orang-orang yang dulu pernah ditolongnya datang membawa bubur, obat, dan menyalakan kembali lampu bengkel itu.
5. **Catatan `Fakta & Sumber`:** Tokoh Pak Wawan, pemilik bengkel seberang, warga yang ditolong, dialog, dan rentang 12 tahun adalah kisah komposit/rekaan sesuai izin format `kisah-hidup` (`formats/kisah-hidup.md`) dan akan dicatat jelas di bagian `Fakta & Sumber` pada Gate 2. Tidak memakai angka statistik atau klaim riset tanpa sumber primer.

## 4. Visual & Motion Intent (not final style selection)
- **Desired mood:** Hangat dan reflektif seperti cerita di teras: kontras senja-malam yang dingin dan sepi di tengah hujan (`night`/`cold`), sedikit tegang dan sendu saat momen keraguan mematikan lampu (`tension`), lalu merekah hangat keemasan saat warga datang di pagi hari (`gold`/`day`).
- **Staging:** `pov-3d` (rekomendasi; alternatif: `stage-2d`; pilihan tambahan dengan peringatan: `cel-3d`), because `pov-3d` cocok pada 3 kriteria di `staging.md` (cerita berlangsung di tempat nyata yang bisa dimasuki kamera yaitu bengkel pinggir jalan dan ruas jalan malam, ruang gelap jalanan vs lingkaran cahaya bohlam membawa emosi utama cerita, serta tangan dan tubuh tokoh berinteraksi langsung dengan properti seperti ban dalam, bak air, sakelar lampu, bangku kayu, dan termos), dan adegan pembuka maupun klimaks keduanya terjadi di tempat nyata. Alternatif `stage-2d` cocok pada 2 kriteria (perbandingan dua bengkel berdampingan di pembuka serta kartu lompatan waktu "12 TAHUN", ditambah pengerjaan lebih cepat karena mengikuti langsung acuan `stage-2d` di `_look-reference`). Pilihan tambahan `cel-3d` juga cocok untuk cerita yang bertumpu pada cahaya bohlam malam, tetapi berat dan lama: setiap tempat, properti, dan tokoh dimodel dengan kode per video sehingga pembuatannya jauh lebih lama daripada `stage-2d` atau `pov-3d`, render butuh GPU (`--gl=angle`, 21 detik untuk 10 detik video di GTX 1060; di laptop tanpa GPU khusus belum pernah diukur dan bisa jauh lebih lama), dan belum ada video `cel-3d` yang terbit.
- **Motion package:** `explorer-2-5d` (default dari `style-library/channel-defaults.json`; berlaku jika pemilik memilih `stage-2d`)
- **Preferred camera presets:** none (`pov-3d`, world shots at Gate 4; jika pemilik memilih `stage-2d`, gunakan default channel: `slow-push-in`, `parallax-2-5d`, `focus-dive`)
- **Preferred object motion presets:** `puppet-sway`, `spring-pop`, `pulse-ripple` (default dari `style-library/channel-defaults.json`)
- **Sound:** Musik bed rendah sintetis, naik di titik balik dan payoff. SFX di tiap aksi fisik (gerendel pintu besi, klik sakelar lampu, hujan malam, gelembung ban di bak air, kompresor angin, motor melintas, ketukan pintu). (default dari `style-library/channel-defaults.json`)
- **Visual references:** `output/the-architales/_look-reference` (acuan tampilan dan tempo saja; untuk `pov-3d` mulai dari `motion-kit/pov/host.example.tsx` dengan rig tokoh `Person` dari `motion-kit/art/Kit.tsx`; seluruh adegan ditulis baru dari storyboard video ini).
- **Must preserve:** Karakter tanpa wajah dengan gestur dan properti yang ekspresif, pakaian kerja dan pakaian sehari-hari Indonesia yang sesuai konteks zaman kini, badge `NEGERI DONGENG` dan judul cover dari frame 0 (`CoverBadge`), caption `NarrationCaptions` 1–2 kata, sumber cahaya termotivasi dari dunia cerita (bohlam kuning bengkel, sorot lampu motor, jendela rumah, matahari pagi), tekstur buku cerita hanya di set (tidak pernah di tokoh, wajah, kartu, caption, atau badge), serta penutup hangat tanpa nasihat menggurui.
- **Must avoid:** Meniru gaya lama `_legacy` (Dedaun lama), menyalin adegan `tes-edge-15s`/`tes-edge-15s-3d`/`_look-reference`, tokoh berdiri diam membacakan kartu, mengejek profesi atau pemilik bengkel seberang, nasihat menggurui di akhir, ciri tulisan AI ("bukan X, tapi Y", pembuka "Tahukah kamu"), serta outro/ajakan follow generik.

Style preset selection and token values are resolved separately in `.motion/style-selection.yaml`, `.motion/style-direction.md`, and `.motion/style-tokens.json`.

## 5. Sign-Off
- **Status:** APPROVED (Gate 1 — pemilik menyetujui brief dan panggung rekomendasi `pov-3d`)
- **Date:** 2026-12-26
