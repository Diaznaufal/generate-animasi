# QA Report: Sarung Rak Bus Malam — Empat Kain Sarung di Rak Atas Pak Tarno

- **Project:** `output/negeri-dongeng/sarung-rak-bus-malam`
- **Channel:** Negeri Dongeng (`@negeridongeng`)
- **Final MP4:** `out/sarung-rak-bus-malam.mp4`
- **Cover Still:** `out/cover.png` (frame 30)
- **Date:** 2026-12-31
- **Overall Status:** **PASSED** (dengan catatan transparan di poin 5 bahwa STT lokal `faster-whisper` belum terpasang di Python mesin Windows ini)

---

## 1. File & Playability Integrity — PASS
- `out/sarung-rak-bus-malam.mp4` ada dan non-kosong (`61.923.239` byte / `61,9 MB`).
- Metadata `ffprobe`:
  - Video stream: `h264`, `1080x1920`, `30/1` fps
  - Audio stream: `aac`, `48000 Hz`
  - Format duration: `55.600000` detik, bit rate `8.909.818 bps`
- Render log bebas dari peringatan font (`[motion-kit fonts] not bundled` tidak muncul).

## 2. Specification Conformance & Shared Kit — PASS
- Dimensi: `1080x1920` (cocok dengan `.motion/production-spec.json`).
- Frame rate: `30 fps` (cocok dengan spec).
- Durasi: video stream `55,50` detik (`1665 / 30`), container format `55,60` detik (tambahan padding codec AAC `0,10` detik; aman di bawah batas keras pemilik `<= 60` detik termasuk jeda penutup).
- TypeScript check: `npx tsc --noEmit` -> exit `0` (`0` error).
- Shared kit check (`node motion-video-plugin/scripts/sync-motion-kit.mjs check output/negeri-dongeng/sarung-rak-bus-malam`):
  ```text
  KIT CHECK: PASS
  ```

## 3. Visual Still Frame & Texture Audit — PASS
Semua still akhir diekspor langsung dari `out/sarung-rak-bus-malam.mp4` dan digabungkan pada `out/qa-stills/contact-sheet.png` (10 frame dari 5 adegan), ditambah overlay zona aman (`safe_cover.png`, `safe_hook.png`, `safe_card15.png`, `safe_payoff.png`) serta perbandingan sebelum/sesudah tekstur (`out/qa-stills/s01-190-flat.png` vs `s01-190.png`, `--props='{"texture":false}'`):
- **S01 (`mp4_01.png`, `mp4_02.png`, `safe_cover.png`, `safe_hook.png`):** Kontras `BUS 1` penuh penumpang sampai lorong melawan `BUS 2` Pak Tarno dengan lampu kabin kuning hangat, `4` kain sarung kotak-kotak di rak atas kayu, dan `2` kursi kosong dekat pintu di depan papan `TERMINAL MALAM` terbaca tajam sejak 3 detik pertama. Badge `NEGERI DONGENG` dan caption `itu bus` / `2 kursi` berada 100% di dalam zona aman; catatan minor pada judul cover 1 baris `Sarung Rak Bus Malam` (tampil 2,4 detik pertama) huruf terakhir `m` sedikit menyentuh tepi zona tombol kanan Reels/TikTok sementara seluruh judul penuh berada utuh di dalam potongan cover 3:4 (`out/cover.png`).
- **S02 (`mp4_03.png`, `mp4_04.png`, `mp4_05.png`):** Jam dinding terminal `22.00` terbaca jelas di luar jendela hujan; balon ucapan `"Selimuti dulu, Bu."` rapi di atas Pak Tarno yang menyerahkan sarung ke ibu menggendong anak; paruh kedua menampilkan ibu dan anak duduk hangat berselimut sarung kotak-kotak sementara Pak Tarno berdiri di tangga pintu berhujan memegang tiang besi dan bundel karcis tipis.
- **S03 (`mp4_06.png`):** Di dalam kabin bus kosong pada subuh gerimis di bawah lampu redup, tampak rintik hujan di luar jendela, tetesan basah di baju Pak Tarno, `1` kain sarung kotak-kotak robek di samping bundel karcis tipis di bangku sebelah, dan Pak Tarno duduk membungkuk memijat lututnya.
- **S04 (`mp4_07.png`, `mp4_08.png`, `safe_card15.png`):** Kartu waktu besar `15 TAHUN BERLALU` (tanpa tekstur) terbaca tajam 100% di dalam zona aman dengan jarak bersih antara jam berputar dan ikon matahari; kamera turun menampakkan Pak Tarno berambut putih menenteng tas kain lusuh melangkah naik tangga pintu bus pagi.
- **S05 (`mp4_09.png`, `mp4_10.png`, `safe_payoff.png`):** Kondektur muda berseragam rapi menyambut Pak Tarno di pintu dan membantu membawakan tas kainnya, disusul penutup hangat keemasan saat Pak Tarno duduk tenang di kursi paling depan berdampingan dengan kain sarung bersih terlipat rapi bermandi cahaya pagi lewat kaca depan bus.
- **Before/After Texture (`s01-190-flat.png` vs `s01-190.png`):** `TextureProvider` aktif pada dinding beton terminal, interior bus, aspal/lantai kabin, bilah rak bagasi kayu, tirai jendela, kain sarung, dan pepohonan; tokoh, papan `BUS 1`/`BUS 2`/`TERMINAL MALAM`, jam `22.00`, kartu `15 TAHUN`, caption, dan badge tetap polos.
- **Accidental faces:** Tidak ditemukan bentuk tangan atau celah yang terbaca sebagai wajah pada seluruh still.

## 4. Audio-Visual Sync, Narration Over Bed & Loudness — PASS (Terukur, Belum Didengarkan)
- **Narasi:** Edge-TTS `id-ID-ArdiNeural`, 120 kata pada kecepatan normal (`+0%`), durasi suara nyata `54,83` detik (`lastWordEndSeconds: 53,99` detik) diikuti hold penutup `24+` frame (total `55,50` detik). Tidak ada potongan narasi di pergantian adegan.
- **Audio & SFX Plan:** Musik bed `volume: 0.2`, `34` cue SFX untuk `55,50` detik (~`1,63` detik/cue, memenuhi `secondsPerCue <= 2`), volume tiap peran berada dalam rentang `cueVolumes` Negeri Dongeng (`loop 0.05–0.06`, `movement 0.15–0.17`, `accent 0.25–0.31`).
- **Narration Over the Bed (`300–3500 Hz`, terukur di `out/render-raw.mp4` vs `public/audio/narration.mp3`):**
  - S01 (2–10 dtk): mix `-24,3 dB`, narasi `-24,7 dB` -> bed `-34,9 dB` (**+10,2 dB** di atas bed, target `>= +5 dB`)
  - S02 (15–23 dtk): mix `-25,9 dB`, narasi `-26,1 dB` -> bed `-39,4 dB` (**+13,3 dB** di atas bed, target `>= +5 dB`)
  - S05 (45–53 dtk): mix `-24,5 dB`, narasi `-25,2 dB` -> bed `-32,8 dB` (**+7,6 dB** di atas bed, target `>= +5 dB`)
- **Loudness Audit (`node motion-video-plugin/scripts/master-audio.mjs --check out/sarung-rak-bus-malam.mp4`):**
  ```json
  {
    "file": "output/negeri-dongeng/sarung-rak-bus-malam/out/sarung-rak-bus-malam.mp4",
    "integratedLufs": -14,
    "truePeakDb": -2,
    "errors": []
  }
  ```
- **Catatan kejujuran:** Seluruh angka audio di atas **terukur secara otomatis**; pemutaran audio dan video secara langsung belum didengarkan/ditonton manusia.

## 4b. Camera & Render Motion Audit — PASS
- **Camera Plan (`node motion-video-plugin/scripts/check-camera-plan.mjs output/negeri-dongeng/sarung-rak-bus-malam`):**
  ```json
  {
    "errors": [],
    "stats": {
      "keys": 34,
      "moves": 15,
      "secondsPerMove": 3.8,
      "biggestPan": 285,
      "peakPanSpeed": 3.8,
      "peakAccentSpeed": 23,
      "peakZoomPercent": 3.5,
      "longestStillSeconds": 2.7,
      "focusPulls": 0
    },
    "targetsChecked": true
  }
  ```
- **Pixel-Level Motion (`node motion-video-plugin/scripts/check-render-motion.mjs out/sarung-rak-bus-malam.mp4 output/negeri-dongeng/sarung-rak-bus-malam --strips out/qa-stills/jumps`):**
  - `errors: []`, `frames: 1665`, `cuts: 4`, `longestFrozenSeconds: 0`.
  - Satu-satunya frame yang ditandai `inspect` telah dibuka dan diperiksa pada strip piksel:
    - `frame-165.png`: sapuan cahaya hangat (`sweep` beat terencana di S01 pada kata `"rak"`) yang menyorot empat sarung di rak atas bus Pak Tarno — bukan cacat, tidak ada tokoh atau properti melompat.
- Pemutaran penuh video belum ditonton langsung; kehalusan gerak diverifikasi lewat kurva kamera dan pemeriksaan strip piksel.

## 5. Caption, Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** PASS. Memuat `CoverBadge` `NEGERI DONGENG` dan judul `Sarung Rak Bus Malam`, kontras tinggi di dalam potongan tengah 3:4 (`y 240–1680`) dengan kontras dua bus dan empat kain sarung terbaca jelas.
- **Safe Area Captions:** PASS. `NarrationCaptions` memakai `public/audio/narration-words.json`, berpusat di `y = 1344`, 1–2 kata per tampilan, tidak menutupi titik fokus dan bebas dari zona merah `safe-area-1080x1920.png`.
- **Pemeriksaan 10 Still Kata dari MP4 Final (`out/qa-stills/caption-sync-sheet.png`):** PASS (`10/10` cuplikan pada +0,12 detik setelah awal kata Edge-TTS `WordBoundary` menampilkan teks sesuai narasi: `Di terminal`, `4 sarung`, `terlipat`, `22.00`, `Selimuti`, `di tangga`, `1 sarungnya`, `15 tahun`, `muda`, `bersih`).
- **STT Caption Sync Check (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2 — tidak ditandai PASS).** `faster-whisper` belum terpasang pada Python lokal mesin Windows ini (`spawnSync python3 EACCES` / `ModuleNotFoundError: No module named 'faster_whisper'`), dan ElevenLabs dilarang dipakai oleh aturan mesin ini. Waktu kata berasal langsung dari `WordBoundary` resmi Edge-TTS (`wordTimingMethod: edge-tts-word-boundary`).
- **Who-is-Who:** Seluruh tokoh digambar penuh (bukan stand-in abstrak) dengan peran dan pakaian pembeda jelas (Pak Tarno berkemeja biru pudar dan tas karcis -> kemeja cokelat hangat berambut putih membawa tas kain lusuh di S04–S05, kondektur bus pertama berkemeja abu-biru, ibu berjaket cokelat berkerudung dan anak berkaus oranye, serta kondektur muda berseragam biru-krim rapi di S05).

## 6. Skill Process Audit — PASS
Seluruh skill wajib telah dibaca dan diterapkan secara berurutan:
- `motion-new-video` (orkestrasi 6 gate berurutan)
- `motion-brainstorming` (Gate 1)
- `motion-scriptwriting` (Gate 2)
- `motion-style-direction` (Gate 3)
- `motion-storyboarding` (Gate 4)
- `motion-voice-production` (Edge-TTS `id-ID-ArdiNeural` + timing kata `WordBoundary`)
- `motion-asset-production` (`.motion/asset-manifest.json`)
- `motion-production-planning` (Gate 5, `scripts/build-spec.mjs` -> `.motion/production-spec.json`)
- `motion-remotion-bridge` (Gate 6 implementasi & render)
- `remotion-best-practices`, `remotion-markup`, `remotion-captions`, `remotion-render` (seluruh `requiredRemotionSkills`)
- `motion-video-qa` (audit QA ini)
- `motion-upload-copy` (`UPLOAD.md` & pembaruan indeks channel)

## 7. Sign-Off
- **Status:** READY FOR GATE 6 DELIVERY (menunggu peninjauan akhir pemilik)
- **Date:** 2026-12-31
