# Paradox Reveal Script: Atap Temu Gelang Stadion Utama Gelora Bung Karno — Cincin Baja Tanpa Tiang Tengah

## 1. Narration Parameters
- **Variant:** Kisah Sejarah (`formats/kisah-sejarah.md`, batas durasi maksimal 60 detik sesuai aturan pemilik)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, sesuai kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata via `ffprobe` di tahap produksi suara)
- **Target Duration:** Maksimal 60 detik (estimasi ~54,8–58,1 detik termasuk buffer akhir 24 frame / ~0,8 detik; <= 1.800 frame @ 30fps)
- **Total Word Budget:** 120–135 kata (maksimal 60 detik termasuk jeda penutup pada ~140 WPM)
- **Actual Word Count:** 126 kata (estimasi ~54,0 detik bicara pada 2,33 kata/detik + 0,8 detik buffer = ~54,8 detik; aman di bawah 60 detik meski tempo nyata turun hingga ~132 WPM)
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS, tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Pemeriksaan dilakukan lewat penelusuran web ke portal resmi lembaga pengelola, jurnal sejarah akademis, esai museum internasional, dan repositori universitas pada 2026-12-26. Dokumen cetak biru asli (*as-built drawing*) dan berkas PDF penuh SK Gubernur belum dibaca langsung; batas bukti dicatat pada kolom status.

| Klaim | Sumber | Status / Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Stadion Utama Gelora Bung Karno berdiri di kawasan Senayan, Jakarta, dibangun sejak 8 Februari 1960 dan selesai pada Juli 1962 untuk Asian Games IV tahun 1962 atas gagasan Presiden Soekarno bersama tim perancang Uni Soviet (*Mosproekt-2*) dan kolaborasi arsitek Indonesia (termasuk Friedrich Silaban) | (1) Portal resmi Pusat Pengelolaan Komplek Gelora Bung Karno (`gbk.id`, BLU Kemensetneg RI); (2) Muhammad Rizaldy, Abdul Syukur & Humaidi, *"Sukarno dan Pembangunan Stadion Gelora Bung Karno di Senayan, 1959-1962"*, *PERIODE: Jurnal Sejarah dan Pendidikan Sejarah* (UNJ, `unj.ac.id`); (3) Da Hyung Jeong, *"Soviet Architectural Presence in Southeast Asia"*, MoMA *post* (`moma.org`) | **TERVERIFIKASI** — tahun pembangunan 1960–1962, lokasi Senayan Jakarta, dan kolaborasi perancangan konsisten di portal resmi serta publikasi akademis | Beat 2, peta lokasi Jakarta/Senayan dan papan tahun `1962` |
| Kapasitas awal Stadion Utama GBK saat selesai pada 1962 menampung lebih dari 100.000 penonton (tercatat sekitar 100.000–110.000 sebelum renovasi kursi tunggal menjadi ~77.000–78.000) | (1) Portal resmi PPKGBK (`gbk.id`); (2) Julius Pour, *Dari Gelora Bung Karno ke Gelora Bung Karno* (PT Grasindo) & ringkasan sejarah SUGBK | **TERVERIFIKASI** — angka "seratus ribu penonton" dipakai di narasi agar aman di dalam rentang sumber | Beat 2, penghitung kapasitas `100.000` |
| Struktur atap baja *temu gelang* SUGBK memiliki berat total sekitar 5.000 ton, terdiri dari 96 rangka penopang (*kapstan*) dengan bentang menjulur 48 meter ke dalam tribun dan 18 meter ke luar sebagai penyeimbang (panjang total 66 m; sebagian sumber membulatkan 65 m) | (1) Repositori akademik Universitas Brawijaya (`ub.ac.id`, tinjauan struktur bangunan bentang lebar SUGBK); (2) Arsitektur Indonesia (`arsitekturindonesia.org`) & catatan teknis struktur atap SUGBK | **TERVERIFIKASI (DATA TEKNIS SEKUNDER)** — angka 5.000 ton, 96 kapstan, 48 m dalam, dan 18 m luar konsisten lintas tinjauan akademik dan arsitektur; cetak biru primer belum dibaca langsung; selisih pembulatan 65 vs 66 m dihindari dengan menyebut bentang dalam `48 m` dan ekor luar `18 m` | Beat 1 (`5.000 ton`), Beat 2 (`48 m`), Beat 4 (`96 rangka`, `18 m`) |
| Prinsip kerja atap *temu gelang*: setiap rangka baja berfungsi sebagai kantilever berimbang (ekor luar 18 m mengimbangi bentang dalam 48 m), lalu seluruh 96 ujung rangka disambung melingkar 360 derajat membentuk sistem cincin tekan dan cincin tarik sehingga beban atap dan terpaan angin tersebar rata ke lingkar luar tanpa tiang penyangga di depan tribun | (1) Repositori akademik Universitas Brawijaya (`ub.ac.id`); (2) Arsitektur Indonesia (`arsitekturindonesia.org`) & kajian sejarah struktur SUGBK | **TERVERIFIKASI (PRINSIP STRUKTUR)** — mekanisme kantilever berimbang dan cincin melingkar penuh (*continuous ring*) konsisten di literatur arsitektur dan teknik sipil | Beat 3 & Beat 4, potongan melintang rangka baja dan diagram cincin mengunci beban |
| Stadion Utama GBK ditetapkan sebagai bangunan Cagar Budaya melalui SK Gubernur DKI Jakarta Nomor 475 Tahun 1993 dan struktur asli atap *temu gelang* masih berdiri serta dipertahankan hingga kini (termasuk pada renovasi Asian Games 2018) | (1) Portal Pemerintah Provinsi DKI Jakarta (`beritajakarta.id`) & rujukan SK Gubernur DKI Jakarta No. 475 Tahun 1993; (2) Repositori akademik Institut Teknologi Nasional Bandung (`itenas.ac.id`); (3) PPKGBK (`gbk.id`) | **TERVERIFIKASI** — nomor SK, tahun 1993, dan pelestarian atap asli konsisten lintas portal pemerintah dan repositori universitas; berkas PDF asli SK belum dibaca langsung | Beat 5, lencana `Cagar Budaya · 1993` |
| Figur penonton pembanding skala di tribun (warga/penonton era modern dengan pakaian kasual sederhana dari `Person` rig standar `motion-kit/art/Kit.tsx`) | Ilustrasi proporsi skala manusia modern (bukan tokoh sejarah bernama dan bukan adegan era kerajaan/perang) | **ILUSTRATIF** — tanpa nama, tanpa dialog kutipan, dan bebas anakronisme | Pembanding skala bentang `48 m` di Beat 1, Beat 2, dan Beat 3 |

- **Rekaan / ilustratif (bukan klaim sejarah):**
  - Analogi "seperti jungkat-jungkit" adalah analogi buatan penulis untuk menjelaskan prinsip kantilever berimbang (ekor luar 18 m menahan bentang dalam 48 m).
  - Figur penonton tanpa nama dan simulasi tiang fiktif yang menghalangi pandangan pada Beat 3 adalah ilustrasi edukatif, bukan peristiwa atau tokoh tertentu.
- **Dibuang saat cek fakta (tidak masuk narasi):**
  - **Klaim "sempat dianggap mustahil oleh insinyur Soviet" dan "terinspirasi air mancur Meksiko":** sering muncul di artikel populer tanpa risalah rapat teknis primer yang diverifikasi langsung; dibuang agar narasi tetap berpijak pada fakta struktur yang kuat.
  - **Klaim superlatif "terbesar/tercanggih di dunia atau Asia":** dibuang sesuai larangan klaim superlatif tanpa lembaga pencatat resmi pada `channel-profiles/the-architales.md`.
  - **Angka bentang total "65 m vs 66 m":** dibuang dari narasi agar tidak memakai angka yang berbeda pembulatan; narasi memakai angka konsisten `48 m` (dalam) dan `18 m` (luar).
  - **Nama peneliti, penulis buku, dan nama jurnal:** tidak disebut dalam narasi; ditempatkan di kartu sumber kecil pada layar dan di deskripsi `UPLOAD.md`.

## 3. Narasi Utuh (Clean TTS Text)

Atap baja lima ribu ton di Gelora Bung Karno melayang tanpa satu pun tiang di depan penonton.

Stadion di kawasan Senayan, Jakarta ini selesai pada sembilan belas enam puluh dua untuk seratus ribu penonton. Atap bajanya menjulur empat puluh delapan meter ke dalam tribun.

Tantangannya berat. Gravitasi dan angin kencang bisa menekuk bentang baja itu hingga patah. Jika tiang dipasang di depan, pandangan penonton langsung terhalang.

Rahasianya adalah atap temu gelang. Sembilan puluh enam rangka baja bekerja seperti jungkat-jungkit. Ekor delapan belas meter di luar menahan bentang dalam. Semua ujungnya lalu disambung melingkar menjadi cincin yang saling mengunci beban.

Atap temu gelang itu masih berdiri hingga kini dan dilindungi sebagai Cagar Budaya sejak sembilan belas sembilan puluh tiga. Menurut kalian, stadion mana lagi yang strukturnya unik?

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [dramatic, grounded] Atap baja lima ribu ton di Gelora Bung Karno melayang tanpa satu pun tiang di depan penonton.
NARATOR: [curious, clear] Stadion di kawasan Senayan, Jakarta ini selesai pada sembilan belas enam puluh dua untuk seratus ribu penonton. Atap bajanya menjulur empat puluh delapan meter ke dalam tribun.
NARATOR: [tense, steady] Tantangannya berat. Gravitasi dan angin kencang bisa menekuk bentang baja itu hingga patah. Jika tiang dipasang di depan, pandangan penonton langsung terhalang.
NARATOR: [explanatory, engaged] Rahasianya adalah atap temu gelang. Sembilan puluh enam rangka baja bekerja seperti jungkat-jungkit. Ekor delapan belas meter di luar menahan bentang dalam. Semua ujungnya lalu disambung melingkar menjadi cincin yang saling mengunci beban.
NARATOR: [warm, proud] Atap temu gelang itu masih berdiri hingga kini dan dilindungi sebagai Cagar Budaya sejak sembilan belas sembilan puluh tiga. Menurut kalian, stadion mana lagi yang strukturnya unik?

## 4. Beat Sheet

| # | Beat | Narasi | Kata | Gambar & framing | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Inversion Hook (0–7,3 dtk) | "Atap baja lima ribu ton di Gelora Bung Karno melayang tanpa satu pun tiang di depan penonton." | 17 | Pemandangan lebar stadion dari dalam tribun yang lapang menghadap lapangan, dengan bentang atap baja raksasa melayang bebas di atas kepala figur penonton kecil; `CoverBadge` `THE ARCHITALES` tampil sejak frame 0. | Kartu bobot `5.000 ton`, ikon tiang dicoret di tepi tribun | Siang hangat (`day`) |
| **2** | Skala & Geografi (7,3–18,9 dtk) | "Stadion di kawasan Senayan, Jakarta ini selesai pada sembilan belas enam puluh dua untuk seratus ribu penonton. Atap bajanya menjulur empat puluh delapan meter ke dalam tribun." | 27 | `slow-push-in` dari peta Jakarta menuju pin Senayan lalu bertransisi ke tampak samping potongan tribun yang memperlihatkan panjang bentang atap dibandingkan siluet penonton manusia `1,7 m`. | Peta + pin `Senayan, Jakarta`, papan tahun `1962`, penghitung `100.000`, mistar bentang `48 m` | Siang hangat (`day`) |
| **3** | Ancaman (18,9–28,3 dtk) | "Tantangannya berat. Gravitasi dan angin kencang bisa menekuk bentang baja itu hingga patah. Jika tiang dipasang di depan, pandangan penonton langsung terhalang." | 22 | Kamera masuk ke satu rangka kantilever tunggal tanpa penyeimbang: panah gravitasi dan hembusan angin menekan ujung baja hingga melengkung retak, lalu simulasi tiang turun di depan figur penonton memotong garis pandang lapangan. | Panah gaya `Gravitasi` & `Angin`, garis pandang terpotong tanda silang | Gelap tegang (`tension` / `night`) |
| **4** | Rahasia Teknik (28,3–42,4 dtk) | "Rahasianya adalah atap temu gelang. Sembilan puluh enam rangka baja bekerja seperti jungkat-jungkit. Ekor delapan belas meter di luar menahan bentang dalam. Semua ujungnya lalu disambung melingkar menjadi cincin yang saling mengunci beban." | 33 | `focus-dive` ke potongan rangka baja berimbang dengan inset analogi jungkat-jungkit (`18 m` luar mengimbangi `48 m` dalam di titik tumpu kolom luar), lalu kamera menarik ke tampak atas oval 360 derajat saat `96` rangka saling mengunci dengan panah gaya cincin menyala stabil. | Label `96 Rangka`, mistar `18 m` vs `48 m`, inset `Jungkat-Jungkit`, panah cincin 360 derajat, kartu sumber kecil (`PPKGBK; Rizaldy dkk.; UB`) | Biru analitis (`aha` / `cold`) |
| **5** | Warisan & CTA (42,4–54,8 dtk) | "Atap temu gelang itu masih berdiri hingga kini dan dilindungi sebagai Cagar Budaya sejak sembilan belas sembilan puluh tiga. Menurut kalian, stadion mana lagi yang strukturnya unik?" | 27 | Kamera `pull-back` melebar menampilkan seluruh oval Stadion Utama GBK bermandikan cahaya sore keemasan di atas Senayan, lalu tahan gambar payoff hingga akhir buffer. | Lencana `Cagar Budaya · 1993`, siluet cincin utuh di cahaya senja | Keemasan (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk The Architales; nada utama dijaga tegas dan informatif untuk rekayasa sejarah).
- **Kalimat terakhir yang menggemakan hook:** "Atap temu gelang itu masih berdiri hingga kini dan dilindungi sebagai Cagar Budaya sejak sembilan belas sembilan puluh tiga." (ditutup pertanyaan pemantik komentar "Menurut kalian, stadion mana lagi yang strukturnya unik?" sesuai `formats/kisah-sejarah.md`).

## 5. Pronunciation & Phonetic Glossary
- Tidak ada singkatan huruf kapital pada teks narasi TTS (semua nama tempat dan sebutan ditulis utuh: `Gelora Bung Karno`, `Senayan`, `Jakarta`, `Cagar Budaya`).
- **Catatan caption:** Angka dan tahun ditulis sebagai angka pada caption dan properti layar (`5.000 ton`, `1962`, `100.000`, `48 meter`, `96`, `18 meter`, `1993`), sedangkan teks TTS menuliskannya sebagai kata (`lima ribu ton`, `sembilan belas enam puluh dua`, `seratus ribu`, `empat puluh delapan meter`, `sembilan puluh enam`, `delapan belas meter`, `sembilan belas sembilan puluh tiga`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-sejarah.md`)
- [x] Varian sesuai jenis konten (`kisah-sejarah`, default The Architales, disesuaikan ke batas maksimal 60 detik)
- [x] Topik lolos 5 tes topik
- [x] Fakta, sumber primer/akademis, batas bukti, bagian dibuang, dan bagian ilustratif tercatat
- [x] Kalimat pertama berupa pernyataan membalik asumsi (Inversion Hook), bukan pertanyaan
- [x] Tanpa pembuka ("Halo", "Tahukah kamu"), tanpa pola "bukan X, tapi Y", dan tanpa deret tiga kata dipaksakan
- [x] Rahasia teknik baru terbuka di Beat 4 setelah skala dan ancaman terbangun
- [x] Ada peta lokasi di awal dan nama tempat lengkap disebut sekali ("kawasan Senayan, Jakarta")
- [x] Ada analogi sehari-hari Indonesia ("seperti jungkat-jungkit")
- [x] Tiap angka (`5.000 ton`, `1962`, `100.000`, `48 m`, `96`, `18 m`, `1993`) punya properti di layar dan pembanding skala manusia
- [x] Tiap kalimat bisa digambar
- [x] Penutup berisi warisan hari ini + satu pertanyaan pemantik komentar, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai anggaran 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (126 kata; estimasi ~54,8 detik termasuk buffer akhir)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2)
- **Date:** 2026-12-26
