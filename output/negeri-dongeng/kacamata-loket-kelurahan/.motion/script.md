# Paradox Reveal Script: Kacamata Loket Kelurahan — Dua Kacamata Baca di Meja Pak Haris

## 1. Narration Parameters
- **Variant:** Kisah Hidup (`formats/kisah-hidup.md`, default Negeri Dongeng: 5 babak — Kontras & Lompatan Waktu, Rutinitas & Ketimpangan, Keraguan Sunyi, Lompatan Waktu, Pembalasan & Penutup; dipadatkan agar memenuhi batas pemilik paling lama 60 detik termasuk jeda penutup)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata pada tahap produksi suara)
- **Target Duration:** ~54,8 detik (estimasi ~51,4 detik bicara + 0,4 detik `[Pause]` sebelum payoff + ~2,2 detik jeda antar-kalimat alami + ~0,8 detik buffer penutup 24 frame = ~54,8 detik, ~1644 frame @ 30fps; aman di bawah batas keras 60 detik / 1800 frame)
- **Total Word Budget:** 115–122 kata (disesuaikan untuk batas <= 60 detik pada kecepatan ~140 WPM Edge-TTS)
- **Actual Word Count:** 120 kata
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS; tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Format `kisah-hidup` mengizinkan tokoh komposit/rekaan untuk kisah keseharian Indonesia selama seluruh unsur rekaan dicatat transparan di bagian ini (`formats/kisah-hidup.md` dan `channel-profiles/_base.md`). Video ini tidak memuat klaim statistik, sejarah, atau riset ilmiah.

| Klaim | Sumber | Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Latar keseharian ruang pelayanan kantor kelurahan di Indonesia, antrean loket kaca, formulir administrasi berhuruf kecil, warga sepuh yang kesulitan membaca, dan jasa fotokopi berkas | Observasi keseharian umum di Indonesia (sesuai latar yang dikenal penonton dalam `channel-profiles/negeri-dongeng.md`) | **KONTEKS KESEHARIAN UMUM** — tidak menyebut nama kelurahan, daerah, atau pegawai nyata | Dunia cerita utama (`stage-2d` berlapis kedalaman) di seluruh 5 babak |
| Tokoh Pak Haris, petugas loket pertama, warga sepuh, petugas muda, jam 07.00 pagi, dua kacamata baca, gagang retak, amplop honor tipis, kotak kaca bertuliskan nama Pak Haris, dan rentang 15 tahun | Tokoh dan alur komposit buatan penulis (diizinkan oleh `formats/kisah-hidup.md`) | **REKAAN KOMPOSIT** — bukan biografi tokoh nyata tertentu | Tokoh utama, tokoh pendukung, properti angka, dan alur 5 babak |

- **Rekaan:** Tokoh Pak Haris, petugas loket sebelah, warga sepuh, anak kecil yang tumbuh menjadi petugas loket muda, dialog singkat Pak Haris ("Pakai dulu, Bu."), 2 pasang kacamata baca, jam 07.00 pagi, gagang kacamata retak, amplop honor tipis, kotak kaca bertuliskan "Kacamata Loket Pak Haris", dan rentang waktu 15 tahun adalah unsur fiksi komposit untuk membangun cerita.
- **Dibuang saat cek fakta:** Tidak ada angka statistik, klaim riset, nama kelurahan nyata, atau nama pegawai nyata yang dimasukkan agar naskah bebas dari klaim tak bersumber.

## 3. Narasi Utuh (Clean TTS Text)

Di kelurahan itu, loket pertama cepat menggeser formulir kosong. Loket Pak Haris menaruh dua kacamata baca. Lima belas tahun kemudian, kacamata itu ada di tiap meja.

Tiap jam tujuh pagi, ia mengelap dua kacamatanya sebelum loket buka. "Pakai dulu, Bu." Ia menuntun warga sepuh mengisi formulir perlahan, kadang membayar fotokopi dari recehnya. Antreannya paling panjang, sementara jam makannya lewat.

Suatu sore sepi, berkas menumpuk dan gagang kacamatanya retak. Ia menatap amplop honor tipis, ragu meneruskan.

Lima belas tahun berlalu. Rambut Pak Haris memutih, dan ia datang mengurus surat tanpa kacamata.

Petugas muda langsung menyodorkan kacamata dari kotak kaca. Dulu ia anak kecil yang menemani ibunya dibantu Pak Haris. [Pause] Di kotak bertuliskan namanya, kacamata baca itu kini ada di tiap meja.

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [warm, grounded] Di kelurahan itu, loket pertama cepat menggeser formulir kosong. Loket Pak Haris menaruh dua kacamata baca. Lima belas tahun kemudian, kacamata itu ada di tiap meja.
NARATOR: [reflective, steady] Tiap jam tujuh pagi, ia mengelap dua kacamatanya sebelum loket buka.
HARIS: [mimicking a gentle, warm older man's voice] Pakai dulu, Bu.
NARATOR: [normal voice, calm] Ia menuntun warga sepuh mengisi formulir perlahan, kadang membayar fotokopi dari recehnya. Antreannya paling panjang, sementara jam makannya lewat.
NARATOR: [soft, somber] Suatu sore sepi, berkas menumpuk dan gagang kacamatanya retak. Ia menatap amplop honor tipis, ragu meneruskan.
NARATOR: [measured, clear] Lima belas tahun berlalu. Rambut Pak Haris memutih, dan ia datang mengurus surat tanpa kacamata.
NARATOR: [warm, hopeful] Petugas muda langsung menyodorkan kacamata dari kotak kaca. Dulu ia anak kecil yang menemani ibunya dibantu Pak Haris.
NARATOR: [tender, unhurried] Di kotak bertuliskan namanya, kacamata baca itu kini ada di tiap meja.

## 4. Beat Sheet

| # | Beat | Narasi | Kata | Gambar & framing (`stage-2d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Babak 1 · Kontras & Lompatan Waktu (0–11,5 dtk) | "Di kelurahan itu, loket pertama cepat menggeser formulir kosong. Loket Pak Haris menaruh dua kacamata baca. Lima belas tahun kemudian, kacamata itu ada di tiap meja." | 26 | Panggung 2D berlapis di ruang pelayanan kelurahan pagi hari: sisi kiri loket pertama cepat menggeser kertas formulir di celah kaca, kamera geser kanan dan zoom lembut ke meja loket Pak Haris yang meletakkan `2` pasang kacamata baca di depan kaca samping gelas pulpen; kilas hangat deretan meja layanan terang dengan kotak kacamata. `CoverBadge` `NEGERI DONGENG` tampil sejak frame 0. | Loket 1 dengan kertas formulir vs Loket 2 dengan `2` kacamata baca & gelas pulpen | Pagi terang ruang pelayanan (`day`) |
| **2** | Babak 2a · Rutinitas Pagi (11,5–17,8 dtk) | "Tiap jam tujuh pagi, ia mengelap dua kacamatanya sebelum loket buka. 'Pakai dulu, Bu.'" | 14 | Focus-dive ke dalam bilik loket Pak Haris: jam dinding menunjuk `07.00`, sinar pagi masuk dari jendela saat Pak Haris mengelap lensa `2` kacamata dengan kain kecil lalu menyodorkan satu kacamata lewat celah kaca kepada seorang ibu sepuh yang menyipitkan mata bersama anak kecil di sisinya. | Jam dinding `07.00`, kain lap & `2` kacamata baca, celah kaca loket | Cahaya pagi hangat dari jendela (`warm` -> `day`) |
| **3** | Babak 2b · Pengorbanan & Ketimpangan (17,8–26,3 dtk) | "Ia menuntun warga sepuh mengisi formulir perlahan, kadang membayar fotokopi dari recehnya. Antreannya paling panjang, sementara jam makannya lewat." | 19 | Kamera parallax menyusuri meja layanan: jari Pak Haris menunjuk baris formulir sementara ibu sepuh menulis perlahan dan anak kecil memperhatikan, lalu geser ke tangannya mengambil uang receh untuk fotokopi; pull-back menunjukkan barisan antrean panjang di depan loketnya sementara kotak bekal makan siangnya masih tertutup utuh di sudut meja. | Formulir & pulpen biru, uang receh & mesin fotokopi, antrean panjang, kotak makan siang tertutup | Pagi cerah ke siang mulai meredup (`day` -> `cold`) |
| **4** | Babak 3 · Keraguan Sunyi (26,3–33,8 dtk) | "Suatu sore sepi, berkas menumpuk dan gagang kacamatanya retak. Ia menatap amplop honor tipis, ragu meneruskan." | 16 | Pull-back perlahan di ruang kantor sore yang kosong di bawah satu lampu meja redup: tumpukan berkas tinggi di kiri meja, satu kacamata baca dengan gagang retak terlilit selotip di tengah, dan amplop honor tipis di tangan Pak Haris yang duduk sendiri menatap kaca loket yang tutup. | Tumpukan berkas, kacamata gagang retak, amplop honor tipis | Sore temaram & tegang lembut (`night` -> `tension`) |
| **5** | Babak 4 · Lompatan Waktu (33,8–40,5 dtk) | "Lima belas tahun berlalu. Rambut Pak Haris memutih, dan ia datang mengurus surat tanpa kacamata." | 15 | Kartu lompatan waktu besar `15 TAHUN` dengan jam berputar dan pergantian matahari-bulan; transisi ke ruang pelayanan gedung kelurahan baru yang terang saat Pak Haris yang kini berambut putih berdiri sebagai warga biasa di depan loket, menyipitkan mata menatap formulir di tangannya. | Kartu waktu besar `15 TAHUN`, formulir huruf kecil di tangan Pak Haris berambut putih | Dingin redup ke pagi terang (`cold` -> `day`) |
| **6** | Babak 5a · Pengakuan di Loket Baru (40,5–48,8 dtk) | "Petugas muda langsung menyodorkan kacamata dari kotak kaca. Dulu ia anak kecil yang menemani ibunya dibantu Pak Haris." | 18 | Kamera geser dan zoom hangat ke petugas loket muda berseragam rapi yang tersenyum lalu mengambil sepasang kacamata baca dari kotak kaca kecil di meja dan menyodorkannya kepada Pak Haris; kilas lembut bayangan dirinya saat masih kecil berdiri di samping ibunya di depan loket lama Pak Haris. | Kotak kaca kacamata, kacamata baca baru, kilas sosok anak kecil & ibu sepuh | Pagi merekah hangat (`day` -> `gold`) |
| **7** | Babak 5b · Payoff & Penutup (48,8–54,8 dtk) | "[Pause] Di kotak bertuliskan namanya, kacamata baca itu kini ada di tiap meja." | 12 | Pull-back ke seluruh ruang pelayanan kelurahan yang bermandikan cahaya pagi keemasan: kamera menyorot label "Kacamata Loket Pak Haris" pada kotak kaca lalu melebar memperlihatkan deretan loket layanan, masing-masing dilengkapi kotak kacamata baca yang sama, sementara Pak Haris tersenyum hangat memakai kacamatanya; tahan gambar payoff ~24 frame tanpa outro. | Kotak kaca berlabel "Kacamata Loket Pak Haris", deretan meja loket dengan kotak kacamata | Keemasan hangat (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk Negeri Dongeng; nada dijaga hangat dan reflektif sesuai format `kisah-hidup`).
- **Kalimat terakhir yang menggemakan hook:** "Di kotak bertuliskan namanya, kacamata baca itu kini ada di tiap meja." (menggemakan hook tentang kacamata baca yang ada di tiap meja, dengan penutup hangat tanpa nasihat menggurui).

## 5. Pronunciation & Phonetic Glossary
- Tidak ada istilah asing, akronim huruf besar, atau kata yang membutuhkan override fonetik khusus agar Edge-TTS `id-ID-ArdiNeural` membaca seluruh naskah secara alami.
- **Catatan caption:** Angka pada teks TTS ditulis sebagai kata (`dua`, `tujuh`, `lima belas`), sedangkan caption dan properti layar memakai angka (`2`, `07.00`, `15 TAHUN`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-hidup.md`)
- [x] Varian sesuai jenis konten (`kisah-hidup`, default Negeri Dongeng)
- [x] Topik lolos 5 tes topik (tindakan nyata terlihat kamera, sebab nyata, pengalaman sehari-hari Indonesia, payoff visual, catatan fiksi komposit transparan)
- [x] Fakta konteks dan seluruh unsur rekaan tercatat di `Fakta & Sumber`
- [x] Kalimat pembuka berupa pernyataan kontras dan lompatan waktu, bukan pertanyaan dan tanpa pembuka generik
- [x] Tanpa ciri tulisan AI (tidak ada "bukan X, tapi Y", tidak ada deret tiga kata dipaksakan, tidak ada "Tahukah kamu")
- [x] Tidak mengejek kelompok, profesi, atau daerah
- [x] Tokoh utama bicara singkat (3 kata: "Pakai dulu, Bu.") dan terus bertindak di dunianya
- [x] Tiap angka (`2`, `07.00`, `15 TAHUN`) punya properti di layar
- [x] Tiap kalimat bisa digambar dalam `stage-2d` berlapis kedalaman
- [x] Kartu lompatan waktu besar (`15 TAHUN`) hadir di Babak 4
- [x] Kalimat terakhir menggemakan hook dengan hangat, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai batas <= 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (120 kata, estimasi ~54,8 detik termasuk jeda dan buffer akhir 24 frame)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2 — persetujuan pemilik)
- **Date:** 2026-12-30
