# Paradox Reveal Script: Kotak Sol Sepatu Stasiun — Kotak Kaleng Kecil di Lapak Pak Maman

## 1. Narration Parameters
- **Variant:** Kisah Hidup (`formats/kisah-hidup.md`, default Negeri Dongeng: 5 babak — Kontras & Lompatan Waktu, Rutinitas & Ketimpangan, Keraguan Sunyi, Lompatan Waktu, Pembalasan & Penutup; dipadatkan agar memenuhi batas pemilik paling lama 60 detik termasuk jeda penutup)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata pada tahap produksi suara)
- **Target Duration:** ~54,4 detik (estimasi ~51,1 detik bicara + 0,4 detik `[Pause]` sebelum payoff + ~2,1 detik jeda antar-kalimat alami + ~0,8 detik buffer penutup 24 frame = ~54,4 detik, ~1632 frame @ 30fps; aman di bawah batas keras 60 detik / 1800 frame)
- **Total Word Budget:** 115–122 kata (disesuaikan untuk batas <= 60 detik pada kecepatan ~140 WPM Edge-TTS)
- **Actual Word Count:** 119 kata
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS; tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Format `kisah-hidup` mengizinkan tokoh komposit/rekaan untuk kisah keseharian Indonesia selama seluruh unsur rekaan dicatat transparan di bagian ini (`formats/kisah-hidup.md` dan `channel-profiles/_base.md`). Video ini tidak memuat klaim statistik, sejarah, atau riset ilmiah.

| Klaim | Sumber | Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Latar keseharian trotoar depan stasiun kereta di Indonesia, lapak tukang sol sepatu di bawah terpal biru dengan kotak perkakas kayu, pelamar kerja dan anak sekolah pagi hari, serta kios kecil di samping stasiun | Observasi keseharian umum di Indonesia (sesuai latar yang dikenal penonton dalam `channel-profiles/negeri-dongeng.md`) | **KONTEKS KESEHARIAN UMUM** — tidak menyebut nama stasiun, kota, atau tukang sol nyata | Dunia cerita utama (`stage-2d` berlapis kedalaman) di seluruh 5 babak |
| Tokoh Pak Maman, tukang sol pembanding, pelamar kerja muda, para pelanggan lama, jam 06.00 pagi, satu kaleng cadangan, satu jarum patah, lima menit sebelum wawancara, dan rentang 10 tahun | Tokoh dan alur komposit buatan penulis (diizinkan oleh `formats/kisah-hidup.md`) | **REKAAN KOMPOSIT** — bukan biografi tokoh nyata tertentu | Tokoh utama, tokoh pendukung, properti angka, dan alur 5 babak |

- **Rekaan:** Tokoh Pak Maman, lapak pembanding, pelamar kerja muda yang kembali sepuluh tahun kemudian, para pelanggan lama, dialog singkat Pak Maman ("Duduk dulu, Nak."), 1 kotak kaleng kecil berisi lem cepat dan tali sepatu cadangan, jam 06.00 pagi, 1 jarum sol patah, kotak receh tipis, 5 menit sebelum wawancara, kios kecil beratap permanen, kunci kios baru, dan rentang waktu 10 tahun adalah unsur fiksi komposit untuk membangun cerita.
- **Dibuang saat cek fakta:** Tidak ada angka statistik, klaim riset, nama stasiun nyata, atau nama tokoh nyata yang dimasukkan agar naskah bebas dari klaim tak bersumber.

## 3. Narasi Utuh (Clean TTS Text)

Di trotoar stasiun itu, lapak pertama memasang papan tarif. Pak Maman menjahit gratis sepatu sobek dari satu kaleng cadangannya. Sepuluh tahun kemudian, kunci kios baru berpindah ke tangannya.

Tiap jam enam pagi, ia membuka kotak kayunya di bawah terpal. "Duduk dulu, Nak." Ia menjahit cepat sepatu pelamar kerja, lalu menolak halus uang ongkosnya. Jarinya berplester, dan kotak recehnya selalu tipis.

Suatu sore hujan, terpalnya bocor dan satu jarumnya patah. Ia mengurut jarinya yang kaku, ragu meneruskan.

Sepuluh tahun berlalu. Rambut Pak Maman memutih, dan ia mengemasi kotak kayunya saat gerimis.

Seorang pria berkemeja rapi datang membawa payung. Dulu sepatunya dijahit lima menit sebelum wawancara. [Pause] Ia menuntunnya ke samping stasiun bersama pelanggan lama, lalu kunci kios baru berpindah ke tangannya.

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [warm, grounded] Di trotoar stasiun itu, lapak pertama memasang papan tarif. Pak Maman menjahit gratis sepatu sobek dari satu kaleng cadangannya. Sepuluh tahun kemudian, kunci kios baru berpindah ke tangannya.
NARATOR: [reflective, steady] Tiap jam enam pagi, ia membuka kotak kayunya di bawah terpal.
MAMAN: [mimicking a gentle, warm older man's voice] Duduk dulu, Nak.
NARATOR: [normal voice, calm] Ia menjahit cepat sepatu pelamar kerja, lalu menolak halus uang ongkosnya. Jarinya berplester, dan kotak recehnya selalu tipis.
NARATOR: [soft, somber] Suatu sore hujan, terpalnya bocor dan satu jarumnya patah. Ia mengurut jarinya yang kaku, ragu meneruskan.
NARATOR: [measured, clear] Sepuluh tahun berlalu. Rambut Pak Maman memutih, dan ia mengemasi kotak kayunya saat gerimis.
NARATOR: [warm, hopeful] Seorang pria berkemeja rapi datang membawa payung. Dulu sepatunya dijahit lima menit sebelum wawancara.
NARATOR: [tender, unhurried] Ia menuntunnya ke samping stasiun bersama pelanggan lama, lalu kunci kios baru berpindah ke tangannya.

## 4. Beat Sheet

| # | Beat | Narasi | Kata | Gambar & framing (`stage-2d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Babak 1 · Kontras & Lompatan Waktu (0–12,5 dtk) | "Di trotoar stasiun itu, lapak pertama memasang papan tarif. Pak Maman menjahit gratis sepatu sobek dari satu kaleng cadangannya. Sepuluh tahun kemudian, kunci kios baru berpindah ke tangannya." | 28 | Panggung 2D berlapis di trotoar depan stasiun pagi hari: sisi kiri lapak pertama dengan papan tarif jelas dan pelanggan membayar normal, kamera geser kanan dan zoom lembut ke lapak Pak Maman di bawah terpal biru dengan kotak perkakas kayu dan `1` kaleng kecil berisi tali serta lem cadangan; kilas hangat sepasang tangan menyerahkan kunci kios baru di depan kios terang. `CoverBadge` `NEGERI DONGENG` tampil sejak frame 0. | Lapak 1 dengan papan tarif vs Lapak 2 dengan `1` kaleng cadangan & kotak kayu sol | Pagi sejuk stasiun ke sorot hangat lapak (`day` -> `warm`) |
| **2** | Babak 2a · Rutinitas Pagi (12,5–18,6 dtk) | "Tiap jam enam pagi, ia membuka kotak kayunya di bawah terpal. 'Duduk dulu, Nak.'" | 14 | Focus-dive ke bawah terpal biru saat jam dinding gerbang stasiun di latar menunjuk `06.00`: Pak Maman membuka tutup kotak kayu sol sepatunya, lalu melambaikan tangan ke bangku kayu rendah saat seorang pelamar kerja muda berkemeja putih berlari masuk membawa map cokelat dengan sol pantofel menganga. | Jam stasiun `06.00`, kotak kayu sol, terpal biru, bangku kayu rendah | Pagi hangat di bawah terpal (`warm`) |
| **3** | Babak 2b · Pengorbanan & Ketimpangan (18,6–27,0 dtk) | "Ia menjahit cepat sepatu pelamar kerja, lalu menolak halus uang ongkosnya. Jarinya berplester, dan kotak recehnya selalu tipis." | 18 | Kamera parallax mendekati tangan Pak Maman yang cekatan menarik benang nilon dengan jarum bengkok pada sol sepatu pantofel, lalu mengangkat tangan menolak halus lembaran uang ongkos yang disodorkan si pelamar kerja; kamera geser turun ke jari Pak Maman yang berplester bersih dan kotak receh kayu yang hanya berisi sedikit uang. | Sepatu pantofel sobek, jarum bengkok, lembaran uang ongkos, jari berplester, kotak receh tipis | Cahaya pagi hangat ke sudut redup meja kerja (`warm` -> `cold`) |
| **4** | Babak 3 · Keraguan Sunyi (27,0–34,5 dtk) | "Suatu sore hujan, terpalnya bocor dan satu jarumnya patah. Ia mengurut jarinya yang kaku, ragu meneruskan." | 16 | Pull-back perlahan pada sore hujan di trotoar stasiun yang mulai lengang: air menetes dari sobekan terpal biru ke ember plastik, `1` jarum sol patah tergeletak di atas kotak kayu tua, dan Pak Maman duduk sendiri mengurut jari tangannya yang kaku di bawah satu bohlam kecil redup. | Terpal biru bocor, `1` jarum sol patah, kotak kayu tua, bohlam redup | Sore hujan dingin & tegang lembut (`night` -> `tension`) |
| **5** | Babak 4 · Lompatan Waktu (34,5–41,2 dtk) | "Sepuluh tahun berlalu. Rambut Pak Maman memutih, dan ia mengemasi kotak kayunya saat gerimis." | 14 | Kartu lompatan waktu besar `10 TAHUN` dengan jarum jam berputar dan pergantian sore ke pagi; transisi ke trotoar depan stasiun saat gerimis pagi mulai reda, menampilkan Pak Maman yang kini berambut putih perlahan menutup dan mengikat kotak perkakas kayunya untuk terakhir kali. | Kartu waktu besar `10 TAHUN`, kotak perkakas kayu tua di tangan Pak Maman berambut putih | Dingin redup ke pagi tenang (`cold` -> `day`) |
| **6** | Babak 5a · Pengakuan di Depan Stasiun (41,2–47,6 dtk) | "Seorang pria berkemeja rapi datang membawa payung. Dulu sepatunya dijahit lima menit sebelum wawancara." | 14 | Kamera geser dan zoom hangat saat seorang pria muda berkemeja kerja rapi berhenti memayungi Pak Maman dan ikut memegang kotak kayunya; kilas lembut di latar menunjukkan jam tangan menunjuk sisa `5` menit sebelum wawancara saat sepatunya dulu dijahit cepat oleh Pak Maman. | Payung terbuka, kemeja kerja rapi, jam tangan `5` menit, kilas sepatu pantofel dijahit | Pagi merekah hangat (`day` -> `gold`) |
| **7** | Babak 5b · Payoff & Penutup (47,6–54,4 dtk) | "[Pause] Ia menuntunnya ke samping stasiun bersama pelanggan lama, lalu kunci kios baru berpindah ke tangannya." | 15 | Pull-back ke samping pintu keluar stasiun yang bermandikan cahaya pagi keemasan seusai hujan: pria berkemeja rapi dan beberapa pelanggan lama berdiri hangat di depan sebuah kios sol kecil beratap permanen, lalu menyerahkan kunci kios baru ke tangan Pak Maman yang berdiri tenang memandangi kios itu; tahan gambar payoff ~24 frame tanpa outro. | Kios kecil beratap permanen, kunci kios baru, pelanggan lama di samping stasiun | Keemasan hangat (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk Negeri Dongeng; nada dijaga hangat dan reflektif sesuai format `kisah-hidup`).
- **Kalimat terakhir yang menggemakan hook:** "Ia menuntunnya ke samping stasiun bersama pelanggan lama, lalu kunci kios baru berpindah ke tangannya." (menggemakan hook tentang kunci kios baru yang berpindah ke tangannya, dengan penutup hangat tanpa nasihat menggurui).

## 5. Pronunciation & Phonetic Glossary
- Tidak ada istilah asing, akronim huruf besar, atau kata yang membutuhkan override fonetik khusus agar Edge-TTS `id-ID-ArdiNeural` membaca seluruh naskah secara alami.
- **Catatan caption:** Angka pada teks TTS ditulis sebagai kata (`satu`, `sepuluh`, `enam`, `lima`), sedangkan caption dan properti layar memakai angka (`1`, `10 TAHUN`, `06.00`, `5`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-hidup.md`)
- [x] Varian sesuai jenis konten (`kisah-hidup`, default Negeri Dongeng)
- [x] Topik lolos 5 tes topik (tindakan nyata terlihat kamera, sebab nyata, pengalaman sehari-hari Indonesia, payoff visual, catatan fiksi komposit transparan)
- [x] Fakta konteks dan seluruh unsur rekaan tercatat di `Fakta & Sumber`
- [x] Kalimat pembuka berupa pernyataan kontras dan lompatan waktu, bukan pertanyaan dan tanpa pembuka generik
- [x] Tanpa ciri tulisan AI (tidak ada "bukan X, tapi Y", tidak ada deret tiga kata dipaksakan, tidak ada "Tahukah kamu")
- [x] Tidak mengejek kelompok, profesi, atau daerah
- [x] Tokoh utama bicara singkat (3 kata: "Duduk dulu, Nak.") dan terus bertindak di dunianya
- [x] Tiap angka (`1`, `10 TAHUN`, `06.00`, `5`) punya properti di layar
- [x] Tiap kalimat bisa digambar dalam `stage-2d` berlapis kedalaman
- [x] Kartu lompatan waktu besar (`10 TAHUN`) hadir di Babak 4
- [x] Kalimat terakhir menggemakan hook dengan hangat, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai batas <= 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (119 kata, estimasi ~54,4 detik termasuk jeda dan buffer akhir 24 frame)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2 — persetujuan pemilik)
- **Date:** 2026-12-31
