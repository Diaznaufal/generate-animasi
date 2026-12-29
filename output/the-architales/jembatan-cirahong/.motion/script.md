# Paradox Reveal Script: Jembatan Cirahong — Rel Kereta di Atas, Jalan Warga Tepat di Kolongnya

## 1. Narration Parameters
- **Variant:** Kisah Sejarah (`formats/kisah-sejarah.md`, batas durasi maksimal 60 detik sesuai aturan pemilik)
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; bidikan kamera dunia 3D dirancang rinci di Gate 4)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, sesuai kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata via `ffprobe` di tahap produksi suara)
- **Target Duration:** Maksimal 60 detik (estimasi ~54,8 detik total termasuk buffer penutup 24 frame / ~0,8 detik; <= 1.800 frame @ 30fps)
- **Total Word Budget:** 120–132 kata (maksimal 60 detik termasuk jeda penutup pada ~140 WPM)
- **Actual Word Count:** 126 kata (estimasi ~54,0 detik bicara pada 2,33 kata/detik + 0,8 detik buffer = ~54,8 detik; tetap di bawah 60 detik meski tempo nyata turun hingga ~130 WPM)
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS, tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Pemeriksaan dilakukan lewat penelusuran web ke arsip resmi PT Kereta Api Indonesia (`kai.id`), portal kementerian (`kemdiktisaintek.go.id`), portal pemerintah daerah (`ciamiskab.go.id`, `jabarprov.go.id`), repositori kampus (`stekom.ac.id`), dan laporan media nasional (`kompas.id`, `detik.com`) pada 2026-12-29. Dokumen cetak biru asli *Staatsspoorwegen* dan berkas audit struktur lengkap KNKT 2021 tidak dibaca langsung; batas bukti dicatat pada kolom status.

| Klaim | Sumber | Status / Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Jembatan Cirahong (nomor register `BH 1290`) terletak di perbatasan Kabupaten Tasikmalaya (Kecamatan Manonjaya) dan Kabupaten Ciamis, Jawa Barat, melintasi Sungai Citanduy | (1) Arsip resmi PT Kereta Api Indonesia (`kai.id`, Heritage KAI); (2) Portal Pemerintah Kabupaten Ciamis (`ciamiskab.go.id`) & Pemprov Jawa Barat (`jabarprov.go.id`); (3) Portal Kemdiktisaintek (`kemdiktisaintek.go.id`) | **TERVERIFIKASI** — lokasi lintas batas Tasikmalaya–Ciamis, Sungai Citanduy, dan register `BH 1290` konsisten lintas arsip pengelola dan portal pemerintah | Beat 2, peta Jawa Barat + pin `Tasikmalaya–Ciamis` dan papan `BH 1290` |
| Jembatan Cirahong mulai dibangun pada tahun 1893 oleh perusahaan kereta api pemerintah kolonial *Staatsspoorwegen* (SS); pemasangan pilar dimulai Agustus 1893, rangka atas rampung September 1893, dan lintas jalur selatan beroperasi penuh pada 1894 | (1) Arsip resmi PT KAI (`kai.id`); (2) Portal Kemdiktisaintek (`kemdiktisaintek.go.id`); (3) *Kompas.id* (liputan sejarah Jembatan Cirahong) | **TERVERIFIKASI** — tahun pembangunan 1893 oleh *Staatsspoorwegen* konsisten di arsip KAI dan portal pemerintah | Beat 2, papan tahun `1893` |
| Panjang Jembatan Cirahong sekitar 202 meter dengan ketinggian sekitar 66 meter di atas permukaan/dasar Sungai Citanduy, ditopang 4 pilar utama (2 pilar rangka besi di tengah dan 2 pilar pasangan batu/beton di sisi tebing; tinggi pilar tercatat ~46 m) | (1) Arsip PT KAI (`kai.id`) & laporan *Detik.com* / *Kompas.id*; (2) Ringkasan teknis *stekom.ac.id* dan catatan infrastruktur Priangan Timur | **TERVERIFIKASI (DATA TEKNIS SEKUNDER)** — panjang `202 m`, ketinggian `66 m` di atas sungai, dan `4 pilar` kombinasi batu-besi konsisten lintas beberapa sumber; cetak biru primer belum dibaca langsung; angka tinggi pilar `46 m` tidak dicampur dengan tinggi jembatan `66 m` di narasi | Beat 1 (`66 m`), Beat 2 (`202 m`), Beat 4 (`4 pilar` batu dan besi) |
| Struktur jembatan memakai konstruksi rangka batang baja (*steel truss*) dua tingkat (*double deck*): dek atas khusus rel kereta api aktif Daop 2 Bandung, sementara ruang kolong di bawah rangka dipasangi gelagar dan dek kayu satu jalur untuk lalu lintas warga | (1) Arsip PT KAI (`kai.id`); (2) Portal Kemdiktisaintek (`kemdiktisaintek.go.id`) & `stekom.ac.id`; (3) Laporan *Kompas.id* | **TERVERIFIKASI** — prinsip rangka batang segitiga (*truss*) yang menyalurkan beban ke pilar serta pemanfaatan ruang kolong sebagai dek kayu dua tingkat konsisten di arsip KAI dan literatur teknik sipil | Beat 1, Beat 3, Beat 4 (irisan 3D rangka segitiga baja & dek ganda) |
| Pada tahun 1954 ditambahkan struktur penguat lengkung baja setengah lingkaran di bawah rangka utama agar jembatan sanggup memikul lokomotif diesel elektrik berat (seri CC 200) | (1) Laporan sejarah perkeretaapian *Kompas.id*; (2) Catatan ensiklopedia infrastruktur *stekom.ac.id* & arsip sejarah kereta api Indonesia | **TERVERIFIKASI (SEKUNDER KONSISTEN)** — tahun `1954`, penambahan busur setengah lingkaran di bawah rangka, dan kaitannya dengan lokomotif diesel CC 200 konsisten lintas sumber; arsip bengkel proyek 1954 belum dibaca langsung | Beat 4, penguatan busur baja dengan papan tahun `1954` |
| Lebih dari 130 tahun sejak 1893 jalur kereta Cirahong masih aktif setiap hari; mulai 1 September 2021 akses dek bawah ditutup permanen untuk mobil/roda empat berdasarkan uji beban PT KAI/DJKA dan rekomendasi keselamatan KNKT, sehingga kini khusus sepeda motor dan pejalan kaki | (1) Laporan resmi penutupan PT KAI Daop 2 Bandung & rekomendasi KNKT (`detik.com`, `suaramerdeka.com`, `sonora.id`); (2) Portal Pemprov Jawa Barat (`jabarprov.go.id`) & *Kompas.id* | **TERVERIFIKASI** — batas kendaraan roda dua dan pejalan kaki sejak September 2021 konsisten lintas laporan berita dan rilis instansi | Beat 5, rambu khusus motor & pejalan kaki + papan `2021` dan `>130 Tahun` |
| Figur pengendara motor dan pejalan kaki modern di dek bawah jembatan (`Person` rig standar `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`) | Ilustrasi proporsi skala manusia modern (~1,7 m) di jalur penyeberangan warga Cirahong hari ini (bukan tokoh sejarah bernama dan bukan adegan kolonial 1893) | **ILUSTRATIF** — tanpa nama, tanpa dialog kutipan, dan bebas anakronisme pakaian abad ke-19 | Pembanding skala lorong rangka baja dan ketinggian `66 m` di Beat 1, Beat 4, dan Beat 5 |

- **Rekaan / ilustratif (bukan klaim sejarah):**
  - Analogi "seperti rak besi bersilang" adalah analogi buatan penulis untuk memudahkan visualisasi penyaluran beban vertikal dari rak atas (rel) lewat rangka segitiga menuju kaki tiang (pilar) sehingga ruang rak bawah tetap aman menopang beban ringan.
  - Figur pengendara motor dan pejalan kaki tanpa nama serta simulasi garis gaya lendutan pada Beat 3 adalah ilustrasi edukatif untuk skala ruang dan mekanika struktur.
- **Dibuang saat cek fakta (tidak masuk narasi):**
  - **Klaim superlatif "satu-satunya jembatan kereta dua tingkat di Indonesia":** banyak muncul di artikel populer, tetapi tidak dicatat sebagai rekor resmi lembaga pencatat; dibuang sesuai aturan `channel-profiles/the-architales.md` yang melarang klaim superlatif tanpa sumber lembaga.
  - **Kisah lobi Bupati Galuh R.A.A. Kusumadiningrat:** menarik secara lokal namun memerlukan verifikasi arsip kolonial primer dan akan membuat durasi melewati batas 60 detik; dibuang agar fokus tetap pada rekayasa jembatan dua tingkat.
  - **Nomor SK penetapan cagar budaya & angka berat spesifik pilar besi ("195 ton"):** sumber primer penetapan cagar budaya tingkat kabupaten/provinsi dan gambar ukur bobot pilar tidak ditemukan secara langsung pada penelusuran ini; dibuang dari narasi agar setiap angka yang disebut benar-benar aman.
  - **Singkatan instansi (`KAI`, `KNKT`, `DJKA`, `SS`) dan kode register (`BH 1290`) dalam narasi suara:** ditempatkan hanya pada kartu properti layar dan deskripsi `UPLOAD.md` agar narasi TTS tetap mengalir alami.

## 3. Narasi Utuh (Clean TTS Text)

Kereta api melaju di atas jurang enam puluh enam meter, sementara motor melintas di kolong relnya.

Inilah Jembatan Cirahong di perbatasan Kabupaten Tasikmalaya dan Ciamis, Jawa Barat. Dibangun tahun delapan belas sembilan puluh tiga, panjangnya dua ratus dua meter melintasi Sungai Citanduy.

Lembah ini terlalu curam untuk dua jembatan terpisah. Beban dan getaran kereta api berat pun bisa menekuk rangka bajanya.

Rahasianya pada rangka segitiga bajanya. Seperti rak besi bersilang, beban kereta mengalir ke empat pilar batu dan besi. Kolongnya digantungi dek kayu untuk warga. Tahun sembilan belas lima puluh empat, lengkung baja ditambah demi memikul lokomotif diesel.

Lebih dari seratus tiga puluh tahun, rel Cirahong tetap aktif, dan sejak dua ribu dua puluh satu kolongnya khusus motor serta pejalan kaki. Berani lewat di kolong relnya?

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [dramatic, grounded] Kereta api melaju di atas jurang enam puluh enam meter, sementara motor melintas di kolong relnya.
NARATOR: [curious, clear] Inilah Jembatan Cirahong di perbatasan Kabupaten Tasikmalaya dan Ciamis, Jawa Barat. Dibangun tahun delapan belas sembilan puluh tiga, panjangnya dua ratus dua meter melintasi Sungai Citanduy.
NARATOR: [tense, steady] Lembah ini terlalu curam untuk dua jembatan terpisah. Beban dan getaran kereta api berat pun bisa menekuk rangka bajanya.
NARATOR: [explanatory, engaged] Rahasianya pada rangka segitiga bajanya. Seperti rak besi bersilang, beban kereta mengalir ke empat pilar batu dan besi. Kolongnya digantungi dek kayu untuk warga. Tahun sembilan belas lima puluh empat, lengkung baja ditambah demi memikul lokomotif diesel.
NARATOR: [warm, proud] Lebih dari seratus tiga puluh tahun, rel Cirahong tetap aktif, dan sejak dua ribu dua puluh satu kolongnya khusus motor serta pejalan kaki. Berani lewat di kolong relnya?

## 4. Beat Sheet (Rancangan Awal untuk Panggung `pov-3d`)

| # | Beat | Narasi | Kata | Gambar & framing (`pov-3d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Inversion Hook (0–6,9 dtk) | "Kereta api melaju di atas jurang enam puluh enam meter, sementara motor melintas di kolong relnya." | 16 | Kamera 3D berdiri di dalam lorong dek kayu kolong jembatan (sudut tiga perempat sejajar bahu pengendara motor `Person`), mendongak moderat (<= 60 derajat) ke gelagar baja di atas kepala saat rangkaian kereta meluncur melintasi rel atas, dengan jurang lembah `66 m` menganga di sisi kiri-kanan rangka; `CoverBadge` `THE ARCHITALES` tampil sejak frame 0. | Mistar kedalaman `66 m` di bibir lembah, siluet roda kereta di atas gelagar | Siang hangat (`day`) |
| **2** | Skala & Geografi (6,9–18,0 dtk) | "Inilah Jembatan Cirahong di perbatasan Kabupaten Tasikmalaya dan Ciamis, Jawa Barat. Dibangun tahun delapan belas sembilan puluh tiga, panjangnya dua ratus dua meter melintasi Sungai Citanduy." | 26 | Potong ke sudut tiga perempat di gardu tepi jembatan menghadap meja peta kayu Jawa Barat (peta dan pin `Tasikmalaya–Ciamis` dipetakan ke permukaan meja via `affineTo`), lalu meluncur keluar melintasi tepi tebing 3D menampilkan seluruh bentang jembatan sepanjang `202 m` di atas aliran Sungai Citanduy. | Peta Jawa Barat + pin `Tasikmalaya–Ciamis`, papan tahun `1893`, pelat `BH 1290`, mistar `202 m` | Siang hangat (`day`) |
| **3** | Ancaman (18,0–26,2 dtk) | "Lembah ini terlalu curam untuk dua jembatan terpisah. Beban dan getaran kereta api berat pun bisa menekuk rangka bajanya." | 19 | Potong ke sudut tinggi tiga perempat dari dinding tebing (pitch <= 65 derajat) menatap jurang curam di mana siluet jembatan kedua yang fiktif dicoret merah, lalu mendekat menyamping ke rangka baja yang bergetar tertekan panah merah bobot kereta sehingga gelagar melendut di tengah bentang. | Tanda silang `2 Jembatan Terpisah`, panah gaya `Beban & Getaran`, garis lendutan uji | Gelap tegang (`tension` / `night`) |
| **4** | Rahasia Teknik (26,2–42,0 dtk) | "Rahasianya pada rangka segitiga bajanya. Seperti rak besi bersilang, beban kereta mengalir ke empat pilar batu dan besi. Kolongnya digantungi dek kayu untuk warga. Tahun sembilan belas lima puluh empat, lengkung baja ditambah demi memikul lokomotif diesel." | 37 | Kamera 3D bergerak menyusuri sisi luar rangka batang segitiga (*steel truss*) yang menyala menunjukkan aliran gaya ke `4` pilar batu dan besi di dasar lembah, disandingkan model peraga 3D rak besi bersilang di atas meja ukur; kamera lalu masuk ke ruang kolong memperlihatkan dek kayu tergantung rapi, sebelum menarik mundur tiga perempat saat lengkung baja setengah lingkaran `1954` mengunci di bawah rangka ketika lokomotif diesel melintas. | Panah gaya segitiga *truss*, label `4 Pilar Batu & Besi`, model `Rak Besi Bersilang`, papan `Dek Kayu Warga`, papan `1954 · Lengkung Penguat`, kartu sumber kecil (`KAI Heritage; Kemdiktisaintek; Kompas`) | Biru analitis (`aha` / `cold`) |
| **5** | Warisan & CTA (42,0–54,8 dtk) | "Lebih dari seratus tiga puluh tahun, rel Cirahong tetap aktif, dan sejak dua ribu dua puluh satu kolongnya khusus motor serta pejalan kaki. Berani lewat di kolong relnya?" | 28 | Kamera 3D berdiri di ujung lorong masuk dek bawah dengan rambu khusus motor & pejalan kaki, mengikuti figur pengendara motor dan pejalan kaki melintas di bawah cahaya senja keemasan sementara kereta melaju tenang di dek atas, lalu menarik mundur tiga perempat memperlihatkan seluruh jembatan di atas lembah dan menahan gambar payoff hingga akhir buffer penutup. | Lencana `>130 Tahun Aktif`, rambu `Khusus Motor & Pejalan Kaki · 2021` | Keemasan (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk The Architales; nada utama dijaga tegas dan bercerita untuk sejarah rekayasa).
- **Kalimat terakhir yang menggemakan hook:** "Lebih dari seratus tiga puluh tahun, rel Cirahong tetap aktif, dan sejak dua ribu dua puluh satu kolongnya khusus motor serta pejalan kaki." (ditutup pertanyaan pemantik komentar "Berani lewat di kolong relnya?" yang menggemakan hook sekaligus mengikuti `formats/kisah-sejarah.md`).

## 5. Pronunciation & Phonetic Glossary
- diesel: `[Phonetic: disel]`
- **Catatan caption:** Angka dan tahun ditulis sebagai angka pada caption dan properti layar (`66 meter`, `1893`, `202 meter`, `2`, `4 pilar`, `1954`, `130 tahun`, `2021`), sedangkan teks TTS menuliskannya sebagai kata (`enam puluh enam meter`, `delapan belas sembilan puluh tiga`, `dua ratus dua meter`, `dua`, `empat pilar`, `sembilan belas lima puluh empat`, `seratus tiga puluh tahun`, `dua ribu dua puluh satu`). Ejaan asli `diesel` tetap dipakai pada caption, sementara TTS membaca `disel`.

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-sejarah.md`)
- [x] Varian sesuai jenis konten (`kisah-sejarah`, default The Architales, disesuaikan ke batas maksimal 60 detik)
- [x] Topik lolos 5 tes topik
- [x] Fakta, sumber primer/institusi & akademis, batas bukti, bagian dibuang, dan bagian ilustratif tercatat
- [x] Kalimat pertama berupa pernyataan membalik asumsi (Inversion Hook), bukan pertanyaan
- [x] Tanpa pembuka ("Halo", "Tahukah kamu"), tanpa pola "bukan X, tapi Y", dan tanpa deret tiga kata dipaksakan
- [x] Rahasia teknik baru terbuka di Beat 4 setelah skala dan ancaman terbangun
- [x] Ada peta lokasi di awal dan nama tempat lengkap disebut sekali ("perbatasan Kabupaten Tasikmalaya dan Ciamis, Jawa Barat")
- [x] Ada analogi sehari-hari Indonesia ("seperti rak besi bersilang")
- [x] Tiap angka (`66 m`, `1893`, `202 m`, `2`, `4 pilar`, `1954`, `>130 tahun`, `2021`) punya properti di layar dan pembanding skala manusia/motor
- [x] Tiap kalimat bisa digambar dalam ruang 3D (`pov-3d`)
- [x] Penutup berisi warisan hari ini + satu pertanyaan pemantik komentar, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai anggaran 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (126 kata; estimasi ~54,8 detik termasuk buffer penutup)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2)
- **Date:** 2026-12-29
