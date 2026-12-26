# Remotion Video QA Report: Jembatan Ampera Palembang — Jembatan Raksasa yang Dulunya Bisa Terangkat

## 1. Render Output Verification
- **Output File:** `output/the-architales/jembatan-ampera/out/jembatan-ampera.mp4`
- **Cover Still:** `output/the-architales/jembatan-ampera/out/cover.png` (frame 30, 00:01)
- **File Exists & Size:** 22.64 MB (22,644,161 bytes > 0)
- **Status:** PASS (dengan 1 catatan keterbatasan mesin lokal untuk STT Whisper)

## 2. Technical Conformance

| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` (H.264) | PASS |
| **FPS** | `30` | `30/1` | PASS |
| **Total Frames** | `577` | `577` | PASS |
| **Duration (s)** | `19.23s` (batas uji <= 20s) | `19.30s` (audio AAC 903 frames, dalam batas <= 20s) | PASS |
| **Shared Kit Check** | `KIT CHECK: PASS` | `KIT CHECK: PASS` (`sync-motion-kit.mjs check`) | PASS |

## 3. Audio-Visual Synchronization, Camera & Loudness
- **Audio Overlap / Cutoff:** Tidak terdeteksi pemotongan bicara. Kata terakhir `"Ampera"` berakhir di `17,775 s` (frame 534), trek MP3 selesai di `18,552 s` (frame 557), dan video berakhir di frame 577 (`19,23 s`), menyisakan 20 frame ruang napas di akhir.
- **Narration over Bed (speech band 300–3500 Hz, terukur via `ffmpeg volumedetect`, bukan didengar telinga):**
  - Campuran (`render-raw.mp4`, 0–18 s): `mean_volume: -23.9 dB`
  - Narasi tunggal (`narration.mp3`, 0–18 s): `mean_volume: -24.4 dB`
  - Estimasi bed + SFX: `-33.5 dB` -> narasi berada **+9.1 dB** di atas bed (target `>= 5 dB`: **PASS**).
- **Sound Contract (`channel-defaults.json`):** Musik bed `0.2`, 12 cue SFX pada 19,23 detik (~1,6 dtk/cue, memenuhi target `secondsPerCue: 2`), seluruh volume cue dalam rentang `loop`/`movement`/`accent`. Catatan jujur: pemutaran audio belum didengarkan langsung oleh telinga manusia.
- **Captions:** Menggunakan `NarrationCaptions` dari `src/kit/` dengan timing per kata `public/audio/narration-words.json` (`edge-tts-word-boundary`, 45 kata), penggantian angka `63 meter`, `500 ton`, `1970`, posisi `y = 1344` di dalam safe zone (`bottom >= 320px`).
- **Caption sync vs STT (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2)** — `whisper could not start: spawnSync python3 EACCES` pada mesin Windows ini (faster-whisper tidak tersedia dan aturan mesin ini melarang panggilan ElevenLabs). Oleh karena itu caption sync STT **tidak ditandai PASS**; timing kata saat ini berasal langsung dari `WordBoundary` Edge-TTS dan perlu didengar singkat oleh pemilik sebelum unggah.
- **Camera plan (`check-camera-plan.mjs`):** **PASS** (`errors: []`, `targetsChecked: true`, `keys: 20`, `moves: 7`, `secondsPerMove: 2.88`, `biggestPan: 310`, `peakPanSpeed: 13.8`, `peakAccentSpeed: 46.8`, `peakZoomPercent: 3.1`, `longestStillSeconds: 1.4`, `focusPulls: 0`, `TextureProvider` aktif di `src/`).
- **Render motion (`check-render-motion.mjs`):** **PASS** (`errors: []`, `inspect: []`, `frames: 577`, `cuts: 2`, `longestFrozenSeconds: 0`). Catatan jujur: pemutaran video penuh belum ditonton langsung.
- **Loudness (`master-audio.mjs --check`):** **PASS** (`integratedLufs: -13.9`, target `-14 ± 1 LUFS`; `truePeakDb: -2.4`, batas `<= -1.0 dB`; `errors: []`).

## 4. Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** `CoverBadge` `THE ARCHITALES` dan judul 2 baris `"Jembatan Ampera Pernah Terangkat"` terbaca tajam di atas siluet Jembatan Ampera, 100% berada dalam kotak aman `safe-area-1080x1920.png` dan crop 3:4 (`y 240–1680`). **PASS**.
- **Who-is-who & karakter:** Tidak ada tokoh sejarah bernama atau wajah karikatur. Figur pembanding skala adalah pengamat masa kini tanpa wajah (`Figure` dari `src/art/Kit.tsx`) yang berdiri di atas dermaga kayu dengan proporsi konsisten dan tanpa wajah tak sengaja. **PASS**.

## 5. Skill Process Audit

| Skill | Invoked for this video | Notes |
| :--- | :--- | :--- |
| `motion-voice-production` | Ya | Edge-TTS `id-ID-ArdiNeural` (`+10%`), `WordBoundary`, `audio-manifest.json` |
| `motion-asset-production` | Ya | `asset-manifest.json` + komponen SVG token-driven di `src/art/` |
| `motion-production-planning` | Ya | `scripts/build-spec.mjs` -> `.motion/production-spec.json` |
| `motion-remotion-bridge` | Ya | `sync-motion-kit` (`KIT CHECK: PASS`), `DepthStage`, `Cinema`, `TextureProvider`, `TransitionSeries` |
| `remotion-best-practices` | Ya | Dibaca sebelum menulis kode |
| `remotion-markup` | Ya | Dibaca sebelum menulis kode; pure frame-driven `interpolate`/`Easing`, tanpa CSS animation |
| `remotion-captions` | Ya | Dibaca sebelum menulis kode; `wordsToCaptions` + `NarrationCaptions` |
| `remotion-render` | Ya | Render MP4 + export QA stills & cover |
| `motion-video-qa` | Ya | Audit teknis, loudness, render motion, dan inspeksi visual still |
| `motion-upload-copy` | Ya | Dijalankan untuk menulis `UPLOAD.md` setelah QA visual lulus |

## 6. Visual Inspection of Key Stills (Final MP4 + Safe-Area Overlay)

Tiga temuan visual dari render pertama telah diperbaiki lalu dirender ulang dan diverifikasi kembali dari `out/jembatan-ampera.mp4`:
1. **Diperbaiki (S03 frame 315):** kartu inset `CARA KERJA LIFT` semula terpotong di tepi kanan; digeser ke `x=615, y=530` skala `0.78` sehingga seluruh kartu masuk 100% di area aman.
2. **Diperbaiki (S04 frame 520):** figur pengamat di kiri bawah semula belum memiliki pijakan dermaga di atas Sungai Musi; ditambahkan dermaga kayu bertiang pancang di bawah kakinya.
3. **Diperbaiki (S02 frame 220):** teks `TINGGI MENARA` semula menyentuh garis batas aman kanan; mistar `63 m` digeser ke `x=775` agar seluruh teks berada nyaman di dalam zona aman.

| Frame # | Scene | Visual Checks (Contrast, Clipping, Safe Area, Esthetics) | Status |
| :--- | :--- | :--- | :--- |
| `30` (`safe-30.png` / `out/cover.png`) | `S01_Hook_Angkat` | `CoverBadge` `THE ARCHITALES`, judul 2 baris, dua menara Ampera, panah naik, caption `Jembatan` seluruhnya di dalam zona aman | PASS |
| `75` (`frame-75.png`) | `S01_Hook_Angkat` | Bentang tengah terangkat tinggi di antara dua menara merah, tekstur buku cerita pada pilar & dermaga, caption `ke udara` terbaca jelas | PASS |
| `135` (`frame-135.png`) | `S02_Lokasi_Skala` | Kartu peta Sumatera Selatan & pin `PALEMBANG` tajam, bebas tekstur, tidak bertabrakan dengan caption `Palembang` | PASS |
| `220` (`safe-220.png`) | `S02_Lokasi_Skala` | Mistar vertikal `63 m`, `TINGGI MENARA`, figur pengamat di dermaga, dan caption `63 meter` 100% di dalam zona aman | PASS |
| `315` (`safe-315.png`) | `S03_Bandul_Lift` | Irisan menara biru analitis, `2 × 500 TON`, `CARA KERJA LIFT`, kapal kargo, dan caption `seperti` 100% di dalam zona aman tanpa terpotong | PASS |
| `520` (`safe-520.png`) | `S04_Kunci_1970` | Suasana sore emas Sungai Musi, papan `1970`, gembok emas, mobil melintas, figur berdiri di dermaga kayu bertiang, caption `Ampera` di dalam zona aman | PASS |

Contact sheet gabungan 6 frame tersimpan di `out/qa-stills/contact-sheet.png`.

## 7. Final Recommendation
- **Verdict:** READY FOR OWNER REVIEW (Gate 6) — seluruh pemeriksaan teknis, loudness, render motion, kit check, dan inspeksi visual still lulus; pemeriksaan audio telinga dan STT Whisper (`python3` tidak tersedia di host Windows) dicatat terbuka untuk ditinjau cepat oleh pemilik.
