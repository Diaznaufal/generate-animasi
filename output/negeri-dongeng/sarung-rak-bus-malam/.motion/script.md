# Paradox Reveal Script: Sarung Rak Bus Malam — Empat Kain Sarung di Rak Atas Pak Tarno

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
| Latar keseharian terminal bus antarkota malam hari di Indonesia, bus ekonomi dengan rak bagasi atas, penumpang yang naik di tepi jalan hujan, kain sarung penahan angin jendela, karcis kertas, dan kondektur yang berdiri di tangga pintu | Observasi keseharian umum di Indonesia (sesuai latar yang dikenal penonton dalam `channel-profiles/negeri-dongeng.md`) | **KONTEKS KESEHARIAN UMUM** — tidak menyebut nama terminal, PO bus, kota, atau kondektur nyata | Dunia cerita utama (`stage-2d` berlapis kedalaman) di seluruh 5 babak |
| Tokoh Pak Tarno, kondektur bus pembanding, ibu dan anak penumpang malam, kondektur muda, jam 22.00 malam, empat kain sarung, dua kursi dekat pintu, satu sarung robek, bundel karcis tipis, dan rentang 15 tahun | Tokoh dan alur komposit buatan penulis (diizinkan oleh `formats/kisah-hidup.md`) | **REKAAN KOMPOSIT** — bukan biografi tokoh nyata tertentu | Tokoh utama, tokoh pendukung, properti angka, dan alur 5 babak |

- **Rekaan:** Tokoh Pak Tarno, bus pembanding, ibu dan anak penumpang malam, anak kecil yang tumbuh menjadi kondektur muda, dialog singkat Pak Tarno ("Selimuti dulu, Bu."), 4 kain sarung kotak-kotak di rak atas, 2 kursi dekat pintu, jam 22.00 malam, 1 sarung robek, karcis setoran tipis, tas kain lusuh, dan rentang waktu 15 tahun adalah unsur fiksi komposit untuk membangun cerita.
- **Dibuang saat cek fakta:** Tidak ada angka statistik, klaim riset, nama terminal nyata, nama perusahaan bus nyata, atau nama kondektur nyata yang dimasukkan agar naskah bebas dari klaim tak bersumber.

## 3. Narasi Utuh (Clean TTS Text)

Di terminal itu, bus pertama penuh sampai lorong. Pak Tarno menaruh empat sarung di rak dan menyisakan dua kursi. Lima belas tahun kemudian, di kursi depan terlipat sarung bersih untuknya.

Tiap jam sepuluh malam, ia melipat sarung sebelum bus jalan. "Selimuti dulu, Bu." Kursi itu ia berikan kepada ibu dan anak di hujan malam. Ia berdiri di tangga pintu sampai karcis setorannya tipis.

Suatu subuh sepi, bajunya basah dan satu sarungnya robek. Ia memijat lutut di bangku kosong, ragu meneruskan.

Lima belas tahun berlalu. Rambut Pak Tarno memutih, dan ia naik bus sebagai penumpang biasa.

Kondektur muda menahannya di pintu. Dulu ia anak kecil yang tidur berselimut sarung Pak Tarno. [Pause] Ia menuntunnya ke kursi depan, tempat sarung bersih terlipat untuknya.

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [warm, grounded] Di terminal itu, bus pertama penuh sampai lorong. Pak Tarno menaruh empat sarung di rak dan menyisakan dua kursi. Lima belas tahun kemudian, di kursi depan terlipat sarung bersih untuknya.
NARATOR: [reflective, steady] Tiap jam sepuluh malam, ia melipat sarung sebelum bus jalan.
TARNO: [mimicking a gentle, warm older man's voice] Selimuti dulu, Bu.
NARATOR: [normal voice, calm] Kursi itu ia berikan kepada ibu dan anak di hujan malam. Ia berdiri di tangga pintu sampai karcis setorannya tipis.
NARATOR: [soft, somber] Suatu subuh sepi, bajunya basah dan satu sarungnya robek. Ia memijat lutut di bangku kosong, ragu meneruskan.
NARATOR: [measured, clear] Lima belas tahun berlalu. Rambut Pak Tarno memutih, dan ia naik bus sebagai penumpang biasa.
NARATOR: [warm, hopeful] Kondektur muda menahannya di pintu. Dulu ia anak kecil yang tidur berselimut sarung Pak Tarno.
NARATOR: [tender, unhurried] Ia menuntunnya ke kursi depan, tempat sarung bersih terlipat untuknya.

## 4. Beat Sheet

| # | Beat | Narasi | Kata | Gambar & framing (`stage-2d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Babak 1 · Kontras & Lompatan Waktu (0–13,2 dtk) | "Di terminal itu, bus pertama penuh sampai lorong. Pak Tarno menaruh empat sarung di rak dan menyisakan dua kursi. Lima belas tahun kemudian, di kursi depan terlipat sarung bersih untuknya." | 30 | Panggung 2D berlapis di pelataran terminal bus malam hari: sisi kiri bus pertama penuh penumpang sampai lorong, kamera geser kanan dan zoom lembut masuk lewat jendela bus Pak Tarno yang menaruh `4` kain sarung kotak-kotak terlipat di rak bagasi atas dan menyisakan `2` kursi kosong dekat pintu; kilas hangat kursi paling depan bus terang dengan sehelai sarung bersih terlipat rapi. `CoverBadge` `NEGERI DONGENG` tampil sejak frame 0. | Bus 1 penuh lorong vs Bus 2 dengan `4` sarung di rak atas & `2` kursi dekat pintu | Malam terminal dingin ke lampu kabin kuning hangat (`night` -> `warm`) |
| **2** | Babak 2a · Rutinitas Malam (13,2–19,2 dtk) | "Tiap jam sepuluh malam, ia melipat sarung sebelum bus jalan. 'Selimuti dulu, Bu.'" | 13 | Focus-dive ke dalam kabin bus sebelum berangkat: jam dinding terminal di luar jendela menunjuk `22.00`, Pak Tarno merapikan lipatan `4` kain sarung di rak atas, lalu kamera geser ke pintu bus saat hujan mulai turun dan ia menyodorkan sehelai sarung kepada ibu berjaket tipis yang menggendong anak kecil. | Jam terminal `22.00`, `4` kain sarung kotak-kotak, tas pinggang karcis Pak Tarno | Malam biru dengan cahaya kabin kuning hangat (`night` -> `warm`) |
| **3** | Babak 2b · Pengorbanan & Ketimpangan (19,2–28,4 dtk) | "Kursi itu ia berikan kepada ibu dan anak di hujan malam. Ia berdiri di tangga pintu sampai karcis setorannya tipis." | 20 | Kamera parallax menyusuri kabin bus malam yang melaju menembus hujan: ibu dan anak kecil duduk tenang berselimut kain sarung kotak-kotak di kursi dekat pintu, lalu kamera geser ke tangga pintu depan tempat Pak Tarno berdiri memegang tiang besi diterpa angin hujan sambil memegangi bundel karcis kertas yang tipis. | Kursi dekat pintu, kain sarung menyelimuti anak, tiang besi pintu, bundel karcis tipis | Cahaya kabin hangat melawan biru hujan di luar pintu (`warm` -> `cold`) |
| **4** | Babak 3 · Keraguan Sunyi (28,4–36,2 dtk) | "Suatu subuh sepi, bajunya basah dan satu sarungnya robek. Ia memijat lutut di bangku kosong, ragu meneruskan." | 17 | Pull-back perlahan di dalam kabin bus kosong pada subuh gerimis di terminal sepi: kemeja kerja Pak Tarno basah di bahu, `1` kain sarung dengan ujung robek tergeletak di samping bundel karcis tipis, dan Pak Tarno duduk sendiri di bangku penumpang memijat lututnya di bawah satu lampu kabin redup. | Kemeja basah, `1` sarung robek, bangku bus kosong, lampu kabin redup | Subuh temaram & tegang lembut (`night` -> `tension`) |
| **5** | Babak 4 · Lompatan Waktu (36,2–43,0 dtk) | "Lima belas tahun berlalu. Rambut Pak Tarno memutih, dan ia naik bus sebagai penumpang biasa." | 15 | Kartu lompatan waktu besar `15 TAHUN` dengan jarum jam berputar dan malam berganti pagi; transisi ke pelataran terminal pagi yang cerah saat Pak Tarno yang kini berambut putih menenteng tas kain lusuh perlahan menaiki tangga sebuah bus antarkota baru. | Kartu waktu besar `15 TAHUN`, tas kain lusuh di tangan Pak Tarno berambut putih | Dingin redup ke pagi tenang (`cold` -> `day`) |
| **6** | Babak 5a · Pengakuan di Pintu Bus (43,0–49,8 dtk) | "Kondektur muda menahannya di pintu. Dulu ia anak kecil yang tidur berselimut sarung Pak Tarno." | 15 | Kamera geser dan zoom hangat ke kondektur muda berseragam rapi yang tersenyum lembut lalu menahan bahu Pak Tarno di dekat pintu dan membantu membawakan tas kainnya; kilas lembut bayangan dirinya saat masih anak kecil tidur bersandar di pangkuan ibunya berselimut kain sarung kotak-kotak Pak Tarno. | Tas kain lusuh, seragam kondektur muda, kilas anak kecil berselimut sarung | Pagi merekah hangat (`day` -> `gold`) |
| **7** | Babak 5b · Payoff & Penutup (49,8–54,8 dtk) | "[Pause] Ia menuntunnya ke kursi depan, tempat sarung bersih terlipat untuknya." | 10 | Pull-back di kabin bus yang bermandikan cahaya pagi keemasan lewat kaca depan lebar: kondektur muda menuntun Pak Tarno duduk di kursi paling depan tempat sehelai kain sarung kotak-kotak bersih sudah terlipat rapi, sementara Pak Tarno tersenyum tenang meletakkan tangannya di atas kain sarung itu; tahan gambar payoff ~24 frame tanpa outro. | Kursi paling depan bus, kain sarung kotak-kotak bersih terlipat rapi | Keemasan hangat (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk Negeri Dongeng; nada dijaga hangat dan reflektif sesuai format `kisah-hidup`).
- **Kalimat terakhir yang menggemakan hook:** "Ia menuntunnya ke kursi depan, tempat sarung bersih terlipat untuknya." (menggemakan hook tentang kursi depan yang terlipat sarung bersih untuknya, dengan penutup hangat tanpa nasihat menggurui).

## 5. Pronunciation & Phonetic Glossary
- Tidak ada istilah asing, akronim huruf besar, atau kata yang membutuhkan override fonetik khusus agar Edge-TTS `id-ID-ArdiNeural` membaca seluruh naskah secara alami.
- **Catatan caption:** Angka pada teks TTS ditulis sebagai kata (`empat`, `dua`, `sepuluh`, `satu`, `lima belas`), sedangkan caption dan properti layar memakai angka (`4`, `2`, `22.00`, `1`, `15 TAHUN`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-hidup.md`)
- [x] Varian sesuai jenis konten (`kisah-hidup`, default Negeri Dongeng)
- [x] Topik lolos 5 tes topik (tindakan nyata terlihat kamera, sebab nyata, pengalaman sehari-hari Indonesia, payoff visual, catatan fiksi komposit transparan)
- [x] Fakta konteks dan seluruh unsur rekaan tercatat di `Fakta & Sumber`
- [x] Kalimat pembuka berupa pernyataan kontras dan lompatan waktu, bukan pertanyaan dan tanpa pembuka generik
- [x] Tanpa ciri tulisan AI (tidak ada "bukan X, tapi Y", tidak ada deret tiga kata dipaksakan, tidak ada "Tahukah kamu")
- [x] Tidak mengejek kelompok, profesi, atau daerah
- [x] Tokoh utama bicara singkat (3 kata: "Selimuti dulu, Bu.") dan terus bertindak di dunianya
- [x] Tiap angka (`4`, `2`, `22.00`, `1`, `15 TAHUN`) punya properti di layar
- [x] Tiap kalimat bisa digambar dalam `stage-2d` berlapis kedalaman
- [x] Kartu lompatan waktu besar (`15 TAHUN`) hadir di Babak 4
- [x] Kalimat terakhir menggemakan hook dengan hangat, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai batas <= 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (120 kata, estimasi ~54,8 detik termasuk jeda dan buffer akhir 24 frame)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2 — persetujuan pemilik)
- **Date:** 2026-12-31
