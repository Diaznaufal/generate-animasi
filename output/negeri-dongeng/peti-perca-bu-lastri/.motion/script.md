# Paradox Reveal Script: Peti Perca Bu Lastri — Potongan Kain Merah Putih di Bawah Meja Penjahit

## 1. Narration Parameters
- **Variant:** Kisah Hidup (`formats/kisah-hidup.md`, default Negeri Dongeng: 5 babak — Kontras & Lompatan Waktu, Rutinitas & Ketimpangan, Keraguan Sunyi, Lompatan Waktu, Pembalasan & Penutup; dipadatkan agar memenuhi batas pemilik paling lama 60 detik termasuk jeda penutup)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata pada tahap produksi suara)
- **Target Duration:** ~55,2 detik (estimasi ~51,9 detik bicara + 0,4 detik `[Pause]` sebelum payoff + ~2,1 detik jeda antar-kalimat alami + ~0,8 detik buffer penutup 24 frame = ~55,2 detik, ~1656 frame @ 30fps; aman di bawah batas keras 60 detik / 1800 frame)
- **Total Word Budget:** 115–124 kata (disesuaikan untuk batas <= 60 detik pada kecepatan ~140 WPM Edge-TTS)
- **Actual Word Count:** 121 kata
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS; tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Format `kisah-hidup` mengizinkan tokoh komposit/rekaan untuk kisah keseharian Indonesia selama seluruh unsur rekaan dicatat transparan di bagian ini (`formats/kisah-hidup.md` dan `channel-profiles/_base.md`). Video ini tidak memuat klaim statistik, sejarah, atau riset ilmiah.

| Klaim | Sumber | Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Latar keseharian kios penjahit kampung di lorong pasar lama Indonesia, seragam sekolah dasar merah putih, dan kebiasaan keluarga sederhana memperbaiki seragam lungsuran menjelang masuk sekolah | Observasi keseharian umum di Indonesia (sesuai latar yang dikenal penonton dalam `channel-profiles/negeri-dongeng.md`) | **KONTEKS KESEHARIAN UMUM** — tidak menyebut nama pasar, kota, atau penjahit nyata | Dunia cerita utama (`stage-2d` berlapis kedalaman) di seluruh 5 babak |
| Tokoh Bu Lastri, kios penjahit pembanding, keluarga buruh, anak-anak sekolah, peti kain perca merah putih, jam 07.00 pagi, 2 gulung benang tersisa, mesin jahit baru, dan rentang 15 tahun | Tokoh dan alur komposit buatan penulis (diizinkan oleh `formats/kisah-hidup.md`) | **REKAAN KOMPOSIT** — bukan biografi tokoh nyata tertentu | Tokoh utama, tokoh pendukung, properti angka, dan alur 5 babak |

- **Rekaan:** Tokoh Bu Lastri, pemilik kios sebelah, keluarga buruh dan anak-anaknya, dialog singkat Bu Lastri ("Coba pakai, Nak."), peti kayu penuh kain perca merah putih, jam 07.00 pagi, 2 gulung benang tersisa, mesin jahit baru, kain utuh, dan rentang waktu 15 tahun adalah unsur fiksi komposit untuk membangun cerita.
- **Dibuang saat cek fakta:** Tidak ada angka statistik, klaim riset, nama pasar nyata, atau nama daerah nyata yang dimasukkan agar naskah bebas dari klaim tak bersumber.

## 3. Narasi Utuh (Clean TTS Text)

Di pasar itu, kios lain menjual gaun pesta. Kios Bu Lastri menyimpan peti kain perca merah putih. Lima belas tahun kemudian, kiosnya penuh barisan seragam rapi.

Tiap jam tujuh pagi, ia menyusun potongan kain ke peti kayunya. Keluarga buruh membawa seragam bekas robek. Ia menyambungnya sampai rapi. "Coba pakai, Nak." Upahnya seikhlasnya, dan kios sebelah mengira ia rugi.

Suatu malam hujan, benangnya tinggal dua gulung dan pesanannya sepi. Ia memandangi peti perca di lampu redup, ragu meneruskan.

Lima belas tahun berlalu. Mata Bu Lastri mulai kabur, dan ia menyelimuti mesin jahit tuanya.

Esok paginya, depan kios ramai. Mereka yang dulu memakai seragam sambungannya datang berseragam kerja membawa mesin jahit baru. [Pause] Peti kayunya terisi kain baru, dan kiosnya penuh barisan seragam rapi.

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [warm, grounded] Di pasar itu, kios lain menjual gaun pesta. Kios Bu Lastri menyimpan peti kain perca merah putih. Lima belas tahun kemudian, kiosnya penuh barisan seragam rapi.
NARATOR: [reflective, steady] Tiap jam tujuh pagi, ia menyusun potongan kain ke peti kayunya. Keluarga buruh membawa seragam bekas robek. Ia menyambungnya sampai rapi.
LASTRI: [mimicking a gentle, warm older woman's voice] Coba pakai, Nak.
NARATOR: [normal voice, calm] Upahnya seikhlasnya, dan kios sebelah mengira ia rugi.
NARATOR: [soft, somber] Suatu malam hujan, benangnya tinggal dua gulung dan pesanannya sepi. Ia memandangi peti perca di lampu redup, ragu meneruskan.
NARATOR: [measured, clear] Lima belas tahun berlalu. Mata Bu Lastri mulai kabur, dan ia menyelimuti mesin jahit tuanya.
NARATOR: [warm, hopeful] Esok paginya, depan kios ramai. Mereka yang dulu memakai seragam sambungannya datang berseragam kerja membawa mesin jahit baru.
NARATOR: [tender, unhurried] Peti kayunya terisi kain baru, dan kiosnya penuh barisan seragam rapi.

## 4. Beat Sheet

| # | Beat | Narasi | Kata | Gambar & framing (`stage-2d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Babak 1 · Kontras & Lompatan Waktu (0–11,8 dtk) | "Di pasar itu, kios lain menjual gaun pesta. Kios Bu Lastri menyimpan peti kain perca merah putih. Lima belas tahun kemudian, kiosnya penuh barisan seragam rapi." | 26 | Panggung 2D berlapis di lorong pasar pagi hari: sisi kiri kios penjahit berkaca terang memajang gaun pesta pada manekin, kamera geser kanan dan zoom lembut ke kios kayu sempit Bu Lastri menyorot peti kayu terbuka penuh kain perca merah putih di bawah meja mesin jahit; kilas hangat siluet barisan orang berseragam kerja di pintu kios. `CoverBadge` `NEGERI DONGENG` tampil sejak frame 0. | Etalase gaun pesta di kiri, peti kayu penuh kain perca merah putih di bawah meja jahit di kanan | Pagi cerah ke sorot lampu kios hangat (`day`) |
| **2** | Babak 2a · Rutinitas Pagi (11,8–16,8 dtk) | "Tiap jam tujuh pagi, ia menyusun potongan kain ke peti kayunya." | 11 | Focus-dive ke sudut meja mesin jahit kayuh tua: jam dinding kios menunjuk `07.00`, tangan Bu Lastri melipat dan menyusun potongan kain perca merah dan putih ke dalam peti kayu di samping gunting kain besi dan pita meteran. | Jam dinding `07.00`, peti kayu perca merah putih, gunting kain besi, pita meteran | Sinar pagi dari jendela kios (`day` -> `warm`) |
| **3** | Babak 2b · Menyambung Seragam & Ketimpangan (16,8–26,5 dtk) | "Keluarga buruh membawa seragam bekas robek. Ia menyambungnya sampai rapi. 'Coba pakai, Nak.' Upahnya seikhlasnya, dan kios sebelah mengira ia rugi." | 21 | Kamera parallax di depan meja jahit: orang tua buruh dan anak kecil menyerahkan seragam merah putih yang robek dan kependekan, Bu Lastri mengayuh mesin jahit menyambung ujung dan kerah memakai kain perca lalu menyerahkan seragam rapi ke anak; geser ke uang receh seikhlasnya di meja sementara pemilik kios sebelah melirik heran dari seberang lorong. | Seragam merah putih robek lalu rapi, mesin jahit kayuh bergerak, uang receh seikhlasnya, kios sebelah | Hangat siang ke sore meredup (`day` -> `cold`) |
| **4** | Babak 3 · Keraguan Sunyi (26,5–35,2 dtk) | "Suatu malam hujan, benangnya tinggal dua gulung dan pesanannya sepi. Ia memandangi peti perca di lampu redup, ragu meneruskan." | 19 | Pull-back perlahan di dalam kios malam hujan yang temaram di bawah satu bohlam meja kuning redup: rak kayu hanya menyisakan `2` gulung benang dan gantungan baju pesanan tampak kosong; kamera merapat ke Bu Lastri yang duduk sendiri menatap peti kain perca sambil menghentikan tangan di atas roda mesin jahit. | `2` gulung benang tersisa, gantungan pesanan kosong, peti perca, jendela hujan malam | Malam sunyi & tegang lembut (`night` -> `tension`) |
| **5** | Babak 4 · Lompatan Waktu (35,2–42,0 dtk) | "Lima belas tahun berlalu. Mata Bu Lastri mulai kabur, dan ia menyelimuti mesin jahit tuanya." | 15 | Kartu lompatan waktu besar `15 TAHUN` dengan jarum jam berputar dan pergantian matahari-bulan; transisi ke sore tenang saat Bu Lastri yang kini berambut putih berkacamata tebal pelan menarik kain penutup untuk menyelimuti mesin jahit kayuhnya yang mulai berdebu. | Kartu waktu besar `15 TAHUN`, kacamata tebal, kain penutup di atas mesin jahit tua | Dingin redup (`cold` -> `night`) |
| **6** | Babak 5a · Kedatangan Bekas Anak Sekolah (42,0–50,2 dtk) | "Esok paginya, depan kios ramai. Mereka yang dulu memakai seragam sambungannya datang berseragam kerja membawa mesin jahit baru." | 18 | Cahaya pagi menerobos lorong pasar saat pintu kayu kios dibuka; kamera geser lebar ke depan pintu tempat barisan orang dewasa berseragam profesi (guru, perawat, pegawai) melangkah ramah sambil mengangkat kotak mesin jahit baru dan gulungan kain utuh ke meja kios. | Pintu kios terbuka, barisan dewasa berseragam profesi, mesin jahit baru, gulungan kain utuh | Pagi merekah hangat (`day` -> `gold`) |
| **7** | Babak 5b · Payoff & Penutup (50,2–55,2 dtk) | "[Pause] Peti kayunya terisi kain baru, dan kiosnya penuh barisan seragam rapi." | 11 | Pull-back lebar ke seluruh kios kayu yang kembali terang keemasan: peti kayu di samping meja kini terisi gulungan kain baru warna cerah, mesin jahit baru berdiri di meja, dan Bu Lastri berdiri hangat di tengah barisan bekas anak sekolah berseragam kerja rapi; tahan gambar payoff ~24 frame tanpa outro. | Peti kayu terisi kain baru, mesin jahit baru di meja, barisan seragam rapi memenuhi kios | Keemasan hangat (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk Negeri Dongeng; nada dijaga hangat dan reflektif sesuai format `kisah-hidup`).
- **Kalimat terakhir yang menggemakan hook:** "Peti kayunya terisi kain baru, dan kiosnya penuh barisan seragam rapi." (menggemakan hook tentang peti kain perca dan kios yang penuh barisan seragam rapi, dengan penutup hangat tanpa nasihat menggurui).

## 5. Pronunciation & Phonetic Glossary
- Tidak ada istilah asing, akronim huruf besar, atau kata yang membutuhkan override fonetik khusus agar Edge-TTS `id-ID-ArdiNeural` membaca seluruh naskah secara alami; kata `seragam` dipakai tanpa singkatan `SD`.
- **Catatan caption:** Angka pada teks TTS ditulis sebagai kata (`lima belas`, `jam tujuh`, `dua`), sedangkan caption dan properti layar memakai angka (`15 TAHUN`, `07.00`, `2`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-hidup.md`)
- [x] Varian sesuai jenis konten (`kisah-hidup`, default Negeri Dongeng)
- [x] Topik lolos 5 tes topik (tindakan nyata terlihat kamera, sebab nyata, pengalaman sehari-hari Indonesia, payoff visual, catatan fiksi komposit transparan)
- [x] Fakta konteks dan seluruh unsur rekaan tercatat di `Fakta & Sumber`
- [x] Kalimat pembuka berupa pernyataan kontras dan lompatan waktu, bukan pertanyaan dan tanpa pembuka generik
- [x] Tanpa ciri tulisan AI (tidak ada "bukan X, tapi Y", tidak ada deret tiga kata dipaksakan, tidak ada "Tahukah kamu")
- [x] Tidak mengejek kelompok, profesi, atau daerah
- [x] Tokoh utama bicara singkat (3 kata: "Coba pakai, Nak.") dan terus bertindak di dunianya
- [x] Tiap angka (`07.00`, `2`, `15 TAHUN`) punya properti di layar
- [x] Tiap kalimat bisa digambar dalam `stage-2d` berlapis kedalaman
- [x] Kartu lompatan waktu besar (`15 TAHUN`) hadir di Babak 4
- [x] Kalimat terakhir menggemakan hook dengan hangat, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai batas <= 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (121 kata, estimasi ~55,2 detik termasuk jeda dan buffer akhir 24 frame)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2 — persetujuan pemilik)
- **Date:** 2027-01-01
