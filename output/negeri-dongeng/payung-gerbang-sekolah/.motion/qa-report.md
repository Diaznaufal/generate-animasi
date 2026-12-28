# Remotion Video QA Report: Payung Gerbang Sekolah — Dua Puluh Payung Tambalan di Gudang Pak Yanto

## 1. Render Output Verification
- **Output File:** `output/negeri-dongeng/payung-gerbang-sekolah/out/payung-gerbang-sekolah.mp4`
- **Cover Still:** `output/negeri-dongeng/payung-gerbang-sekolah/out/cover.png` (frame 30, 00:01)
- **Before/After Texture Still:** `output/negeri-dongeng/payung-gerbang-sekolah/out/qa-stills/no-texture-170.png` (`{"texture":false}`)
- **File Exists & Size:** 74.63 MB (78,252,810 bytes > 0)
- **Status:** PASS (dengan catatan terbuka keterbatasan host Windows untuk STT Whisper lokal dan audio/pemutaran penuh belum didengarkan langsung oleh telinga manusia)

## 2. Technical Conformance

| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` (H.264) | PASS |
| **FPS** | `30` | `30/1` | PASS |
| **Total Frames** | `1732` | `1732` | PASS |
| **Duration (s)** | `57.73s` (batas <= 60s) | `57.800000s` (AAC stereo 48 kHz, <= 60s) | PASS |
| **TypeScript Check** | `tsc --noEmit` 0 error | `tsc=0` | PASS |
| **Shared Kit Check** | `KIT CHECK: PASS` | `KIT CHECK: PASS` (`sync-motion-kit.mjs check`) | PASS |

## 3. Audio-Visual Synchronization, Camera & Loudness
- **Audio Overlap / Cutoff:** Tidak terdeteksi pemotongan bicara. Kata terakhir `"Yanto"` berakhir pada `56,075 s` (frame 1683), berkas narasi selesai di `56,928 s` (frame 1708), dan video berakhir pada frame 1732 (`57,80 s`), menyisakan 24 frame ruang napas di gambar payoff.
- **Narration over Bed (speech band 300–3500 Hz, terukur via `ffmpeg volumedetect`, bukan didengar telinga):**
  - Campuran (`out/render-raw.mp4`, 0–55 s): `mean_volume: -24.0 dB` (`max_volume: -0.2 dB`)
  - Narasi tunggal (`public/audio/narration.mp3`, 0–55 s): `mean_volume: -24.3 dB` (`max_volume: -0.0 dB`)
  - Estimasi bed + SFX pada pita bicara: `-35.8 dB` -> narasi berada **+11.5 dB** di atas bed (target `>= 5 dB`: **PASS**).
- **Sound Contract (`channel-defaults.json`):** Musik bed `0.2`, 34 cue SFX pada 57,80 detik (~1,70 dtk/cue, memenuhi target `secondsPerCue: 2`), seluruh volume cue dalam rentang `loop`/`movement`/`accent`. Catatan jujur: pemutaran audio belum didengarkan langsung oleh telinga manusia.
- **Captions:** Menggunakan `NarrationCaptions` dari `src/kit/` dengan timing per kata `public/audio/narration-words.json` (`edge-tts-word-boundary`, 120 kata), penggantian angka `20`, `15 tahun`, `14.00`, `3 ember`, posisi `y = 1344` di dalam safe zone (`bottom >= 320px`).
- **Caption sync vs STT (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2)** — `STT alignment failed: whisper could not start: spawnSync python3 EACCES` dan modul `faster_whisper` belum terpasang di Python mesin Windows ini (aturan mesin ini juga melarang panggilan ElevenLabs). Oleh karena itu caption sync STT **tidak ditandai PASS**; waktu kata berasal langsung dari `WordBoundary` Edge-TTS dan sudah dicek pada 12 still tersebar dari awal hingga akhir (perlu didengar sekilas oleh pemilik sebelum unggah).
- **Camera plan (`check-camera-plan.mjs`):** **PASS** (`errors: []`, `targetsChecked: true`, `keys: 35`, `moves: 14`, `secondsPerMove: 4.23`, `biggestPan: 280`, `peakPanSpeed: 8.8`, `peakAccentSpeed: 23.8`, `peakZoomPercent: 2.1`, `longestStillSeconds: 4.2`, `focusPulls: 0`, `TextureProvider` aktif di `src/`).
- **Render motion (`check-render-motion.mjs`):** **PASS** (`errors: []`, `frames: 1732`, `cuts: 6`, `longestFrozenSeconds: 0`). Dua frame masuk daftar `inspect` (`159` dan `1080`) dan strip keduanya sudah diperiksa secara visual:
  - `jumps/frame-159.png`: `lightBeat` sweep cahaya hangat terencana di pintu gudang saat Pak Yanto keluar membawa ember `20` payung (bukan cacat).
  - `jumps/frame-1080.png`: transisi `iris` terencana dari meja gudang menuju kartu `15 TAHUN` pada awal S04 (bukan cacat).
  - Catatan jujur: pemutaran video penuh belum ditonton langsung.
- **Loudness (`master-audio.mjs --check`):** **PASS** (`integratedLufs: -14`, target `-14 ± 1 LUFS`; `truePeakDb: -2`, batas `<= -1.0 dB`; `errors: []`).

## 4. Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** `CoverBadge` `NEGERI DONGENG` dan judul 2 baris `"20 Payung di Gerbang Sekolah"` terbaca jelas di atas gerbang hujan, warga berteduh, murid SD, dan ember berisi `20` payung tambalan lakban; seluruh teks berada di dalam kotak aman `safe-area-1080x1920.png` dan crop 3:4 (`y 240–1680`). **PASS**.
- **Who-is-who & karakter:** Seluruh tokoh adalah karakter komposit harian Indonesia (`Figure` dari `src/art/Kit.tsx`) tanpa wajah dan tanpa wajah tak sengaja. Pak Yanto dikenali konsisten dari kemeja kerja hijau-abu (S01–S03) lalu rambut putih dan kemeja rumah pudar (S04–S05), murid dari seragam putih-merah, dan warga/bekas murid dari pakaian harian modern. **PASS**.

## 5. Skill Process Audit

| Skill | Invoked for this video | Notes |
| :--- | :--- | :--- |
| `motion-voice-production` | Ya | Edge-TTS `id-ID-ArdiNeural` (`+0%`), `WordBoundary`, `audio-manifest.json` |
| `motion-asset-production` | Ya | `.motion/asset-manifest.json` + komponen SVG token-driven di `src/art/StoryProps.tsx` |
| `motion-production-planning` | Ya | `scripts/build-spec.mjs` -> `.motion/production-spec.json` |
| `motion-remotion-bridge` | Ya | `sync-motion-kit` (`KIT CHECK: PASS`), `DepthStage`, `Cinema`, `TextureProvider`, `TransitionSeries` |
| `remotion-best-practices` | Ya | Dibaca sebelum menulis kode |
| `remotion-markup` | Ya | Dibaca sebelum menulis kode; pure frame-driven `interpolate`/`Easing`, tanpa CSS animation |
| `remotion-captions` | Ya | Dibaca sebelum menulis kode; `wordsToCaptions` + `NarrationCaptions` |
| `remotion-render` | Ya | Render MP4 + ekspor cover & QA stills |
| `motion-video-qa` | Ya | Audit teknis, loudness, render motion, SNR, dan inspeksi visual still dari MP4 final |
| `motion-upload-copy` | Ya | Dijalankan setelah QA visual lulus (membaca `no-ai-tells.md` & `platform-limits.md`) |

## 6. Visual Inspection of Key Stills (Final MP4 + Safe-Area Overlay)

Lima temuan visual dari inspeksi still awal telah diperbaiki sebelum render final `out/payung-gerbang-sekolah.mp4`:
1. **Diperbaiki (S01):** ember `20` payung dinaikkan ke `y=955` dan pose warga berteduh dibuat asimetris agar caption `"tambalan"` tidak menumpuk angka `20` dan gestur tangan bebas dari bentuk mirip wajah.
2. **Diperbaiki (S02a & S03):** posisi duduk Pak Yanto di balik meja kayu gudang dinaikkan ke `y=1045`/`1048` dengan `legs={false}` dan tangan pada `y=-315..-330` sehingga kepala, bahu, dan tangan yang melilit lakban tampak jelas di atas permukaan meja tanpa kaki menggantung.
3. **Diperbaiki (S04):** posisi rambut putih Pak Yanto tua diselaraskan tepat di kepala (`lean={0}`, `x=840`) sehingga menempel rapi dan tidak melayang.
4. **Diperbaiki (S04):** skala kartu `15 TAHUN` diperkecil ke `0.82` agar 100% masuk zona aman saat zoom, dan kotak lencana `"3 EMBER PENUH"` dilebarkan ke `330 px` agar teks memiliki ruang tepi rapi.
5. **Diperbaiki (S05):** titik `LandBloom` emas dinaikkan ke `y=590` dengan `strength=0.55` sehingga cahaya pagi menyinari atap tanpa menyilaukan figur di teras.

| Frame # | Scene | Visual Checks (Contrast, Clipping, Safe Area, Esthetics) | Status |
| :--- | :--- | :--- | :--- |
| `30` (`safe-30.png` / `out/cover.png`) | `S01_Hook_PayungGerbang` | `CoverBadge` `NEGERI DONGENG`, judul 2 baris, warga berteduh, murid, ember `20` payung, dan caption `"sekolah"` 100% di dalam zona aman | PASS |
| `170` (`safe-170.png` vs `no-texture-170.png`) | `S01_Hook_PayungGerbang` | Tekstur buku cerita aktif pada dinding plester, pintu kayu, dan keset kain; angka `20` bersih di atas caption `"tambalan"` | PASS |
| `295` (`raw-295.png`) | `S01_Hook_PayungGerbang` | Pull-back gerbang hujan dan banner foreshadowing `15 TAHUN LAGI` rapi dan terbaca jelas di atas gerbang | PASS |
| `430` (`raw-430.png`) | `S02_Rutinitas_LakbanGerbang` | Pak Yanto melilit lakban hitam pada payung merah di atas meja kayu gudang, rak payung dan jendela halaman tampak jelas | PASS |
| `560`, `620` (`safe-620.png`), `720` | `S02_Rutinitas_LakbanGerbang` | Jam dinding `14.00`, balon dialog `"Pakai dulu, Nak."`, murid berseragam merah-putih menerima payung kuning, dan pejalan kaki di kanan seluruhnya di dalam zona aman | PASS |
| `930` (`raw-930.png`) | `S03_Keraguan_PayungRobek` | Gudang senja temaram, jendela gerbang kosong di luar, payung biru robek dan gulungan lakban di meja dengan mood sunyi | PASS |
| `1115` (`safe-1115.png`) & `1245` | `S04_Lompatan_AtapBocor` | Kartu `15 TAHUN KEMUDIAN` 100% di dalam zona aman, rambut putih Pak Yanto rapi, lencana `3 EMBER PENUH` ber-padding lega, dan tetesan hujan masuk ke 3 ember | PASS |
| `1430` & `1650` (`safe-1650.png`) | `S05_Payoff_BarisanPayung` | Pintu kayu terbuka ke cahaya pagi emas, bekas murid dewasa membawa tangga kayu dan genteng baru, deretan payung memadati gang, dan caption `"gang"` bebas tumpang tindih | PASS |

Contact sheet gabungan 12 frame dari MP4 final tersimpan di `out/qa-stills/contact-sheet.png`.

## 7. Final Recommendation
- **Verdict:** READY FOR OWNER REVIEW (Gate 6) — seluruh pemeriksaan teknis (`1080x1920`, `30 fps`, `57,80 dtk <= 60 dtk`), loudness (`-14 LUFS`, `-2 dBTP`), kamera, render motion, kit check, SNR narasi (`+11,5 dB`), dan inspeksi visual 12 still dari MP4 final lulus; pemeriksaan audio telinga dan STT Whisper (`faster_whisper` belum terpasang di host Windows) dicatat terbuka untuk ditinjau cepat oleh pemilik.
