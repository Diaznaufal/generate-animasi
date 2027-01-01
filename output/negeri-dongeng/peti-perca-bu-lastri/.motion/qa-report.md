# Remotion Video QA Report: Peti Perca Bu Lastri — Potongan Kain Merah Putih di Bawah Meja Penjahit

## 1. Render Output Verification
- **Output File:** `output/negeri-dongeng/peti-perca-bu-lastri/out/peti-perca-bu-lastri.mp4`
- **Cover Still:** `output/negeri-dongeng/peti-perca-bu-lastri/out/cover.png` (frame 30, 00:01)
- **Before/After Texture Still:** `output/negeri-dongeng/peti-perca-bu-lastri/out/qa-stills/no-texture-180.png` (`{"texture":false}`)
- **File Exists & Size:** 94.19 MB (98,760,889 bytes > 0)
- **Status:** PASS (dengan catatan terbuka keterbatasan host Windows untuk STT Whisper lokal karena `python3` / modul `faster_whisper` belum terpasang, serta pemutaran penuh audio/video belum didengarkan atau ditonton langsung oleh telinga/mata manusia)

## 2. Technical Conformance

| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` (H.264) | PASS |
| **FPS** | `30` | `30/1` | PASS |
| **Total Frames** | `1750` | `1750` | PASS |
| **Duration (s)** | `58.33s` (batas <= 60s) | `58.400000s` (AAC stereo 48 kHz, <= 60s) | PASS |
| **TypeScript Check** | `tsc --noEmit` 0 error | `TSC: PASS` (`tsc=0`) | PASS |
| **Shared Kit Check** | `KIT CHECK: PASS` | `KIT CHECK: PASS` (`sync-motion-kit.mjs check`) | PASS |

## 3. Audio-Visual Synchronization, Camera & Loudness
- **Audio Overlap / Cutoff:** Tidak terdeteksi pemotongan bicara. Kata terakhir `"rapi"` berakhir pada `56,658 s` (frame 1700), berkas narasi selesai di `57,503 s` (frame 1726), dan video berakhir pada frame 1750 (`58,40 s`), menyisakan 24 frame ruang napas di gambar payoff. Sepuluh kata terakhir di `narration-words.json` bersih tanpa judul atau catatan skrip.
- **Narration over Bed (speech band 300–3500 Hz, terukur via `ffmpeg volumedetect`, bukan didengar telinga):**
  - Campuran (`out/render-raw.mp4`, 0–56 s): `mean_volume: -25.1 dB` (`max_volume: -2.1 dB`)
  - Narasi tunggal (`public/audio/narration.mp3`, 0–56 s): `mean_volume: -25.5 dB` (`max_volume: -2.8 dB`)
  - Estimasi bed + SFX pada pita bicara: `-35.7 dB` -> narasi berada **+10.2 dB** di atas bed (target `>= 5 dB`: **PASS**).
- **Sound Contract (`channel-defaults.json`):** Musik bed `0.2`, 35 cue SFX pada 58,40 detik (~1,67 dtk/cue, memenuhi target `secondsPerCue: 2`), seluruh volume cue dalam rentang `loop`/`movement`/`accent`. Catatan jujur: pemutaran audio belum didengarkan langsung oleh telinga manusia.
- **Captions:** Menggunakan `NarrationCaptions` dari `src/kit/` dengan timing per kata `public/audio/narration-words.json` (`edge-tts-word-boundary`, 121 kata, `atempo=1.03`), penggantian angka `15 tahun`, `07.00`, `2 gulung`, posisi `y = 1344` di dalam safe zone (`bottom >= 320px`).
- **Caption sync vs STT (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2)** — `STT alignment failed: whisper could not start: spawnSync python3 EACCES` karena `python3` / modul `faster_whisper` belum terpasang di mesin Windows ini (aturan mesin ini juga melarang panggilan ElevenLabs). Oleh karena itu caption sync STT **tidak ditandai PASS**; waktu kata berasal langsung dari `WordBoundary` Edge-TTS (disesuaikan faktor `1.03` yang sama dengan audio) dan sudah diperiksa pada 12 still tersebar dari awal hingga akhir (disarankan disimak sekilas oleh pemilik sebelum unggah).
- **Camera plan (`check-camera-plan.mjs`):** **PASS** (`errors: []`, `targetsChecked: true`, `keys: 36`, `moves: 13`, `secondsPerMove: 4.61`, `biggestPan: 285`, `peakPanSpeed: 7.9`, `peakAccentSpeed: 24.5`, `peakZoomPercent: 2.1`, `longestStillSeconds: 3.2`, `focusPulls: 0`, `TextureProvider` aktif di `src/`).
- **Render motion (`check-render-motion.mjs`):** **PASS** (`errors: []`, `frames: 1750`, `cuts: 5`, `longestFrozenSeconds: 0`). Dua frame masuk daftar `inspect` (`154` dan `1106`) dan strip keduanya sudah diperiksa secara visual:
  - `jumps/frame-154.png`: `lightBeat` sweep cahaya hangat terencana di S01 saat peti kain perca tersorot (bukan cacat).
  - `jumps/frame-1106.png`: transisi lingkaran `iris` terencana dari peti perca S03 menuju kartu `15 TAHUN` S04 (bukan cacat).
  - Catatan jujur: pemutaran video penuh belum ditonton langsung.
- **Loudness (`master-audio.mjs --check`):** **PASS** (`integratedLufs: -14`, target `-14 ± 1 LUFS`; `truePeakDb: -2.1`, batas `<= -1.0 dB`; `errors: []`).

## 4. Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** `CoverBadge` `NEGERI DONGENG` dan judul `"Peti Perca Bu Lastri"` (`titleSize=58`) terbaca jelas di atas dua kios penjahit pasar lama; seluruh teks berada 100% di dalam kotak aman hijau `safe-area-1080x1920.png` (`safe-0030.png`) dan crop 3:4 (`y 240–1680`). **PASS**.
- **Who-is-who & karakter:** Seluruh tokoh adalah karakter komposit harian Indonesia (`Figure` dari `src/art/Kit.tsx`) tanpa wajah dan tanpa wajah tak sengaja. Bu Lastri dikenali konsisten dari blus hijau-abu hangat dan pita meteran kuning di leher (S01–S03) lalu kerudung abu-perak dan postur agak membungkuk (S04–S05), orang tua buruh dan anak berseragam merah putih (S02), pemilik kios sebelah di depan etalase gaun pesta (S01–S02), serta barisan alumni dewasa berseragam guru khaki, perawat putih, dan pegawai biru (S05). **PASS**.

## 5. Skill Process Audit

| Skill | Invoked for this video | Notes |
| :--- | :--- | :--- |
| `motion-voice-production` | Ya | Edge-TTS `id-ID-ArdiNeural` (`+0%` + `atempo=1.03`), `WordBoundary`, `audio-manifest.json` |
| `motion-production-planning` | Ya | `scripts/build-spec.mjs` -> `.motion/production-spec.json` |
| `motion-remotion-bridge` | Ya | `sync-motion-kit` (`KIT CHECK: PASS`), `DepthStage`, `Cinema`, `TextureProvider`, `TransitionSeries` |
| `remotion-best-practices` | Ya | Dibaca sebelum menulis kode |
| `remotion-markup` | Ya | Dibaca sebelum menulis kode; pure frame-driven `interpolate`/`Easing`, tanpa CSS animation |
| `remotion-captions` | Ya | Dibaca sebelum menulis kode; `wordsToCaptions` + `NarrationCaptions` |
| `remotion-render` | Ya | Render MP4 + ekspor cover & QA stills |
| `motion-video-qa` | Ya | Audit teknis, loudness, render motion, SNR, safe-area overlay, dan inspeksi visual still dari MP4 final |
| `motion-upload-copy` | Ya | Dijalankan setelah QA visual lulus (membaca `no-ai-tells.md` & `platform-limits.md`) |

## 6. Visual Inspection of Key Stills (Final MP4 + Safe-Area Overlay)

Satu putaran perbaikan visual dilakukan berdasarkan inspeksi 9 stills pratinjau sebelum render final `out/peti-perca-bu-lastri.mp4`:
1. **`TimeLeapCard15Y` (S04):** Kartu dilebarkan (`640 px`) dan jarak ikon jam kiri serta orbit matahari-bulan kanan direnggangkan dengan teks `"15 TAHUN"` (`size=58`) agar tidak tumpang tindih dan tetap 100% di zona aman (`safe-1135.png`).
2. **Bangku duduk Bu Lastri (S03):** Menambahkan bangku kayu penjahit tepat di bawah tubuh Bu Lastri yang duduk (`sit=0.62`) agar tampak bertumpu alami (`safe-0960.png`).
3. **Tutup peti kayu `ScrapChest` (S01–S05):** Tutup peti terbuka digambar rapi di belakang tepi belakang peti alih-alih menjulang vertikal menutupi meja mesin jahit (`safe-0180.png`, `safe-1680.png`).
4. **Penempatan mesin jahit baru, jarak barisan alumni & intensitas `LandBloom` (S05):** Mesin jahit baru muncul mulus dari opacity `0` tepat saat kata `"mesin"` tanpa bayangan transparan dini, barisan tiga alumni depan diberi jarak rapi tanpa lengan saling silang, dan kekuatan `LandBloom` diturunkan ke `0.42` agar pendar emas tetap hangat tanpa memutihkan detail meja (`safe-1680.png`).

| Frame # | Scene | Visual Checks (Contrast, Clipping, Safe Area, Esthetics) | Status |
| :--- | :--- | :--- | :--- |
| `30` (`safe-0030.png` / `out/cover.png`) | `S01_Hook_DuaKios` | `CoverBadge` `NEGERI DONGENG`, judul `"Peti Perca Bu Lastri"`, etalase gaun pesta vs kios kayu, dan caption `"itu kios"` 100% di dalam zona aman | PASS |
| `180` (`safe-0180.png` vs `no-texture-180.png`) | `S01_Hook_DuaKios` | Tekstur buku cerita aktif pada dinding plester, kayu kios, dan peti perca; Bu Lastri, mesin jahit tua, dan peti kain merah putih bersih di zona aman | PASS |
| `290` (`final-0290.png`) | `S01_Hook_DuaKios` | Pull-back lorong pasar dua kios, pot tanaman dan rumput foreground mengisi sepertiga bawah tanpa menutupi caption `"seragam"` | PASS |
| `430`, `560`, `680`, `790` (`contact-sheet.png`) | `S02_Rutinitas_PercaSeragam` | Jam dinding `07.00`, rak benang penuh, keluarga buruh & anak berseragam merah putih, penyerahan seragam rapi, koin receh, dan pemilik kios sebelah melirik `"?"` lewat jendela — semua di zona aman | PASS |
| `960` (`safe-0960.png`) | `S03_Keraguan_DuaBenang` | Hujan malam di luar jendela, rak benang tinggal `2` gulung dengan angka `"2"` jelas di zona aman, gantungan kosong, Bu Lastri duduk kokoh di bangku kayu menatap peti perca | PASS |
| `1135` (`safe-1135.png`) & `1260` (`final-1260.png`) | `S04_Lompatan_TutupMesin` | Kartu `15 TAHUN` lega 100% di zona aman, lalu Bu Lastri berambut perak menyelimuti mesin jahit tua dengan kain penutup bertekstur kain | PASS |
| `1470` (`final-1470.png`) & `1680` (`safe-1680.png`) | `S05_Payoff_BarisanSeragam` | Pintu kayu terbuka ke cahaya pagi emas, mesin jahit baru di meja, peti kayu terisi gulungan kain baru cerah, dan barisan alumni berseragam guru/perawat/pegawai rapi di zona aman | PASS |

Contact sheet gabungan 12 frame dari MP4 final tersimpan di `out/qa-stills/contact-sheet.png`.

## 7. Final Recommendation
- **Verdict:** READY FOR OWNER REVIEW (Gate 6) — seluruh pemeriksaan teknis (`1080x1920`, `30 fps`, `58,40 dtk <= 60 dtk`), loudness (`-14,0 LUFS`, `-2,1 dBTP`), kamera, render motion (`0` error), kit check (`PASS`), SNR narasi (`+10,2 dB`), safe-area overlay, dan inspeksi visual 12 stills dari MP4 final lulus; pemeriksaan audio telinga dan STT Whisper (`python3`/`faster_whisper` belum terpasang di host Windows) dicatat terbuka untuk ditinjau sekilas oleh pemilik.
