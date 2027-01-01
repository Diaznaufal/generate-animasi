# Paradox Reveal Script: Rel Kereta Bergigi Ambarawa–Bedono — Kereta Uap Pendaki Tanjakan Curam Lewat Rel Ketiga

## 1. Narration Parameters
- **Variant:** Kisah Sejarah (`formats/kisah-sejarah.md`, batas durasi maksimal 60 detik sesuai aturan pemilik)
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; bidikan kamera dunia 3D dirancang rinci di Gate 4)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, sesuai kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata via `ffprobe` pada tahap produksi suara)
- **Target Duration:** Maksimal 60 detik (estimasi ~53,9 detik total termasuk buffer penutup 24 frame / ~0,8 detik; <= 1.800 frame @ 30fps)
- **Total Word Budget:** 120–130 kata (maksimal 60 detik termasuk jeda penutup pada ~140 WPM)
- **Actual Word Count:** 124 kata (estimasi ~53,1 detik bicara pada 2,33 kata/detik + 0,8 detik buffer = ~53,9 detik; tetap di bawah 60 detik meski tempo nyata turun hingga ~130 WPM)
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS, tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Pemeriksaan dilakukan lewat penelusuran web ke arsip resmi PT Kereta Api Indonesia (`heritage.kai.id` / `kai.id`), portal Kementerian Perhubungan (`kemenhub.go.id`), Museum Jawa Tengah Ranggawarsita (`ranggawarsitamuseum.id`), lembaga teknik jalan rel (*Permanent Way Institution* / `thepwi.org`), *Swiss National Museum* (`nationalmuseum.ch`), Indonesian Railway Preservation Society (`irps.or.id`), dan arsip media nasional (`kompas.id`) pada 2027-01-01. Cetak biru asli *Nederlandsch-Indische Spoorweg Maatschappij* (NIS) 1905 dan gambar bengkel pabrik Esslingen 1902 tidak dibaca langsung dalam berkas primer; batas bukti dicatat pada kolom status.

| Klaim | Sumber | Status / Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Jalur kereta api lintas Ambarawa–Jambu–Bedono (bagian dari lintas Ambarawa–Secang di Kabupaten Semarang, Jawa Tengah) dibangun oleh *Nederlandsch-Indische Spoorweg Maatschappij* (NIS) dan mulai beroperasi resmi pada 1 Februari 1905 | (1) Arsip resmi PT KAI Heritage (`heritage.kai.id` / `kai.id`); (2) Arsip liputan sejarah `kompas.id` & `irps.or.id` | **TERVERIFIKASI** — lokasi lintas Ambarawa–Jambu–Bedono, operator NIS, dan tanggal operasi `1 Februari 1905` konsisten lintas arsip pengelola dan media sejarah | Beat 2, peta Jawa Tengah + pin `Ambarawa–Bedono, Kab. Semarang` dan papan `1 Februari 1905` |
| Elevasi lintasan naik dari Stasiun Ambarawa (`+474 mdpl`) dan Stasiun Jambu (`+479 mdpl`) menuju Stasiun Bedono (`+711 mdpl`) — selisih ketinggian lebih dari 230 meter — dengan kecuraman maksimum mencapai 6,5% (65 permil / `65‰`) pada segmen bergigi (panjang segmen bergigi asli Jambu–Bedono–Gemawang hampir 6,5 km; rute wisata Ambarawa–Bedono ~9 km dengan sisa jalur bergigi ~5 km) | (1) Arsip PT KAI Heritage (`kai.id`, menyebut `65‰` dan segmen asli hampir 6,5 km); (2) Portal Kementerian Perhubungan (`kemenhub.go.id`, menyebut total ~9 km dan segmen bergigi Jambu–Bedono ~5 km) & catatan elevasi stasiun (`irps.or.id`) | **TERVERIFIKASI (RENTANG PANJANG SEGMEN)** — kemiringan `6,5%` (`65‰`) dan elevasi `+474/+479 mdpl` ke `+711 mdpl` konsisten; karena angka panjang segmen berbeda antara segmen historis (`~6,5 km`) dan sisa aktif (`~5 km`), narasi memakai angka kenaikan pasti "lebih dari dua ratus meter" dan "enam koma lima persen" sambil menampilkan `+474 → +711 mdpl` di papan layar | Beat 2, papan elevasi `+474 → +711 mdpl` (`>200 m`) dan papan kemiringan `6,5% (65‰)` |
| Kereta api konvensional hanya mengandalkan gesekan (*adhesion*) roda besi di rel baja licin; jalur utama umumnya dibatasi pada tanjakan landai (~1,5%–4%) karena di lereng curam roda mudah selip saat mendaki dan berisiko meluncur lepas kendali saat menurun | (1) Literatur teknik jalan rel *Permanent Way Institution* (`thepwi.org`); (2) Arsip PT KAI Heritage (`kai.id`, alasan penggunaan rel bergigi pada gradien `65‰`) | **TERVERIFIKASI** — prinsip batas gesekan roda-rel konvensional dan risiko selip/meluncur di lereng curam konsisten lintas sumber teknik jalan rel dan arsip KAI | Beat 3, roda besi berputar selip di rel licin + panah gaya gravitasi di turunan |
| Di tengah dua rel utama dipasang rel ketiga bergigi sistem *Riggenbach* (berbentuk tangga baja, ciptaan insinyur Swiss Niklaus Riggenbach); lokomotif uap khusus seri B25 buatan *Maschinenfabrik Esslingen*, Jerman (mulai beroperasi 1902, bobot kosong sekitar 31 ton) memakai 4 silinder uap — 2 silinder menggerakkan roda biasa dan 2 silinder khusus memutar roda gigi (*pinion*) di kolong untuk mengait rel saat menanjak dan menahan laju saat menurun (kecepatan sekitar 10 km/jam) | (1) Arsip PT KAI Heritage (`heritage.kai.id` / `kai.id`, 4 silinder dengan 2 khusus roda gigi, Esslingen 1902, ~10 km/jam); (2) *Swiss National Museum* (`nationalmuseum.ch`) & `thepwi.org` (sistem tangga *Riggenbach*); (3) Catatan teknis lokomotif B25 (`irps.or.id`, `kompas.id`, bobot kosong ~31 ton) | **TERVERIFIKASI** — sistem tangga *Riggenbach*, pabrik *Esslingen* (1902), `4 silinder` (`2` khusus roda gigi), fungsi ganda dorong-tahan, dan bobot `31 ton` konsisten lintas sumber institusi dan teknis | Beat 1 (`31 Ton`), Beat 4 (irisan kolong lokomotif `B25 · Esslingen 1902`, `4 Silinder · 2 Roda Gigi`, rel tangga `Riggenbach`, analogi `Gir & Rantai Sepeda`) |
| Lebih dari 120 tahun sejak 1905, jalur bergigi Ambarawa–Bedono dirawat Museum Kereta Api Ambarawa (PT KAI) dan dua unit lokomotif uap B25 (`B25 02` dan `B25 03`) dari 5 unit awal masih dipertahankan untuk kereta wisata sejarah (sementara `B25 01` jadi monumen di Palagan Ambarawa) | (1) Arsip PT KAI Heritage (`kai.id`) & Museum Ranggawarsita (`ranggawarsitamuseum.id`); (2) Liputan arsip `kompas.id` & `kemenhub.go.id` | **TERVERIFIKASI** — usia >120 tahun (1905–2027), dua lokomotif uap aktif (`B25 02` & `B25 03`), dan status kereta wisata Museum Kereta Api Ambarawa konsisten lintas sumber resmi dan arsip media | Beat 5, lencana `>120 Tahun`, papan `B25 02 & B25 03`, dan `Museum Kereta Api Ambarawa` |
| Figur masinis/pekerja kereta dan penumpang wisata (`Person` rig standar `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`) | Ilustrasi proporsi skala manusia (~1,7 m) terhadap lokomotif uap B25, lebar rel, dan gerbong wisata (bukan tokoh sejarah bernama) | **ILUSTRATIF** — tanpa nama, tanpa dialog kutipan; pakaian kerja masinis dan penumpang wisata wajar tanpa anakronisme | Pembanding skala di Beat 1, Beat 3, Beat 4, dan Beat 5 |

- **Rekaan / ilustratif (bukan klaim sejarah):**
  - Analogi "seperti rantai sepeda di atas gir" adalah analogi buatan penulis untuk memudahkan penonton Indonesia membayangkan penguncian mekanis roda gigi (*pinion*) pada anak gigi rel tangga *Riggenbach*.
  - Figur masinis dan wisatawan tanpa nama, panah gaya gravitasi/selip di Beat 3, serta irisan mekanisme kolong lokomotif di Beat 4 adalah ilustrasi edukatif untuk memperjelas skala dan cara kerja mesin.
- **Dibuang saat cek fakta (tidak masuk narasi):**
  - **Salah kaprah populer "kemiringan 65 derajat":** beberapa blog populer keliru menulis `65‰` (65 permil = 6,5%) sebagai "65 derajat" (yang hampir setegak tebing). Dibuang tegas; naskah dan papan layar memakai angka benar `6,5%` (`65‰`).
  - **Klaim superlatif "tercuram" atau "satu-satunya di dunia":** jalur bergigi lain masih aktif di Swiss dan India dengan kemiringan lebih curam; dibuang sesuai aturan profil channel yang melarang klaim superlatif tanpa sumber lembaga rekor.
  - **Singkatan huruf kapital dan kode seri (`NIS`, `KAI`, `B25`, `MDPL`) dalam teks suara bersih:** ditempatkan hanya pada kartu/properti layar dan deskripsi `UPLOAD.md` agar pelafalan Edge-TTS bahasa Indonesia mengalir alami.

## 3. Narasi Utuh (Clean TTS Text)

Lokomotif uap tiga puluh satu ton mendaki lereng gunung curam lewat rel ketiga bergigi di tengah jalurnya.

Inilah jalur Ambarawa menuju Bedono di Kabupaten Semarang, Jawa Tengah. Dibuka tahun sembilan belas nol lima, relnya menanjak lebih dari dua ratus meter hingga kemiringan enam koma lima persen.

Kereta biasa hanya mengandalkan gesekan roda besi di rel licin. Di tanjakan curam, rodanya selip saat naik dan merosot saat turun.

Rahasianya seperti rantai sepeda di atas gir. Di tengah jalur terpasang rel tangga baja bergigi. Dua silinder uap khusus memutar roda gigi kolong untuk mengait rel saat mendaki dan menahan laju saat turun.

Lebih dari seratus dua puluh tahun berselang, jalur bergigi Ambarawa dan dua lokomotif tuanya masih aktif membawa wisatawan. Berani naik kereta mendaki gunung ini?

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [dramatic, grounded] Lokomotif uap tiga puluh satu ton mendaki lereng gunung curam lewat rel ketiga bergigi di tengah jalurnya.
NARATOR: [curious, clear] Inilah jalur Ambarawa menuju Bedono di Kabupaten Semarang, Jawa Tengah. Dibuka tahun sembilan belas nol lima, relnya menanjak lebih dari dua ratus meter hingga kemiringan enam koma lima persen.
NARATOR: [tense, steady] Kereta biasa hanya mengandalkan gesekan roda besi di rel licin. Di tanjakan curam, rodanya selip saat naik dan merosot saat turun.
NARATOR: [explanatory, engaged] Rahasianya seperti rantai sepeda di atas gir. Di tengah jalur terpasang rel tangga baja bergigi. Dua silinder uap khusus memutar roda gigi kolong untuk mengait rel saat mendaki dan menahan laju saat turun.
NARATOR: [warm, proud] Lebih dari seratus dua puluh tahun berselang, jalur bergigi Ambarawa dan dua lokomotif tuanya masih aktif membawa wisatawan. Berani naik kereta mendaki gunung ini?

## 4. Beat Sheet (Rancangan Awal untuk Panggung `pov-3d`)

| # | Beat | Narasi | Kata | Gambar & framing (`pov-3d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Inversion Hook (0–7,3 dtk) | "Lokomotif uap tiga puluh satu ton mendaki lereng gunung curam lewat rel ketiga bergigi di tengah jalurnya." | 17 | Kamera 3D berdiri rendah di sisi bantalan kayu rel menanjak sejajar pinggang figur pekerja rel `Person` (~1,7 m), mendongak moderat (<= 55 derajat) saat lokomotif uap hitam `B25` menyemburkan uap putih sambil merangkak naik di lereng hijau pegunungan, lalu memotong dekat ke sela dua rel utama tempat bilah rel ketiga bergigi memanjang di tengah; `CoverBadge` `THE ARCHITALES` tampil sejak frame 0. | Pelat `31 Ton`, label `Rel Ketiga Bergigi`, figur pembanding `1,7 m` | Siang cerah pegunungan (`day`) |
| **2** | Skala & Geografi (7,3–19,7 dtk) | "Inilah jalur Ambarawa menuju Bedono di Kabupaten Semarang, Jawa Tengah. Dibuka tahun sembilan belas nol lima, relnya menanjak lebih dari dua ratus meter hingga kemiringan enam koma lima persen." | 29 | Potong ke sudut tiga perempat di ruang stasiun kayu menghadap meja peta Jawa Tengah (peta dan garis rute `Ambarawa–Jambu–Bedono` dipetakan ke permukaan meja via `affineTo`), lalu meluncur ke lanskap lereng 3D memperlihatkan profil tanjakan dari Stasiun Ambarawa (`+474 mdpl`) naik melewati lembah ke Stasiun Bedono (`+711 mdpl`) dengan papan sudut `6,5% (65‰)` berdiri di tepi tebing. | Peta Jawa Tengah + pin `Ambarawa–Bedono, Kab. Semarang`, papan `1 Februari 1905`, papan elevasi `+474 → +711 mdpl`, penanda `6,5% (65‰)` | Siang cerah (`day`) |
| **3** | Ancaman (19,7–28,7 dtk) | "Kereta biasa hanya mengandalkan gesekan roda besi di rel licin. Di tanjakan curam, rodanya selip saat naik dan merosot saat turun." | 21 | Potong ke sudut rendah tiga perempat di sisi roda lokomotif biasa pada rel baja licin di lereng curam berkabut gelap: roda besi berputar cepat di tempat dengan percikan gesekan saat gagal mendaki, lalu panah merah gravitasi menarik rangkaian meluncur mundur menuruni lereng. | Label `Roda Besi + Rel Licin`, tanda peringatan `Selip`, panah gaya `Gravitasi · Turunan` | Mendung gelap tegang (`tension` / `night`) |
| **4** | Rahasia Teknik (28,7–42,9 dtk) | "Rahasianya seperti rantai sepeda di atas gir. Di tengah jalur terpasang rel tangga baja bergigi. Dua silinder uap khusus memutar roda gigi kolong untuk mengait rel saat mendaki dan menahan laju saat turun." | 33 | Kamera 3D menghadap meja peraga analogi gir dan rantai sepeda yang saling mengunci rapat, lalu memotong menukik ke ruang kolong lokomotif `B25` di atas rel tangga baja *Riggenbach*: memperlihatkan 2 silinder uap khusus menggerakkan roda gigi (*pinion*) tengah yang tiap giginya mengunci anak tangga baja untuk mendorong naik, lalu berbalik fungsi menahan rem mekanis saat melaju turun. | Model `Gir & Rantai Sepeda`, papan `Rel Tangga Riggenbach`, kartu `B25 · Esslingen 1902`, label `4 Silinder · 2 Khusus Roda Gigi`, kartu sumber kecil (`KAI Heritage; Kemenhub; PWI; Kompas`) | Biru analitis (`aha` / `cold`) |
| **5** | Warisan & CTA (42,9–53,9 dtk) | "Lebih dari seratus dua puluh tahun berselang, jalur bergigi Ambarawa dan dua lokomotif tuanya masih aktif membawa wisatawan. Berani naik kereta mendaki gunung ini?" | 24 | Kamera 3D berdiri di samping peron stasiun pegunungan bermandikan cahaya senja keemasan saat lokomotif uap `B25` menarik gerbong kayu berisi figur wisatawan melintas pelan (~10 km/jam) dengan kepulan uap hangat, lalu menarik mundur tiga perempat menampakkan rangkaian kereta menapaki lereng hijau dan menahan gambar payoff hingga akhir buffer penutup. | Lencana `>120 Tahun`, papan `B25 02 & B25 03 · Museum KA Ambarawa`, penanda `~10 km/jam` | Keemasan (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk The Architales; nada utama dijaga tegas dan bercerita untuk sejarah rekayasa).
- **Kalimat terakhir yang menggemakan hook:** "Lebih dari seratus dua puluh tahun berselang, jalur bergigi Ambarawa dan dua lokomotif tuanya masih aktif membawa wisatawan." (ditutup pertanyaan pemantik komentar "Berani naik kereta mendaki gunung ini?" sesuai `formats/kisah-sejarah.md`).

## 5. Pronunciation & Phonetic Glossary
- Tidak ada singkatan huruf kapital (`NIS`, `KAI`, `B25`, `MDPL`) atau istilah asing sulit (`Riggenbach`, `Esslingen`, `adhesion`) di dalam teks suara bersih agar Edge-TTS `id-ID-ArdiNeural` membaca seluruh kalimat secara alami. Istilah resmi `Riggenbach`, `Esslingen 1902`, `B25 02 & B25 03`, `65‰`, dan `+474 → +711 mdpl` tampil pada kartu dan properti layar serta deskripsi `UPLOAD.md`.
- **Catatan caption:** Angka dan tahun ditulis sebagai angka pada caption dan properti layar (`31 ton`, `1905`, `200 meter`, `6,5 persen`, `2 silinder`, `120 tahun`, `2 lokomotif`), sedangkan teks TTS menuliskannya sebagai kata (`tiga puluh satu ton`, `sembilan belas nol lima`, `dua ratus meter`, `enam koma lima persen`, `dua silinder`, `seratus dua puluh tahun`, `dua lokomotif`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-sejarah.md`)
- [x] Varian sesuai jenis konten (`kisah-sejarah`, default The Architales, disesuaikan ke batas maksimal 60 detik)
- [x] Topik lolos 5 tes topik
- [x] Fakta, sumber primer/institusi & teknik, batas bukti, bagian dibuang, dan bagian ilustratif tercatat
- [x] Kalimat pertama berupa pernyataan membalik asumsi (Inversion Hook), bukan pertanyaan
- [x] Tanpa pembuka ("Halo", "Tahukah kamu"), tanpa pola "bukan X, tapi Y", dan tanpa deret tiga kata dipaksakan
- [x] Rahasia teknik baru terbuka di Beat 4 setelah skala dan ancaman terbangun
- [x] Ada peta lokasi di awal dan nama tempat lengkap disebut sekali ("Ambarawa menuju Bedono di Kabupaten Semarang, Jawa Tengah")
- [x] Ada analogi sehari-hari Indonesia ("seperti rantai sepeda di atas gir")
- [x] Tiap angka (`31 ton`, `1905`, `+474 → +711 mdpl`, `6,5%`, `4 silinder / 2 khusus roda gigi`, `>120 tahun`, `2 lokomotif`) punya properti di layar dan pembanding skala manusia
- [x] Tiap kalimat bisa digambar dalam ruang 3D (`pov-3d`)
- [x] Penutup berisi warisan hari ini + satu pertanyaan pemantik komentar, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai anggaran 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (124 kata; estimasi ~53,9 detik termasuk buffer penutup)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2)
- **Date:** 2027-01-01
