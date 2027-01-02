# Remotion Video QA Report: Jalan Tol Bali Mandara — Tol di Tengah Laut dengan Jalur Motor dan Sensor Angin

## 1. Render Output Verification
- **Output File:** `output/the-architales/jalan-tol-bali-mandara/out/jalan-tol-bali-mandara.mp4`
- **Cover Still:** `output/the-architales/jalan-tol-bali-mandara/out/cover.png` (frame 30, 00:01)
- **Before/After Texture Still:** `output/the-architales/jalan-tol-bali-mandara/out/qa-stills/notex-0030.png` (`{"texture":false}`)
- **File Exists & Size:** 68.9 MB (72,287,363 bytes > 0)
- **Status:** PASS (dengan catatan terbuka: pemeriksaan sinkronisasi caption STT Whisper tidak dapat dijalankan di mesin Windows ini karena `faster-whisper` belum terpasang, dan pemutaran audio/video penuh belum didengar atau ditonton langsung oleh manusia)

## 2. Technical Conformance

| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` (H.264) | PASS |
| **FPS** | `30` | `30/1` | PASS |
| **Total Frames** | `1305` | `1305` | PASS |
| **Duration (s)** | `43.50s` (batas <= 60s) | `43.500000s` video / `43.600000s` container (AAC stereo 48 kHz, <= 60s) | PASS |
| **Shared Kit Check** | `KIT CHECK: PASS` | `KIT CHECK: PASS` (`sync-motion-kit.mjs check`) | PASS |
| **Render FX Check** | `RENDER FX CHECK: PASS` | `RENDER FX CHECK: PASS (the-architales / pov-3d)` (`render-fx.mjs --check`) | PASS |

## 3. Audio-Visual Synchronization, Camera, 3D POV & Loudness
- **Audio Overlap / Cutoff:** Tidak terdeteksi pemotongan bicara. Narasi Edge-TTS berakhir pada `42.70 s` (frame 1281), dan video berakhir pada frame 1305 (`43.50 s`), menyisakan 24 frame (`0.80 s`) ruang napas tenang pada gambar payoff senja Teluk Benoa.
- **Pause Anchoring Check (`ffmpeg silencedetect -35 dB, 0.12 s` vs `narration-words.json`):** 16 jeda terdeteksi (10 jeda antar-kalimat + 6 jeda koma internal). Lima kata dekat jeda koma internal (`tapi`, `panjangnya`, `sementara`, `lewat`, `tol`) telah diselaraskan tepat ke akhir jeda koma sebelum render final sehingga `0` kata dimulai di dalam jeda.
- **Narration over Bed (speech band 300–3500 Hz, terukur via `ffmpeg volumedetect`, bukan didengar telinga):**
  - Campuran (`out/render-raw.mp4`, 0–42 s): `mean_volume: -22.9 dB` (`max_volume: -2.7 dB`)
  - Narasi tunggal (`public/audio/narration.mp3`, 0–42 s): `mean_volume: -24.0 dB` (`max_volume: -2.7 dB`)
  - Estimasi bed + SFX: `-29.40 dB` -> narasi berada **+5.40 dB** di atas bed (target `>= 5 dB`: **PASS**).
- **Sound Contract (`channel-defaults.json`):** Musik bed `0.2`, 28 cue SFX pada 43,50 detik (~1,55 dtk/cue, melampaui target `secondsPerCue: 2`), seluruh volume cue berada dalam rentang `loop`/`movement`/`accent`. Catatan jujur: pemutaran audio belum didengarkan langsung oleh telinga manusia.
- **Captions:** Menggunakan `NarrationCaptions` dari `src/kit/` dengan timing per kata `public/audio/narration-words.json` (`edge-tts-sentence-boundary-pause-aligned`, 126 kata), penggantian angka `2013`, `12,7 km`, `14.000`, `14 bulan`, `40 km/jam`, `80 km/jam`, `10 tahun`, posisi `y = 1344` di dalam safe zone (`bottom >= 320px`).
- **Caption sync vs STT (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2)** — `STT alignment failed: whisper could not start: spawnSync python3 EACCES` dan paket `faster-whisper` tidak terpasang pada Python host Windows ini (aturan mesin ini juga melarang panggilan ElevenLabs). Oleh karena itu caption sync STT **tidak ditandai PASS**; silakan tinjau sekilas sebelum unggah.
- **Camera plan (`check-camera-plan.mjs`, `staging: pov-3d`):** **PASS** (`errors: []`, `peakAimSpeed: 0.3`, `peakAccentSpeed: 5.7`, `peakZoomPercent: 1.7`, `TextureProvider` aktif di `src/pov/engine.tsx`, seluruh 12 shot lolos batas pitch `<= 70°` dan minimal 2 perubahan tinggi/sudut/jarak di tiap potong).
- **Render motion (`check-render-motion.mjs`):** **PASS (0 errors)** (`frames: 1305`, `cuts: 11`, `longestFrozenSeconds: 0`). Tujuh frame yang masuk daftar `inspect` (`102`, `348`, `574`, `729`, `774`, `878`, `1203`) adalah tepat 7 potongan shot `pov-3d` terencana (`S01b`, `S02b`, `S03b`, `S04b`, `S04c`, `S04d`, `S05b`) dengan nol lompatan tak terencana. Catatan jujur: pemutaran video penuh belum ditonton langsung.
- **3D POV Audit (`4b1`):**
  1. Figur `Pengendara Motor` (`S01a`, `S03b`, `S05a`) duduk mantap di sadel motor via `sitFor(0.76)` dengan tangan pada setang via `handAt` dan helm terpasang pas pada `RIG.head`; `Petugas Tol` (`S04d`) berdiri mantap dengan bayangan `feetShadow`. **PASS**.
  2. Seluruh 12 shot memakai sudut 3/4 dengan pitch aman (`-27,6°` hingga `+0,3°`, jauh di bawah batas `±70°`); `Petugas Tol` berputar halus lewat `faceTurn` 16 frame. **PASS**.
  3. Peta `TELUK BENOA`, papan `JALUR MOTOR`, `BADAI LAUT`, `12,7 KM`, `TIMBUNAN LAUT`, `ANGIN LAUT`, `RUMAH PANGGUNG`, `13.991 TIANG`, `ANTIKOROSI`, panel `SENSOR ANEMOMETER`, `SUMBER DATA`, dan lencana `>10 TAHUN` dipetakan rata ke bidang 3D via `affineTo` dalam satuan piksel proporsional tanpa teks melar atau terpotong. **PASS**.
  4. Perbandingan `final-0259.png` vs `final-0269.png` (selang 10 frame) dan `notex-0030.png` (`{"texture":false}`) memastikan tekstur buku cerita `TexOver` (`texTf` pada aspal, dinding plaster, beton tol, meja kayu, kain alas, bendera angin, dan semak/mangrove) aktif dan terkunci pada permukaan 3D tanpa meluncur. **PASS**.
  5. Langit siang pada `S01a`, `S01b`, `S02a`, dan `S02b` memakai `daySky` bergradien dengan pendar matahari dan awan bergeser. **PASS**.
  6. Cacat pratinjau awal (teks papan meluber, tiang pancang menembus aspal, posisi helm, serta tepi kanan papan `13.991 TIANG` menyentuh zona merah safe-area pada frame 752) seluruhnya telah diperbaiki sebelum render final; seluruh teks dan fokus utama 100% di dalam zona aman. **PASS**.
- **Loudness (`master-audio.mjs --check`):** **PASS** (`integratedLufs: -13.9`, target `-14 ± 1 LUFS`; `truePeakDb: -2.0`, batas `<= -1.0 dB`; `errors: []`).

## 4. Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** `CoverBadge` `THE ARCHITALES` dan judul 1 baris `"Tol Laut Bali Mandara"` (`titleSize: 58`) terbaca tajam 100% di dalam crop 3:4 (`y 240–1680`) dan zona aman, berlatar jalur khusus sepeda motor Tol Bali Mandara di atas perairan Teluk Benoa, pengendara motor berhelm, mobil di jalur sebelah, rambu `JALUR MOTOR`, dan langit `daySky`. **PASS**.
- **Who-is-who & karakter:** Seluruh figur manusia adalah figur modern tanpa wajah (`Pengendara Motor` berjaket & helm modern di `S01a`/`S03b`/`S05a` dan `Petugas Tol` berrompi kuning & helm proyek di `S04d`, memakai rig `Person` `src/art/Kit.tsx` via `src/pov/person.tsx`) tanpa wajah tak sengaja atau karikatur tokoh nyata. **PASS**.

## 5. Skill Process Audit

| Skill | Invoked for this video | Notes |
| :--- | :--- | :--- |
| `motion-voice-production` | Ya | Edge-TTS `id-ID-ArdiNeural` (`+0%`), per-sentence synthesis + `silencedetect` speech-edge & comma-pause alignment, `audio-manifest.json` |
| `motion-asset-production` | Ya | `asset-manifest.json` + komponen 3D SVG token-driven di `src/pov/BenoaWorlds.tsx` & `BenoaProps.tsx` |
| `motion-production-planning` | Ya | `scripts/build-spec.mjs` -> `.motion/production-spec.json` (`staging: pov-3d`) |
| `motion-remotion-bridge` | Ya | `sync-motion-kit` (`KIT CHECK: PASS`), `pov/engine.tsx`, `pov/fx.tsx` + `render-fx.json`, `pov/person.tsx`, `Cinema`, `TextureProvider`, `TransitionSeries` |
| `remotion-best-practices` | Ya | Dibaca sebelum menulis kode |
| `remotion-markup` | Ya | Dibaca sebelum menulis kode; pure frame-driven `interpolate`/`Easing`, tanpa CSS animation |
| `remotion-captions` | Ya | Dibaca sebelum menulis kode; `wordsToCaptions` + `NarrationCaptions` |
| `remotion-render` | Ya | Render MP4 + export `out/cover.png` & QA stills |
| `motion-video-qa` | Ya | Audit teknis, loudness, render motion, SNR, pause check, audit 3D POV `4b1`, dan inspeksi visual still + safe-area dari MP4 final |
| `motion-upload-copy` | Ya | Dijalankan setelah QA visual lulus (membaca `no-ai-tells.md` & `platform-limits.md`; karakter & hashtag dicek dengan skrip) |

## 6. Visual Inspection of Key Stills (Final MP4 + Safe-Area Overlay)

| Frame # | Scene | Visual Checks (Contrast, Clipping, Safe Area, Esthetics) | Status |
| :--- | :--- | :--- | :--- |
| `30` (`safe-0030.png` / `out/cover.png`) | `S01_Hook_TolLautJalurMotor` | `CoverBadge` `THE ARCHITALES`, judul `Tol Laut Bali Mandara`, rambu `JALUR MOTOR`, pengendara berhelm, mobil sebelah, laut Teluk Benoa, dan caption `laut` 100% di dalam zona aman | PASS |
| `136` (`contact-sheet.png`) | `S01_Hook_TolLautJalurMotor` | Gerbang tol, tiang `Anemometer` berputar, papan `SENSOR ANGIN / BADAI LAUT`, bendera kain angin, dan palang motor menutup bersih tanpa tiang menembus aspal | PASS |
| `259`, `269` (`safe-0259.png`, `final-0269.png`) | `S02_Lokasi_TelukBenoa2013` | Peta `TELUK BENOA` (`Ngurah Rai`, `Benoa`, `Nusa Dua`) rata di meja kayu & kain biru, tekstur kayu/plaster terkunci 10 frame tanpa meluncur, 100% di dalam zona aman | PASS |
| `399` (`contact-sheet.png`) | `S02_Lokasi_TelukBenoa2013` | Panorama tinggi bentang `12,7 KM` membelah Teluk Benoa dengan tiang pancang di bawah dek dan caption `12,7 km` jelas | PASS |
| `503`, `621` (`contact-sheet.png`) | `S03_Ancaman_TimbunanKorosiAngin` | Tembok `TIMBUNAN LAUT` dicoret merah, pilar beton berkarat air garam, lalu pengendara oleng melawan panah `ANGIN LAUT` 100% terbaca | PASS |
| `694`, `752`, `826`, `984` (`safe-0752.png`, `safe-0984.png`, `contact-sheet.png`) | `S04_Rahasia_TiangPancangAnemometer` | `RUMAH PANGGUNG` dengan arus kolong, papan `STRUKTUR PILE SLAB / 13.991 TIANG` 100% di dalam zona aman di atas hutan tiang, `ANTIKOROSI` menyala menolak garam, serta petugas tol + `SENSOR ANEMOMETER` + `SUMBER DATA` 100% di dalam zona aman | PASS |
| `1147`, `1254` (`safe-1147.png`, `contact-sheet.png`) | `S05_Warisan_TolLautBaliMandara` | Senja keemasan Bali, `>10 TAHUN / Karya Insinyur Indonesia` 100% di dalam zona aman, ditutup tarik mundur lebar panorama Teluk Benoa | PASS |

Contact sheet gabungan 12 frame dari MP4 final tersimpan di `out/qa-stills/contact-sheet.png`.

## 7. Final Recommendation
- **Verdict:** READY FOR OWNER REVIEW (Gate 6) — video `pov-3d` Jalan Tol Bali Mandara lolos seluruh pengecekan teknis, loudness (`-13.9 LUFS`, `-2.0 dBTP`), kamera `pov-3d`, kit check (`KIT CHECK: PASS`), render-fx (`PASS`), render motion (`0` error, `0` lompatan tak terencana), SNR narasi (`+5.40 dB`), pause anchoring (`0` kata di dalam jeda), dan inspeksi visual still + safe-area 100% bersih; catatan terbuka yang tersisa (STT Whisper tidak terpasang di host Windows ini dan pemutaran audio/video penuh belum didengar atau ditonton langsung) dicatat jujur untuk tinjauan singkat pemilik.
