# Paradox Reveal Script: Kursi Plastik Parkir IGD — Enam Kursi Merah di Depan Pos Pak Soleh

## 1. Narration Parameters
- **Variant:** Kisah Hidup (`formats/kisah-hidup.md`, default Negeri Dongeng: 5 babak — Kontras & Lompatan Waktu, Rutinitas & Ketimpangan, Keraguan Sunyi, Lompatan Waktu, Pembalasan & Penutup; dipadatkan agar memenuhi batas pemilik paling lama 60 detik termasuk jeda penutup)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata pada tahap produksi suara)
- **Target Duration:** ~54,8 detik (estimasi ~51,5 detik bicara + 0,4 detik `[Pause]` sebelum payoff + ~2,1 detik jeda antar-kalimat alami + ~0,8 detik buffer penutup 24 frame = ~54,8 detik, ~1644 frame @ 30fps; aman di bawah batas keras 60 detik / 1800 frame)
- **Total Word Budget:** 115–122 kata (disesuaikan untuk batas <= 60 detik pada kecepatan ~140 WPM Edge-TTS)
- **Actual Word Count:** 120 kata
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS; tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Format `kisah-hidup` mengizinkan tokoh komposit/rekaan untuk kisah keseharian Indonesia selama seluruh unsur rekaan dicatat transparan di bagian ini (`formats/kisah-hidup.md` dan `channel-profiles/_base.md`). Video ini tidak memuat klaim statistik, sejarah, atau riset ilmiah.

| Klaim | Sumber | Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Latar keseharian pelataran parkir depan IGD rumah sakit daerah di Indonesia, keluarga pasien yang menunggu tengah malam di trotoar, pos parkir kayu, kursi plastik, dan termos air panas | Observasi keseharian umum di Indonesia (sesuai latar yang dikenal penonton dalam `channel-profiles/negeri-dongeng.md`) | **KONTEKS KESEHARIAN UMUM** — tidak menyebut nama rumah sakit, daerah, atau petugas nyata | Dunia cerita utama (`stage-2d` berlapis kedalaman) di seluruh 5 babak |
| Tokoh Pak Soleh, petugas pos parkir pembanding, ibu dan anak penunggu IGD, perawat muda, jam 02.00 pagi, enam kursi plastik merah, satu kursi retak, laci uang receh tipis, dan rentang 15 tahun | Tokoh dan alur komposit buatan penulis (diizinkan oleh `formats/kisah-hidup.md`) | **REKAAN KOMPOSIT** — bukan biografi tokoh nyata tertentu | Tokoh utama, tokoh pendukung, properti angka, dan alur 5 babak |

- **Rekaan:** Tokoh Pak Soleh, petugas pos parkir sebelah, keluarga pasien, anak kecil yang tumbuh menjadi perawat jaga, dialog singkat Pak Soleh ("Duduk sini, Bu."), 6 kursi plastik merah, jam 02.00 pagi, 1 kursi retak, laci uang receh tipis, termos air hangat, dan rentang waktu 15 tahun adalah unsur fiksi komposit untuk membangun cerita.
- **Dibuang saat cek fakta:** Tidak ada angka statistik, klaim riset, nama rumah sakit nyata, atau nama petugas nyata yang dimasukkan agar naskah bebas dari klaim tak bersumber.

## 3. Narasi Utuh (Clean TTS Text)

Di depan IGD itu, pos pertama menjaga palang. Pos Pak Soleh menjajarkan enam kursi merah dan termos panas. Lima belas tahun kemudian, kursi samping ranjangnya tak pernah kosong.

Tiap jam dua pagi, ia menata kursi plastik di trotoar. "Duduk sini, Bu." Ia menuang air hangat untuk keluarga pasien, lalu sering mengikhlaskan ongkos parkir saat uang mereka habis menebus obat.

Suatu malam gerimis, rompinya basah dan satu kursinya retak. Ia menatap laci receh tipis, ragu meneruskan.

Lima belas tahun berlalu. Rambut Pak Soleh memutih, dan ia dirawat sendirian di rumah sakit.

Pagi itu, perawat jaga membawa termos hangat. Dulu ia anak kecil yang bermalam di kursi merahnya. [Pause] Warga yang dulu ia bantu datang bergantian, hingga kursi samping ranjangnya tak pernah kosong.

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [warm, grounded] Di depan IGD itu, pos pertama menjaga palang. Pos Pak Soleh menjajarkan enam kursi merah dan termos panas. Lima belas tahun kemudian, kursi samping ranjangnya tak pernah kosong.
NARATOR: [reflective, steady] Tiap jam dua pagi, ia menata kursi plastik di trotoar.
SOLEH: [mimicking a gentle, warm older man's voice] Duduk sini, Bu.
NARATOR: [normal voice, calm] Ia menuang air hangat untuk keluarga pasien, lalu sering mengikhlaskan ongkos parkir saat uang mereka habis menebus obat.
NARATOR: [soft, somber] Suatu malam gerimis, rompinya basah dan satu kursinya retak. Ia menatap laci receh tipis, ragu meneruskan.
NARATOR: [measured, clear] Lima belas tahun berlalu. Rambut Pak Soleh memutih, dan ia dirawat sendirian di rumah sakit.
NARATOR: [warm, hopeful] Pagi itu, perawat jaga membawa termos hangat. Dulu ia anak kecil yang bermalam di kursi merahnya.
NARATOR: [tender, unhurried] Warga yang dulu ia bantu datang bergantian, hingga kursi samping ranjangnya tak pernah kosong.

## 4. Beat Sheet

| # | Beat | Narasi | Kata | Gambar & framing (`stage-2d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Babak 1 · Kontras & Lompatan Waktu (0–12,5 dtk) | "Di depan IGD itu, pos pertama menjaga palang. Pos Pak Soleh menjajarkan enam kursi merah dan termos panas. Lima belas tahun kemudian, kursi samping ranjangnya tak pernah kosong." | 28 | Panggung 2D berlapis di pelataran parkir depan IGD malam hari: sisi kiri pos parkir pertama dengan palang besi turun naik, kamera geser kanan dan zoom lembut ke pos kayu kecil Pak Soleh yang diterangi bohlam kuning dengan `6` kursi plastik merah berjajar rapi dan termos air panas di meja kecil; kilas hangat ruang rawat terang dengan kursi penuh pengunjung. `CoverBadge` `NEGERI DONGENG` tampil sejak frame 0. | Pos 1 dengan palang besi vs Pos 2 dengan `6` kursi plastik merah & termos air panas | Malam dingin ke lingkaran cahaya pos hangat (`night` -> `warm`) |
| **2** | Babak 2a · Rutinitas Tengah Malam (12,5–18,5 dtk) | "Tiap jam dua pagi, ia menata kursi plastik di trotoar. 'Duduk sini, Bu.'" | 13 | Focus-dive ke dalam dan depan pos parkir kayu: jam dinding pos menunjuk `02.00`, sorot lampu IGD berpendar jauh di latar belakang saat Pak Soleh mengangkat kursi plastik merah ke trotoar dan mempersilakan seorang ibu berjaket tipis bersama anak kecilnya yang kelelahan duduk. | Jam dinding `02.00`, kursi plastik merah, rompi parkir oranye pudar | Biru malam dengan pendar hangat bohlam pos (`night` -> `warm`) |
| **3** | Babak 2b · Pengorbanan & Ketimpangan (18,5–26,8 dtk) | "Ia menuang air hangat untuk keluarga pasien, lalu sering mengikhlaskan ongkos parkir saat uang mereka habis menebus obat." | 18 | Kamera parallax menyusuri deretan kursi merah di trotoar: uap tipis naik saat Pak Soleh menuang air hangat dari termos ke gelas kertas untuk ibu dan anak kecil itu, lalu kamera geser saat ia mengangkat tangan menolak pelan uang parkir dari ayah pasien yang memegang kantong obat apotek dan dompet tipis. | Termos air panas, gelas kertas mengepul, kantong obat & karcis parkir | Cahaya pos hangat melawan biru dingin pelataran (`warm` -> `cold`) |
| **4** | Babak 3 · Keraguan Sunyi (26,8–34,2 dtk) | "Suatu malam gerimis, rompinya basah dan satu kursinya retak. Ia menatap laci receh tipis, ragu meneruskan." | 16 | Pull-back perlahan di pos parkir saat gerimis dini hari: titik hujan turun di bawah tiang lampu, rompi parkir Pak Soleh basah menggantung di paku, `1` kursi plastik merah di luar terlihat retak di sandarannya, dan Pak Soleh duduk sendiri menatap laci kayu berisi beberapa lembar uang receh tipis. | Rompi parkir basah, `1` kursi plastik merah retak, laci kayu berisi receh tipis | Malam gerimis temaram & tegang lembut (`night` -> `tension`) |
| **5** | Babak 4 · Lompatan Waktu (34,2–41,2 dtk) | "Lima belas tahun berlalu. Rambut Pak Soleh memutih, dan ia dirawat sendirian di rumah sakit." | 15 | Kartu lompatan waktu besar `15 TAHUN` dengan jarum jam berputar dan pergantian malam ke pagi; transisi ke ruang rawat inap yang tenang dan bersih menampilkan Pak Soleh yang kini berambut putih berbaring tenang di ranjang dengan kursi tamu di sampingnya yang masih kosong. | Kartu waktu besar `15 TAHUN`, ranjang rawat bersih & kursi kosong di sampingnya | Dingin redup ke pagi tenang (`cold` -> `day`) |
| **6** | Babak 5a · Pengakuan di Ruang Rawat (41,2–48,4 dtk) | "Pagi itu, perawat jaga membawa termos hangat. Dulu ia anak kecil yang bermalam di kursi merahnya." | 16 | Kamera geser lembut saat tirai kamar dibuka dan cahaya pagi masuk: seorang perawat muda berseragam putih rapi masuk sambil membawa termos dan menuang air hangat ke gelas untuk Pak Soleh; kilas lembut bayangan dirinya saat masih anak kecil duduk bersandar di samping ibunya di kursi plastik merah depan pos parkir. | Termos air hangat, gelas hangat, kilas sosok anak kecil & ibu di kursi merah | Pagi merekah hangat (`day` -> `gold`) |
| **7** | Babak 5b · Payoff & Penutup (48,4–54,8 dtk) | "[Pause] Warga yang dulu ia bantu datang bergantian, hingga kursi samping ranjangnya tak pernah kosong." | 14 | Pull-back ke seluruh ruang rawat yang bermandikan cahaya pagi keemasan lewat jendela lebar: satu per satu warga yang dulu pernah duduk di depan pos parkirnya datang membawa buah dan minuman, duduk hangat di kursi samping ranjang Pak Soleh sambil berbincang pelan hingga kursi itu tak pernah kosong; tahan gambar payoff ~24 frame tanpa outro. | Deretan pengunjung hangat, termos di meja samping ranjang, kursi samping ranjang yang selalu terisi | Keemasan hangat (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk Negeri Dongeng; nada dijaga hangat dan reflektif sesuai format `kisah-hidup`).
- **Kalimat terakhir yang menggemakan hook:** "Warga yang dulu ia bantu datang bergantian, hingga kursi samping ranjangnya tak pernah kosong." (menggemakan hook tentang kursi di samping ranjangnya yang tak pernah kosong, dengan penutup hangat tanpa nasihat menggurui).

## 5. Pronunciation & Phonetic Glossary
- IGD: `[Phonetic: i-ge-de]`
- **Catatan caption:** `IGD` tetap ditulis `IGD` di caption dan properti layar sementara suara TTS membacanya `i-ge-de`. Angka pada teks TTS ditulis sebagai kata (`enam`, `dua`, `satu`, `lima belas`), sedangkan caption dan properti layar memakai angka (`6`, `02.00`, `1`, `15 TAHUN`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-hidup.md`)
- [x] Varian sesuai jenis konten (`kisah-hidup`, default Negeri Dongeng)
- [x] Topik lolos 5 tes topik (tindakan nyata terlihat kamera, sebab nyata, pengalaman sehari-hari Indonesia, payoff visual, catatan fiksi komposit transparan)
- [x] Fakta konteks dan seluruh unsur rekaan tercatat di `Fakta & Sumber`
- [x] Kalimat pembuka berupa pernyataan kontras dan lompatan waktu, bukan pertanyaan dan tanpa pembuka generik
- [x] Tanpa ciri tulisan AI (tidak ada "bukan X, tapi Y", tidak ada deret tiga kata dipaksakan, tidak ada "Tahukah kamu")
- [x] Tidak mengejek kelompok, profesi, atau daerah
- [x] Tokoh utama bicara singkat (3 kata: "Duduk sini, Bu.") dan terus bertindak di dunianya
- [x] Tiap angka (`6`, `02.00`, `1`, `15 TAHUN`) punya properti di layar
- [x] Tiap kalimat bisa digambar dalam `stage-2d` berlapis kedalaman
- [x] Kartu lompatan waktu besar (`15 TAHUN`) hadir di Babak 4
- [x] Kalimat terakhir menggemakan hook dengan hangat, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai batas <= 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (120 kata, estimasi ~54,8 detik termasuk jeda dan buffer akhir 24 frame)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2 — persetujuan pemilik)
- **Date:** 2026-12-30
