# Remotion Video QA Report: Kemeja Kios Pangkas — Tiga Kemeja Putih di Balik Tirai Pak Karno

## 1. Render Output Verification
- **Output File:** `output/negeri-dongeng/kemeja-kios-pangkas/out/kemeja-kios-pangkas.mp4`
- **Cover Still:** `output/negeri-dongeng/kemeja-kios-pangkas/out/cover.png` (frame 30, 00:01)
- **Before/After Texture Still:** `output/negeri-dongeng/kemeja-kios-pangkas/out/qa-stills/no-texture-180.png` (`{"texture":false}`)
- **File Exists & Size:** 73.88 MB (77,470,962 bytes > 0)
- **Status:** PASS (dengan catatan terbuka keterbatasan host Windows untuk STT Whisper lokal karena modul `faster_whisper` belum terpasang, serta pemutaran penuh audio/video belum didengarkan atau ditonton langsung oleh telinga/mata manusia)

## 2. Technical Conformance

| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` (H.264) | PASS |
| **FPS** | `30` | `30/1` | PASS |
| **Total Frames** | `1742` | `1742` | PASS |
| **Duration (s)** | `58.07s` (batas <= 60s) | `58.100000s` (AAC stereo 48 kHz, <= 60s) | PASS |
| **TypeScript Check** | `tsc --noEmit` 0 error | `tsc=0` | PASS |
| **Shared Kit Check** | `KIT CHECK: PASS` | `KIT CHECK: PASS` (`sync-motion-kit.mjs check`) | PASS |

## 3. Audio-Visual Synchronization, Camera & Loudness
- **Audio Overlap / Cutoff:** Tidak terdeteksi pemotongan bicara. Kata terakhir `"tutup"` berakhir pada `56,392 s` (frame 1692), berkas narasi selesai di `57,236 s` (frame 1718), dan video berakhir pada frame 1742 (`58,10 s`), menyisakan 24 frame ruang napas di gambar payoff. Sepuluh kata terakhir di `narration-words.json` bersih tanpa judul atau catatan skrip.
- **Narration over Bed (speech band 300–3500 Hz, terukur via `ffmpeg volumedetect`, bukan didengar telinga):**
  - Campuran (`out/render-raw.mp4`, 0–56 s): `mean_volume: -24.8 dB` (`max_volume: -2.5 dB`)
  - Narasi tunggal (`public/audio/narration.mp3`, 0–56 s): `mean_volume: -25.1 dB` (`max_volume: -2.6 dB`)
  - Estimasi bed + SFX pada pita bicara: `-36.6 dB` -> narasi berada **+11.5 dB** di atas bed (target `>= 5 dB`: **PASS**).
- **Sound Contract (`channel-defaults.json`):** Musik bed `0.2`, 34 cue SFX pada 58,10 detik (~1,71 dtk/cue, memenuhi target `secondsPerCue: 2`), seluruh volume cue dalam rentang `loop`/`movement`/`accent`. Catatan jujur: pemutaran audio belum didengarkan langsung oleh telinga manusia.
- **Captions:** Menggunakan `NarrationCaptions` dari `src/kit/` dengan timing per kata `public/audio/narration-words.json` (`edge-tts-word-boundary`, 119 kata), penggantian angka `3 kemeja`, `3 gantungan`, `10 tahun`, `06.00`, `2x lipat`, posisi `y = 1344` di dalam safe zone (`bottom >= 320px`).
- **Caption sync vs STT (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2)** — `STT alignment failed: whisper could not start: spawnSync python3 EACCES` dan modul `faster_whisper` belum terpasang di Python mesin Windows ini (aturan mesin ini juga melarang panggilan ElevenLabs). Oleh karena itu caption sync STT **tidak ditandai PASS**; waktu kata berasal langsung dari `WordBoundary` Edge-TTS dan sudah dicek pada 12 still tersebar dari awal hingga akhir (disarankan disimak sekilas oleh pemilik sebelum unggah).
- **Camera plan (`check-camera-plan.mjs`):** **PASS** (`errors: []`, `targetsChecked: true`, `keys: 35`, `moves: 12`, `secondsPerMove: 4.97`, `biggestPan: 285`, `peakPanSpeed: 8.4`, `peakAccentSpeed: 21.8`, `peakZoomPercent: 2.3`, `longestStillSeconds: 4.3`, `focusPulls: 0`, `TextureProvider` aktif di `src/`).
- **Render motion (`check-render-motion.mjs`):** **PASS** (`errors: []`, `frames: 1742`, `cuts: 2`, `longestFrozenSeconds: 0`). Dua frame masuk daftar `inspect` (`165` dan `716`) dan strip keduanya sudah diperiksa secara visual:
  - `jumps/frame-165.png`: `lightBeat` sweep cahaya hangat terencana di S01 saat tirai disibak menampakkan `3` kemeja putih (bukan cacat).
  - `jumps/frame-716.png`: perubahan mood `aha` ke `cold` terencana di S02b saat kemeja kusut disorot dan warga melintas di luar jendela (bukan cacat).
  - Catatan jujur: pemutaran video penuh belum ditonton langsung.
- **Loudness (`master-audio.mjs --check`):** **PASS** (`integratedLufs: -14.2`, target `-14 ± 1 LUFS`; `truePeakDb: -2.2`, batas `<= -1.0 dB`; `errors: []`).

## 4. Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** `CoverBadge` `NEGERI DONGENG` dan judul `"3 Kemeja di Kios Pangkas"` (`titleSize=54`) terbaca jelas di atas dua kios pangkas di gang kota; seluruh teks berada 100% di dalam kotak aman hijau `safe-area-1080x1920.png` (`safe-0030.png`) dan crop 3:4 (`y 240–1680`). **PASS**.
- **Who-is-who & karakter:** Seluruh tokoh adalah karakter komposit harian Indonesia (`Figure` dari `src/art/Kit.tsx`) tanpa wajah dan tanpa wajah tak sengaja. Pak Karno dikenali konsisten dari kemeja kerja cokelat hangat dan celemek biru-hijau gelap (S01–S03) lalu rambut putih tanpa celemek (S04–S05), perantau muda dari map lamaran cokelat dan kemeja putih pinjaman (S02), dan bekas pelanggan dewasa dari kemeja kerja rapi (S05). **PASS**.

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

Dua putaran perbaikan visual dilakukan berdasarkan inspeksi stills sebelum render final `out/kemeja-kios-pangkas.mp4`:
1. **Putaran 1 (pose, properti & keterbacaan):**
   - `CurtainShirtRack` dilebarkan dengan lipatan tirai lebih ramping (`curtainW: 44`) agar **ketiga kemeja putih / ketiga gantungan kosong** tampil utuh 100% di S01, S02, S03, dan S05.
   - Lengan penarik tirai Pak Karno di S01 dipindahkan ke lengan kanan (`handR`) agar tidak menyilang di depan wajah.
   - Arah jangkauan `handR` Pak Karno pada S02b (`flip={true}`) dibalik dengan benar ke arah kiri sehingga kemeja putih terulur tepat kepada pemuda perantau di kursi pangkas.
   - Kartu `10 TAHUN BERLALU` dilegakan jarak antara dial dan teks; `GrayHairPin` diselaraskan ke koordinat kepala (`look`, `tilt`); kertas `SEWA KIOS 2x` dipindahkan ke depan cermin agar terbaca penuh tanpa tertutup lengan; Pak Karno di S05 ditempatkan rapi di belakang meja cermin.
2. **Putaran 2 (strict safe-area `safe-area-1080x1920.png`):**
   - Ukuran judul cover diturunkan ke `titleSize=54` sehingga seluruh judul `"3 Kemeja di Kios Pangkas"` 100% masuk kotak aman hijau (`safe-0030.png`).
   - Papan `"PANGKAS RAMBUT"` dan lingkaran angka `"3"` di S01 (`x=872`), S03 (`x=722`), dan S05 (`x=754`, rak di `x=612`) digeser masuk sehingga tidak ada satu pun teks atau angka yang menyentuh pita merah kanan (`safe-0180.png`, `safe-0940.png`, `safe-1660.png`).

| Frame # | Scene | Visual Checks (Contrast, Clipping, Safe Area, Esthetics) | Status |
| :--- | :--- | :--- | :--- |
| `30` (`safe-0030.png` / `out/cover.png`) | `S01_Hook_DuaKios` | `CoverBadge` `NEGERI DONGENG`, judul `"3 Kemeja di Kios Pangkas"`, dua kios gang, dan caption `"itu kios"` 100% di dalam zona aman | PASS |
| `180` (`safe-0180.png` vs `no-texture-180.png`) | `S01_Hook_DuaKios` | Tekstur buku cerita aktif pada dinding plester, kayu kios, dan tirai kain; 3 kemeja putih utuh, papan nama, dan angka `3` bersih di dalam zona aman | PASS |
| `290` (`final-0290.png`) | `S01_Hook_DuaKios` | Pull-back gang dua kios, pot tanaman dan rumput foreground mengisi sepertiga bawah tanpa menutupi caption `"kiosnya"` | PASS |
| `440` (`final-0440.png`) | `S02_Rutinitas_SetrikaKursi` | Jam dinding `06.00`, Pak Karno menyetrika kemeja putih ber-uap, dan 3 kemeja putih rapi di rak kanan | PASS |
| `560`, `635` (`safe-0635.png`), `760` | `S02_Rutinitas_SetrikaKursi` | Perantau bermap cokelat di kursi pangkas, penyerahan kemeja putih tepat ke arah perantau, lalu kemeja kusut di bangku dan warga melintas di luar jendela — semua di zona aman | PASS |
| `940` (`safe-0940.png`) | `S03_Keraguan_GantunganKosong` | Tiga gantungan kosong utuh di balik tirai, angka `3` di zona aman, setrika dingin tanpa uap, dan lampu jalan malam di balik jendela | PASS |
| `1100` (`safe-1100.png`) & `1215` (`final-1215.png`) | `S04_Lompatan_SewaKardus` | Kartu `10 TAHUN BERLALU` lega di zona aman, rambut putih Pak Karno rapi, kertas `SEWA KIOS 2x` terbaca penuh, dan gunting masuk ke kardus cokelat | PASS |
| `1390` & `1660` (`safe-1660.png`) | `S05_Payoff_PintuKemeja` | Pintu kayu terbuka ke cahaya pagi emas, barisan tamu berkemeja kerja rapi, amplop pelunasan sewa di meja cermin, Pak Karno tua di belakang meja, dan 3 kemeja putih baru + angka `3` 100% di zona aman | PASS |

Contact sheet gabungan 12 frame dari MP4 final tersimpan di `out/qa-stills/contact-sheet.png`.

## 7. Final Recommendation
- **Verdict:** READY FOR OWNER REVIEW (Gate 6) — seluruh pemeriksaan teknis (`1080x1920`, `30 fps`, `58,10 dtk <= 60 dtk`), loudness (`-14,2 LUFS`, `-2,2 dBTP`), kamera, render motion (`0` error), kit check (`PASS`), SNR narasi (`+11,5 dB`), safe-area overlay, dan inspeksi visual 12 stills dari MP4 final lulus; pemeriksaan audio telinga dan STT Whisper (`faster_whisper` belum terpasang di host Windows) dicatat terbuka untuk ditinjau sekilas oleh pemilik.
