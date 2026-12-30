# Remotion Video QA Report: Jembatan Air Magdeburg — Kapal Kargo Berlayar di Atas Sungai Tanpa Menambah Beban Jembatan

## 1. Render Output Verification
- **Output File:** `output/the-architales/jembatan-air-magdeburg/out/jembatan-air-magdeburg.mp4`
- **Cover Still:** `output/the-architales/jembatan-air-magdeburg/out/cover.png` (frame 30, 00:01)
- **Before/After Texture Still:** `output/the-architales/jembatan-air-magdeburg/out/qa-stills/no-texture-240.png` (`{"texture":false}`)
- **File Exists & Size:** 71.8 MB (75,265,845 bytes > 0)
- **Status:** PASS (dengan catatan terbuka: STT Whisper tidak terpasang pada Python host Windows ini, timing kata diselaraskan dari `SentenceBoundary` Edge-TTS dan `ffmpeg silencedetect` dengan 0 kata di dalam jeda diam, serta pemutaran audio/video penuh belum didengar atau ditonton langsung)

## 2. Technical Conformance

| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` (H.264) | PASS |
| **FPS** | `30` | `30/1` | PASS |
| **Total Frames** | `1361` | `1361` | PASS |
| **Duration (s)** | `45.37s` (batas <= 60s) | `45.366667s` video / `45.400000s` container (AAC stereo 48 kHz, <= 60s) | PASS |
| **Shared Kit Check** | `KIT CHECK: PASS` | `KIT CHECK: PASS` (`sync-motion-kit.mjs check`) | PASS |
| **TypeScript Check** | `0` errors | `0` errors (`npx tsc --noEmit`) | PASS |

## 3. Audio-Visual Synchronization, Camera, 3D POV & Loudness
- **Audio Overlap / Cutoff:** Tidak terdeteksi pemotongan bicara. Kata terakhir `"air?"` berakhir pada `44.545 s` (frame 1337), trek MP3 selesai di `44.56 s` (frame 1337), dan video berakhir di frame 1361 (`45.37 s`), menyisakan 24 frame (`0.8 s`) ruang napas pada panorama senja Jembatan Air Magdeburg.
- **Pause Anchoring Check (`ffmpeg silencedetect -35 dB, 0.06 s` vs `narration-words.json`):** `23` jeda terdeteksi, `0` kata mulai > `0.15 s` di dalam jeda (setelah penjangkaran tepi bicara ke akhir jeda koma dan antar-kalimat dari 10 berkas WAV Edge-TTS).
- **Narration over Bed (speech band 300–3500 Hz, terukur via `ffmpeg volumedetect`, bukan didengar telinga):**
  - Campuran (`out/render-raw.mp4`, 0–44 s): `mean_volume: -23.7 dB` (`max_volume: -2.7 dB`)
  - Narasi tunggal (`public/audio/narration.mp3`, 0–44 s): `mean_volume: -24.1 dB` (`max_volume: -2.7 dB`)
  - Estimasi bed + SFX: `-34.3 dB` -> narasi berada **+10.2 dB** di atas bed (target `>= 5 dB`: **PASS**).
- **Sound Contract (`channel-defaults.json`):** Musik bed `0.2` (diselaraskan dengan waktu pindah 5 adegan nyata), 27 cue SFX pada `45.37` detik (~`1.68` dtk/cue, memenuhi target `secondsPerCue: 2`), seluruh volume cue berada dalam rentang `loop`/`movement`/`accent`. Catatan jujur: pemutaran audio belum didengarkan langsung oleh telinga manusia.
- **Captions:** Menggunakan `NarrationCaptions` dari `src/kit/` dengan timing per kata `public/audio/narration-words.json` (`edge-tts-sentence-boundary-pause-aligned`, 122 kata, tanpa judul/catatan naskah), penggantian angka `2003`, `918 meter`, `4,25 meter`, `12 km`, `24.000 ton`, posisi `y = 1344` di dalam safe zone (`bottom >= 320px`).
- **Caption sync vs STT (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2)** — `STT alignment failed: whisper could not start: spawnSync python3 EACCES` dan paket `faster-whisper` tidak terpasang pada Python host Windows ini (aturan mesin ini juga melarang panggilan ElevenLabs). Oleh karena itu caption sync STT **tidak ditandai PASS**; timing kata sudah dijangkarkan ke batas bicara nyata per kalimat via `ffmpeg silencedetect` (`0` kata di dalam jeda), dan perlu ditinjau sekilas oleh pemilik sebelum unggah.
- **Camera plan (`check-camera-plan.mjs`, `staging: pov-3d`):** **PASS** (`errors: []`, `peakAimSpeed: 0.2`, `peakAccentSpeed: 2.8`, `peakZoomPercent: 2.2`, `TextureProvider` aktif di `src/pov/engine.tsx`, seluruh 12 shot lolos batas pitch `<= 70°` dan minimal 2 perubahan tinggi/sudut/jarak di tiap potong).
- **Render motion (`check-render-motion.mjs`):** **PASS (0 errors)** (`frames: 1361`, `cuts: 11`, `longestFrozenSeconds: 0`). Delapan frame masuk daftar `inspect` dan seluruhnya terkonfirmasi terencana (tidak ada loncatan tak terencana setelah perbaikan animasi panah aliran air `S04c` dari modulo ke osilasi sinus halus):
  - `117`, `308`, `577`, `784`, `924`, `1042`, `1264`: 7 potongan shot `pov-3d` terencana (`S01b`, `S02b`, `S03b`, `S04b`, `S04c`, `S04d`, `S05b`, bukan cacat).
  - `128`: `lightBeat` `sweep` cahaya biru-putih terencana pada `S01b` (bukan cacat).
  - Catatan jujur: pemutaran video penuh belum ditonton langsung.
- **3D POV Audit (`4b1`):**
  1. Figur pejalan kaki modern (`S01a`, `S02b`, `S05a`) berdiri mantap di jalur tepi Sungai Elbe dan trotoar jembatan dengan bayangan kontak `feetShadow` (tidak tenggelam atau melayang). **PASS**.
  2. Seluruh 12 shot memakai sudut 3/4 dengan pitch aman (`-26,4°` sampai `+10,0°`, jauh di bawah `70°`); pejalan kaki `S01a` dan `S05a` berputar halus lewat `faceTurn` (> 25 frame). **PASS**.
  3. Peta `MAGDEBURG, JERMAN`, papan `DIBUKA 2003`, indikator `BEBAN PILAR / TETAP SAMA`, jarum timbangan `JARUM TETAP!`, plakat `PRINSIP ARCHIMEDES`, meteran `BEBAN PILAR = KONSTAN`, dan kartu sumber `WSV · TU DRESDEN · OPENSTAX` dipetakan rata ke permukaan 3D lewat `affineTo` dengan koordinat rasio aspek 1:1 (tanpa teks melar, terbalik, atau terpotong). **PASS**.
  4. Perbandingan `final-0240.png` vs `final-0250.png` (selang 10 frame) dan `no-texture-240.png` (`{"texture":false}`) memastikan tekstur `TexOver` (`texTf` pada kayu meja, kain merah, dinding plester, lantai, beton pilar, palung baja, dan tepian sungai) aktif dan terkunci pada permukaan 3D tanpa meluncur. **PASS**.
  5. Langit siang pada `S01a` dan `S02b` memakai `daySky` bergradien dengan pendar matahari dan awan bergeser. **PASS**.
  6. Setelah perbaikan prarender & QA (rasio aspek 1:1 pada `worldBoard`, penggantian rumput vertikal menjadi rumpun rumput rendah, penempatan peta `S02a` & pergeseran label `MAGDEBURG, JERMAN` masuk zona aman, orientasi kiri-ke-kanan pada label & dial `S04b`, penempatan `PRINSIP ARCHIMEDES` `S04c` di bawah palung bebas tertutup kabin kapal, penghapusan loncatan modulo panah air `S04c`, serta segmentasi palung & pemosisian plakat `S01a` di bawah pagar), tidak ada objek menghalangi subjek maupun teks tumpang tindih atau keluar zona aman. **PASS**.
- **Loudness (`master-audio.mjs --check`):** **PASS** (`integratedLufs: -14.1`, target `-14 ± 1 LUFS`; `truePeakDb: -2.9`, batas `<= -1.0 dB`; `errors: []`).

## 4. Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** `CoverBadge` `THE ARCHITALES` dan judul 1 baris `"Jembatan Air Magdeburg"` (`titleSize: 58`) terbaca tajam 100% di dalam crop 3:4 (`y 240–1680`), berlatar Sungai Elbe, kapal kargo melintas di atas jembatan air 918 m, perahu sungai di bawahnya, dan pejalan kaki menunjuk ke jembatan di bawah langit `daySky`. **PASS**.
- **Who-is-who & karakter:** Tidak ada tokoh sejarah bernama yang digambar wajahnya. Figur pejalan kaki masa kini tanpa wajah (`Person` rig `src/art/Kit.tsx` via `src/pov/person.tsx`, jaket kasual oranye dan celana gelap, 1,72 m) tampil konsisten sebagai pembanding skala pada `S01a`, `S02b`, dan `S05a` tanpa wajah tak sengaja. **PASS**.

## 5. Skill Process Audit

| Skill | Invoked for this video | Notes |
| :--- | :--- | :--- |
| `motion-voice-production` | Ya | Edge-TTS `id-ID-ArdiNeural` (`+0%`), per-sentence `SentenceBoundary` + penjangkaran jeda `silencedetect`, `audio-manifest.json` |
| `motion-asset-production` | Ya | `asset-manifest.json` + komponen 3D SVG token-driven di `src/pov/MagdeburgWorlds.tsx` |
| `motion-production-planning` | Ya | `scripts/build-spec.mjs` -> `.motion/production-spec.json` (`staging: pov-3d`) |
| `motion-remotion-bridge` | Ya | `sync-motion-kit` (`KIT CHECK: PASS`), `pov/engine.tsx`, `pov/person.tsx`, `Cinema`, `TextureProvider`, `TransitionSeries` |
| `remotion-best-practices` | Ya | Dibaca sebelum menulis kode |
| `remotion-markup` | Ya | Dibaca sebelum menulis kode; pure frame-driven `interpolate`/`Easing`, tanpa CSS animation |
| `remotion-captions` | Ya | Dibaca sebelum menulis kode; `wordsToCaptions` + `NarrationCaptions` |
| `remotion-render` | Ya | Render MP4 + export `out/cover.png` & QA stills |
| `motion-video-qa` | Ya | Audit teknis, loudness, render motion, SNR, pause check, audit 3D POV `4b1`, dan inspeksi visual still + safe-area dari MP4 final |
| `motion-upload-copy` | Ya | Dijalankan setelah QA visual lulus (membaca `no-ai-tells.md` & `platform-limits.md`; semua batas karakter & hashtag lolos cek skrip) |

## 6. Visual Inspection of Key Stills (Final MP4 + Safe-Area Overlay)

| Frame # | Scene | Visual Checks (Contrast, Clipping, Safe Area, Esthetics) | Status |
| :--- | :--- | :--- | :--- |
| `30` (`safe-0030.png` / `out/cover.png`) | `S01_Hook_KapalDiAtasSungai` | `CoverBadge` `THE ARCHITALES`, judul `Jembatan Air Magdeburg`, kapal atas & bawah, plakat `SUNGAI ELBE · JERMAN`, pejalan kaki, dan caption `Elbe` 100% di dalam zona aman | PASS |
| `145` (`contact-sheet.png`) | `S01_Hook_KapalDiAtasSungai` | Pilar beton bertekstur dengan panel hijau `BEBAN PILAR / TETAP SAMA` tajam dan bebas tumpang tindih dengan caption `beban` | PASS |
| `240` vs `250` & `no-texture-240.png` (`safe-0240.png`) | `S02_Skala_Magdeburg2003` | Meja kayu bertekstur, kain merah, peta `MAGDEBURG, JERMAN`, papan `DIBUKA 2003`, dan caption `Jerman` 100% di dalam zona aman; tekstur terkunci tanpa meluncur | PASS |
| `378` (`contact-sheet.png`) | `S02_Skala_Magdeburg2003` | Bentangan jembatan `PANJANG 918 METER / AIR 4,25 M · LEBAR 34 M` di bawah `daySky` bersama pejalan kaki pembanding skala di trotoar dan caption `918 meter` bersih | PASS |
| `510` (`safe-0510.png`) & `650` (`safe-0650.png`) | `S03_Ancaman_ElbeSurutBeban` | Sungai Elbe surut bergosong pasir dengan `MEMUTAR 12 KM`, lalu sudut rendah pilar beton dengan panah merah `BEBAN +? TON` 100% di dalam zona aman | PASS |
| `745`, `855` (`safe-0855.png`), `980` (`safe-0980.png`), `1070` (`safe-1070.png`) | `S04_Rahasia_BaskomDanArchimedes` | `BASKOM + TIMBANGAN` & `JARUM TETAP!` kiri-ke-kanan terbaca sempurna, potongan palung `4,25 m` dengan panah air biru + `PRINSIP ARCHIMEDES` bebas penghalang kabin (catatan minor: plakat bawah pada `safe-0980.png` menyentuh zona deskripsi bawah TikTok/Reels), dan `BEBAN PILAR = KONSTAN` + sumber `WSV · TU DRESDEN · OPENSTAX` 100% di zona aman | PASS (minor note on S04c lower badge) |
| `1180` (`safe-1180.png`) & `1325` (`contact-sheet.png`) | `S05_Warisan_DuaKanalJerman` | Senja keemasan dengan pejalan kaki di trotoar, kartu `24.000 TON BAJA · 68.000 m³ BETON`, dan tarik mundur lebar `JEMBATAN AIR MAGDEBURG / MENYAMBUNG DUA KANAL SEJAK 2003` yang tenang dan penuh | PASS |

Contact sheet gabungan 12 frame dari MP4 final tersimpan di `out/qa-stills/contact-sheet.png`.

## 7. Final Recommendation
- **Verdict:** READY FOR OWNER REVIEW (Gate 6) — video `pov-3d` Jembatan Air Magdeburg lolos seluruh pengecekan teknis (`1080x1920`, `30 fps`, `45,4 detik` <= 60 detik), loudness (`-14.1 LUFS`, `-2.9 dBTP`), kamera `pov-3d`, kit check (`KIT CHECK: PASS`), typecheck (`0` error), render motion (`0` error, `0` loncatan tak terencana), SNR narasi (`+10.2 dB`), pause check (`0` kata dalam jeda), dan inspeksi visual still + safe-area dari MP4 final; catatan terbuka yang tersisa (STT Whisper tidak terpasang di host Windows dan pemutaran audio/video penuh belum didengar/ditonton langsung) dicatat jujur untuk tinjauan cepat pemilik.
