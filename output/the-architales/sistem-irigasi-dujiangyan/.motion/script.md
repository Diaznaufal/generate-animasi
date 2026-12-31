# Paradox Reveal Script: Sistem Irigasi Dujiangyan — Pengendali Banjir Tanpa Tembok Bendungan Sejak 256 SM

## 1. Narration Parameters
- **Variant:** Kisah Sejarah (`formats/kisah-sejarah.md`, batas durasi maksimal 60 detik sesuai aturan pemilik)
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; bidikan kamera dunia 3D dirancang rinci di Gate 4)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, sesuai kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata via `ffprobe` di tahap produksi suara)
- **Target Duration:** Maksimal 60 detik (estimasi ~53,1 detik total termasuk buffer penutup 24 frame / ~0,8 detik; <= 1.800 frame @ 30fps)
- **Total Word Budget:** 120–130 kata (maksimal 60 detik termasuk jeda penutup pada ~140 WPM)
- **Actual Word Count:** 122 kata (estimasi ~52,3 detik bicara pada 2,33 kata/detik + 0,8 detik buffer = ~53,1 detik; tetap di bawah 60 detik meski tempo nyata turun hingga ~128 WPM)
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS, tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Pemeriksaan dilakukan lewat penelusuran web ke arsip resmi UNESCO World Heritage Centre (*Mount Qingcheng and the Dujiangyan Irrigation System*, terdaftar tahun 2000, `whc.unesco.org`), kajian teknik hidraulika akademis tentang aliran belokan dan pemisahan sedimen pada Dujiangyan (*MDPI Water*, repositori *University of Leeds / White Rose*, dan *ResearchGate*), serta rujukan arkeologi busana Tiongkok abad ke-3 SM (Emperor Qin Shi Huang's Mausoleum Site Museum Xi'an, National Museum of China, dan manuskrip bambu Qin Universitas Peking *Zhiyi*) pada 2026-12-31. Naskah lengkap PDF jurnal hidraulika dan naskah kronik *Shiji* primer tidak dibaca utuh halaman demi halaman; batas bukti dicatat pada kolom status.

| Klaim | Sumber | Status / Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Sistem Irigasi Dujiangyan berada di Sungai Min (*Minjiang*), Provinsi Sichuan, Tiongkok, mulai dibangun sekitar tahun 256 SM oleh Li Bing (gubernur wilayah Shu di bawah Negara Qin) tanpa menutup aliran sungai dengan tembok bendungan | (1) Arsip resmi UNESCO World Heritage Centre (`whc.unesco.org`, insc. 2000); (2) Publikasi kajian hidraulika Dujiangyan (*MDPI Water* / *ResearchGate*) | **TERVERIFIKASI** — lokasi Sungai Min di Sichuan, tahun pembangunan `~256 SM`, perancang `Li Bing`, dan prinsip pengendalian tanpa tembok penutup sungai konsisten lintas sumber resmi dan akademis | Beat 1 (hook tanpa bendungan), Beat 2 (peta Sichuan + pin `Dujiangyan, Sichuan`, papan `256 SM`), Beat 4 (kartu nama `Li Bing`) |
| Tiga komponen utama hulu Dujiangyan: pulau tanggul berbentuk moncong ikan (*Yuzui*) yang dibangun memakai keranjang bambu berisi batu (*zhulong*) untuk membelah sungai menjadi saluran dalam dan luar, ambang pelimpah rendah (*Feishayan*), serta bukaan tebing berpahat (*Baopingkou*) di Bukit Lidui selebar sekitar 20 meter (20–30 m pada bagian mulutnya) | (1) Arsip resmi UNESCO World Heritage Centre (`whc.unesco.org`); (2) Kajian hidraulika & pemodelan numerik Dujiangyan (*MDPI Water* & *White Rose / University of Leeds*) | **TERVERIFIKASI (RENTANG LEBAR)** — tiga komponen utama (`Yuzui`, `Feishayan`, `Baopingkou`) dan penggunaan keranjang batu-bambu (`zhulong`) konsisten; lebar bukaan `Baopingkou` tercatat sekitar `20 m` pada mulut utamanya (rentang `20–30 m` pada penampang berbeda), sehingga narasi menyebut angka konservatif "selebar dua puluh meter" | Beat 2 (mistar `~20 m` pada celah tebing `Baopingkou` dengan pembanding figur `1,7 m`), Beat 4 (label `Yuzui`, `Feishayan`, `Baopingkou`, keranjang `Zhulong`) |
| Sebelum Dujiangyan dibangun, Sungai Min kerap memicu banjir musiman sekaligus kekeringan di Dataran Chengdu; membendung sungai pegunungan berkerikil dengan tembok penuh memicu penumpukan sedimen dan memutus aliran | (1) Arsip resmi UNESCO World Heritage Centre (`whc.unesco.org`); (2) Literatur teknik hidraulika aliran sedimen Dujiangyan (*ResearchGate* & *MDPI Water*) | **TERVERIFIKASI** — masalah banjir-kemarau Dataran Chengdu dan beban kerikil/pasir berat Sungai Min tercatat pada dokumen UNESCO serta analisis sedimen hidraulika | Beat 3 (luapan Sungai Min menuju Dataran Chengdu, perbandingan sketsa tembok bendungan tersumbat lumpur) |
| Pembagian arus otomatis berbasis belokan sungai dan arus sekunder (*bend flow*): saat kemarau sekitar 60% air mengalir ke saluran dalam (*Neijiang*) untuk irigasi dan 40% ke saluran luar (*Waijiang*); saat banjir rasio berbalik sehingga sekitar 60% air bah diarahkan ke saluran luar sementara pusaran belokan dan ambang *Feishayan* membuang sekitar 80% (hingga >90%) kerikil dan pasir dasar kembali ke sungai luar | (1) Kajian mekanika fluida & model aliran sekunder Dujiangyan (*MDPI Water* & *ResearchGate*); (2) Arsip resmi UNESCO World Heritage Centre (`whc.unesco.org`) | **TERVERIFIKASI (RASIO PERKIRAAN HIDRAULIKA)** — rasio `~60/40` yang berbalik antar-musim dan pembuangan mayoritas sedimen (`~80%`) melalui aliran sekunder belokan + `Feishayan` konsisten di jurnal teknik; batas bukti: angka tersebut rasio desain/rata-rata hidraulika yang tetap dibantu pengerukan berkala, bukan persentase mutlak tanpa perawatan | Beat 4 (analogi selokan berbelok berbibir rendah, penanda `Kemarau 60% Sawah`, `Banjir 60% Luar`, `~80% Kerikil Terbuang`) |
| Setelah lebih dari 2.250 tahun dengan perawatan dan pengerukan berkala, sistem Dujiangyan masih mengairi Dataran Chengdu seluas sekitar 668.700 hektar (>530.000–668.700 ha tergantung cakupan wilayah irigasi modern) dan masuk daftar Warisan Dunia UNESCO tahun 2000 | (1) Arsip resmi UNESCO World Heritage Centre (`whc.unesco.org`, insc. 2000); (2) Kajian warisan hidraulika Dujiangyan (*MDPI Water* / dokumentasi situs) | **TERVERIFIKASI** — status Warisan Dunia UNESCO tahun `2000`, usia operasional `>2.250 tahun`, perawatan berkala historis-modern, dan luas irigasi modern `>600.000 ha` (UNESCO mencatat `668.700 ha`) konsisten lintas sumber; narasi menyebut frasa aman "lebih dari enam ratus ribu hektar" | Beat 5 (kartu `>2.250 Tahun · 668.700 ha`, lencana `Warisan Dunia UNESCO · 2000`, hamparan sawah Chengdu) |
| Pakaian pejabat dan pekerja Tiongkok era Negara Qin (~256 SM) untuk figur `Li Bing` (`qin-pejabat-256sm`) dan pekerja tanggul (`qin-pekerja-256sm`, `Person` rig `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`): jubah panjang berkerah silang dan ikat pinggang kain (*shenyi*) plus penutup kepala pejabat (*guan*) untuk Li Bing, serta baju pendek (*ru*) dan celana kerja (*ku*) bersabuk kain untuk pekerja | (1) Koleksi Emperor Qin Shi Huang's Mausoleum Site Museum (Xi'an) & National Museum of China (Beijing); (2) Kajian manuskrip bambu Qin Universitas Peking (*Zhiyi* / *Making Clothes*) | **REKONSTRUKSI** — potongan dasar `shenyi`, `ru-ku`, ikat pinggang, dan tutup kepala pejabat abad ke-3 SM bersumber dari arkeologi Qin; bentuk rig `Kit.tsx` dan palet warna kain disederhanakan karena tidak ada potret primer Li Bing, tanpa wajah karikatur | Kostum figur tanpa wajah di Beat 2, Beat 3, dan Beat 4 (ditambah ke `costumes.ts` dengan status `rekonstruksi` sebelum Gate 4); pengunjung modern di Beat 1 dan Beat 5 memakai pakaian harian modern |

- **Rekaan / ilustratif (bukan klaim sejarah):**
  - Analogi "seperti selokan berbelok berbibir rendah" adalah analogi buatan penulis untuk menjelaskan arus sekunder belokan sungai (*bend flow*) dan ambang pelimpah *Feishayan* agar langsung dipahami penonton Indonesia.
  - Figur pekerja tanpa nama yang menyusun keranjang batu *zhulong*, adegan skematis tembok bendungan tersumbat lumpur di Beat 3, serta panah aliran air 60/40 dan butiran kerikil melompati ambang *Feishayan* di Beat 4 adalah ilustrasi edukatif untuk memperjelas skala dan mekanika fluida.
  - Li Bing ditampilkan sebagai figur tanpa wajah (dikenali dari pakaian pejabat era Negara Qin dan kartu nama `Li Bing`), tanpa dialog kutipan rekaan.
- **Dibuang saat cek fakta (tidak masuk narasi):**
  - **Klaim "tidak pernah butuh perawatan" atau "tidak pernah banjir sama sekali":** gugur oleh catatan sejarah pengerukan rutin saluran dalam dan perbaikan berkala tanggul sejak zaman Qin hingga modern; narasi secara jujur menyebut "Tetap dirawat berkala".
  - **Kisah rakyat pemecahan batu api-air dan peran putra Li Bing (Er Lang):** tergolong tradisi/legenda lisan belakangan yang belum terkonfirmasi di catatan kronik paling awal; tidak dimasukkan agar fokus pada mekanisme hidraulika yang terverifikasi.
  - **Istilah Mandarin panjang (*Yuzui*, *Feishayan*, *Baopingkou*, *Zhulong*, *Neijiang*, *Waijiang*) dan istilah akademis (*secondary helical flow*) dalam teks suara bersih:** dijelaskan dengan bahasa Indonesia yang lugas di narasi ("tanggul moncong ikan", "celah tebing", "ambang pelimpah", "pusaran belokan"), sementara nama komponen asli (`Yuzui`, `Feishayan`, `Baopingkou`) tampil sebagai label properti di layar.

## 3. Narasi Utuh (Clean TTS Text)

Di Sungai Min, sistem pengendali banjir kuno masih mengairi ratusan ribu hektar sawah tanpa tembok bendungan.

Inilah Dujiangyan di Sichuan, Tiongkok, dibangun tahun dua ratus lima puluh enam sebelum Masehi. Tanggul batunya membelah sungai menuju celah tebing selebar dua puluh meter.

Dulu, luapan Sungai Min kerap menenggelamkan Dataran Chengdu, sementara kemarau mengeringkan sawah. Menutup sungai dengan tembok membuat lumpur menumpuk.

Rahasianya seperti selokan berbelok berbibir rendah. Insinyur Li Bing memecah sungai lewat tanggul moncong ikan. Saat kemarau, enam puluh persen air mengalir ke sawah. Saat banjir, pusaran belokan membalik aliran dan melempar kerikil lewat ambang pelimpah.

Tetap dirawat berkala, sistem tanpa bendungan ini mengairi lebih dari enam ratus ribu hektar lahan dan masuk Warisan Dunia UNESCO. Sungai Indonesia mana yang cocok menirunya?

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [dramatic, grounded] Di Sungai Min, sistem pengendali banjir kuno masih mengairi ratusan ribu hektar sawah tanpa tembok bendungan.
NARATOR: [curious, clear] Inilah Dujiangyan di Sichuan, Tiongkok, dibangun tahun dua ratus lima puluh enam sebelum Masehi. Tanggul batunya membelah sungai menuju celah tebing selebar dua puluh meter.
NARATOR: [tense, steady] Dulu, luapan Sungai Min kerap menenggelamkan Dataran Chengdu, sementara kemarau mengeringkan sawah. Menutup sungai dengan tembok membuat lumpur menumpuk.
NARATOR: [explanatory, engaged] Rahasianya seperti selokan berbelok berbibir rendah. Insinyur Li Bing memecah sungai lewat tanggul moncong ikan. Saat kemarau, enam puluh persen air mengalir ke sawah. Saat banjir, pusaran belokan membalik aliran dan melempar kerikil lewat ambang pelimpah.
NARATOR: [warm, proud] Tetap dirawat berkala, sistem tanpa bendungan ini mengairi lebih dari enam ratus ribu hektar lahan dan masuk Warisan Dunia UNESCO. Sungai Indonesia mana yang cocok menirunya?

## 4. Beat Sheet (Rancangan Awal untuk Panggung `pov-3d`)

| # | Beat | Narasi | Kata | Gambar & framing (`pov-3d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Inversion Hook (0–6,9 dtk) | "Di Sungai Min, sistem pengendali banjir kuno masih mengairi ratusan ribu hektar sawah tanpa tembok bendungan." | 16 | Kamera 3D berdiri rendah di ujung pulau tanggul batu *Yuzui* sejajar bahu figur pengunjung `Person` (~1,7 m) melihat arus deras Sungai Min terbelah mulus ke kiri dan kanan tanpa dinding bendungan, lalu menyapu melampaui tanggul menuju hamparan saluran irigasi; `CoverBadge` `THE ARCHITALES` tampil sejak frame 0. | Label `Sungai Min`, penanda `Tanpa Tembok Bendungan`, figur pembanding `1,7 m` | Siang lembah cerah (`day`) ke sorot teknis (`aha`) |
| **2** | Skala & Geografi (6,9–17,6 dtk) | "Inilah Dujiangyan di Sichuan, Tiongkok, dibangun tahun dua ratus lima puluh enam sebelum Masehi. Tanggul batunya membelah sungai menuju celah tebing selebar dua puluh meter." | 25 | Potong ke sudut tiga perempat menghadap meja peta Tiongkok–Sichuan (peta aliran Sungai Min menuju Dataran Chengdu dan pin `Dujiangyan, Sichuan` dipetakan ke permukaan meja via `affineTo`) dengan papan tahun `256 SM`, lalu meluncur ke sudut sisi tebing menghadap celah batu berpahat *Baopingkou* selebar `20 m` dengan figur pekerja `1,7 m` berdiri di tepi tebing sebagai pembanding skala. | Peta Sichuan + pin `Dujiangyan, Sichuan`, papan `256 SM`, label `Yuzui` & `Baopingkou`, mistar celah `20 m` | Terang-lapang (`day`) |
| **3** | Ancaman (17,6–25,7 dtk) | "Dulu, luapan Sungai Min kerap menenggelamkan Dataran Chengdu, sementara kemarau mengeringkan sawah. Menutup sungai dengan tembok membuat lumpur menumpuk." | 19 | Potong ke tepi Dataran Chengdu saat langit mendung dan luapan Sungai Min naik menghantam permukiman lalu beralih cepat ke tanah sawah retak kering, kemudian memotong ke model irisan 3D tembok bendungan konvensional yang dengan cepat dipenuhi tumpukan kerikil-lumpur kecokelatan hingga meluap dan retak. | Label `Dataran Chengdu`, penanda `Banjir & Kemarau`, indikator `Lumpur Menumpuk` pada tembok buntu | Mendung tegang (`tension`) |
| **4** | Rahasia Teknik (25,7–41,1 dtk) | "Rahasianya seperti selokan berbelok berbibir rendah. Insinyur Li Bing memecah sungai lewat tanggul moncong ikan. Saat kemarau, enam puluh persen air mengalir ke sawah. Saat banjir, pusaran belokan membalik aliran dan melempar kerikil lewat ambang pelimpah." | 36 | Kamera 3D menghadap meja peraga analogi selokan berbelok dengan bibir pelimpah samping, potong ke tepi tanggul *Yuzui* menampilkan figur tanpa wajah `Li Bing` (kartu nama + busana `qin-pejabat-256sm`) dan pekerja (`qin-pekerja-256sm`) menyusun keranjang batu *zhulong*, lalu naik ke sudut tiga perempat tinggi memperlihatkan dua fase aliran: fase kemarau (`60%` masuk saluran dalam menuju sawah) lalu fase banjir (pusaran belokan membalik aliran `60%` ke luar dan melempar `~80%` kerikil melompati ambang rendah *Feishayan*). | Peraga `Selokan Berbelok`, kartu nama `Li Bing`, label `Yuzui · Feishayan · Baopingkou`, meteran `Kemarau 60% Sawah` / `Banjir 60% Luar`, `~80% Kerikil Terbuang`, kartu sumber kecil (`UNESCO 2000; MDPI Water`) | Biru analitis (`aha` / `cold`) |
| **5** | Warisan & CTA (41,1–53,1 dtk) | "Tetap dirawat berkala, sistem tanpa bendungan ini mengairi lebih dari enam ratus ribu hektar lahan dan masuk Warisan Dunia UNESCO. Sungai Indonesia mana yang cocok menirunya?" | 26 | Kamera 3D berdiri di tepi saluran dalam *Baopingkou* bermandikan cahaya sore keemasan menampilkan air tenang mengalir keluar dari celah tebing menuju hamparan sawah hijau luas Dataran Chengdu bersama figur pengamat modern di jembatan kayu pinggir kanal, memunculkan kartu `>2.250 Tahun · 668.700 ha` dan lencana `Warisan Dunia UNESCO · 2000`, lalu menarik mundur tiga perempat menahan gambar payoff hingga akhir buffer penutup. | Kartu `>2.250 Tahun · Dirawat Berkala`, angka `668.700 ha`, lencana `Warisan Dunia UNESCO · 2000` | Keemasan (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk The Architales; nada utama dijaga tegas, bercerita, dan informatif untuk sejarah rekayasa).
- **Kalimat terakhir yang menggemakan hook:** "Tetap dirawat berkala, sistem tanpa bendungan ini mengairi lebih dari enam ratus ribu hektar lahan dan masuk Warisan Dunia UNESCO." (ditutup pertanyaan pemantik komentar "Sungai Indonesia mana yang cocok menirunya?" sesuai `formats/kisah-sejarah.md`).

## 5. Pronunciation & Phonetic Glossary
- Dujiangyan: `[Phonetic: Du-jiang-yan]`
- Sichuan: `[Phonetic: Si-cuan]`
- Chengdu: `[Phonetic: Ceng-du]`
- UNESCO: `[Phonetic: UNESCO]`
- Tidak ada istilah Mandarin panjang (*Yuzui*, *Feishayan*, *Baopingkou*, *Zhulong*) atau singkatan asing tidak baku dalam teks suara bersih agar Edge-TTS `id-ID-ArdiNeural` melafalkan seluruh kalimat secara alami dalam bahasa Indonesia.
- **Catatan caption:** Angka dan tahun ditulis sebagai angka pada caption dan properti layar (`256 SM`, `20 meter`, `60%`, `600.000 hektar`), sedangkan teks TTS menuliskannya sebagai kata (`dua ratus lima puluh enam sebelum Masehi`, `dua puluh meter`, `enam puluh persen`, `enam ratus ribu hektar`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-sejarah.md`)
- [x] Varian sesuai jenis konten (`kisah-sejarah`, default The Architales, disesuaikan ke batas maksimal 60 detik)
- [x] Topik lolos 5 tes topik
- [x] Fakta, sumber UNESCO/jurnal hidraulika/museum busana Qin, batas bukti, kostum rekonstruksi, bagian dibuang, dan bagian ilustratif tercatat
- [x] Kalimat pertama berupa pernyataan membalik asumsi (Inversion Hook), bukan pertanyaan
- [x] Tanpa pembuka ("Halo", "Tahukah kamu"), tanpa pola "bukan X, tapi Y", dan tanpa deret tiga kata dipaksakan
- [x] Rahasia teknik baru terbuka di Beat 4 setelah skala dan ancaman terbangun
- [x] Ada peta lokasi di awal dan nama tempat lengkap disebut sekali ("Sichuan, Tiongkok")
- [x] Ada analogi sehari-hari Indonesia ("seperti selokan berbelok berbibir rendah")
- [x] Tiap angka (`256 SM`, `20 m`, `60%`, `668.700 ha`, `2.250 tahun`, `2000`) punya properti di layar dan pembanding skala manusia nyata
- [x] Tiap kalimat bisa digambar dalam ruang 3D (`pov-3d`)
- [x] Penutup berisi warisan hari ini yang jujur (termasuk perawatan berkala dan status Warisan Dunia UNESCO) + satu pertanyaan pemantik komentar, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai anggaran 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (122 kata; estimasi ~53,1 detik termasuk buffer penutup)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2)
- **Date:** 2026-12-31
