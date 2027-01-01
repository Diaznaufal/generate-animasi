# Paradox Reveal Script: Longspan LRT Kuningan — Jembatan Kereta Beton Lengkung 148 Meter Tanpa Tiang Tengah

## 1. Narration Parameters
- **Variant:** Kisah Sejarah (`formats/kisah-sejarah.md`, batas durasi maksimal 60 detik sesuai aturan pemilik)
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; bidikan kamera dunia 3D dirancang rinci di Gate 4)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, sesuai kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata via `ffprobe` pada tahap produksi suara)
- **Target Duration:** Maksimal 60 detik (estimasi ~54,0 detik total termasuk buffer penutup 24 frame / ~0,8 detik; <= 1.800 frame @ 30fps)
- **Total Word Budget:** 120–130 kata (maksimal 60 detik termasuk jeda penutup pada ~140 WPM)
- **Actual Word Count:** 124 kata (estimasi ~53,2 detik bicara pada 2,33 kata/detik + 0,8 detik buffer = ~54,0 detik; tetap di bawah 60 detik meski tempo nyata turun hingga ~130 WPM)
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS, tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Pemeriksaan dilakukan lewat penelusuran web ke situs resmi Institut Teknologi Bandung (`itb.ac.id`), publikasi teknik sipil mahasiswa ITB (`clapeyronmedia.com`), kantor berita negara (`antaranews.com`), serta arsip liputan media nasional (`kompas.id`, `kontan.co.id`, `cnbcindonesia.com`, `bloombergtechnoz.com`, `cnnindonesia.com`) pada 2027-01-01. Berkas gambar kerja primer PT Adhi Karya/PT Cipta Graha Abadi dan sertifikat uji lengkap KKJTJ Kementerian PUPR tidak dibaca langsung dalam format PDF primer; batas bukti dicatat pada kolom status.

| Klaim | Sumber | Status / Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Jembatan lengkung bentang panjang (*longspan*) LRT Jabodebek terletak di Simpang Kuningan (pertemuan Jalan Gatot Subroto dan Jalan HR Rasuna Said), Jakarta Selatan, melayang pada level 4 di atas *underpass*, jalan arteri, dan *flyover* Tol Dalam Kota tanpa pilar di tengah persimpangan | (1) `antaranews.com` & `kompas.id`; (2) `clapeyronmedia.com` & `bloombergtechnoz.com` | **TERVERIFIKASI** — lokasi Simpang Kuningan (Gatot Subroto–HR Rasuna Said), posisi level 4 di atas *underpass* dan *flyover* tol, serta bentang tanpa tiang tengah konsisten lintas sumber | Beat 1 (bentang tanpa tiang tengah di atas tol Jakarta), Beat 2 (peta Jakarta Selatan + pin `Simpang Kuningan`), Beat 3 (4 lapis jalan padat) |
| Struktur jembatan dirancang oleh insinyur sipil Indonesia lulusan Teknik Sipil ITB, Ir. Arvilla Delitriana (PT Cipta Graha Abadi), dan dibangun oleh PT Adhi Karya (Persero) Tbk dengan seremoni pengecoran terakhir (*last casting*) pada 11 November 2019 | (1) `itb.ac.id` (profil alumni Teknik Sipil ITB); (2) `antaranews.com`, `kompas.id`, & `kontan.co.id` | **TERVERIFIKASI** — perancang Arvilla Delitriana (ITB), kontraktor PT Adhi Karya, dan tanggal penyambungan akhir `11 November 2019` konsisten lintas sumber institusi dan media arsip | Beat 2, kartu nama `Ir. Arvilla Delitriana (ITB)` dan papan `11 November 2019` |
| Bentang utama (*main span*) jembatan sepanjang 148 meter dengan radius lengkung tajam 115 meter, total bobot material beton boks (*concrete box girder*) sekitar 9.688,8 ton, serta berdiri di atas pilar setinggi 20 meter dan 16 meter | (1) `antaranews.com` & `clapeyronmedia.com` (148 m, radius 115 m, 9.688,8 ton); (2) `cnbcindonesia.com`, `kompas.id`, & `bloombergtechnoz.com` (pilar 20 m & 16 m) | **TERVERIFIKASI** — bentang `148 m`, radius `115 m`, dan bobot `9.688,8 ton` konsisten lintas beberapa sumber; di narasi disebut "hampir sembilan ribu tujuh ratus ton" sambil menampilkan angka eksak `9.688,8 Ton` di papan layar | Beat 1 (`148 m`), Beat 2 (papan `9.688,8 Ton`, busur `Radius 115 m`), Beat 4 (pilar `20 m & 16 m`) |
| Pembangunan memakai metode *balanced cantilever* (*cast in situ*): segmen demi segmen boks beton dicor seimbang ke kiri dan kanan dari tiap pilar utama hingga bertemu di tengah di atas arus tol aktif tanpa menutup jalan; bentuk melengkung tajam memicu gaya puntir (*torsi*) besar yang ditahan oleh struktur boks beton berongga serta kabel baja prategang (*post-tensioning* horizontal dan vertikal) pada badan jembatan dan pilar | (1) `kompas.id` & `clapeyronmedia.com`; (2) `cnbcindonesia.com`, `bloombergtechnoz.com`, & dokumentasi teknik sipil *balanced cantilever* LRT Kuningan | **TERVERIFIKASI (PRINSIP REKAYASA)** — metode *balanced cantilever* di atas tol aktif, tantangan gaya puntir (*torsi*) akibat radius 115 m, serta penguncian dengan tendon prategang konsisten lintas publikasi teknik sipil dan liputan; gambar detail jumlah tendon primer tidak disebut di narasi | Beat 3 (panah gaya puntir / torsi pada tikungan 115 m), Beat 4 (peraga analogi pikulan dua ember, animasi *balanced cantilever*, dan irisan boks beton berkabel prategang) |
| Pada 11 November 2019, jembatan ini meraih dua penghargaan dari Museum Rekor-Dunia Indonesia (MURI): jembatan kereta boks beton lengkung dengan bentang terpanjang dan radius terkecil di Indonesia, serta pengujian *axial static loading test* pada pondasi *bored pile* dengan beban terbesar di Indonesia (4.400 ton); kini dilintasi rangkaian LRT Jabodebek setiap hari (dengan kelayakan struktur tersertifikasi KKJTJ Kementerian PUPR) | (1) `antaranews.com` & `kontan.co.id` (dua Rekor MURI 11 November 2019 & uji beban 4.400 ton); (2) `kompas.id` & `cnnindonesia.com` (uji laik KKJTJ PUPR & operasi LRT Jabodebek) | **TERVERIFIKASI** — kedua rekor MURI, beban uji pondasi `4.400 ton`, dan operasional LRT harian konsisten lintas sumber; rekor ditulis khusus sebagai rekor MURI sesuai lembaga pencatat | Beat 5, lencana `2 Rekor MURI · 2019`, papan `Uji Pondasi 4.400 Ton`, dan kereta LRT Jabodebek melintas di atas persimpangan |
| Figur teknisi/insinyur proyek dan pengendara kendaraan di jalan tol bawah (`Person` rig standar `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`) | Ilustrasi proporsi skala manusia (~1,7 m) terhadap boks beton, tinggi pilar, dan rangkaian LRT modern (bukan karikatur wajah Ir. Arvilla Delitriana) | **ILUSTRATIF** — tanpa nama, tanpa dialog kutipan, mengenakan pakaian kerja modern (helm dan rompi keselamatan proyek) | Pembanding skala di Beat 1, Beat 3, Beat 4, dan Beat 5 |

- **Rekaan / ilustratif (bukan klaim sejarah):**
  - Analogi "seperti pikulan dua ember sama berat agar seimbang" adalah analogi buatan penulis agar penonton Indonesia langsung memahami prinsip kesetimbangan momen kiri-kanan pada metode *balanced cantilever*.
  - Figur pekerja proyek tanpa nama, deretan mobil di tol bawah, serta panah merah gaya puntir (*torsi*) dan tarikan kabel baja prategang pada Beat 3–4 adalah ilustrasi edukatif untuk memperjelas skala dan mekanika struktur.
- **Dibuang saat cek fakta (tidak masuk narasi):**
  - **Klaim superlatif "jembatan kereta lengkung terpanjang di dunia":** sempat muncul di beberapa kutipan media populer, namun tidak ada sertifikasi lembaga pencatat rekor dunia yang diverifikasi langsung; dibuang sesuai aturan profil channel, dan naskah hanya memakai rekor resmi MURI.
  - **Polemik 2023 soal kecepatan kereta ~20 km/jam di tikungan:** fakta bahwa kereta melambat di tikungan tajam radius 115 m karena batas ruang kota terverifikasi oleh Kemenhub dan KKJTJ, tetapi tidak dimasukkan ke narasi 60 detik agar fokus tetap utuh pada mekanika konstruksi *balanced cantilever* dan torsi (dapat disinggung singkat di deskripsi `UPLOAD.md`).
  - **Singkatan tambahan (`ITB`, `PT`, `HR`, `PUPR`, `KKJTJ`) dan satuan tertulis (`ton`, `m`) dalam teks suara bersih:** ditempatkan hanya pada kartu/properti layar dan deskripsi `UPLOAD.md`; `LRT` dibaca otomatis sebagai `el-er-te` dan `MURI` diberi panduan lafal `Muri` agar Edge-TTS terdengar alami.

## 3. Narasi Utuh (Clean TTS Text)

Jembatan kereta beton seratus empat puluh delapan meter ini menikung tajam di atas tol Jakarta tanpa tiang tengah.

Inilah jembatan LRT Simpang Kuningan, Jakarta Selatan, rancangan Insinyur Arvilla Delitriana. Tersambung tahun dua ribu sembilan belas, bobotnya hampir sembilan ribu tujuh ratus ton dengan radius seratus lima belas meter.

Persimpangan bertingkat di bawahnya terlalu padat untuk tiang baru. Tikungan tajamnya juga memicu gaya puntir yang bisa memelintir beton.

Rahasianya seperti pikulan dua ember sama berat agar seimbang. Segmen beton dicor berimbang kiri kanan dari pilar hingga bertemu di atas tol. Kabel baja prategang di dalam boks dan pilar mengunci gaya puntirnya.

Jembatan ini meraih dua rekor MURI, termasuk uji pondasi empat ribu empat ratus ton, dan kini dilewati LRT tiap hari. Pernah lewat di bawahnya?

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [dramatic, grounded] Jembatan kereta beton seratus empat puluh delapan meter ini menikung tajam di atas tol Jakarta tanpa tiang tengah.
NARATOR: [curious, clear] Inilah jembatan LRT Simpang Kuningan, Jakarta Selatan, rancangan Insinyur Arvilla Delitriana. Tersambung tahun dua ribu sembilan belas, bobotnya hampir sembilan ribu tujuh ratus ton dengan radius seratus lima belas meter.
NARATOR: [tense, steady] Persimpangan bertingkat di bawahnya terlalu padat untuk tiang baru. Tikungan tajamnya juga memicu gaya puntir yang bisa memelintir beton.
NARATOR: [explanatory, engaged] Rahasianya seperti pikulan dua ember sama berat agar seimbang. Segmen beton dicor berimbang kiri kanan dari pilar hingga bertemu di atas tol. Kabel baja prategang di dalam boks dan pilar mengunci gaya puntirnya.
NARATOR: [warm, proud] Jembatan ini meraih dua rekor MURI, termasuk uji pondasi empat ribu empat ratus ton, dan kini dilewati LRT tiap hari. Pernah lewat di bawahnya?

## 4. Beat Sheet (Rancangan Awal untuk Panggung `pov-3d`)

| # | Beat | Narasi | Kata | Gambar & framing (`pov-3d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Inversion Hook (0–7,7 dtk) | "Jembatan kereta beton seratus empat puluh delapan meter ini menikung tajam di atas tol Jakarta tanpa tiang tengah." | 18 | Kamera 3D berdiri rendah di tepi Simpang Kuningan sejajar bahu figur teknisi `Person` (~1,7 m) menengadah moderat (<= 60 derajat) melewati arus mobil di *flyover* Tol Dalam Kota menuju jembatan boks beton melengkung di level 4 saat rangkaian LRT meluncur di tikungan, lalu menarik mundur memperlihatkan ruang kosong `148 m` tanpa satu pun pilar di tengah persimpangan; `CoverBadge` `THE ARCHITALES` tampil sejak frame 0. | Mistar lengkung `148 m`, penanda `Tanpa Tiang Tengah`, figur pembanding `1,7 m` | Siang cerah Jakarta (`day`) |
| **2** | Skala & Geografi (7,7–20,6 dtk) | "Inilah jembatan LRT Simpang Kuningan, Jakarta Selatan, rancangan Insinyur Arvilla Delitriana. Tersambung tahun dua ribu sembilan belas, bobotnya hampir sembilan ribu tujuh ratus ton dengan radius seratus lima belas meter." | 30 | Potong ke sudut tiga perempat di ruang gambar proyek menghadap meja peta Jakarta Selatan (peta pertemuan Gatot Subroto–HR Rasuna Said dan pin `Simpang Kuningan` dipetakan ke meja via `affineTo`) bersama kartu nama `Ir. Arvilla Delitriana (ITB)`, lalu meluncur keluar ke lanskap 3D Simpang Kuningan menampakkan lengkungan utuh boks beton dengan busur `Radius 115 m` dan papan bobot `9.688,8 Ton` di atas persimpangan. | Peta Jakarta Selatan + pin `Simpang Kuningan`, kartu `Ir. Arvilla Delitriana (ITB)`, papan `11 November 2019`, label `9.688,8 Ton`, busur `Radius 115 m` | Siang cerah (`day`) |
| **3** | Ancaman (20,6–28,8 dtk) | "Persimpangan bertingkat di bawahnya terlalu padat untuk tiang baru. Tikungan tajamnya juga memicu gaya puntir yang bisa memelintir beton." | 19 | Potong ke sudut tinggi tiga perempat (pitch <= 65 derajat) memperlihatkan irisan padat empat lapis jalan (*underpass*, arteri, *flyover* tol, dan jalur LRT) dengan siluet tiang fiktif di tengah tol dicoret merah, lalu mendekat menyamping ke badan jembatan lengkung saat panah merah melingkar menunjukkan gaya puntir (*torsi*) yang memelintir boks beton ke arah luar tikungan. | Label `4 Lapis Jalan`, tanda silang `Tiang Tengah`, panah melingkar `Gaya Puntir (Torsi)` | Gelap tegang (`tension` / `night`) |
| **4** | Rahasia Teknik (28,8–42,9 dtk) | "Rahasianya seperti pikulan dua ember sama berat agar seimbang. Segmen beton dicor berimbang kiri kanan dari pilar hingga bertemu di atas tol. Kabel baja prategang di dalam boks dan pilar mengunci gaya puntirnya." | 33 | Kamera 3D menghadap figur `Person` peraga analogi pikulan dua ember sama berat yang seimbang di atas satu tumpuan bahu, lalu memotong ke dua pilar beton utama (`20 m & 16 m`) di Simpang Kuningan tempat segmen boks beton tumbuh sepasang demi sepasang ke kiri dan kanan (*balanced cantilever*) hingga bertemu di tengah di atas arus mobil yang terus mengalir; kamera lalu menyelam ke irisan rongga boks beton dan pilar yang menyala biru menampakkan jalur kabel baja prategang horizontal dan vertikal mengunci panah torsi hingga stabil. | Peraga `Pikulan 2 Ember`, label `Balanced Cantilever`, papan pilar `20 m & 16 m`, irisan `Kabel Baja Prategang`, kartu sumber kecil (`ITB; Antara; Kompas; Clapeyron`) | Biru analitis (`aha` / `cold`) |
| **5** | Warisan & CTA (42,9–54,0 dtk) | "Jembatan ini meraih dua rekor MURI, termasuk uji pondasi empat ribu empat ratus ton, dan kini dilewati LRT tiap hari. Pernah lewat di bawahnya?" | 24 | Kamera 3D berdiri di samping *flyover* bermandikan cahaya senja keemasan Jakarta saat rangkaian LRT Jabodebek melaju mulus menyusuri lengkungan beton di atas arus kendaraan kota, memunculkan lencana `2 Rekor MURI · 2019` dan papan `Uji Pondasi 4.400 Ton`, lalu menarik mundur tiga perempat menampakkan siluet utuh jembatan lengkung dan menahan gambar payoff hingga akhir buffer penutup. | Lencana `2 Rekor MURI · 2019`, papan `Uji Pondasi 4.400 Ton`, penanda `LRT Jabodebek` | Keemasan (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk The Architales; nada utama dijaga tegas dan bercerita untuk sejarah rekayasa).
- **Kalimat terakhir yang menggemakan hook:** "Jembatan ini meraih dua rekor MURI, termasuk uji pondasi empat ribu empat ratus ton, dan kini dilewati LRT tiap hari." (ditutup pertanyaan pemantik komentar "Pernah lewat di bawahnya?" sesuai `formats/kisah-sejarah.md`).

## 5. Pronunciation & Phonetic Glossary
- MURI: `[Phonetic: Muri]`
- `LRT` dibiarkan huruf kapital agar `scripts/tts-text.mjs` mengejanya otomatis menjadi `el-er-te` bagi suara, sementara caption tetap menampilkan `LRT`.
- Tidak ada singkatan huruf kapital lain (`ITB`, `PT`, `HR`, `PUPR`, `KKJTJ`) di teks suara bersih agar narasi mengalir alami dalam bahasa Indonesia; singkatan resmi tersebut tampil hanya pada kartu layar dan deskripsi `UPLOAD.md`.
- **Catatan caption:** Angka dan tahun ditulis sebagai angka pada caption dan properti layar (`148 meter`, `2019`, `9.700 ton`, `115 meter`, `2 ember`, `2 rekor MURI`, `4.400 ton`), sedangkan teks TTS menuliskannya sebagai kata (`seratus empat puluh delapan meter`, `dua ribu sembilan belas`, `sembilan ribu tujuh ratus ton`, `seratus lima belas meter`, `dua ember`, `dua rekor MURI`, `empat ribu empat ratus ton`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-sejarah.md`)
- [x] Varian sesuai jenis konten (`kisah-sejarah`, default The Architales, disesuaikan ke batas maksimal 60 detik)
- [x] Topik lolos 5 tes topik
- [x] Fakta, sumber akademis/institusi & media arsip, batas bukti, bagian dibuang, dan bagian ilustratif tercatat
- [x] Kalimat pertama berupa pernyataan membalik asumsi (Inversion Hook), bukan pertanyaan
- [x] Tanpa pembuka ("Halo", "Tahukah kamu"), tanpa pola "bukan X, tapi Y", dan tanpa deret tiga kata dipaksakan
- [x] Rahasia teknik baru terbuka di Beat 4 setelah skala dan ancaman terbangun
- [x] Ada peta lokasi di awal dan nama tempat lengkap disebut sekali ("Simpang Kuningan, Jakarta Selatan")
- [x] Ada analogi sehari-hari Indonesia ("seperti pikulan dua ember sama berat agar seimbang")
- [x] Tiap angka (`148 m`, `2019`, `9.688,8 ton`, `115 m`, `2 ember`, `2 rekor MURI`, `4.400 ton`) punya properti di layar dan pembanding skala manusia/mobil
- [x] Tiap kalimat bisa digambar dalam ruang 3D (`pov-3d`)
- [x] Penutup berisi warisan hari ini + satu pertanyaan pemantik komentar, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai anggaran 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (124 kata; estimasi ~54,0 detik termasuk buffer penutup)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2)
- **Date:** 2027-01-01
