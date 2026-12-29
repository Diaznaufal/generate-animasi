# Creative Brief: Rak Buku Tukang Loak — Tumpukan Buku yang Tak Pernah Ditimbang Pak Darman

## 1. Project Specifications
- **Channel:** Negeri Dongeng (`output/negeri-dongeng/`)
- **Project slug:** `rak-buku-tukang-loak`
- **Topic:** Kisah hidup sehari-hari Pak Darman, pengepul kertas dan barang bekas di sebuah gang kampung, yang setiap sore menyisihkan buku cerita dan buku pelajaran yang masih utuh dari tumpukan kardus gerobaknya. Alih-alih ikut ditimbang untuk dijual kiloan, buku-buku itu ia lap sampulnya dan ia tata di rak kayu teras agar anak-anak kampung boleh membaca gratis, meski berat timbangan hariannya berkurang dan uang belanjanya makin tipis. Delapan belas tahun kemudian, saat ia sudah beruban dan tak lagi kuat mendorong gerobak, anak-anak yang dulu membaca bersila di terasnya kembali sebagai guru, perawat, dan mahasiswa membawa rak kayu baru dan papan nama "Taman Baca Pak Darman".
- **Formula:** Paradox Reveal, varian `kisah-hidup` (default dari `motion-video-plugin/style-library/channel-defaults.json`: 5 babak — Kontras & Lompatan Waktu, Rutinitas & Ketimpangan, Keraguan Sunyi, Lompatan Waktu, Pembalasan & Penutup)
- **Core conflict / misconception:** Menyisihkan buku dari tumpukan kertas kiloan sering dianggap tindakan merugi bagi pengepul barang bekas yang penghasilannya dihitung dari setiap kilogram, padahal bagi anak-anak gang yang jarang punya buku bacaan di rumah, satu rak kayu di teras membuka dunia baru yang mereka bawa sampai dewasa.
- **Target audience:** Penonton Indonesia usia 18–45 tahun di Shorts, TikTok, dan Reels yang akrab dengan kehidupan gang kampung, sosok pekerja lapangan yang berjuang diam-diam, dan kisah kebaikan sehari-hari tanpa nasihat menggurui.
- **Platform:** YouTube Shorts, TikTok, Instagram Reels
- **Aspect ratio:** `9:16` Portrait
- **Resolution:** `1080x1920`
- **Safe zones:** `top >= 220px, bottom >= 320px, side >= 40px`
- **Target duration:** 55 seconds (~1650 frames @ 30fps; batas keras pemilik paling lama 60 detik / 1800 frame termasuk jeda penutup 20–25 frame, menggantikan rentang bawaan 60–90 detik)
- **Voiceover:** Ya, Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS; tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)
- **Target TTS WPM:** ~140 WPM (~2,33 kata/detik, kecepatan nyata Edge-TTS), anggaran awal ~118–125 kata agar total durasi termasuk jeda alami kalimat dan buffer penutup 20–25 frame tetap aman di bawah 60 detik (dikalibrasi ulang dari durasi audio nyata di Gate 2 dan Gate 5)
- **Burned-in captions:** Ya (`NarrationCaptions` dari `motion-kit`, 1–2 kata per tampilan, tengah horizontal pada ~70% tinggi frame)

## 2. Narrative Hook
- **Hook archetype:** Kontras Dua Nasib + Lompatan Waktu (`formats/kisah-hidup.md`)
- **Opening line (draft):** "Di gang yang sama, ada dua pengepul kertas bekas. Satu langsung menimbang semua buku untuk dijual kiloan, satu lagi menyisihkan buku utuh ke rak kayu terasnya. Delapan belas tahun kemudian, teras kecil itu yang paling sering didatangi."
- **Visual opportunity:** Gang kampung pagi hari menampilkan lapak pengepul pertama dengan timbangan gantung penuh karung kertas kiloan di satu sisi, dan teras sederhana Pak Darman di sisi lain dengan gerobak kayu serta rak buku warna-warni yang dikelilingi anak-anak bersila; disusul malam hujan temaram saat Pak Darman menatap timbangan besi sambil menahan satu buku di atas karung kiloan, kartu lompatan waktu `18 TAHUN`, lalu pagi keemasan saat bekas anak kampung yang kini dewasa datang membawa rak baru dan memasang papan "Taman Baca Pak Darman".
- **Curiosity anchor:** Kenapa seorang pengepul barang bekas rela mengurangi berat timbangannya sendiri demi menyusun buku di teras, dan siapa yang memenuhi terasnya delapan belas tahun kemudian?

## 3. Tes Topik & Catatan Fakta Awal (untuk dikunci di Gate 2)
1. **Tindakan nyata terlihat kamera:** Ya. Pak Darman mendorong gerobak kertas bekas, memilah buku dari tumpukan kardus, mengelap sampul buku dengan kain lap, menatanya di rak kayu teras saat anak-anak duduk membaca, menahan satu buku di atas karung timbangan pada malam hujan saat ragu, lalu menerima kedatangan bekas anak kampung yang membawa rak kayu baru dan papan nama taman baca.
2. **Sebab nyata dalam dua kalimat:** Ya. Di banyak gang permukiman sederhana, anak-anak jarang punya akses buku cerita atau buku pelajaran tambahan di rumah. Buku bekas yang masih utuh dari lapak kertas kiloan memberi mereka tempat membaca gratis tepat di depan rumah tetangga.
3. **Pengalaman sehari-hari Indonesia:** Ya. Pengalaman akrab dengan gerobak tukang loak, timbangan gantung kertas bekas, anak-anak duduk bersila di ubin teras kampung, dan ketulusan pekerja kecil di lingkungan sekitar.
4. **Konsekuensi visual untuk payoff:** Ya. Delapan belas tahun kemudian, saat Pak Darman sudah beruban dan terasnya sepi karena tak kuat lagi menarik gerobak, anak-anak yang dulu membaca di ubinnya kembali sebagai guru, perawat, dan mahasiswa membawa rak buku baru, kardus buku bersih, dan memasang papan "Taman Baca Pak Darman".
5. **Catatan `Fakta & Sumber`:** Tokoh Pak Darman, pengepul pembanding, anak-anak kampung, papan "Taman Baca Pak Darman", dialog, dan rentang 18 tahun adalah kisah komposit/rekaan sesuai izin format `kisah-hidup` (`formats/kisah-hidup.md`) dan akan dicatat secara eksplisit di bagian `Fakta & Sumber` pada Gate 2. Tidak memakai angka statistik atau klaim riset tanpa sumber primer.

## 4. Visual & Motion Intent (not final style selection)
- **Desired mood:** Hangat dan reflektif seperti cerita di teras: pagi hingga sore gang kampung yang terang dan bersahaja (`day`), teras rumah dan gudang kecil yang remang dan dingin saat hujan malam di momen keraguan (`night`/`tension`), lalu cahaya pagi keemasan yang hangat saat bekas anak-anak kampung datang membawa rak buku baru (`gold`/`day`).
- **Staging:** `stage-2d` (pilihan pemilik di Gate 1; rekomendasi awal: `pov-3d`; pilihan tambahan dengan peringatan: `cel-3d`), because pemilik memilih `stage-2d` agar produksi set 2D berlapis lebih cepat dan rapi mengikuti acuan tampilan `output/the-architales/_look-reference`, cocok untuk perbandingan berdampingan dua lapak pengepul di pembuka serta kartu lompatan waktu `18 TAHUN`. Rekomendasi awal `pov-3d` mencatat 3 kecocokan di `staging.md` (tempat nyata di gang dan teras, ruang membawa emosi, interaksi tangan dengan properti), sedangkan pilihan tambahan `cel-3d` telah disampaikan dengan peringatannya (berat dan lama, semua dimodel dengan kode per video, butuh GPU `--gl=angle`, belum ada video terbit).
- **Motion package:** `explorer-2-5d` (default dari `style-library/channel-defaults.json` untuk `stage-2d`)
- **Preferred camera presets:** `slow-push-in`, `parallax-2-5d`, `focus-dive` (default dari `style-library/channel-defaults.json` untuk `stage-2d`)
- **Preferred object motion presets:** `puppet-sway`, `spring-pop`, `pulse-ripple` (default dari `style-library/channel-defaults.json`)
- **Sound:** Musik bed rendah sintetis, naik di titik balik dan payoff. SFX di tiap aksi fisik (derit roda gerobak kayu, gemerisik tumpukan kardus, sapuan kain lap, bunyi buku ditaruh di rak kayu, denting timbangan besi, rintik hujan malam, langkah kaki ramai di gang, ketukan paku papan nama). (default dari `style-library/channel-defaults.json`)
- **Visual references:** `output/the-architales/_look-reference` (acuan tampilan dan tempo saja; untuk `stage-2d` memakai `motion-kit/cinema/` — `Cinema`, `DepthStage`, `Texture` — dan rig tokoh `Figure` dari `motion-kit/art/Kit.tsx`; seluruh adegan ditulis baru dari storyboard video ini).
- **Must preserve:** Karakter tanpa wajah dengan gestur dan properti ekspresif, pakaian sehari-hari Indonesia zaman kini yang sesuai (kaus kerja sederhana dan topi kain/peci lusuh untuk Pak Darman, pakaian harian anak kampung, pakaian kerja dewasa seperti kemeja guru dan seragam perawat saat payoff), badge `NEGERI DONGENG` dan judul cover dari frame 0 (`CoverBadge`), caption `NarrationCaptions` 1–2 kata, sumber cahaya termotivasi dari dunia cerita (matahari gang kampung, bohlam kuning teras, kilau hujan malam, sinar pagi keemasan), tekstur buku cerita hanya di set (tidak pernah di tokoh, wajah, kartu, caption, atau badge), serta penutup hangat tanpa nasihat menggurui.
- **Must avoid:** Meniru gaya lama `_legacy` (Dedaun lama), menyalin adegan `tes-edge-15s`/`tes-edge-15s-3d`/`_look-reference`, tokoh berdiri diam membacakan kartu, mengejek sesama pengepul barang bekas atau kelompok mana pun, nasihat menggurui di akhir, ciri tulisan AI ("bukan X, tapi Y", pembuka "Tahukah kamu"), serta outro/ajakan follow generik.

Style preset selection and token values are resolved separately in `.motion/style-selection.yaml`, `.motion/style-direction.md`, and `.motion/style-tokens.json`.

## 5. Alternatif Topik yang Diusulkan di Gate 1
1. **`rak-buku-tukang-loak` (Rekomendasi — brief di atas):** Pengepul kertas bekas yang setiap sore menyisihkan buku utuh dari timbangan kiloan ke rak kayu teras agar anak-anak kampung boleh membaca gratis; 18 tahun kemudian anak-anak yang dulu membaca di ubinnya kembali membangun "Taman Baca Pak Darman".
2. **`bendera-merah-rel-kampung`:** Relawan penjaga perlintasan rel tanpa palang yang bertahun-tahun berdiri di hujan dan panas memegang bendera merah dan peluit meski kotak kaleng sumbangannya sering kosong; 15 tahun kemudian saat kakinya tak lagi kuat berdiri, warga dan pengendara membangun pos jaga kayu layak serta meneruskan tugasnya dengan bendera yang sama.
3. **`pohon-teduh-tukang-sapu`:** Petugas kebersihan jalan yang setiap subuh menyisihkan air dari botol bekas di keranjang sepedanya untuk menyiram bibit pohon di trotoar gersang meski sering terinjak atau layu; 20 tahun kemudian saat ia pensiun berjalan pelan, ruas jalan panas itu telah berubah menjadi lorong hijau teduh tempat warga dan anak sekolah berteduh.

## 6. Sign-Off
- **Status:** APPROVED (Gate 1 — pemilik menyetujui brief dengan panggung `stage-2d`)
- **Date:** 2026-12-29
