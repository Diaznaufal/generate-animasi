# Paradox Reveal Script: Kubah Pantheon Roma — Kubah Beton Tanpa Besi Berlubang di Puncaknya

## 1. Narration Parameters
- **Variant:** Kisah Sejarah (`formats/kisah-sejarah.md`, batas durasi maksimal 60 detik sesuai aturan pemilik)
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; bidikan kamera dunia 3D dirancang rinci di Gate 4)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, sesuai kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata via `ffprobe` di tahap produksi suara)
- **Target Duration:** Maksimal 60 detik (estimasi ~55,2 detik total termasuk buffer penutup 24 frame / ~0,8 detik; <= 1.800 frame @ 30fps)
- **Total Word Budget:** 120–135 kata (maksimal 60 detik termasuk jeda penutup pada ~140 WPM)
- **Actual Word Count:** 127 kata (estimasi ~54,4 detik bicara pada 2,33 kata/detik + 0,8 detik buffer = ~55,2 detik; tetap di bawah 60 detik meski tempo nyata turun hingga ~130 WPM)
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS, tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Pemeriksaan dilakukan lewat penelusuran web ke ringkasan makalah teknik struktural akademis, monograf arsitektur Romawi, ensiklopedia rujukan, dan catatan situs Warisan Dunia pada 2026-12-29. Naskah lengkap (PDF penuh) buku dan artikel jurnal tidak dibaca langsung; batas bukti dicatat pada kolom status.

| Klaim | Sumber | Status / Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Pantheon berdiri di Kota Roma, Italia; bangunan berbentuk rotunda berkubah yang ada hari ini dibangun ulang pada masa Kaisar Hadrianus dan selesai sekitar tahun 126 M | (1) *Encyclopædia Britannica*, entri *Pantheon* (`britannica.com`); (2) Lynne C. Lancaster, *Concrete Vaulted Construction in Imperial Rome: Innovations in Context* (Cambridge University Press, 2005); (3) Robert Mark & Paul Hutchinson, *"On the Structure of the Roman Pantheon"*, *The Art Bulletin* Vol. 68 No. 1 (Maret 1986, hlm. 24–34) | **TERVERIFIKASI** — lokasi Roma dan perkiraan selesai sekitar 126 M konsisten lintas sumber akademis dan ensiklopedia rujukan | Beat 2, peta lokasi Italia/Roma dan papan tahun `126 M` |
| Diameter interior kubah Pantheon mencapai 43,3 meter (150 kaki Romawi), setara tinggi ruang di bawahnya, dengan lubang terbuka (*oculus*) di puncak berdiameter hampir 9 meter (literatur ukur mencatat 8,7–8,9 m) | (1) Mark & Hutchinson (1986), *The Art Bulletin* 68(1); (2) Lancaster (2005), Cambridge University Press; (3) *Encyclopædia Britannica* | **TERVERIFIKASI** — diameter 43,3 m konsisten (narasi menyebut "empat puluh tiga meter", papan ukur menampilkan `43,3 m`); selisih ukur *oculus* 8,7 vs 8,9 m dihindari dengan frasa akurat "hampir sembilan meter" (`~8,9 m`) | Beat 2, mistar ruang `43,3 m` dan penanda *oculus* `~8,9 m` |
| Beton tanpa besi tulangan (*opus caementicium*) menanggung tegangan tarik melingkar (*hoop tension*) di bagian bawah kubah yang mendorong sisi kubah melebar dan memicu retak meridional jika tidak diredam struktur penahan | (1) Mark & Hutchinson (1986), *The Art Bulletin* 68(1) — analisis elemen hingga menunjukkan retak vertikal akibat tegangan tarik melingkar di zona bawah; (2) Lancaster (2005), Cambridge University Press | **TERVERIFIKASI (PRINSIP STRUKTUR)** — mekanisme dorongan melebar dan retak tarik melingkar pada beton tanpa tulangan terverifikasi di studi teknik | Beat 3, panah dorongan melebar dan garis retak uji di pangkal kubah |
| Ketebalan cangkang kubah menipis dari sekitar 6 meter (5,9–6 m) di pangkal menjadi sekitar 1,5 meter (1,2–1,5 m) di tepi *oculus*, dengan agregat beton bergradasi dari batu berat (travertin dan tufa) di dasar hingga batu apung vulkanik ringan (*pumice*/*scoria*) di puncak | (1) Lancaster (2005), *Concrete Vaulted Construction in Imperial Rome* (analisis gradasi agregat *caementa*); (2) Mark & Hutchinson (1986), *The Art Bulletin* 68(1); (3) *Encyclopædia Britannica* | **TERVERIFIKASI (PRINSIP & RENTANG)** — gradasi travertin/tufa ke batu apung serta penipisan ~6 m ke ~1,5 m konsisten; rentang 1,2–1,5 m disebut "satu setengah meter" di narasi | Beat 4, potongan 3D dinding kubah `6 m → 1,5 m` dan lapisan batu |
| Langit-langit kubah memiliki 140 cekungan kotak (*coffer*, 5 baris × 28 kolom) yang memangkas bobot mati, dan tepi *oculus* dikelilingi cincin tekan batu bata (*compression ring*) yang mengunci gaya tekan melingkar | (1) Mark & Hutchinson (1986), *The Art Bulletin* 68(1); (2) Lancaster (2005), Cambridge University Press | **TERVERIFIKASI** — jumlah 140 cekungan dan peran cincin tekan bata di *oculus* konsisten di kajian teknik | Beat 4, penanda `140 Cekungan` dan cincin tekan bata menyala di tepi *oculus* |
| Lantai marmer Pantheon berbentuk sedikit cembung dengan lubang-lubang saluran air tersembunyi (umumnya tercatat 22 lubang) yang mengalirkan air hujan dari *oculus* ke jaringan drainase bawah tanah | (1) Dokumentasi arsitektur Pantheon & kajian sistem drainase Romawi (ResearchGate / catatan konservasi Roma); (2) Literatur panduan teknis Pantheon (`pantheonrome.org`) | **TERVERIFIKASI (PRINSIP) / ANGKA 22 SEKUNDER** — profil lantai cembung berdrainase terverifikasi; jumlah pasti "22 lubang" tidak disebut di narasi karena bersumber sekunder dan cukup disebut "lantai cembung mengalirkan hujan" | Beat 3 (hujan turun) dan Beat 4 (aliran air di lantai cembung) |
| Hampir 1.900 tahun setelah dibangun, Pantheon masih berdiri dengan kubah aslinya, tercatat sebagai kubah beton tanpa tulangan terbesar di dunia, dan menjadi bagian Situs Warisan Dunia UNESCO Pusat Bersejarah Roma sejak 1980 | (1) *Encyclopædia Britannica*; (2) UNESCO World Heritage Centre (*Historic Centre of Rome*, terdaftar sejak 1980); (3) Lancaster (2005) | **TERVERIFIKASI** — status kubah beton tanpa tulangan terbesar di dunia dan bagian Situs Warisan Dunia UNESCO 1980 konsisten lintas rujukan | Beat 5, lencana `~1.900 Tahun` dan kartu `UNESCO · 1980` |
| Figur pengunjung modern pembanding skala di lantai rotunda (`Person` rig standar `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`) | Ilustrasi proporsi skala manusia modern (~1,7 m) di ruang wisata Pantheon hari ini (bukan tokoh sejarah bernama dan bukan adegan era kekaisaran) | **ILUSTRATIF** — tanpa nama, tanpa dialog kutipan, dan bebas anakronisme pakaian Romawi kuno | Pembanding skala ruang `43,3 m` di Beat 1, Beat 2, dan Beat 5 |

- **Rekaan / ilustratif (bukan klaim sejarah):**
  - Analogi "seperti mangkuk terbalik tipis" adalah analogi buatan penulis untuk memudahkan visualisasi cangkang kubah yang menipis dan ringan di bagian atas.
  - Figur pengunjung tanpa nama yang berdiri mendongak di lantai marmer dan simulasi panah gaya retak pada Beat 3 adalah ilustrasi edukatif untuk pembanding skala dan mekanika beban.
- **Dibuang saat cek fakta (tidak masuk narasi):**
  - **Angka pasti "22 lubang drainase":** banyak beredar di situs populer/sekunder tanpa verifikasi gambar ukur primer langsung; narasi hanya menyebut "lantai cembung mengalirkan hujan".
  - **Angka bobot tepat kubah ("4.535 ton"):** estimasi bervariasi tergantung asumsi rapat jenis agregat; dibuang dari narasi agar tidak mengklaim angka tunggal yang belum diverifikasi dari satu tabel primer.
  - **Klaim cerita populer "hujan tidak bisa masuk karena arus udara panas (*chimney effect*)":** mitos populer yang keliru karena hujan memang turun ke lantai; dibuang dan diganti fakta lantai cembung berdrainase.
  - **Nama peneliti, tahun jurnal, dan nama Kaisar/arsitek di narasi:** ditempatkan pada kartu sumber kecil di layar (`Mark & Hutchinson; Lancaster; Britannica`) dan di deskripsi `UPLOAD.md`.

## 3. Narasi Utuh (Clean TTS Text)

Kubah beton raksasa di Roma ini berdiri tanpa besi tulangan, dengan puncak bolong ke langit.

Inilah Pantheon di Kota Roma, Italia, rampung sekitar tahun seratus dua puluh enam Masehi. Lebar kubahnya empat puluh tiga meter, dengan lubang hampir sembilan meter.

Tanpa besi, bobot beton mendorong sisi kubah melebar hingga rawan retak lalu runtuh. Hujan pun jatuh langsung ke lantai.

Rahasianya pada susunan betonnya. Dinding menipis dari enam meter ke satu setengah meter, berganti dari batu berat ke batu apung ringan. Seperti mangkuk terbalik tipis, seratus empat puluh cekungan memangkas bobotnya. Cincin bata mengunci lubang, lalu lantai cembung mengalirkan hujan.

Hampir seribu sembilan ratus tahun berlalu, Pantheon tetap kubah beton tanpa besi terbesar di dunia dan Warisan Dunia UNESCO. Menurut kalian, bangunan kuno mana lagi yang secerdas ini?

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [dramatic, grounded] Kubah beton raksasa di Roma ini berdiri tanpa besi tulangan, dengan puncak bolong ke langit.
NARATOR: [curious, clear] Inilah Pantheon di Kota Roma, Italia, rampung sekitar tahun seratus dua puluh enam Masehi. Lebar kubahnya empat puluh tiga meter, dengan lubang hampir sembilan meter.
NARATOR: [tense, steady] Tanpa besi, bobot beton mendorong sisi kubah melebar hingga rawan retak lalu runtuh. Hujan pun jatuh langsung ke lantai.
NARATOR: [explanatory, engaged] Rahasianya pada susunan betonnya. Dinding menipis dari enam meter ke satu setengah meter, berganti dari batu berat ke batu apung ringan. Seperti mangkuk terbalik tipis, seratus empat puluh cekungan memangkas bobotnya. Cincin bata mengunci lubang, lalu lantai cembung mengalirkan hujan.
NARATOR: [warm, proud] Hampir seribu sembilan ratus tahun berlalu, Pantheon tetap kubah beton tanpa besi terbesar di dunia dan Warisan Dunia UNESCO. Menurut kalian, bangunan kuno mana lagi yang secerdas ini?

## 4. Beat Sheet (Rancangan Awal untuk Panggung `pov-3d`)

| # | Beat | Narasi | Kata | Gambar & framing (`pov-3d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Inversion Hook (0–6,4 dtk) | "Kubah beton raksasa di Roma ini berdiri tanpa besi tulangan, dengan puncak bolong ke langit." | 15 | Kamera 3D berdiri rendah di belakang figur pengunjung pada lantai marmer rotunda, menengadah sudut tiga perempat (<= 65 derajat) ke lengkung kubah raksasa dan sorot cahaya terang dari *oculus* terbuka; `CoverBadge` `THE ARCHITALES` tampil sejak frame 0. | Ikon besi tulangan dicoret pada papan dinding, sorot cahaya *oculus* | Siang hangat (`day`) |
| **2** | Skala & Geografi (6,4–17,1 dtk) | "Inilah Pantheon di Kota Roma, Italia, rampung sekitar tahun seratus dua puluh enam Masehi. Lebar kubahnya empat puluh tiga meter, dengan lubang hampir sembilan meter." | 25 | Potong ke sudut tiga perempat di serambi pilar (*portico*) menuju meja peta marmer Italia–Roma (teks & peta dipetakan ke permukaan meja dengan `affineTo`), lalu meluncur masuk melintasi rotunda 3D memperlihatkan mistar bentang `43,3 m` dibandingkan figur pengunjung `1,7 m` dan bingkai ukur *oculus* `~8,9 m`. | Peta Italia + pin `Roma`, papan tahun `126 M`, mistar `43,3 m`, ukuran lubang `~8,9 m` | Siang hangat (`day`) |
| **3** | Ancaman (17,1–25,3 dtk) | "Tanpa besi, bobot beton mendorong sisi kubah melebar hingga rawan retak lalu runtuh. Hujan pun jatuh langsung ke lantai." | 19 | Kamera bergeser menyamping pada elevasi menengah melihat irisan dinding rotunda yang bergetar tertekan panah merah melebar dan garis retak uji di pangkal kubah; potong ke sudut rendah dekat lantai saat awan gelap menutup *oculus* dan rintik hujan membasahi ubin marmer. | Panah dorong `Tekanan Samping`, garis retak uji, rintik hujan dari *oculus* | Gelap tegang (`tension` / `night`) |
| **4** | Rahasia Teknik (25,3–42,4 dtk) | "Rahasianya pada susunan betonnya. Dinding menipis dari enam meter ke satu setengah meter, berganti dari batu berat ke batu apung ringan. Seperti mangkuk terbalik tipis, seratus empat puluh cekungan memangkas bobotnya. Cincin bata mengunci lubang, lalu lantai cembung mengalirkan hujan." | 40 | Kamera 3D mendaki perlahan di samping irisan cangkang kubah yang dibelah: lapis travertin gelap setebal `6 m` di bawah menyusut ke batu apung terang `1,5 m` di atas, disertai model analogi mangkuk terbalik di meja peraga; kamera lalu naik mendekati baris `140` cekungan dan cincin bata bercahaya di bibir *oculus*, lalu turun menyusuri profil lantai marmer cembung yang menyalurkan riak air hujan. | Label `6 m → 1,5 m`, `Batu Berat → Batu Apung`, penanda `140 Cekungan`, panah `Cincin Tekan`, kartu sumber kecil (`Mark & Hutchinson; Lancaster; Britannica`) | Biru analitis (`aha` / `cold`) |
| **5** | Warisan & CTA (42,4–55,2 dtk) | "Hampir seribu sembilan ratus tahun berlalu, Pantheon tetap kubah beton tanpa besi terbesar di dunia dan Warisan Dunia UNESCO. Menurut kalian, bangunan kuno mana lagi yang secerdas ini?" | 28 | Kamera 3D menarik mundur melebar melintasi lantai marmer rotunda saat cahaya sore keemasan masuk miring lewat *oculus* menerangi figur pengunjung kecil di kejauhan, lalu tahan gambar payoff hingga akhir buffer penutup. | Lencana dinding `~1.900 Tahun`, papan `Warisan Dunia UNESCO · 1980` | Keemasan (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk The Architales; nada utama dijaga tegas dan bercerita untuk sejarah arsitektur).
- **Kalimat terakhir yang menggemakan hook:** "Hampir seribu sembilan ratus tahun berlalu, Pantheon tetap kubah beton tanpa besi terbesar di dunia dan Warisan Dunia UNESCO." (ditutup pertanyaan pemantik komentar "Menurut kalian, bangunan kuno mana lagi yang secerdas ini?" sesuai `formats/kisah-sejarah.md`).

## 5. Pronunciation & Phonetic Glossary
- Pantheon: `[Phonetic: Panteon]`
- UNESCO: `[Phonetic: UNESCO]`
- **Catatan caption:** Angka dan tahun ditulis sebagai angka pada caption dan properti layar (`126 M`, `43,3 meter`, `9 meter`, `6 meter`, `1,5 meter`, `140`, `1.900 tahun`, `1980`), sedangkan teks TTS menuliskannya sebagai kata (`seratus dua puluh enam Masehi`, `empat puluh tiga meter`, `sembilan meter`, `enam meter`, `satu setengah meter`, `seratus empat puluh`, `seribu sembilan ratus tahun`). Ejaan asli `Pantheon` tetap dipakai pada caption, sementara TTS membaca `Panteon`.

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-sejarah.md`)
- [x] Varian sesuai jenis konten (`kisah-sejarah`, default The Architales, disesuaikan ke batas maksimal 60 detik)
- [x] Topik lolos 5 tes topik
- [x] Fakta, sumber primer/akademis, batas bukti, bagian dibuang, dan bagian ilustratif tercatat
- [x] Kalimat pertama berupa pernyataan membalik asumsi (Inversion Hook), bukan pertanyaan
- [x] Tanpa pembuka ("Halo", "Tahukah kamu"), tanpa pola "bukan X, tapi Y", dan tanpa deret tiga kata dipaksakan
- [x] Rahasia teknik baru terbuka di Beat 4 setelah skala dan ancaman terbangun
- [x] Ada peta lokasi di awal dan nama tempat lengkap disebut sekali ("Kota Roma, Italia")
- [x] Ada analogi sehari-hari Indonesia ("seperti mangkuk terbalik tipis")
- [x] Tiap angka (`126 M`, `43,3 m`, `~8,9 m`, `6 m`, `1,5 m`, `140`, `~1.900 tahun`, `1980`) punya properti di layar dan pembanding skala manusia
- [x] Tiap kalimat bisa digambar dalam ruang 3D (`pov-3d`)
- [x] Penutup berisi warisan hari ini + satu pertanyaan pemantik komentar, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai anggaran 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (127 kata; estimasi ~55,2 detik termasuk buffer penutup)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2)
- **Date:** 2026-12-29
