# Paradox Reveal Script: Omo Sebua Nias — Rumah Kayu Tanpa Paku Penahan Gempa

## 1. Narration Parameters
- **Variant:** Kisah Sejarah (`formats/kisah-sejarah.md`)
- **Target Speech Rate:** ~2,7 kata/detik (~160 WPM); dikalibrasi ulang dari durasi audio nyata Edge-TTS di tahap produksi suara
- **Target Duration:** 60–70 detik (~1800–2100 frame @ 30fps)
- **Total Word Budget:** 165–190 kata
- **Actual Word Count:** 168 kata (estimasi ~62,2 detik pada 2,7 kata/detik, atau ~65,9 detik pada 2,55 kata/detik)
- **Voiceover Engine / Voice ID:** Edge-TTS `id-ID-ArdiNeural` (catatan mesin lokal: tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)

## 2. Fakta & Sumber

Pemeriksaan dilakukan lewat penelusuran web ke catatan lembaga resmi dan ringkasan publikasi akademis pada 2026-12-25. Teks lengkap (PDF penuh) jurnal akademis dan naskah SK belum dibaca langsung; batas bukti dicatat di kolom status.

| Klaim | Sumber | Status / Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| Gempa Nias–Simeulue terjadi pada 28 Maret 2005 dengan magnitudo momen Mw 8,6 (sejumlah laporan arsitektur menyebut 8,7) | (1) USGS Earthquake Hazards Program, *M 8.6 - 2005 Northern Sumatra, Indonesia (28 March 2005)*; (2) Gruber & Herbig (2006), *Settlements and Housing on Nias Island: Adaptation and Development*, IVA-ICRA / TU Wien | **TERVERIFIKASI** — katalog resmi USGS mencatat Mw 8,6; selisih 8,6 vs 8,7 berasal dari perbedaan skala/rilis awal | Beat 1 & Beat 3, properti angka `Mw 8,6` dan `28 Maret 2005` |
| Omo Sebua berada di Desa Adat Bawömataluo, Kecamatan Fanayama, Kabupaten Nias Selatan, Sumatera Utara, di atas bukit datar sekitar 270 mdpl (luas permukiman ±5 ha) | (1) UNESCO World Heritage Centre, *Bawomataluo Site* (Tentative List, diajukan 6 Oktober 2009, `whc.unesco.org`); (2) SK Mendikbud No. 186/M/2017 (rujukan sekunder) | **TERVERIFIKASI** — lokasi dan elevasi ~270 mdpl tercantum pada dokumentasi UNESCO Tentative List | Beat 2, peta lokasi dan label elevasi `270 mdpl` |
| Banyak bangunan beton dan tembok modern di Pulau Nias ambruk saat gempa 2005, sedangkan rumah adat kayu tradisional (termasuk Omo Sebua di Bawömataluo) secara umum bertahan berdiri | (1) Gruber & Herbig (2006), IVA-ICRA / TU Wien (survei lapangan pascagempa: tidak ada korban jiwa akibat runtuhnya rumah adat pada desa yang disurvei); (2) Laporan pascagempa EERI / USGS & kajian Pranata, Frisda & Tobing (2026), *IJIE* | **TERVERIFIKASI** (garis besar ketahanan struktur; detail ada/tidaknya kerusakan ringan setempat akibat usia kayu tidak dihilangkan dengan klaim "utuh tanpa lecet") | Beat 1 & Beat 3, perbandingan visual gedung beton vs Omo Sebua |
| Struktur Omo Sebua dibangun tanpa paku besi dengan pasak kayu, tiang vertikal *ehomo*, tiang silang miring *ndriwa* (*diwa*), dan tumpuan batu datar (*batu umpak*) yang bekerja mirip isolasi dasar (*base isolation*) untuk meredam gaya geser | (1) Gruber & Herbig (2009), *Traditional Architecture and Art on Nias, Indonesia*, IVA-ICRA Vienna; (2) Pranata, Frisda & Tobing (2026), *"Static Equivalent Seismic Analysis of Omo Sebua Traditional Timber Houses in Nias, Indonesia"*, *IJIE*; (3) *Journal of Architecture and Planning*, DOI `10.3130/aija.79.1055` | **TERVERIFIKASI (PRINSIP STRUKTUR)** / **BELUM TERVERIFIKASI (TEKS PENUH)** — terminologi (*ehomo*, *ndriwa*, pasak tanpa paku, batu umpak) dan mekanisme peredam lateral konsisten lintas sumber akademis, tetapi teks penuh paper belum dibaca langsung | Beat 4, irisan struktur kolong rumah |
| Tinggi Omo Sebua Bawömataluo menjulang sekitar 20 meter (literatur bervariasi antara 16 m, 20 m, 22 m, hingga 23 m) | (1) Ringkasan survei Gruber & Herbig (2006/2009): ~20–23 m; (2) Literatur arsitektur Indonesia (Universitas Nias Raya / kajian vernakular): ~22 m (sebagian sumber menyebut 16 m) | **LEMAH / BELUM TERVERIFIKASI ANGKA PRESISI** — tidak ada gambar ukur primer (*as-built*) yang dibaca langsung; narasi memakai angka hati-hati "sekitar dua puluh meter" (~6 lantai) | Beat 2, pembanding skala `~20 m` vs gedung 6 lantai |
| Usia pembangunan Omo Sebua Bawömataluo diperkirakan ratusan tahun lalu (UNESCO menyebut abad ke-18; sebagian sumber sekunder menyebut tahun 1886) | (1) UNESCO Tentative List *Bawomataluo Site* (abad ke-18); (2) Sumber sekunder lokal (sekitar 1886) | **BELUM TERVERIFIKASI (TAHUN PASTI)** — terdapat selisih antar-sumber; narasi tidak menyebut tahun pasti dan hanya menulis "ratusan tahun lalu" | Beat 2 |
| Desa Bawömataluo masuk daftar tunggu (*Tentative List*) Warisan Dunia UNESCO sejak 6 Oktober 2009 dan ditetapkan sebagai Kawasan Cagar Budaya Peringkat Nasional | (1) UNESCO World Heritage Centre, *Bawomataluo Site* (Tentative List, 6 Okt 2009); (2) Rujukan SK Mendikbud No. 186/M/2017 (6 Juli 2017) | **TERVERIFIKASI (UNESCO)** / **BELUM TERVERIFIKASI NASKAH ASLI (SK MENDIKBUD)** — entri UNESCO terkonfirmasi; dokumen PDF resmi SK 186/M/2017 belum dibaca langsung | Beat 5, kartu warisan & tahun `2009` |
| Kostum figur warga pembanding skala (`nias-selatan-adat`, *Baru Oholu* versi kain adat sederhana merah-kuning-hitam) | (1) Museum Pusaka Nias (`museum-nias.org`): *Baru Oholu* dan tiga warna utama adat Nias (merah, kuning/emas, hitam); (2) Studi etnografi pakaian adat Nias (Repositori USU) | **REKONSTRUKSI** — warna utama dan nama *Baru Oholu* bersumber; potongan lengan penuh, ketiadaan motif *ni'ohulayo* detail, celana gelap sederhana, serta ketiadaan penutup kepala bangsawan dan senjata adalah penyederhanaan aman tanpa foto arsip primer | Figur pembanding skala di Beat 2 dan Beat 5 (`costumes.ts`) |

- **Rekaan / ilustratif (bukan klaim sejarah):**
  - Analogi "meja kayu di atas ubin licin" adalah analogi buatan penulis untuk menjelaskan prinsip geser batu umpak.
  - Figur manusia tanpa nama (pengamat / pembanding skala di layar) hanya ilustrasi proporsi tinggi, tanpa nama dan tanpa dialog kutipan.
  - Gedung beton di sisi kiri pada Beat 1 dan Beat 3 adalah ilustrasi representatif bangunan beton modern di Nias, bukan satu gedung bernama tertentu.
- **Dibuang saat cek fakta (tidak masuk narasi):**
  - **Jumlah pasti tiang ("60 tiang" / "diameter 1 meter"):** belum terverifikasi dari tabel pengukuran teknis primer; dibuang dari narasi.
  - **Tahun pembangunan pasti "1886":** bentrok dengan perkiraan "abad ke-18" pada entri UNESCO; diganti "ratusan tahun lalu".
  - **Klaim "sama sekali tidak rusak / tanpa goresan":** laporan pascagempa mencatat kerusakan ringan/pelapukan di beberapa bagian kayu; diganti pernyataan akurat "tetap berdiri".
  - **Nama peneliti dan nama jurnal di narasi:** dipindahkan ke kartu sumber kecil dan deskripsi video sesuai profil channel.

## 3. Narasi Utuh (Clean TTS Text)

Gedung beton modern ambruk dihantam gempa delapan koma enam magnitudo. Rumah kayu tanpa paku di Nias ini tetap berdiri.

Inilah Omo Sebua di Desa Bawömataluo, Nias Selatan, Sumatera Utara. Berdiri di puncak bukit dua ratus tujuh puluh meter. Atapnya menjulang sekitar dua puluh meter, setara gedung enam lantai. Dibangun ratusan tahun lalu tanpa paku besi.

Pulau Nias berada tepat di zona tumbukan lempeng Sumatra. Pada dua puluh delapan Maret dua ribu lima, gempa besar mengguncang keras. Banyak gedung beton di pulau ini retak lalu ambruk. Struktur kaku patah melawan guncangan.

Rahasianya tersembunyi di kolong rumah. Tiang utama ehomo duduk di atas batu datar tanpa ditanam. Saat tanah bergeser, rumah ikut mengayun seperti meja kayu di atas ubin licin. Tiang silang miring ndriwa dan pasak kayu lentur meredam dorongan samping.

Prinsip peredam gempa modern itu sudah dipakai leluhur Nias tanpa sebatang paku pun. Kini Bawömataluo berstatus Cagar Budaya Nasional dan masuk daftar tunggu UNESCO sejak dua ribu sembilan. Menurut kalian, bangunan adat Nusantara mana lagi yang punya rekayasa serupa?

## 3a. Naskah Suara v3

voiceMode: solo

NARATOR: [dramatic, grounded] Gedung beton modern ambruk dihantam gempa delapan koma enam magnitudo. Rumah kayu tanpa paku di Nias ini tetap berdiri.
NARATOR: [curious, clear] Inilah Omo Sebua di Desa Bawömataluo, Nias Selatan, Sumatera Utara. Berdiri di puncak bukit dua ratus tujuh puluh meter. Atapnya menjulang sekitar dua puluh meter, setara gedung enam lantai. Dibangun ratusan tahun lalu tanpa paku besi.
NARATOR: [tense, steady] Pulau Nias berada tepat di zona tumbukan lempeng Sumatra. Pada dua puluh delapan Maret dua ribu lima, gempa besar mengguncang keras. Banyak gedung beton di pulau ini retak lalu ambruk. Struktur kaku patah melawan guncangan.
NARATOR: [explanatory, engaged] Rahasianya tersembunyi di kolong rumah. Tiang utama ehomo duduk di atas batu datar tanpa ditanam. Saat tanah bergeser, rumah ikut mengayun seperti meja kayu di atas ubin licin. Tiang silang miring ndriwa dan pasak kayu lentur meredam dorongan samping.
NARATOR: [warm, proud] Prinsip peredam gempa modern itu sudah dipakai leluhur Nias tanpa sebatang paku pun. Kini Bawömataluo berstatus Cagar Budaya Nasional dan masuk daftar tunggu UNESCO sejak dua ribu sembilan. Menurut kalian, bangunan adat Nusantara mana lagi yang punya rekayasa serupa?

## 4. Beat Sheet

| # | Beat | Narasi | Kata | Gambar & framing | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Inversion Hook (0–7 dtk) | "Gedung beton modern ambruk dihantam gempa delapan koma enam magnitudo. Rumah kayu tanpa paku di Nias ini tetap berdiri." | 19 | Layar terbelah dua pada latar bukit berkabut: kiri gedung beton retak dan runtuh dengan debu, kanan siluet atap menjulang Omo Sebua bergoyang lentur lalu kembali tegak. `CoverBadge` `THE ARCHITALES` tampil sejak frame 0. | Kartu seismograf `Mw 8,6`, ikon paku dicoret | Hangat ke tegang |
| **2** | Skala & Geografi (7–21 dtk) | "Inilah Omo Sebua di Desa Bawömataluo, Nias Selatan, Sumatera Utara. Berdiri di puncak bukit dua ratus tujuh puluh meter. Atapnya menjulang sekitar dua puluh meter, setara gedung enam lantai. Dibangun ratusan tahun lalu tanpa paku besi." | 36 | `slow-push-in` dari peta Nusantara ke Pulau Nias dan pin Desa Bawömataluo, lalu transisi parallax naik menyusuri tinggi atap Omo Sebua disandingkan siluet gedung 6 lantai dan figur manusia di tangga batu. | Peta lokasi + pin, label `270 mdpl`, mistar tinggi `~20 m`, perbandingan `6 lantai` | Siang hangat (`day`) |
| **3** | Ancaman (21–34 dtk) | "Pulau Nias berada tepat di zona tumbukan lempeng Sumatra. Pada dua puluh delapan Maret dua ribu lima, gempa besar mengguncang keras. Banyak gedung beton di pulau ini retak lalu ambruk. Struktur kaku patah melawan guncangan." | 35 | Irisan bawah laut menampilkan dua lempeng tektonik bertumbukan dengan riak gelombang (`pulse-ripple`), naik ke permukaan kota beton yang bergetar hebat hingga kolom kaku patah. | Papan tanggal `28 Maret 2005`, gelombang seismik, tanda retak pada kolom kaku | Gelap tegang (`tension` / `night`) |
| **4** | Rahasia Teknik (34–49 dtk) | "Rahasianya tersembunyi di kolong rumah. Tiang utama ehomo duduk di atas batu datar tanpa ditanam. Saat tanah bergeser, rumah ikut mengayun seperti meja kayu di atas ubin licin. Tiang silang miring ndriwa dan pasak kayu lentur meredam dorongan samping." | 39 | `focus-dive` menembus ke bawah kolong Omo Sebua: zoom ke ujung tiang *ehomo* yang duduk bebas di atas batu umpak; inset analogi meja kayu bergeser halus di atas ubin licin; lanjut ke rangka silang V *ndriwa* dan pasak kayu yang melentur menahan panah gaya horizontal. | Label properti `Ehomo`, `Batu Umpak`, `Ndriwa`, panah gaya geser lateral, kartu sumber kecil (`Gruber & Herbig; Pranata dkk.`) | Biru analitis (`aha` / `cold`) |
| **5** | Warisan & CTA (49–65 dtk) | "Prinsip peredam gempa modern itu sudah dipakai leluhur Nias tanpa sebatang paku pun. Kini Bawömataluo berstatus Cagar Budaya Nasional dan masuk daftar tunggu UNESCO sejak dua ribu sembilan. Menurut kalian, bangunan adat Nusantara mana lagi yang punya rekayasa serupa?" | 39 | Kamera tarik mundur (`pull-back`) dari kolong hingga menampilkan seluruh desa Bawömataluo dan Omo Sebua bermandikan cahaya sore keemasan, lalu tahan gambar payoff. | Lencana properti `Cagar Budaya Nasional`, kartu `UNESCO Tentative List · 2009` | Keemasan (`gold`) |

## Joke
- **Baris joke:** tidak ada (`humor.required` bernilai `false` untuk The Architales; nada utama dijaga serius untuk sejarah dan rekayasa).
- **Kalimat terakhir yang menggemakan hook:** "Prinsip peredam gempa modern itu sudah dipakai leluhur Nias tanpa sebatang paku pun." (ditutup pertanyaan pemantik komentar sesuai `formats/kisah-sejarah.md`).

## 5. Pronunciation & Phonetic Glossary
- Bawömataluo: `[Phonetic: Bawo-mataluo]`
- Omo Sebua: `[Phonetic: Omo Sebua]`
- ehomo: `[Phonetic: e-ho-mo]`
- ndriwa: `[Phonetic: en-dri-wa]`
- UNESCO: `[Phonetic: UNESCO]`
- **Catatan caption:** Angka dan tahun ditulis sebagai angka di caption dan properti layar (`8,6`, `270 m`, `20 m`, `6 lantai`, `28 Maret 2005`, `2009`), sementara teks TTS menuliskannya sebagai kata. Ejaan asli `Bawömataluo` tetap dipakai di caption. Periksa pelafalan `Bawo-mataluo`, `e-ho-mo`, dan `en-dri-wa` pada audio Edge-TTS pertama.

## 6. Checklist Formula (`paradox-reveal-formula.md` & `kisah-sejarah.md`)
- [x] Varian sesuai jenis konten (`kisah-sejarah`, default The Architales)
- [x] Topik lolos 5 tes topik
- [x] Fakta, kekuatan bukti, bagian belum terverifikasi, dan bagian rekaan tercatat
- [x] Kalimat pertama berupa pernyataan membalik asumsi (Inversion Hook), bukan pertanyaan
- [x] Tanpa pembuka ("Halo", "Tahukah kamu")
- [x] Rahasia teknik baru terbuka di Beat 4 setelah skala dan ancaman terbangun
- [x] Ada analogi sehari-hari Indonesia ("meja kayu di atas ubin licin")
- [x] Tiap angka punya properti di layar dan skala bangunan dibandingkan dengan ukuran nyata
- [x] Tiap kalimat bisa digambar
- [x] Penutup berisi warisan hari ini + satu pertanyaan pemantik komentar, tanpa nasihat penutup atau outro
- [x] Jumlah kata sesuai anggaran (168 kata dari anggaran 165–190 kata)

## 7. Sign-Off
- **Status:** APPROVED (Gate 2)
- **Date:** 2026-12-25
