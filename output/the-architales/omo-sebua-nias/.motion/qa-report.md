# Remotion Video QA Report: Omo Sebua Nias — Rumah Kayu Tanpa Paku Penahan Gempa

## 1. Render Output Verification
- **Output File:** `output/the-architales/omo-sebua-nias/out/omo-sebua-nias.mp4`
- **Cover Still:** `output/the-architales/omo-sebua-nias/out/cover.png` (frame 30, 1080×1920 PNG)
- **File Exists & Size:** 79,30 MB (79.299.857 byte; > 0 byte)
- **Render Duration:** 938,9 detik (~15 menit 38,9 detik) pada 4 core / 16 GB RAM tanpa GPU khusus (`--concurrency=2`, 1.899 frame, ~2,02 fps); total termasuk `cover.png`: 949 detik
- **Status:** DEFECTS IDENTIFIED (lihat Bagian 5 & 6 — semua cek teknis inti lulus, terdapat 1 temuan safe-area minor pada kartu kanan S07, 1 temuan flicker langkah jendela S04, dan 1 cek STT yang tidak dapat dijalankan karena `faster-whisper` tidak terpasang)

## 2. Technical Conformance

| Metric | Expected (`production-spec.json`) | Actual (`out/omo-sebua-nias.mp4`) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` (`h264`) | PASS |
| **FPS** | `30` | `30/1` (`30` fps) | PASS |
| **Total Frames** | `1899` | `1899` (stream video `v:0`) | PASS |
| **Video Stream Duration (s)** | `63.300s` | `63.300000s` (`v:0`, selisih `0.000s`) | PASS |
| **Container Format Duration (s)** | `63.300s` (±0.05s) | `63.400000s` (`+0.100s` priming AAC 48 kHz stereo) | NOTE / MINOR |
| **Bitrate & Audio** | AAC stereo 48 kHz | `10,0 Mbps` total, `aac 48000 Hz 2 ch` | PASS |

## 3. Audio, Camera, Motion & Caption Audits

- **Audio Overlap / Cutoff:** Tidak ada pemotongan ucapan pada batas adegan; audio narasi selesai di frame `1874` (`62,47 dtk`, akhir berkas `62,618 dtk` / frame `1879`) dengan buffer visual 20 frame hingga frame `1899`. Catatan: pemutaran audio tidak didengarkan langsung oleh telinga manusia.
- **Sound Default Comparison (`channel-defaults.json`):** Musik bed `volume: 0.2` (sesuai target `0.2`), 35 cue SFX pada 62,618 dtk = `1,79 dtk/cue` (memenuhi target `<= 2 dtk/cue`), seluruh volume cue berada di dalam rentang `loop` (0,03–0,11), `movement` (0,13–0,19), dan `accent` (0,24–0,36).
- **Narration Over the Bed (terukur di pita suara 300–3500 Hz, bukan didengarkan):**
  - Hook `0–7 dtk`: mix `-24,1 dB`, narasi `-24,4 dB`, estimasi bed `-35,86 dB` -> narasi **`+11,46 dB`** di atas bed (target `>= +5 dB`) — **PASS**
  - Gempa `24–34 dtk`: mix `-24,9 dB`, narasi `-24,9 dB` -> bed tidak menaikkan daya pita ucapan (**`> +15 dB`**) — **PASS**
  - Payoff `50–62 dtk`: mix `-24,1 dB`, narasi `-24,4 dB`, estimasi bed `-35,86 dB` -> narasi **`+11,46 dB`** di atas bed (target `>= +5 dB`) — **PASS**
- **Loudness (`master-audio.mjs --check`):**
  - Integrated loudness: **`-14,2 LUFS`** (target `-14 ± 1 LUFS`)
  - True peak: **`-2,1 dBTP`** (target `<= -1 dBTP`)
  - `errors: []` — **PASS**
- **Camera, Cinema, Depth & Texture Plan (`check-camera-plan.mjs`):**
  - `keys: 40`, `moves: 15`, `secondsPerMove: 4.44` (≤ 5), `biggestPan: 320 px` (≥ 250), `peakPanSpeed: 9.9 px/frame` (≤ 120), `peakAccentSpeed: 49.4 px/frame` (≤ 240), `peakZoomPercent: 3%` (≤ 36%), `longestStillSeconds: 3.3 s` (≤ 6), `TextureProvider` terdeteksi di `src/`.
  - `errors: []` — **PASS**
- **Render Pixel Motion (`check-render-motion.mjs` pada MP4 final):**
  - `frames: 1899`, `cuts: 6`, `longestFrozenSeconds: 0`, `errors: []` — **PASS** (tanpa frame beku).
  - Daftar `inspect` (36 frame diperiksa lewat strip di `out/qa-stills/jumps/`):
    - `frame 623` (`diff 15.6`): sapuan cahaya `lightBeat` sweep + camera `snap` terencana pada S03 ("tanpa paku besi").
    - `frames 670–881` (34 frame, `diff 2.43–3.37`): kedipan jendela gedung beton pada S04 memakai langkah on/off keras (`Math.sin(frame * 0.85) > -0.2 ? 1 : 0.2`) setiap ~3,7 frame — dicatat sebagai cacat minor kehalusan visual.
    - `frame 1615` (`diff 2.23`): lencana `TANPA PAKU BESI` mengecil keluar sesuai rencana di S07.
  - Catatan: pemutaran video penuh tidak ditonton langsung.
- **Captions & Safe Area:**
  - Komposisi memakai `NarrationCaptions` dari motion-kit dengan timing `public/audio/narration-words.json` (`edge-tts-word-boundary`, 168/168 kata).
  - **Caption sample visual check (10 kata tersebar pada `start + 0,12 dtk`, `out/qa-stills/caption-sync-sheet.jpg`):** 10/10 frame menampilkan kata/penggantian angka yang tepat (`Gedung`, `ambruk`, `Bawömataluo`, `20 meter`, `28 Maret`, `ambruk`, `ehomo`, `ndriwa`, `UNESCO`, `serupa`) — **PASS (visual sample)**.
  - **Caption sync vs STT (`stt-align-words.mjs --check`):** **TIDAK TERVERIFIKASI (exit 2)** — `faster-whisper` tidak terpasang di mesin Windows ini dan `python3` mengarah ke stub Microsoft Store; tidak ditandai PASS.
  - **Safe-area overlay (`safe-area-1080x1920.png` pada `out/qa-stills/safe-area-sheet.jpg`):** Frame 30 (cover/hook), 250 (peta), dan 1155 (kolong) 100% di dalam area aman. Pada frame 1865 (S07), ~20% sisi kanan kartu `UNESCO Tentative List` (`x=765, w=400`, tepi kanan `965`) masuk ke strip merah kanan (zona tombol ikon TikTok/Reels) — **DEFECT (minor/sedang)**.
- **Cover Audit (`out/cover.png`, frame 30):**
  - `CoverBadge` `THE ARCHITALES` + judul 2 baris `"Rumah Kayu Tanpa Paku / Penahan Gempa"` terbaca jelas di dalam crop 3:4 tengah (`y 240–1680`) dan bebas zona merah — **PASS** (catatan minor: di frame 30 kamera sedang zoom 1,48x ke gedung beton kiri sehingga separuh kanan Omo Sebua terpotong tepi kanan).
- **Who-is-who & Kostum Audit:**
  - Tidak ada tokoh sejarah bernama atau wajah karikatur. Figur pembanding skala warga Nias Selatan di S03 dan S07 memakai rig faceless dengan kostum `nias-selatan-adat` (`status: rekonstruksi`, warna polos merah-kuning-hitam bersumber Museum Pusaka Nias, dilabeli `Warga Nias` di S03). Tidak ditemukan bentuk wajah tak sengaja.
- **Texture Before/After Audit (`frame-490-notex.png` vs `frame-490.png`):**
  - Tekstur `storybook-paper` (`TextureProvider`) terlihat jelas pada kayu tiang, atap rumbia, bukit, dan lantai batu; caption, badge, kartu, dan figur tetap polos — **PASS**.

## 4. Skill Process Audit

| Skill | Invoked for this video | Notes |
| :--- | :--- | :--- |
| `motion-new-video` | Ya | Pipeline Gate 1–6 berurutan dengan persetujuan user di tiap gate |
| `motion-brainstorming` | Ya | Gate 1 (`creative-brief.md`), pilih topik & staging `stage-2d` |
| `motion-scriptwriting` | Ya | Gate 2 (`script.md`), 168 kata, 5 beat, tabel fakta & sumber |
| `motion-style-direction` | Ya | Gate 3 (`style-selection.yaml`, `style-direction.md`, `style-tokens.json`, kostum `nias-selatan-adat`) |
| `motion-storyboarding` | Ya | Gate 4 (`storyboard.md`), 7 adegan, `DepthStage` & `Texture` |
| `motion-voice-production` | Ya | Edge-TTS `id-ID-ArdiNeural` (`rate +10%`), `narration.mp3`, `narration-words.json`, `audio-manifest.json` |
| `motion-production-planning` | Ya | Gate 5 (`production-spec.json`), lulus `check-camera-plan.mjs` |
| `motion-remotion-bridge` | Ya | Sync kit (`sync-motion-kit.mjs`), font, transisi kit (`iris`, `light-leak`), 7 adegan baru |
| `remotion-best-practices` | Ya | Dibaca sebelum penulisan kode Remotion |
| `remotion-markup` | Ya | Animasi murni frame-driven (`interpolate`/`Easing`), tanpa CSS animation |
| `remotion-captions` | Ya | `NarrationCaptions` + `wordsToCaptions` + 7 penggantian angka/tahun |
| `remotion-render` | Ya | Render `out/cover.png`, still QA, dan `out/omo-sebua-nias.mp4` (`--concurrency=2`) |
| `motion-video-qa` | Ya | Audit 7-poin lengkap pada MP4 final dan lembar still |
| `motion-upload-copy` | Ya | Penulisan `UPLOAD.md` setelah membaca `no-ai-tells.md` dan `platform-limits.md` |

## 5. Visual Inspection of Key Stills (dari MP4 Final: `out/qa-stills/final-sheet.jpg` & `safe-area-sheet.jpg`)

| Frame # | Scene | Visual Checks | Status |
| :--- | :--- | :--- | :--- |
| `0`, `30` | `S01_Hook` | Badge `THE ARCHITALES`, judul 2 baris kontras tinggi, beton retak jelas; Omo Sebua kanan terpotong sebagian saat zoom ke gedung beton | PASS (catatan minor crop tepi kanan) |
| `155` | `S01_Hook` | Omo Sebua tegak, lencana `TANPA PAKU BESI` bersih, kartu `Mw 8,6` sudah pudar tanpa terpotong | PASS |
| `250` | `S02_Peta_Bawomataluo` | Peta Sumatra melengkung organik, pin Nias Selatan dan kartu `Desa Bawömataluo` 100% di dalam safe area | PASS |
| `490` | `S03_Skala_OmoSebua` | Omo Sebua bertekstur kayu/rumbia, figur `Warga Nias` berkostum `nias-selatan-adat`, mistar `~20 m`, caption `20 meter` bersih | PASS |
| `760`, `940` | `S04_Ancaman_Gempa` | Kartu `28 Maret 2005`, `Lempeng Sumatra`, caption `28 Maret` terbaca; kedipan jendela on/off agak keras (`f=670–881`) dan di `f=940` caption `ambruk` menyentuh ujung panah kuning | MINOR DEFECT |
| `1155`, `1305` | `S05_Kolong_BatuUmpak` | Celah kolong memperlihatkan bukit saat `dolly-zoom`, `Tiang Ehomo` dan `Batu Umpak` tidak bertabrakan dengan caption atau kartu `ANALOGI BASE ISOLATION` | PASS |
| `1410` | `S06_Ndriwa_Pasak` | Rangka silang `Ndriwa`, pasak kayu kuning, dan caption `lentur` kontras tinggi dan terbaca jelas | PASS |
| `1660`, `1865` | `S07_Warisan_Payoff` | Cahaya emas, Omo Sebua, warga `nias-selatan-adat`, dan `serupa` bersih; tepi kanan kartu `UNESCO Tentative List` (`x=965`) masuk strip merah kanan `safe-area-1080x1920.png` | DEFECT (safe area kanan) |

## 6. Final Recommendation & Open Review Items
- **Verdict:** **DEFECTS IDENTIFIED (Perlu Keputusan User Sebelum Unggah)** — Video dapat diputar, seluruh gerbang otomatis (`tsc`, `check-camera-plan`, `master-audio`, `check-render-motion`, speech-over-bed) lulus 0 error, namun terdapat 1 cacat safe-area pada kartu kanan S07 (`UNESCO Tentative List`), 1 cacat minor kedipan jendela S04, dan cek STT Whisper belum berjalan (`exit 2`).
- **Opsi perbaikan jika user meminta re-render (~15,6 menit di mesin ini):**
  1. Geser atau tumpuk kartu `Cagar Budaya Nasional` dan `UNESCO Tentative List` di `src/scenes/S07WarisanPayoff.tsx` agar tepi kanan maksimal di `x <= 880` (bebas penuh dari strip merah kanan TikTok/Reels).
  2. Ubah kedipan jendela `flickerVal` di `src/scenes/S04AncamanGempa.tsx` dari langkah keras menjadi gelombang halus agar tidak memicu lompatan 1-frame.
  3. Turunkan panah dorong lempeng sedikit di `S04` agar tidak bersentuhan dengan caption `ambruk` pada `f=940`.
- **Fakta belum terverifikasi yang tetap dicatat (dari Gate 2–4):** tinggi presisi Omo Sebua (16–23 m, narasi memakai "sekitar 20 meter"), tahun pasti pembangunan (abad ke-18 vs 1886, narasi memakai "ratusan tahun lalu"), teks PDF penuh paper teknis dan SK Mendikbud 186/M/2017, serta status `rekonstruksi` kostum `nias-selatan-adat`.
