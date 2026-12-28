# Creative Brief: Payung Gerbang Sekolah — Dua Puluh Payung Tambalan di Gudang Pak Yanto

## 1. Project Specifications
- **Channel:** Negeri Dongeng (`output/negeri-dongeng/`)
- **Project slug:** `payung-gerbang-sekolah`
- **Topic:** Kisah hidup sehari-hari Pak Yanto, penjaga sekolah sebuah SD negeri yang setiap sore mengumpulkan dan menambal payung-payung bekas dengan lakban hitam di gudang kecilnya. Setiap hujan turun saat jam pulang sekolah, ia berdiri di gerbang meminjamkan payung tambalan itu kepada murid-murid yang tidak membawa jas hujan, sementara bajunya sendiri basah kuyup. Lima belas tahun kemudian, saat hujan deras membuat atap rumah kontrakannya bocor, murid-murid yang dulu ia lindungi datang berderet membawa payung dan perkakas untuk memperbaiki rumahnya.
- **Formula:** Paradox Reveal, varian `kisah-hidup` (default dari `motion-video-plugin/style-library/channel-defaults.json`: 5 babak — Kontras & Lompatan Waktu, Rutinitas & Ketimpangan, Keraguan Sunyi, Lompatan Waktu, Pembalasan & Penutup)
- **Core conflict / misconception:** Menambal payung bekas dan menunggu murid kehujanan di luar jam kerja sering dianggap pekerjaan sepele yang membuang tenaga, padahal bagi anak sekolah yang berjalan kaki pulang di bawah hujan deras, satu payung pinjaman menjaga buku dan langkah mereka tetap aman sampai rumah.
- **Target audience:** Penonton Indonesia usia 18–45 tahun di Shorts, TikTok, dan Reels yang akrab dengan kenangan pulang sekolah saat hujan, sosok penjaga sekolah di lingkungan SD, dan kisah kebaikan kecil tanpa nasihat menggurui.
- **Platform:** YouTube Shorts, TikTok, Instagram Reels
- **Aspect ratio:** `9:16` Portrait
- **Resolution:** `1080x1920`
- **Safe zones:** `top >= 220px, bottom >= 320px, side >= 40px`
- **Target duration:** 55 seconds (~1650 frames @ 30fps; batas keras paling lama 60 detik / 1800 frame termasuk jeda penutup 20–25 frame)
- **Voiceover:** Ya, Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS; tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)
- **Target TTS WPM:** ~140 WPM (~2,33 kata/detik, kecepatan nyata Edge-TTS), anggaran awal ~120–128 kata agar total durasi termasuk jeda dan buffer penutup 20–25 frame tetap aman di bawah 60 detik (dikalibrasi ulang dari durasi audio nyata di Gate 2 dan Gate 5)
- **Burned-in captions:** Ya (`NarrationCaptions` dari `motion-kit`, 1–2 kata per tampilan, tengah horizontal pada ~70% tinggi frame)

## 2. Narrative Hook
- **Hook archetype:** Kontras Dua Sikap + Lompatan Waktu (`formats/kisah-hidup.md`)
- **Opening line (draft):** "Tiap hujan pulang sekolah, semua berlari berteduh, tapi Pak Yanto keluar membawa dua puluh payung tambalan lakban. Lima belas tahun kemudian, deretan payung memadati gang rumahnya."
- **Visual opportunity:** Gerbang SD saat hujan sore: anak-anak dan warga berlari berteduh ke bawah atap, sementara Pak Yanto keluar dari gudang kecil membawa ember berisi payung-payung warna-warni yang gagang dan kainnya dililit lakban hitam; disusul adegan sunyi di gudang redup saat ia memegang satu payung robek, lompatan waktu 15 tahun, lalu pagi keemasan saat deretan payung terbuka memasuki gang sempit rumah kontrakannya.
- **Curiosity anchor:** Kenapa Pak Yanto terus menambal payung bekas untuk orang lain meski tidak ada yang meminta, dan siapa pemilik deretan payung yang memadati gang rumahnya lima belas tahun kemudian?

## 3. Tes Topik & Catatan Fakta Awal (untuk dikunci di Gate 2)
1. **Tindakan nyata terlihat kamera:** Ya. Pak Yanto melilit lakban pada rangka payung di gudang, membagikan payung ke tangan murid di gerbang hujan, duduk sendiri memegang payung robek saat senja redup, lalu membuka pintu rumah kontrakannya yang bocor saat bekas muridnya datang membawa payung dan tangga kayu.
2. **Sebab nyata dalam dua kalimat:** Ya. Banyak murid SD berjalan kaki pulang tanpa jas hujan ketika hujan sore turun tiba-tiba. Payung pinjaman dari penjaga sekolah menjaga tas, buku pelajaran, dan tubuh mereka tetap kering sampai rumah.
3. **Pengalaman sehari-hari Indonesia:** Ya. Pengalaman akrab masa sekolah di Indonesia: hujan deras saat bel pulang, berteduh di gerbang SD, dan perhatian sunyi penjaga sekolah kampung.
4. **Konsekuensi visual untuk payoff:** Ya. Lima belas tahun kemudian, saat hujan deras merusak atap rumah kontrakan Pak Yanto, anak-anak yang dulu ia pinjami payung kembali sebagai orang dewasa sambil membawa payung, tangga, dan genteng baru di sepanjang gang.
5. **Catatan `Fakta & Sumber`:** Tokoh Pak Yanto, murid-murid SD, jumlah dua puluh payung, dialog, dan rentang 15 tahun adalah kisah komposit/rekaan sesuai izin format `kisah-hidup` (`formats/kisah-hidup.md`) dan akan dicatat secara eksplisit di bagian `Fakta & Sumber` pada Gate 2. Tidak memakai angka statistik atau klaim riset tanpa sumber primer.

## 4. Visual & Motion Intent (not final style selection)
- **Desired mood:** Hangat dan reflektif seperti cerita di teras: langit hujan sore yang dingin dan basah (`cold`/`day` mendung), gudang penjaga sekolah yang temaram saat momen ragu (`night`/`tension`), lalu cahaya pagi keemasan yang hangat saat bekas murid datang di gang rumahnya (`gold`/`day`).
- **Staging:** `stage-2d` (pilihan pemilik di Gate 1; rekomendasi awal: `pov-3d`; pilihan tambahan dengan peringatan: `cel-3d`), because pemilik memilih `stage-2d` agar produksi set 2D berlapis lebih cepat dan rapi mengikuti acuan tampilan `output/the-architales/_look-reference`, cocok untuk perbandingan visual di pembuka dan kartu lompatan waktu `15 TAHUN`. Rekomendasi awal `pov-3d` mencatat 3 kecocokan di `staging.md` (tempat nyata, ruang membawa emosi, interaksi tangan dengan properti), sedangkan pilihan tambahan `cel-3d` telah disampaikan dengan peringatannya (berat dan lama, semua dimodel dengan kode per video, butuh GPU `--gl=angle`, belum ada video terbit).
- **Motion package:** `explorer-2-5d` (default dari `style-library/channel-defaults.json` untuk `stage-2d`)
- **Preferred camera presets:** `slow-push-in`, `parallax-2-5d`, `focus-dive` (default dari `style-library/channel-defaults.json` untuk `stage-2d`)
- **Preferred object motion presets:** `puppet-sway`, `spring-pop`, `pulse-ripple` (default dari `style-library/channel-defaults.json`)
- **Sound:** Musik bed rendah sintetis, naik di titik balik dan payoff. SFX di tiap aksi fisik (bel sekolah, rintik hujan deras, sobekan lakban, bunyi payung dibuka, tetesan air ke ember bocor, langkah kaki di genangan, ketukan pintu). (default dari `style-library/channel-defaults.json`)
- **Visual references:** `output/the-architales/_look-reference` (acuan tampilan dan tempo saja; untuk `stage-2d` memakai `motion-kit/cinema/` — `Cinema`, `DepthStage`, `Texture` — dan rig tokoh `Figure` dari `motion-kit/art/Kit.tsx`; seluruh adegan ditulis baru dari storyboard video ini).
- **Must preserve:** Karakter tanpa wajah dengan gestur dan properti ekspresif, pakaian zaman kini yang sesuai latar Indonesia (kemeja kerja sederhana penjaga sekolah, seragam SD merah-putih untuk murid, pakaian harian warga saat dewasa), badge `NEGERI DONGENG` dan judul cover dari frame 0 (`CoverBadge`), caption `NarrationCaptions` 1–2 kata, sumber cahaya termotivasi dari dunia cerita (lampu gudang, langit mendung gerbang sekolah, lampu teras kontrakan, cahaya pagi di ujung gang), tekstur buku cerita hanya di set (tidak pernah di tokoh, wajah, kartu, caption, atau badge), serta penutup hangat tanpa nasihat menggurui.
- **Must avoid:** Meniru gaya lama `_legacy` (Dedaun lama), menyalin adegan `tes-edge-15s`/`tes-edge-15s-3d`/`_look-reference`, tokoh berdiri diam membacakan kartu, mengejek profesi atau kelompok mana pun, nasihat menggurui di akhir, ciri tulisan AI ("bukan X, tapi Y", pembuka "Tahukah kamu"), serta outro/ajakan follow generik.

Style preset selection and token values are resolved separately in `.motion/style-selection.yaml`, `.motion/style-direction.md`, and `.motion/style-tokens.json`.

## 5. Sign-Off
- **Status:** APPROVED (Gate 1 — pemilik menyetujui brief dengan panggung `stage-2d`)
- **Date:** 2026-12-28
