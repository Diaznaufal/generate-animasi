# Paradox Reveal Script: Nasi Bungkus Karet Dua — Porsi Rahasia di Meja Warung Bu Marni

## 1. Narration Parameters
- **Variant:** Kisah Hidup (`formats/kisah-hidup.md`, default Negeri Dongeng: 5 babak — Kontras & Lompatan Waktu, Rutinitas & Ketimpangan, Keraguan Sunyi, Lompatan Waktu, Pembalasan & Penutup; dipadatkan agar memenuhi batas pemilik paling lama 60 detik termasuk jeda penutup)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata pada tahap produksi suara)
- **Target Duration:** ~54,9 detik (estimasi ~51,5 detik bicara + 0,4 detik `[Pause]` sebelum payoff + ~2,2 detik jeda antar-kalimat alami + ~0,8 detik buffer penutup 24 frame = ~54,9 detik, ~1647 frame @ 30fps; aman di bawah batas keras 60 detik / 1800 frame)
- **Total Word Budget:** 115–125 kata (disesuaikan untuk batas <= 60 detik pada kecepatan ~140 WPM Edge-TTS)
- **Actual Word Count:** 120 kata
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS; tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Format `kisah-hidup` mengizinkan tokoh komposit/rekaan untuk kisah keseharian Indonesia selama seluruh unsur rekaan dicatat transparan di bagian ini (`formats/kisah-hidup.md` dan `channel-profiles/_base.md`). Video ini tidak memuat klaim statistik, sejarah, atau riset ilmiah.

| Klaim | Sumber | Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Latar keseharian warung nasi bungkus subuh di gang Indonesia, kode warna karet gelang pada bungkusan kertas cokelat, dan pekerja atau mahasiswa perantau yang menghitung uang receh | Observasi keseharian umum di Indonesia (sesuai latar yang dikenal penonton dalam `channel-profiles/negeri-dongeng.md`) | **KONTEKS KESEHARIAN UMUM** — tidak menyebut nama kota, gang, atau warung nyata | Dunia cerita utama (`stage-2d` berlapis kedalaman) di seluruh 5 babak |
| Tokoh Bu Marni, pedagang sebelah sebagai pembanding, para perantau, kode dua karet merah, jam 04.00 subuh, 5 bungkus khusus, 2 butir telur tersisa, dan rentang 15 tahun | Tokoh dan alur komposit buatan penulis (diizinkan oleh `formats/kisah-hidup.md`) | **REKAAN KOMPOSIT** — bukan biografi tokoh nyata tertentu | Tokoh utama, tokoh pendukung, properti angka, dan alur 5 babak |

- **Rekaan:** Tokoh Bu Marni, pedagang sebelah, para perantau, dialog singkat Bu Marni ("Ambil ini, Nak."), kode 2 karet merah, jam 04.00 subuh, 5 bungkus khusus, 2 butir telur tersisa, etalase baru, karung beras, dan rentang waktu 15 tahun adalah unsur fiksi komposit untuk membangun cerita.
- **Dibuang saat cek fakta:** Tidak ada angka statistik, klaim riset, nama warung nyata, atau nama daerah nyata yang dimasukkan agar naskah bebas dari klaim tak bersumber.

## 3. Narasi Utuh (Clean TTS Text)

Di meja Bu Marni, semua nasi bungkus sama murah. Karet kuning biasa, dua karet merah penuh berisi telur. Lima belas tahun kemudian, warungnya tak dibiarkan tutup.

Tiap jam empat subuh, ia menanak nasi lalu mengikat dua karet merah di lima bungkus. Saat perantau menghitung receh lama, bungkus itu ia geser. "Ambil ini, Nak." Modalnya menipis, dan pedagang sebelah heran.

Suatu malam, harga beras naik dan telurnya tinggal dua. Ia menggenggam karet merah di dapur redup, ragu meneruskan.

Lima belas tahun berlalu. Tangan Bu Marni gemetar, dan ia menutup pintu warung kayunya.

Esok paginya, depan warung mendadak ramai. Mereka yang dulu menghitung receh datang membawa etalase baru dan karung beras. [Pause] Dua karet merah kembali di meja, dan warungnya tak dibiarkan tutup.

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [warm, grounded] Di meja Bu Marni, semua nasi bungkus sama murah. Karet kuning biasa, dua karet merah penuh berisi telur. Lima belas tahun kemudian, warungnya tak dibiarkan tutup.
NARATOR: [reflective, steady] Tiap jam empat subuh, ia menanak nasi lalu mengikat dua karet merah di lima bungkus. Saat perantau menghitung receh lama, bungkus itu ia geser.
MARNI: [mimicking a gentle, warm older woman's voice] Ambil ini, Nak.
NARATOR: [normal voice, calm] Modalnya menipis, dan pedagang sebelah heran.
NARATOR: [soft, somber] Suatu malam, harga beras naik dan telurnya tinggal dua. Ia menggenggam karet merah di dapur redup, ragu meneruskan.
NARATOR: [measured, clear] Lima belas tahun berlalu. Tangan Bu Marni gemetar, dan ia menutup pintu warung kayunya.
NARATOR: [warm, hopeful] Esok paginya, depan warung mendadak ramai. Mereka yang dulu menghitung receh datang membawa etalase baru dan karung beras.
NARATOR: [tender, unhurried] Dua karet merah kembali di meja, dan warungnya tak dibiarkan tutup.

## 4. Beat Sheet

| # | Beat | Narasi | Kata | Gambar & framing (`stage-2d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Babak 1 · Kontras & Lompatan Waktu (0–11,5 dtk) | "Di meja Bu Marni, semua nasi bungkus sama murah. Karet kuning biasa, dua karet merah penuh berisi telur. Lima belas tahun kemudian, warungnya tak dibiarkan tutup." | 26 | Panggung 2D berlapis di meja kayu warung subuh: sisi kiri tumpukan nasi bungkus berkaret kuning biasa, kamera geser kanan dan zoom lembut ke tumpukan berkaret `2` merah yang sedikit terbuka memperlihatkan porsi nasi penuh dan telur; kilas hangat bayangan depan warung yang ramai. `CoverBadge` `NEGERI DONGENG` tampil sejak frame 0. | Dua tumpukan nasi bungkus kertas cokelat, karet kuning vs `2` karet merah, porsi telur penuh | Subuh menuju pagi hangat (`day`) |
| **2** | Babak 2a · Rutinitas Subuh (11,5–18 dtk) | "Tiap jam empat subuh, ia menanak nasi lalu mengikat dua karet merah di lima bungkus." | 15 | Focus-dive ke dapur kayu sederhana di belakang meja warung: jam dinding menunjuk `04.00`, uap mengepul dari panci nasi panas saat tangan Bu Marni membungkus kertas cokelat lalu melilitkan `2` karet merah pada `5` bungkus khusus di sudut meja. | Jam dinding `04.00`, panci nasi beruap, `5` bungkus khusus, `2` karet merah | Lampu kuning subuh & cahaya biru pagi di jendela (`warm` -> `day`) |
| **3** | Babak 2b · Perantau & Ketimpangan (18–26 dtk) | "Saat perantau menghitung receh lama, bungkus itu ia geser. 'Ambil ini, Nak.' Modalnya menipis, dan pedagang sebelah heran." | 18 | Kamera parallax menyusuri depan meja warung: pemuda perantau beransel menunduk menghitung koin receh di telapak tangan, Bu Marni menggeser satu bungkus berkaret merah ganda ke tangannya; geser ke laci uang kayu yang tipis sementara pedagang kios sebelah melirik heran dari seberang gang. | Koin receh di telapak tangan, bungkus berkaret merah ganda, laci uang tipis, kios sebelah | Pagi cerah ke siang mulai meredup (`day` -> `cold`) |
| **4** | Babak 3 · Keraguan Sunyi (26–34 dtk) | "Suatu malam, harga beras naik dan telurnya tinggal dua. Ia menggenggam karet merah di dapur redup, ragu meneruskan." | 18 | Pull-back perlahan di dapur malam yang temaram di bawah satu bohlam redup: catatan kertas harga beras naik dan keranjang plastik yang hanya menyisakan `2` butir telur di atas meja kayu; kamera merapat ke Bu Marni yang duduk diam sambil menggenggam karet merah di tangannya. | Catatan harga beras naik, keranjang berisi `2` butir telur, karet merah di genggaman | Malam sunyi & tegang lembut (`night` -> `tension`) |
| **5** | Babak 4 · Lompatan Waktu (34–40,5 dtk) | "Lima belas tahun berlalu. Tangan Bu Marni gemetar, dan ia menutup pintu warung kayunya." | 14 | Kartu lompatan waktu besar `15 TAHUN` dengan jam dan pergantian matahari-bulan; transisi ke sore tenang saat Bu Marni yang kini berambut putih dengan tangan gemetar pelan mendorong daun pintu kayu warungnya yang mulai lapuk hingga hampir tertutup. | Kartu waktu besar `15 TAHUN`, pintu kayu warung yang lapuk | Dingin redup (`cold` -> `night`) |
| **6** | Babak 5a · Kedatangan Bekas Perantau (40,5–49 dtk) | "Esok paginya, depan warung mendadak ramai. Mereka yang dulu menghitung receh datang membawa etalase baru dan karung beras." | 18 | Cahaya pagi menerobos gang sempit; kamera geser lebar ke depan warung saat barisan pekerja dewasa berkemeja rapi—bekas perantau yang dulu membeli nasi—datang bersama-sama mengangkat etalase kaca bersih dan menurunkan karung beras di depan pintu warung. | Etalase kaca baru, karung beras, barisan bekas perantau berkemeja kerja rapi | Pagi merekah hangat (`day` -> `gold`) |
| **7** | Babak 5b · Payoff & Penutup (49–54,9 dtk) | "[Pause] Dua karet merah kembali di meja, dan warungnya tak dibiarkan tutup." | 11 | Pull-back ke seluruh warung yang kembali terang keemasan: di atas meja baru di samping etalase kaca, `2` karet merah tergeletak rapi di dekat tumpukan nasi bungkus, sementara Bu Marni berdiri hangat bersama bekas pelanggannya; tahan gambar payoff ~24 frame tanpa outro. | `2` karet merah di meja baru, etalase kaca terang, warung ramai hangat | Keemasan hangat (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk Negeri Dongeng; nada dijaga hangat dan reflektif sesuai format `kisah-hidup`).
- **Kalimat terakhir yang menggemakan hook:** "Dua karet merah kembali di meja, dan warungnya tak dibiarkan tutup." (menggemakan hook tentang dua karet merah dan warung yang tak dibiarkan tutup, tanpa nasihat menggurui).

## 5. Pronunciation & Phonetic Glossary
- Tidak ada istilah asing, akronim huruf besar, atau kata yang membutuhkan override fonetik khusus agar Edge-TTS `id-ID-ArdiNeural` membaca seluruh naskah secara alami.
- **Catatan caption:** Angka pada teks TTS ditulis sebagai kata (`dua`, `lima belas`, `jam empat`, `lima`), sedangkan caption dan properti layar memakai angka (`2`, `15 tahun`, `04.00`, `5`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-hidup.md`)
- [x] Varian sesuai jenis konten (`kisah-hidup`, default Negeri Dongeng)
- [x] Topik lolos 5 tes topik (tindakan nyata terlihat kamera, sebab nyata, pengalaman sehari-hari Indonesia, payoff visual, catatan fiksi komposit transparan)
- [x] Fakta konteks dan seluruh unsur rekaan tercatat di `Fakta & Sumber`
- [x] Kalimat pembuka berupa pernyataan kontras dan lompatan waktu, bukan pertanyaan dan tanpa pembuka generik
- [x] Tanpa ciri tulisan AI (tidak ada "bukan X, tapi Y", tidak ada deret tiga kata dipaksakan, tidak ada "Tahukah kamu")
- [x] Tidak mengejek kelompok, profesi, atau daerah
- [x] Tokoh utama bicara singkat (3 kata: "Ambil ini, Nak.") dan terus bertindak di dunianya
- [x] Tiap angka (`2`, `04.00`, `5`, `15 TAHUN`) punya properti di layar
- [x] Tiap kalimat bisa digambar dalam `stage-2d` berlapis kedalaman
- [x] Kartu lompatan waktu besar (`15 TAHUN`) hadir di Babak 4
- [x] Kalimat terakhir menggemakan hook dengan hangat, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai batas <= 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (120 kata, estimasi ~54,9 detik termasuk jeda dan buffer akhir 24 frame)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2 — persetujuan pemilik)
- **Date:** 2026-12-30
