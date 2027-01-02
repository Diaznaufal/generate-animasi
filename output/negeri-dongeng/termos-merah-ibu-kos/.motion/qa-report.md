# Remotion Video QA Report: Termos Merah Ibu Kos — Tiga Termos Jahe di Teras Bu Ratna

## 1. Render Output Verification
- **Output File:** `output/negeri-dongeng/termos-merah-ibu-kos/out/termos-merah-ibu-kos.mp4`
- **Cover Still:** `output/negeri-dongeng/termos-merah-ibu-kos/out/cover.png` (frame 30, 00:01)
- **Before/After Texture Still:** `output/negeri-dongeng/termos-merah-ibu-kos/out/qa-stills/no-texture-195.png` (`{"texture":false}`)
- **File Exists & Size:** 70.44 MB (73,866,172 bytes > 0)
- **Status:** PASS (dengan catatan terbuka keterbatasan host Windows untuk STT Whisper lokal karena `python3` / modul `faster_whisper` belum terpasang, serta pemutaran penuh audio/video belum didengarkan atau ditonton langsung oleh telinga/mata manusia)

## 2. Technical Conformance

| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` (H.264) | PASS |
| **FPS** | `30` | `30/1` | PASS |
| **Total Frames** | `1743` | `1743` | PASS |
| **Duration (s)** | `58.10s` (batas <= 60s) | `58.200000s` (AAC stereo 48 kHz, <= 60s) | PASS |
| **TypeScript Check** | `tsc --noEmit` 0 error | `TSC: PASS` (exit code 0) | PASS |
| **Shared Kit Check** | `KIT CHECK: PASS` | `KIT CHECK: PASS` (`sync-motion-kit.mjs check`) | PASS |

## 3. Audio-Visual Synchronization, Camera & Loudness
- **Audio Overlap / Cutoff:** Tidak terdeteksi pemotongan bicara. Kata terakhir `"Lebaran"` berakhir pada `56,569 s` (frame 1698), berkas narasi selesai di `57,404 s` (frame 1723), dan video berakhir pada frame 1743 (`58,20 s`), menyisakan 20–45 frame ruang napas pada gambar payoff. Dua belas kata terakhir di `narration-words.json` bersih tanpa judul atau catatan skrip (`termos merah baru berjejer di bangku dan terasnya selalu ramai saat Lebaran`).
- **Narration over Bed (speech band 300–3500 Hz, terukur via `ffmpeg volumedetect`, bukan didengar telinga):**
  - Campuran (`out/render-raw.mp4`, 0–56 s): `mean_volume: -24.3 dB` (`max_volume: -2.9 dB`)
  - Narasi tunggal (`public/audio/narration.mp3`, 0–56 s): `mean_volume: -24.6 dB` (`max_volume: -3.1 dB`)
  - Estimasi bed + SFX pada pita bicara: `-36.1 dB` -> narasi berada **+11.5 dB** di atas bed (target `>= 5 dB`: **PASS**).
- **Sound Contract (`channel-defaults.json`):** Musik bed `0.2`, 35 cue SFX pada 58,20 detik (~1,66 dtk/cue, memenuhi target `secondsPerCue: 2`), seluruh volume cue dalam rentang `loop`/`movement`/`accent`. Catatan jujur: pemutaran audio belum didengarkan langsung oleh telinga manusia.
- **Captions:** Menggunakan `NarrationCaptions` dari `src/kit/` dengan timing per kata `public/audio/narration-words.json` (`edge-tts-word-boundary`, 120 kata, `atempo=1.0`), penggantian angka `12 tahun`, `22.00`, `4 kamar`, `3 termos`, posisi `y = 1344` di dalam safe zone (`bottom >= 320px`).
- **Caption sync vs STT (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN** — `STT alignment failed: whisper could not start: spawnSync python3 EACCES` dan modul `faster_whisper` belum terpasang di Python mesin Windows ini (aturan mesin ini juga melarang panggilan ElevenLabs). Oleh karena itu caption sync STT **tidak ditandai PASS**; waktu kata berasal langsung dari `WordBoundary` Edge-TTS tanpa percepatan (`atempo=1.0`) dan sudah diperiksa secara visual pada 12 still tersebar dari awal hingga akhir (disarankan disimak sekilas oleh pemilik sebelum unggah).
- **Camera plan (`check-camera-plan.mjs`):** **PASS** (`errors: []`, `targetsChecked: true`, `keys: 36`, `moves: 18`, `secondsPerMove: 3.31`, `biggestPan: 285`, `peakPanSpeed: 7.8`, `peakAccentSpeed: 23.6`, `peakZoomPercent: 2.7`, `longestStillSeconds: 3.7`, `focusPulls: 0`, `TextureProvider` aktif di `src/`).
- **Render motion (`check-render-motion.mjs`):** **PASS** (`errors: []`, `frames: 1743`, `cuts: 6`, `longestFrozenSeconds: 0`). Dua frame masuk daftar `inspect` (`153` dan `1136`) dan strip keduanya sudah diperiksa secara visual:
  - `jumps/frame-153.png`: `lightBeat` sweep cahaya hangat terencana di S01 saat tiga termos merah tersorot pada kata `"3 termos"` (bukan cacat).
  - `jumps/frame-1136.png`: akhir transisi lingkaran `iris` 18 frame terencana dari S03 menuju kartu `12 TAHUN` S04 (bukan cacat).
  - Catatan jujur: pemutaran video penuh belum ditonton langsung.
- **Loudness (`master-audio.mjs --check`):** **PASS** (`integratedLufs: -13.9`, target `-14 ± 1 LUFS`; `truePeakDb: -3.4`, batas `<= -1.0 dB`; `errors: []`).

## 4. Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** `CoverBadge` `NEGERI DONGENG` dan judul `"Termos Merah Ibu Kos"` (`titleSize=58`) terbaca jelas di atas dua rumah kos di gang malam; seluruh teks berada 100% di dalam kotak aman hijau `safe-area-1080x1920.png` (`safe-0030.png`) dan crop 3:4 (`y 240–1680`). **PASS**.
- **Who-is-who & karakter:** Seluruh tokoh adalah karakter komposit harian Indonesia (`Figure` dari `src/art/Kit.tsx`) tanpa wajah dan tanpa wajah tak sengaja. Bu Ratna dikenali konsisten dari blus hijau-sage hangat dan kerudung krem (S01–S03) lalu kerudung abu-perak (S04–S05), penghuni kos modern berkunci kartu (S01), anak kos perantau berjaket hujan biru dan perantau demam berkain kompres dahi (S02), tetangga di balik pagar (S02), serta barisan alumni dewasa berbusana rapi Lebaran krem, biru kehijauan, dan terakota membawa rantang dan termos merah baru (S05). **PASS**.

## 5. Skill Process Audit

| Skill | Invoked for this video | Notes |
| :--- | :--- | :--- |
| `motion-voice-production` | Ya | Edge-TTS `id-ID-ArdiNeural` (`+0%`, `atempo=1.0`), `WordBoundary`, `audio-manifest.json` |
| `motion-production-planning` | Ya | `scripts/build-spec.mjs` -> `.motion/production-spec.json` |
| `motion-remotion-bridge` | Ya | `sync-motion-kit` (`KIT CHECK: PASS`), `DepthStage`, `Cinema`, `TextureProvider`, `TransitionSeries` |
| `remotion-best-practices` | Ya | Dibaca sebelum menulis kode |
| `remotion-markup` | Ya | Dibaca sebelum menulis kode; pure frame-driven `interpolate`/`Easing`, tanpa CSS animation |
| `remotion-captions` | Ya | Dibaca sebelum menulis kode; `wordsToCaptions` + `NarrationCaptions` |
| `remotion-render` | Ya | Render MP4 + ekspor cover & QA stills |
| `motion-video-qa` | Ya | Audit teknis, loudness, render motion, SNR, safe-area overlay, dan inspeksi visual still dari MP4 final |
| `motion-upload-copy` | Ya | Dijalankan setelah QA visual lulus (membaca `no-ai-tells.md` & `platform-limits.md`, cek panjang karakter lewat skrip) |

## 6. Visual Inspection of Key Stills (Final MP4 + Safe-Area Overlay)

Satu putaran perbaikan visual dilakukan berdasarkan inspeksi 9 stills pratinjau sebelum render final `out/termos-merah-ibu-kos.mp4`:
1. **Arah lengan tokoh yang di-mirror (`flip`) pada S01, S02, dan S05:** Membalik tanda sumbu X lokal untuk tokoh `flip` sehingga tangan Bu Ratna di S01 menjangkau ke kiri tepat ke arah tiga termos merah (`safe-0195.png`), perantau sakit di S02 menerima termos dengan alami (`safe-0640.png`), dan lengan Bu Ratna di S05 terbuka hangat tanpa menabrak tamu di sebelahnya (`safe-1520.png`, `safe-1715.png`).
2. **Bangku duduk Bu Ratna di S03 (`safe-0951.png`):** Melebarkan bangku kayu teras dan menggeser Bu Ratna ke `x=438` agar duduk kokoh di sisi kiri bangku tepat di samping tiga termos merah pudar.
3. **Kesesuaian tuangan ceret jahe & papan `SEWA TETAP / TERMOS GRATIS` di S02 (`safe-0420.png`, `safe-0640.png`):** Menyelaraskan aliran air jahe ke ujung corong ceret, melebarkan papan tarif agar teks punya ruang lega, serta menampilkan kain kompres putih yang jelas di dahi perantau yang demam.
4. **Jarak 5 tokoh, tinggi rumput foreground, tiang listrik, & `LandBloom` di S04–S05 (`safe-1145.png`, `safe-1520.png`, `safe-1715.png`):** Merenggangkan jarak lima tokoh di teras, memangkas kedalaman `GrassTuft` agar tampil seperti rumput alami di tepi bawah, menggeser tiang listrik jauh ke kiri agar tidak tampak seperti palang di puncak atap, dan menurunkan kekuatan `LandBloom` ke `0.48`.

| Frame # | Scene | Visual Checks (Contrast, Clipping, Safe Area, Esthetics) | Status |
| :--- | :--- | :--- | :--- |
| `30` (`safe-0030.png` / `out/cover.png`) | `S01_Hook_DuaKos` | `CoverBadge` `NEGERI DONGENG`, judul `"Termos Merah Ibu Kos"`, kos kunci kartu vs teras tiga termos merah, dan caption `"itu kos"` 100% di dalam zona aman | PASS |
| `195` (`safe-0195.png` vs `no-texture-195.png`) | `S01_Hook_DuaKos` | Tekstur buku cerita aktif pada dinding plester, kayu teras, dan paving gang; Bu Ratna menjangkau tiga termos merah mengepul bersih di zona aman | PASS |
| `294` (`final-0294.png`) | `S01_Hook_DuaKos` | Pull-back membuka kedua rumah kos dan gang malam dengan pendar hangat pada teras Bu Ratna dan caption `"saat"` | PASS |
| `420`, `640`, `792` (`safe-0420.png`, `safe-0640.png`, `contact-sheet.png`) | `S02_Rutinitas_JahePintu` | Jam `22.00`, aliran air jahe ke 3 termos merah, papan `SEWA TETAP / TERMOS GRATIS` lega, penyerahan termos ke perantau sakit berkain kompres, dan tetangga di balik pagar — semua di zona aman | PASS |
| `951` (`safe-0951.png`) | `S03_Keraguan_EmpatKamar` | Hujan malam, `4 KAMAR KOSONG` dengan 4 pintu bergembok kuningan, Bu Ratna duduk kokoh di bangku memegang lutut di samping 3 termos pudar, caption `"nyeri"` di zona aman | PASS |
| `1145` (`safe-1145.png`) & `1275` (`final-1275.png`) | `S04_Lompatan_PagiLebaran` | Kartu `12 TAHUN` lega 100% di zona aman, lalu Bu Ratna tua berambut perak duduk sendiri di teras pagi Lebaran berhias ketupat | PASS |
| `1520` (`safe-1520.png`) & `1715` (`safe-1715.png`) | `S05_Payoff_TerasRamai` | Pagi Lebaran keemasan, 5 tokoh berjarak rapi tanpa silang lengan, 3 termos merah baru mengepul dan rantang susun di bangku kayu, rumput foreground alami di tepi bawah — semua di zona aman | PASS |

Contact sheet gabungan 12 frame dari MP4 final tersimpan di `out/qa-stills/contact-sheet.png`.

## 7. Final Recommendation
- **Verdict:** READY FOR OWNER REVIEW (Gate 6) — seluruh pemeriksaan teknis (`1080x1920`, `30 fps`, `58,20 dtk <= 60 dtk`), loudness (`-13,9 LUFS`, `-3,4 dBTP`), kamera, render motion (`0` error), kit check (`PASS`), SNR narasi (`+11,5 dB`), safe-area overlay, dan inspeksi visual 12 stills dari MP4 final lulus; pemeriksaan audio telinga dan STT Whisper (`python3`/`faster_whisper` belum terpasang di host Windows) dicatat terbuka untuk ditinjau sekilas oleh pemilik.
