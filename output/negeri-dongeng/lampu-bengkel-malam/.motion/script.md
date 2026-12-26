# Paradox Reveal Script: Lampu Bengkel Malam — Satu Bohlam Kuning di Pinggir Jalan Sepi

## 1. Narration Parameters
- **Variant:** Kisah Hidup (`formats/kisah-hidup.md`, default Negeri Dongeng: 5 babak, 60–90 detik, ~165–240 kata)
- **Target Speech Rate:** ~2,7 kata/detik (~160 WPM, mengacu profil `_base.md` dan `channel-defaults.json`; akan dikalibrasi ulang dari durasi audio nyata Edge-TTS di tahap produksi suara)
- **Target Duration:** ~78 detik (estimasi ~77,8 detik bicara + 0,4 detik jeda sebelum payoff + ~0,7 detik buffer akhir 20 frame = ~78,9 detik, ~2367 frame @ 30fps; masuk rentang 60–90 detik)
- **Total Word Budget:** 165–240 kata (target ~200–215 kata)
- **Actual Word Count:** 210 kata
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS, tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Format `kisah-hidup` mengizinkan tokoh komposit/rekaan untuk kisah keseharian Indonesia dengan syarat seluruh elemen rekaan dicatat transparan di bagian ini (`formats/kisah-hidup.md` dan `channel-profiles/_base.md`). Video ini tidak membuat klaim statistik, sejarah, atau studi ilmiah.

| Klaim | Sumber | Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Latar bengkel tambal ban pinggir jalan Indonesia (bak air cek bocor, bangku kayu, bohlam kuning teras, kompresor, pengendara shift malam) | Observasi keseharian umum di Indonesia (sesuai latar yang dikenal penonton dalam `channel-profiles/negeri-dongeng.md`) | **KONTEKS KESEHARIAN UMUM** — tidak menyebut lokasi kota/orang nyata tertentu | Dunia cerita utama (`pov-3d`) di seluruh 5 babak |
| Tokoh Pak Wawan, bengkel seberang, buruh pabrik, perawat pulang jaga, serta rentang 12 tahun | Tokoh dan alur komposit buatan penulis (diizinkan oleh `formats/kisah-hidup.md`) | **REKAAN KOMPOSIT** — bukan biografi tokoh nyata tertentu | Tokoh utama, tokoh pendukung, dan alur 5 babak |

- **Rekaan:** Semua tokoh (Pak Wawan, pemilik bengkel seberang, buruh pabrik, perawat), dialog pendek Pak Wawan ("Sudah, pulang saja dulu."), rentang waktu 12 tahun, angka 3 malam sepi, 3 malam padam, jam 5 sore, dan jam 1 malam adalah unsur fiksi komposit untuk cerita.
- **Dibuang saat cek fakta:** Tidak ada klaim angka statistik, nama daerah nyata, atau nama tokoh nyata yang dimasukkan ke narasi agar bebas dari klaim tak bersumber.

## 3. Narasi Utuh (Clean TTS Text)

Dua bengkel tambal ban berdiri berhadapan. Satu tutup jam lima sore, satu lagi menyala sampai tengah malam. Dua belas tahun kemudian, hanya satu yang dijaga banyak orang.

Setiap malam, Pak Wawan duduk di bangku kayu dekat bak air hitam. Satu bohlam kuning menyorot aspal sepi. Sering tiga malam berlalu tanpa satu motor pun berhenti. Tapi saat buruh pabrik atau perawat mendorong motor bocor, tangannya langsung bekerja. Kalau uang mereka kurang, dia cuma melambai pelan. "Sudah, pulang saja dulu." Di seberang, bengkel lain sudah lama gelap.

Suatu malam hujan turun deras sejak magrib. Tagihan listrik tergeletak di meja, sementara tehnya mulai dingin. Jam dinding menunjuk angka satu, dan jalanan tetap kosong. Tangannya yang hitam oli menekan sakelar. Lampu kuning padam, dan dia menatap gelap sendirian.

Dua belas tahun berlalu. Jalanan makin ramai, tapi tubuh Pak Wawan menua. Suatu minggu, demam tinggi membuatnya terbaring di dalam. Untuk pertama kalinya, bohlam kuning di teras padam tiga malam berturut-turut.

Pagi keempat, pintu kayunya diketuk pelan. Di depan teras, buruh pabrik yang dulu ia tolong datang membawa termos bubur hangat. Tak lama, perawat pulang jaga mengantar obat dan menaruh amplop di meja. [Pause] Menjelang magrib, mereka menekan sakelar dinding teras. Lampu kuning bengkel Pak Wawan menyala lagi. Malam itu, bangku kayunya penuh orang yang datang menjaganya.

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [warm, grounded] Dua bengkel tambal ban berdiri berhadapan. Satu tutup jam lima sore, satu lagi menyala sampai tengah malam. Dua belas tahun kemudian, hanya satu yang dijaga banyak orang.
NARATOR: [reflective, steady] Setiap malam, Pak Wawan duduk di bangku kayu dekat bak air hitam. Satu bohlam kuning menyorot aspal sepi. Sering tiga malam berlalu tanpa satu motor pun berhenti. Tapi saat buruh pabrik atau perawat mendorong motor bocor, tangannya langsung bekerja. Kalau uang mereka kurang, dia cuma melambai pelan.
WAWAN: [mimicking a gentle, tired older man's voice] Sudah, pulang saja dulu.
NARATOR: [normal voice, calm] Di seberang, bengkel lain sudah lama gelap.
NARATOR: [soft, somber] Suatu malam hujan turun deras sejak magrib. Tagihan listrik tergeletak di meja, sementara tehnya mulai dingin. Jam dinding menunjuk angka satu, dan jalanan tetap kosong. Tangannya yang hitam oli menekan sakelar. Lampu kuning padam, dan dia menatap gelap sendirian.
NARATOR: [measured, clear] Dua belas tahun berlalu. Jalanan makin ramai, tapi tubuh Pak Wawan menua. Suatu minggu, demam tinggi membuatnya terbaring di dalam. Untuk pertama kalinya, bohlam kuning di teras padam tiga malam berturut-turut.
NARATOR: [warm, hopeful] Pagi keempat, pintu kayunya diketuk pelan. Di depan teras, buruh pabrik yang dulu ia tolong datang membawa termos bubur hangat. Tak lama, perawat pulang jaga mengantar obat dan menaruh amplop di meja.
NARATOR: [tender, unhurried] Menjelang magrib, mereka menekan sakelar dinding teras. Lampu kuning bengkel Pak Wawan menyala lagi. Malam itu, bangku kayunya penuh orang yang datang menjaganya.

## 4. Beat Sheet

| # | Beat | Narasi | Kata | Gambar & framing (`pov-3d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Babak 1 · Kontras & Lompatan Waktu (0–10 dtk) | "Dua bengkel tambal ban berdiri berhadapan. Satu tutup jam lima sore, satu lagi menyala sampai tengah malam. Dua belas tahun kemudian, hanya satu yang dijaga banyak orang." | 27 | Kamera berdiri di pinggir jalan raya saat senja berubah malam: bengkel kiri menutup pintu besi pada `17.00`, kamera berputar ke kanan memperlihatkan bengkel Pak Wawan dengan satu bohlam kuning menyala; `CoverBadge` `NEGERI DONGENG` tampil sejak frame 0. | Jam dinding `17.00` dan `00.00`, papan bengkel tambal ban, bohlam kuning menyala | Senja ke malam (`day` -> `night`) |
| **2** | Babak 2a · Rutinitas Sepi (10–20 dtk) | "Setiap malam, Pak Wawan duduk di bangku kayu dekat bak air hitam. Satu bohlam kuning menyorot aspal sepi. Sering tiga malam berlalu tanpa satu motor pun berhenti." | 27 | Sudut tiga perempat masuk ke teras bengkel: Pak Wawan duduk di bangku kayu dekat bak air hitam di bawah kerucut cahaya bohlam; kamera rendah menyusur aspal basah yang kosong dengan penanda 3 malam sunyi. | Bak air hitam, bangku kayu, penanda `3 MALAM` | Malam dingin dengan cahaya bohlam hangat (`night`) |
| **3** | Babak 2b · Menolong & Ketimpangan (20–31,5 dtk) | "Tapi saat buruh pabrik atau perawat mendorong motor bocor, tangannya langsung bekerja. Kalau uang mereka kurang, dia cuma melambai pelan. 'Sudah, pulang saja dulu.' Di seberang, bengkel lain sudah lama gelap." | 31 | Sorot lampu motor masuk dari ujung jalan; potongan sudut bahu saat tangan Pak Wawan merendam ban dalam di bak air hingga muncul gelembung, lalu melambai tenang saat buruh merogoh saku kosong; kamera melirik ke seberang jalan yang gelap tertutup. | Ban dalam & gelembung air, kunci pas, motor, bengkel seberang gelap | Malam dengan sorot lampu motor (`night` -> `aha`) |
| **4** | Babak 3 · Keraguan Sunyi (31,5–46 dtk) | "Suatu malam hujan turun deras sejak magrib. Tagihan listrik tergeletak di meja, sementara tehnya mulai dingin. Jam dinding menunjuk angka satu, dan jalanan tetap kosong. Tangannya yang hitam oli menekan sakelar. Lampu kuning padam, dan dia menatap gelap sendirian." | 39 | Hujan malam deras di luar atap seng; kamera mendekat ke meja dengan lembar tagihan listrik dan gelas teh tanpa uap, lalu mendongak ke jam dinding `01.00`; sudut dekat tangan berminyak menekan sakelar dinding hingga cahaya bohlam padam mendadak menyisakan siluet biru dingin. | Lembar tagihan listrik, gelas teh dingin, jam dinding `01.00`, sakelar dinding | Dingin & tegang (`cold` -> `tension`) |
| **5** | Babak 4 · Lompatan Waktu (46–57,5 dtk) | "Dua belas tahun berlalu. Jalanan makin ramai, tapi tubuh Pak Wawan menua. Suatu minggu, demam tinggi membuatnya terbaring di dalam. Untuk pertama kalinya, bohlam kuning di teras padam tiga malam berturut-turut." | 31 | Kartu lompatan waktu besar `12 TAHUN` dengan jam dan matahari-bulan berputar; jalanan lebih ramai namun Pak Wawan tampak lebih tua dan terbaring di dipan dalam rumah; di luar, bohlam teras padam tiga malam berurutan. | Kartu waktu besar `12 TAHUN`, kompres demam di dahi, bohlam padam `3 MALAM` | Biru redup (`cold` -> `night`) |
| **6** | Babak 5a · Kedatangan Warga (57,5–68 dtk) | "Pagi keempat, pintu kayunya diketuk pelan. Di depan teras, buruh pabrik yang dulu ia tolong datang membawa termos bubur hangat. Tak lama, perawat pulang jaga mengantar obat dan menaruh amplop di meja." | 32 | Cahaya pagi menerobos pintu kayu yang dibuka; kamera dari dalam ruangan melihat buruh pabrik menyerahkan termos bubur hangat, diikuti perawat menaruh kantong obat dan amplop rapi di meja kayu. | Pintu kayu, termos bubur beruap, kantong obat, amplop di meja | Pagi hangat (`day` -> `gold`) |
| **7** | Babak 5b · Lampu Menyala & Penutup (68–79 dtk) | "[Pause] Menjelang magrib, mereka menekan sakelar dinding teras. Lampu kuning bengkel Pak Wawan menyala lagi. Malam itu, bangku kayunya penuh orang yang datang menjaganya." | 23 | Sudut dekat tangan menekan sakelar dinding ke posisi menyala (gema adegan Babak 3), bohlam kuning berpendar keemasan; kamera mundur perlahan memperlihatkan teras bengkel yang hangat penuh warga duduk di bangku kayu menemani Pak Wawan, lalu tahan gambar payoff. | Sakelar dinding menyala, bohlam kuning terang, bangku kayu penuh warga | Keemasan hangat (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk Negeri Dongeng; nada dijaga hangat dan menyentuh sesuai format `kisah-hidup`).
- **Kalimat terakhir yang menggemakan hook:** "Malam itu, bangku kayunya penuh orang yang datang menjaganya." (menggemakan hook "hanya satu yang dijaga banyak orang" tanpa nasihat menggurui).

## 5. Pronunciation & Phonetic Glossary
- Tidak ada istilah asing, akronim huruf besar, atau override fonetik khusus; seluruh kata memakai ejaan bahasa Indonesia baku yang dibaca wajar oleh Edge-TTS `id-ID-ArdiNeural`.
- **Catatan caption:** Angka pada teks TTS ditulis sebagai kata (`lima`, `dua belas`, `tiga`, `satu`, `keempat`), sedangkan caption dan properti layar memakai angka (`5 sore`, `12 tahun`, `3 malam`, `01.00`, `pagi ke-4`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-hidup.md`)
- [x] Varian sesuai jenis konten (`kisah-hidup`, default Negeri Dongeng)
- [x] Topik lolos 5 tes topik (tindakan nyata terlihat kamera, sebab nyata, pengalaman sehari-hari Indonesia, payoff visual, catatan fiksi komposit transparan)
- [x] Fakta konteks dan seluruh bagian rekaan tercatat di `Fakta & Sumber`
- [x] Kalimat pembuka berupa pernyataan kontras dua nasib + lompatan waktu, bukan pertanyaan dan tanpa pembuka generik
- [x] Tanpa ciri tulisan AI (tidak ada pola "bukan X, tapi Y", tidak ada deret tiga kata dipaksakan, tidak ada "Tahukah kamu")
- [x] Tidak mengejek kelompok, profesi, atau pemilik bengkel seberang
- [x] Tokoh utama bicara singkat (4 kata: "Sudah, pulang saja dulu.") dan terus bertindak di dunianya
- [x] Tiap angka (`17.00`, `01.00`, `3 malam`, `12 tahun`) punya properti di layar
- [x] Tiap kalimat bisa digambar dalam `pov-3d`
- [x] Kartu lompatan waktu besar (`12 TAHUN`) hadir di Babak 4
- [x] Kalimat terakhir menggemakan hook dengan hangat, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai anggaran `kisah-hidup` (210 kata; rentang 165–240 kata, estimasi ~78–79 detik termasuk buffer akhir)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2)
- **Date:** 2026-12-26
