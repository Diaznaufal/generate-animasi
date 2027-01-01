# Remotion Video QA Report: Rel Kereta Bergigi Ambarawa–Bedono — Kereta Uap Pendaki Tanjakan Curam Lewat Rel Ketiga

## 1. Render Output Verification
- **Output File:** `output/the-architales/rel-bergigi-ambarawa-bedono/out/rel-bergigi-ambarawa-bedono.mp4`
- **Cover Still:** `output/the-architales/rel-bergigi-ambarawa-bedono/out/cover.png` (frame 30, 00:01)
- **Before/After Texture Still:** `output/the-architales/rel-bergigi-ambarawa-bedono/out/qa-stills/notex-0030.png` (`{"texture":false}`)
- **File Exists & Size:** 80.0 MB (83,923,288 bytes > 0)
- **Status:** PASS (dengan catatan terbuka: STT Whisper tidak terpasang pada Python host Windows ini, timing kata diselaraskan dari `SentenceBoundary` Edge-TTS dan 13 jeda diam `ffmpeg silencedetect`, serta pemutaran audio/video penuh belum didengar atau ditonton langsung)

## 2. Technical Conformance

| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` (H.264) | PASS |
| **FPS** | `30` | `30/1` | PASS |
| **Total Frames** | `1247` | `1247` | PASS |
| **Duration (s)** | `41.57s` (batas <= 60s) | `41.566667s` video / `41.600000s` container (AAC stereo 48 kHz, <= 60s) | PASS |
| **Shared Kit Check** | `KIT CHECK: PASS` | `KIT CHECK: PASS` (`sync-motion-kit.mjs check`) | PASS |
| **Render FX Check** | `RENDER FX CHECK: PASS` | `RENDER FX CHECK: PASS (the-architales / pov-3d)` (`render-fx.mjs --check`) | PASS |

## 3. Audio-Visual Synchronization, Camera, 3D POV & Loudness
- **Audio Overlap / Cutoff:** Tidak terdeteksi pemotongan bicara. Kata terakhir `"ini?"` berakhir pada `40.766 s` (frame 1223), trek MP3 selesai di `40.77 s` (frame 1223), dan video berakhir di frame 1247 (`41.57 s`), menyisakan 24 frame (`0.80 s`) ruang napas pada gambar payoff senja pegunungan Ambarawa–Bedono.
- **Pause Anchoring Check (`ffmpeg silencedetect -35 dB, 0.14 s` vs `narration-words.json`):** `13` jeda terdeteksi (9 jeda antar-kalimat + 4 jeda koma), `14` segmen bicara nyata diselaraskan penuh ke 124 kata dengan bobot suku kata, `0` kata jatuh di dalam jeda diam.
- **Narration over Bed (speech band 300–3500 Hz, terukur via `ffmpeg volumedetect`, bukan didengar telinga):**
  - Campuran (`out/render-raw.mp4`, 0–40 s): `mean_volume: -23.4 dB` (`max_volume: -2.8 dB`)
  - Narasi tunggal (`public/audio/narration.mp3`, 0–40 s): `mean_volume: -23.9 dB` (`max_volume: -2.8 dB`)
  - Estimasi bed + SFX: `-33.0 dB` -> narasi berada **+9.1 dB** di atas bed (target `>= 5 dB`: **PASS**).
- **Sound Contract (`channel-defaults.json`):** Musik bed `0.2`, 28 cue SFX pada 41,57 detik (~1,48 dtk/cue, melampaui target `secondsPerCue: 2`), seluruh volume cue berada dalam rentang `loop`/`movement`/`accent`. Catatan jujur: pemutaran audio belum didengarkan langsung oleh telinga manusia.
- **Captions:** Menggunakan `NarrationCaptions` dari `src/kit/` dengan timing per kata `public/audio/narration-words.json` (`edge-tts-sentence-boundary-pause-aligned`, 124 kata), penggantian angka `31 ton`, `1905`, `200 meter`, `6,5%`, `2 silinder`, `120 tahun`, `2 lokomotif`, posisi `y = 1344` di dalam safe zone (`bottom >= 320px`).
- **Caption sync vs STT (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2)** — `STT alignment failed: whisper could not start: spawnSync python3 EACCES` dan paket `faster-whisper` tidak terpasang pada Python host Windows ini (aturan mesin ini juga melarang panggilan ElevenLabs). Oleh karena itu caption sync STT **tidak ditandai PASS**; timing kata diselaraskan ke 14 segmen bicara nyata via `ffmpeg silencedetect` dengan `0` kata dalam jeda, dan perlu didengar sekilas oleh pemilik sebelum unggah.
- **Camera plan (`check-camera-plan.mjs`, `staging: pov-3d`):** **PASS** (`errors: []`, `peakAimSpeed: 0.1`, `peakAccentSpeed: 5.4`, `peakZoomPercent: 2.8`, `TextureProvider` aktif di `src/pov/engine.tsx`, seluruh 12 shot lolos batas pitch `<= 70°` dan minimal 2 perubahan tinggi/sudut/jarak di tiap potong).
- **Render motion (`check-render-motion.mjs`):** **PASS (0 errors)** (`frames: 1247`, `cuts: 11`, `longestFrozenSeconds: 0`). Sembilan frame masuk daftar `inspect` dan seluruh strip diperiksa:
  - `80`, `335`, `528`, `718`, `820`, `932`, `1169`: 7 potongan shot `pov-3d` terencana (`S01b`, `S02b`, `S03b`, `S04b`, `S04c`, `S04d`, `S05b`, bukan cacat).
  - `jumps/frame-92.png`: `lightBeat` `sweep` cahaya emas terencana di `S01b` (bukan cacat).
  - `jumps/frame-949.png`: `lightBeat` `sweep` cahaya biru terencana pada kata `"menahan"` di `S04d` (bukan cacat).
  - Cacat z-sort taplak meja pada frame 176 (`S02a`) yang tertangkap pada render pertama sudah diperbaiki secara deterministik (`d_desk - 0.04` untuk taplak dan `d_desk - 0.12` untuk peta/gir) dan terkonfirmasi **hilang total** pada render final (diverifikasi ulang lewat `final-0160.png` dan `final-0675.png`). Catatan jujur: pemutaran video penuh belum ditonton langsung.
- **3D POV Audit (`4b1`):**
  1. Figur petugas jalur modern (`S01a`) dan wisatawan peron modern (`S05a`) berdiri mantap dengan bayangan kontak `feetShadow` (tidak tenggelam atau melayang). **PASS**.
  2. Seluruh 12 shot memakai sudut 3/4 dengan pitch aman (`-25°` sampai `+8°`, `<= 70°`); figur `S01a` dan `S05a` berputar halus lewat `faceTurn` >= 16 frame. **PASS**.
  3. Peta Jawa Tengah `AMBARAWA - BEDONO · KAB. SEMARANG / 1 FEB 1905` (`S02a`), peraga `GIR & RANTAI SEPEDA · MENGUNCI` (`S04a`), kartu sumber `KAI Heritage; Kemenhub; PWI; Kompas` (`S04d`), dan seluruh papan dunia dipetakan rata ke permukaan 3D lewat `affineTo` dengan rasio aspek presisi tanpa teks terbalik, melar, atau terpotong. **PASS**.
  4. Perbandingan `final-0240.png` vs `final-0250.png` (selang 10 frame) dan `notex-0030.png` memastikan tekstur `TexOver` (`texTf` pada dinding plaster, batu ballast, bantalan kayu, meja, kain, dan lereng rumput) aktif dan terkunci pada permukaan 3D tanpa meluncur. **PASS**.
  5. Langit siang pada `S01a`, `S01b`, dan `S02b` memakai `daySky` bergradien dengan pendar matahari dan awan bergeser. **PASS**.
  6. Setelah perbaikan proporsi `worldBoard`, orientasi tegak peta & gir sepeda, penggantian `GrassTuft` berbatang vertikal menjadi semak `Foliage` rendah, penyesuaian posisi papan `31 TON`, `6,5% (65‰)`, `SELIP!`, `MEROSOT`, `4 SILINDER · 2 RODA GIGI`, `>120 TAHUN`, kanopi peron `S05a`, dan urutan z-sort taplak meja `S02a`/`S04a`, tidak ada objek menghalangi subjek maupun teks tumpang tindih atau terpotong tepi frame. **PASS**.
- **Loudness (`master-audio.mjs --check`):** **PASS** (`integratedLufs: -14.1`, target `-14 ± 1 LUFS`; `truePeakDb: -2.5`, batas `<= -1.0 dB`; `errors: []`).

## 4. Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** `CoverBadge` `THE ARCHITALES` dan judul 1 baris `"Rel Bergigi Ambarawa"` (`titleSize: 58`) terbaca tajam 100% di dalam crop 3:4 (`y 240–1680`), berlatar lereng pegunungan Ambarawa, lokomotif uap `B25` (`31 TON`) mendaki rel ketiga bergigi, dan figur petugas jalur di bawah langit `daySky`. **PASS**.
- **Who-is-who & karakter:** Tidak ada tokoh sejarah bernama yang digambar wajahnya dan tidak ada figur manusia pada kilas balik 1905 maupun bedah mesin (`S02`, `S03`, `S04`). Dua figur modern tanpa wajah (`Petugas Jalur` di `S01a` dan `Wisatawan Peron` di `S05a`, memakai `Person` rig `src/art/Kit.tsx` via `src/pov/person.tsx`) berdiri konsisten sebagai pembanding skala tanpa wajah tak sengaja. **PASS**.

## 5. Skill Process Audit

| Skill | Invoked for this video | Notes |
| :--- | :--- | :--- |
| `motion-voice-production` | Ya | Edge-TTS `id-ID-ArdiNeural` (`+0%`), per-sentence `SentenceBoundary` + kalibrasi 14 segmen `silencedetect`, `audio-manifest.json` |
| `motion-asset-production` | Ya | `asset-manifest.json` + komponen 3D SVG token-driven di `src/pov/` |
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
| `30` (`safe-0030.png` / `out/cover.png`) | `S01_Hook_LokomotifMendaki` | `CoverBadge` `THE ARCHITALES`, judul `Rel Bergigi Ambarawa`, lokomotif uap `B25`, papan `31 TON`, petugas jalur, dan caption `31 ton` 100% di dalam zona aman | PASS |
| `110` (`final-0110.png`) | `S01_Hook_LokomotifMendaki` | Rel ketiga bergigi berkilau di tengah bantalan kayu dan papan `REL KETIGA BERGIGI` utuh di zona aman | PASS |
| `160`, `240`, `250` (`final-0160.png`, `safe-0240.png`, `final-0250.png`) | `S02_Lokasi_AmbarawaBedono1905` | Peta `AMBARAWA - BEDONO · KAB. SEMARANG` dan `1 FEB 1905` tegak rapi di atas taplak meja sejak awal shot (z-sort bersih), tekstur terkunci tanpa meluncur, dan caption 100% di zona aman | PASS |
| `400` (`final-0400.png`) | `S02_Lokasi_AmbarawaBedono1905` | Tiga papan elevasi `+474 mdpl`, `6,5% (65‰)`, `+711 mdpl` membentuk tangga naik bersih bebas pohon | PASS |
| `490` & `600` (`safe-0490.png`, `final-0600.png`) | `S03_Ancaman_RodaSelipLereng` | Papan `SELIP!` dengan percikan bloom emas di roda besi, lalu papan `MEROSOT` + panah merah gravitasi tegas di lereng gelap, 100% di zona aman | PASS |
| `675`, `690`, `770`, `875`, `955` (`final-0675.png`, `safe-0875.png`, `safe-0955.png`) | `S04_Rahasia_RelTanggaRiggenbach` | Peraga `GIR & RANTAI SEPEDA · MENGUNCI` bersih di atas taplak sejak awal shot, `REL TANGGA BAJA`, irisan kolong `4 SILINDER · 2 RODA GIGI` berpendar emas mengait rel, serta `TAHAN LAJU` + `SUMBER FAKTA` 100% di zona aman | PASS |
| `1070` (`safe-1070.png`) & `1210` (`contact-sheet.png`) | `S05_Warisan_KeretaWisataAmbarawa` | Wisatawan peron utuh, papan `>120 TAHUN / B25 02 & B25 03` bebas kanopi, ditutup tarik mundur senja emas `AMBARAWA - BEDONO` yang tenang dan penuh | PASS |

Contact sheet gabungan 12 frame dari MP4 final tersimpan di `out/qa-stills/contact-sheet.png`.

## 7. Final Recommendation
- **Verdict:** READY FOR OWNER REVIEW (Gate 6) — video `pov-3d` Rel Kereta Bergigi Ambarawa–Bedono lolos seluruh pengecekan teknis, loudness (`-14.1 LUFS`, `-2.5 dBTP`), kamera `pov-3d`, kit check (`KIT CHECK: PASS`), render-fx (`PASS`), render motion (`0` error, `0` lompatan tak terencana setelah perbaikan z-sort taplak meja), SNR narasi (`+9.1 dB`), pause check (`0` drift jeda), dan inspeksi visual still + safe-area dari MP4 final; catatan terbuka yang tersisa (STT Whisper tidak terpasang di host Windows dan pemutaran audio/video penuh belum didengar/ditonton langsung) dicatat jujur untuk tinjauan cepat pemilik.
