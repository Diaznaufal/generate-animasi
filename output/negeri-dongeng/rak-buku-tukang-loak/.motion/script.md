# Paradox Reveal Script: Rak Buku Tukang Loak — Tumpukan Buku yang Tak Pernah Ditimbang Pak Darman

## 1. Narration Parameters
- **Variant:** Kisah Hidup (`formats/kisah-hidup.md`, default Negeri Dongeng: 5 babak — Kontras & Lompatan Waktu, Rutinitas & Ketimpangan, Keraguan Sunyi, Lompatan Waktu, Pembalasan & Penutup; dipadatkan agar memenuhi batas pemilik paling lama 60 detik termasuk jeda penutup)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata pada tahap produksi suara)
- **Target Duration:** ~54,4 detik (estimasi ~51,0 detik bicara + 0,4 detik `[Pause]` sebelum payoff + ~2,2 detik jeda antar-kalimat alami + ~0,8 detik buffer penutup 24 frame = ~54,4 detik, ~1632 frame @ 30fps; aman di bawah batas keras 60 detik / 1800 frame)
- **Total Word Budget:** 115–125 kata (disesuaikan untuk batas <= 60 detik pada kecepatan ~140 WPM Edge-TTS)
- **Actual Word Count:** 119 kata
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS; tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Format `kisah-hidup` mengizinkan tokoh komposit/rekaan untuk kisah keseharian Indonesia selama seluruh unsur rekaan dicatat transparan di bagian ini (`formats/kisah-hidup.md` dan `channel-profiles/_base.md`). Video ini tidak memuat klaim statistik, sejarah, atau riset ilmiah.

| Klaim | Sumber | Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Latar keseharian pengepul kertas bekas di gang kampung Indonesia, gerobak kayu, timbangan kiloan, dan anak kampung membaca di teras rumah | Observasi keseharian umum di Indonesia (sesuai latar yang dikenal penonton dalam `channel-profiles/negeri-dongeng.md`) | **KONTEKS KESEHARIAN UMUM** — tidak menyebut nama kota, gang, atau lapak nyata | Dunia cerita utama (`stage-2d` berlapis kedalaman) di seluruh 5 babak |
| Tokoh Pak Darman, lapak pengepul pembanding, anak-anak kampung, papan "Taman Baca Pak Darman", jam 17.00 sore, dua buku sobek, satu buku di atas timbangan, dan rentang 18 tahun | Tokoh dan alur komposit buatan penulis (diizinkan oleh `formats/kisah-hidup.md`) | **REKAAN KOMPOSIT** — bukan biografi tokoh nyata tertentu | Tokoh utama, tokoh pendukung, properti angka, dan alur 5 babak |

- **Rekaan:** Tokoh Pak Darman, lapak pengepul pembanding, anak kampung, tetangga, dialog singkat Pak Darman ("Baca sini, Nak."), papan "Taman Baca Pak Darman", jam 17.00 sore, 2 buku sobek, 1 buku di atas timbangan, dan rentang waktu 18 tahun adalah unsur fiksi komposit untuk membangun cerita.
- **Dibuang saat cek fakta:** Tidak ada angka statistik, klaim riset, nama lapak nyata, atau nama daerah nyata yang dimasukkan agar naskah bebas dari klaim tak bersumber.

## 3. Narasi Utuh (Clean TTS Text)

Di gang itu, lapak lain menimbang semua buku bekas. Pak Darman menyisihkan buku utuh ke rak terasnya. Delapan belas tahun kemudian, teras itu tak pernah sepi.

Tiap jam lima sore, ia mengelap buku dari gerobak lalu menatanya di teras. Anak kampung duduk bersila. "Baca sini, Nak." Berat timbangannya berkurang, dan tetangga mengira ia rugi sendiri.

Suatu malam hujan, uangnya tipis dan dua buku pulang sobek. Ia menatap karung timbangan, ragu menahan satu buku.

Delapan belas tahun berlalu. Rambut Pak Darman memutih, dan gerobaknya terparkir diam di teras sepi.

Esok paginya, langkah ramai memenuhi gang. Mereka yang dulu membaca di ubinnya datang membawa rak baru dan kardus buku. [Pause] Papan "Taman Baca Pak Darman" terpasang, dan teras itu tak pernah sepi.

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [warm, grounded] Di gang itu, lapak lain menimbang semua buku bekas. Pak Darman menyisihkan buku utuh ke rak terasnya. Delapan belas tahun kemudian, teras itu tak pernah sepi.
NARATOR: [reflective, steady] Tiap jam lima sore, ia mengelap buku dari gerobak lalu menatanya di teras. Anak kampung duduk bersila.
DARMAN: [mimicking a gentle, warm older man's voice] Baca sini, Nak.
NARATOR: [normal voice, calm] Berat timbangannya berkurang, dan tetangga mengira ia rugi sendiri.
NARATOR: [soft, somber] Suatu malam hujan, uangnya tipis dan dua buku pulang sobek. Ia menatap karung timbangan, ragu menahan satu buku.
NARATOR: [measured, clear] Delapan belas tahun berlalu. Rambut Pak Darman memutih, dan gerobaknya terparkir diam di teras sepi.
NARATOR: [warm, hopeful] Esok paginya, langkah ramai memenuhi gang. Mereka yang dulu membaca di ubinnya datang membawa rak baru dan kardus buku.
NARATOR: [tender, unhurried] Papan "Taman Baca Pak Darman" terpasang, dan teras itu tak pernah sepi.

## 4. Beat Sheet

| # | Beat | Narasi | Kata | Gambar & framing (`stage-2d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Babak 1 · Kontras & Lompatan Waktu (0–11,5 dtk) | "Di gang itu, lapak lain menimbang semua buku bekas. Pak Darman menyisihkan buku utuh ke rak terasnya. Delapan belas tahun kemudian, teras itu tak pernah sepi." | 26 | Panggung 2D berlapis di gang kampung pagi hari: sisi kiri lapak pengepul lain sedang menimbang tumpukan buku di karung gantung, kamera geser kanan dan zoom lembut ke teras kayu Pak Darman saat ia menaruh buku cerita utuh di rak kayu sederhana; kilas hangat siluet ramai di depan teras. `CoverBadge` `NEGERI DONGENG` tampil sejak frame 0. | Timbangan gantung penuh karung di lapak kiri, gerobak kayu, rak buku teras Pak Darman | Pagi cerah ke cahaya teras hangat (`day`) |
| **2** | Babak 2a · Rutinitas Sore (11,5–17,5 dtk) | "Tiap jam lima sore, ia mengelap buku dari gerobak lalu menatanya di teras." | 13 | Focus-dive ke teras rumah sore hari: jam dinding teras menunjuk `17.00`, tangan Pak Darman mengambil buku dari tumpukan kardus gerobak, menyeka sampulnya dengan kain lap, lalu menyusunnya rapi di rak kayu. | Jam dinding `17.00`, gerobak penuh kardus, kain lap, buku cerita warna-warni | Cahaya sore hangat dari ujung gang (`day` -> `warm`) |
| **3** | Babak 2b · Anak Kampung & Ketimpangan (17,5–25 dtk) | "Anak kampung duduk bersila. 'Baca sini, Nak.' Berat timbangannya berkurang, dan tetangga mengira ia rugi sendiri." | 16 | Kamera parallax menyusuri ubin teras: beberapa anak kampung duduk bersila membuka buku saat Pak Darman menyodorkan bacaan; geser ke samping menampakkan jarum timbangan gantungnya turun lebih ringan sementara tetangga yang lewat di gang menggeleng heran. | Tikar/ubin teras, anak-anak bersila membawa buku, timbangan gantung berjarum rendah | Sore hangat ke senja mulai mendingin (`warm` -> `cold`) |
| **4** | Babak 3 · Keraguan Sunyi (25–33 dtk) | "Suatu malam hujan, uangnya tipis dan dua buku pulang sobek. Ia menatap karung timbangan, ragu menahan satu buku." | 18 | Pull-back perlahan di teras malam yang diguyur hujan di bawah bohlam kuning redup: beberapa lembar uang kusut dan `2` buku bersampul sobek tergeletak di bangku kayu; kamera merapat ke Pak Darman yang berdiri di dekat karung timbangan sambil menahan `1` buku ragu di tangannya. | Lembaran uang tipis, `2` buku sobek, karung timbangan, `1` buku di tangan, rintik hujan malam | Malam sunyi & tegang lembut (`night` -> `tension`) |
| **5** | Babak 4 · Lompatan Waktu (33–40,5 dtk) | "Delapan belas tahun berlalu. Rambut Pak Darman memutih, dan gerobaknya terparkir diam di teras sepi." | 15 | Kartu lompatan waktu besar `18 TAHUN` dengan jam dan pergantian matahari-bulan; transisi ke teras sore yang tenang, menampilkan Pak Darman yang kini berambut putih duduk sendiri di kursi kayu di samping gerobak tua yang terparkir diam dan rak kayu kusam. | Kartu waktu besar `18 TAHUN`, gerobak tua terparkir diam, rak kayu kusam | Dingin redup (`cold` -> `night`) |
| **6** | Babak 5a · Kedatangan Bekas Anak Kampung (40,5–48,5 dtk) | "Esok paginya, langkah ramai memenuhi gang. Mereka yang dulu membaca di ubinnya datang membawa rak baru dan kardus buku." | 19 | Cahaya pagi menerobos gang kampung; kamera geser lebar dari ujung gang menuju teras saat barisan pemuda dan pekerja dewasa yang dulu membaca di ubinnya datang bersama-sama mengangkat rak kayu baru dan kardus-kardus penuh buku bersih. | Gang pagi yang ramai, rak kayu baru, tumpukan kardus buku bersih | Pagi merekah hangat (`day` -> `gold`) |
| **7** | Babak 5b · Payoff & Penutup (48,5–54,4 dtk) | "[Pause] Papan 'Taman Baca Pak Darman' terpasang, dan teras itu tak pernah sepi." | 12 | Pull-back ke seluruh teras yang kini terang keemasan: papan kayu bertuliskan `Taman Baca Pak Darman` terpasang rapi di atas rak baru yang penuh buku, sementara Pak Darman berdiri hangat bersama bekas anak-anak kampung di terasnya; tahan gambar payoff ~24 frame tanpa outro. | Papan kayu `Taman Baca Pak Darman`, rak buku baru penuh warna, teras terang hangat | Keemasan hangat (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk Negeri Dongeng; nada dijaga hangat dan reflektif sesuai format `kisah-hidup`).
- **Kalimat terakhir yang menggemakan hook:** "Papan 'Taman Baca Pak Darman' terpasang, dan teras itu tak pernah sepi." (menggemakan hook tentang teras yang tak pernah sepi dengan hangat, tanpa nasihat menggurui).

## 5. Pronunciation & Phonetic Glossary
- Tidak ada istilah asing, akronim huruf besar, atau kata yang membutuhkan override fonetik khusus agar Edge-TTS `id-ID-ArdiNeural` membaca seluruh naskah secara alami.
- **Catatan caption:** Angka pada teks TTS ditulis sebagai kata (`delapan belas`, `jam lima`, `dua`, `satu`), sedangkan caption dan properti layar memakai angka (`18 tahun`, `17.00`, `2`, `1`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-hidup.md`)
- [x] Varian sesuai jenis konten (`kisah-hidup`, default Negeri Dongeng)
- [x] Topik lolos 5 tes topik (tindakan nyata terlihat kamera, sebab nyata, pengalaman sehari-hari Indonesia, payoff visual, catatan fiksi komposit transparan)
- [x] Fakta konteks dan seluruh unsur rekaan tercatat di `Fakta & Sumber`
- [x] Kalimat pembuka berupa pernyataan kontras dan lompatan waktu, bukan pertanyaan dan tanpa pembuka generik
- [x] Tanpa ciri tulisan AI (tidak ada "bukan X, tapi Y", tidak ada deret tiga kata dipaksakan, tidak ada "Tahukah kamu")
- [x] Tidak mengejek kelompok, profesi, atau daerah
- [x] Tokoh utama bicara singkat (3 kata: "Baca sini, Nak.") dan terus bertindak di dunianya
- [x] Tiap angka (`17.00`, `2`, `1`, `18 TAHUN`) punya properti di layar
- [x] Tiap kalimat bisa digambar dalam `stage-2d` berlapis kedalaman
- [x] Kartu lompatan waktu besar (`18 TAHUN`) hadir di Babak 4
- [x] Kalimat terakhir menggemakan hook dengan hangat, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai batas <= 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (119 kata, estimasi ~54,4 detik termasuk jeda dan buffer akhir 24 frame)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2 — persetujuan pemilik)
- **Date:** 2026-12-29
