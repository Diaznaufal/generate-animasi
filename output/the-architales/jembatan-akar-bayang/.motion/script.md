# Paradox Reveal Script: Jembatan Akar Bayang — Jembatan Akar Beringin Hidup yang Makin Tebal Seiring Waktu

## 1. Narration Parameters
- **Variant:** Kisah Sejarah (`formats/kisah-sejarah.md`, batas durasi maksimal 60 detik sesuai aturan pemilik)
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; bidikan kamera dunia 3D dirancang rinci di Gate 4)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, sesuai kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata via `ffprobe` di tahap produksi suara)
- **Target Duration:** Maksimal 60 detik (estimasi ~53,9 detik total termasuk buffer penutup 24 frame / ~0,8 detik; <= 1.800 frame @ 30fps)
- **Total Word Budget:** 120–130 kata (maksimal 60 detik termasuk jeda penutup pada ~140 WPM)
- **Actual Word Count:** 124 kata (estimasi ~53,1 detik bicara pada 2,33 kata/detik + 0,8 detik buffer = ~53,9 detik; tetap di bawah 60 detik meski tempo nyata turun hingga ~130 WPM)
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS, tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Pemeriksaan dilakukan lewat penelusuran web ke portal resmi Pemerintah Kabupaten Pesisir Selatan (`pesisirselatankab.go.id`), indeks publikasi perguruan tinggi (`kemdiktisaintek.go.id`), jurnal ilmiah botani dan arsitektur hidup (*Scientific Reports* 2019 oleh Ludwig, Middleton, Gallenmüller, Rogers, dan Speck; studi biomekanika penyatuan *Ficus benjamina* di ResearchGate), arsip berita nasional (`antaranews.com`, `republika.co.id`, `detik.com`), serta rujukan etnografi busana Minangkabau (Museum Adityawarman Padang dan kajian sejarah busana Dr. Suryadi, Universiteit Leiden) pada 2026-12-31. Dokumen pencatatan cagar budaya primer BPK Sumatera Barat dan pengukuran mekanis langsung pada akar Batang Bayang tidak dibaca dalam format PDF primer; batas bukti dicatat pada kolom status.

| Klaim | Sumber | Status / Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Jembatan Akar Bayang (*Titian Aka*) melintasi Sungai Batang Bayang di Nagari Puluik-Puluik–Lubuk Silau, Kecamatan Bayang Utara, Kabupaten Pesisir Selatan, Sumatera Barat; panjang sekitar 25–30 meter (catatan resmi Pemkab ~25 m), lebar 1–1,5 meter, dan tinggi sekitar 10 meter di atas air | (1) Portal resmi Pemerintah Kabupaten Pesisir Selatan (`pesisirselatankab.go.id`); (2) Publikasi kajian wisata/warisan di portal perguruan tinggi (`kemdiktisaintek.go.id`) & arsip berita (`detik.com`) | **TERVERIFIKASI (RENTANG PANJANG)** — lokasi, nama lokal *Titian Aka*, lebar `1–1,5 m`, dan tinggi `~10 m` konsisten; panjang tercatat `25 m` di Pemkab dan `25–30 m` di sumber lain sehingga narasi memakai frasa aman "sekitar dua puluh lima meter" | Beat 1, Beat 2 (peta Sumatera Barat + pin `Bayang Utara, Pesisir Selatan`, mistar `~25 m`, tinggi `~10 m`, pembanding figur `1,7 m`) |
| Menurut catatan setempat, jembatan ini dirintis tokoh masyarakat/ulama Pakiah Sokan sejak sekitar tahun 1890 dengan melilitkan akar dua pohon beringin/jawi-jawi (*Ficus benjamina*) dari kedua tebing pada bilah bambu agar warga dan anak mengaji dapat menyeberang dengan aman, lalu mulai dipakai sekitar tahun 1916 (~26 tahun) | (1) Portal resmi Pemerintah Kabupaten Pesisir Selatan (`pesisirselatankab.go.id`); (2) Arsip media nasional (`detik.com`) & kajian ekowisata (`kemdiktisaintek.go.id`) | **TERVERIFIKASI (TRADISI & CATATAN SETEMPAT)** — nama Pakiah Sokan, tahun rintisan `~1890`, lama perajutan `~26 tahun`, dan mulai dipakai `1916` konsisten lintas dokumentasi resmi daerah; karena berasal dari catatan lokal tanpa akta kolonial primer, narasi memberi penanda "Menurut catatan setempat" | Beat 3 (papan `~1890`, banjir menyapu titian bambu), Beat 4 (kartu nama `Pakiah Sokan`, penanda `1890–1916 · 26 Tahun`) |
| Akar udara spesies beringin (*Ficus*, termasuk *Ficus elastica* dan *Ficus benjamina*) yang tetap terhubung ke pohon hidup dapat menyatu alami saat bersentuhan dan tertekan (*inosculation*) serta menebal melalui pertumbuhan sekunder adaptif saat menerima beban | (1) Ludwig, Middleton, Gallenmüller, Rogers & Speck (2019), *"Living bridges using aerial roots of Ficus elastica – an interdisciplinary perspective"*, *Scientific Reports* (`nih.gov` / `tum.de`); (2) Kajian biomekanika sambungan *inosculation* *Ficus benjamina* (`researchgate.net`) | **TERVERIFIKASI (MEKANISME GENUS FICUS)** — mekanisme *inosculation* dan penebalan sekunder pada genus *Ficus* teruji di jurnal ilmiah bereputasi; batas bukti: uji tarik laboratorium dilakukan pada *Ficus elastica* (Meghalaya) dan sampel *Ficus benjamina* lab, bukan langsung memotong akar Batang Bayang | Beat 1 (`makin tebal`), Beat 4 (analogi tali ranting hidup, irisan 3D dua akar menyatu, kartu `Inosculation · Ficus`, sumber kecil) |
| Setelah bertahan lebih dari seabad, jembatan sempat rusak diterjang banjir bandang Sungai Batang Bayang pada 5–6 Januari 2017; kini jembatan diperkuat kawat penyangga dan papan penutup serta dijaga sebagai situs warisan budaya dan wisata, sementara lalu lintas harian warga dialihkan ke jembatan permanen di dekatnya | (1) Arsip berita nasional (`antaranews.com`, `republika.co.id`); (2) Dokumentasi resmi Pemkab Pesisir Selatan (`pesisirselatankab.go.id`) | **TERVERIFIKASI** — kerusakan banjir Januari 2017, perkuatan kawat/papan, pengalihan lalu lintas harian ke jembatan permanen, dan status pelestarian sebagai situs wisata budaya konsisten lintas sumber resmi dan kantor berita | Beat 5 (visual kawat pengaman + papan, siluet jembatan permanen di latar, kartu `Sejak 1916 · >100 Tahun`) |
| Pakaian harian pria Minangkabau era 1890–1916 untuk figur Pakiah Sokan (`minang-ulama-1900`) dan warga (`minang-harian-1900`, `Person` rig `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`): baju longgar/teluk belanga katun polos, celana longgar (*sarawa*), kain sarung, dan penutup kepala peci hitam atau *destar* (*deta*) | (1) Koleksi diorama & tekstil Museum Adityawarman, Padang; (2) Kajian sejarah busana Minangkabau abad ke-19 hingga awal abad ke-20 (Dr. Suryadi, Universiteit Leiden) | **REKONSTRUKSI** — unsur dasar baju longgar, sarung, celana longgar, dan *destar*/peci bersumber dari museum dan kajian sejarah; potongan rig `Kit.tsx` dan warna kain disederhanakan tanpa foto arsip primer Pakiah Sokan, tanpa wajah karikatur | Kostum figur tanpa wajah di Beat 3 dan Beat 4 (`minang-ulama-1900` & `minang-harian-1900` di `costumes.ts`); figur pengunjung masa kini di Beat 1 dan Beat 5 memakai pakaian harian modern |

- **Rekaan / ilustratif (bukan klaim sejarah):**
  - Analogi "seperti tali ranting hidup yang menebal tiap musim" adalah analogi buatan penulis untuk menjelaskan pertumbuhan sekunder dan penyatuan kambium (*inosculation*) agar langsung dipahami penonton Indonesia.
  - Figur warga, anak mengaji tanpa nama, adegan banjir menghanyutkan titian bambu lama, serta panah aliran nutrisi dan penebalan penampang akar di Beat 3–4 adalah ilustrasi edukatif untuk memperjelas skala dan mekanisme struktur.
  - Pakiah Sokan ditampilkan sebagai figur tanpa wajah (dikenali dari pakaian harian Sumatera Barat era 1890–1916 dan kartu nama `Pakiah Sokan`), tanpa dialog kutipan rekaan.
- **Dibuang saat cek fakta (tidak masuk narasi):**
  - **Klaim superlatif "jembatan terkuat di Indonesia" atau "tidak pernah rusak oleh banjir":** gugur oleh catatan banjir bandang 5–6 Januari 2017 yang sempat merusak bagian jembatan hingga diperbaiki dengan kawat dan papan; narasi menjelaskan kondisi pelestarian secara jujur.
  - **Angka kuat tarik laboratorium (0,29–1,30 MPa) dan nama peneliti/jurnal (*Ludwig, Speck, Scientific Reports*):** studi dilakukan pada sampel *Ficus* lain (Meghalaya & laboratorium), bukan uji langsung di Batang Bayang, dan aturan `_base.md` melarang nama peneliti/jurnal di narasi suara; ditempatkan seperlunya hanya pada kartu sumber kecil dan deskripsi `UPLOAD.md`.
  - **Istilah asing *inosculation* dalam teks suara bersih:** dijelaskan dengan bahasa Indonesia ("menyatu alami dan menebal") di narasi, sementara istilah `Inosculation` hanya tampil sebagai label teknis kecil di layar Beat 4.

## 3. Narasi Utuh (Clean TTS Text)

Di atas Sungai Batang Bayang, jembatan akar pohon hidup justru makin tebal saat jembatan kayu lain lapuk.

Inilah Jembatan Akar di Bayang Utara, Pesisir Selatan, Sumatera Barat. Panjangnya sekitar dua puluh lima meter, menggantung sepuluh meter di atas air.

Sekitar tahun delapan belas sembilan puluh, banjir deras kerap menyapu titian bambu biasa. Warga dan anak mengaji terputus aksesnya antarkampung.

Rahasianya seperti tali ranting hidup yang menebal tiap musim. Menurut catatan setempat, Pakiah Sokan melilitkan akar dua beringin dari kedua tebing pada bilah bambu. Selama dua puluh enam tahun, akar hidup itu menyatu alami dan menebal menahan beban.

Dipakai sejak sembilan belas enam belas, Titian Aka kini dijaga dengan kawat pengaman sebagai warisan budaya di samping jembatan permanen. Pernah melihat jembatan akar hidup secara langsung?

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [dramatic, grounded] Di atas Sungai Batang Bayang, jembatan akar pohon hidup justru makin tebal saat jembatan kayu lain lapuk.
NARATOR: [curious, clear] Inilah Jembatan Akar di Bayang Utara, Pesisir Selatan, Sumatera Barat. Panjangnya sekitar dua puluh lima meter, menggantung sepuluh meter di atas air.
NARATOR: [tense, steady] Sekitar tahun delapan belas sembilan puluh, banjir deras kerap menyapu titian bambu biasa. Warga dan anak mengaji terputus aksesnya antarkampung.
NARATOR: [explanatory, engaged] Rahasianya seperti tali ranting hidup yang menebal tiap musim. Menurut catatan setempat, Pakiah Sokan melilitkan akar dua beringin dari kedua tebing pada bilah bambu. Selama dua puluh enam tahun, akar hidup itu menyatu alami dan menebal menahan beban.
NARATOR: [warm, proud] Dipakai sejak sembilan belas enam belas, Titian Aka kini dijaga dengan kawat pengaman sebagai warisan budaya di samping jembatan permanen. Pernah melihat jembatan akar hidup secara langsung?

## 4. Beat Sheet (Rancangan Awal untuk Panggung `pov-3d`)

| # | Beat | Narasi | Kata | Gambar & framing (`pov-3d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Inversion Hook (0–7,3 dtk) | "Di atas Sungai Batang Bayang, jembatan akar pohon hidup justru makin tebal saat jembatan kayu lain lapuk." | 17 | Kamera 3D berdiri di tepi tebing Sungai Batang Bayang sejajar bahu figur warga `Person` (~1,7 m) menghadap mulut jembatan anyaman akar yang membentang di atas arus deras, lalu bergeser ke samping melihat perbandingan potongan kayu mati yang retak lapuk melawan lilitan akar hidup yang membesar segar; `CoverBadge` `THE ARCHITALES` tampil sejak frame 0. | Label `Sungai Batang Bayang`, perbandingan `Kayu Lapuk` vs `Akar Hidup`, figur pembanding `1,7 m` | Siang lembah tropis (`day`) ke fokus teknis (`aha`) |
| **2** | Skala & Geografi (7,3–16,7 dtk) | "Inilah Jembatan Akar di Bayang Utara, Pesisir Selatan, Sumatera Barat. Panjangnya sekitar dua puluh lima meter, menggantung sepuluh meter di atas air." | 22 | Potong ke sudut tiga perempat menghadap meja peta Sumatera Barat (peta Pulau Sumatra–Sumatera Barat dan pin `Bayang Utara, Pesisir Selatan` dipetakan ke permukaan meja via `affineTo`), lalu meluncur ke sudut sisi tebing di atas Sungai Batang Bayang menampilkan bentang penuh jembatan `~25 m` dengan figur warga `1,7 m` di tengah titian dan garis ukur ketinggian `~10 m` turun ke permukaan air. | Peta Sumatera Barat + pin `Bayang Utara, Pesisir Selatan`, mistar bentang `~25 m`, garis tinggi `~10 m`, lebar `1,5 m` | Terang-lapang (`day`) |
| **3** | Ancaman (16,7–25,3 dtk) | "Sekitar tahun delapan belas sembilan puluh, banjir deras kerap menyapu titian bambu biasa. Warga dan anak mengaji terputus aksesnya antarkampung." | 20 | Potong ke suasana hujan deras di tepi Sungai Batang Bayang era `~1890` saat air sungai meluap kecokelatan menghantam dan mematahkan jembatan bambu biasa hingga hanyut, lalu sudut berbalik ke tebing seberang memperlihatkan figur warga dan anak-anak berpakaian harian Minangkabau berhenti di pinggir tebing yang terputus. | Papan tahun `~1890`, rambu `Titian Bambu Hanyut`, arus banjir deras | Kelabu hujan tegang (`tension`) |
| **4** | Rahasia Teknik (25,3–41,6 dtk) | "Rahasianya seperti tali ranting hidup yang menebal tiap musim. Menurut catatan setempat, Pakiah Sokan melilitkan akar dua beringin dari kedua tebing pada bilah bambu. Selama dua puluh enam tahun, akar hidup itu menyatu alami dan menebal menahan beban." | 38 | Kamera 3D menghadap meja peraga analogi ranting hidup yang kian menebal seperti kabel tambang, potong ke tebing Batang Bayang menampilkan figur tanpa wajah `Pakiah Sokan` (kartu nama + busana `minang-harian-1900`) melilitkan sulur akar dua pohon beringin pada rangka bambu sambil penanda waktu berputar `1890 → 1916 (26 Tahun)`, lalu menyelam ke potongan 3D dua akar yang bersentuhan, mengalirkan titik nutrisi, menyatu kambiumnya (*inosculation*), dan menebal saat menahan beban. | Peraga `Tali Ranting Hidup`, kartu nama `Pakiah Sokan`, penanda `1890–1916 · 26 Tahun`, label `Inosculation · Ficus`, kartu sumber kecil (`Pemkab Pesisir Selatan; Scientific Reports 2019`) | Biru analitis (`aha` / `cold`) |
| **5** | Warisan & CTA (41,6–53,9 dtk) | "Dipakai sejak sembilan belas enam belas, Titian Aka kini dijaga dengan kawat pengaman sebagai warisan budaya di samping jembatan permanen. Pernah melihat jembatan akar hidup secara langsung?" | 27 | Kamera 3D berdiri di ujung dek *Titian Aka* bermandikan cahaya sore keemasan menampilkan anyaman akar tua yang kini dilengkapi kawat penyangga dan papan kayu terawat, pengunjung melintas perlahan sementara di latar belakang terlihat siluet jembatan permanen untuk arus harian warga, lalu menarik mundur tiga perempat menahan gambar payoff hingga akhir buffer penutup. | Papan `Titian Aka · Sejak 1916`, lencana `>100 Tahun · Warisan Budaya`, penanda `Kawat Pengaman & Jembatan Permanen` | Keemasan (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk The Architales; nada utama dijaga tegas, hormat pada warisan budaya lokal, dan informatif).
- **Kalimat terakhir yang menggemakan hook:** "Dipakai sejak sembilan belas enam belas, Titian Aka kini dijaga dengan kawat pengaman sebagai warisan budaya di samping jembatan permanen." (ditutup pertanyaan pemantik komentar "Pernah melihat jembatan akar hidup secara langsung?" sesuai `formats/kisah-sejarah.md`).

## 5. Pronunciation & Phonetic Glossary
- Pakiah Sokan: `[Phonetic: Pa-ki-ah So-kan]`
- Titian Aka: `[Phonetic: Ti-ti-an A-ka]`
- Batang Bayang: `[Phonetic: Ba-tang Ba-yang]`
- Tidak ada singkatan huruf kapital (`BPK`, `BPCB`, `MPa`) atau istilah asing (`inosculation`, `Ficus`) dalam teks suara bersih agar Edge-TTS `id-ID-ArdiNeural` melafalkan seluruh kalimat secara alami dalam bahasa Indonesia.
- **Catatan caption:** Angka dan tahun ditulis sebagai angka pada caption dan properti layar (`25 meter`, `10 meter`, `1890`, `26 tahun`, `1916`), sedangkan teks TTS menuliskannya sebagai kata (`dua puluh lima meter`, `sepuluh meter`, `delapan belas sembilan puluh`, `dua puluh enam tahun`, `sembilan belas enam belas`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-sejarah.md`)
- [x] Varian sesuai jenis konten (`kisah-sejarah`, default The Architales, disesuaikan ke batas maksimal 60 detik)
- [x] Topik lolos 5 tes topik
- [x] Fakta, sumber resmi pemerintah daerah/jurnal ilmiah/arsip berita, batas bukti, kostum rekonstruksi, bagian dibuang, dan bagian ilustratif tercatat
- [x] Kalimat pertama berupa pernyataan membalik asumsi (Inversion Hook), bukan pertanyaan
- [x] Tanpa pembuka ("Halo", "Tahukah kamu"), tanpa pola "bukan X, tapi Y", dan tanpa deret tiga kata dipaksakan
- [x] Rahasia teknik baru terbuka di Beat 4 setelah skala dan ancaman terbangun
- [x] Ada peta lokasi di awal dan nama tempat lengkap disebut sekali ("Bayang Utara, Pesisir Selatan, Sumatera Barat")
- [x] Ada analogi sehari-hari Indonesia ("seperti tali ranting hidup yang menebal tiap musim")
- [x] Tiap angka (`25 m`, `10 m`, `1890`, `26 tahun`, `1916`) punya properti di layar dan pembanding skala manusia nyata
- [x] Tiap kalimat bisa digambar dalam ruang 3D (`pov-3d`)
- [x] Penutup berisi warisan hari ini yang jujur (termasuk kawat pengaman & jembatan permanen di sampingnya) + satu pertanyaan pemantik komentar, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai anggaran 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (124 kata; estimasi ~53,9 detik termasuk buffer penutup)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2)
- **Date:** 2026-12-31
