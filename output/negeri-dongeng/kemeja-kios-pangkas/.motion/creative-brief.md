# Creative Brief: Kemeja Kios Pangkas — Tiga Kemeja Putih di Balik Tirai Pak Karno

## 1. Project Specifications
- **Channel:** Negeri Dongeng (`output/negeri-dongeng/`)
- **Project slug:** `kemeja-kios-pangkas`
- **Topic:** Kisah hidup sehari-hari Pak Karno, tukang pangkas rambut di kios kayu kecil di sebuah gang kota, yang selalu menggantung tiga kemeja putih hasil setrikaan rapi di balik tirai kiosnya. Kemeja itu ia pinjamkan gratis kepada anak muda perantau yang datang potong rambut sebelum wawancara kerja pertama dengan pakaian seadanya, meski beberapa kali kemeja itu kembali kusut atau lupa dikembalikan. Sepuluh tahun kemudian, saat Pak Karno hampir menutup kios karena harga sewa naik, belasan bekas pelanggannya datang berbaris mengenakan kemeja kerja rapi membawa kemeja putih baru dan melunasi sewa kiosnya bersama-sama.
- **Formula:** Paradox Reveal, varian `kisah-hidup` (default dari `motion-video-plugin/style-library/channel-defaults.json`: 5 babak — Kontras & Lompatan Waktu, Rutinitas & Ketimpangan, Keraguan Sunyi, Lompatan Waktu, Pembalasan & Penutup)
- **Core conflict / misconception:** Menyediakan dan menyetrika kemeja pinjaman gratis di kios pangkas sempit sering dianggap kerja repot yang membuang tenaga dan merugikan usaha kecil, padahal bagi perantau muda yang baru pertama kali melamar kerja, satu kemeja putih bersih menjaga rasa percaya diri mereka saat melangkah masuk ruang wawancara.
- **Target audience:** Penonton Indonesia usia 18–45 tahun di Shorts, TikTok, dan Reels yang akrab dengan masa merantau, wawancara kerja pertama, kios pangkas rambut di pinggir gang, dan kisah kebaikan sunyi tanpa nasihat menggurui.
- **Platform:** YouTube Shorts, TikTok, Instagram Reels
- **Aspect ratio:** `9:16` Portrait
- **Resolution:** `1080x1920`
- **Safe zones:** `top >= 220px, bottom >= 320px, side >= 40px`
- **Target duration:** 55 seconds (~1650 frames @ 30fps; batas keras paling lama 60 detik / 1800 frame termasuk jeda penutup 20–25 frame)
- **Voiceover:** Ya, Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS; tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)
- **Target TTS WPM:** ~140 WPM (~2,33 kata/detik, kecepatan nyata Edge-TTS), anggaran awal ~118–126 kata agar total durasi termasuk jeda alami kalimat dan buffer penutup 20–25 frame tetap aman di bawah 60 detik (dikalibrasi ulang dari durasi audio nyata di Gate 2 dan Gate 5)
- **Burned-in captions:** Ya (`NarrationCaptions` dari `motion-kit`, 1–2 kata per tampilan, tengah horizontal pada ~70% tinggi frame)

## 2. Narrative Hook
- **Hook archetype:** Kontras Dua Nasib + Lompatan Waktu (`formats/kisah-hidup.md`)
- **Opening line (draft):** "Di gang yang sama, ada dua tempat pangkas rambut. Satu ber-AC dan selalu penuh, satu lagi kios kayu kecil yang menyimpan tiga kemeja putih di balik tirainya. Sepuluh tahun kemudian, kios kecil itu yang tidak pernah dibiarkan tutup."
- **Visual opportunity:** Gang kota pagi hari menampilkan barbershop kaca terang di satu sisi dan kios pangkas kayu Pak Karno di sisi lain; kamera masuk menyibak tirai sudut kios yang menggantung tiga kemeja putih rapi di samping meja cermin dan gunting; disusul malam temaram saat Pak Karno duduk memegang kertas kenaikan sewa di depan gantungan yang kosong, kartu lompatan waktu `10 TAHUN`, lalu pagi keemasan saat belasan bekas pelanggan berkemeja kerja rapi datang berbaris di pintu kios.
- **Curiosity anchor:** Kenapa tukang pangkas rambut di kios kecil menggantung tiga kemeja putih di balik tirainya, dan siapa yang menjaga kios itu agar tidak tutup sepuluh tahun kemudian?

## 3. Tes Topik & Catatan Fakta Awal (untuk dikunci di Gate 2)
1. **Tindakan nyata terlihat kamera:** Ya. Pak Karno menggunting rambut pelanggan, menyibak tirai mengambil hanger kemeja putih, menyetrika kemeja di malam hari, memegang kertas tagihan sewa di depan gantungan kosong saat ragu, lalu menerima kemeja putih baru dan amplop sewa dari barisan bekas pelanggannya.
2. **Sebab nyata dalam dua kalimat:** Ya. Banyak anak muda perantau datang potong rambut sebelum wawancara kerja pertama dengan baju seadanya yang tipis atau kusut. Kemeja putih bersih pinjaman dari Pak Karno membuat mereka masuk ruang wawancara dengan lebih tenang dan rapi.
3. **Pengalaman sehari-hari Indonesia:** Ya. Pengalaman akrab merantau, potong rambut di kios gang sebelum melamar kerja, dan perhatian hangat pekerja kecil di Indonesia.
4. **Konsekuensi visual untuk payoff:** Ya. Sepuluh tahun kemudian, ketika kertas kenaikan sewa membuat Pak Karno nyaris menutup kios, para pemuda yang dulu meminjam kemeja datang berbaris sebagai pekerja berkemeja rapi, menggantungkan kemeja putih baru di balik tirai dan melunasi sewa kiosnya.
5. **Catatan `Fakta & Sumber`:** Tokoh Pak Karno, tempat pangkas pembanding, para perantau muda, jumlah tiga kemeja putih, dialog, dan rentang 10 tahun adalah kisah komposit/rekaan sesuai izin format `kisah-hidup` (`formats/kisah-hidup.md`) dan akan dicatat secara eksplisit di bagian `Fakta & Sumber` pada Gate 2. Tidak memakai angka statistik atau klaim riset tanpa sumber primer.

## 4. Visual & Motion Intent (not final style selection)
- **Desired mood:** Hangat dan reflektif seperti cerita di teras: pagi gang kota yang cerah namun kontras (`day`), ruang kios kayu yang remang dan sunyi saat momen keraguan memegang surat kenaikan sewa (`night`/`tension`), lalu cahaya pagi keemasan yang hangat saat barisan bekas pelanggan masuk ke kios (`gold`/`day`).
- **Staging:** `stage-2d` (pilihan pemilik di Gate 1; rekomendasi awal: `pov-3d`; pilihan tambahan dengan peringatan: `cel-3d`), because pemilik memilih `stage-2d` agar produksi set 2D berlapis lebih cepat dan rapi mengikuti acuan tampilan `output/the-architales/_look-reference`, cocok untuk perbandingan visual dua tempat pangkas di pembuka dan kartu lompatan waktu `10 TAHUN`. Rekomendasi awal `pov-3d` mencatat 3 kecocokan di `staging.md` (tempat nyata di ruang kios dan gang, ruang membawa emosi, interaksi tangan dengan properti), sedangkan pilihan tambahan `cel-3d` telah disampaikan dengan peringatannya (berat dan lama, semua dimodel dengan kode per video, butuh GPU `--gl=angle`, belum ada video terbit).
- **Motion package:** `explorer-2-5d` (default dari `style-library/channel-defaults.json` untuk `stage-2d`)
- **Preferred camera presets:** `slow-push-in`, `parallax-2-5d`, `focus-dive` (default dari `style-library/channel-defaults.json` untuk `stage-2d`)
- **Preferred object motion presets:** `puppet-sway`, `spring-pop`, `pulse-ripple` (default dari `style-library/channel-defaults.json`)
- **Sound:** Musik bed rendah sintetis, naik di titik balik dan payoff. SFX di tiap aksi fisik (gunting pangkas, gesekan tirai kain, denting gantungan kemeja, desis setrika uap, gemerisik kertas sewa, ketukan pintu kios, langkah kaki ramai). (default dari `style-library/channel-defaults.json`)
- **Visual references:** `output/the-architales/_look-reference` (acuan tampilan dan tempo saja; untuk `stage-2d` memakai `motion-kit/cinema/` — `Cinema`, `DepthStage`, `Texture` — dan rig tokoh `Figure` dari `motion-kit/art/Kit.tsx`; seluruh adegan ditulis baru dari storyboard video ini).
- **Must preserve:** Karakter tanpa wajah dengan gestur dan properti ekspresif, pakaian zaman kini yang sesuai latar Indonesia (kemeja kerja sederhana dan celemek tukang pangkas untuk Pak Karno, kaus/baju tipis lalu kemeja putih rapi untuk perantau muda, pakaian kerja rapi saat payoff), badge `NEGERI DONGENG` dan judul cover dari frame 0 (`CoverBadge`), caption `NarrationCaptions` 1–2 kata, sumber cahaya termotivasi dari dunia cerita (lampu bohlam meja cermin, jendela dan pintu kios menghadap gang, cahaya pagi), tekstur buku cerita hanya di set (tidak pernah di tokoh, wajah, kartu, caption, atau badge), serta penutup hangat tanpa nasihat menggurui.
- **Must avoid:** Meniru gaya lama `_legacy` (Dedaun lama), menyalin adegan `tes-edge-15s`/`tes-edge-15s-3d`/`_look-reference`, tokoh berdiri diam membacakan kartu, mengejek pemilik barbershop modern atau kelompok mana pun, nasihat menggurui di akhir, ciri tulisan AI ("bukan X, tapi Y", pembuka "Tahukah kamu"), serta outro/ajakan follow generik.

Style preset selection and token values are resolved separately in `.motion/style-selection.yaml`, `.motion/style-direction.md`, and `.motion/style-tokens.json`.

## 5. Alternatif Topik yang Diusulkan di Gate 1
1. **`kemeja-kios-pangkas` (Rekomendasi — brief di atas):** Tukang pangkas rambut kios kayu yang menyimpan tiga kemeja putih di balik tirai untuk dipinjamkan gratis kepada perantau muda sebelum wawancara kerja.
2. **`teko-air-pagar-gang`:** Ibu rumah tangga di gang perumahan yang setiap pagi meletakkan teko air minum dan gelas bersih di luar pagarnya untuk kurir paket dan petugas kebersihan; sepuluh tahun kemudian, saat banjir malam mengepung rumahnya, mereka yang pertama menerobos air menolong keluarganya.
3. **`jemuran-hujan-ibu-kos`:** Penjaga rumah kos sederhana yang setiap mendung sore berlari mengangkat dan melipat jemuran para penghuni kos yang masih bekerja tanpa pernah minta imbalan; dua belas tahun kemudian, saat ia menua sendirian, para bekas anak kosnya pulang bergantian merawat dan memenuhi teras rumahnya setiap akhir pekan.

## 6. Sign-Off
- **Status:** APPROVED (Gate 1 — pemilik menyetujui brief dengan panggung `stage-2d`)
- **Date:** 2026-12-29
