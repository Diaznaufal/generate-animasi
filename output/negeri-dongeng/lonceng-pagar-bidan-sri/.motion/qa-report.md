# QA Report: Lonceng Pagar Bidan Sri — Tali Kuningan di Depan Rumah Ujung Desa

- **Project:** `output/negeri-dongeng/lonceng-pagar-bidan-sri`
- **Channel:** Negeri Dongeng (`@negeridongeng`)
- **Final MP4:** `out/lonceng-pagar-bidan-sri.mp4`
- **Cover Still:** `out/cover.png` (frame 30)
- **Date:** 2026-12-30
- **Overall Status:** **PASSED** (dengan catatan transparan di poin 5 soal STT lokal `faster_whisper` belum terpasang di mesin Windows ini)

---

## 1. File & Playability Integrity — PASS
- `out/lonceng-pagar-bidan-sri.mp4` ada dan non-kosong (`81.104.211` byte / `81,1 MB`).
- Metadata `ffprobe`:
  - Video stream: `h264`, `1080x1920`, `30/1` fps
  - Audio stream: `aac`, `48000 Hz`
  - Format duration: `59.100000` detik, bit rate `10.978.573 bps`
- Render log bebas dari peringatan font (`[motion-kit fonts] not bundled` tidak muncul).

## 2. Specification Conformance & Shared Kit — PASS
- Dimensi: `1080x1920` (cocok dengan `.motion/production-spec.json`).
- Frame rate: `30 fps` (cocok dengan spec).
- Durasi: video stream `59,00` detik (`1770 / 30`), container format `59,10` detik (tambahan padding codec AAC `0,10` detik; aman di bawah batas keras pemilik `<= 60` detik termasuk jeda penutup).
- TypeScript check: `npx tsc --noEmit` -> exit `0` (`TSC PASS`, 0 error).
- Shared kit check (`node motion-video-plugin/scripts/sync-motion-kit.mjs check output/negeri-dongeng/lonceng-pagar-bidan-sri`):
  ```text
  KIT CHECK: PASS
  ```

## 3. Visual Still Frame & Texture Audit — PASS
Semua still diekspor langsung dari `out/lonceng-pagar-bidan-sri.mp4` dan digabungkan pada `out/qa-stills/contact-sheet.png` (10 frame dari 5 adegan), ditambah overlay zona aman (`safe_01_hook.png`, `safe_07_card20.png`, `safe_10_payoff.png`) serta perbandingan sebelum/sesudah tekstur (`out/qa-stills/frame-190-notex.png`, `--props=notex.json`):
- **S01 (`mp4_01_s01_hook.png`, `mp4_02_s01_bell.png`, `safe_01_hook.png`):** Kontras pagar kayu gelap bergembok (`DIGEMBOK`) di sisi kiri melawan pagar kayu terang berbohlam kuning dan lonceng kuningan bertali rami (`LONCENG BERTALI`) di sisi kanan terbaca tajam dalam 3 detik pertama. Badge `NEGERI DONGENG`, judul cover `Lonceng Pagar Bidan Sri`, dan caption `itu pagar` berada 100% di dalam zona aman.
- **S02 (`mp4_03_s02_0200.png`, `mp4_04_s02_eggs.png`, `mp4_05_s02_meds.png`):** Pintu terbuka memperlihatkan rintik hujan malam dan lonceng pagar, jam dinding `02.00`, warga berjaket hujan, dan Bidan Sri menyandang tas kulit medis. Paruh fajar memperlihatkan penyerahan keranjang `3` telur & singkong lalu geser ke rak `OBAT BELI SENDIRI`.
- **S03 (`mp4_06_s03_doubt.png`):** Ruang kerja malam redup dengan balok langit-langit kayu, laci terbuka berisi lembaran uang tipis, tas kulit sobek, serta jendela kaca berhujan yang memperlihatkan tali lonceng di luar.
- **S04 (`mp4_07_s04_card20.png`, `mp4_08_s04_porch.png`, `safe_07_card20.png`):** Kartu waktu besar `20 TAHUN BERLALU` (tanpa tekstur) terbaca jelas di dalam zona aman; Bidan Sri tua berambut putih duduk tenang di kursi teras kayu lapuk di samping tas lama dan lonceng berkarat yang diam.
- **S05 (`mp4_09_s05_crowd.png`, `mp4_10_s05_payoff.png`, `safe_10_payoff.png`):** Pagi keemasan penuh dengan burung di langit, tukang kayu membawa papan baru, dokter muda menyerahkan tas kulit medis baru, perawat membunyikan lonceng kuningan baru mengilap di samping Bidan Sri tua, dan tumpukan papan serta rumput mengisi sepertiga bawah dengan rapi di luar pita caption.
- **Before/After Texture (`frame-190-notex.png` vs `mp4_02_s01_bell.png`):** `TextureProvider` aktif pada dinding plester, pagar kayu, jalan tanah berbatu, dan tirai jendela; tokoh, caption, badge, dan chip tetap polos.
- **Accidental faces:** Tidak ditemukan bentuk tangan atau celah yang terbaca sebagai wajah pada seluruh still.

## 4. Audio-Visual Sync, Narration Over Bed & Loudness — PASS (Terukur, Belum Didengarkan)
- **Narasi:** Edge-TTS `id-ID-ArdiNeural`, 121 kata, durasi suara nyata `58,170` detik (`lastWordEndSeconds: 57,512` detik) diikuti hold penutup `24+` frame (total `59,00` detik). Tidak ada potongan narasi di pergantian adegan.
- **Audio & SFX Plan:** Musik bed `volume: 0.2`, `34` cue SFX untuk `59,00` detik (~`1,74` detik/cue, memenuhi `secondsPerCue <= 2`), volume tiap peran berada dalam rentang `cueVolumes` Negeri Dongeng (`loop 0.04–0.06`, `movement 0.15–0.17`, `accent 0.25–0.33`).
- **Narration Over the Bed (`300–3500 Hz`, terukur di `out/render-raw.mp4` vs `public/audio/narration.mp3`):**
  - S01 (2–10 dtk): mix `-24,3 dB`, narasi `-25,0 dB` -> bed `-32,6 dB` (**+7,6 dB** di atas bed, target `>= +5 dB`)
  - S02 (15–23 dtk): mix `-25,0 dB`, narasi `-25,1 dB` -> bed `-41,4 dB` (**+16,3 dB** di atas bed, target `>= +5 dB`)
  - S05 (46–54 dtk): mix `-24,2 dB`, narasi `-25,1 dB` -> bed `-31,5 dB` (**+6,4 dB** di atas bed, target `>= +5 dB`)
- **Loudness Audit (`node motion-video-plugin/scripts/master-audio.mjs --check out/lonceng-pagar-bidan-sri.mp4`):**
  ```json
  {
    "file": "output/negeri-dongeng/lonceng-pagar-bidan-sri/out/lonceng-pagar-bidan-sri.mp4",
    "integratedLufs": -13.9,
    "truePeakDb": -2,
    "errors": []
  }
  ```
- **Catatan kejujuran:** Seluruh angka audio di atas **terukur secara otomatis**; pemutaran audio dan video secara langsung belum didengarkan/ditonton manusia.

## 4b. Camera & Render Motion Audit — PASS
- **Camera Plan (`node motion-video-plugin/scripts/check-camera-plan.mjs output/negeri-dongeng/lonceng-pagar-bidan-sri`):**
  ```json
  {
    "errors": [],
    "stats": {
      "keys": 34,
      "moves": 17,
      "secondsPerMove": 3.56,
      "biggestPan": 280,
      "peakPanSpeed": 2.2,
      "peakAccentSpeed": 41,
      "peakZoomPercent": 6.2,
      "longestStillSeconds": 3,
      "focusPulls": 0
    },
    "targetsChecked": true
  }
  ```
- **Pixel-Level Motion (`node motion-video-plugin/scripts/check-render-motion.mjs out/lonceng-pagar-bidan-sri.mp4 output/negeri-dongeng/lonceng-pagar-bidan-sri --strips out/qa-stills/jumps`):**
  - `errors: []`, `frames: 1770`, `cuts: 4`, `longestFrozenSeconds: 0`.
  - 1 frame yang ditandai `inspect` telah dibuka dan diperiksa pada strip `out/qa-stills/jumps/frame-158.png`:
    - `frame-158.png`: sapuan cahaya diagonal hangat (`lightBeat` sweep) terencana pada kata "lonceng" di S01 — bukan cacat.
- Pemutaran penuh video belum ditonton langsung; kehalusan gerak diverifikasi lewat kurva kamera dan pemeriksaan strip piksel.

## 5. Caption, Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** PASS. Memuat `CoverBadge` `NEGERI DONGENG` dan judul 1 baris `Lonceng Pagar Bidan Sri`, terbaca tajam di dalam potongan tengah 3:4 (`y 240–1680`), dengan visual kontras pagar bergembok melawan pagar terang berlonceng kuningan bertali.
- **Safe Area Captions:** PASS. `NarrationCaptions` memakai `public/audio/narration-words.json`, berpusat di `y = 1344`, 1–2 kata per tampilan, tidak menutupi titik fokus dan bebas dari zona merah `safe-area-1080x1920.png`.
- **Pemeriksaan 10 Still Kata dari MP4 Final (`out/qa-stills/caption-sync-sheet.png`):** PASS (`10/10` kata cocok pada +0,12 detik setelah awal kata Edge-TTS `WordBoundary`: `Di desa`, `lonceng`, `Tiap`, `Sebentar`, `3 telur`, `tipis`, `berlalu`, `loncengnya`, `dan tas`, `ramai`).
- **STT Caption Sync Check (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2 — tidak ditandai PASS).** `faster_whisper` belum terpasang pada Python lokal mesin Windows ini (`faster-whisper is not installed for this Python`), dan ElevenLabs dilarang dipakai oleh aturan mesin ini. Waktu kata berasal langsung dari `WordBoundary` resmi Edge-TTS (`wordTimingMethod: edge-tts-word-boundary`).
- **Who-is-Who:** Seluruh tokoh digambar penuh (bukan stand-in abstrak) dengan peran dan kostum pembeda yang jelas (Bidan Sri berbaju dinas putih & kerudung biru -> berambut putih di S04–S05, warga malam berjaket gelap, ibu warga berbaju cokelat hangat, serta dokter muda berjas putih, perawat berseragam biru, dan tukang berkaus cokelat di S05).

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
- **Date:** 2026-12-30
