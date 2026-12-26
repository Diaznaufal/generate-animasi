# Paradox Reveal Script: Jembatan Ampera Palembang — Jembatan Raksasa yang Dulunya Bisa Terangkat

## 1. Narration Parameters
- **Variant:** Kisah Sejarah (`formats/kisah-sejarah.md`, diringkas untuk video uji singkat maksimal 20 detik)
- **Target Speech Rate:** ~2,65–2,7 kata/detik (~160 WPM, mengacu kalibrasi Edge-TTS `id-ID-ArdiNeural` `rate: "+10%"` sebesar 2,68 kata/detik pada `omo-sebua-nias`; akan dikalibrasi ulang dari durasi audio nyata di tahap produksi suara)
- **Target Duration:** Maksimal 20 detik (estimasi ~17,5–19,4 detik termasuk buffer akhir 20 frame / ~0,67 detik, ~525–583 frame @ 30fps)
- **Total Word Budget:** 40–48 kata (maksimal 20 detik termasuk buffer akhir)
- **Actual Word Count:** 45 kata (estimasi ~16,8 detik bicara pada 2,68 kata/detik + 0,67 detik buffer = ~17,5 detik)
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS, tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Pemeriksaan dilakukan lewat penelusuran web ke publikasi lembaga pemerintah dan ringkasan literatur sejarah/teknik pada 2026-12-25. Dokumen cetak biru asli proyek dan buku lengkap belum dibaca langsung; batas bukti dicatat pada kolom status.

| Klaim | Sumber | Status / Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Jembatan Ampera berdiri di Kota Palembang, Sumatera Selatan, melintasi Sungai Musi (dibangun 1962–1965 dengan dana pampasan perang Jepang) | (1) Portal resmi Pemerintah Kota Palembang (`palembang.go.id`); (2) Publikasi Kementerian Keuangan RI (`kemenkeu.go.id`); (3) Kajian sejarah lokal Palembang (repositori UIN SGD Bandung & UIN Syarif Hidayatullah Jakarta) | **TERVERIFIKASI** — konsisten di publikasi pemerintah dan repositori akademis | Beat 2, peta lokasi Sumatera Selatan + pin Kota Palembang |
| Bagian tengah Jembatan Ampera pada awalnya dirancang dengan sistem angkat vertikal (*vertical lift bridge*) agar kapal besar bisa melintas di Sungai Musi | (1) Publikasi Kementerian Keuangan RI (`kemenkeu.go.id`); (2) Literatur teknik sipil *Ampera Bridge* (ResearchGate) & repositori UIN Jakarta | **TERVERIFIKASI** — sistem angkat vertikal tercatat lintas sumber resmi dan literatur teknik | Beat 1 & Beat 3, animasi bentang tengah naik-turun saat kapal melintas |
| Tinggi menara Jembatan Ampera 63 meter dari permukaan tanah | (1) Profil Jembatan Ampera Pemerintah Kota Palembang (`palembang.go.id`); (2) Ringkasan literatur teknik sipil ResearchGate & catatan proyek | **TERVERIFIKASI (DATA TEKNIS SEKUNDER)** — angka 63 m konsisten lintas sumber; gambar ukur (*as-built*) primer belum dibaca langsung | Beat 2, mistar skala `63 m` dengan pembanding figur manusia & siluet bangunan |
| Mekanisme angkat memakai dua bandul pemberat masing-masing seberat 500 ton di dalam menara (untuk menyeimbangkan dek tengah sekitar 944 ton; bandul dibongkar pada 1990) | (1) Publikasi Kementerian Keuangan RI (`kemenkeu.go.id`); (2) Ringkasan literatur teknik sipil ResearchGate & catatan arsip Palembang | **TERVERIFIKASI (DATA TEKNIS SEKUNDER)** — bobot 500 ton per menara konsisten lintas sumber resmi dan literatur teknik; cetak biru primer belum dibaca langsung | Beat 3, potongan menara menunjukkan dua bandul `500 ton` turun saat dek naik |
| Aktivitas naik-turun bentang tengah dihentikan sejak tahun 1970 sehingga jembatan menjadi tetap (karena satu siklus buka-tutup ~30 menit mengganggu lalu lintas dan berkurangnya kapal besar di Sungai Musi) | (1) Publikasi Kementerian Keuangan RI (`kemenkeu.go.id`); (2) Ringkasan literatur teknik sipil ResearchGate & catatan sejarah lokal | **TERVERIFIKASI** — tahun penghentian 1970 dan alasan operasional konsisten lintas sumber | Beat 4, papan tahun `1970` dan bentang tengah terkunci untuk arus kendaraan |
| Figur manusia pembanding skala di tepian Sungai Musi (warga/pengamat era modern, pakaian kasual sederhana `Person` rig standar `motion-kit/art/Kit.tsx`) | Ilustrasi proporsi skala modern (bukan tokoh sejarah dan bukan adegan era kerajaan/perang) | **ILUSTRATIF** — tanpa nama, tanpa dialog kutipan, dan bebas anakronisme | Pembanding skala tinggi menara 63 m di Beat 2 & Beat 4 |

- **Rekaan / ilustratif (bukan klaim sejarah):**
  - Analogi "seperti lift" adalah analogi buatan penulis untuk menjelaskan prinsip bandul penyeimbang pada sistem angkat vertikal.
  - Figur pengamat tanpa nama, kapal barang generik, dan kendaraan di atas jembatan adalah ilustrasi skala dan fungsi, bukan tokoh atau kapal bernama tertentu.
- **Dibuang saat cek fakta (tidak masuk narasi):**
  - **Tanggal peresmian 30 September 1965 oleh Letjen Ahmad Yani:** sejarawan lokal Palembang (Dedi Irwanto dalam *Venesia dari Timur* dan Kemas A.R. Panji) membantah klaim populer internet ini karena minim bukti arsip primer; arsip resmi dan booklet Kementerian PUPR mencatat peresmian pada 10 November 1965 (diwakili Gubernur Sumsel Brigjen Abujazid Bastomi). Karena durasi uji 20 detik ketat, tanggal peresmian tidak masuk narasi.
  - **Klaim superlatif "jembatan terpanjang di Asia Tenggara":** dibuang agar tidak melanggar larangan klaim superlatif tanpa rujukan lembaga pembanding resmi.
  - **Selisih panjang total 1.117 m vs 1.177 m (dengan jalan pendekat):** dibuang dari narasi 20 detik agar tidak memakai angka yang ambigu.

## 3. Narasi Utuh (Clean TTS Text)

Jalan di tengah Jembatan Ampera dulu bisa terangkat ke udara.

Berdiri di Kota Palembang, Sumatera Selatan, menaranya menjulang enam puluh tiga meter.

Dua bandul lima ratus ton mengangkatnya seperti lift agar kapal besar lewat.

Sejak sembilan belas tujuh puluh, jalannya dikunci tetap. Pernah melintasi Ampera?

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [dramatic, grounded] Jalan di tengah Jembatan Ampera dulu bisa terangkat ke udara.
NARATOR: [curious, clear] Berdiri di Kota Palembang, Sumatera Selatan, menaranya menjulang enam puluh tiga meter.
NARATOR: [explanatory, engaged] Dua bandul lima ratus ton mengangkatnya seperti lift agar kapal besar lewat.
NARATOR: [warm, steady] Sejak sembilan belas tujuh puluh, jalannya dikunci tetap. Pernah melintasi Ampera?

## 4. Beat Sheet

| # | Beat | Narasi | Kata | Gambar & framing | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Inversion Hook (0–4 dtk) | "Jalan di tengah Jembatan Ampera dulu bisa terangkat ke udara." | 10 | Pemandangan lebar Sungai Musi saat bentang tengah Jembatan Ampera bergerak naik ke udara di antara dua menara merah; `CoverBadge` `THE ARCHITALES` tampil sejak frame 0. | Ikon panah gerak vertikal naik di tengah jembatan | Siang hangat (`day`) |
| **2** | Lokasi & Skala (4–9 dtk) | "Berdiri di Kota Palembang, Sumatera Selatan, menaranya menjulang enam puluh tiga meter." | 12 | `slow-push-in` dari peta Sumatera Selatan ke pin Kota Palembang, lalu kamera menyapu naik di sisi menara dengan pembanding skala figur manusia di tepi sungai. | Peta lokasi + pin `Palembang, Sumsel`, mistar tinggi `63 m` | Siang hangat (`day`) |
| **3** | Rahasia Mekanisme & Analogi (9–14 dtk) | "Dua bandul lima ratus ton mengangkatnya seperti lift agar kapal besar lewat." | 12 | `focus-dive` ke irisan dalam menara: dua bandul pemberat raksasa turun menarik kabel baja sehingga dek tengah naik, sementara kapal besar melintas di bawahnya (inset kecil ikon cara kerja lift). | Label properti `2 x 500 ton`, panah beban & arah kabel, ikon analogi `Lift` | Biru analitis (`aha` / `cold`) |
| **4** | Warisan & CTA (14–18,5 dtk) | "Sejak sembilan belas tujuh puluh, jalannya dikunci tetap. Pernah melintasi Ampera?" | 11 | Kamera `pull-back` melebar: papan `1970` muncul saat dek tengah turun dan terkunci rapi, kendaraan melintas lancar di atas Sungai Musi bermandikan cahaya sore keemasan, lalu tahan gambar payoff. | Papan tahun `1970`, ikon kunci pada bentang tengah | Keemasan (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk The Architales; nada utama dijaga tegas dan informatif).
- **Kalimat terakhir yang menggemakan hook:** "Sejak sembilan belas tujuh puluh, jalannya dikunci tetap." (ditutup pertanyaan pemantik komentar "Pernah melintasi Ampera?" sesuai `formats/kisah-sejarah.md`).

## 5. Pronunciation & Phonetic Glossary
- lift: `[Phonetic: lif]`
- **Catatan caption:** Angka dan tahun ditulis sebagai angka di caption dan properti layar (`63 meter`, `500 ton`, `1970`), sementara teks TTS menuliskannya sebagai kata (`enam puluh tiga`, `lima ratus`, `sembilan belas tujuh puluh`). Kata `lift` tetap ditulis `lift` di caption.

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-sejarah.md`)
- [x] Varian sesuai jenis konten (`kisah-sejarah`, default The Architales, diringkas untuk video uji maksimal 20 detik)
- [x] Topik lolos 5 tes topik
- [x] Fakta, kekuatan bukti, batas bukti, bagian dibuang, dan bagian ilustratif tercatat
- [x] Kalimat pertama berupa pernyataan membalik asumsi (Inversion Hook), bukan pertanyaan
- [x] Tanpa pembuka ("Halo", "Tahukah kamu") dan tanpa pola "bukan X, tapi Y"
- [x] Ada peta lokasi di awal dan nama tempat lengkap disebut sekali ("Kota Palembang, Sumatera Selatan")
- [x] Ada analogi sehari-hari Indonesia ("seperti lift")
- [x] Tiap angka (`63 m`, `500 ton`, `1970`) punya properti di layar dan pembanding skala manusia
- [x] Tiap kalimat bisa digambar
- [x] Penutup berisi kondisi hari ini + satu pertanyaan pemantik komentar, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai anggaran 20 detik (45 kata; estimasi ~17,5–19,4 detik termasuk buffer akhir)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2)
- **Date:** 2026-12-25
