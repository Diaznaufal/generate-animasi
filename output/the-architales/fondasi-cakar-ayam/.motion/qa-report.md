# Remotion Video QA Report: Fondasi Cakar Ayam Prof. Sedyatmo — Pipa Pendek Penopang Landasan Pesawat di Atas Rawa

## 1. Render Output Verification
- **Output File:** `output/the-architales/fondasi-cakar-ayam/out/fondasi-cakar-ayam.mp4`
- **Cover Still:** `output/the-architales/fondasi-cakar-ayam/out/cover.png` (frame 30, 00:01)
- **Before/After Texture Still:** `output/the-architales/fondasi-cakar-ayam/out/qa-stills/no-texture-300.png` (`{"texture":false}`)
- **File Exists & Size:** 72.5 MB (76,011,387 bytes > 0)
- **Status:** PASS (dengan catatan terbuka: STT Whisper tidak terpasang pada Python host Windows, dan pemutaran audio/video penuh belum didengar atau ditonton langsung)

## 2. Technical Conformance

| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` (H.264) | PASS |
| **FPS** | `30` | `30/1` | PASS |
| **Total Frames** | `1603` | `1603` | PASS |
| **Duration (s)** | `53.43s` (batas <= 60s) | `53.433333s` video / `53.500000s` container (AAC stereo 48 kHz, <= 60s) | PASS |
| **Shared Kit Check** | `KIT CHECK: PASS` | `KIT CHECK: PASS` (`sync-motion-kit.mjs check`) | PASS |

## 3. Audio-Visual Synchronization, Camera, 3D POV & Loudness
- **Audio Overlap / Cutoff:** Tidak terdeteksi pemotongan bicara. Kata terakhir `"dibedah"` berakhir pada `51.7875 s` (frame 1554), trek MP3 selesai di `52.632 s` (frame 1579), dan video berakhir di frame 1603 (`53.43 s`), menyisakan 24 frame ruang napas pada gambar payoff senja emas Tol Prof. Sedyatmo.
- **Narration over Bed (speech band 300–3500 Hz, terukur via `ffmpeg volumedetect`, bukan didengar telinga):**
  - Campuran (`out/render-raw.mp4`, 0–52 s): `mean_volume: -23.9 dB` (`max_volume: -1.9 dB`)
  - Narasi tunggal (`public/audio/narration.mp3`, 0–52 s): `mean_volume: -24.3 dB` (`max_volume: -1.9 dB`)
  - Estimasi bed + SFX: `-34.5 dB` -> narasi berada **+10.2 dB** di atas bed (target `>= 5 dB`: **PASS**).
- **Sound Contract (`channel-defaults.json`):** Musik bed `0.2`, 28 cue SFX pada 53,43 detik (~1,91 dtk/cue, memenuhi target `secondsPerCue: 2`), seluruh volume cue berada dalam rentang `loop`/`movement`/`accent`. Catatan jujur: pemutaran audio belum didengarkan langsung oleh telinga manusia.
- **Captions:** Menggunakan `NarrationCaptions` dari `src/kit/` dengan timing per kata `public/audio/narration-words.json` (`edge-tts-word-boundary`, 125 kata), penggantian angka `2 meter`, `1961`, `7 menara`, `5 menara`, `10–20 cm`, `1,2 meter`, posisi `y = 1344` di dalam safe zone (`bottom >= 320px`).
- **Caption sync vs STT (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 1)** — `STT alignment failed: whisper failed: faster-whisper is not installed for this Python` pada host Windows ini (aturan mesin ini juga melarang panggilan ElevenLabs). Oleh karena itu caption sync STT **tidak ditandai PASS**; timing kata berasal langsung dari `WordBoundary` Edge-TTS dan perlu didengar sekilas oleh pemilik sebelum unggah.
- **Camera plan (`check-camera-plan.mjs`, `staging: pov-3d`):** **PASS** (`errors: []`, `peakAimSpeed: 0.3`, `peakAccentSpeed: 2.4`, `peakZoomPercent: 1.5`, `TextureProvider` aktif di `src/pov/engine.tsx`, seluruh 12 shot lolos batas pitch `<= 70°` dan minimal 2 perubahan tinggi/sudut/jarak di tiap potong).
- **Render motion (`check-render-motion.mjs`):** **PASS (0 errors)** (`frames: 1603`, `cuts: 16`, `longestFrozenSeconds: 0`). Sembilan frame masuk daftar `inspect` dan seluruh strip diperiksa:
  - `95`, `379`, `596`, `874`, `1045`, `1123`, `1366`: 7 potongan shot `pov-3d` terencana (`S01b`, `S02b`, `S03b`, `S04b`, `S04c`, `S04d`, `S05b`, bukan cacat).
  - `jumps/frame-106.png`: `lightBeat` `sweep` cahaya biru muda terencana saat menyorot irisan pipa 2 meter di `S01b` (bukan cacat).
  - `jumps/frame-1135.png`: `lightBeat` `sweep` emas-biru terencana saat barisan pipa Cakar Ayam mengunci beban pada kata `"mengunci"` di `S04d` (bukan cacat).
  - Tidak ada lompatan figur atau properti tak terencana. Catatan jujur: pemutaran video penuh belum ditonton langsung.
- **3D POV Audit (`4b1`):**
  1. Figur teknisi landasan modern (`S01a`, `S05a`) berdiri mantap di aspal landasan dengan bayangan kontak `feetShadow` dan helm kuning tepat di atas kepala (tidak tenggelam atau melayang). **PASS**.
  2. Seluruh 12 shot memakai sudut 3/4 dengan pitch aman (`-24°` sampai `+10°`, `<= 70°`); teknisi `S05a` berputar halus lewat `faceTurn` 16 frame. **PASS**.
  3. Peta `TELUK JAKARTA / ANCOL, JAKARTA UTARA` dan seluruh plakat dunia (`Prof. Dr. Ir. Sedyatmo`, `SUMBER TEKNIK · UGM · ITB · Unila · Pemda DIY`, `TOL PROF. SEDYATMO`) dipetakan rata ke permukaan 3D lewat `affineTo` dengan skala rasio aspek tepat tanpa teks meluber. **PASS**.
  4. Perbandingan `final-0300.png` vs `final-0310.png` (selang 10 frame) dan `no-texture-300.png` memastikan tekstur `TexOver` (`texTf` pada kayu meja, kain taplak merah, dinding plester, lantai beton, aspal landasan, lumpur) aktif dan terkunci pada permukaan 3D tanpa meluncur. **PASS**.
  5. Langit siang pada `S01a`, jendela `S02a`, dan `S02b` memakai `daySky` bergradien dengan pendar matahari dan awan bergeser. **PASS**.
  6. Setelah perbaikan pre-render (skala rasio aspek `affinePanel`, urutan kedalaman peta & kaki meja `S02a`/`S04c`, posisi helm kuning di `RIG.head -586`, penggantian `GrassTuft` vertikal dengan semak `Foliage` rendah, penambahan 5 siluet merah `S03b`, serta pemindahan chip `S01b` dan `S05a`), tidak ada objek yang menghalangi subjek maupun teks yang terpotong tepi frame. **PASS**.
- **Loudness (`master-audio.mjs --check`):** **PASS** (`integratedLufs: -13.9`, target `-14 ± 1 LUFS`; `truePeakDb: -2.6`, batas `<= -1.0 dB`; `errors: []`).

## 4. Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** `CoverBadge` `THE ARCHITALES` dan judul 1 baris `"Fondasi Cakar Ayam"` (`titleSize: 64`) terbaca tajam 100% di dalam kotak aman `safe-area-1080x1920.png` dan crop 3:4 (`y 240–1680`), berlatar landasan pacu Bandara Soekarno-Hatta, pesawat berbadan lebar, dan teknisi berhelm kuning di bawah langit `daySky`. **PASS**.
- **Who-is-who & karakter:** Tidak ada wajah karikatur tokoh nyata (Prof. Dr. Ir. Sedyatmo dikenali lewat kartu nama di ruang gambar `S02a`). Satu figur teknisi landasan modern tanpa wajah (`Person` rig `src/art/Kit.tsx` via `src/pov/person.tsx`, helm pengaman kuning) berdiri konsisten sebagai pembanding skala pesawat di `S01a` dan `S05a` tanpa wajah tak sengaja. **PASS**.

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

Sembilan temuan visual dari inspeksi pre-check 12 shot telah diperbaiki sebelum render final `out/fondasi-cakar-ayam.mp4`:
1. **Diperbaiki (`CakarAyamProps.tsx`):** menambahkan `viewW`/`viewH` pada `affinePanel` agar `worldPlaque`, `jakartaAncolMapQuad`, dan `sourceCardQuad` memiliki rasio aspek tepat tanpa peregangan teks horizontal.
2. **Diperbaiki (`CakarAyamWorlds.tsx`):** mengatur urutan kedalaman `addDraftingBench` dan `mapNode` (`S02a`) agar peta Jakarta Utara–Ancol tampil penuh di atas papan meja kayu dan kaki meja tidak menembus kain taplak merah.
3. **Diperbaiki (`CakarAyamWorlds.tsx`):** memindahkan helm kuning teknisi ke koordinat `RIG.head (-586)` agar pas di atas kepala pada `S01a` dan `S05a`.
4. **Diperbaiki (`CakarAyamWorlds.tsx`):** mengganti rumpun rumput tinggi pada `S02b`, `S03a`, dan `S05b` dengan semak `Foliage` rendah, menambah 5 siluet merah menara tersisa di `S03b`, memperbaiki transparansi bak lumpur `S04c`, serta memindahkan label `S01b` dan `S05a` ke `screenChip` ber-padding lebar.

| Frame # | Scene | Visual Checks (Contrast, Clipping, Safe Area, Esthetics) | Status |
| :--- | :--- | :--- | :--- |
| `30` (`safe-0030.png` / `out/cover.png`) | `S01_Hook_LandasanRawa` | `CoverBadge` `THE ARCHITALES`, judul `Fondasi Cakar Ayam`, pesawat, teknisi berhelm kuning, dan caption `Cengkareng` 100% di dalam zona aman | PASS |
| `145` (`contact-sheet.png`) | `S01_Hook_LandasanRawa` | Irisan pelat beton tipis & pipa pendek `2 meter` di lumpur gelap dengan chip `PELAT TIPIS & PIPA 2 M` terbaca jelas | PASS |
| `300` vs `310` & `no-texture-300.png` (`safe-0300.png`) | `S02_Lokasi_Ancol1961` | Meja kayu bertekstur, kain merah, peta `TELUK JAKARTA / ANCOL, JAKARTA UTARA / Cengkareng / Senayan`, plakat `Prof. Dr. Ir. Sedyatmo`, dan caption `di kawasan` terbaca rapi di dalam zona aman; tekstur terkunci tanpa meluncur | PASS |
| `460` (`contact-sheet.png`) | `S02_Lokasi_Ancol1961` | Tujuh menara rangka baja listrik di rawa Ancol 1961 dengan semak rendah dan chip `1961 · 7 MENARA LISTRIK` | PASS |
| `560` & `710` (`contact-sheet.png`) | `S03_Ancaman_RawaAmbles` | Menara miring di lumpur lunak (`TANAH RAWA LUNAK`), lalu irisan fondasi ambles dengan 5 siluet merah menara tersisa (`5 MENARA TERSISA`) terbaca tajam | PASS |
| `830`, `960`, `1085` (`safe-1085.png`), `1165` | `S04_Rahasia_AkarKelapaPipa` | Pohon kelapa berakar serabut (`AKAR POHON KELAPA`), dimensi `10–20 cm` & `1,2 meter`, meja peraga `TEKANAN TANAH PASIF` + kartu sumber `UGM · ITB · Unila · Pemda DIY` 100% di zona aman, serta penguncian grid penuh `PELAT TETAP KAKU` | PASS |
| `1315` (`safe-1315.png`) & `1530` (`safe-1530.png`) | `S05_Warisan_SoettaTolSedyatmo` | Teknisi berputar halus di landasan senja dengan chip `BANDARA SOEKARNO-HATTA` (seluruh teks di dalam zona aman; ujung kanan kotak chip tipis menyentuh batas kanan zona merah), ditutup gerbang hijau `TOL PROF. SEDYATMO` 100% di zona aman | PASS |

Contact sheet gabungan 12 frame dari MP4 final tersimpan di `out/qa-stills/contact-sheet.png`.

## 7. Final Recommendation
- **Verdict:** READY FOR OWNER REVIEW (Gate 6) — video `pov-3d` Fondasi Cakar Ayam Prof. Sedyatmo lolos seluruh pengecekan teknis, loudness (`-13.9 LUFS`, `-2.6 dBTP`), kamera `pov-3d`, kit check (`KIT CHECK: PASS`), render motion (`0` error, `0` lompatan tak terencana), SNR narasi (`+10.2 dB`), dan inspeksi visual still + safe-area dari MP4 final; catatan terbuka yang tersisa (STT Whisper tidak terpasang di host Windows dan audio/video penuh belum didengar/ditonton langsung) dicatat jelas untuk tinjauan cepat pemilik.
