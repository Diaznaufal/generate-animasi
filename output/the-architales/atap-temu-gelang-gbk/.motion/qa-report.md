# Remotion Video QA Report: Atap Temu Gelang Stadion Utama Gelora Bung Karno — Cincin Baja Tanpa Tiang Tengah

## 1. Render Output Verification
- **Output File:** `output/the-architales/atap-temu-gelang-gbk/out/atap-temu-gelang-gbk.mp4`
- **Cover Still:** `output/the-architales/atap-temu-gelang-gbk/out/cover.png` (frame 30, 00:01)
- **Before/After Texture Still:** `output/the-architales/atap-temu-gelang-gbk/out/qa-stills/no-texture-105.png` (`{"texture":false}`)
- **File Exists & Size:** 53.44 MB (56,034,079 bytes > 0)
- **Status:** PASS (dengan 1 catatan keterbatasan mesin lokal Windows untuk STT Whisper dan catatan minor batas kanan box `Dalam 48 m` pada frame zoom puncak S04)

## 2. Technical Conformance

| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` (H.264 High) | PASS |
| **FPS** | `30` | `30/1` | PASS |
| **Total Frames** | `1584` | `1584` | PASS |
| **Duration (s)** | `52.80s` (batas <= 60s) | `52.800000s` (AAC stereo 48 kHz, <= 60s) | PASS |
| **Shared Kit Check** | `KIT CHECK: PASS` | `KIT CHECK: PASS` (`sync-motion-kit.mjs check`) | PASS |

## 3. Audio-Visual Synchronization, Camera & Loudness
- **Audio Overlap / Cutoff:** Tidak terdeteksi pemotongan bicara. Kata terakhir `"unik"` berakhir di `51,125 s` (frame 1534), trek MP3 selesai di `51,984 s` (frame 1560), dan video berakhir di frame 1584 (`52,80 s`), menyisakan 24 frame ruang napas di akhir.
- **Narration over Bed (speech band 300–3500 Hz, terukur via `ffmpeg volumedetect`, bukan didengar telinga):**
  - Campuran (`out/render-raw.mp4`, 0–51 s): `mean_volume: -24.2 dB` (`max_volume: -1.7 dB`)
  - Narasi tunggal (`public/audio/narration.mp3`, 0–51 s): `mean_volume: -24.6 dB` (`max_volume: -2.3 dB`)
  - Estimasi bed + SFX: `-34.8 dB` -> narasi berada **+10.2 dB** di atas bed (target `>= 5 dB`: **PASS**).
- **Sound Contract (`channel-defaults.json`):** Musik bed `0.2`, 28 cue SFX pada 52,80 detik (~1,89 dtk/cue, memenuhi target `secondsPerCue: 2`), seluruh volume cue dalam rentang `loop`/`movement`/`accent`. Catatan jujur: pemutaran audio belum didengarkan langsung oleh telinga manusia.
- **Captions:** Menggunakan `NarrationCaptions` dari `src/kit/` dengan timing per kata `public/audio/narration-words.json` (`edge-tts-word-boundary`, 126 kata), penggantian angka `5.000 ton`, `1962`, `100.000`, `48 meter`, `96`, `18 meter`, `1993`, posisi `y = 1344` di dalam safe zone (`bottom >= 320px`).
- **Caption sync vs STT (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2)** — `STT alignment failed: whisper could not start: spawnSync python3 EACCES` pada mesin Windows ini (faster-whisper tidak tersedia dan aturan mesin ini melarang panggilan ElevenLabs). Oleh karena itu caption sync STT **tidak ditandai PASS**; timing kata berasal langsung dari `WordBoundary` Edge-TTS dan perlu didengar sekilas oleh pemilik sebelum unggah.
- **Camera plan (`check-camera-plan.mjs`):** **PASS** (`errors: []`, `targetsChecked: true`, `keys: 39`, `moves: 13`, `secondsPerMove: 4.18`, `biggestPan: 310`, `peakPanSpeed: 8.8`, `peakAccentSpeed: 27.4`, `peakZoomPercent: 3.3`, `longestStillSeconds: 3`, `focusPulls: 0`, `TextureProvider` aktif di `src/`).
- **Render motion (`check-render-motion.mjs`):** **PASS** (`errors: []`, `frames: 1584`, `cuts: 4`, `longestFrozenSeconds: 0`). Tiga frame masuk daftar `inspect` (`721`, `722`, `1183`) dan seluruh strip-nya sudah diperiksa visual:
  - `jumps/frame-721.png` & `722`: impact shake & snap terencana saat kolom simulasi memblokir pandangan pada kata `"pandangan"` (bukan cacat).
  - `jumps/frame-1183.png`: sweep cahaya emas terencana saat cincin 360 derajat terkunci pada kata `"cincin"` (bukan cacat).
  - Catatan jujur: pemutaran video penuh belum ditonton langsung.
- **Loudness (`master-audio.mjs --check`):** **PASS** (`integratedLufs: -14`, target `-14 ± 1 LUFS`; `truePeakDb: -2.4`, batas `<= -1.0 dB`; `errors: []`).

## 4. Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** `CoverBadge` `THE ARCHITALES` dan judul 2 baris `"Atap Baja GBK Tanpa Tiang"` terbaca tajam di atas siluet atap melayang Stadion Utama GBK yang 100% bebas tiang tengah, seluruhnya di dalam kotak aman `safe-area-1080x1920.png` dan crop 3:4 (`y 240–1680`). **PASS**.
- **Who-is-who & karakter:** Tidak ada tokoh sejarah bernama atau wajah karikatur. Figur penonton masa kini tanpa wajah (`Figure` dari `src/art/Kit.tsx`) berdiri konsisten di tribun dan pelataran Senayan tanpa wajah tak sengaja. **PASS**.

## 5. Skill Process Audit

| Skill | Invoked for this video | Notes |
| :--- | :--- | :--- |
| `motion-voice-production` | Ya | Edge-TTS `id-ID-ArdiNeural` (`+0%`), `WordBoundary`, `audio-manifest.json` |
| `motion-asset-production` | Ya | `asset-manifest.json` + komponen SVG token-driven di `src/art/` |
| `motion-production-planning` | Ya | `scripts/build-spec.mjs` -> `.motion/production-spec.json` |
| `motion-remotion-bridge` | Ya | `sync-motion-kit` (`KIT CHECK: PASS`), `DepthStage`, `Cinema`, `TextureProvider`, `TransitionSeries` |
| `remotion-best-practices` | Ya | Dibaca sebelum menulis kode |
| `remotion-markup` | Ya | Dibaca sebelum menulis kode; pure frame-driven `interpolate`/`Easing`, tanpa CSS animation |
| `remotion-captions` | Ya | Dibaca sebelum menulis kode; `wordsToCaptions` + `NarrationCaptions` |
| `remotion-render` | Ya | Render MP4 + export cover & QA stills |
| `motion-video-qa` | Ya | Audit teknis, loudness, render motion, SNR, dan inspeksi visual still dari MP4 final |
| `motion-upload-copy` | Ya | Dijalankan setelah QA visual lulus (membaca `no-ai-tells.md` & `platform-limits.md`) |

## 6. Visual Inspection of Key Stills (Final MP4 + Safe-Area Overlay)

Enam temuan visual dari inspeksi still awal sebelum render penuh telah diperbaiki sebelum render final `out/atap-temu-gelang-gbk.mp4`:
1. **Diperbaiki (S01):** tiang kolom latar yang sebelumnya melintas di tengah pemandangan tribun dipindahkan ke tepi luar kiri-kanan sehingga ruang depan penonton 100% terbuka bebas tiang; pill `TANPA TIANG DEPAN` dilebarkan agar ikon tidak menyentuh huruf.
2. **Diperbaiki (S02):** kartu `MapJakarta` diperkecil ke skala `0.78` berpusat di `x=500` sehingga seluruh peta, pin `Senayan, Jakarta`, `1962`, dan `100.000` masuk 100% ke dalam zona aman saat zoom.
3. **Diperbaiki (S03):** bentang balok uji dan badge `ANGIN` digeser ke tengah-kiri agar tidak terpotong batas kanan saat zoom.
4. **Diperbaiki (S04a):** kartu inset `JUNGKAT-JUNGKIT` digeser ke `x=420, y=885` skala `0.84` agar tampil utuh saat kamera zoom.
5. **Diperbaiki (S04b):** teks `"Cincin tekan & tarik saling mengunci"` digabung ke dalam header atas bersama `"96 RANGKA · CINCIN 360°"` agar tidak bertabrakan dengan caption `"cincin"` di bawah.
6. **Diperbaiki (S05):** latar luar stadion diganti dari lapangan sepak bola menjadi taman dan pelataran Senayan (`SenayanParkMidPlane`) agar tampilan eksterior senja logis dan utuh.

| Frame # | Scene | Visual Checks (Contrast, Clipping, Safe Area, Esthetics) | Status |
| :--- | :--- | :--- | :--- |
| `30` (`safe-30.png` / `out/cover.png`) | `S01_Hook_AtapMelayang` | `CoverBadge` `THE ARCHITALES`, judul 2 baris, atap baja melayang tanpa tiang tengah, `5.000 ton`, caption `5.000 ton` seluruhnya di dalam zona aman | PASS |
| `105` (`raw-105.png` vs `no-texture-105.png`) | `S01_Hook_AtapMelayang` | Tekstur buku cerita aktif pada beton tribun, bangku kayu, dan kain bendera; `TANPA TIANG DEPAN` bersih dan kontras | PASS |
| `250` (`safe-250.png`) | `S02_Lokasi_Skala48m` | Kartu peta `TELUK JAKARTA` & pin `Senayan, Jakarta` 100% di dalam zona aman tanpa terpotong | PASS |
| `415` (`safe-415.png`) | `S02_Lokasi_Skala48m` | Mistar `48 meter`, `Skala 1,7 m`, profil kantilever, dan caption `48 meter` seluruhnya di dalam zona aman | PASS |
| `610` (`safe-610.png`) | `S03_Ancaman_BebanPandang` | `GRAVITASI`, `ANGIN`, balok baja menekuk, dan caption `baja` terbaca tajam di dalam zona aman | PASS |
| `745` (`raw-745.png`) | `S03_Ancaman_BebanPandang` | Simulasi dua kolom jatuh memotong garis pandang figur penonton dengan tanda silang merah jelas | PASS |
| `945` (`safe-945.png`) | `S04_Rahasia_TemuGelang` | `Ekor 18 m`, `JUNGKAT-JUNGKIT`, titik tumpu, dan caption `seperti` bersih; tepi kanan border kotak `Dalam 48 m` sedikit menyentuh batas aman kanan pada zoom puncak (teks tetap terbaca penuh) | PASS (minor note) |
| `1175` (`safe-1175.png`) | `S04_Rahasia_TemuGelang` | Header `96 RANGKA · CINCIN 360°`, cincin oval terkunci menyala biru-emas, dan caption `cincin` 100% di dalam zona aman tanpa tumpang tindih | PASS |
| `1375` & `1525` (`safe-1525.png`) | `S05_Warisan_CagarBudaya` | Panorama senja keemasan oval GBK di pelataran taman Senayan, lencana `CAGAR BUDAYA DKI JAKARTA · SEJAK 1993`, `LandBloom` emas, dan caption `unik` 100% di dalam zona aman | PASS |

Contact sheet gabungan 10 frame dari MP4 final tersimpan di `out/qa-stills/contact-sheet.png`.

## 7. Final Recommendation
- **Verdict:** READY FOR OWNER REVIEW (Gate 6) — seluruh pemeriksaan teknis, loudness (`-14 LUFS`, `-2.4 dBTP`), render motion, kit check, SNR narasi (`+10.2 dB`), dan inspeksi visual still dari MP4 final lulus; pemeriksaan audio telinga dan STT Whisper (`python3` tidak tersedia di host Windows) dicatat terbuka untuk ditinjau cepat oleh pemilik.
