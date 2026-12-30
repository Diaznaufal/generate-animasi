# Creative Brief: Jembatan Air Magdeburg — Kapal Kargo Berlayar di Atas Sungai Tanpa Menambah Beban Jembatan

## 1. Project Specifications
- **Channel:** The Architales (`output/the-architales/`)
- **Project slug:** `jembatan-air-magdeburg`
- **Topic:** Jembatan Air Magdeburg (*Kanalbrücke Magdeburg*) di Magdeburg, Jerman (diresmikan 10 Oktober 2003 sebagai bagian dari *Wasserstraßenkreuz Magdeburg* di bawah *Wasserstraßen- und Schifffahrtsverwaltung des Bundes* / WSV) — jembatan kanal baja-beton sepanjang 918 meter (228 meter membentang di atas Sungai Elbe dan 690 meter di atas dataran banjir), lebar total 34 meter (alur pelayaran 32 meter), dan kedalaman air 4,25 meter yang menghubungkan Kanal Mittelland dan Kanal Elbe-Havel agar kapal kargo tidak lagi memutar 12 kilometer lewat Sungai Elbe yang dangkal; berkat prinsip Archimedes, saat kapal kargo masuk melintas, air yang tergeser keluar punya berat persis sama dengan kapal sehingga beban total pada pilar jembatan tidak bertambah.
- **Usulan topik alternatif (jika pemilik memilih lain):**
  1. `jembatan-akar-bayang` — Jembatan Akar Bayang (*Titian Aka*), Pesisir Selatan, Sumatera Barat (dirajut Pakiah Sokan sejak 1890 hingga dipakai 1916): jembatan gantung sepanjang sekitar 25–30 meter dari anyaman akar pohon beringin dan kubang hidup yang justru makin kuat seiring akarnya membesar.
  2. `sistem-irigasi-dujiangyan` — Sistem Irigasi Dujiangyan, Sichuan, Tiongkok (256 SM, Li Bing): rekayasa hidraulika tanpa tembok bendungan yang membelah Sungai Min lewat pulau batu *Yuzui* agar irigasi, banjir, dan lumpur terbagi otomatis lebih dari 2.250 tahun (Warisan Dunia UNESCO).
- **Formula:** Paradox Reveal, varian `kisah-sejarah` (default dari `motion-video-plugin/style-library/channel-defaults.json`, struktur 5 beat di `motion-scriptwriting/references/formats/kisah-sejarah.md`)
- **Core conflict / misconception:** Banyak orang mengira ketika kapal kargo berbobot ribuan ton melintas di atas jembatan berisi air, pilar jembatan harus memikul beban tambahan sebesar berat kapal itu sehingga rawan runtuh. Faktanya, berdasarkan prinsip Archimedes, kapal yang mengapung mendorong keluar volume air ke jaringan kanal dengan berat yang persis sama dengan bobot kapal dan muatannya, sehingga ketinggian air tetap 4,25 meter dan beban total yang menekan palung jembatan nyaris tidak berubah.
- **Target audience:** Penonton Indonesia usia 16–40 tahun yang menyukai arsitektur, rekayasa sipil, fisika terapan, dan mega-proyek infrastruktur dunia dalam format video singkat.
- **Platform:** YouTube Shorts, TikTok, Instagram Reels
- **Aspect ratio:** `9:16` Portrait
- **Resolution:** `1080x1920`
- **Safe zones:** `top >= 220px, bottom >= 320px, side >= 40px`
- **Target duration:** Maksimal 60 detik (~53–57 detik total termasuk jeda penutup 15–25 frame / ~0,5–0,8 detik; <= 1.800 frames @ 30fps; batas maksimal 60 detik dari pemilik menimpa default `kisah-sejarah` 60–70 detik)
- **Voiceover:** Ya, Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini: hanya Edge-TTS; tanpa OmniRoute, tanpa ElevenLabs, tanpa `.env.local`)
- **Target TTS WPM:** ~140 WPM (~2,33 kata/detik, sesuai kecepatan nyata Edge-TTS), anggaran **120–130 kata** (~52–56 detik narasi + buffer akhir <= 0,8 detik agar total pasti <= 60 detik; dikalibrasi ulang dari durasi audio nyata via `ffprobe` di Gate 2/5)
- **Burned-in captions:** Ya (`NarrationCaptions` dari `motion-kit`, 1–2 kata per tampilan, posisi tengah ~70% tinggi frame)

## 2. Narrative Hook
- **Hook archetype:** Inversion Hook (`formats/kisah-sejarah.md`, pernyataan fakta mengejutkan tanpa pembuka generik)
- **Opening line (draft):** "Di Magdeburg, Jerman, kapal kargo ribuan ton berlayar menyeberangi Sungai Elbe lewat jembatan air di udara tanpa menambah beban jembatannya."
- **Visual opportunity:** Layar membuka dari tepi Sungai Elbe, kamera mendongak ke palung jembatan baja-beton yang membentang di atas sungai saat sebuah kapal kargo besar meluncur tenang di udara sementara perahu lain melintas di sungai bawah, lalu membelah potongan melintang palung air 4,25 meter yang menunjukkan air tergeser keluar saat lambung kapal masuk.
- **Curiosity anchor:** Bagaimana jembatan air sepanjang 918 meter bisa menopang kapal kargo besar di atas sungai lain tanpa beban pilarnya melonjak saat kapal melintas?

## 3. Lolos Tes Topik & Fakta Awal (untuk diverifikasi penuh di Gate 2)
1. **Visual nyata terlihat kamera:** Ya. Peta lokasi Jerman (Kanal Mittelland–Magdeburg–Sungai Elbe–Kanal Elbe-Havel), jalur memutar lama 12 km lewat Sungai Elbe yang surut, bentangan Jembatan Air Magdeburg 918 m (228 m di atas sungai, 690 m di atas daratan), lebar alur 32 m dan kedalaman air 4,25 m dengan pejalan kaki di trotoar samping sebagai pembanding skala, kapal melintas di atas dan di bawah bersamaan, serta potongan prinsip Archimedes (lambung kapal menggeser air setara beratnya).
2. **Sebab teknik dalam dua kalimat:** Ya. Struktur baja-beton dirancang menahan beban tetap palung air setinggi 4,25 meter yang terhubung terbuka ke jaringan kanal di kedua ujungnya. Ketika kapal kargo masuk dan mengapung, lambung kapal menggeser air seberat bobot kapal ke kanal sekitarnya sesuai prinsip Archimedes, sehingga kedalaman air dan tekanan total pada pilar jembatan tetap sama.
3. **Analogi sehari-hari Indonesia:** Ya. Seperti baskom penuh air di atas timbangan yang tepinya dibiarkan meluap saat perahu mainan ditaruh: jarum timbangan tidak bergeser karena berat air yang tumpah persis sama dengan berat perahu.
4. **Konsekuensi visual untuk payoff:** Ya. Dibangun 1997–2003 dengan sekitar 24.000 ton baja dan 68.000 meter kubik beton, jembatan ini memangkas jalur memutar 12 kilometer yang sering terhambat surutnya Sungai Elbe menjadi lintasan lurus yang stabil bagi jalur logistik Jerman hingga hari ini.
5. **Sumber awal & batas bukti untuk diverifikasi penuh di Gate 2:**
   - Dokumen resmi pengelola *Wasserstraßen- und Schifffahrtsverwaltung des Bundes* (WSV) dan *Wasserstraßen-Neubauamt Magdeburg* untuk mengunci spesifikasi resmi: tanggal peresmian (10 Oktober 2003), panjang total 918 m (228 m di atas sungai + 690 m di daratan banjir, bentang utama terpanjang 106 m), lebar total 34 m / lebar alur pelayaran 32 m, kedalaman air 4,25 m, tinggi bebas bawah 6,25 m, kebutuhan material (~24.000 ton baja, ~68.000 m³ beton), serta biaya total kompleks persimpangan air (~500 juta euro).
   - Publikasi rekayasa sipil / universitas (mis. TU Dresden / literatur mekanika fluida) untuk mengonfirmasi penjelasan beban hidrostatis konstan pada *navigable aqueduct* berdasarkan prinsip Archimedes (termasuk batas praktis: gelombang kecil/gelombang dorong saat kapal masuk diabaikan dalam beban statis utama).
   - Verifikasi detail sejarah rute lama: jarak memutar 12 km lewat *Rothensee boat lift* / pintu air ke Sungai Elbe lalu naik lewat pintu air Niegripp, serta alasan surutnya Sungai Elbe sering memaksa kapal mengurangi muatan; hindari klaim superlatif ("terpanjang di dunia") tanpa memastikan kualifikasi resmi (*longest navigable aqueduct in Europe/world* sesuai sumber primer).

## 4. Visual & Motion Intent (not final style selection)
- **Desired mood:** Cerah-lapang lalu menantang dan jernih-presisi: cerah tepi sungai Jerman saat membuka kejutan dua jalur air bersilang, bernuansa biru-teduh saat mengulas hambatan jalur memutar 12 km dan ketegangan pertanyaan beban kapal ribuan ton, jernih-teknis saat membedah irisan palung air 4,25 meter dan analogi baskom di atas timbangan, lalu hangat keemasan saat kapal kargo meluncur lancar melintasi jembatan menuju pelabuhan.
- **Staging:** `pov-3d` (disetujui pemilik di Gate 1; alternatif `stage-2d`, serta opsi tambahan `cel-3d` dengan peringatan berat dan lama), karena cerita berlangsung di ruang arsitektur nyata yang bisa dimasuki penonton (tepi Sungai Elbe dan trotoar di samping palung jembatan), sudut pandang mendongak dan ketinggian dua jalur air bersilang langsung membawa drama skala 3D, serta adegan pembuka dan klimaks sama-sama terjadi di ruang jembatan tersebut.
- **Motion package:** `explorer-2-5d` (default dari `style-library/channel-defaults.json`)
- **Preferred camera presets:** none (pov-3d, world shots at Gate 4)
- **Preferred object motion presets:** `puppet-sway`, `spring-pop`, `pulse-ripple` (default dari `style-library/channel-defaults.json`)
- **Sound:** Musik bed rendah sintetis, naik di titik balik dan payoff. SFX di tiap aksi fisik (klakson kapal kargo, riak dan arus sungai, dengung pelan mesin kapal, kecipak air tergeser saat analogi baskom, bunyi jarum timbangan diam mantap). (default dari `style-library/channel-defaults.json`)
- **Humor:** Opsional ringan dari reaksi wajar pejalan kaki di trotoar jembatan yang kaget melihat kapal sejajar kepalanya, tanpa mengejek kelompok atau daerah; nada utama tetap serius informatif (default dari `style-library/channel-defaults.json`).
- **Visual references:** `output/the-architales/_look-reference` (acuan tampilan dan tempo saja; seluruh adegan ditulis baru dari storyboard Jembatan Air Magdeburg).
- **Must preserve:** Karakter tanpa wajah, badge `THE ARCHITALES` dan judul cover dari frame 0 (`CoverBadge`), caption `NarrationCaptions` 1–2 kata, peta lokasi Jerman (Kanal Mittelland–Magdeburg–Sungai Elbe–Kanal Elbe-Havel) di awal, angka teknik jadi properti dengan pembanding skala manusia dan kapal nyata, ruang 3D bertekstur (`pov-3d` + `Texture`) atau 4–7 bidang kedalaman (`DepthStage`) bila `stage-2d`, tekstur buku cerita hanya di set (bukan di tokoh/caption/kartu), serta pakaian pejalan kaki, nakhoda, dan insinyur modern Eropa yang wajar.
- **Must avoid:** Meniru gaya lama `_legacy` (TimeForge, stickman, atau latar perkamen lama), menyalin struktur adegan `tes-edge-15s`/`tes-edge-15s-3d`/`_look-reference`, klaim superlatif tanpa sumber primer, pola kalimat AI ("bukan X, tapi Y"), dan outro/ajakan follow generik.

Style preset selection and token values are resolved separately in `.motion/style-selection.yaml`, `.motion/style-direction.md`, and `.motion/style-tokens.json`.

## 5. Sign-Off
- **Status:** APPROVED (Gate 1; staging dikunci ke `pov-3d`)
- **Date:** 2026-12-30
