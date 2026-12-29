# Paradox Reveal Script: Fondasi Cakar Ayam Prof. Sedyatmo — Pipa Pendek Penopang Landasan Pesawat di Atas Rawa

## 1. Narration Parameters
- **Variant:** Kisah Sejarah (`formats/kisah-sejarah.md`, batas durasi maksimal 60 detik sesuai aturan pemilik)
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; bidikan kamera dunia 3D dirancang rinci di Gate 4)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, sesuai kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata via `ffprobe` di tahap produksi suara)
- **Target Duration:** Maksimal 60 detik (estimasi ~54,9 detik total termasuk buffer penutup 24 frame / ~0,8 detik; <= 1.800 frame @ 30fps)
- **Total Word Budget:** 120–132 kata (maksimal 60 detik termasuk jeda penutup pada ~140 WPM)
- **Actual Word Count:** 126 kata lisan / 125 token (estimasi ~54,1 detik bicara pada 2,33 kata/detik + 0,8 detik buffer = ~54,9 detik; tetap di bawah 60 detik meski tempo nyata turun hingga ~130 WPM)
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS, tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Pemeriksaan dilakukan lewat penelusuran web ke repositori dan publikasi akademis universitas (`ugm.ac.id`, `itb.ac.id`, `unila.ac.id`, `uir.ac.id`, `uma.ac.id`), portal pemerintah daerah (`jogjaprov.go.id`), dokumentasi hak kekayaan intelektual (`ambadar.com`), dan media nasional (`kompas.com`, `detik.com`) pada 2026-12-29. Dokumen cetak biru asli proyek Ancol 1961 dan daftar lengkap seluruh berkas sertifikat paten internasional tidak dibaca langsung dalam format PDF primer; batas bukti dicatat pada kolom status.

| Klaim | Sumber | Status / Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Fondasi Cakar Ayam diciptakan oleh Prof. Dr. Ir. R. M. Sedijatmo (juga dieja Sedyatmo) pada tahun 1961 saat bertugas di PLN untuk membangun 7 menara listrik tegangan tinggi (SUTT) di kawasan rawa berlumpur Ancol, Jakarta Utara, demi menyalurkan listrik dari Tanjung Priok ke Senayan menjelang Asian Games IV 1962 | (1) Repositori & publikasi akademis (`ugm.ac.id`, `itb.ac.id`, `uir.ac.id`, `uma.ac.id`); (2) Portal Pemerintah DIY (`jogjaprov.go.id`); (3) Catatan sejarah paten teknik (`ambadar.com`) | **TERVERIFIKASI** — penemu Prof. Sedijatmo/Sedyatmo, tahun 1961, lokasi rawa Ancol Jakarta Utara, serta proyek 7 menara SUTT menjelang Asian Games 1962 konsisten lintas repositori universitas dan portal pemerintah | Beat 2, peta Jakarta Utara + pin `Ancol, Jakarta Utara`, papan tahun `1961`, dan kartu `7 Menara Listrik` |
| Metode fondasi konvensional di tanah rawa lunak Ancol berjalan sangat lambat dan rawan ambles: baru 2 menara yang selesai dibangun dengan susah payah, sementara 5 menara tersisa mendesak dirampungkan sebelum tenggat Asian Games 1962 | (1) Publikasi akademis (`uma.ac.id`, `uir.ac.id`); (2) Catatan sejarah HKI & teknik sipil (`ambadar.com`) | **TERVERIFIKASI (SEKUNDER KONSISTEN)** — kendala tanah lunak, keterlambatan fondasi biasa, dan 5 dari 7 menara tersisa konsisten lintas sumber teknik sipil; catatan harian proyek PLN 1961 belum dibaca langsung | Beat 3, papan `5 Menara Tersisa` dan simulasi fondasi konvensional ambles di lumpur |
| Sistem Cakar Ayam terinspirasi akar serabut pohon kelapa yang tetap tegak di tanah lunak/berpasir; konstruksinya terdiri dari pelat beton bertulang tipis (sekitar 10–20 cm, mencapai ~20 cm untuk landasan pesawat) yang dicor menyatu (monolit) dengan pipa-pipa beton vertikal pendek (diameter ~1,2 m, tebal dinding ~7–8 cm, panjang ~1,5–2,5 m, jarak antar-sumbu ~2–2,5 m) | (1) Literatur teknik sipil & repositori kampus (`unila.ac.id`, `ugm.ac.id`, `clapeyronmedia.com`); (2) Portal Pemda DIY (`jogjaprov.go.id`) | **TERVERIFIKASI** — dimensi standar pelat `10–20 cm`, diameter pipa `1,2 m`, kedalaman `~2 m` (`1,5–2,5 m`), dan inspirasi pohon kelapa konsisten lintas publikasi teknik sipil; di narasi dipakai rentang aman `10–20 cm`, lebar pipa `1,2 m`, dan kedalaman `2 m` | Beat 1 (`2 m`), Beat 4 (irisan 3D pelat `10–20 cm`, pipa `1,2 m`, dan analogi pohon kelapa) |
| Mekanisme geoteknik: saat beban berat menekan pelat tipis dari atas dan membuatnya cenderung melengkung, pipa-pipa beton vertikal di bawahnya tertahan oleh tekanan tanah pasif (*passive lateral earth pressure*) lumpur di sekelilingnya sehingga pelat dan massa tanah bekerja sebagai sistem kaku yang menyebarkan beban merata di tanah lunak | (1) Literatur rekayasa geoteknik & penelitian Cakar Ayam UGM (`ugm.ac.id`, `unila.ac.id`, `uir.ac.id`); (2) Ringkasan teknis `binus.ac.id` & `jogjaprov.go.id` | **TERVERIFIKASI (PRINSIP REKAYASA)** — peran tekanan tanah pasif di sekitar pipa dalam mengakukan pelat tipis adalah prinsip geoteknik utama Cakar Ayam yang diakui akademisi teknik sipil Indonesia | Beat 4, panah `Tekanan Tanah Pasif` yang mengunci pipa dari kedua sisi |
| Sistem Fondasi Cakar Ayam diterapkan pada landasan pacu (*runway*), jalur taksi (*taxiway*), dan pelataran pesawat (*apron*) Bandara Internasional Soekarno-Hatta di bekas rawa Cengkareng serta jalan akses bandara yang dinamai Jalan Tol Prof. Dr. Ir. Sedyatmo | (1) Publikasi kampus (`itb.ac.id`, `ugm.ac.id`); (2) Portal pemerintah (`jogjaprov.go.id`) & laporan media nasional (`kompas.com`) | **TERVERIFIKASI** — penerapan pada perkerasan landasan Bandara Soekarno-Hatta dan penamaan Jalan Tol Prof. Dr. Ir. Sedyatmo konsisten lintas sumber resmi dan akademis | Beat 1 (landasan Soekarno-Hatta di bekas rawa Cengkareng), Beat 5 (lencana `Bandara Soekarno-Hatta` & rambu `Tol Prof. Sedyatmo`) |
| Sistem Cakar Ayam memperoleh perlindungan paten di Indonesia dan berbagai negara industri (tercatat di antaranya Amerika Serikat, Inggris, Jerman, Prancis, Belanda, Italia, dan Kanada) | (1) Publikasi kampus (`binus.ac.id`, `ugm.ac.id`); (2) Portal Pemda (`jogjaprov.go.id`) & catatan HKI (`ambadar.com`) | **TERVERIFIKASI (TANPA ANGKA TUNGGAL)** — paten di sejumlah negara besar terverifikasi konsisten; angka populer "40 negara" belum diverifikasi terhadap daftar nomor paten primer sehingga narasi menyebut "berbagai negara" | Beat 5, kartu `Paten Internasional · AS, Inggris, Jerman, Prancis` |
| Figur insinyur dan teknisi pembanding skala di rawa Ancol dan tepi landasan bandara (`Person` rig standar `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`) | Ilustrasi proporsi skala manusia (~1,7 m) terhadap menara listrik, pipa `2 m`, dan pesawat (bukan karikatur wajah Prof. Sedyatmo) | **ILUSTRATIF** — tanpa nama, tanpa dialog kutipan, dan tanpa karikatur tokoh nyata | Pembanding skala di Beat 1, Beat 3, Beat 4, dan Beat 5 |

- **Rekaan / ilustratif (bukan klaim sejarah):**
  - Figur teknisi dan insinyur tanpa nama serta panah gaya beban dan tekanan tanah pasif pada Beat 3–4 adalah ilustrasi edukatif untuk memperjelas skala dan mekanika geoteknik.
  - Analogi "meniru akar pohon kelapa di tanah lunak" berpijak pada kisah inspirasi yang luas dicatat di literatur teknik sipil Indonesia sekaligus menjadi analogi sehari-hari yang langsung dipahami penonton Indonesia.
- **Dibuang saat cek fakta (tidak masuk narasi):**
  - **Angka tunggal "40 negara" pemegang paten:** sering dikutip di artikel populer, tetapi daftar sertifikat primer lengkap belum diperiksa langsung; dibuang dan diganti frasa akurat "berbagai negara".
  - **Angka tunggal jumlah pipa ("200.000 pipa") di Bandara Soekarno-Hatta:** tidak ditemukan sumber primer konsisten pada penelusuran ini; dibuang dari narasi agar tidak melebihi bukti.
  - **Detail modifikasi lanjutan CAM pipa baja galvanis (UGM):** terverifikasi, namun tidak dimasukkan ke narasi utama agar durasi tetap fokus pada sistem asli 1961 dan aman di bawah 60 detik (dapat dicantumkan singkat pada deskripsi `UPLOAD.md`).
  - **Singkatan instansi dan istilah (`PLN`, `SUTT`, `PLTU`, `UGM`, `ITB`, `CAM`) dalam narasi suara:** tidak dipakai dalam teks TTS agar pengucapan bahasa Indonesia mengalir alami.

## 3. Narasi Utuh (Clean TTS Text)

Di atas bekas rawa Cengkareng, landasan pesawat ratusan ton bertumpu pada pelat beton tipis dan pipa pendek dua meter.

Inilah Fondasi Cakar Ayam buatan Insinyur Sedyatmo di kawasan Ancol, Jakarta Utara. Sistem ini lahir tahun sembilan belas enam puluh satu untuk tujuh menara listrik.

Tanah rawa Ancol terlalu lembek. Fondasi biasa berjalan lambat dan rawan ambles, padahal lima menara tersisa dikejar waktu.

Rahasianya meniru akar pohon kelapa di tanah lunak. Pelat beton sepuluh hingga dua puluh sentimeter dicor menyatu dengan pipa selebar satu koma dua meter. Saat beban menekan, tekanan lumpur sekitar pipa mengunci pelat tetap kaku menyebar beban.

Kini cakar ayam menopang landasan Bandara Soekarno-Hatta dan dipatenkan di berbagai negara. Nama Sedyatmo diabadikan menjadi jalan tol bandara. Rekayasa Indonesia mana lagi yang ingin dibedah?

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [dramatic, grounded] Di atas bekas rawa Cengkareng, landasan pesawat ratusan ton bertumpu pada pelat beton tipis dan pipa pendek dua meter.
NARATOR: [curious, clear] Inilah Fondasi Cakar Ayam buatan Insinyur Sedyatmo di kawasan Ancol, Jakarta Utara. Sistem ini lahir tahun sembilan belas enam puluh satu untuk tujuh menara listrik.
NARATOR: [tense, steady] Tanah rawa Ancol terlalu lembek. Fondasi biasa berjalan lambat dan rawan ambles, padahal lima menara tersisa dikejar waktu.
NARATOR: [explanatory, engaged] Rahasianya meniru akar pohon kelapa di tanah lunak. Pelat beton sepuluh hingga dua puluh sentimeter dicor menyatu dengan pipa selebar satu koma dua meter. Saat beban menekan, tekanan lumpur sekitar pipa mengunci pelat tetap kaku menyebar beban.
NARATOR: [warm, proud] Kini cakar ayam menopang landasan Bandara Soekarno-Hatta dan dipatenkan di berbagai negara. Nama Sedyatmo diabadikan menjadi jalan tol bandara. Rekayasa Indonesia mana lagi yang ingin dibedah?

## 4. Beat Sheet (Rancangan Awal untuk Panggung `pov-3d`)

| # | Beat | Narasi | Kata | Gambar & framing (`pov-3d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Inversion Hook (0–8,2 dtk) | "Di atas bekas rawa Cengkareng, landasan pesawat ratusan ton bertumpu pada pelat beton tipis dan pipa pendek dua meter." | 19 | Kamera 3D berdiri rendah di tepi landasan Bandara Soekarno-Hatta sejajar bahu figur teknisi `Person` (~1,7 m) saat pesawat berbadan lebar meluncur mendarat di atas aspal, lalu memotong turun ke ruang irisan bawah tanah 3D (sudut tiga perempat) memperlihatkan pelat beton tipis dan barisan pipa pendek sedalam `2 m` mencengkeram lapisan lumpur gelap; `CoverBadge` `THE ARCHITALES` tampil sejak frame 0. | Kartu `Pesawat Ratusan Ton`, mistar kedalaman `2 m`, label `Pelat Tipis & Pipa Pendek` | Siang hangat (`day`) ke dingin bawah tanah (`cold`) |
| **2** | Skala & Geografi (8,2–18,9 dtk) | "Inilah Fondasi Cakar Ayam buatan Insinyur Sedyatmo di kawasan Ancol, Jakarta Utara. Sistem ini lahir tahun sembilan belas enam puluh satu untuk tujuh menara listrik." | 25 | Potong ke sudut tiga perempat di ruang gambar proyek menghadap meja peta kayu Jakarta Utara–Cengkareng (peta dan pin `Ancol, Jakarta Utara` dipetakan ke permukaan meja via `affineTo`), lalu meluncur ke lanskap rawa Ancol 3D memperlihatkan jajaran `7` menara rangka baja listrik tegangan tinggi menjulang dari permukaan tanah lembek. | Peta Jakarta Utara + pin `Ancol, Jakarta Utara`, kartu nama `Prof. Dr. Ir. Sedyatmo`, papan tahun `1961`, penghitung `7 Menara Listrik` | Siang hangat (`day`) |
| **3** | Ancaman (18,9–26,6 dtk) | "Tanah rawa Ancol terlalu lembek. Fondasi biasa berjalan lambat dan rawan ambles, padahal lima menara tersisa dikejar waktu." | 18 | Potong ke sudut tiga perempat dekat kaki menara di rawa Ancol yang mendung dan becek: fondasi konvensional tanpa pipa cakar tampak miring dan amblas ke dalam lumpur saat panah beban menekan dari atas, sementara papan jadwal proyek menyala menunjukkan `5` menara yang belum berdiri di kejauhan. | Papan status `Tanah Rawa Lunak`, tanda miring `Rawan Ambles`, penghitung `5 Menara Tersisa` | Gelap tegang (`tension` / `night`) |
| **4** | Rahasia Teknik (26,6–42,5 dtk) | "Rahasianya meniru akar pohon kelapa di tanah lunak. Pelat beton sepuluh hingga dua puluh sentimeter dicor menyatu dengan pipa selebar satu koma dua meter. Saat beban menekan, tekanan lumpur sekitar pipa mengunci pelat tetap kaku menyebar beban." | 37 | Kamera 3D berdiri di tepi tanah rawa memperlihatkan pohon kelapa tinggi diterpa angin dengan irisan serabut akarnya yang mencengkeram tanah, lalu meluncur menyamping masuk ke model irisan 3D Fondasi Cakar Ayam: pelat beton `10–20 cm` dicor monolit dengan pipa vertikal berdiameter `1,2 m`; saat panah beban turun dari atas, panah horizontal tekanan tanah pasif menyala dari kedua sisi lumpur mengunci pipa sehingga pelat tetap datar dan menyebarkan gaya merata. | Model `Akar Pohon Kelapa`, mistar tebal `10–20 cm`, diameter `1,2 m`, panah `Tekanan Tanah Pasif`, kartu sumber kecil (`UGM; ITB; Unila; Pemda DIY`) | Biru analitis (`aha` / `cold`) |
| **5** | Warisan & CTA (42,5–54,9 dtk) | "Kini cakar ayam menopang landasan Bandara Soekarno-Hatta dan dipatenkan di berbagai negara. Nama Sedyatmo diabadikan menjadi jalan tol bandara. Rekayasa Indonesia mana lagi yang ingin dibedah?" | 27 | Kamera 3D berdiri di ujung jalur landasan Bandara Soekarno-Hatta bermandikan cahaya senja keemasan saat pesawat melintas gagah di dekat figur teknisi `Person`, lalu menggeser ke papan gerbang `Jalan Tol Prof. Dr. Ir. Sedyatmo` dan lencana paten internasional sebelum menarik mundur tiga perempat menahan gambar payoff hingga akhir buffer penutup. | Lencana `Bandara Soekarno-Hatta`, kartu `Paten Berbagai Negara`, rambu `Tol Prof. Sedyatmo` | Keemasan (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk The Architales; nada utama dijaga tegas dan bercerita untuk sejarah rekayasa).
- **Kalimat terakhir yang menggemakan hook:** "Kini cakar ayam menopang landasan Bandara Soekarno-Hatta dan dipatenkan di berbagai negara. Nama Sedyatmo diabadikan menjadi jalan tol bandara." (ditutup pertanyaan pemantik komentar "Rekayasa Indonesia mana lagi yang ingin dibedah?" sesuai `formats/kisah-sejarah.md`).

## 5. Pronunciation & Phonetic Glossary
- Ejaan modern `Sedyatmo` dipakai pada teks suara bersih (sebagai pengganti ejaan lama `Sedijatmo`) agar Edge-TTS `id-ID-ArdiNeural` melafalkan bunyi `ya` secara tepat, bukan `ja`. Pada kartu sumber dan deskripsi `UPLOAD.md`, ejaan historis `Sedijatmo` juga dapat dicantumkan.
- Tidak ada singkatan huruf kapital (`PLN`, `SUTT`, `PLTU`, `UGM`, `ITB`, `CAM`) dalam teks suara bersih agar narasi mengalir alami dalam bahasa Indonesia.
- **Catatan caption:** Angka dan tahun ditulis sebagai angka pada caption dan properti layar (`2 meter`, `1961`, `7 menara`, `5 menara`, `10–20 cm`, `1,2 meter`), sedangkan teks TTS menuliskannya sebagai kata (`dua meter`, `sembilan belas enam puluh satu`, `tujuh menara`, `lima menara`, `sepuluh hingga dua puluh sentimeter`, `satu koma dua meter`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-sejarah.md`)
- [x] Varian sesuai jenis konten (`kisah-sejarah`, default The Architales, disesuaikan ke batas maksimal 60 detik)
- [x] Topik lolos 5 tes topik
- [x] Fakta, sumber akademis/institusi, batas bukti, bagian dibuang, dan bagian ilustratif tercatat
- [x] Kalimat pertama berupa pernyataan membalik asumsi (Inversion Hook), bukan pertanyaan
- [x] Tanpa pembuka ("Halo", "Tahukah kamu"), tanpa pola "bukan X, tapi Y", dan tanpa deret tiga kata dipaksakan
- [x] Rahasia teknik baru terbuka di Beat 4 setelah skala dan ancaman terbangun
- [x] Ada peta lokasi di awal dan nama tempat lengkap disebut sekali ("kawasan Ancol, Jakarta Utara")
- [x] Ada analogi sehari-hari Indonesia ("meniru akar pohon kelapa di tanah lunak")
- [x] Tiap angka (`2 m`, `1961`, `7 menara`, `5 menara`, `10–20 cm`, `1,2 m`) punya properti di layar dan pembanding skala manusia/pesawat
- [x] Tiap kalimat bisa digambar dalam ruang 3D (`pov-3d`)
- [x] Penutup berisi warisan hari ini + satu pertanyaan pemantik komentar, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai anggaran 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (126 kata lisan; estimasi ~54,9 detik termasuk buffer penutup)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2)
- **Date:** 2026-12-29
