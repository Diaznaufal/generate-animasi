# Paradox Reveal Script: Kuil Bawah Tanah Tokyo — Aula 59 Pilar Penelan Banjir di Bawah Lapangan Bola

## 1. Narration Parameters
- **Variant:** Kisah Sejarah (`formats/kisah-sejarah.md`, batas durasi maksimal 60 detik sesuai aturan pemilik)
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; bidikan kamera dunia 3D dirancang rinci di Gate 4)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, sesuai kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata via `ffprobe` di tahap produksi suara)
- **Target Duration:** Maksimal 60 detik (estimasi ~54,4 detik total termasuk buffer penutup 24 frame / ~0,8 detik; <= 1.800 frame @ 30fps)
- **Total Word Budget:** 120–132 kata (maksimal 60 detik termasuk jeda penutup pada ~140 WPM)
- **Actual Word Count:** 125 kata (estimasi ~53,6 detik bicara pada 2,33 kata/detik + 0,8 detik buffer = ~54,4 detik; tetap di bawah 60 detik meski tempo nyata turun hingga ~130 WPM)
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS, tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Pemeriksaan dilakukan lewat penelusuran web ke dokumentasi resmi pengelola fasilitas *Edogawa River Office — Ministry of Land, Infrastructure, Transport and Tourism (MLIT)* Jepang (`ktr.mlit.go.jp`), ringkasan lembaga resmi Jepang (`web-japan.org`, `japan.travel`), dokumen publik Pemprov Tokyo (`tokyo.lg.jp`), dan catatan teknis pabrikan pompa/rekayasa sipil (`ebara.com`, penghargaan JSCE) pada 2026-12-29. Dokumen cetak biru perhitungan struktur penuh MLIT tidak dibaca langsung dalam format PDF asli; batas bukti dicatat pada kolom status.

| Klaim | Sumber | Status / Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| *Metropolitan Area Outer Underground Discharge Channel* (populer disebut G-Cans) terletak di Kota Kasukabe, Prefektur Saitama, pinggiran utara Tokyo, Jepang, dan dibangun pada 1993 hingga rampung penuh pada 2006 | (1) Dokumen resmi MLIT Edogawa River Office (`ktr.mlit.go.jp`); (2) Portal resmi pariwisata & pemerintah Jepang (`japan.travel`, `web-japan.org`); (3) Catatan teknis proyek G-Cans | **TERVERIFIKASI** — lokasi Kasukabe (Saitama), status saluran pengendali banjir pinggiran Tokyo, dan penyelesaian penuh tahun 2006 konsisten lintas dokumen resmi pengelola | Beat 2, peta lokasi Jepang + pin `Kasukabe, Saitama` dan papan tahun `2006` |
| Ruang atas di permukaan aula penyeimbang tekanan (*Pressure-Adjusting Water Tank*) dimanfaatkan pemerintah setempat sebagai lapangan sepak bola warga dan taman papan luncur (*skateboard park*), dengan ruang aula berada sekitar 22 meter di bawah permukaan tanah | (1) Dokumentasi resmi MLIT Edogawa River Office (`ktr.mlit.go.jp`); (2) Publikasi informasi fasilitas resmi Jepang (`web-japan.org`) | **TERVERIFIKASI** — keberadaan lapangan sepak bola warga tepat di atas aula dan kedalaman aula ~22 m (berbeda dari kedalaman terowongan ~50 m) terverifikasi langsung di dokumentasi MLIT | Beat 1 (transisi dari lapangan bola ke aula `22 m` di bawah tanah) |
| Aula penyeimbang tekanan berukuran panjang 177 meter, lebar 78 meter, dan tinggi 18 meter, ditopang 59 pilar beton bertulang (masing-masing 7 m × 2 m × 18 m dengan bobot ~500 ton) | (1) Dokumentasi resmi MLIT Edogawa River Office (`ktr.mlit.go.jp`); (2) Ringkasan teknis proyek infrastruktur Jepang (`web-japan.org`, `architecturelab.net`) | **TERVERIFIKASI** — dimensi aula `177 m × 78 m × 18 m`, jumlah `59 pilar`, dan bobot `500 ton` per pilar konsisten di publikasi MLIT dan rujukan teknis | Beat 1 (`59 pilar`, `500 ton`), Beat 2 (mistar `177 m` & kartu `177 × 78 × 18 m`) |
| Sistem memiliki 5 sumur silinder vertikal (*shafts*, kedalaman sekitar 65–70 m, diameter ~32 m) yang dihubungkan terowongan bawah tanah sepanjang 6,3 kilometer di kedalaman sekitar 50 meter untuk menangkap luapan sungai kecil saat hujan deras dan topan | (1) Dokumentasi resmi MLIT (`ktr.mlit.go.jp`); (2) Publikasi resmi `web-japan.org` & `japan.travel` | **TERVERIFIKASI** — jumlah `5 sumur`, panjang terowongan `6,3 km`, dan kedalaman terowongan ~`50 m` konsisten lintas dokumen resmi; angka kedalaman sumur 65–70 m ditampilkan sebagai kartu `~65 m` dan tidak dicampur dengan kedalaman aula `22 m` | Beat 2 (papan `6,3 km`, `50 m`), Beat 4 (diagram 3D `5 Sumur` menuju aula) |
| Saat aula bawah tanah kosong di lingkungan muka air tanah tinggi, tekanan hidrostatik air tanah (*buoyancy / uplift pressure*) mendorong bangunan ke atas; bobot 59 pilar beton masing-masing 500 ton berfungsi sebagai pemberat penahan daya apung sekaligus penyangga atap | (1) Penjelasan teknis MLIT Edogawa River Office (`ktr.mlit.go.jp`); (2) Ringkasan rekayasa geoteknik dan struktur fasilitas G-Cans | **TERVERIFIKASI (PRINSIP REKAYASA)** — fungsi ganda 59 pilar 500 ton sebagai pemberat melawan daya apung air tanah dan penyangga struktur konsisten pada penjelasan teknis pengelola; perhitungan faktor keamanan detail tidak dibaca langsung | Beat 3 (panah tekanan air tanah ke atas), Beat 4 (analogi ember kosong & pemberat pilar `500 ton`) |
| Empat pompa turbin berdaya tinggi (berbasis teknologi turbin gas) di Stasiun Pompa Showa membuang air banjir dari aula ke Sungai Edo hingga debit maksimum 200 meter kubik (200 ton) per detik | (1) Dokumentasi resmi MLIT (`ktr.mlit.go.jp`); (2) Dokumentasi teknis pabrikan pompa Ebara Corporation (`ebara.com`) | **TERVERIFIKASI** — `4 pompa turbin`, pembuangan ke Sungai Edo, dan debit puncak `200 m³/detik` (`200 ton/detik`) konsisten lintas pengelola dan pabrikan pompa | Beat 4 (stasiun pompa `4 Turbin` & penanda `200 ton/detik → Sungai Edo`) |
| Hingga hari ini fasilitas beroperasi aktif setiap musim hujan/topan untuk melindungi cekungan sungai pinggiran utara Tokyo dan dibuka untuk kunjungan edukasi publik saat musim kering | (1) MLIT Edogawa River Office (`ktr.mlit.go.jp`); (2) Laporan evaluasi infrastruktur publik (`tokyo.lg.jp`, `ieei.or.jp`) | **TERVERIFIKASI** — operasi rutin saat topan dan kunjungan edukasi publik saat kering konsisten lintas sumber resmi | Beat 5 (lencana `Aktif Sejak 2006`, kunjungan wisata edukasi saat kering) |
| Figur teknisi pemeriksa dan pengunjung modern di lantai aula (`Person` rig standar `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`) | Ilustrasi proporsi skala manusia modern (~1,7 m) dibandingkan pilar setinggi 18 m (bukan tokoh sejarah bernama) | **ILUSTRATIF** — tanpa nama, tanpa dialog kutipan, pakaian teknisi/pengunjung modern wajar | Pembanding skala ruang `18 m` dan `59 pilar` di Beat 1, Beat 4, dan Beat 5 |

- **Rekaan / ilustratif (bukan klaim sejarah):**
  - Analogi "seperti ember kosong di bak air" adalah analogi buatan penulis untuk menggambarkan gaya angkat air tanah (*buoyancy*) yang mendorong ruang beton kosong ke atas jika tidak diberi pemberat.
  - Figur teknisi dan pengunjung tanpa nama serta simulasi panah tekanan air tanah pada Beat 3 adalah ilustrasi edukatif untuk skala ruang dan mekanika fluida.
- **Dibuang saat cek fakta (tidak masuk narasi):**
  - **Mencampur kedalaman terowongan `50 m` dengan kedalaman aula `22 m`:** hasil verifikasi MLIT menunjukkan aula 59 pilar berada `22 m` di bawah lapangan bola, sedangkan terowongan penghubung `6,3 km` berada di kedalaman `50 m`; keduanya dipisah jelas pada narasi dan properti layar agar tidak keliru.
  - **Klaim superlatif "terbesar di dunia":** banyak disebut media populer, tetapi tidak dicatat lewat lembaga rekor resmi yang disebut di narasi; dibuang sesuai aturan `channel-profiles/the-architales.md`.
  - **Angka tunggal "mengurangi banjir 90%" atau "148 miliar yen":** angka bergantung pada periode evaluasi dan simulasi hujan pembanding tertentu; dibuang dari narasi agar setiap klaim tetap ketat dan tidak melebihi kekuatan bukti.
  - **Singkatan `MLIT`, `JSCE`, dan sebutan `G-Cans` dalam narasi suara:** ditempatkan hanya pada kartu sumber/properti layar dan deskripsi `UPLOAD.md` agar narasi TTS mengalir alami dalam bahasa Indonesia.

## 3. Narasi Utuh (Clean TTS Text)

Di bawah lapangan bola pinggiran Tokyo, tersembunyi aula beton bertiang lima puluh sembilan pilar seberat lima ratus ton.

Inilah saluran banjir di Kota Kasukabe, Prefektur Saitama, rampung tahun dua ribu enam. Aulanya sepanjang seratus tujuh puluh tujuh meter, terhubung terowongan enam koma tiga kilometer.

Saat topan datang, luapan sungai mengancam permukiman sekitar. Saat aula kosong, tekanan air tanah bisa mendorong ruangan beton terangkat.

Rahasianya pada alur dan bobotnya. Lima sumur raksasa mengalirkan banjir ke aula peredam, lalu empat pompa turbin membuang dua ratus ton per detik ke Sungai Edo. Seperti ember kosong di bak air, deretan pilar itu menjadi pemberat melawan daya apung.

Hingga kini, aula ini aktif setiap musim topan dan terbuka untuk kunjungan saat kering. Kota mana lagi yang butuh bangunan seperti ini?

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [dramatic, grounded] Di bawah lapangan bola pinggiran Tokyo, tersembunyi aula beton bertiang lima puluh sembilan pilar seberat lima ratus ton.
NARATOR: [curious, clear] Inilah saluran banjir di Kota Kasukabe, Prefektur Saitama, rampung tahun dua ribu enam. Aulanya sepanjang seratus tujuh puluh tujuh meter, terhubung terowongan enam koma tiga kilometer.
NARATOR: [tense, steady] Saat topan datang, luapan sungai mengancam permukiman sekitar. Saat aula kosong, tekanan air tanah bisa mendorong ruangan beton terangkat.
NARATOR: [explanatory, engaged] Rahasianya pada alur dan bobotnya. Lima sumur raksasa mengalirkan banjir ke aula peredam, lalu empat pompa turbin membuang dua ratus ton per detik ke Sungai Edo. Seperti ember kosong di bak air, deretan pilar itu menjadi pemberat melawan daya apung.
NARATOR: [warm, proud] Hingga kini, aula ini aktif setiap musim topan dan terbuka untuk kunjungan saat kering. Kota mana lagi yang butuh bangunan seperti ini?

## 4. Beat Sheet (Rancangan Awal untuk Panggung `pov-3d`)

| # | Beat | Narasi | Kata | Gambar & framing (`pov-3d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Inversion Hook (0–7,7 dtk) | "Di bawah lapangan bola pinggiran Tokyo, tersembunyi aula beton bertiang lima puluh sembilan pilar seberat lima ratus ton." | 18 | Dibuka dari sudut tiga perempat rendah di lapangan sepak bola hijau pinggiran Tokyo, lalu potong turun menembus tanah ke dalam aula beton 3D: kamera berdiri rendah di belakang figur teknisi `Person` (~1,7 m) menengadah moderat (<= 60 derajat) ke lorong deretan 59 pilar beton raksasa setinggi `18 m` yang menjulang ke langit-langit; `CoverBadge` `THE ARCHITALES` tampil sejak frame 0. | Mistar kedalaman `22 m` dari lapangan bola, pelat beton `59 Pilar · 500 Ton/Pilar`, figur pembanding `1,7 m` | Siang hangat (`day`) ke dingin-monumental (`cold`) |
| **2** | Skala & Geografi (7,7–18,9 dtk) | "Inilah saluran banjir di Kota Kasukabe, Prefektur Saitama, rampung tahun dua ribu enam. Aulanya sepanjang seratus tujuh puluh tujuh meter, terhubung terowongan enam koma tiga kilometer." | 26 | Potong ke sudut tiga perempat di ruang kendali menghadap meja peta Jepang/Tokyo (peta dan pin `Kasukabe, Saitama` dipetakan ke permukaan meja via `affineTo`), lalu meluncur menyamping di dalam aula 3D memperlihatkan mistar bentang `177 m` dan pintu lorong terowongan `6,3 km` di kedalaman `50 m`. | Peta Jepang + pin `Kasukabe, Saitama`, papan tahun `2006`, kartu dimensi `177 × 78 × 18 m`, label terowongan `6,3 km · -50 m` | Terang-teknis (`day`) |
| **3** | Ancaman (18,9–27,0 dtk) | "Saat topan datang, luapan sungai mengancam permukiman sekitar. Saat aula kosong, tekanan air tanah bisa mendorong ruangan beton terangkat." | 19 | Potong ke sudut tiga perempat tepi sungai saat hujan topan deras menaikkan air mendekati tanggul rumah warga, lalu potong ke irisan ruang bawah tanah 3D ketika aula kosong tampak bergetar didorong panah merah tekanan air tanah dari bawah lantai beton. | Papan status `Topan · Sungai Meluap`, panah gaya `Tekanan Air Tanah (Uplift)` | Gelap tegang (`tension` / `night`) |
| **4** | Rahasia Teknik (27,0–44,2 dtk) | "Rahasianya pada alur dan bobotnya. Lima sumur raksasa mengalirkan banjir ke aula peredam, lalu empat pompa turbin membuang dua ratus ton per detik ke Sungai Edo. Seperti ember kosong di bak air, deretan pilar itu menjadi pemberat melawan daya apung." | 40 | Kamera 3D meluncur di sepanjang miniatur potong-lintang 3D jaringan `5` sumur silinder (`~65 m`) yang menyalurkan arus banjir masuk ke aula peredam, lalu bergeser ke ruang mesin dengan `4` pompa turbin menyemburkan air `200 ton/detik` ke Sungai Edo; potong ke meja peraga 3D analogi ember kosong ditekan di bak air dengan pemberat batu, lalu menyatu kembali ke barisan pilar beton `500 ton` yang menyala menahan panah gaya apung dari bawah lantai. | Label `5 Sumur (~65 m)`, `4 Pompa Turbin`, angka `200 ton/detik → Sungai Edo`, peraga `Ember & Pemberat`, label `59 × 500 Ton = Pemberat`, kartu sumber kecil (`MLIT Edogawa; Ebara`) | Biru analitis (`aha` / `cold`) |
| **5** | Warisan & CTA (44,2–54,4 dtk) | "Hingga kini, aula ini aktif setiap musim topan dan terbuka untuk kunjungan saat kering. Kota mana lagi yang butuh bangunan seperti ini?" | 22 | Kamera 3D berdiri di ujung jalur kunjungan di dalam aula kering yang diterangi cahaya hangat keemasan dari pintu akses atas, mengikuti sekelompok kecil figur pengunjung `Person` yang tampak mungil di antara barisan pilar raksasa, lalu menarik mundur tiga perempat memperlihatkan kemegahan aula dan menahan gambar payoff hingga akhir buffer penutup. | Lencana `Aktif Sejak 2006`, papan `Kunjungan Edukasi · Musim Kering` | Keemasan (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk The Architales; nada utama dijaga tegas dan bercerita untuk sejarah rekayasa).
- **Kalimat terakhir yang menggemakan hook:** "Hingga kini, aula ini aktif setiap musim topan dan terbuka untuk kunjungan saat kering." (ditutup pertanyaan pemantik komentar "Kota mana lagi yang butuh bangunan seperti ini?" sesuai `formats/kisah-sejarah.md`).

## 5. Pronunciation & Phonetic Glossary
- Tidak ada singkatan kapital (`MLIT`, `JSCE`, `G-Cans`) dalam teks suara bersih agar Edge-TTS `id-ID-ArdiNeural` melafalkan seluruh kalimat secara alami dalam bahasa Indonesia.
- **Catatan caption:** Angka dan tahun ditulis sebagai angka pada caption dan properti layar (`59 pilar`, `500 ton`, `2006`, `177 meter`, `6,3 kilometer`, `5 sumur`, `4 pompa`, `200 ton`), sedangkan teks TTS menuliskannya sebagai kata (`lima puluh sembilan pilar`, `lima ratus ton`, `dua ribu enam`, `seratus tujuh puluh tujuh meter`, `enam koma tiga kilometer`, `lima sumur`, `empat pompa`, `dua ratus ton`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-sejarah.md`)
- [x] Varian sesuai jenis konten (`kisah-sejarah`, default The Architales, disesuaikan ke batas maksimal 60 detik)
- [x] Topik lolos 5 tes topik
- [x] Fakta, sumber primer/institusi, batas bukti, bagian dibuang, dan bagian ilustratif tercatat
- [x] Kalimat pertama berupa pernyataan membalik asumsi (Inversion Hook), bukan pertanyaan
- [x] Tanpa pembuka ("Halo", "Tahukah kamu"), tanpa pola "bukan X, tapi Y", dan tanpa deret tiga kata dipaksakan
- [x] Rahasia teknik baru terbuka di Beat 4 setelah skala dan ancaman terbangun
- [x] Ada peta lokasi di awal dan nama tempat lengkap disebut sekali ("Kota Kasukabe, Prefektur Saitama")
- [x] Ada analogi sehari-hari Indonesia ("seperti ember kosong di bak air")
- [x] Tiap angka (`22 m`, `59 pilar`, `500 ton`, `2006`, `177 m`, `6,3 km`, `50 m`, `5 sumur`, `4 pompa`, `200 ton/detik`) punya properti di layar dan pembanding skala manusia
- [x] Tiap kalimat bisa digambar dalam ruang 3D (`pov-3d`)
- [x] Penutup berisi warisan hari ini + satu pertanyaan pemantik komentar, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai anggaran 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (125 kata; estimasi ~54,4 detik termasuk buffer penutup)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2)
- **Date:** 2026-12-29
