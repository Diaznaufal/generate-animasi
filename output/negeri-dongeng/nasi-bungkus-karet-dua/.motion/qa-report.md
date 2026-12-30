# QA Report: Nasi Bungkus Karet Dua — Porsi Rahasia di Meja Warung Bu Marni

- **Project:** `output/negeri-dongeng/nasi-bungkus-karet-dua`
- **Channel:** Negeri Dongeng (`@negeridongeng`)
- **Final MP4:** `out/nasi-bungkus-karet-dua.mp4`
- **Cover Still:** `out/cover.png` (frame 30)
- **Date:** 2026-12-30
- **Overall Status:** **PASSED** (dengan catatan transparan di poin 5 soal STT lokal `faster_whisper` belum terpasang di mesin Windows ini)

---

## 1. File & Playability Integrity — PASS
- `out/nasi-bungkus-karet-dua.mp4` ada dan non-kosong (`71.742.963` byte / `71,7 MB`).
- Metadata `ffprobe`:
  - Video stream: `h264`, `1080x1920`, `30/1` fps
  - Audio stream: `aac`, `48000 Hz`
  - Format duration: `57.300000` detik, bit rate `10.016.469 bps`
- Render log bebas dari peringatan font (`[motion-kit fonts] not bundled` tidak muncul).

## 2. Specification Conformance & Shared Kit — PASS
- Dimensi: `1080x1920` (cocok dengan `.motion/production-spec.json`).
- Frame rate: `30 fps` (cocok dengan spec).
- Durasi: `57,30` detik vs spec `57,27` detik (`1718 / 30` = selisih `0,03` detik, dalam toleransi `<= 0,05` detik dan aman di bawah batas keras pemilik `<= 60` detik).
- TypeScript check: `npx --no-install tsc --noEmit` -> exit `0` (0 error).
- Shared kit check (`node motion-video-plugin/scripts/sync-motion-kit.mjs check output/negeri-dongeng/nasi-bungkus-karet-dua`):
  ```text
  KIT CHECK: PASS
  ```

## 3. Visual Still Frame & Texture Audit — PASS
Semua still diekspor langsung dari `out/nasi-bungkus-karet-dua.mp4` dan digabungkan pada `out/qa-stills/contact-sheet.png` (10 frame dari 5 adegan), ditambah overlay zona aman (`safe_01_hook.png`, `safe_07_card15.png`, `safe_10_payoff.png`) serta perbandingan sebelum/sesudah tekstur (`out/qa-stills/frame-190-notex.png`, `--props={"texture":false}`):
- **S01 (`mp4_01_s01_hook.png`, `mp4_02_s01_red.png`, `safe_01_hook.png`):** Jendela kayu berpalang terbuka memperlihatkan atap kampung jauh di luar, tumpukan nasi bungkus karet kuning dan dua karet merah + telur terbaca jelas, badge `NEGERI DONGENG`, judul cover `Nasi Bungkus Karet Dua`, dan caption `Bu Marni` berada 100% di dalam zona aman.
- **S02 (`mp4_03_s02_0400.png`, `mp4_04_s02_slide.png`, `mp4_05_s02_drawer.png`):** Jam dinding `04.00`, panci nasi beruap, proses menggeser bungkus berkaret merah ganda ke perantau, laci uang tipis, dan pedagang sebelah terbaca jelas tanpa tabrakan visual.
- **S03 (`mp4_06_s03_doubt.png`):** Dapur malam biru redup, bohlam berkedip lembut, catatan `BERAS NAIK ↑` dan keranjang berisi `2` telur kontras tinggi di bawah sorot lampu.
- **S04 (`mp4_07_s04_card15.png`, `mp4_08_s04_door.png`, `safe_07_card15.png`):** Kartu waktu besar `15 TAHUN` (tanpa tekstur) terbaca bersih di dalam zona aman; Bu Marni berambut putih mendorong daun pintu kayu lapuk terlihat jelas.
- **S05 (`mp4_09_s05_crowd.png`, `mp4_10_s05_payoff.png`, `safe_10_payoff.png`):** Cahaya pagi keemasan penuh, etalase kaca baru berkilau, karung beras, dua karet merah di meja baru, serta bangku depan, karung beras, dan tanaman pot mengisi sepertiga bawah dengan rapi di luar pita caption.
- **Before/After Texture (`frame-190-notex.png` vs `mp4_02_s01_red.png`):** `TextureProvider` aktif pada dinding plester, kayu meja, paving gang, dan tirai kain; tokoh, caption, badge, dan chip tetap polos.
- **Accidental faces:** Tidak ditemukan bentuk tangan atau celah yang terbaca sebagai wajah pada seluruh still.

## 4. Audio-Visual Sync, Narration Over Bed & Loudness — PASS (Terukur, Belum Didengarkan)
- **Narasi:** Edge-TTS `id-ID-ArdiNeural`, 120 kata, durasi suara nyata `56,444` detik (`lastWordEndSeconds: 55,612` detik) diikuti hold penutup `24+` frame (total `57,30` detik). Tidak ada potongan narasi di pergantian adegan.
- **Audio & SFX Plan:** Musik bed `volume: 0.2`, `34` cue SFX untuk `57,27` detik (~`1,68` detik/cue, memenuhi `secondsPerCue <= 2`), volume tiap peran berada dalam rentang `cueVolumes` Negeri Dongeng (`loop 0.04–0.05`, `movement 0.15–0.17`, `accent 0.25–0.31`).
- **Narration Over the Bed (`300–3500 Hz`, terukur di `out/render-raw.mp4` vs `public/audio/narration.mp3`):**
  - S01 (2–10 dtk): mix `-24,5 dB`, narasi `-24,8 dB` -> bed `-36,3 dB` (**+11,5 dB** di atas bed, target `>= +5 dB`)
  - S02 (15–23 dtk): mix `-25,4 dB`, narasi `-25,8 dB` -> bed `-36,0 dB` (**+10,2 dB** di atas bed, target `>= +5 dB`)
  - S05 (45–53 dtk): mix `-23,8 dB`, narasi `-24,1 dB` -> bed `-35,6 dB` (**+11,5 dB** di atas bed, target `>= +5 dB`)
- **Loudness Audit (`node motion-video-plugin/scripts/master-audio.mjs --check out/nasi-bungkus-karet-dua.mp4`):**
  ```json
  {
    "file": "output/negeri-dongeng/nasi-bungkus-karet-dua/out/nasi-bungkus-karet-dua.mp4",
    "integratedLufs": -14,
    "truePeakDb": -2.5,
    "errors": []
  }
  ```
- **Catatan kejujuran:** Seluruh angka audio di atas **terukur secara otomatis**; pemutaran audio dan video secara langsung belum didengarkan/ditonton manusia.

## 4b. Camera & Render Motion Audit — PASS
- **Camera Plan (`node motion-video-plugin/scripts/check-camera-plan.mjs output/negeri-dongeng/nasi-bungkus-karet-dua`):**
  ```json
  {
    "errors": [],
    "stats": {
      "keys": 35,
      "moves": 12,
      "secondsPerMove": 4.9,
      "biggestPan": 280,
      "peakPanSpeed": 6.3,
      "peakAccentSpeed": 35.3,
      "peakZoomPercent": 4.4,
      "longestStillSeconds": 4.1,
      "focusPulls": 0
    },
    "targetsChecked": true
  }
  ```
- **Pixel-Level Motion (`node motion-video-plugin/scripts/check-render-motion.mjs out/nasi-bungkus-karet-dua.mp4 output/negeri-dongeng/nasi-bungkus-karet-dua --strips out/qa-stills/jumps`):**
  - `errors: []`, `frames: 1718`, `cuts: 3`, `longestFrozenSeconds: 0`.
  - 3 kelompok frame yang ditandai `inspect` telah dibuka dan diperiksa pada strip `out/qa-stills/jumps/`:
    - `frame-182.png`: sapuan cahaya (`lightBeat` sweep) terencana pada kata "merah"/"penuh" di S01 — bukan cacat.
    - `frame-854.png`: akhir crossfade S02 ke S03 — bukan cacat.
    - `frame-1036.png`–`frame-1038.png`: pulse cahaya (`lightBeat` pulse) dan transisi mood `night -> tension` terencana pada kata "ragu" di S03 — bukan cacat.
- Pemutaran penuh video belum ditonton langsung; kehalusan gerak diverifikasi lewat kurva kamera dan pemeriksaan strip piksel.

## 5. Caption, Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** PASS. Memuat `CoverBadge` `NEGERI DONGENG` dan judul 1 baris `Nasi Bungkus Karet Dua`, terbaca tajam di dalam potongan tengah 3:4 (`y 240–1680`), dengan visual kontras dua tumpukan nasi bungkus di depan warung Bu Marni.
- **Safe Area Captions:** PASS. `NarrationCaptions` memakai `public/audio/narration-words.json`, berpusat di `y = 1344`, 1–2 kata per tampilan, tidak menutupi titik fokus dan bebas dari zona merah `safe-area-1080x1920.png`.
- **Pemeriksaan 10 Still Kata dari MP4 Final (`out/qa-stills/caption-sync-sheet.png`):** PASS (`10/10` kata cocok pada +0,12 detik setelah awal kata Edge-TTS `WordBoundary`: `Di meja`, `2 karet`, `Tiap`, `perantau`, `heran`, `di dapur`, `gemetar`, `ramai`, `beras`, `tutup`).
- **STT Caption Sync Check (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2 — tidak ditandai PASS).** `faster_whisper` belum terpasang pada Python lokal mesin Windows ini (`ModuleNotFoundError: No module named 'faster_whisper'`), dan ElevenLabs dilarang dipakai oleh aturan mesin ini. Waktu kata berasal langsung dari `WordBoundary` resmi Edge-TTS (`wordTimingMethod: edge-tts-word-boundary`).
- **Who-is-Who:** Seluruh tokoh digambar penuh (bukan stand-in abstrak) dengan peran dan kostum pembeda yang jelas (Bu Marni bercelemek -> berambut putih di S04–S05, perantau beransel, pedagang sebelah berkaus cokelat, bekas perantau dewasa berkemeja kerja rapi).

## 6. Skill Process Audit — PASS
Seluruh skill wajib telah dibaca dan diterapkan secara berurutan:
- `motion-new-video` (orkestrasi 6 gate berurutan)
- `motion-brainstorming` (Gate 1)
- `motion-scriptwriting` (Gate 2)
- `motion-style-direction` (Gate 3)
- `motion-storyboarding` (Gate 4)
- `motion-voice-production` (Edge-TTS `id-ID-ArdiNeural` + timing kata)
- `motion-asset-production` (`.motion/asset-manifest.json`)
- `motion-production-planning` (Gate 5, `scripts/build-spec.mjs` -> `.motion/production-spec.json`)
- `motion-remotion-bridge` (Gate 6 implementasi & render)
- `remotion-best-practices`, `remotion-markup`, `remotion-captions`, `remotion-render` (seluruh `requiredRemotionSkills`)
- `motion-video-qa` (audit QA ini)
- `motion-upload-copy` (`UPLOAD.md` & pembaruan indeks channel)

## 7. Sign-Off
- **Status:** READY FOR GATE 6 DELIVERY (menunggu peninjauan akhir pemilik)
- **Date:** 2026-12-30
