# Paradox Reveal Script: Lonceng Pagar Bidan Sri — Tali Kuningan di Depan Rumah Ujung Desa

## 1. Narration Parameters
- **Variant:** Kisah Hidup (`formats/kisah-hidup.md`, default Negeri Dongeng: 5 babak — Kontras & Lompatan Waktu, Rutinitas & Ketimpangan, Keraguan Sunyi, Lompatan Waktu, Pembalasan & Penutup; dipadatkan agar memenuhi batas pemilik paling lama 60 detik termasuk jeda penutup)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata pada tahap produksi suara)
- **Target Duration:** ~55,2 detik (estimasi ~51,9 detik bicara + 0,4 detik `[Pause]` sebelum payoff + ~2,1 detik jeda antar-kalimat alami + ~0,8 detik buffer penutup 24 frame = ~55,2 detik, ~1656 frame @ 30fps; aman di bawah batas keras 60 detik / 1800 frame)
- **Total Word Budget:** 115–124 kata (disesuaikan untuk batas <= 60 detik pada kecepatan ~140 WPM Edge-TTS)
- **Actual Word Count:** 121 kata
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS; tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Format `kisah-hidup` mengizinkan tokoh komposit/rekaan untuk kisah keseharian Indonesia selama seluruh unsur rekaan dicatat transparan di bagian ini (`formats/kisah-hidup.md` dan `channel-profiles/_base.md`). Video ini tidak memuat klaim statistik, sejarah, atau riset ilmiah.

| Klaim | Sumber | Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Latar keseharian bidan desa yang siaga malam di perkampungan Indonesia, jalan desa gelap selepas isya, pagar kayu berlampu teras, dan kebiasaan warga memberi hasil kebun sebagai tanda terima kasih | Observasi keseharian umum di Indonesia (sesuai latar yang dikenal penonton dalam `channel-profiles/negeri-dongeng.md`) | **KONTEKS KESEHARIAN UMUM** — tidak menyebut nama desa, puskesmas, atau bidan nyata | Dunia cerita utama (`stage-2d` berlapis kedalaman) di seluruh 5 babak |
| Tokoh Bidan Sri, warga desa, lonceng kuningan bertali di luar pagar, jam 02.00 malam, tiga telur dan singkong, tas kulit sobek, dan rentang 20 tahun | Tokoh dan alur komposit buatan penulis (diizinkan oleh `formats/kisah-hidup.md`) | **REKAAN KOMPOSIT** — bukan biografi tokoh nyata tertentu | Tokoh utama, tokoh pendukung, properti angka, dan alur 5 babak |

- **Rekaan:** Tokoh Bidan Sri, warga desa, dialog singkat Bidan Sri ("Sebentar ya, Pak."), lonceng kuningan bertali, jam 02.00 malam, 3 butir telur dan singkong, tas kulit sobek, papan kayu serta tas obat baru, dan rentang waktu 20 tahun adalah unsur fiksi komposit untuk membangun cerita.
- **Dibuang saat cek fakta:** Tidak ada angka statistik, klaim riset, nama desa nyata, atau nama tenaga medis nyata yang dimasukkan agar naskah bebas dari klaim tak bersumber.

## 3. Narasi Utuh (Clean TTS Text)

Di desa itu, pagar lain digembok selepas isya. Pagar Bidan Sri menggantung lonceng bertali ke luar jalan. Dua puluh tahun kemudian, lonceng itu berbunyi paling ramai.

Tiap lonceng berdenting jam dua malam, ia menyandang tas kulit menembus hujan. "Sebentar ya, Pak." Ia menolong warga melahirkan tanpa menanyakan ongkos. Pulang fajar, sering dibayar tiga telur atau singkong, sementara obat dibelinya sendiri.

Suatu malam hujan, uang lacinya tipis dan tas kulitnya sobek. Ia menatap tali lonceng di jendela, ragu meneruskan.

Dua puluh tahun berlalu. Rambut Bidan Sri memutih, dan lonceng berkaratnya diam di teras tua.

Suatu pagi, loncengnya berdenting lagi. Mereka yang dulu lahir di tangannya datang membawa papan kayu dan tas baru. [Pause] Lonceng baru terpasang di pagarnya, berbunyi paling ramai pagi itu.

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [warm, grounded] Di desa itu, pagar lain digembok selepas isya. Pagar Bidan Sri menggantung lonceng bertali ke luar jalan. Dua puluh tahun kemudian, lonceng itu berbunyi paling ramai.
NARATOR: [reflective, steady] Tiap lonceng berdenting jam dua malam, ia menyandang tas kulit menembus hujan.
SRI: [mimicking a gentle, reassuring woman's voice] Sebentar ya, Pak.
NARATOR: [normal voice, calm] Ia menolong warga melahirkan tanpa menanyakan ongkos. Pulang fajar, sering dibayar tiga telur atau singkong, sementara obat dibelinya sendiri.
NARATOR: [soft, somber] Suatu malam hujan, uang lacinya tipis dan tas kulitnya sobek. Ia menatap tali lonceng di jendela, ragu meneruskan.
NARATOR: [measured, clear] Dua puluh tahun berlalu. Rambut Bidan Sri memutih, dan lonceng berkaratnya diam di teras tua.
NARATOR: [warm, hopeful] Suatu pagi, loncengnya berdenting lagi. Mereka yang dulu lahir di tangannya datang membawa papan kayu dan tas baru.
NARATOR: [tender, unhurried] Lonceng baru terpasang di pagarnya, berbunyi paling ramai pagi itu.

## 4. Beat Sheet

| # | Beat | Narasi | Kata | Gambar & framing (`stage-2d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Babak 1 · Kontras & Lompatan Waktu (0–11,8 dtk) | "Di desa itu, pagar lain digembok selepas isya. Pagar Bidan Sri menggantung lonceng bertali ke luar jalan. Dua puluh tahun kemudian, lonceng itu berbunyi paling ramai." | 26 | Panggung 2D berlapis di jalan desa malam hari: sisi kiri deretan pagar kayu gelap tergembok rapat, kamera geser kanan dan zoom lembut ke pagar kayu Bidan Sri di bawah cahaya bohlam teras hangat dengan lonceng kuningan bertali rami menjuntai ke sisi jalan; kilas hangat siluet keramaian pagi di depan pagar. `CoverBadge` `NEGERI DONGENG` tampil sejak frame 0. | Pagar bergembok di sisi kiri, pagar kayu terang dengan lonceng kuningan bertali rami di sisi kanan | Malam dingin ke lingkaran cahaya teras hangat (`night` -> `warm`) |
| **2** | Babak 2a · Rutinitas Malam Hujan (11,8–18,6 dtk) | "Tiap lonceng berdenting jam dua malam, ia menyandang tas kulit menembus hujan. 'Sebentar ya, Pak.'" | 15 | Focus-dive ke ruang depan rumah bidan: jam dinding menunjuk `02.00`, getaran bunyi lonceng masuk dari arah pagar saat seorang ayah menarik tali di tengah hujan; Bidan Sri sigap menyandang tas kulit cokelat, membuka pintu teras sambil melangkah keluar menembus rintik hujan. | Jam dinding `02.00`, lonceng berayun, tas kulit medis cokelat, jas hujan & senter | Cahaya bohlam kuning teras melawan malam hujan (`warm` -> `cold`) |
| **3** | Babak 2b · Pengorbanan & Ketimpangan (18,6–27,2 dtk) | "Ia menolong warga melahirkan tanpa menanyakan ongkos. Pulang fajar, sering dibayar tiga telur atau singkong, sementara obat dibelinya sendiri." | 19 | Kamera parallax menyusuri jalan pulang saat langit mulai membiru fajar: di pintu rumah sederhana warga, seorang ibu menyerahkan keranjang kecil berisi `3` butir telur dan ikatan singkong sementara Bidan Sri tersenyum mengangguk; geser ke meja kerjanya saat ia menaruh kantong kapas dan botol obat yang dibeli dengan uangnya sendiri. | Keranjang kecil berisi `3` telur dan ikatan singkong, kantong kapas & botol obat | Fajar dingin mulai merekah (`cold` -> `day`) |
| **4** | Babak 3 · Keraguan Sunyi (27,2–35,4 dtk) | "Suatu malam hujan, uang lacinya tipis dan tas kulitnya sobek. Ia menatap tali lonceng di jendela, ragu meneruskan." | 18 | Pull-back perlahan di ruang kerja malam yang temaram di bawah satu lampu meja redup: laci kayu terbuka menampakkan lembaran uang tipis di samping tas kulit medis yang ujungnya sobek; kamera merapat ke Bidan Sri yang duduk sendiri menatap tali lonceng basah hujan di balik jendela kaca. | Laci kayu berisi uang tipis, tas kulit sobek, jendela hujan menghadap tali lonceng | Malam sunyi & tegang lembut (`night` -> `tension`) |
| **5** | Babak 4 · Lompatan Waktu (35,4–42,2 dtk) | "Dua puluh tahun berlalu. Rambut Bidan Sri memutih, dan lonceng berkaratnya diam di teras tua." | 15 | Kartu lompatan waktu besar `20 TAHUN` dengan jarum jam berputar dan pergantian matahari-bulan; transisi ke teras sore yang tenang menampilkan Bidan Sri yang kini berambut putih duduk sendiri di kursi kayu di samping pagar tua dengan lonceng kuningan yang mulai berkarat diam. | Kartu waktu besar `20 TAHUN`, teras kayu lapuk, lonceng kuningan berkarat | Dingin redup (`cold` -> `night`) |
| **6** | Babak 5a · Kedatangan Anak-Anak Desa (42,2–50,2 dtk) | "Suatu pagi, loncengnya berdenting lagi. Mereka yang dulu lahir di tangannya datang membawa papan kayu dan tas baru." | 18 | Cahaya pagi menerobos jalan desa; lonceng berkarat bergetar pelan lalu kamera geser lebar ke depan pagar saat barisan anak muda dewasa—sebagian berseragam kerja, jas dokter, dan pakaian tukang desa—datang bersama-sama mengangkat papan kayu untuk membenahi teras serta menyerahkan tas kulit medis baru. | Papan kayu & perkakas tukang, tas kulit medis baru, barisan warga dewasa | Pagi merekah hangat (`day` -> `gold`) |
| **7** | Babak 5b · Payoff & Penutup (50,2–55,2 dtk) | "[Pause] Lonceng baru terpasang di pagarnya, berbunyi paling ramai pagi itu." | 10 | Pull-back ke seluruh halaman depan rumah yang kembali terang keemasan: di tiang pagar kayu yang sudah dibenahi, lonceng kuningan baru mengilap berayun pelan di tengah teras yang hangat dipenuhi bekas anak-anak desa bersama Bidan Sri; tahan gambar payoff ~24 frame tanpa outro. | Lonceng kuningan baru mengilap di pagar kayu, teras rapi terang, halaman penuh warga | Keemasan hangat (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk Negeri Dongeng; nada dijaga hangat dan reflektif sesuai format `kisah-hidup`).
- **Kalimat terakhir yang menggemakan hook:** "Lonceng baru terpasang di pagarnya, berbunyi paling ramai pagi itu." (menggemakan hook tentang lonceng pagar yang berbunyi paling ramai, dengan penutup hangat tanpa nasihat menggurui).

## 5. Pronunciation & Phonetic Glossary
- Tidak ada istilah asing, akronim huruf besar, atau kata yang membutuhkan override fonetik khusus agar Edge-TTS `id-ID-ArdiNeural` membaca seluruh naskah secara alami.
- **Catatan caption:** Angka pada teks TTS ditulis sebagai kata (`dua`, `tiga`, `dua puluh`), sedangkan caption dan properti layar memakai angka (`02.00`, `3`, `20 TAHUN`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-hidup.md`)
- [x] Varian sesuai jenis konten (`kisah-hidup`, default Negeri Dongeng)
- [x] Topik lolos 5 tes topik (tindakan nyata terlihat kamera, sebab nyata, pengalaman sehari-hari Indonesia, payoff visual, catatan fiksi komposit transparan)
- [x] Fakta konteks dan seluruh unsur rekaan tercatat di `Fakta & Sumber`
- [x] Kalimat pembuka berupa pernyataan kontras dan lompatan waktu, bukan pertanyaan dan tanpa pembuka generik
- [x] Tanpa ciri tulisan AI (tidak ada "bukan X, tapi Y", tidak ada deret tiga kata dipaksakan, tidak ada "Tahukah kamu")
- [x] Tidak mengejek kelompok, profesi, atau daerah
- [x] Tokoh utama bicara singkat (3 kata: "Sebentar ya, Pak.") dan terus bertindak di dunianya
- [x] Tiap angka (`02.00`, `3`, `20 TAHUN`) punya properti di layar
- [x] Tiap kalimat bisa digambar dalam `stage-2d` berlapis kedalaman
- [x] Kartu lompatan waktu besar (`20 TAHUN`) hadir di Babak 4
- [x] Kalimat terakhir menggemakan hook dengan hangat, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai batas <= 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (121 kata, estimasi ~55,2 detik termasuk jeda dan buffer akhir 24 frame)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2 — persetujuan pemilik)
- **Date:** 2026-12-30
