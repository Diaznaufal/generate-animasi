# QA Report: Kursi Plastik Parkir IGD — Enam Kursi Merah di Depan Pos Pak Soleh

- **Project:** `output/negeri-dongeng/kursi-plastik-parkir-igd`
- **Channel:** Negeri Dongeng (`@negeridongeng`)
- **Final MP4:** `out/kursi-plastik-parkir-igd.mp4`
- **Cover Still:** `out/cover.png` (frame 30)
- **Date:** 2026-12-30
- **Overall Status:** **PASSED** (dengan catatan transparan di poin 5 bahwa STT lokal `faster-whisper` belum terpasang di Python mesin Windows ini)

---

## 1. File & Playability Integrity — PASS
- `out/kursi-plastik-parkir-igd.mp4` ada dan non-kosong (`64.856.479` byte / `64,9 MB`).
- Metadata `ffprobe`:
  - Video stream: `h264`, `1080x1920`, `30/1` fps
  - Audio stream: `aac`, `48000 Hz`
  - Format duration: `55.700000` detik, bit rate `9.315.113 bps`
- Render log bebas dari peringatan font (`[motion-kit fonts] not bundled` tidak muncul).

## 2. Specification Conformance & Shared Kit — PASS
- Dimensi: `1080x1920` (cocok dengan `.motion/production-spec.json`).
- Frame rate: `30 fps` (cocok dengan spec).
- Durasi: video stream `55,60` detik (`1668 / 30`), container format `55,70` detik (tambahan padding codec AAC `0,10` detik; aman di bawah batas keras pemilik `<= 60` detik termasuk jeda penutup).
- TypeScript check: `npx tsc --noEmit` -> exit `0` (`0` error).
- Shared kit check (`node motion-video-plugin/scripts/sync-motion-kit.mjs check output/negeri-dongeng/kursi-plastik-parkir-igd`):
  ```text
  KIT CHECK: PASS
  ```

## 3. Visual Still Frame & Texture Audit — PASS
Semua still akhir diekspor langsung dari `out/kursi-plastik-parkir-igd.mp4` dan digabungkan pada `out/qa-stills/contact-sheet.png` (10 frame dari 5 adegan), ditambah overlay zona aman (`safe_cover.png`, `safe_01_hook.png`, `safe_07_card15.png`, `safe_10_payoff.png`) serta perbandingan sebelum/sesudah tekstur (`out/qa-stills/frame-180-flat.png`, `--props=notex.json`):
- **S01 (`mp4_01.png`, `mp4_02.png`, `safe_cover.png`, `safe_01_hook.png`):** Kontras `POS 1` berpalang besi merah-putih melawan `POS 2` pos kayu Pak Soleh dengan rompi parkir reflektif, `6` kursi plastik merah, dan termos panas di depan gedung berpapan `IGD` terbaca tajam sejak 3 detik pertama. Badge `NEGERI DONGENG`, judul 2 baris `Kursi Plastik Parkir IGD`, dan caption `IGD itu` / `merah` berada 100% di dalam zona aman tanpa tumpang tindih.
- **S02 (`mp4_03.png`, `mp4_04.png`, `mp4_05.png`):** Jam dinding `02.00` terbaca jelas di atas tokoh tanpa tertutup kepala; ibu dan anak kecil duduk di kursi plastik merah; satu figur Pak Soleh menuang air hangat dari termos lalu berjalan mendekati ayah berkantong obat untuk menolak pelan ongkos parkir (tidak ada duplikasi tokoh).
- **S03 (`mp4_06.png`):** Di dalam pos kayu saat gerimis dini hari, tampak rompi parkir basah menggantung dan menetes di dinding, `1` kursi plastik merah retak di balik jendela kaca bergaris hujan menghadap pendar `IGD`, serta Pak Soleh menatap laci kayu terbuka berisi uang receh tipis di bawah bohlam redup.
- **S04 (`mp4_07.png`, `mp4_08.png`, `safe_07_card15.png`):** Kartu waktu besar `15 TAHUN BERLALU` (tanpa tekstur) terbaca tajam 100% di dalam zona aman dengan jarak bersih antara jam berputar dan teks; ruang rawat berdinding penuh bersih tanpa darah/alat menakutkan, Pak Soleh berambut putih bersandar pas di atas kasur tertutup selimut lembut di samping kursi tamu kosong.
- **S05 (`mp4_09.png`, `mp4_10.png`, `safe_10_payoff.png`):** Cahaya pagi keemasan masuk lewat jendela ruang rawat lebar; perawat muda membawa termos hangat disertai kilas lembut dirinya saat kecil di kursi merah bersama ibunya; warga yang dulu ia bantu datang bergantian mengisi kursi di samping ranjangnya hingga tak pernah kosong.
- **Before/After Texture (`frame-180-flat.png` vs `mp4_02.png`):** `TextureProvider` aktif pada dinding plester, pos parkir kayu, trotoar batu, lantai aspal & kamar, tirai jendela, dan pepohonan; tokoh, papan `IGD`/`POS 1`/`POS 2`, jam `02.00`, kartu `15 TAHUN`, caption, dan badge tetap polos.
- **Accidental faces:** Tidak ditemukan bentuk tangan atau celah yang terbaca sebagai wajah pada seluruh still.

## 4. Audio-Visual Sync, Narration Over Bed & Loudness — PASS (Terukur, Belum Didengarkan)
- **Narasi:** Edge-TTS `id-ID-ArdiNeural`, 120 kata pada kecepatan normal (`+0%`), durasi suara nyata `54,93` detik (`lastWordEndSeconds: 54,07` detik) diikuti hold penutup `24+` frame (total `55,60` detik). Tidak ada potongan narasi di pergantian adegan.
- **Audio & SFX Plan:** Musik bed `volume: 0.2`, `34` cue SFX untuk `55,60` detik (~`1,64` detik/cue, memenuhi `secondsPerCue <= 2`), volume tiap peran berada dalam rentang `cueVolumes` Negeri Dongeng (`loop 0.05–0.06`, `movement 0.15–0.17`, `accent 0.25–0.31`).
- **Narration Over the Bed (`300–3500 Hz`, terukur di `out/render-raw.mp4` vs `public/audio/narration.mp3`):**
  - S01 (2–10 dtk): mix `-24,4 dB`, narasi `-24,8 dB` -> bed `-35,0 dB` (**+10,2 dB** di atas bed, target `>= +5 dB`)
  - S02 (15–23 dtk): mix `-25,1 dB`, narasi `-25,5 dB` -> bed `-35,7 dB` (**+10,2 dB** di atas bed, target `>= +5 dB`)
  - S05 (45–53 dtk): mix `-24,3 dB`, narasi `-24,8 dB` -> bed `-33,9 dB` (**+9,1 dB** di atas bed, target `>= +5 dB`)
- **Loudness Audit (`node motion-video-plugin/scripts/master-audio.mjs --check out/kursi-plastik-parkir-igd.mp4`):**
  ```json
  {
    "file": "output/negeri-dongeng/kursi-plastik-parkir-igd/out/kursi-plastik-parkir-igd.mp4",
    "integratedLufs": -14.1,
    "truePeakDb": -2.3,
    "errors": []
  }
  ```
- **Catatan kejujuran:** Seluruh angka audio di atas **terukur secara otomatis**; pemutaran audio dan video secara langsung belum didengarkan/ditonton manusia.

## 4b. Camera & Render Motion Audit — PASS
- **Camera Plan (`node motion-video-plugin/scripts/check-camera-plan.mjs output/negeri-dongeng/kursi-plastik-parkir-igd`):**
  ```json
  {
    "errors": [],
    "stats": {
      "keys": 34,
      "moves": 15,
      "secondsPerMove": 3.81,
      "biggestPan": 285,
      "peakPanSpeed": 3.6,
      "peakAccentSpeed": 38.4,
      "peakZoomPercent": 3.2,
      "longestStillSeconds": 2.5,
      "focusPulls": 0
    },
    "targetsChecked": true
  }
  ```
- **Pixel-Level Motion (`node motion-video-plugin/scripts/check-render-motion.mjs out/kursi-plastik-parkir-igd.mp4 output/negeri-dongeng/kursi-plastik-parkir-igd --strips out/qa-stills/jumps`):**
  - `errors: []`, `frames: 1668`, `cuts: 9`, `longestFrozenSeconds: 0`.
  - Ketiga frame yang ditandai `inspect` telah dibuka dan diperiksa pada strip piksel:
    - `frame-178.png`: sapuan cahaya hangat (`sweep` beat terencana di S01) pada kata `"merah"` — bukan cacat.
    - `frame-801.png`: akhir crossfade terencana 14 frame dari S02 menuju S03 — bukan cacat.
    - `frame-1042.png`: bukaan transisi `iris` terencana dari pos gerimis S03 menuju ruang rawat dan kartu `15 TAHUN` S04 — bukan cacat.
- Pemutaran penuh video belum ditonton langsung; kehalusan gerak diverifikasi lewat kurva kamera dan pemeriksaan strip piksel.

## 5. Caption, Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** PASS. Memuat `CoverBadge` `NEGERI DONGENG` dan judul 2 baris `Kursi Plastik Parkir IGD`, terbaca tajam di dalam potongan tengah 3:4 (`y 240–1680`) tanpa menabrak papan `POS 1`/`POS 2` atau `IGD`.
- **Safe Area Captions:** PASS. `NarrationCaptions` memakai `public/audio/narration-words.json`, berpusat di `y = 1344`, 1–2 kata per tampilan, tidak menutupi titik fokus dan bebas dari zona merah `safe-area-1080x1920.png`.
- **Pemeriksaan 10 Still Kata dari MP4 Final (`out/qa-stills/caption-sync-sheet.png`):** PASS (`10/10` cuplikan pada +0,12 detik setelah awal kata Edge-TTS `WordBoundary` menampilkan teks sesuai narasi: `IGD itu`, `6 kursi`, `02.00`, `sini`, `ongkos`, `laci`, `15 tahun`, `sendirian`, `bermalam`, `tak pernah`).
- **STT Caption Sync Check (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2 — tidak ditandai PASS).** `faster-whisper` belum terpasang pada Python lokal mesin Windows ini (`faster-whisper is not installed for this Python`), dan ElevenLabs dilarang dipakai oleh aturan mesin ini. Waktu kata berasal langsung dari `WordBoundary` resmi Edge-TTS (`wordTimingMethod: edge-tts-word-boundary`).
- **Who-is-Who:** Seluruh tokoh digambar penuh (bukan stand-in abstrak) dengan peran dan pakaian pembeda jelas (Pak Soleh berrompi parkir oranye reflektif -> baju pasien lembut berambut putih di S04–S05, petugas pos pertama berkemeja abu-biru, ibu berjaket cokelat & anak berkaus oranye, ayah berkemeja hijau membawa kantong obat, perawat muda berseragam putih-biru, serta warga pengunjung di S05).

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
