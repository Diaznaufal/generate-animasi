# Paradox Reveal Script: Teknik Putar Sosrobahu — Balok Beton 480 Ton yang Diputar 90 Derajat di Atas Lapisan Oli

## 1. Narration Parameters
- **Variant:** Kisah Sejarah (`formats/kisah-sejarah.md`, batas durasi maksimal 60 detik sesuai aturan pemilik)
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; bidikan kamera dunia 3D dirancang rinci di Gate 4)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, sesuai kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata via `ffprobe` di tahap produksi suara)
- **Target Duration:** Maksimal 60 detik (estimasi ~54,4 detik total termasuk buffer penutup 24 frame / ~0,8 detik; <= 1.800 frame @ 30fps)
- **Total Word Budget:** 120–130 kata (maksimal 60 detik termasuk jeda penutup pada ~140 WPM)
- **Actual Word Count:** 125 kata (estimasi ~53,6 detik bicara pada 2,33 kata/detik + 0,8 detik buffer = ~54,4 detik; tetap di bawah 60 detik meski tempo nyata turun hingga ~130 WPM)
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS, tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Pemeriksaan dilakukan lewat penelusuran web ke publikasi dan repositori universitas/politeknik (`itb.ac.id`, `ugm.ac.id`, `ub.ac.id`, `pnb.ac.id`), portal lembaga pemerintah (`perpusnas.go.id`, `bphn.go.id`), dan arsip media nasional (`kompas.id`, `tirto.id`) pada 2026-12-30. Berkas sertifikat paten primer Jepang/Indonesia dan gambar kerja asli PT Hutama Karya 1988 tidak dibaca langsung dalam format PDF primer; batas bukti dicatat pada kolom status.

| Klaim | Sumber | Status / Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Teknik Sosrobahu (*Landasan Putar Bebas Hambatan* / LPBH) diciptakan oleh insinyur sipil Indonesia Ir. Tjokorda Raka Sukawati saat bekerja di PT Hutama Karya pada pembangunan jalan tol layang Cawang–Tanjung Priok (Tol Ir. Wiyoto Wiyono) di koridor Jakarta Bypass (termasuk Jalan Ahmad Yani, Jakarta Timur) | (1) Publikasi & repositori kampus (`itb.ac.id`, `ugm.ac.id`, `ub.ac.id`, `pnb.ac.id`); (2) Portal pemerintah (`perpusnas.go.id`, `bphn.go.id`) & arsip `kompas.id` | **TERVERIFIKASI** — penemu Ir. Tjokorda Raka Sukawati, PT Hutama Karya, dan lokasi koridor Tol Cawang–Tanjung Priok / Jalan Ahmad Yani konsisten lintas sumber akademis dan resmi | Beat 2, peta Jakarta + pin `Jalan Ahmad Yani, Jakarta Timur` dan kartu nama `Ir. Tjokorda Raka Sukawati` |
| Pemutaran perdana kepala tiang (*pier head*) beton dengan teknik Sosrobahu berhasil dilakukan pada malam 27 Juli 1988; lengan beton membentang sekitar 22 meter dengan bobot ratusan ton (tercatat 440–480 ton, kapasitas landasan hingga 625 ton) | (1) Arsip liputan & kajian (`kompas.id`, `tirto.id`); (2) Repositori kampus (`ub.ac.id`, `ugm.ac.id`) | **TERVERIFIKASI (RENTANG BOBOT)** — tanggal `27 Juli 1988` dan bentang `22 m` konsisten; bobot uji perdana/segmen bervariasi `440–480 ton` di sumber sehingga narasi memakai frasa aman "hingga empat ratus delapan puluh ton" | Beat 1 (`ratusan ton`, `90°`), Beat 2 (papan `27 Juli 1988`, mistar `22 m`, label `Hingga 480 Ton`) |
| Jalur arteri Jakarta Bypass (Jalan Ahmad Yani) menuju Pelabuhan Tanjung Priok sangat padat lalu lintas; mengecor kepala tiang melintang secara konvensional dengan perancah penuh memaksa penutupan lajur jalan dan memperparah kemacetan | (1) Publikasi kampus (`ugm.ac.id`, `ub.ac.id`, `itb.ac.id`); (2) Arsip `kompas.id` & `tirto.id` | **TERVERIFIKASI** — kendala kepadatan jalur arteri Jakarta Bypass menuju Tanjung Priok dan gangguan metode perancah konvensional konsisten lintas sumber | Beat 3, arus kendaraan padat + perancah melintang dan papan `Jalan Tertutup` |
| Mekanisme LPBH memakai sepasang piringan besi cor (FCD-50) berdiameter 80 cm dan tebal ~5 cm yang saling menangkup dengan rongga ~20 mm bersekat karet; oli hidrolik dipompa bertekanan tinggi (~78 kg/cm², prinsip hukum Pascal) sehingga beban sedikit terangkat, gaya gesek nyaris hilang, dan balok yang dicor sejajar median jalan dapat diputar 90 derajat melintang tanpa menutup jalan sebelum dikunci permanen | (1) Publikasi teknik kampus (`itb.ac.id`, `ub.ac.id`, `pnb.ac.id`); (2) Dokumentasi `kompas.id` & `tirto.id` | **TERVERIFIKASI** — dua piringan diameter `80 cm`, sistem hidrolik oli bertekanan `78 kg/cm²`, pengecoran sejajar median, dan putaran `90°` konsisten lintas sumber akademis dan media arsip | Beat 4, peraga analogi piring berminyak, irisan 3D dua piringan `80 cm`, meteran `78 kg/cm²`, dan animasi putaran `90°` di atas arus mobil |
| Nama Sosrobahu diberikan pada November 1989; inovasi ini memperoleh paten di Jepang (1992), Malaysia, Filipina, dan Indonesia (1995), serta digunakan pada proyek jalan layang luar negeri termasuk di Manila (Filipina) dan Kuala Lumpur (Malaysia) | (1) Publikasi kampus (`ugm.ac.id`, `ub.ac.id`); (2) Arsip `validnews.id` & kajian konstruksi terkait proyek *Metro Manila Skyway* dan Kuala Lumpur | **TERVERIFIKASI (TANPA ANGKA PILAR TUNGGAL)** — paten Jepang 1992, Indonesia 1995, Malaysia, Filipina, serta penerapan di Manila dan Kuala Lumpur konsisten lintas sumber; jumlah pasti pilar luar negeri tidak disebut di narasi karena dokumen proyek primer belum dibaca langsung | Beat 5, kartu `Paten: Jepang 1992 · Malaysia · Filipina · Indonesia 1995` dan lencana `Manila & Kuala Lumpur` |
| Figur teknisi dan pekerja konstruksi era 1988 di tepi median Jalan Ahmad Yani dan dekat pompa hidrolik (`Person` rig standar `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`) | Ilustrasi proporsi skala manusia (~1,7 m) terhadap balok `22 m`, tiang pilar, dan kendaraan era akhir 1980-an (bukan karikatur wajah Ir. Tjokorda Raka Sukawati) | **ILUSTRATIF** — tanpa nama, tanpa dialog kutipan, pakaian kerja proyek wajar (helm proyek dan kemeja kerja) | Pembanding skala di Beat 1, Beat 3, Beat 4, dan Beat 5 |

- **Rekaan / ilustratif (bukan klaim sejarah):**
  - Analogi "seperti piring berat di atas meja berminyak" adalah analogi buatan penulis untuk menjelaskan prinsip pengurangan gesekan oleh lapisan oli bertekanan (*hydrostatic lubrication* / hukum Pascal) agar langsung dipahami penonton Indonesia.
  - Figur pekerja proyek tanpa nama, mobil kota/truk kontainer era akhir 1980-an, serta panah gaya tekanan oli dan arah putaran 90 derajat pada Beat 3–4 adalah ilustrasi edukatif untuk memperjelas skala dan mekanika struktur.
- **Dibuang saat cek fakta (tidak masuk narasi):**
  - **Kisah anekdot "wangsit/bisikan angka 78 saat berdoa":** beredar luas di artikel populer, namun bersifat tradisi lisan/anekdot pribadi; dibuang dari narasi agar fokus pada prinsip hidrolik dan hukum Pascal yang terukur (angka `78 kg/cm²` ditampilkan sebagai nilai tekanan terukur pada meteran properti di Beat 4).
  - **Angka tunggal jumlah pilar luar negeri (misalnya 298 pilar Manila / 135 pilar Malaysia) dan klaim proyek Seattle/AS:** dokumen proyek primer luar negeri belum diperiksa langsung; narasi hanya menyebut penerapan terverifikasi di Manila dan Kuala Lumpur tanpa angka pilar tunggal.
  - **Singkatan `LPBH`, `LBPH`, `FCD-50`, `PT`, `Ir.` dan satuan tertulis `kg/cm²` dalam teks suara bersih:** ditempatkan hanya pada kartu/properti layar dan deskripsi `UPLOAD.md` agar pelafalan bahasa Indonesia mengalir alami.

## 3. Narasi Utuh (Clean TTS Text)

Di atas jalan macet Jakarta, kepala tiang beton ratusan ton diputar sembilan puluh derajat di atas lapisan oli.

Inilah teknik Sosrobahu karya Insinyur Cokorda Raka Sukawati di Jalan Ahmad Yani, Jakarta Timur. Tahun sembilan belas delapan puluh delapan, balok dua puluh dua meter hingga empat ratus delapan puluh ton sukses berputar.

Jalur menuju Pelabuhan Tanjung Priok terlalu padat. Pengecoran melintang cara biasa memaksa penutupan jalan dan memperparah macet.

Rahasianya seperti piring berat di atas meja berminyak. Balok dicor sejajar jalan di atas dua piringan besi delapan puluh sentimeter. Oli bertekanan tinggi nyaris menghapus gesekan, sehingga balok berputar mulus tanpa menutup jalan.

Sosrobahu dipatenkan di Jepang hingga Indonesia, lalu dipakai membangun jalan layang di Manila dan Kuala Lumpur. Ruas jalan mana yang butuh teknik putar ini?

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [dramatic, grounded] Di atas jalan macet Jakarta, kepala tiang beton ratusan ton diputar sembilan puluh derajat di atas lapisan oli.
NARATOR: [curious, clear] Inilah teknik Sosrobahu karya Insinyur Cokorda Raka Sukawati di Jalan Ahmad Yani, Jakarta Timur. Tahun sembilan belas delapan puluh delapan, balok dua puluh dua meter hingga empat ratus delapan puluh ton sukses berputar.
NARATOR: [tense, steady] Jalur menuju Pelabuhan Tanjung Priok terlalu padat. Pengecoran melintang cara biasa memaksa penutupan jalan dan memperparah macet.
NARATOR: [explanatory, engaged] Rahasianya seperti piring berat di atas meja berminyak. Balok dicor sejajar jalan di atas dua piringan besi delapan puluh sentimeter. Oli bertekanan tinggi nyaris menghapus gesekan, sehingga balok berputar mulus tanpa menutup jalan.
NARATOR: [warm, proud] Sosrobahu dipatenkan di Jepang hingga Indonesia, lalu dipakai membangun jalan layang di Manila dan Kuala Lumpur. Ruas jalan mana yang butuh teknik putar ini?

## 4. Beat Sheet (Rancangan Awal untuk Panggung `pov-3d`)

| # | Beat | Narasi | Kata | Gambar & framing (`pov-3d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Inversion Hook (0–7,7 dtk) | "Di atas jalan macet Jakarta, kepala tiang beton ratusan ton diputar sembilan puluh derajat di atas lapisan oli." | 18 | Kamera 3D berdiri rendah di tepi Jalan Ahmad Yani sejajar bahu figur teknisi `Person` (~1,7 m) menengadah moderat ke tiang pilar beton di median jalan saat kepala tiang raksasa perlahan berputar `90°` melintang di atas deretan mobil yang tetap melaju, lalu memotong dekat ke celah piringan baja yang berkilau lapisan oli; `CoverBadge` `THE ARCHITALES` tampil sejak frame 0. | Busur sudut `90°`, label `Ratusan Ton`, figur pembanding `1,7 m`, mobil melaju | Siang sibuk (`day`) ke fokus teknis (`aha`) |
| **2** | Skala & Geografi (7,7–21,9 dtk) | "Inilah teknik Sosrobahu karya Insinyur Cokorda Raka Sukawati di Jalan Ahmad Yani, Jakarta Timur. Tahun sembilan belas delapan puluh delapan, balok dua puluh dua meter hingga empat ratus delapan puluh ton sukses berputar." | 33 | Potong ke sudut tiga perempat di ruang gambar proyek menghadap meja peta koridor Cawang–Tanjung Priok (peta Jakarta dan pin `Jalan Ahmad Yani, Jakarta Timur` dipetakan ke permukaan meja via `affineTo`) bersama kartu nama `Ir. Tjokorda Raka Sukawati`, lalu meluncur ke lanskap 3D malam `27 Juli 1988` di bawah lampu sorot proyek memperlihatkan bentang balok `22 m` (`Hingga 480 Ton`) di puncak pilar yang sukses berputar di atas jalan. | Peta Jakarta + pin `Jalan Ahmad Yani, Jakarta Timur`, kartu `Ir. Tjokorda Raka Sukawati`, papan `27 Juli 1988`, mistar `22 m`, label `Hingga 480 Ton` | Siang terang (`day`) ke malam sorot proyek (`night`) |
| **3** | Ancaman (21,9–29,1 dtk) | "Jalur menuju Pelabuhan Tanjung Priok terlalu padat. Pengecoran melintang cara biasa memaksa penutupan jalan dan memperparah macet." | 17 | Potong ke sudut tiga perempat koridor jalan raya padat truk kontainer dan mobil kota menuju arah Pelabuhan Tanjung Priok, lalu perancah besi metode konvensional turun melintang menutup seluruh lajur dengan rambu palang merah `Jalan Tertutup` sehingga barisan kendaraan berhenti memanjang. | Papan arah `Pelabuhan Tanjung Priok`, rambu `Jalan Tertutup`, antrean kendaraan terhenti | Mendung tegang (`tension`) |
| **4** | Rahasia Teknik (29,1–43,3 dtk) | "Rahasianya seperti piring berat di atas meja berminyak. Balok dicor sejajar jalan di atas dua piringan besi delapan puluh sentimeter. Oli bertekanan tinggi nyaris menghapus gesekan, sehingga balok berputar mulus tanpa menutup jalan." | 33 | Kamera 3D menghadap meja peraga analogi piring kaca berat yang meluncur enteng di atas lapisan minyak, potong ke puncak tiang pilar memperlihatkan balok dicor sejajar median jalan, lalu menyelam ke potongan 3D dua piringan besi LPBH berdiameter `80 cm` saat pompa mendorong oli hingga meteran menyala `78 kg/cm²`, balok terangkat tipis dan berputar mulus `90°` sementara mobil tetap melintas di bawahnya. | Peraga `Piring + Minyak`, mistar `Piringan Besi 80 cm`, meteran `78 kg/cm²`, label `LPBH · Hukum Pascal`, kartu sumber kecil (`ITB; UGM; UB; Kompas`) | Biru analitis (`aha` / `cold`) |
| **5** | Warisan & CTA (43,3–54,4 dtk) | "Sosrobahu dipatenkan di Jepang hingga Indonesia, lalu dipakai membangun jalan layang di Manila dan Kuala Lumpur. Ruas jalan mana yang butuh teknik putar ini?" | 24 | Kamera 3D berdiri di samping deretan pilar jalan tol layang bermandikan cahaya senja keemasan dengan arus kendaraan melintas lancar di atas dan di bawah, memunculkan kartu `Paten: Jepang 1992 · Malaysia · Filipina · Indonesia 1995` serta lencana siluet jalan layang `Manila & Kuala Lumpur`, lalu menarik mundur tiga perempat menahan gambar payoff hingga akhir buffer penutup. | Kartu `Paten Jepang 1992 · Indonesia 1995`, lencana `Manila & Kuala Lumpur`, papan `Tol Wiyoto Wiyono` | Keemasan (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk The Architales; nada utama dijaga tegas dan bercerita untuk sejarah rekayasa).
- **Kalimat terakhir yang menggemakan hook:** "Sosrobahu dipatenkan di Jepang hingga Indonesia, lalu dipakai membangun jalan layang di Manila dan Kuala Lumpur." (ditutup pertanyaan pemantik komentar "Ruas jalan mana yang butuh teknik putar ini?" sesuai `formats/kisah-sejarah.md`).

## 5. Pronunciation & Phonetic Glossary
- Ejaan modern `Cokorda` dipakai pada teks suara bersih (sebagai pengganti ejaan lama `Tjokorda`) agar Edge-TTS `id-ID-ArdiNeural` melafalkan bunyi `co` secara tepat, bukan `t-jo`. Pada kartu nama, caption, dan deskripsi `UPLOAD.md`, ejaan resmi `Ir. Tjokorda Raka Sukawati` tetap dipertahankan.
- Tidak ada singkatan huruf kapital (`LPBH`, `LBPH`, `FCD-50`, `PT`, `WIB`) dalam teks suara bersih agar narasi mengalir alami dalam bahasa Indonesia.
- **Catatan caption:** Angka dan tahun ditulis sebagai angka pada caption dan properti layar (`90 derajat`, `1988`, `22 meter`, `480 ton`, `80 sentimeter`), sedangkan teks TTS menuliskannya sebagai kata (`sembilan puluh derajat`, `sembilan belas delapan puluh delapan`, `dua puluh dua meter`, `empat ratus delapan puluh ton`, `delapan puluh sentimeter`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-sejarah.md`)
- [x] Varian sesuai jenis konten (`kisah-sejarah`, default The Architales, disesuaikan ke batas maksimal 60 detik)
- [x] Topik lolos 5 tes topik
- [x] Fakta, sumber akademis/institusi/media arsip, batas bukti, bagian dibuang, dan bagian ilustratif tercatat
- [x] Kalimat pertama berupa pernyataan membalik asumsi (Inversion Hook), bukan pertanyaan
- [x] Tanpa pembuka ("Halo", "Tahukah kamu"), tanpa pola "bukan X, tapi Y", dan tanpa deret tiga kata dipaksakan
- [x] Rahasia teknik baru terbuka di Beat 4 setelah skala dan ancaman terbangun
- [x] Ada peta lokasi di awal dan nama tempat lengkap disebut sekali ("Jalan Ahmad Yani, Jakarta Timur")
- [x] Ada analogi sehari-hari Indonesia ("seperti piring berat di atas meja berminyak")
- [x] Tiap angka (`90°`, `1988`, `22 m`, `480 ton`, `80 cm`, `78 kg/cm²`) punya properti di layar dan pembanding skala manusia/mobil
- [x] Tiap kalimat bisa digambar dalam ruang 3D (`pov-3d`)
- [x] Penutup berisi warisan hari ini + satu pertanyaan pemantik komentar, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai anggaran 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (125 kata; estimasi ~54,4 detik termasuk buffer penutup)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2)
- **Date:** 2026-12-30
