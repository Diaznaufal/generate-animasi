# Paradox Reveal Script: Gerbang Laut Maeslantkering — Gerbang Baja Berongga yang Sengaja Ditenggelamkan

## 1. Narration Parameters
- **Variant:** Kisah Sejarah (`formats/kisah-sejarah.md`, batas durasi maksimal 60 detik sesuai aturan pemilik)
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; bidikan kamera dunia 3D dirancang rinci di Gate 4)
- **Target Speech Rate:** ~140 WPM (~2,33 kata/detik, sesuai kecepatan nyata Edge-TTS `id-ID-ArdiNeural`; akan dikalibrasi ulang dari durasi audio nyata via `ffprobe` di tahap produksi suara)
- **Target Duration:** Maksimal 60 detik (estimasi ~54,5 detik total termasuk buffer penutup 24 frame / ~0,8 detik; <= 1.800 frame @ 30fps)
- **Total Word Budget:** 120–132 kata (maksimal 60 detik termasuk jeda penutup pada ~140 WPM)
- **Actual Word Count:** 125 kata (estimasi ~53,6 detik bicara pada 2,33 kata/detik + 0,8 detik buffer = ~54,5 detik; tetap di bawah 60 detik meski tempo nyata turun hingga ~130 WPM)
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS, tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Pemeriksaan dilakukan lewat penelusuran web ke dokumentasi resmi pengelola *Rijkswaterstaat* (`rijkswaterstaat.nl`, `rws.nl`), *Port of Rotterdam* (`portofrotterdam.com`), *Watersnoodmuseum* (`watersnoodmuseum.nl`), makalah rekayasa struktur *Ghent University* (`ugent.be`), kontraktor baja *Hollandia* (`hollandia.biz`), dan *Encyclopaedia Britannica* (`britannica.com`) pada 2026-12-30. Berkas perhitungan struktur penuh *Rijkswaterstaat* tidak dibaca langsung dalam format PDF primer; batas bukti dicatat pada kolom status.

| Klaim | Sumber | Status / Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Gerbang Laut Maeslantkering (*Maeslant Barrier*) berdiri di mulut kanal pelayaran *Nieuwe Waterweg* di Hoek van Holland, dekat Rotterdam, Belanda; dibangun 1991–1997 dan diresmikan 10 Mei 1997 sebagai bagian akhir proyek *Delta Works* | (1) Dokumentasi resmi pengelola *Rijkswaterstaat* (`rijkswaterstaat.nl`); (2) Catatan kontraktor baja *Hollandia* (`hollandia.biz`) & *Watersnoodmuseum* (`watersnoodmuseum.nl`) | **TERVERIFIKASI** — lokasi Hoek van Holland dekat Rotterdam, peran sebagai penutup *Delta Works*, dan tahun selesai 1997 konsisten lintas dokumen resmi dan industri | Beat 2, peta Belanda + pin `Hoek van Holland, Belanda` dan papan tahun `1997` |
| Tiap dari dua gerbang lengkung baja berongga berukuran lebar/panjang 210 meter, tinggi 22 meter (setara gedung sekitar 7 lantai), dan tebal 15 meter, dengan lengan rangka ~237 meter yang menjembatani kanal pelayaran selebar 360 meter menuju Pelabuhan Rotterdam | (1) Spesifikasi resmi *Rijkswaterstaat* (`rijkswaterstaat.nl`); (2) *Watersnoodmuseum* (`watersnoodmuseum.nl`) & *Hollandia* (`hollandia.biz`) | **TERVERIFIKASI** — dimensi gerbang `210 m × 22 m × 15 m` dan lebar kanal `360 m` konsisten pada data resmi pengelola | Beat 1 (`7 lantai` / kartu `22 m`), Beat 2 (mistar `360 m` & kartu `210 × 22 × 15 m`) |
| Bencana banjir pasang badai Laut Utara pada 31 Januari–1 Februari 1953 merendam wilayah luas pesisir barat daya Belanda (1.836 korban jiwa) dan memicu pembangunan *Delta Works*; kanal *Nieuwe Waterweg* tidak bisa ditutup bendungan permanen karena merupakan jalur utama kapal kargo ke Pelabuhan Rotterdam | (1) *Watersnoodmuseum* (`watersnoodmuseum.nl`) & *Rijkswaterstaat* (`rijkswaterstaat.nl`); (2) *Encyclopaedia Britannica* (`britannica.com`) | **TERVERIFIKASI** — bencana banjir Laut Utara 1953 dan kendala jalur kapal Pelabuhan Rotterdam konsisten lintas arsip sejarah dan pengelola | Beat 3, papan tahun `1953`, simulasi ombak Laut Utara, dan ilustrasi jalur kapal kargo terblokir tembok permanen |
| Pengoperasian dikendalikan otomatis oleh sistem komputer BOS (*Beslissings- en Ondersteuningssysteem*) tanpa intervensi manusia saat prediksi pasang mencapai +3,0 meter di atas NAP di Rotterdam (+2,9 m di Dordrecht); dok kering dibanjiri agar kedua gerbang berongga mengapung lalu berayun menutup kanal (~30 menit), kemudian katup mengisi ruang pemberat dengan air hingga tenggelam duduk di dasar kanal (~1,5 jam, total ~2 jam) dan mampu menahan pasang hingga +5 m NAP | (1) Dokumentasi resmi *Rijkswaterstaat* (`rijkswaterstaat.nl`); (2) Dokumentasi teknis *Hollandia* (`hollandia.biz`) & *Port of Rotterdam* (`portofrotterdam.com`) | **TERVERIFIKASI** — kendali otomatis BOS, ambang `+3 m NAP`, mekanisme mengapung lalu diisi air agar tenggelam, serta daya tahan hingga `+5 m NAP` konsisten lintas dokumen resmi | Beat 4, layar `BOS · +3 m NAP`, irisan ruang pemberat terisi air, dan analogi botol kosong |
| Kedua lengan gerbang terhubung ke darat lewat dua engsel bola baja (*bolscharnieren*) berdiameter 10 meter dan berbobot 680 ton masing-masing (bekerja seperti sendi bahu) yang menyalurkan tekanan horizontal ombak badai hingga sekitar 350 MN (~35.000 ton) ke fondasi darat | (1) Spesifikasi resmi *Rijkswaterstaat* (`rijkswaterstaat.nl`); (2) Makalah rekayasa struktur *Ghent University* (`ugent.be`) & *Hollandia* (`hollandia.biz`) | **TERVERIFIKASI** — diameter `10 m`, bobot `680 ton`, prinsip sendi bola, serta beban desain horizontal ~`350 MN` (~`35.000 ton`) konsisten di sumber resmi dan akademis | Beat 4, ruang engsel bola 3D dengan mistar `10 m` dan label `680 Ton` |
| Pada malam 21 Desember 2023 saat Badai Pia, Maeslantkering untuk pertama kalinya sejak 1997 menutup penuh secara otomatis pada ambang darurat sebenarnya (+3,0 m NAP) sebelum memompa air keluar, mengapung lagi, dan membuka kembali pada pagi 22 Desember 2023 (penutupan badai 2007 dan 2018 merupakan penutupan uji/verifikasi dengan ambang diturunkan sementara ke +2,60 m) | (1) Pengumuman & laporan resmi *Rijkswaterstaat* (`rijkswaterstaat.nl`, `rws.nl`); (2) Laporan operasional *Port of Rotterdam* (`portofrotterdam.com`) | **TERVERIFIKASI** — tanggal 21–22 Desember 2023 (Badai Pia) sebagai penutupan darurat otomatis pertama di ambang penuh dan perbedaan status dengan uji 2007/2018 terverifikasi langsung di *Rijkswaterstaat* | Beat 5, lencana `Desember 2023 · Badai Pia` dan transisi gerbang mengapung kembali |
| Figur teknisi pelabuhan modern di tepi dok dan ruang engsel bola (`Person` rig standar `motion-kit/art/Kit.tsx` lewat `motion-kit/pov/person.tsx`) | Ilustrasi proporsi skala manusia (~1,7 m) terhadap gerbang setinggi 22 m dan engsel bola 10 m (bukan tokoh sejarah bernama) | **ILUSTRATIF** — tanpa nama, tanpa dialog kutipan, pakaian teknisi pelabuhan modern wajar | Pembanding skala di Beat 1, Beat 4, dan Beat 5 |

- **Rekaan / ilustratif (bukan klaim sejarah):**
  - Analogi "seperti botol kosong di air" adalah analogi buatan penulis untuk menjelaskan prinsip daya apung (*buoyancy*) dan pemberat air (*ballasting*) agar langsung dipahami penonton Indonesia.
  - Figur teknisi tanpa nama serta panah gaya arus ombak dan tekanan air pada Beat 3–4 adalah ilustrasi edukatif untuk memperjelas skala dan mekanika struktur.
- **Dibuang saat cek fakta (tidak masuk narasi):**
  - **Klaim superlatif "struktur bergerak terbesar di dunia" atau "engsel bola terbesar di dunia":** banyak dikutip media populer, tetapi tidak disandingkan dengan lembaga rekor resmi di narasi; dibuang sesuai aturan `channel-profiles/the-architales.md`.
  - **Menyamakan penutupan 2007 dan 2018 dengan penutupan darurat 2023:** laporan resmi *Rijkswaterstaat* menegaskan 2007 dan 2018 adalah uji verifikasi pada ambang yang diturunkan (+2,60 m), sedangkan Desember 2023 adalah penutupan darurat otomatis pertama pada ambang penuh (+3,0 m); narasi hanya menyebut Desember 2023 agar presisi.
  - **Singkatan `BOS`, `NAP`, `MN` dan nama bahasa Belanda panjang (*Beslissings- en Ondersteuningssysteem*, *Nieuwe Waterweg*, *bolscharnier*) dalam narasi suara:** ditempatkan hanya pada properti layar dan deskripsi `UPLOAD.md` agar pelafalan bahasa Indonesia mengalir alami.

## 3. Narasi Utuh (Clean TTS Text)

Di mulut Pelabuhan Rotterdam, dua gerbang baja kosong setinggi tujuh lantai sengaja diisi air agar tenggelam menahan badai.

Inilah Maeslantkering di Hoek van Holland, Belanda, selesai tahun sembilan belas sembilan puluh tujuh. Dua gerbangnya membentang melintasi kanal Rotterdam selebar tiga ratus enam puluh meter.

Badai Laut Utara pernah merendam pesisir Belanda tahun sembilan belas lima puluh tiga. Namun tembok permanen akan memutus jalur kapal kargo.

Rahasianya seperti botol kosong di air. Saat komputer mendeteksi pasang tiga meter, gerbang berongga mengapung lalu menutup kanal. Katup kemudian mengisinya dengan air hingga tenggelam mengunci dasar, sementara engsel bola sepuluh meter menahan dorongan ombak.

Pada Desember dua ribu dua puluh tiga, gerbang ini pertama kali menutup otomatis saat badai sungguhan, lalu mengapung kembali. Pesisir mana yang butuh gerbang ini?

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [dramatic, grounded] Di mulut Pelabuhan Rotterdam, dua gerbang baja kosong setinggi tujuh lantai sengaja diisi air agar tenggelam menahan badai.
NARATOR: [curious, clear] Inilah Maeslantkering di Hoek van Holland, Belanda, selesai tahun sembilan belas sembilan puluh tujuh. Dua gerbangnya membentang melintasi kanal Rotterdam selebar tiga ratus enam puluh meter.
NARATOR: [tense, steady] Badai Laut Utara pernah merendam pesisir Belanda tahun sembilan belas lima puluh tiga. Namun tembok permanen akan memutus jalur kapal kargo.
NARATOR: [explanatory, engaged] Rahasianya seperti botol kosong di air. Saat komputer mendeteksi pasang tiga meter, gerbang berongga mengapung lalu menutup kanal. Katup kemudian mengisinya dengan air hingga tenggelam mengunci dasar, sementara engsel bola sepuluh meter menahan dorongan ombak.
NARATOR: [warm, proud] Pada Desember dua ribu dua puluh tiga, gerbang ini pertama kali menutup otomatis saat badai sungguhan, lalu mengapung kembali. Pesisir mana yang butuh gerbang ini?

## 4. Beat Sheet (Rancangan Awal untuk Panggung `pov-3d`)

| # | Beat | Narasi | Kata | Gambar & framing (`pov-3d`) | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Inversion Hook (0–7,7 dtk) | "Di mulut Pelabuhan Rotterdam, dua gerbang baja kosong setinggi tujuh lantai sengaja diisi air agar tenggelam menahan badai." | 18 | Kamera 3D berdiri rendah di tepi dermaga *Nieuwe Waterweg* sejajar bahu figur teknisi `Person` (~1,7 m) menengadah moderat ke dua dinding baja putih lengkung setinggi `22 m` yang berayun menutup kanal di bawah langit badai, lalu memotong turun ke sudut tiga perempat irisan ruang berongga yang mulai terisi air hingga badan gerbang turun menyentuh dasar kanal; `CoverBadge` `THE ARCHITALES` tampil sejak frame 0. | Mistar tinggi `22 m` (~7 lantai), label `Gerbang Berongga`, figur pembanding `1,7 m` | Siang berangin (`day`) ke dingin badai (`cold`) |
| **2** | Skala & Geografi (7,7–18,9 dtk) | "Inilah Maeslantkering di Hoek van Holland, Belanda, selesai tahun sembilan belas sembilan puluh tujuh. Dua gerbangnya membentang melintasi kanal Rotterdam selebar tiga ratus enam puluh meter." | 26 | Potong ke sudut tiga perempat di ruang kontrol menghadap meja peta pesisir Belanda–Laut Utara (peta dan pin `Hoek van Holland, Belanda` dipetakan ke permukaan meja via `affineTo`), lalu meluncur ke lanskap 3D kanal pelayaran memperlihatkan dua dok kering di sisi kiri-kanan dan mistar bentang `360 m` saat kapal kargo melintas di tengahnya. | Peta Belanda + pin `Hoek van Holland`, papan tahun `1997`, kartu `210 × 22 × 15 m`, mistar `Kanal 360 m` | Terang-teknis (`day`) |
| **3** | Ancaman (18,9–27,9 dtk) | "Badai Laut Utara pernah merendam pesisir Belanda tahun sembilan belas lima puluh tiga. Namun tembok permanen akan memutus jalur kapal kargo." | 21 | Potong ke sudut tiga perempat tanggul pesisir di bawah langit badai gelap saat gelombang tinggi Laut Utara menghantam pesisir dengan papan tahun `1953`, lalu bergeser ke model kanal 3D ketika tembok bendungan permanen turun menutup penuh jalur air dan membuat kapal kargo berhenti tertahan di depan dinding dengan tanda palang merah. | Papan tahun `1953`, status `Badai Laut Utara`, tanda palang `Jalur Kapal Terputus` | Gelap tegang (`tension` / `night`) |
| **4** | Rahasia Teknik (27,9–42,9 dtk) | "Rahasianya seperti botol kosong di air. Saat komputer mendeteksi pasang tiga meter, gerbang berongga mengapung lalu menutup kanal. Katup kemudian mengisinya dengan air hingga tenggelam mengunci dasar, sementara engsel bola sepuluh meter menahan dorongan ombak." | 35 | Kamera 3D menghadap meja peraga analogi botol plastik kosong yang mengapung lalu tenggelam saat diisi air, potong ke layar sistem `BOS` berkedip `+3 m NAP` yang membuat dua gerbang mengapung keluar dan bertemu di tengah kanal, lalu menyelam ke potongan 3D katup air yang menenggelamkan gerbang ke ambang beton dasar sebelum menggeser ke ruang beton darat di mana figur teknisi berdiri mungil di depan engsel bola baja berdiameter `10 m` (`680 ton`) yang menyala menahan panah gaya ombak. | Peraga `Botol Kosong vs Berisi`, layar `BOS · +3 m NAP`, label `Tangki Pemberat`, mistar `Engsel Bola 10 m · 680 Ton`, kartu sumber kecil (`Rijkswaterstaat; UGent`) | Biru analitis (`aha` / `cold`) |
| **5** | Warisan & CTA (42,9–54,5 dtk) | "Pada Desember dua ribu dua puluh tiga, gerbang ini pertama kali menutup otomatis saat badai sungguhan, lalu mengapung kembali. Pesisir mana yang butuh gerbang ini?" | 25 | Kamera 3D berdiri di tepi kanal bermandikan cahaya pagi keemasan pasca-badai: kartu `Desember 2023 · Badai Pia` muncul di atas dua gerbang yang menutup kokoh, lalu air dipompa keluar sehingga kedua gerbang perlahan mengapung dan mundur ke dok kering saat kapal kargo kembali melintas tenang; kamera menarik mundur tiga perempat menahan gambar payoff hingga akhir buffer penutup. | Lencana `Desember 2023 · Badai Pia`, status `Tutup Otomatis Pertama`, kartu `Delta Works · 1997` | Keemasan (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk The Architales; nada utama dijaga tegas dan bercerita untuk sejarah rekayasa).
- **Kalimat terakhir yang menggemakan hook:** "Pada Desember dua ribu dua puluh tiga, gerbang ini pertama kali menutup otomatis saat badai sungguhan, lalu mengapung kembali." (ditutup pertanyaan pemantik komentar "Pesisir mana yang butuh gerbang ini?" sesuai `formats/kisah-sejarah.md`).

## 5. Pronunciation & Phonetic Glossary
- Maeslantkering: `[Phonetic: Meslan-kering]`
- Hoek van Holland: `[Phonetic: Huk fan Holan]`
- Tidak ada singkatan huruf kapital (`BOS`, `NAP`, `MN`) dalam teks suara bersih agar Edge-TTS `id-ID-ArdiNeural` melafalkan seluruh kalimat secara alami dalam bahasa Indonesia.
- **Catatan caption:** Angka dan tahun ditulis sebagai angka pada caption dan properti layar (`7 lantai`, `1997`, `360 meter`, `1953`, `3 meter`, `10 meter`, `2023`), sedangkan teks TTS menuliskannya sebagai kata (`tujuh lantai`, `sembilan belas sembilan puluh tujuh`, `tiga ratus enam puluh meter`, `sembilan belas lima puluh tiga`, `tiga meter`, `sepuluh meter`, `dua ribu dua puluh tiga`).

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-sejarah.md`)
- [x] Varian sesuai jenis konten (`kisah-sejarah`, default The Architales, disesuaikan ke batas maksimal 60 detik)
- [x] Topik lolos 5 tes topik
- [x] Fakta, sumber primer/institusi/akademis, batas bukti, bagian dibuang, dan bagian ilustratif tercatat
- [x] Kalimat pertama berupa pernyataan membalik asumsi (Inversion Hook), bukan pertanyaan
- [x] Tanpa pembuka ("Halo", "Tahukah kamu"), tanpa pola "bukan X, tapi Y", dan tanpa deret tiga kata dipaksakan
- [x] Rahasia teknik baru terbuka di Beat 4 setelah skala dan ancaman terbangun
- [x] Ada peta lokasi di awal dan nama tempat lengkap disebut sekali ("Hoek van Holland, Belanda")
- [x] Ada analogi sehari-hari Indonesia ("seperti botol kosong di air")
- [x] Tiap angka (`22 m` / `7 lantai`, `1997`, `210 m`, `360 m`, `1953`, `+3 m NAP`, `10 m`, `680 ton`, `2023`) punya properti di layar dan pembanding skala manusia/kapal
- [x] Tiap kalimat bisa digambar dalam ruang 3D (`pov-3d`)
- [x] Penutup berisi warisan hari ini + satu pertanyaan pemantik komentar, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai anggaran 60 detik pada kecepatan nyata Edge-TTS ~140 WPM (125 kata; estimasi ~54,5 detik termasuk buffer penutup)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2)
- **Date:** 2026-12-30
