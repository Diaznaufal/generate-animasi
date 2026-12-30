# Paradox Reveal Script: Jembatan Air Magdeburg — Kapal Kargo Berlayar di Atas Sungai Tanpa Menambah Beban Jembatan

## 1. Narration Parameters
- **Variant:** Kisah Sejarah (`formats/kisah-sejarah.md`, batas durasi maksimal 60 detik sesuai aturan pemilik)
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; bidikan kamera dunia 3D dirancang rinci di Gate 4)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, sesuai kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata via `ffprobe` di tahap produksi suara)
- **Target Duration:** Maksimal 60 detik (estimasi ~53,1 detik total termasuk buffer penutup 24 frame / ~0,8 detik; <= 1.800 frame @ 30fps)
- **Total Word Budget:** 120–130 kata (maksimal 60 detik termasuk jeda penutup pada ~140 WPM)
- **Actual Word Count:** 122 kata (estimasi ~52,3 detik bicara pada 2,33 kata/detik + 0,8 detik buffer = ~53,1 detik; tetap di bawah 60 detik meski tempo nyata turun hingga ~128 WPM)
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS, tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Pemeriksaan dilakukan lewat penelusuran web ke dokumentasi resmi pengelola federal *Wasserstraßen- und Schifffahrtsverwaltung des Bundes* (`wsv.de`), publikasi ilmiah dan simposium *Technische Universität Dresden* (`tu-dresden.de`, *Dresdner Brückenbausymposium*), dokumentasi proyek *Wasserstraßenkreuz Magdeburg* (`wasserstrassenkreuz.de`), dan referensi fisika mekanika fluida perguruan tinggi (`openstax.org`) pada 2026-12-30. Berkas perhitungan struktur penuh WSV tidak dibaca langsung dalam format PDF primer; batas bukti dicatat pada kolom status.

| Klaim | Sumber | Status / Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Jembatan Air Magdeburg (*Kanalbrücke Magdeburg*) berada di Magdeburg, Jerman, menjadi inti *Wasserstraßenkreuz Magdeburg* yang menyambungkan Kanal Mittelland dan Kanal Elbe-Havel di atas Sungai Elbe, dan resmi dibuka untuk pelayaran pada 10 Oktober 2003 | (1) Dokumentasi resmi pengelola federal *Wasserstraßen- und Schifffahrtsverwaltung des Bundes* (`wsv.de`); (2) Publikasi *Dresdner Brückenbausymposium*, *TU Dresden* (`tu-dresden.de`) | **TERVERIFIKASI** — lokasi Magdeburg (Jerman), peran menyambungkan Kanal Mittelland dan Kanal Elbe-Havel di atas Sungai Elbe, serta tanggal pembukaan 10 Oktober 2003 konsisten lintas sumber pemerintah dan akademis | Beat 2, peta Jerman + pin `Magdeburg, Jerman` dan papan tahun `2003` |
| Dimensi struktur jembatan air: panjang total palung 918 meter (228 meter membentang di atas Sungai Elbe dan 690 meter di atas dataran banjir), lebar total 34 meter (lebar alur pelayaran 32 meter), kedalaman air 4,25 meter, dan tinggi bebas bawah 6,25 meter | (1) Dokumentasi resmi `wsv.de`; (2) Publikasi `tu-dresden.de` & dokumentasi proyek `wasserstrassenkreuz.de` | **TERVERIFIKASI** — panjang `918 m` (`228 m` sungai + `690 m` daratan), lebar `34 m` / alur `32 m`, dan kedalaman air `4,25 m` konsisten lintas dokumen resmi dan teknis | Beat 2, mistar panjang `918 m`, kartu `34 m × 4,25 m`, dan pembanding skala pejalan kaki `1,7 m` |
| Sebelum 2003, kapal kargo yang berpindah antara Kanal Mittelland dan Kanal Elbe-Havel harus menempuh rute memutar sekitar 12 kilometer turun lewat Rothensee ke Sungai Elbe lalu naik lagi lewat pintu air Niegripp, dan kerap terhambat ketika debit Sungai Elbe surut | (1) Dokumentasi resmi `wsv.de` (*Verkehrsprojekt Deutsche Einheit Nr. 17*); (2) Dokumentasi `tu-dresden.de` | **TERVERIFIKASI** — rute memutar `12 km` lewat Rothensee–Sungai Elbe–Niegripp dan kendala surut musiman Sungai Elbe tercatat langsung pada dokumen WSV | Beat 3, jalur memutar `12 km` di atas peta & model Sungai Elbe surut dengan kapal tertahan |
| Pada palung kanal terbuka yang terhubung ke jaringan kanal di kedua ujungnya, kapal yang mengapung menggeser volume air dengan berat sama persis dengan berat kapal beserta muatannya (prinsip Archimedes), sehingga tinggi muka air dan beban statis total yang ditopang pilar jembatan tetap sama (gelombang dorong dinamis sesaat saat kapal masuk bersifat kecil dan mereda ke kanal) | (1) Referensi fisika perguruan tinggi *OpenStax University Physics* (`openstax.org`, bab Hidrostatika & Prinsip Archimedes); (2) Literatur analisis beban hidrostatis *navigable aqueduct* / mekanika fluida terbuka | **TERVERIFIKASI (BEBAN STATIS)** — prinsip kesetaraan berat air tergeser pada benda mengapung adalah hukum fisika baku; batas praktis berupa gelombang kecil sesaat saat kapal masuk tidak mengubah beban statis utama palung | Beat 1 (`tanpa menambah beban`), Beat 4 (peraga baskom di atas timbangan, potongan palung `4,25 m`, kartu `Prinsip Archimedes`) |
| Pembangunan Jembatan Air Magdeburg (1997/1998–2003) memakai sekitar 24.000 ton baja struktur untuk palung dan sekitar 68.000 meter kubik beton untuk pilar dan tumpuan (rencana awal dimulai 1934 lalu berhenti 1942 karena Perang Dunia II dan pemisahan Jerman) | (1) Dokumentasi proyek *Wasserstraßenkreuz Magdeburg* & data teknik *WSV* (`wsv.de`); (2) Basis data teknik sipil *Structurae* & arsip konstruksi `tu-dresden.de` | **TERVERIFIKASI** — angka material `~24.000 ton baja` dan `~68.000 m³ beton` serta jeda sejarah 1934–1942 hingga 2003 konsisten lintas sumber teknik | Beat 5, kartu material `24.000 Ton Baja · 68.000 m³ Beton` dan jalur `Mittelland – Elbe-Havel` |
| Figur pejalan kaki dan nakhoda modern di tepi Sungai Elbe dan trotoar jembatan (`Person` rig standar `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`) | Ilustrasi proporsi skala manusia (~1,7 m) terhadap palung baja selebar 34 m dan kapal kargo modern (bukan tokoh sejarah bernama) | **ILUSTRATIF** — tanpa nama, tanpa dialog kutipan, pakaian modern Eropa yang wajar | Pembanding skala di Beat 1, Beat 2, dan Beat 5 |

- **Rekaan / ilustratif (bukan klaim sejarah):**
  - Analogi "seperti baskom penuh air di timbangan" adalah analogi buatan penulis untuk menjelaskan prinsip Archimedes pada kanal terbuka agar langsung dipahami penonton Indonesia.
  - Figur pejalan kaki tanpa nama serta panah gaya apung dan arah aliran air tergeser pada Beat 4 adalah ilustrasi edukatif untuk memperjelas skala dan mekanika fluida.
- **Dibuang saat cek fakta (tidak masuk narasi):**
  - **Klaim superlatif "jembatan air terpanjang di dunia":** dokumen resmi `wsv.de` menyebutnya "jembatan kanal terpanjang di Eropa" (*längste Kanalbrücke Europas*), bukan rekor resmi Guinness atau lembaga rekor dunia; dibuang dari narasi agar patuh pada aturan `channel-profiles/the-architales.md`.
  - **Singkatan `WSV`, `VDE`, dan istilah Jerman panjang (*Wasserstraßenkreuz Magdeburg*, *Schiffshebewerk Rothensee*, *Doppelsparschleuse Hohenwarthe*) dalam teks suara bersih:** ditempatkan hanya pada properti/kartu layar atau deskripsi `UPLOAD.md` agar pelafalan bahasa Indonesia mengalir alami.
  - **Nama ilmuwan Archimedes dalam narasi suara:** ditempatkan sebagai kartu properti layar `Prinsip Archimedes` dan deskripsi `UPLOAD.md` agar sesuai aturan `_base.md` (narasi menjelaskan langsung mekanisme dan analoginya).

## 3. Narasi Utuh (Clean TTS Text)

Di atas Sungai Elbe, kapal kargo ribuan ton berlayar lewat jembatan berisi air tanpa menambah beban jembatannya.

Inilah Jembatan Air Magdeburg, Jerman, dibuka tahun dua ribu tiga. Panjangnya sembilan ratus delapan belas meter, dalamnya empat koma dua lima meter.

Sebelumnya, kapal barang harus memutar dua belas kilometer lewat sungai yang sering surut. Namun jika kanal diangkat, bukankah berat kapal langsung membebani pilar jembatan?

Rahasianya seperti baskom penuh air di timbangan. Saat perahu ditaruh, air tumpah seberat perahu, jarum timbangan tetap diam. Di palung terbuka ini, kapal menggeser air ke kanal seberat bobotnya, sehingga beban pilar tetap sama.

Dibangun dari dua puluh empat ribu ton baja, jembatan ini menyambungkan dua kanal utama Jerman hingga kini. Sungai mana di Indonesia yang butuh jembatan air?

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [dramatic, grounded] Di atas Sungai Elbe, kapal kargo ribuan ton berlayar lewat jembatan berisi air tanpa menambah beban jembatannya.
NARATOR: [curious, clear] Inilah Jembatan Air Magdeburg, Jerman, dibuka tahun dua ribu tiga. Panjangnya sembilan ratus delapan belas meter, dalamnya empat koma dua lima meter.
NARATOR: [tense, steady] Sebelumnya, kapal barang harus memutar dua belas kilometer lewat sungai yang sering surut. Namun jika kanal diangkat, bukankah berat kapal langsung membebani pilar jembatan?
NARATOR: [explanatory, engaged] Rahasianya seperti baskom penuh air di timbangan. Saat perahu ditaruh, air tumpah seberat perahu, jarum timbangan tetap diam. Di palung terbuka ini, kapal menggeser air ke kanal seberat bobotnya, sehingga beban pilar tetap sama.
NARATOR: [warm, proud] Dibangun dari dua puluh empat ribu ton baja, jembatan ini menyambungkan dua kanal utama Jerman hingga kini. Sungai mana di Indonesia yang butuh jembatan air?

## 4. Beat Sheet (Rancangan Awal untuk Panggung `pov-3d`)

| # | Beat | Narasi | Kata | Gambar & framing (`pov-3d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Inversion Hook (0–7,3 dtk) | "Di atas Sungai Elbe, kapal kargo ribuan ton berlayar lewat jembatan berisi air tanpa menambah beban jembatannya." | 17 | Kamera 3D berdiri rendah di tepi Sungai Elbe sejajar bahu figur pejalan kaki `Person` (~1,7 m) menengadah moderat ke palung jembatan baja-beton yang membentang di atas sungai saat sebuah kapal kargo panjang meluncur tenang di atas jembatan sementara kapal kecil lewat di sungai bawah, lalu memotong ke indikator beban pilar yang tetap stabil; `CoverBadge` `THE ARCHITALES` tampil sejak frame 0. | Label `Sungai Elbe`, indikator `Beban Tetap`, figur pembanding `1,7 m`, kapal atas & bawah | Siang cerah (`day`) ke sorot teknis (`aha`) |
| **2** | Skala & Geografi (7,3–16,7 dtk) | "Inilah Jembatan Air Magdeburg, Jerman, dibuka tahun dua ribu tiga. Panjangnya sembilan ratus delapan belas meter, dalamnya empat koma dua lima meter." | 22 | Potong ke sudut tiga perempat menghadap meja peta Jerman (peta jalur Kanal Mittelland–Magdeburg–Kanal Elbe-Havel dan pin `Magdeburg, Jerman` dipetakan ke permukaan meja via `affineTo`) dengan papan tahun `2003`, lalu berpindah ke trotoar 3D di tepi palung jembatan bersama figur pejalan kaki `1,7 m` memperlihatkan bentang panjang `918 m` dan garis ukur kedalaman air `4,25 m` (`lebar 34 m`). | Peta Jerman + pin `Magdeburg, Jerman`, papan `2003`, mistar `918 m`, skala `Air 4,25 m · Lebar 34 m` | Terang-lapang (`day`) |
| **3** | Ancaman (16,7–27,0 dtk) | "Sebelumnya, kapal barang harus memutar dua belas kilometer lewat sungai yang sering surut. Namun jika kanal diangkat, bukankah berat kapal langsung membebani pilar jembatan?" | 24 | Potong ke sudut tiga perempat jalur memutar lama `12 km` di atas Sungai Elbe yang airnya surut dangkal dengan kapal kargo tertahan kandas dan rambu peringatan air rendah, lalu meluncur ke sudut bawah pilar beton jembatan saat bayangan kapal kargo berat melintas di atas palung dengan panah beban merah menekan ke bawah penuh tanda tanya. | Penanda rute `Memutar 12 km`, batas `Sungai Surut`, panah beban merah `? Ton` di pilar | Mendung tegang (`tension`) |
| **4** | Rahasia Teknik (27,0–41,6 dtk) | "Rahasianya seperti baskom penuh air di timbangan. Saat perahu ditaruh, air tumpah seberat perahu, jarum timbangan tetap diam. Di palung terbuka ini, kapal menggeser air ke kanal seberat bobotnya, sehingga beban pilar tetap sama." | 34 | Kamera 3D menghadap meja peraga analogi baskom penuh air di atas timbangan jarum: perahu mainan turun masuk, air meluap ke baki samping seberat perahu, dan jarum timbangan diam tak bergeser; lalu potong ke irisan 3D palung baja terbuka saat kapal kargo masuk dan gelombang tipis mendorong air menyebar ke jaringan kanal sehingga permukaan tetap `4,25 m` dan meteran beban pilar menyala hijau konstan. | Peraga `Baskom + Timbangan`, label `Prinsip Archimedes`, meteran `Beban Pilar = Konstan`, kartu sumber kecil (`WSV; TU Dresden; OpenStax`) | Biru analitis (`aha` / `cold`) |
| **5** | Warisan & CTA (41,6–53,1 dtk) | "Dibangun dari dua puluh empat ribu ton baja, jembatan ini menyambungkan dua kanal utama Jerman hingga kini. Sungai mana di Indonesia yang butuh jembatan air?" | 25 | Kamera 3D berdiri di dek trotoar jembatan bermandikan cahaya senja keemasan saat kapal kargo meluncur lancar menyambung rute Kanal Mittelland menuju Kanal Elbe-Havel di atas kilau Sungai Elbe, memunculkan kartu `24.000 Ton Baja · 68.000 m³ Beton` dan lencana `Kanal Mittelland ↔ Elbe-Havel`, lalu menarik mundur tiga perempat menahan gambar payoff hingga akhir buffer penutup. | Kartu `24.000 Ton Baja · 68.000 m³ Beton`, papan `Mittelland ↔ Elbe-Havel`, tahun `Sejak 2003` | Keemasan (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk The Architales; nada utama dijaga tegas dan bercerita untuk sejarah rekayasa).
- **Kalimat terakhir yang menggemakan hook:** "Dibangun dari dua puluh empat ribu ton baja, jembatan ini menyambungkan dua kanal utama Jerman hingga kini." (ditutup pertanyaan pemantik komentar "Sungai mana di Indonesia yang butuh jembatan air?" sesuai `formats/kisah-sejarah.md`).

## 5. Pronunciation & Phonetic Glossary
- Magdeburg: `[Phonetic: Mak-de-burk]`
- Elbe: `[Phonetic: El-be]`
- Tidak ada singkatan huruf kapital (`WSV`, `VDE`) dalam teks suara bersih agar Edge-TTS `id-ID-ArdiNeural` melafalkan seluruh kalimat secara alami dalam bahasa Indonesia.
- **Catatan caption:** Angka dan tahun ditulis sebagai angka pada caption dan properti layar (`2003`, `918 meter`, `4,25 meter`, `12 kilometer`, `24.000 ton`), sedangkan teks TTS menuliskannya sebagai kata (`dua ribu tiga`, `sembilan ratus delapan belas meter`, `empat koma dua lima meter`, `dua belas kilometer`, `dua puluh empat ribu ton`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-sejarah.md`)
- [x] Varian sesuai jenis konten (`kisah-sejarah`, default The Architales, disesuaikan ke batas maksimal 60 detik)
- [x] Topik lolos 5 tes topik
- [x] Fakta, sumber resmi pemerintah/akademis, batas bukti, bagian dibuang, dan bagian ilustratif tercatat
- [x] Kalimat pertama berupa pernyataan membalik asumsi (Inversion Hook), bukan pertanyaan
- [x] Tanpa pembuka ("Halo", "Tahukah kamu"), tanpa pola "bukan X, tapi Y", dan tanpa deret tiga kata dipaksakan
- [x] Rahasia teknik baru terbuka di Beat 4 setelah skala dan ancaman terbangun
- [x] Ada peta lokasi di awal dan nama tempat lengkap disebut sekali ("Magdeburg, Jerman")
- [x] Ada analogi sehari-hari Indonesia ("seperti baskom penuh air di timbangan")
- [x] Tiap angka (`2003`, `918 m`, `4,25 m`, `12 km`, `24.000 ton`) punya properti di layar dan pembanding skala manusia/kapal
- [x] Tiap kalimat bisa digambar dalam ruang 3D (`pov-3d`)
- [x] Penutup berisi warisan hari ini + satu pertanyaan pemantik komentar, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai anggaran 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (122 kata; estimasi ~53,1 detik termasuk buffer penutup)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2)
- **Date:** 2026-12-30
