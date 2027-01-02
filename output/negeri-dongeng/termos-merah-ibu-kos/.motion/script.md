# Paradox Reveal Script: Termos Merah Ibu Kos — Tiga Termos Jahe di Teras Bu Ratna

## 1. Narration Parameters
- **Variant:** Kisah Hidup (`formats/kisah-hidup.md`, default Negeri Dongeng: 5 babak — Kontras & Lompatan Waktu, Rutinitas & Ketimpangan, Keraguan Sunyi, Lompatan Waktu, Pembalasan & Penutup; dipadatkan agar memenuhi batas pemilik paling lama 60 detik termasuk jeda penutup)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata pada tahap produksi suara)
- **Target Duration:** ~54,8 detik (estimasi ~51,5 detik bicara + 0,4 detik `[Pause]` sebelum payoff + ~2,1 detik jeda antar-kalimat alami + ~0,8 detik buffer penutup 24 frame = ~54,8 detik, ~1644 frame @ 30fps; aman di bawah batas keras 60 detik / 1800 frame)
- **Total Word Budget:** 115–124 kata (disesuaikan untuk batas <= 60 detik pada kecepatan ~140 WPM Edge-TTS)
- **Actual Word Count:** 120 kata
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS; tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Format `kisah-hidup` mengizinkan tokoh komposit/rekaan untuk kisah keseharian Indonesia selama seluruh unsur rekaan dicatat transparan di bagian ini (`formats/kisah-hidup.md` dan `channel-profiles/_base.md`). Video ini tidak memuat klaim statistik, sejarah, atau riset ilmiah.

| Klaim | Sumber | Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Latar keseharian rumah kos di gang kampus/kota Indonesia, kehidupan anak perantau yang pulang kehujanan atau sakit jauh dari keluarga, dan tradisi silaturahmi saat Lebaran | Observasi keseharian umum di Indonesia (sesuai latar yang dikenal penonton dalam `channel-profiles/negeri-dongeng.md`) | **KONTEKS KESEHARIAN UMUM** — tidak menyebut nama kampus, kota, atau rumah kos nyata | Dunia cerita utama (`stage-2d` berlapis kedalaman) di seluruh 5 babak |
| Tokoh Bu Ratna, rumah kos modern pembanding, para penghuni kos perantau, 3 termos merah berisi air jahe, jam 22.00 malam, 4 kamar kosong, rantang hangat, dan rentang 12 tahun | Tokoh dan alur komposit buatan penulis (diizinkan oleh `formats/kisah-hidup.md`) | **REKAAN KOMPOSIT** — bukan biografi tokoh nyata tertentu | Tokoh utama, tokoh pendukung, properti angka, dan alur 5 babak |

- **Rekaan:** Tokoh Bu Ratna, pemilik kos sebelah, para anak kos perantau, tetangga sekitar, dialog singkat Bu Ratna ("Minum selagi hangat."), jumlah 3 termos merah, jam 22.00 malam, 4 kamar kosong, rantang makanan, termos baru, dan rentang waktu 12 tahun adalah unsur fiksi komposit untuk membangun cerita.
- **Dibuang saat cek fakta:** Tidak ada angka statistik, klaim riset, nama kampus nyata, atau nama daerah nyata yang dimasukkan agar naskah bebas dari klaim tak bersumber.

## 3. Narasi Utuh (Clean TTS Text)

Di gang itu, kos lain memakai kunci kartu. Kos Bu Ratna menaruh tiga termos merah tiap malam. Dua belas tahun kemudian, terasnya selalu ramai saat Lebaran.

Tiap jam sepuluh malam, ia menyeduh air jahe ke tiga termos. Perantau pulang kehujanan atau demam sendirian. Ia mengantarnya ke depan pintu. "Minum selagi hangat." Tanpa tambahan sewa, dan tetangga mengira ia merugi.

Suatu malam hujan, empat kamar kosong dan lututnya mulai nyeri. Ia memandangi termos merah di teras redup, ragu meneruskan.

Dua belas tahun berlalu. Rambutnya memutih, dan ia duduk sendiri di teras pagi Lebaran.

Tak lama, gang depan ramai. Belasan bekas anak kosnya datang membawa rantang dan termos baru. [Pause] Tiga termos merah baru berjejer di bangku, dan terasnya selalu ramai saat Lebaran.

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [warm, grounded] Di gang itu, kos lain memakai kunci kartu. Kos Bu Ratna menaruh tiga termos merah tiap malam. Dua belas tahun kemudian, terasnya selalu ramai saat Lebaran.
NARATOR: [reflective, steady] Tiap jam sepuluh malam, ia menyeduh air jahe ke tiga termos. Perantau pulang kehujanan atau demam sendirian. Ia mengantarnya ke depan pintu.
RATNA: [mimicking a gentle, warm older woman's voice] Minum selagi hangat.
NARATOR: [normal voice, calm] Tanpa tambahan sewa, dan tetangga mengira ia merugi.
NARATOR: [soft, somber] Suatu malam hujan, empat kamar kosong dan lututnya mulai nyeri. Ia memandangi termos merah di teras redup, ragu meneruskan.
NARATOR: [measured, clear] Dua belas tahun berlalu. Rambutnya memutih, dan ia duduk sendiri di teras pagi Lebaran.
NARATOR: [warm, hopeful] Tak lama, gang depan ramai. Belasan bekas anak kosnya datang membawa rantang dan termos baru.
NARATOR: [tender, unhurried] Tiga termos merah baru berjejer di bangku, dan terasnya selalu ramai saat Lebaran.

## 4. Beat Sheet

| # | Beat | Narasi | Kata | Gambar & framing (`stage-2d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Babak 1 · Kontras & Lompatan Waktu (0–11,8 dtk) | "Di gang itu, kos lain memakai kunci kartu. Kos Bu Ratna menaruh tiga termos merah tiap malam. Dua belas tahun kemudian, terasnya selalu ramai saat Lebaran." | 26 | Panggung 2D berlapis di gang malam hujan tipis: sisi kiri bangunan kos modern berkaca terang dengan pintu pemindai kartu akses, kamera geser kanan dan zoom lembut ke teras kayu kos tua Bu Ratna menyorot tiga termos merah berjejer di bangku di bawah bohlam kuning; kilas hangat siluet ramai di teras saat pagi cerah. `CoverBadge` `NEGERI DONGENG` tampil sejak frame 0. | Pintu kunci kartu di kiri, `3` termos merah di bangku teras kayu di kanan | Malam hujan ke sorot bohlam teras hangat (`night` -> `warm`) |
| **2** | Babak 2a · Rutinitas Malam (11,8–16,8 dtk) | "Tiap jam sepuluh malam, ia menyeduh air jahe ke tiga termos." | 11 | Focus-dive ke dapur kecil berlampu hangat: jam dinding menunjuk `22.00`, uap mengepul dari panci rebusan jahe saat tangan Bu Ratna menuang air hangat ke tiga termos merah yang berjejer di meja kayu. | Jam dinding `22.00`, panci jahe mengepul, `3` termos merah | Lampu dapur hangat di malam hari (`night` -> `warm`) |
| **3** | Babak 2b · Mengantar & Ketimpangan (16,8–26,6 dtk) | "Perantau pulang kehujanan atau demam sendirian. Ia mengantarnya ke depan pintu. 'Minum selagi hangat.' Tanpa tambahan sewa, dan tetangga mengira ia merugi." | 22 | Kamera parallax sepanjang koridor kamar kos: anak perantau berjaket basah dan penghuni yang mengompres dahi membuka pintu sedikit saat Bu Ratna mengulurkan satu termos merah; geser ke papan tarif kos tetap dan tetangga di seberang pagar yang menggeleng heran. | Jaket hujan basah, termos merah mengepul, pintu kamar kos, papan tarif sewa tetap | Hangat koridor ke dingin pagar malam (`warm` -> `cold`) |
| **4** | Babak 3 · Keraguan Sunyi (26,6–35,2 dtk) | "Suatu malam hujan, empat kamar kosong dan lututnya mulai nyeri. Ia memandangi termos merah di teras redup, ragu meneruskan." | 19 | Pull-back perlahan di lorong dan teras malam hujan: tampak `4` pintu kamar kos gelap bergembok berjajar, lalu kamera merapat ke Bu Ratna yang duduk sendiri di bangku kayu memegangi lutut sambil menatap tiga termos merah yang catnya mulai pudar di bawah lampu teras redup. | `4` pintu kamar bergembok, lutut yang dipegangi, `3` termos merah pudar, hujan malam | Malam sunyi & tegang lembut (`night` -> `tension`) |
| **5** | Babak 4 · Lompatan Waktu (35,2–41,6 dtk) | "Dua belas tahun berlalu. Rambutnya memutih, dan ia duduk sendiri di teras pagi Lebaran." | 14 | Kartu lompatan waktu besar `12 TAHUN` dengan jarum jam berputar dan pergantian matahari-bulan; transisi ke pagi Lebaran yang lengang saat Bu Ratna yang kini berambut putih duduk sendiri di bangku teras di samping satu termos merah tua. | Kartu waktu besar `12 TAHUN`, bangku teras sepi, satu termos merah tua | Dingin tenang (`cold` -> `day`) |
| **6** | Babak 5a · Kedatangan Bekas Anak Kos (41,6–48,5 dtk) | "Tak lama, gang depan ramai. Belasan bekas anak kosnya datang membawa rantang dan termos baru." | 15 | Cahaya matahari pagi menerobos ujung gang saat barisan belasan bekas anak kos berpakaian rapi Lebaran masuk ke halaman kos sambil membawa rantang susun hangat dan kotak berisi termos merah baru. | Ujung gang terang, barisan bekas anak kos berpakaian rapi, rantang susun, termos merah baru | Pagi merekah hangat (`day` -> `gold`) |
| **7** | Babak 5b · Payoff & Penutup (48,5–54,8 dtk) | "[Pause] Tiga termos merah baru berjejer di bangku, dan terasnya selalu ramai saat Lebaran." | 13 | Pull-back lebar ke seluruh teras rumah kos yang terang keemasan: di bangku kayu depan berjejer `3` termos merah baru bersama rantang makanan, sementara Bu Ratna berdiri hangat di tengah bekas anak kosnya yang memenuhi teras; tahan gambar payoff ~24 frame tanpa outro. | `3` termos merah baru di bangku kayu, rantang makanan, teras penuh tamu Lebaran | Keemasan hangat (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk Negeri Dongeng; nada dijaga hangat dan reflektif sesuai format `kisah-hidup`).
- **Kalimat terakhir yang menggemakan hook:** "Tiga termos merah baru berjejer di bangku, dan terasnya selalu ramai saat Lebaran." (menggemakan hook tentang tiga termos merah dan teras yang selalu ramai saat Lebaran, dengan penutup hangat tanpa nasihat menggurui).

## 5. Pronunciation & Phonetic Glossary
- Tidak ada istilah asing, akronim huruf besar, atau kata yang membutuhkan override fonetik khusus agar Edge-TTS `id-ID-ArdiNeural` membaca seluruh naskah secara alami.
- **Catatan caption:** Angka pada teks TTS ditulis sebagai kata (`tiga`, `dua belas`, `jam sepuluh`, `empat`), sedangkan caption dan properti layar memakai angka (`3`, `12 TAHUN`, `22.00`, `4`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-hidup.md`)
- [x] Varian sesuai jenis konten (`kisah-hidup`, default Negeri Dongeng)
- [x] Topik lolos 5 tes topik (tindakan nyata terlihat kamera, sebab nyata, pengalaman sehari-hari Indonesia, payoff visual, catatan fiksi komposit transparan)
- [x] Fakta konteks dan seluruh unsur rekaan tercatat di `Fakta & Sumber`
- [x] Kalimat pembuka berupa pernyataan kontras dan lompatan waktu, bukan pertanyaan dan tanpa pembuka generik
- [x] Tanpa ciri tulisan AI (tidak ada "bukan X, tapi Y", tidak ada deret tiga kata dipaksakan, tidak ada "Tahukah kamu")
- [x] Tidak mengejek kelompok, profesi, atau daerah
- [x] Tokoh utama bicara singkat (3 kata: "Minum selagi hangat.") dan terus bertindak di dunianya
- [x] Tiap angka (`3`, `22.00`, `4`, `12 TAHUN`) punya properti di layar
- [x] Tiap kalimat bisa digambar dalam `stage-2d` berlapis kedalaman
- [x] Kartu lompatan waktu besar (`12 TAHUN`) hadir di Babak 4
- [x] Kalimat terakhir menggemakan hook dengan hangat, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai batas <= 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (120 kata, estimasi ~54,8 detik termasuk jeda dan buffer akhir 24 frame)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2 — persetujuan pemilik)
- **Date:** 2027-01-02
