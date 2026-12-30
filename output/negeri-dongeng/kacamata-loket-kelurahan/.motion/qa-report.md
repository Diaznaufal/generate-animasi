# QA Report: Kacamata Loket Kelurahan — Dua Kacamata Baca di Meja Pak Haris

- **Project:** `output/negeri-dongeng/kacamata-loket-kelurahan`
- **Channel:** Negeri Dongeng (`@negeridongeng`)
- **Final MP4:** `out/kacamata-loket-kelurahan.mp4`
- **Cover Still:** `out/cover.png` (frame 30)
- **Date:** 2026-12-30
- **Overall Status:** **PASSED** (dengan catatan transparan di poin 5 bahwa STT lokal `faster-whisper` belum terpasang di Python mesin Windows ini)

---

## 1. File & Playability Integrity — PASS
- `out/kacamata-loket-kelurahan.mp4` ada dan non-kosong (`94.305.575` byte / `94,3 MB`).
- Metadata `ffprobe`:
  - Video stream: `h264`, `1080x1920`, `30/1` fps
  - Audio stream: `aac`, `48000 Hz`
  - Format duration: `58.900000` detik, bit rate `12.808.906 bps`
- Render log bebas dari peringatan font (`[motion-kit fonts] not bundled` tidak muncul).

## 2. Specification Conformance & Shared Kit — PASS
- Dimensi: `1080x1920` (cocok dengan `.motion/production-spec.json`).
- Frame rate: `30 fps` (cocok dengan spec).
- Durasi: video stream `58,87` detik (`1766 / 30`), container format `58,90` detik (tambahan padding codec AAC `0,03` detik; aman di bawah batas keras pemilik `<= 60` detik termasuk jeda penutup).
- TypeScript check: `npx tsc --noEmit` -> exit `0` (`0` error).
- Shared kit check (`node motion-video-plugin/scripts/sync-motion-kit.mjs check output/negeri-dongeng/kacamata-loket-kelurahan`):
  ```text
  KIT CHECK: PASS
  ```

## 3. Visual Still Frame & Texture Audit — PASS
Semua still diekspor langsung dari `out/kacamata-loket-kelurahan.mp4` dan digabungkan pada `out/qa-stills/contact-sheet.png` (10 frame dari 5 adegan), ditambah overlay zona aman (`safe_cover.png`, `safe_01_hook.png`, `safe_07_card15.png`, `safe_10_payoff.png`) serta perbandingan sebelum/sesudah tekstur (`out/qa-stills/frame-180-flat.png`, `--props=notex.json`):
- **S01 (`mp4_01.png`, `mp4_02.png`, `safe_cover.png`):** Kontras `LOKET 1` yang cepat menggeser formulir kosong melawan `LOKET 2` Pak Haris dengan `2` pasang kacamata baca dan gelas pulpen biru terbaca tajam sejak 3 detik pertama. Badge `NEGERI DONGENG`, judul 2 baris `Kacamata Loket Kelurahan`, dan caption `itu loket` / `2 kacamata` berada 100% di dalam zona aman tanpa tumpang tindih.
- **S02 (`mp4_03.png`, `mp4_04.png`, `mp4_05.png`):** Bilik loket jam `07.00` dengan rak berkas terisi rapi, Pak Haris mengelap lalu menyodorkan kacamata kepada ibu sepuh dan anak kecil disertai chip `"Pakai dulu, Bu."`; paruh kedua menampilkan ibu sepuh berkacamata mengisi formulir bersama Pak Haris, jam `13.15`, kotak makan siang hijau tertutup, serta antrean warga panjang.
- **S03 (`mp4_06.png`):** Bilik kantor sore sepi di bawah lampu meja redup dengan tumpukan berkas tinggi, kacamata baca bergagang retak terlilit selotip, dan amplop honor cokelat tipis di atas meja kayu depan Pak Haris yang duduk sunyi.
- **S04 (`mp4_07.png`, `mp4_08.png`, `safe_07_card15.png`):** Kartu waktu besar `15 TAHUN` (tanpa tekstur) terbaca tajam 100% di dalam zona aman; Pak Haris berambut putih berdiri sebagai warga biasa di gedung baru memegang formulir jauh dari matanya tanpa kacamata.
- **S05 (`mp4_09.png`, `mp4_10.png`, `safe_10_payoff.png`):** Ruang pelayanan baru bermandi cahaya pagi keemasan menampilkan petugas muda membuka kotak kaca kacamata, kilas hangat ibu sepuh & anak kecil di atas `LOKET 3`, Pak Haris memakai kacamatanya, serta kotak kaca berplakat `"Kacamata Loket Pak Haris"` berjajar di `LOKET 1`, `LOKET 2`, dan `LOKET 3` dengan bangku & tanaman mengisi sepertiga bawah di luar pita caption.
- **Before/After Texture (`frame-180-flat.png` vs `mp4_02.png`):** `TextureProvider` aktif pada dinding plester, meja kayu loket, lantai ubin, tirai jendela, dan pepohonan halaman; tokoh, papan loket, kartu waktu, caption, dan badge tetap polos.
- **Accidental faces:** Tidak ditemukan bentuk tangan atau celah yang terbaca sebagai wajah pada seluruh still.

## 4. Audio-Visual Sync, Narration Over Bed & Loudness — PASS (Terukur, Belum Didengarkan)
- **Narasi:** Edge-TTS `id-ID-ArdiNeural`, 120 kata pada kecepatan normal (`+0%`), durasi suara nyata `58,19` detik (`lastWordEndSeconds: 57,91` detik) diikuti hold penutup `24+` frame (total `58,87` detik). Tidak ada potongan narasi di pergantian adegan.
- **Audio & SFX Plan:** Musik bed `volume: 0.2`, `34` cue SFX untuk `58,87` detik (~`1,73` detik/cue, memenuhi `secondsPerCue <= 2`), volume tiap peran berada dalam rentang `cueVolumes` Negeri Dongeng (`loop 0.04–0.06`, `movement 0.15–0.17`, `accent 0.25–0.32`).
- **Narration Over the Bed (`300–3500 Hz`, terukur di `out/render-raw.mp4` vs `public/audio/narration.mp3`):**
  - S01 (2–10 dtk): mix `-24,7 dB`, narasi `-25,1 dB` -> bed `-35,2 dB` (**+10,1 dB** di atas bed, target `>= +5 dB`)
  - S02 (15–23 dtk): mix `-24,5 dB`, narasi `-24,7 dB` -> bed `-38,0 dB` (**+13,3 dB** di atas bed, target `>= +5 dB`)
  - S05 (46–54 dtk): mix `-24,8 dB`, narasi `-25,6 dB` -> bed `-32,5 dB` (**+6,9 dB** di atas bed, target `>= +5 dB`)
- **Loudness Audit (`node motion-video-plugin/scripts/master-audio.mjs --check out/kacamata-loket-kelurahan.mp4`):**
  ```json
  {
    "file": "output/negeri-dongeng/kacamata-loket-kelurahan/out/kacamata-loket-kelurahan.mp4",
    "integratedLufs": -14,
    "truePeakDb": -2.2,
    "errors": []
  }
  ```
- **Catatan kejujuran:** Seluruh angka audio di atas **terukur secara otomatis**; pemutaran audio dan video secara langsung belum didengarkan/ditonton manusia.

## 4b. Camera & Render Motion Audit — PASS
- **Camera Plan (`node motion-video-plugin/scripts/check-camera-plan.mjs output/negeri-dongeng/kacamata-loket-kelurahan`):**
  ```json
  {
    "errors": [],
    "stats": {
      "keys": 34,
      "moves": 15,
      "secondsPerMove": 4.03,
      "biggestPan": 285,
      "peakPanSpeed": 3.7,
      "peakAccentSpeed": 24.1,
      "peakZoomPercent": 3.5,
      "longestStillSeconds": 2.6,
      "focusPulls": 0
    },
    "targetsChecked": true
  }
  ```
- **Pixel-Level Motion (`node motion-video-plugin/scripts/check-render-motion.mjs out/kacamata-loket-kelurahan.mp4 output/negeri-dongeng/kacamata-loket-kelurahan --strips out/qa-stills/jumps`):**
  - `errors: []`, `frames: 1766`, `cuts: 3`, `longestFrozenSeconds: 0`.
  - 1 frame yang ditandai `inspect` telah dibuka dan diperiksa pada strip `out/qa-stills/jumps/frame-1136.png`:
    - `frame-1136.png`: bukaan transisi `iris` terencana dengan tepi hangat yang membuka dari ruang gelap S03 menuju ruang baru dan kartu `15 TAHUN` di S04 — bukan cacat.
- Pemutaran penuh video belum ditonton langsung; kehalusan gerak diverifikasi lewat kurva kamera dan pemeriksaan strip piksel.

## 5. Caption, Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** PASS. Memuat `CoverBadge` `NEGERI DONGENG` dan judul 2 baris `Kacamata Loket Kelurahan`, terbaca tajam di dalam potongan tengah 3:4 (`y 240–1680`) tanpa menabrak papan `LOKET 1`/`LOKET 2`.
- **Safe Area Captions:** PASS. `NarrationCaptions` memakai `public/audio/narration-words.json`, berpusat di `y = 1344`, 1–2 kata per tampilan, tidak menutupi titik fokus dan bebas dari zona merah `safe-area-1080x1920.png`.
- **Pemeriksaan 10 Still Kata dari MP4 Final (`out/qa-stills/caption-sync-sheet.png`):** PASS (`10/10` cuplikan pada +0,12 detik setelah awal kata Edge-TTS `WordBoundary` menampilkan teks sesuai narasi: `Di kelurahan`, `2 kacamata`, `07.00`, `Pakai`, `dari`, `Ia menatap`, `15 tahun`, `tanpa`, `menemani`, `tiap`).
- **STT Caption Sync Check (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2 — tidak ditandai PASS).** `faster-whisper` belum terpasang pada Python lokal mesin Windows ini (`faster-whisper is not installed for this Python`), dan ElevenLabs dilarang dipakai oleh aturan mesin ini. Waktu kata berasal langsung dari `WordBoundary` resmi Edge-TTS (`wordTimingMethod: edge-tts-word-boundary`).
- **Who-is-Who:** Seluruh tokoh digambar penuh (bukan stand-in abstrak) dengan peran dan pakaian pembeda jelas (Pak Haris berkemeja khaki -> kemeja kasual abu-biru berambut putih di S04–S05, petugas loket pertama berkemeja abu-biru, ibu sepuh berkerudung hijau-abu & anak berkaus oranye, serta petugas loket muda berseragam biru-abu di S05).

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
