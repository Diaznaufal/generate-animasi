# Paradox Reveal Script: Jalan Tol Bali Mandara — Tol di Tengah Laut dengan Jalur Motor dan Sensor Angin

## 1. Narration Parameters
- **Variant:** Kisah Sejarah (`formats/kisah-sejarah.md`, batas durasi maksimal 60 detik sesuai aturan pemilik)
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; bidikan kamera dunia 3D dirancang rinci di Gate 4)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, sesuai kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata via `ffprobe` pada tahap produksi suara)
- **Target Duration:** Maksimal 60 detik (estimasi ~54,8 detik total termasuk buffer penutup 24 frame / ~0,8 detik; <= 1.800 frame @ 30fps)
- **Total Word Budget:** 120–130 kata (maksimal 60 detik termasuk jeda penutup pada ~140 WPM)
- **Actual Word Count:** 126 kata (estimasi ~54,0 detik bicara pada 2,33 kata/detik + 0,8 detik buffer = ~54,8 detik; tetap di bawah 60 detik meski tempo nyata turun hingga ~130 WPM)
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS, tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Pemeriksaan dilakukan lewat penelusuran web ke situs resmi pengelola PT Jasamarga Bali Tol (`jasamargabalitol.co.id`), portal Sekretariat Negara (`setneg.go.id`), jurnal akademis *Jurnal Teknik Sipil Institut Teknologi Padang* (`itp.ac.id`), kantor berita negara (`antaranews.com`), serta arsip liputan media nasional (`kompas.com`, `republika.co.id`, `mongabay.co.id`, `jawapos.com`) pada 2027-01-02. Dokumen gambar kerja struktur lengkap BPJT/kontraktor konsorsium BUMN dan dokumen SOP internal lengkap PT Jasamarga Bali Tol tidak dibaca dalam format PDF primer; batas bukti dicatat pada kolom status.

| Klaim | Sumber | Status / Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Jalan Tol Bali Mandara melintasi perairan Teluk Benoa, Provinsi Bali (menghubungkan Nusa Dua, Bandara Internasional I Gusti Ngurah Rai, dan Pelabuhan Benoa) dengan panjang total 12,7 kilometer (~10 km di atas perairan laut) | (1) Situs resmi pengelola PT Jasamarga Bali Tol (`jasamargabalitol.co.id`); (2) Portal Sekretariat Negara (`setneg.go.id`) & arsip media (`kompas.com`, `jawapos.com`) | **TERVERIFIKASI** — lokasi Teluk Benoa, tiga titik hubung, dan panjang `12,7 km` konsisten lintas pengelola dan dokumen resmi pemerintah | Beat 2 (peta Bali selatan + pin `Teluk Benoa`, label `Nusa Dua · Ngurah Rai · Benoa`, mistar `12,7 km`) |
| Pembangunan dikerjakan konsorsium BUMN Indonesia dalam masa konstruksi efektif 14 bulan (mulai Maret 2012 hingga rampung menjelang KTT APEC) dan diresmikan Presiden Susilo Bambang Yudhoyono pada 23 September 2013 | (1) Portal Sekretariat Negara (`setneg.go.id`) & `jasamargabalitol.co.id`; (2) Arsip liputan (`jawapos.com`, `mongabay.co.id`) | **TERVERIFIKASI** — masa konstruksi `14 bulan` dan tanggal peresmian `23 September 2013` konsisten lintas sumber pemerintah dan media arsip | Beat 2 (papan tahun `2013`), Beat 4 (papan `14 Bulan`), Beat 5 (`Karya Insinyur Indonesia`) |
| Struktur jalan tol berdiri sebagai jalan panggung (*pile slab*) di atas 13.991 tiang pancang beton (*spun pile*) tanpa menimbun perairan Teluk Benoa sehingga arus pasang surut tetap mengalir di kolongnya; tiang di zona laut diberi perawatan pelapisan antikorosi (*waterproofing*, *antifouling*, dan proteksi terhadap air garam) | (1) `jasamargabalitol.co.id` (`13.991 tiang pancang`); (2) Jurnal Teknik Sipil Institut Teknologi Padang — I Gusti Ngurah Putu Dharmayasa dkk. (2023), *Pelapisan (Coating) Sebagai Upaya Perawatan Struktur Pondasi Tiang Pancang di Jalan Tol Bali Mandara* (`itp.ac.id`), & `republika.co.id` | **TERVERIFIKASI** — jumlah `13.991 tiang pancang` (disebut "hampir empat belas ribu" di narasi, ditampilkan eksak `13.991 Tiang` di papan layar) dan proteksi pelapisan korosi air laut terkonfirmasi oleh pengelola serta jurnal teknik sipil | Beat 3 (ancaman timbunan & korosi air garam), Beat 4 (hutan `13.991 Tiang Pancang`, lapisan pelindung antikorosi, analogi rumah panggung pesisir) |
| Jalan Tol Bali Mandara menyediakan jalur khusus sepeda motor terpisah di samping jalur mobil dan memasang alat pengukur kecepatan angin (*anemometer*) berbasis *IoT* di gerbang tol (Nusa Dua, Ngurah Rai, Benoa); peringatan dimulai pada kecepatan angin 40 km/jam, jalur motor ditutup sementara saat angin kencang melampaui ambang aman (tercatat di rentang 40–60 km/jam sesuai pembaruan SOP), dan jalur mobil ikut ditutup bila angin melebihi 80 km/jam | (1) `antaranews.com` & `kompas.com` (mengutip PT Jasamarga Bali Tol); (2) `balipost.com` & `obsessionnews.com` | **TERVERIFIKASI (DENGAN CATATAN RENTANG SOP MOTOR)** — ambang peringatan `40 km/jam` dan penutupan mobil `>80 km/jam` konsisten lintas sumber; karena sebagian rujukan menyebut penutupan motor di `40 km/jam` dan sebagian di `60 km/jam`, narasi menyebut akurat "lewat empat puluh kilometer per jam jalur motor siaga ditutup" agar tidak melampaui bukti | Beat 1 (jalur motor di atas laut & penutupan saat badai), Beat 4 (tiang `Anemometer` dengan skala `40 km/jam` siaga/tutup motor dan `80 km/jam` tutup mobil) |
| Figur pengendara sepeda motor dan pekerja/petugas tol modern (`Person` rig standar `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`) | Ilustrasi proporsi skala manusia modern (~1,7 m) terhadap lebar jalur motor, dinding pembatas beton, tinggi tiang pancang di atas laut, dan palang gerbang tol | **ILUSTRATIF** — tanpa nama, tanpa dialog kutipan, mengenakan perlengkapan berkendara / pakaian kerja Indonesia modern | Pembanding skala di Beat 1, Beat 3, Beat 4, dan Beat 5 |

- **Rekaan / ilustratif (bukan klaim sejarah):**
  - Analogi "seperti rumah panggung pesisir" adalah analogi buatan penulis agar penonton Indonesia langsung membayangkan bagaimana ribuan tiang pancang mengangkat badan tol di atas laut sambil membiarkan arus pasang surut mengalir di kolongnya.
  - Figur pengendara motor, petugas gerbang tol tanpa nama, serta visual panah ombak, partikel garam korosif, dan panah angin laut pada Beat 3–4 adalah ilustrasi edukatif untuk memperjelas ancaman dan mekanisme keselamatan.
- **Dibuang saat cek fakta (tidak masuk narasi):**
  - **Klaim "nol dampak lingkungan pada hutan mangrove":** liputan lingkungan (`mongabay.co.id`) mencatat proyek tetap bersinggungan dengan kawasan Taman Hutan Raya (Tahura) Ngurah Rai selama pengerjaan; dibuang agar narasi tetap jujur dan fokus pada mekanisme tiang pancang yang menjaga aliran arus pasang surut tanpa penimbunan laut.
  - **Klaim mutlak "satu-satunya jalan tol bermotor di dunia" atau "penutupan palang otomatis tanpa petugas":** penutupan jalur dilakukan pengelola dan kepolisian berdasarkan pembacaan sensor *anemometer* *real-time*; narasi menghindari klaim superlatif internasional maupun klaim otomatisasi penuh tanpa petugas.
  - **Singkatan (`BUMN`, `APEC`, `IoT`, `SOP`, `BPJT`, `PUPR`, `HDPE`, `km/jam`) dalam teks suara bersih:** ditempatkan hanya pada kartu properti layar dan deskripsi `UPLOAD.md` agar Edge-TTS mengalir alami dalam bahasa Indonesia.

## 3. Narasi Utuh (Clean TTS Text)

Jalan tol di tengah laut Bali ini justru punya jalur sepeda motor, tapi ditutup begitu sensor angin mendeteksi badai.

Inilah Jalan Tol Bali Mandara di Teluk Benoa, Provinsi Bali. Diresmikan tahun dua ribu tiga belas, panjangnya dua belas koma tujuh kilometer melintasi laut terbuka.

Menimbun teluk dapat menyumbat arus pasang surut. Air garam terus mengikis beton, sementara angin laut kencang bisa menggulingkan pengendara motor.

Rahasianya seperti rumah panggung pesisir. Hampir empat belas ribu tiang beton berlapis antikorosi dipancang dalam empat belas bulan agar arus mengalir. Sensor angin di gerbang berjaga. Lewat empat puluh kilometer per jam jalur motor siaga ditutup, lewat delapan puluh mobil dilarang melintas.

Lebih dari sepuluh tahun, tol atas laut karya insinyur Indonesia ini ramai tiap hari. Berani naik motor di tengah laut?

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [dramatic, grounded] Jalan tol di tengah laut Bali ini justru punya jalur sepeda motor, tapi ditutup begitu sensor angin mendeteksi badai.
NARATOR: [curious, clear] Inilah Jalan Tol Bali Mandara di Teluk Benoa, Provinsi Bali. Diresmikan tahun dua ribu tiga belas, panjangnya dua belas koma tujuh kilometer melintasi laut terbuka.
NARATOR: [tense, steady] Menimbun teluk dapat menyumbat arus pasang surut. Air garam terus mengikis beton, sementara angin laut kencang bisa menggulingkan pengendara motor.
NARATOR: [explanatory, engaged] Rahasianya seperti rumah panggung pesisir. Hampir empat belas ribu tiang beton berlapis antikorosi dipancang dalam empat belas bulan agar arus mengalir. Sensor angin di gerbang berjaga. Lewat empat puluh kilometer per jam jalur motor siaga ditutup, lewat delapan puluh mobil dilarang melintas.
NARATOR: [warm, proud] Lebih dari sepuluh tahun, tol atas laut karya insinyur Indonesia ini ramai tiap hari. Berani naik motor di tengah laut?

## 4. Beat Sheet (Rancangan Awal untuk Panggung `pov-3d`)

| # | Beat | Narasi | Kata | Gambar & framing (`pov-3d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Inversion Hook (0–8,1 dtk) | "Jalan tol di tengah laut Bali ini justru punya jalur sepeda motor, tapi ditutup begitu sensor angin mendeteksi badai." | 19 | Kamera 3D berdiri rendah di dalam jalur khusus sepeda motor sejajar bahu pengendara `Person` (~1,7 m) yang melaju tepat di sebelah pagar beton dan hamparan air laut Teluk Benoa, lalu menggeser ke tiang sensor *anemometer* di tepi tol yang berputar cepat saat angin kencang datang hingga palang jalur motor turun; `CoverBadge` `THE ARCHITALES` tampil sejak frame 0. | Rambu `Jalur Khusus Motor`, tiang `Anemometer`, palang penutup jalur, figur pembanding `1,7 m` | Siang cerah pesisir (`day`) |
| **2** | Skala & Geografi (8,1–18,9 dtk) | "Inilah Jalan Tol Bali Mandara di Teluk Benoa, Provinsi Bali. Diresmikan tahun dua ribu tiga belas, panjangnya dua belas koma tujuh kilometer melintasi laut terbuka." | 25 | Potong ke sudut tiga perempat di pos pantau proyek menghadap meja peta Bali selatan (peta perairan Teluk Benoa dengan jalur Y `Nusa Dua · Ngurah Rai · Benoa` dan pin `Teluk Benoa` dipetakan ke meja via `affineTo`), lalu meluncur keluar ke lanskap 3D jalan tol yang memanjang lurus di atas hamparan laut biru. | Peta Bali selatan + pin `Teluk Benoa`, label `Nusa Dua · Ngurah Rai · Benoa`, papan `23 September 2013`, mistar `12,7 km` | Siang cerah (`day`) |
| **3** | Ancaman (18,9–27,4 dtk) | "Menimbun teluk dapat menyumbat arus pasang surut. Air garam terus mengikis beton, sementara angin laut kencang bisa menggulingkan pengendara motor." | 20 | Potong ke sudut tiga perempat di permukaan air memperlihatkan bayangan tembok timbunan fiktif yang dicoret merah saat air pasang tertahan, lalu mendekat ke tiang beton di garis ombak dengan bintik korosi air garam, sebelum naik ke dek jalur motor saat garis angin kencang menerpa menyamping menggoyangkan pengendara. | Tanda silang `Timbunan Laut`, penanda `Korosi Air Garam`, panah `Angin Laut Kencang` | Gelap tegang (`tension` / `night`) |
| **4** | Rahasia Teknik (27,4–45,4 dtk) | "Rahasianya seperti rumah panggung pesisir. Hampir empat belas ribu tiang beton berlapis antikorosi dipancang dalam empat belas bulan agar arus mengalir. Sensor angin di gerbang berjaga. Lewat empat puluh kilometer per jam jalur motor siaga ditutup, lewat delapan puluh mobil dilarang melintas." | 42 | Kamera 3D menghadap miniatur rumah panggung pesisir di atas air yang ombaknya mengalir lancar di kolong, lalu memotong menukik ke bawah dek Tol Bali Mandara menampilkan hutan `13.991 Tiang Pancang` beton dengan selubung pelindung antikorosi dan papan `14 Bulan` sementara arus pasang mengalir bebas di antaranya; kamera kemudian naik ke gerbang tol menampakkan tiang `Anemometer` dan panel ukur yang jarumnya melampaui `40 km/jam` (lampu siaga & palang motor turun) lalu `80 km/jam` (palang mobil ikut turun). | Peraga `Rumah Panggung Pesisir`, papan `13.991 Tiang Pancang`, label `Lapisan Antikorosi`, papan `14 Bulan`, meteran `Anemometer 40 / 80 km/jam`, kartu sumber kecil (`Jasamarga Bali Tol; Setneg; Jurnal TS ITP`) | Biru analitis (`aha` / `cold`) |
| **5** | Warisan & CTA (45,4–54,8 dtk) | "Lebih dari sepuluh tahun, tol atas laut karya insinyur Indonesia ini ramai tiap hari. Berani naik motor di tengah laut?" | 20 | Kamera 3D berdiri di sisi bentang tol bermandikan cahaya senja keemasan Bali saat barisan pengendara motor melaju tenang di jalur khusus berdampingan dengan mobil di atas ombak berkilau, memunculkan lencana `>10 Tahun · Karya Insinyur Indonesia`, lalu menarik mundur tiga perempat menampakkan siluet utuh tol membelah Teluk Benoa dan menahan gambar payoff hingga akhir buffer penutup. | Lencana `>10 Tahun Beroperasi`, label `Karya Insinyur Indonesia` | Keemasan (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk The Architales; nada utama dijaga tegas dan bercerita untuk sejarah rekayasa).
- **Kalimat terakhir yang menggemakan hook:** "Lebih dari sepuluh tahun, tol atas laut karya insinyur Indonesia ini ramai tiap hari." (ditutup pertanyaan pemantik komentar "Berani naik motor di tengah laut?" yang menggemakan hook sekaligus mengikuti `formats/kisah-sejarah.md`).

## 5. Pronunciation & Phonetic Glossary
- Tidak ada singkatan huruf kapital (`BUMN`, `APEC`, `IoT`, `SOP`, `BPJT`, `PUPR`, `HDPE`) maupun kata serapan asing sulit di teks suara bersih agar Edge-TTS `id-ID-ArdiNeural` mengalir alami; istilah teknis seperti `Anemometer`, `Pile Slab`, dan `km/jam` tampil pada properti layar dan deskripsi `UPLOAD.md`.
- **Catatan caption:** Angka dan tahun ditulis sebagai angka pada caption dan properti layar (`2013`, `12,7 kilometer`, `14.000`, `14 bulan`, `40 km/jam`, `80 km/jam`, `10 tahun`), sedangkan teks TTS menuliskannya sebagai kata (`dua ribu tiga belas`, `dua belas koma tujuh kilometer`, `empat belas ribu`, `empat belas bulan`, `empat puluh kilometer per jam`, `delapan puluh`, `sepuluh tahun`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-sejarah.md`)
- [x] Varian sesuai jenis konten (`kisah-sejarah`, default The Architales, disesuaikan ke batas maksimal 60 detik)
- [x] Topik lolos 5 tes topik
- [x] Fakta, sumber pengelola/pemerintah & jurnal akademis, batas bukti, bagian dibuang, dan bagian ilustratif tercatat
- [x] Kalimat pertama berupa pernyataan membalik asumsi (Inversion Hook), bukan pertanyaan
- [x] Tanpa pembuka ("Halo", "Tahukah kamu"), tanpa pola "bukan X, tapi Y", dan tanpa deret tiga kata dipaksakan
- [x] Rahasia teknik baru terbuka di Beat 4 setelah skala dan ancaman terbangun
- [x] Ada peta lokasi di awal dan nama tempat lengkap disebut sekali ("Teluk Benoa, Provinsi Bali")
- [x] Ada analogi sehari-hari Indonesia ("seperti rumah panggung pesisir")
- [x] Tiap angka (`2013`, `12,7 km`, `13.991 tiang`, `14 bulan`, `40 km/jam`, `80 km/jam`, `>10 tahun`) punya properti di layar dan pembanding skala manusia/motor
- [x] Tiap kalimat bisa digambar dalam ruang 3D (`pov-3d`)
- [x] Penutup berisi warisan hari ini + satu pertanyaan pemantik komentar, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai anggaran 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (126 kata; estimasi ~54,8 detik termasuk buffer penutup)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2)
- **Date:** 2027-01-02
