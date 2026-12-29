# Remotion Video QA Report: Rak Buku Tukang Loak — Tumpukan Buku yang Tak Pernah Ditimbang Pak Darman

## 1. Render Output Verification
- **Output File:** `output/negeri-dongeng/rak-buku-tukang-loak/out/rak-buku-tukang-loak.mp4`
- **Cover Still:** `output/negeri-dongeng/rak-buku-tukang-loak/out/cover.png` (frame 30, 00:01)
- **Before/After Texture Still:** `output/negeri-dongeng/rak-buku-tukang-loak/out/qa-stills/no-texture-190.png` (`{"texture":false}`)
- **File Exists & Size:** 74.20 MB (77,809,216 bytes > 0)
- **Status:** PASS (dengan catatan terbuka keterbatasan host Windows untuk STT Whisper lokal karena `python3`/`faster_whisper` belum terpasang, serta pemutaran penuh audio/video belum didengarkan atau ditonton langsung oleh telinga/mata manusia)

## 2. Technical Conformance

| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` (H.264) | PASS |
| **FPS** | `30` | `30/1` | PASS |
| **Total Frames** | `1713` | `1713` | PASS |
| **Duration (s)** | `57.10s` (batas <= 60s) | `57.200000s` (AAC stereo 48 kHz, <= 60s) | PASS |
| **TypeScript Check** | `tsc --noEmit` 0 error | `tsc=0` | PASS |
| **Shared Kit Check** | `KIT CHECK: PASS` | `KIT CHECK: PASS` (`sync-motion-kit.mjs check`) | PASS |

## 3. Audio-Visual Synchronization, Camera & Loudness
- **Audio Overlap / Cutoff:** Tidak terdeteksi pemotongan bicara. Kata terakhir `"sepi"` mulai pada `54,962 s` dan berkas narasi selesai di `56,276 s` (frame 1689), sementara video berakhir pada frame 1713 (`57,20 s`), menyisakan 24 frame ruang napas di gambar payoff. Sepuluh kata terakhir di `narration-words.json` (`Baca, Pak, Darman, terpasang, dan, teras, itu, tak, pernah, sepi`) bersih tanpa judul atau catatan skrip.
- **Narration over Bed (speech band 300–3500 Hz, terukur via `ffmpeg volumedetect`, bukan didengar telinga):**
  - Campuran (`out/render-raw.mp4`, 0–55 s): `mean_volume: -24.6 dB` (`max_volume: -1.5 dB`)
  - Narasi tunggal (`public/audio/narration.mp3`, 0–55 s): `mean_volume: -25.0 dB` (`max_volume: -1.4 dB`)
  - Estimasi bed + SFX pada pita bicara: `-35.2 dB` -> narasi berada **+10.2 dB** di atas bed (target `>= 5 dB`: **PASS**).
- **Sound Contract (`channel-defaults.json`):** Musik bed `0.2`, 34 cue SFX pada 57,20 detik (~1,68 dtk/cue, memenuhi target `secondsPerCue: 2`), seluruh volume cue dalam rentang `loop`/`movement`/`accent`. Catatan jujur: pemutaran audio belum didengarkan langsung oleh telinga manusia.
- **Captions:** Menggunakan `NarrationCaptions` dari `src/kit/` dengan timing per kata `public/audio/narration-words.json` (`edge-tts-word-boundary`, 119 kata), penggantian angka `18 tahun`, `17.00`, `2 buku`, `1 buku`, posisi `y = 1344` di dalam safe zone (`bottom >= 320px`).
- **Caption sync vs STT (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2)** — `STT alignment failed: whisper could not start: spawnSync python3 EACCES` (aturan mesin ini juga melarang panggilan ElevenLabs). Oleh karena itu caption sync STT **tidak ditandai PASS**; waktu kata berasal langsung dari `WordBoundary` Edge-TTS dan sudah dicek pada 12 still tersebar dari awal hingga akhir (disarankan disimak sekilas oleh pemilik sebelum unggah).
- **Camera plan (`check-camera-plan.mjs`):** **PASS** (`errors: []`, `targetsChecked: true`, `keys: 36`, `moves: 12`, `secondsPerMove: 4.89`, `biggestPan: 285`, `peakPanSpeed: 8.1`, `peakAccentSpeed: 22.1`, `peakZoomPercent: 3.5`, `longestStillSeconds: 4.3`, `focusPulls: 0`, `TextureProvider` aktif di `src/`).
- **Render motion (`check-render-motion.mjs`):** **PASS** (`errors: []`, `frames: 1713`, `cuts: 1`, `longestFrozenSeconds: 0`). Dua frame masuk daftar `inspect` (`794` dan `986`) dan strip keduanya sudah diperiksa secara visual:
  - `jumps/frame-794.png`: akhir crossfade 14 frame terencana dari S02 ke malam hujan S03 (bukan cacat).
  - `jumps/frame-986.png`: gerak `dolly-zoom` settle terencana pada S03 dengan caption `"1 buku"` dan lencana `1`/`2` tetap stabil (bukan cacat).
  - Catatan jujur: pemutaran video penuh belum ditonton langsung.
- **Loudness (`master-audio.mjs --check`):** **PASS** (`integratedLufs: -14`, target `-14 ± 1 LUFS`; `truePeakDb: -2.6`, batas `<= -1.0 dB`; `errors: []`).

## 4. Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** `CoverBadge` `NEGERI DONGENG` dan judul `"Rak Buku di Teras Pak Darman"` (`titleSize=52`) terbaca jelas dalam satu baris rapi di atas dua lapak pengepul kertas bekas; seluruh teks berada 100% di dalam kotak aman hijau `safe-area-1080x1920.png` (`safe-0030.png`) dan crop 3:4 (`y 240–1680`). **PASS**.
- **Who-is-who & karakter:** Seluruh tokoh adalah karakter komposit harian Indonesia (`Figure` dari `src/art/Kit.tsx`) tanpa wajah dan tanpa wajah tak sengaja. Pak Darman dikenali konsisten dari kaus kerja hangat pudar dan topi kain (S01–S03) lalu rambut memutih dan kemeja santai (S04–S05), pengepul sebelah dari kaus biru-abu di dekat timbangan berat (S01), anak kampung bersila di tikar (S02), dan bekas anak kampung dewasa berkemeja rapi membawa kardus buku (S05). **PASS**.

## 5. Skill Process Audit

| Skill | Invoked for this video | Notes |
| :--- | :--- | :--- |
| `motion-voice-production` | Ya | Edge-TTS `id-ID-ArdiNeural` (`+0%`), `WordBoundary`, `audio-manifest.json` |
| `motion-asset-production` | Ya | `.motion/asset-manifest.json` + komponen SVG token-driven di `src/art/Props.tsx` |
| `motion-production-planning` | Ya | `scripts/build-spec.mjs` -> `.motion/production-spec.json` |
| `motion-remotion-bridge` | Ya | `sync-motion-kit` (`KIT CHECK: PASS`), `DepthStage`, `Cinema`, `TextureProvider`, `TransitionSeries` |
| `remotion-best-practices` | Ya | Dibaca sebelum menulis kode |
| `remotion-markup` | Ya | Dibaca sebelum menulis kode; pure frame-driven `interpolate`/`Easing`, tanpa CSS animation |
| `remotion-captions` | Ya | Dibaca sebelum menulis kode; `wordsToCaptions` + `NarrationCaptions` |
| `remotion-render` | Ya | Render MP4 + ekspor cover & QA stills |
| `motion-video-qa` | Ya | Audit teknis, loudness, render motion, SNR, safe-area overlay, dan inspeksi visual still dari MP4 final |
| `motion-upload-copy` | Ya | Dijalankan setelah QA visual lulus (membaca `no-ai-tells.md` & `platform-limits.md`) |

## 6. Visual Inspection of Key Stills (Final MP4 + Safe-Area Overlay)

Satu putaran perbaikan visual penuh dilakukan berdasarkan inspeksi stills sebelum render final `out/rak-buku-tukang-loak.mp4`:
1. Bidang lantai gang dan lantai teras di semua 5 adegan serta `ForegroundPorch` diperpanjang ke bawah (`height: 860–960`) sehingga tidak ada celah tepi bawah pada posisi kamera zoom atau geser mana pun.
2. Pengepul sebelah dan timbangan gantung di S01 dipisahkan jaraknya (`x=175` dan `x=338`) agar timbangan serta karung goni terbaca utuh tanpa tertutup bahu; sudut lengan kanan Pak Darman di S01 dan S05 diturunkan agar gestur menjangkau rak dan menyambut tamu tampak wajar.
3. Kartu `18 TAHUN` di S04 dibuat memudar penuh ke `opacity 0` saat kamera `crane` turun agar atap dan langit malam bersih tanpa bayangan sisa.
4. Intensitas garis hujan malam di S03 dinaikkan (`42` garis, `opacity 0.68`) agar hujan malam mudah terbaca di layar HP.
5. Jarak dua pengunjung dewasa di S05 dilebarkan (`x=760` dan `x=922`) dengan pose lengan bersih tanpa saling bertumpuk.

| Frame # | Scene | Visual Checks (Contrast, Clipping, Safe Area, Esthetics) | Status |
| :--- | :--- | :--- | :--- |
| `30` (`safe-0030.png` / `out/cover.png`) | `S01_Hook_DuaLapak` | `CoverBadge` `NEGERI DONGENG`, judul `"Rak Buku di Teras Pak Darman"`, dua lapak gang, timbangan gantung, dan caption `"itu lapak"` 100% di dalam zona aman | PASS |
| `190` (`safe-0190.png` vs `no-texture-190.png`) | `S01_Hook_DuaLapak` | Tekstur buku cerita aktif pada dinding plester, kayu teras, karung goni, dan jalan gang; Pak Darman menaruh buku di rak kayu tanpa celah lantai bawah | PASS |
| `290` (`final-0290.png`) | `S01_Hook_DuaLapak` | Pull-back gang kampung dua lapak, pot tanaman dan rumput foreground mengisi sepertiga bawah tanpa menutupi caption | PASS |
| `420` (`final-0420.png`) | `S02_Rutinitas_GerobakTeras` | Jam dinding `17.00` jelas tanpa tekstur, Pak Darman mengelap buku di depan gerobak kardus, debu cahaya sore terlihat halus | PASS |
| `590` (`safe-0590.png`) & `710` | `S02_Rutinitas_GerobakTeras` | Anak kampung duduk bersila di tikar teras menerima buku, timbangan gantung ringan (`- KG`), dan tetangga melintas di luar teras — 100% di dalam zona aman | PASS |
| `890` (`safe-0890.png`) | `S03_Keraguan_MalamHujan` | Hujan malam biru terbaca jelas, lembaran uang tipis + `2` buku sobek (lencana `2`), Pak Darman menahan `1` buku di dekat karung timbangan — 100% di dalam zona aman | PASS |
| `1065` (`safe-1065.png`) & `1175` | `S04_Lompatan_TerasSepi` | Kartu `18 TAHUN` lega di zona aman lalu memudar penuh tanpa sisa; Pak Darman berambut putih duduk tenang di samping gerobak kosong yang diam | PASS |
| `1360` & `1620` (`safe-1620.png`) | `S05_Payoff_TamanBaca` | Cahaya pagi keemasan, bekas anak kampung dewasa membawa kardus buku tanpa bertumpuk, rak baru penuh warna, dan papan `"TAMAN BACA Pak Darman"` 100% di dalam zona aman | PASS |

Contact sheet gabungan 12 frame dari MP4 final tersimpan di `out/qa-stills/contact-sheet.png`.

## 7. Final Recommendation
- **Verdict:** READY FOR OWNER REVIEW (Gate 6) — seluruh pemeriksaan teknis (`1080x1920`, `30 fps`, `57,20 dtk <= 60 dtk`), loudness (`-14,0 LUFS`, `-2,6 dBTP`), kamera, render motion (`0` error), kit check (`PASS`), SNR narasi (`+10,2 dB`), safe-area overlay, dan inspeksi visual 12 stills dari MP4 final lulus; pemeriksaan audio telinga dan STT Whisper (`python3`/`faster_whisper` belum terpasang di host Windows) dicatat terbuka untuk ditinjau sekilas oleh pemilik.
