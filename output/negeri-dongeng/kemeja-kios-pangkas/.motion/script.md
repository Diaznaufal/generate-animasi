# Paradox Reveal Script: Kemeja Kios Pangkas — Tiga Kemeja Putih di Balik Tirai Pak Karno

## 1. Narration Parameters
- **Variant:** Kisah Hidup (`formats/kisah-hidup.md`, default Negeri Dongeng: 5 babak — Kontras & Lompatan Waktu, Rutinitas & Ketimpangan, Keraguan Sunyi, Lompatan Waktu, Pembalasan & Penutup; dipadatkan agar memenuhi batas pemilik paling lama 60 detik termasuk jeda penutup)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata pada tahap produksi suara)
- **Target Duration:** ~54,5 detik (estimasi ~51,1 detik bicara + 0,4 detik `[Pause]` sebelum payoff + ~2,2 detik jeda antar-kalimat alami + ~0,8 detik buffer penutup 24 frame = ~54,5 detik, ~1635 frame @ 30fps; aman di bawah batas keras 60 detik / 1800 frame)
- **Total Word Budget:** 115–125 kata (disesuaikan untuk batas <= 60 detik pada kecepatan ~140 WPM Edge-TTS)
- **Actual Word Count:** 119 kata
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS; tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Format `kisah-hidup` mengizinkan tokoh komposit/rekaan untuk kisah keseharian Indonesia selama seluruh unsur rekaan dicatat transparan di bagian ini (`formats/kisah-hidup.md` dan `channel-profiles/_base.md`). Video ini tidak memuat klaim statistik, sejarah, atau riset ilmiah.

| Klaim | Sumber | Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Latar keseharian kios pangkas rambut kampung di gang kota Indonesia dan pengalaman perantau muda menyiapkan pakaian untuk wawancara kerja | Observasi keseharian umum di Indonesia (sesuai latar yang dikenal penonton dalam `channel-profiles/negeri-dongeng.md`) | **KONTEKS KESEHARIAN UMUM** — tidak menyebut nama kota, gang, atau usaha nyata | Dunia cerita utama (`stage-2d` berlapis kedalaman) di seluruh 5 babak |
| Tokoh Pak Karno, kios pangkas lain sebagai pembanding, para perantau muda, jumlah 3 kemeja putih, jam 06.00 pagi, kenaikan sewa 2x lipat, dan rentang 10 tahun | Tokoh dan alur komposit buatan penulis (diizinkan oleh `formats/kisah-hidup.md`) | **REKAAN KOMPOSIT** — bukan biografi tokoh nyata tertentu | Tokoh utama, tokoh pendukung, properti angka, dan alur 5 babak |

- **Rekaan:** Tokoh Pak Karno, para pemuda perantau, warga sekitar, dialog singkat Pak Karno ("Pakai saja, Nak."), jumlah 3 kemeja putih, jam 06.00 pagi, kenaikan sewa 2 kali lipat, dan rentang waktu 10 tahun adalah unsur fiksi komposit untuk membangun cerita.
- **Dibuang saat cek fakta:** Tidak ada angka statistik, klaim riset, nama kios nyata, atau nama daerah nyata yang dimasukkan agar naskah bebas dari klaim tak bersumber.

## 3. Narasi Utuh (Clean TTS Text)

Di gang itu, kios lain menjual gaya rambut. Kios Pak Karno justru menggantung tiga kemeja putih di balik tirai. Sepuluh tahun kemudian, kiosnya tak dibiarkan tutup.

Tiap jam enam pagi, ia menyetrika tiga kemeja itu sampai licin. Perantau muda datang potong rambut sebelum wawancara. "Pakai saja, Nak." Kadang kemeja kembali kusut atau hilang, dan warga mengira ia merugi.

Suatu malam, tiga gantungan itu kosong. Ia memandangi setrika dingin dan ragu apakah kebaikannya pernah diingat.

Sepuluh tahun berlalu. Sewa kios naik dua kali lipat, dan Pak Karno mulai mengemasi guntingnya ke kardus.

Esok paginya, pintu terbuka. Belasan bekas pelanggannya datang berkemeja rapi membawa amplop pelunasan sewa. [Pause] Tiga kemeja putih baru tergantung lagi di balik tirai, dan kiosnya tak dibiarkan tutup.

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [warm, grounded] Di gang itu, kios lain menjual gaya rambut. Kios Pak Karno justru menggantung tiga kemeja putih di balik tirai. Sepuluh tahun kemudian, kiosnya tak dibiarkan tutup.
NARATOR: [reflective, steady] Tiap jam enam pagi, ia menyetrika tiga kemeja itu sampai licin. Perantau muda datang potong rambut sebelum wawancara.
KARNO: [mimicking a gentle, warm older man's voice] Pakai saja, Nak.
NARATOR: [normal voice, calm] Kadang kemeja kembali kusut atau hilang, dan warga mengira ia merugi.
NARATOR: [soft, somber] Suatu malam, tiga gantungan itu kosong. Ia memandangi setrika dingin dan ragu apakah kebaikannya pernah diingat.
NARATOR: [measured, clear] Sepuluh tahun berlalu. Sewa kios naik dua kali lipat, dan Pak Karno mulai mengemasi guntingnya ke kardus.
NARATOR: [warm, hopeful] Esok paginya, pintu terbuka. Belasan bekas pelanggannya datang berkemeja rapi membawa amplop pelunasan sewa.
NARATOR: [tender, unhurried] Tiga kemeja putih baru tergantung lagi di balik tirai, dan kiosnya tak dibiarkan tutup.

## 4. Beat Sheet

| # | Beat | Narasi | Kata | Gambar & framing (`stage-2d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Babak 1 · Kontras & Lompatan Waktu (0–11,5 dtk) | "Di gang itu, kios lain menjual gaya rambut. Kios Pak Karno justru menggantung tiga kemeja putih di balik tirai. Sepuluh tahun kemudian, kiosnya tak dibiarkan tutup." | 26 | Panggung 2D berlapis di gang kota pagi hari: sisi kiri kios modern berkaca terang penuh poster gaya rambut, kamera geser kanan dan zoom lembut ke dalam kios kayu Pak Karno saat tirai sudut tersibak menampakkan tiga kemeja putih rapi di gantungan; kilas siluet barisan tamu di pintu kios. `CoverBadge` `NEGERI DONGENG` tampil sejak frame 0. | Poster gaya rambut di kios sebelah, tirai sudut tersibak, `3` kemeja putih di gantungan kayu | Pagi cerah ke sorot lampu kios hangat (`day`) |
| **2** | Babak 2a · Rutinitas Pagi (11,5–16,5 dtk) | "Tiap jam enam pagi, ia menyetrika tiga kemeja itu sampai licin." | 11 | Focus-dive ke meja kayu samping cermin: jam dinding kios menunjuk `06.00`, tangan Pak Karno mendorong setrika di atas kemeja putih yang mengepulkan uap tipis di depan rak gunting dan sisir. | Jam dinding `06.00`, setrika dengan uap tipis, `3` kemeja putih | Sinar pagi dari jendela kios (`day` -> `warm`) |
| **3** | Babak 2b · Meminjamkan & Ketimpangan (16,5–26,5 dtk) | "Perantau muda datang potong rambut sebelum wawancara. 'Pakai saja, Nak.' Kadang kemeja kembali kusut atau hilang, dan warga mengira ia merugi." | 21 | Kamera parallax di depan kursi putar: pemuda perantau membawa map cokelat lamaran baru selesai potong rambut lalu Pak Karno menyerahkan satu kemeja putih rapi dari balik tirai; geser cepat ke sore hari saat satu kemeja kusut tergeletak di bangku dan warga di luar jendela menggeleng heran. | Map lamaran cokelat, kain pangkas, kemeja putih rapi lalu kemeja kusut, gantungan berkurang | Hangat siang ke sore redup (`day` -> `cold`) |
| **4** | Babak 3 · Keraguan Sunyi (26,5–34 dtk) | "Suatu malam, tiga gantungan itu kosong. Ia memandangi setrika dingin dan ragu apakah kebaikannya pernah diingat." | 16 | Pull-back perlahan di dalam kios malam yang temaram: tirai terbuka memperlihatkan tiga gantungan kayu yang kosong semua, lalu kamera merapat ke Pak Karno yang duduk sendiri menatap setrika dingin di atas meja kayu. | `3` gantungan kosong di balik tirai, setrika dingin, lampu meja redup | Malam sunyi & tegang lembut (`night` -> `tension`) |
| **5** | Babak 4 · Lompatan Waktu & Ancaman Tutup (34–42 dtk) | "Sepuluh tahun berlalu. Sewa kios naik dua kali lipat, dan Pak Karno mulai mengemasi guntingnya ke kardus." | 17 | Kartu lompatan waktu besar `10 TAHUN` dengan jam dan matahari-bulan berputar; transisi ke kios kayu dengan Pak Karno yang kini berambut putih menatap kertas kenaikan sewa bertanda `2x`, lalu pelan memasukkan gunting dan sisir ke kardus cokelat. | Kartu waktu besar `10 TAHUN`, kertas tagihan sewa `2x`, kardus cokelat, gunting & sisir | Dingin redup (`cold` -> `night`) |
| **6** | Babak 5a · Kedatangan Bekas Pelanggan (42–48,5 dtk) | "Esok paginya, pintu terbuka. Belasan bekas pelanggannya datang berkemeja rapi membawa amplop pelunasan sewa." | 14 | Cahaya pagi menerobos saat pintu kayu kios didorong terbuka; kamera geser lebar ke depan pintu tempat belasan bekas pelanggannya yang kini bekerja berdiri ramah mengenakan kemeja kerja rapi dan menyerahkan amplop pelunasan sewa di meja cermin. | Pintu kios terbuka, barisan tamu berkemeja kerja rapi, amplop pelunasan sewa | Pagi merekah hangat (`day` -> `gold`) |
| **7** | Babak 5b · Payoff & Penutup (48,5–54,5 dtk) | "[Pause] Tiga kemeja putih baru tergantung lagi di balik tirai, dan kiosnya tak dibiarkan tutup." | 14 | Pull-back ke seluruh kios kayu yang kembali terang keemasan: di sudut kanan tiga kemeja putih baru tergantung rapi di balik tirai, sementara Pak Karno berdiri hangat di depan cermin bersama bekas pelanggannya; tahan gambar payoff ~24 frame tanpa outro. | `3` kemeja putih baru di balik tirai, kios kayu terang hangat, pintu terbuka ke gang | Keemasan hangat (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk Negeri Dongeng; nada dijaga hangat dan reflektif sesuai format `kisah-hidup`).
- **Kalimat terakhir yang menggemakan hook:** "Tiga kemeja putih baru tergantung lagi di balik tirai, dan kiosnya tak dibiarkan tutup." (menggemakan hook tentang tiga kemeja putih di balik tirai dan kios yang tak dibiarkan tutup, tanpa nasihat menggurui).

## 5. Pronunciation & Phonetic Glossary
- Tidak ada istilah asing, akronim huruf besar, atau override fonetik khusus; frasa seperti `kios lain menjual gaya rambut` dipakai tanpa akronim `AC` agar dibaca wajar oleh Edge-TTS `id-ID-ArdiNeural`.
- **Catatan caption:** Angka pada teks TTS ditulis sebagai kata (`tiga`, `sepuluh`, `jam enam`, `dua kali lipat`), sedangkan caption dan properti layar memakai angka (`3`, `10 tahun`, `06.00`, `2x`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-hidup.md`)
- [x] Varian sesuai jenis konten (`kisah-hidup`, default Negeri Dongeng)
- [x] Topik lolos 5 tes topik (tindakan nyata terlihat kamera, sebab nyata, pengalaman sehari-hari Indonesia, payoff visual, catatan fiksi komposit transparan)
- [x] Fakta konteks dan seluruh unsur rekaan tercatat di `Fakta & Sumber`
- [x] Kalimat pembuka berupa pernyataan kontras dan lompatan waktu, bukan pertanyaan dan tanpa pembuka generik
- [x] Tanpa ciri tulisan AI (tidak ada "bukan X, tapi Y", tidak ada deret tiga kata dipaksakan, tidak ada "Tahukah kamu")
- [x] Tidak mengejek kelompok, profesi, atau daerah
- [x] Tokoh utama bicara singkat (3 kata: "Pakai saja, Nak.") dan terus bertindak di dunianya
- [x] Tiap angka (`3`, `06.00`, `10 TAHUN`, `2x`) punya properti di layar
- [x] Tiap kalimat bisa digambar dalam `stage-2d` berlapis kedalaman
- [x] Kartu lompatan waktu besar (`10 TAHUN`) hadir di Babak 4
- [x] Kalimat terakhir menggemakan hook dengan hangat, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai batas <= 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (119 kata, estimasi ~54,5 detik termasuk jeda dan buffer akhir 24 frame)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2 — persetujuan pemilik)
- **Date:** 2026-12-29
