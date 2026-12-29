# Remotion Video QA Report: Jembatan Cirahong — Rel Kereta di Atas, Jalan Warga Tepat di Kolongnya

## 1. Render Output Verification
- **Output File:** `output/the-architales/jembatan-cirahong/out/jembatan-cirahong.mp4`
- **Cover Still:** `output/the-architales/jembatan-cirahong/out/cover.png` (frame 30, 00:01)
- **Before/After Texture Still:** `output/the-architales/jembatan-cirahong/out/qa-stills/no-texture-365.png` (`{"texture":false}`)
- **File Exists & Size:** 100.5 MB (105,340,623 bytes > 0)
- **Status:** PASS (dengan catatan terbuka: STT Whisper tidak terpasang pada Python host Windows, pemutaran audio/video penuh belum didengar/ditonton langsung, serta 1 temuan visual minor potongan segmen dek kayu dekat kamera pada `S04c` `f=1055–1088`)

## 2. Technical Conformance

| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` (H.264) | PASS |
| **FPS** | `30` | `30/1` | PASS |
| **Total Frames** | `1588` | `1588` | PASS |
| **Duration (s)** | `52.93s` (batas <= 60s) | `52.933333s` video / `53.000000s` container (AAC stereo 48 kHz, <= 60s) | PASS |
| **Shared Kit Check** | `KIT CHECK: PASS` | `KIT CHECK: PASS` (`sync-motion-kit.mjs check`) | PASS |

## 3. Audio-Visual Synchronization, Camera, 3D POV & Loudness
- **Audio Overlap / Cutoff:** Tidak terdeteksi pemotongan bicara. Kata terakhir `"relnya"` berakhir pada `51.2625 s` (frame 1538), trek MP3 selesai di `52.104 s` (frame 1564), dan video berakhir di frame 1588 (`52.93 s`), menyisakan 24 frame ruang napas pada gambar payoff senja.
- **Narration over Bed (speech band 300–3500 Hz, terukur via `ffmpeg volumedetect`, bukan didengar telinga):**
  - Campuran (`out/render-raw.mp4`, 0–51 s): `mean_volume: -23.9 dB` (`max_volume: -2.3 dB`)
  - Narasi tunggal (`public/audio/narration.mp3`, 0–51 s): `mean_volume: -24.3 dB` (`max_volume: -2.3 dB`)
  - Estimasi bed + SFX: `-34.5 dB` -> narasi berada **+10.2 dB** di atas bed (target `>= 5 dB`: **PASS**).
- **Sound Contract (`channel-defaults.json`):** Musik bed `0.2`, 28 cue SFX pada 52,93 detik (~1,89 dtk/cue, memenuhi target `secondsPerCue: 2`), seluruh volume cue berada dalam rentang `loop`/`movement`/`accent`. Catatan jujur: pemutaran audio belum didengarkan langsung oleh telinga manusia.
- **Captions:** Menggunakan `NarrationCaptions` dari `src/kit/` dengan timing per kata `public/audio/narration-words.json` (`edge-tts-word-boundary`, 126 kata), penggantian angka `66 meter`, `1893`, `202 meter`, `4 pilar`, `1954`, `130 tahun`, `2021`, posisi `y = 1344` di dalam safe zone (`bottom >= 320px`).
- **Caption sync vs STT (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2)** — `STT alignment failed: whisper failed: faster-whisper is not installed for this Python` pada host Windows ini (aturan mesin ini juga melarang panggilan ElevenLabs). Oleh karena itu caption sync STT **tidak ditandai PASS**; timing kata berasal langsung dari `WordBoundary` Edge-TTS dan perlu didengar sekilas oleh pemilik sebelum unggah.
- **Camera plan (`check-camera-plan.mjs`, `staging: pov-3d`):** **PASS** (`errors: []`, `peakAimSpeed: 7.8`, `peakAccentSpeed: 5.5`, `peakZoomPercent: 1.2`, `TextureProvider` aktif di `src/pov/engine.tsx`, seluruh 12 shot lolos batas pitch `<= 70°` dan minimal 2 perubahan tinggi/sudut/jarak di tiap potong).
- **Render motion (`check-render-motion.mjs`):** **PASS (0 errors)** (`frames: 1588`, `cuts: 15`, `longestFrozenSeconds: 0`). Sebelas frame masuk daftar `inspect` dan seluruh strip diperiksa:
  - `84`, `414`, `630`, `848`, `997`, `1088`, `1418`: 7 potongan shot `pov-3d` terencana (bukan cacat; `plannedJumps` hanya membaca `cameraKeys` non-kosong).
  - `jumps/frame-47.png`: `lightBeat` `sweep` hangat terencana saat kereta melintas di atas kepala pada kata `"jurang"` (bukan cacat).
  - `jumps/frame-1156.png`: `lightBeat` `sweep` emas-biru terencana saat busur penguat `1954` mengunci pada kata `"lengkung"` (bukan cacat).
  - `jumps/frame-1272.png`: ujung sapuan transisi `light-leak` emas dari S04 ke S05a + pergerakan bogie kereta di atas portal (bukan cacat).
  - `jumps/frame-1055.png` (temuan minor di `S04c`, `f=1055–1088`): saat kamera maju melewati tepi segmen papan dek kayu 8 m (`z = -16..-8`), tepi papan dekat kamera keluar di belakang *near plane* sehingga memperlihatkan sekilas puncak pilar besi di bawah lantai. Dicatat terbuka untuk tinjauan pemilik.
  - Catatan jujur: pemutaran video penuh belum ditonton langsung.
- **3D POV Audit (`4b1`):**
  1. Figur pengendara motor duduk di jok motor memakai `sitFor(0.76)` dan pejalan kaki berdiri mantap di dek kayu (tidak ada figur tenggelam atau melayang). **PASS**.
  2. Seluruh 12 shot memakai sudut 3/4 dengan pitch aman (`-39°` sampai `+21°`, `<= 70°`); figur tampil dari belakang (`S01a`, `S05a` awal) dan berputar halus menghadap depan lewat `faceTurn` 16 frame (`S05a`). **PASS**.
  3. Seluruh peta, angka, dan rambu di ruang 3D (`TASIKMALAYA - CIAMIS`, `1893`, `BH 1290 · JABAR`, `>130 TAHUN AKTIF`, `SEJAK 2021 · KHUSUS MOTOR & PEJALAN KAKI`) dipetakan rata ke permukaannya lewat `cardAffine` berskala piksel nyata tanpa terbalik, melar, atau meluber. **PASS**.
  4. Perbandingan `final-0355.png` vs `final-0365.png` (selang 10 frame) dan `no-texture-365.png` memastikan tekstur `TexOver` (`texTf` pada kayu meja, dinding plester, tenda kain, batu tebing) aktif dan terkunci pada permukaannya tanpa meluncur. **PASS**.
  5. Langit siang pada `S01`–`S02` memakai `daySky` bergradien dengan pendar matahari dan awan bergeser. **PASS**.
  6. Setelah perbaikan pre-render (menggeser tiang kanopi gardu di `S02a`, menempatkan platform tebing `S04b` di layer ground, serta memasukkan rambu `S05a` ke `z = -96.5`), tidak ada dinding/tiang di depan subjek maupun properti penting terpotong tepi frame. **PASS** (dengan catatan minor segmen dek kayu `S04c` `f=1055` di atas).
- **Loudness (`master-audio.mjs --check`):** **PASS** (`integratedLufs: -14`, target `-14 ± 1 LUFS`; `truePeakDb: -2.3`, batas `<= -1.0 dB`; `errors: []`).

## 4. Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** `CoverBadge` `THE ARCHITALES` dan judul 2 baris `"Jembatan Dua Tingkat Cirahong"` (`titleSize: 64`) terbaca tajam 100% di dalam kotak aman `safe-area-1080x1920.png` dan crop 3:4 (`y 240–1680`), berlatar lorong rangka baja dengan kereta di atas dan pengendara motor di kolongnya. **PASS**.
- **Who-is-who & karakter:** Tidak ada tokoh sejarah bernama atau wajah karikatur. Dua figur masa kini tanpa wajah (`Person` rig `src/art/Kit.tsx` via `src/pov/person.tsx`, pakaian kasual modern polos) berdiri konsisten sebagai pembanding skala lorong dan ketinggian `66 m` tanpa wajah tak sengaja. **PASS**.

## 5. Skill Process Audit

| Skill | Invoked for this video | Notes |
| :--- | :--- | :--- |
| `motion-voice-production` | Ya | Edge-TTS `id-ID-ArdiNeural` (`+0%`), `WordBoundary`, `audio-manifest.json` |
| `motion-asset-production` | Ya | `asset-manifest.json` + komponen 3D SVG token-driven di `src/pov/` |
| `motion-production-planning` | Ya | `scripts/build-spec.mjs` -> `.motion/production-spec.json` (`staging: pov-3d`) |
| `motion-remotion-bridge` | Ya | `sync-motion-kit` (`KIT CHECK: PASS`), `pov/engine.tsx`, `pov/person.tsx`, `Cinema`, `TextureProvider`, `TransitionSeries` |
| `remotion-best-practices` | Ya | Dibaca sebelum menulis kode |
| `remotion-markup` | Ya | Dibaca sebelum menulis kode; pure frame-driven `interpolate`/`Easing`, tanpa CSS animation |
| `remotion-captions` | Ya | Dibaca sebelum menulis kode; `wordsToCaptions` + `NarrationCaptions` |
| `remotion-render` | Ya | Render MP4 + export `out/cover.png` & QA stills |
| `motion-video-qa` | Ya | Audit teknis, loudness, render motion, SNR, audit 3D POV `4b1`, dan inspeksi visual still dari MP4 final |
| `motion-upload-copy` | Ya | Dijalankan setelah QA visual lulus (membaca `no-ai-tells.md` & `platform-limits.md`) |

## 6. Visual Inspection of Key Stills (Final MP4 + Safe-Area Overlay)

Enam temuan visual dari inspeksi pre-check 12 shot telah diperbaiki sebelum render final `out/jembatan-cirahong.mp4`:
1. **Diperbaiki (`CirahongValley.tsx`):** memindahkan tiang kanopi gardu (`canopy-post-1`) dari `x=2.1` ke `x=4.45` sehingga kamera `S02a` melihat 100% meja peta tanpa terhalang tiang, serta memindahkan `south-approach-road` ke layer ground.
2. **Diperbaiki (`CirahongProps.tsx`):** menambahkan `cardAffine` berskala piksel nyata agar seluruh teks pada peta Jawa Barat (`1893`, `BH 1290 · JABAR`), plakat gerbang `>130 TAHUN AKTIF`, dan rambu `SEJAK 2021` terbebas dari font-clamping Chromium dan 100% muat di dalam kotaknya.
3. **Diperbaiki (`CirahongCutaway.tsx`):** memindahkan permukaan platform anjungan tebing `S04b` ke layer ground sehingga meja kayu, kain taplak merah (`fabric`), dan model 3D rak besi bersilang tampil utuh di atasnya, serta menaikkan tanda silang merah `S03a` bebas dari badan kereta.
4. **Diperbaiki (`S01HookKolongRel.tsx` & `S02LokasiSkala202m.tsx`):** menaikkan posisi pill mistar `66 m` jauh di atas pita caption dan menyesuaikan titik ukur `202 m · Sungai Citanduy` agar 100% berada di depan bidang kamera `S02b`.

| Frame # | Scene | Visual Checks (Contrast, Clipping, Safe Area, Esthetics) | Status |
| :--- | :--- | :--- | :--- |
| `30` (`safe-0030.png` / `out/cover.png`) | `S01_Hook_KolongRel` | `CoverBadge` `THE ARCHITALES`, judul 2 baris, lorong rangka baja, lokomotif di atas, motor di kolong, dan caption `di atas` 100% di dalam zona aman | PASS |
| `125` (`contact-sheet.png`) | `S01_Hook_KolongRel` | Kereta di dek atas, pill `KOLONG REL` dan `66 m` di atas jurang Sungai Citanduy bersih di atas pita caption `di kolong` | PASS |
| `355` vs `365` & `no-texture-365.png` (`safe-0365.png`) | `S02_Lokasi_Skala202m` | Meja kayu bertekstur, peta `TASIKMALAYA - CIAMIS`, `1893`, `BH 1290 · JABAR`, dinding plester, dan tenda kain 100% di dalam zona aman; tekstur terkunci tanpa meluncur | PASS |
| `465` (`contact-sheet.png`) | `S02_Lokasi_Skala202m` | Bentang jembatan penuh dengan mistar `202 m · Sungai Citanduy` terbaca tegas di langit atas | PASS |
| `590` & `700` (`contact-sheet.png`) | `S03_Ancaman_JurangGetaran` | Jurang gelap curam dengan jembatan bayangan dicoret X merah (`2 JEMBATAN TERPISAH`), lalu getaran & panah merah `BEBAN & GETARAN` pada gelagar | PASS |
| `815`, `920` (`safe-0920.png`), `1045`, `1185` | `S04_Rahasia_RangkaBusur` | Aliran gaya biru ke 4 pilar (`RANGKA SEGITIGA`), meja kain merah dengan model 3D `RAK BESI BERSILANG` + kartu sumber 100% di zona aman, lorong `DEK KAYU WARGA`, dan penguncian `1954 · LENGKUNG BAJA` bersama lokomotif diesel | PASS |
| `1340` (`safe-1340.png`) & `1530` | `S05_Warisan_Aktif2021` | Plakat `>130 TAHUN AKTIF` dan rambu `SEJAK 2021 · KHUSUS MOTOR & PEJALAN KAKI` bersih di zona aman bersama pejalan kaki yang berputar halus (`faceTurn`) dan motor di kolong, ditutup panorama senja emas penuh | PASS |

Contact sheet gabungan 13 frame dari MP4 final tersimpan di `out/qa-stills/contact-sheet.png`.

## 7. Final Recommendation
- **Verdict:** READY FOR OWNER REVIEW (Gate 6) — video `pov-3d` Jembatan Cirahong lolos seluruh pengecekan teknis, loudness (`-14 LUFS`, `-2.3 dBTP`), kamera `pov-3d`, kit check (`KIT CHECK: PASS`), SNR narasi (`+10.2 dB`), dan inspeksi visual still + safe-area dari MP4 final; catatan terbuka yang tersisa (STT Whisper tidak terpasang di host Windows, audio/video penuh belum didengar/ditonton langsung, serta 1 segmen dek kayu dekat kamera pada `S04c` `f=1055–1088`) dicatat jelas untuk tinjauan cepat pemilik.
