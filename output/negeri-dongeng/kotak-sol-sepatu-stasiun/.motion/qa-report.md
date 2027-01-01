# QA Report: Kotak Sol Sepatu Stasiun — Kotak Kaleng Kecil di Lapak Pak Maman

- **Project:** `output/negeri-dongeng/kotak-sol-sepatu-stasiun`
- **Channel:** Negeri Dongeng (`@negeridongeng`)
- **Final MP4:** `out/kotak-sol-sepatu-stasiun.mp4`
- **Cover Still:** `out/cover.png` (frame 30)
- **Date:** 2026-12-31
- **Overall Status:** **PASSED** (dengan catatan transparan pada poin 5 bahwa STT lokal `faster-whisper` tidak dapat dijalankan di mesin Windows ini)

---

## 1. File & Playability Integrity — PASS
- `out/kotak-sol-sepatu-stasiun.mp4` ada dan non-kosong (`71.290.857` byte / `71,3 MB`).
- Metadata `ffprobe`:
  - Video stream: `h264` (High), `1080x1920` (9:16), `30/1` fps, `1785` frame, durasi `59.500000` detik
  - Audio stream: `aac`, `48000 Hz`, stereo, durasi `59.600000` detik
  - Format duration: `59.600000` detik, bit rate `9.569.242 bps`
- Render log bebas dari peringatan font (`[motion-kit fonts] not bundled` tidak muncul).

## 2. Specification Conformance & Shared Kit — PASS
- Dimensi: `1080x1920` (cocok dengan `.motion/production-spec.json`).
- Frame rate: `30 fps` (cocok dengan spec).
- Durasi: video stream `59,50` detik (`1785 / 30`), container format `59,60` detik (tambahan padding codec AAC `0,10` detik; aman di bawah batas keras pemilik `<= 60` detik termasuk jeda penutup).
- TypeScript check: `npx tsc --noEmit` -> exit `0` (`0` error).
- Shared kit check (`node motion-video-plugin/scripts/sync-motion-kit.mjs check output/negeri-dongeng/kotak-sol-sepatu-stasiun`):
  ```text
  KIT CHECK: PASS
  ```

## 3. Visual Still Frame & Texture Audit — PASS
Semua still akhir diekspor langsung dari `out/kotak-sol-sepatu-stasiun.mp4` dan digabungkan pada `out/qa-stills/contact-sheet.png` (10 frame dari 5 adegan), ditambah 4 overlay zona aman (`safe_cover.png`, `safe_hook.png`, `safe_card10.png`, `safe_payoff.png`) serta perbandingan sebelum/sesudah tekstur (`out/qa-stills/texture-off-180.png` vs `mp4_02.png`, `--props` `{"texture":false}`):
- **S01 (`mp4_01.png`, `mp4_02.png`, `mp4_03.png`, `safe_cover.png`, `safe_hook.png`):** Kontras lapak pertama berpapan `TARIF` melawan lapak terpal biru Pak Maman dengan kotak perkakas kayu dan `1` kaleng cadangan di bawah papan `STASIUN PAGI` terbaca tajam sejak 3 detik pertama. Badge `NEGERI DONGENG`, judul cover 2 baris `Kotak Sol Sepatu Stasiun`, dan caption berada 100% di dalam area aman hijau `safe-area-1080x1920.png`.
- **S02 (`mp4_04.png`, `mp4_05.png`, `mp4_06.png`):** Jam dinding stasiun `06.00` terbaca tajam di atas Pak Maman yang menyambut pelamar kerja bermap cokelat, menjahit cepat sepatu pantofel, menolak halus uang ongkos, hingga pan menyamping ke detail jari berplester bersih (tanpa darah) dan kotak receh tipis.
- **S03 (`mp4_07.png`):** Sore hujan di bawah terpal biru bocor yang kendur, satu bohlam redup menyala di atas Pak Maman yang mengurut jarinya di samping `1` jarum sol patah, tetesan air jatuh ke ember plastik foreground.
- **S04 (`mp4_08.png`, `safe_card10.png`):** Kartu waktu besar `10 TAHUN` (tanpa tekstur) dengan jam berputar berjarak lega dan 100% di dalam zona aman; kamera turun menampakkan Pak Maman berambut putih (terpasang presisi di kepala) mengikat kotak perkakas kayunya di tengah gerimis.
- **S05 (`mp4_09.png`, `mp4_10.png`, `safe_payoff.png`):** Pria berkemeja rapi memayungi Pak Maman dengan kilas `5 MNT` di langit keemasan di atas atap kios, ditutup cahaya pagi keemasan + `<LandBloom>` saat kunci kios baru berpindah ke tangan Pak Maman di depan `KIOS SOL` beratap permanen bersama para pelanggan lama.
- **Before/After Texture (`texture-off-180.png` vs `mp4_02.png`):** `TextureProvider` aktif pada dinding stasiun (`plaster`/`stucco`), trotoar (`patches`/`stone`), kotak kayu dan bangku (`wood`/`woodV`), terpal dan tirai (`fabric`), serta pepohonan (`Foliage`/`GrassTuft`); tokoh, papan teks, jam, kartu `10 TAHUN`, caption, dan badge tetap polos.
- **Accidental faces:** Tidak ditemukan bentuk tangan atau celah yang terbaca sebagai wajah pada seluruh still.

## 4. Audio-Visual Sync, Narration Over Bed & Loudness — PASS (Terukur, Belum Didengarkan)
- **Narasi:** Edge-TTS `id-ID-ArdiNeural`, 119 kata pada kecepatan normal (`+0%`), durasi suara nyata `58,82` detik (`lastWordEndSeconds: 58,03` detik) diikuti jeda penutup `>= 24` frame (total `59,50` detik). Tidak ada potongan narasi di pergantian adegan.
- **Audio & SFX Plan:** Musik bed `volume: 0.2`, `34` cue SFX untuk `59,50` detik (~`1,75` detik/cue, memenuhi `secondsPerCue <= 2`), volume tiap peran berada dalam rentang `cueVolumes` Negeri Dongeng (`loop 0.05–0.06`, `movement 0.15–0.17`, `accent 0.25–0.31`).
- **Narration Over the Bed (`300–3500 Hz`, terukur di `out/render-raw.mp4` vs `public/audio/narration.mp3`):**
  - S01 (2–10 dtk): mix `-24,5 dB`, narasi `-24,8 dB` -> bed `-36,3 dB` (**+11,5 dB** di atas bed, target `>= +5 dB`)
  - S02 (15–23 dtk): mix `-24,4 dB`, narasi `-24,7 dB` -> bed `-36,2 dB` (**+11,5 dB** di atas bed, target `>= +5 dB`)
  - S05 (47–55 dtk): mix `-24,8 dB`, narasi `-25,3 dB` -> bed `-34,4 dB` (**+9,1 dB** di atas bed, target `>= +5 dB`)
- **Loudness Audit (`node motion-video-plugin/scripts/master-audio.mjs --check out/kotak-sol-sepatu-stasiun.mp4`):**
  ```json
  {
    "file": "output/negeri-dongeng/kotak-sol-sepatu-stasiun/out/kotak-sol-sepatu-stasiun.mp4",
    "integratedLufs": -13.9,
    "truePeakDb": -2,
    "errors": []
  }
  ```
- **Catatan kejujuran:** Seluruh angka audio di atas **terukur secara otomatis**; pemutaran audio dan video secara langsung belum didengarkan/ditonton manusia.

## 4b. Camera & Render Motion Audit — PASS
- **Camera Plan (`node motion-video-plugin/scripts/check-camera-plan.mjs output/negeri-dongeng/kotak-sol-sepatu-stasiun`):**
  ```json
  {
    "errors": [],
    "stats": {
      "keys": 34,
      "moves": 15,
      "secondsPerMove": 4.07,
      "biggestPan": 285,
      "peakPanSpeed": 3.5,
      "peakAccentSpeed": 23,
      "peakZoomPercent": 3.2,
      "longestStillSeconds": 2.3,
      "focusPulls": 0
    },
    "targetsChecked": true
  }
  ```
- **Pixel-Level Motion (`node motion-video-plugin/scripts/check-render-motion.mjs out/kotak-sol-sepatu-stasiun.mp4 output/negeri-dongeng/kotak-sol-sepatu-stasiun --strips out/qa-stills/jumps`):**
  ```json
  {
    "errors": [],
    "inspect": [],
    "stats": {
      "frames": 1785,
      "cuts": 1,
      "longestFrozenSeconds": 0
    }
  }
  ```
- Pemutaran penuh video belum ditonton langsung; kehalusan gerak diverifikasi lewat kurva kamera dan analisis piksel `check-render-motion.mjs` (`0` error, `0` jump yang perlu diperiksa, `0` detik beku).

## 5. Caption, Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** PASS. Memuat `CoverBadge` `NEGERI DONGENG` dan judul 2 baris `Kotak Sol Sepatu Stasiun` dengan kontras tinggi di dalam potongan tengah 3:4 (`y 240–1680`) dan area aman hijau.
- **Safe Area Captions:** PASS. `NarrationCaptions` memakai `public/audio/narration-words.json`, berpusat di `y = 1344`, 1–2 kata per tampilan, bebas dari zona merah `safe-area-1080x1920.png`.
- **Pemeriksaan 10 Still Kata dari MP4 Final (`out/qa-stills/caption-sync-sheet.png`):** PASS (`10/10` cuplikan pada `+0,12` detik setelah awal kata Edge-TTS `WordBoundary` menampilkan teks sesuai narasi: `Di trotoar`, `sobek`, `baru`, `06.00`, `Duduk`, `Jarinya`, `1 jarumnya`, `10 tahun`, `datang`, `ke tangannya`).
- **STT Caption Sync Check (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2 — tidak ditandai PASS).** `faster-whisper` tidak dapat dijalankan di mesin Windows ini (`STT alignment failed: whisper could not start: spawnSync python3 EACCES`), dan ElevenLabs dilarang dipakai oleh aturan mesin ini. Waktu kata berasal langsung dari `WordBoundary` resmi Edge-TTS (`wordTimingMethod: edge-tts-word-boundary`).
- **Who-is-Who:** Seluruh tokoh digambar penuh (bukan stand-in abstrak) dengan peran dan pakaian harian masa kini yang jelas (Pak Maman berkemeja biru pudar + celemek pinggang -> kemeja cokelat hangat berambut putih di S04–S05, tukang sol pertama berkemeja abu-biru, pelamar kerja berkemeja putih bermap cokelat -> pria berkemeja kerja rapi membawa payung di S05, serta pelanggan lama berpakaian hangat).

## 6. Skill Process Audit — PASS
| Skill | Invoked for this video | Notes |
| :--- | :--- | :--- |
| `motion-new-video` | Ya | Orkestrasi 6 gate berurutan |
| `motion-brainstorming` | Ya | Gate 1 (`.motion/creative-brief.md`) |
| `motion-scriptwriting` | Ya | Gate 2 (`.motion/script.md`, 119 kata) |
| `motion-style-direction` | Ya | Gate 3 (`.motion/style-selection.yaml`, `style-direction.md`, `style-tokens.json`) |
| `motion-storyboarding` | Ya | Gate 4 (`.motion/storyboard.md`, 5 adegan) |
| `motion-voice-production` | Ya | Edge-TTS `id-ID-ArdiNeural` + `WordBoundary` (`.motion/audio-manifest.json`) |
| `motion-production-planning` | Ya | Gate 5 (`scripts/build-spec.mjs` -> `.motion/production-spec.json`) |
| `motion-remotion-bridge` | Ya | Gate 6 implementasi kode Remotion, `sync-motion-kit`, render & mastering |
| `remotion-best-practices` | Ya | Dibaca sebelum menulis kode |
| `remotion-markup` | Ya | Dibaca dan diterapkan (`useCurrentFrame` di leaf, zero CSS transition) |
| `remotion-captions` | Ya | Dibaca dan diterapkan (`NarrationCaptions` + `wordsToCaptions`) |
| `remotion-render` | Ya | Dibaca dan diterapkan (`npx remotion render` + `still`) |
| `motion-video-qa` | Ya | Audit 7 poin ini |
| `motion-upload-copy` | Ya | `UPLOAD.md` + `output/negeri-dongeng/README.md` |

## 7. Sign-Off
- **Status:** READY FOR GATE 6 DELIVERY (menunggu peninjauan akhir pemilik)
- **Date:** 2026-12-31
