# Paradox Reveal Script: Payung Gerbang Sekolah — Dua Puluh Payung Tambalan di Gudang Pak Yanto

## 1. Narration Parameters
- **Variant:** Kisah Hidup (`formats/kisah-hidup.md`, default Negeri Dongeng: 5 babak — Kontras & Lompatan Waktu, Rutinitas & Ketimpangan, Keraguan Sunyi, Lompatan Waktu, Pembalasan & Penutup; dipadatkan agar memenuhi batas pemilik paling lama 60 detik termasuk jeda penutup)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata pada tahap produksi suara)
- **Target Duration:** ~55 detik (estimasi ~51,5 detik bicara + 0,4 detik `[Pause]` sebelum payoff + ~2,3 detik jeda antar-kalimat alami + ~0,8 detik buffer penutup 24 frame = ~55,0 detik, ~1650 frame @ 30fps; aman di bawah batas keras 60 detik / 1800 frame)
- **Total Word Budget:** 115–125 kata (disesuaikan untuk batas <= 60 detik pada kecepatan ~140 WPM Edge-TTS)
- **Actual Word Count:** 120 kata
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS; tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Format `kisah-hidup` mengizinkan tokoh komposit/rekaan untuk kisah keseharian Indonesia selama seluruh unsur rekaan dicatat transparan di bagian ini (`formats/kisah-hidup.md` dan `channel-profiles/_base.md`). Video ini tidak memuat klaim statistik, sejarah, atau riset ilmiah.

| Klaim | Sumber | Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Latar keseharian sekolah dasar negeri di Indonesia saat hujan pulang sekolah (gerbang sekolah, gudang penjaga sekolah, murid berjalan kaki, rumah kontrakan gang sempit, ember tadah atap bocor) | Observasi keseharian umum di Indonesia (sesuai latar yang dikenal penonton dalam `channel-profiles/negeri-dongeng.md`) | **KONTEKS KESEHARIAN UMUM** — tidak menyebut nama sekolah, kota, atau individu nyata | Dunia cerita utama (`stage-2d` berlapis kedalaman) di seluruh 5 babak |
| Tokoh Pak Yanto, murid-murid sekolah, jumlah 20 payung tambalan, 3 ember bocor, serta rentang 15 tahun | Tokoh dan alur komposit buatan penulis (diizinkan oleh `formats/kisah-hidup.md`) | **REKAAN KOMPOSIT** — bukan biografi tokoh nyata tertentu | Tokoh utama, tokoh pendukung, properti angka, dan alur 5 babak |

- **Rekaan:** Tokoh Pak Yanto, para murid dan warga, dialog singkat Pak Yanto ("Pakai dulu, Nak."), jumlah 20 payung tambalan, jam 2 siang, rentang waktu 15 tahun, dan 3 ember penadah bocor adalah unsur fiksi komposit untuk membangun cerita.
- **Dibuang saat cek fakta:** Tidak ada angka statistik, klaim riset, nama sekolah nyata, atau nama daerah nyata yang dimasukkan agar naskah bebas dari klaim tak bersumber.

## 3. Narasi Utuh (Clean TTS Text)

Tiap hujan pulang sekolah, semua berteduh. Pak Yanto justru keluar membawa dua puluh payung tambalan lakban. Lima belas tahun kemudian, deretan payung memadati gang rumahnya.

Di gudang sekolah, ia melilit rangka patah dengan lakban hitam. Tiap hujan jam dua, ia membagikannya ke murid di gerbang. "Pakai dulu, Nak." Bajunya basah, sementara orang mengira gudangnya penuh rongsokan.

Suatu sore gerbang sepi. Ia memandangi payung terakhir yang robek, meletakkan lakban, dan ragu apakah semua itu pernah diingat.

Lima belas tahun berlalu. Saat pensiun, hujan deras membocorkan atap kontrakannya hingga tiga ember di lantai penuh.

Pagi harinya, pintu diketuk. Anak-anak yang dulu ia lindungi kini dewasa, datang membawa tangga dan genteng baru. [Pause] Di bawah gerimis pagi, deretan payung memadati gang rumah Pak Yanto.

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [warm, grounded] Tiap hujan pulang sekolah, semua berteduh. Pak Yanto justru keluar membawa dua puluh payung tambalan lakban. Lima belas tahun kemudian, deretan payung memadati gang rumahnya.
NARATOR: [reflective, steady] Di gudang sekolah, ia melilit rangka patah dengan lakban hitam. Tiap hujan jam dua, ia membagikannya ke murid di gerbang.
YANTO: [mimicking a gentle, warm older man's voice] Pakai dulu, Nak.
NARATOR: [normal voice, calm] Bajunya basah, sementara orang mengira gudangnya penuh rongsokan.
NARATOR: [soft, somber] Suatu sore gerbang sepi. Ia memandangi payung terakhir yang robek, meletakkan lakban, dan ragu apakah semua itu pernah diingat.
NARATOR: [measured, clear] Lima belas tahun berlalu. Saat pensiun, hujan deras membocorkan atap kontrakannya hingga tiga ember di lantai penuh.
NARATOR: [warm, hopeful] Pagi harinya, pintu diketuk. Anak-anak yang dulu ia lindungi kini dewasa, datang membawa tangga dan genteng baru.
NARATOR: [tender, unhurried] Di bawah gerimis pagi, deretan payung memadati gang rumah Pak Yanto.

## 4. Beat Sheet

| # | Beat | Narasi | Kata | Gambar & framing (`stage-2d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Babak 1 · Kontras & Lompatan Waktu (0–11 dtk) | "Tiap hujan pulang sekolah, semua berteduh. Pak Yanto justru keluar membawa dua puluh payung tambalan lakban. Lima belas tahun kemudian, deretan payung memadati gang rumahnya." | 25 | Panggung 2D berlapis di gerbang sekolah saat hujan sore: sisi kiri orang-orang berteduh di bawah atap, kamera geser kanan dan zoom lembut ke Pak Yanto yang keluar dari gudang membawa ember besar berisi deretan payung tambalan; kilas siluet barisan payung di gang sempit. `CoverBadge` `NEGERI DONGENG` tampil sejak frame 0. | Ember berisi `20` payung berlilit lakban hitam, gerbang sekolah, papan nama sekolah tanpa nama nyata | Mendung dingin ke sorot lampu gudang hangat (`cold` -> `day`) |
| **2** | Babak 2a · Merawat Payung (11–16 dtk) | "Di gudang sekolah, ia melilit rangka patah dengan lakban hitam." | 10 | Focus-dive ke meja kayu gudang: tangan Pak Yanto melilit lakban hitam pada jari-jari payung yang bengkok, di belakangnya rak dinding penuh payung warna-warni bertambal. | Gulungan lakban hitam, rangka payung patah, rak `20` payung | Hangat lampu gantung gudang (`day`) |
| **3** | Babak 2b · Hujan Jam Dua & Ketimpangan (16–25 dtk) | "Tiap hujan jam dua, ia membagikannya ke murid di gerbang. 'Pakai dulu, Nak.' Bajunya basah, sementara orang mengira gudangnya penuh rongsokan." | 21 | Jam dinding koridor menunjuk `14.00`; kamera parallax menyusuri gerbang hujan saat Pak Yanto menyerahkan payung ke murid berseragam merah-putih yang memeluk tas, sementara bajunya sendiri basah kuyup dan pejalan kaki di seberang melirik gudang yang penuh payung bekas. | Jam dinding `14.00`, payung tambalan terbuka, seragam murid & tas sekolah | Hujan dingin dengan pantulan hangat lampu teras (`cold` -> `aha`) |
| **4** | Babak 3 · Keraguan Sunyi (25–33 dtk) | "Suatu sore gerbang sepi. Ia memandangi payung terakhir yang robek, meletakkan lakban, dan ragu apakah semua itu pernah diingat." | 19 | Pull-back perlahan dari gerbang kosong menjelang senja ke dalam gudang yang temaram; Pak Yanto duduk di bangku kayu memegang payung terakhir yang kainnya robek, lalu meletakkan gulungan lakban pelan di meja. | Payung terakhir yang robek, gulungan lakban di meja kayu, bangku gudang | Senja gelap & tegang sunyi (`night` -> `tension`) |
| **5** | Babak 4 · Lompatan Waktu & Atap Bocor (33–41 dtk) | "Lima belas tahun berlalu. Saat pensiun, hujan deras membocorkan atap kontrakannya hingga tiga ember di lantai penuh." | 17 | Kartu lompatan waktu besar `15 TAHUN` dengan jam dan matahari-bulan berputar; transisi ke dalam rumah kontrakan sempit Pak Yanto yang kini berambut putih saat air hujan menetes deras dari genteng ke tiga ember plastik di lantai. | Kartu waktu besar `15 TAHUN`, atap genteng bocor, `3` ember plastik penuh air | Biru malam dingin (`cold` -> `night`) |
| **6** | Babak 5a · Kedatangan Bekas Murid (41–49 dtk) | "Pagi harinya, pintu diketuk. Anak-anak yang dulu ia lindungi kini dewasa, datang membawa tangga dan genteng baru." | 17 | Cahaya pagi menerobos saat pintu kayu kontrakan dibuka; kamera menggeser ke teras depan tempat beberapa warga muda (bekas muridnya yang kini dewasa) berdiri ramah membawa tangga kayu dan tumpukan genteng tanah liat baru. | Pintu kayu terbuka, tangga kayu, tumpukan genteng baru | Pagi merekah hangat (`day` -> `gold`) |
| **7** | Babak 5b · Barisan Payung & Penutup (49–55 dtk) | "[Pause] Di bawah gerimis pagi, deretan payung memadati gang rumah Pak Yanto." | 11 | Pull-back lebar menyusuri lorong gang rumah kontrakan di bawah gerimis tipis bercahaya keemasan: deretan payung warna-warni terbuka berjejer di sepanjang gang menuju rumah Pak Yanto; tahan gambar payoff ~24 frame tanpa outro. | Deretan payung terbuka di gang sempit, gerimis berkilau cahaya pagi | Keemasan hangat (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk Negeri Dongeng; nada dijaga hangat dan reflektif sesuai format `kisah-hidup`).
- **Kalimat terakhir yang menggemakan hook:** "Di bawah gerimis pagi, deretan payung memadati gang rumah Pak Yanto." (menggemakan hook "deretan payung memadati gang rumahnya" tanpa nasihat menggurui).

## 5. Pronunciation & Phonetic Glossary
- Tidak ada istilah asing, akronim huruf besar, atau override fonetik khusus; kata `sekolah` dipakai menggantikan singkatan `SD` agar dibaca wajar oleh Edge-TTS `id-ID-ArdiNeural`.
- **Catatan caption:** Angka pada teks TTS ditulis sebagai kata (`dua puluh`, `lima belas`, `jam dua`, `tiga`), sedangkan caption dan properti layar memakai angka (`20`, `15 tahun`, `14.00`, `3 ember`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-hidup.md`)
- [x] Varian sesuai jenis konten (`kisah-hidup`, default Negeri Dongeng)
- [x] Topik lolos 5 tes topik (tindakan nyata terlihat kamera, sebab nyata, pengalaman sehari-hari Indonesia, payoff visual, catatan fiksi komposit transparan)
- [x] Fakta konteks dan seluruh unsur rekaan tercatat di `Fakta & Sumber`
- [x] Kalimat pembuka berupa pernyataan kontras dan lompatan waktu, bukan pertanyaan dan tanpa pembuka generik
- [x] Tanpa ciri tulisan AI (tidak ada "bukan X, tapi Y", tidak ada deret tiga kata dipaksakan, tidak ada "Tahukah kamu")
- [x] Tidak mengejek kelompok, profesi, atau daerah
- [x] Tokoh utama bicara singkat (3 kata: "Pakai dulu, Nak.") dan terus bertindak di dunianya
- [x] Tiap angka (`20`, `14.00`, `15 TAHUN`, `3`) punya properti di layar
- [x] Tiap kalimat bisa digambar dalam `stage-2d` berlapis kedalaman
- [x] Kartu lompatan waktu besar (`15 TAHUN`) hadir di Babak 4
- [x] Kalimat terakhir menggemakan hook dengan hangat, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai batas <= 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (120 kata, estimasi ~55 detik termasuk jeda dan buffer akhir 24 frame)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2 — persetujuan pemilik)
- **Date:** 2026-12-28
