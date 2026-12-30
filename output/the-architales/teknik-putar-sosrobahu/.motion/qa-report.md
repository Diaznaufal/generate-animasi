# Remotion Video QA Report: Teknik Putar Sosrobahu — Balok Beton 480 Ton yang Diputar 90 Derajat di Atas Lapisan Oli

## 1. Render Output Verification
- **Output File:** `output/the-architales/teknik-putar-sosrobahu/out/teknik-putar-sosrobahu.mp4`
- **Cover Still:** `output/the-architales/teknik-putar-sosrobahu/out/cover.png` (frame 30, 00:01)
- **Before/After Texture Still:** `output/the-architales/teknik-putar-sosrobahu/out/qa-stills/no-texture-310.png` (`{"texture":false}`)
- **File Exists & Size:** 76.7 MB (80,432,881 bytes > 0)
- **Status:** PASS (dengan catatan terbuka: STT Whisper tidak terpasang pada Python host Windows ini, timing kata diselaraskan dari `SentenceBoundary` Edge-TTS dan `ffmpeg silencedetect`, serta pemutaran audio/video penuh belum didengar atau ditonton langsung)

## 2. Technical Conformance

| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` (H.264) | PASS |
| **FPS** | `30` | `30/1` | PASS |
| **Total Frames** | `1652` | `1652` | PASS |
| **Duration (s)** | `55.07s` (batas <= 60s) | `55.066667s` video / `55.100000s` container (AAC stereo 48 kHz, <= 60s) | PASS |
| **Shared Kit Check** | `KIT CHECK: PASS` | `KIT CHECK: PASS` (`sync-motion-kit.mjs check`) | PASS |

## 3. Audio-Visual Synchronization, Camera, 3D POV & Loudness
- **Audio Overlap / Cutoff:** Tidak terdeteksi pemotongan bicara. Kata terakhir `"ini"` berakhir pada `53.3256 s` (frame 1600), trek MP3 selesai di `54.23 s` (frame 1627), dan video berakhir di frame 1652 (`55.07 s`), menyisakan 25 frame ruang napas pada gambar payoff senja Tol Wiyoto Wiyono.
- **Pause Anchoring Check (`ffmpeg silencedetect -35 dB, 0.06 s` vs `narration-words.json`):** `18` jeda terdeteksi, `0` kata mulai > `0.15 s` di dalam jeda (setelah kalibrasi tepi bicara per kalimat dari 10 berkas WAV Edge-TTS).
- **Narration over Bed (speech band 300–3500 Hz, terukur via `ffmpeg volumedetect`, bukan didengar telinga):**
  - Campuran (`out/render-raw.mp4`, 0–53 s): `mean_volume: -24.5 dB` (`max_volume: -2.3 dB`)
  - Narasi tunggal (`public/audio/narration.mp3`, 0–53 s): `mean_volume: -24.9 dB` (`max_volume: -2.1 dB`)
  - Estimasi bed + SFX: `-35.1 dB` -> narasi berada **+10.2 dB** di atas bed (target `>= 5 dB`: **PASS**).
- **Sound Contract (`channel-defaults.json`):** Musik bed `0.2`, 28 cue SFX pada 55,07 detik (~1,97 dtk/cue, memenuhi target `secondsPerCue: 2`), seluruh volume cue berada dalam rentang `loop`/`movement`/`accent`. Catatan jujur: pemutaran audio belum didengarkan langsung oleh telinga manusia.
- **Captions:** Menggunakan `NarrationCaptions` dari `src/kit/` dengan timing per kata `public/audio/narration-words.json` (`edge-tts-sentence-boundary-pause-aligned`, 125 kata), penggantian ejaan & angka `90 derajat`, `Tjokorda`, `1988`, `22 meter`, `480 ton`, `80 cm`, posisi `y = 1344` di dalam safe zone (`bottom >= 320px`).
- **Caption sync vs STT (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2)** — `STT alignment failed: whisper could not start: spawnSync python3 EACCES` dan paket `faster-whisper` tidak terpasang pada Python host Windows ini (aturan mesin ini juga melarang panggilan ElevenLabs). Oleh karena itu caption sync STT **tidak ditandai PASS**; timing kata diselaraskan ke batas bicara nyata per kalimat via `ffmpeg silencedetect` dengan `0` kata mulai > `0.15 s` dalam jeda, dan perlu didengar sekilas oleh pemilik sebelum unggah.
- **Camera plan (`check-camera-plan.mjs`, `staging: pov-3d`):** **PASS** (`errors: []`, `peakAimSpeed: 0.1`, `peakAccentSpeed: 1.8`, `peakZoomPercent: 1.5`, `TextureProvider` aktif di `src/pov/engine.tsx`, seluruh 12 shot lolos batas pitch `<= 70°` dan minimal 2 perubahan tinggi/sudut/jarak di tiap potong).
- **Render motion (`check-render-motion.mjs`):** **PASS (0 errors)** (`frames: 1652`, `cuts: 14`, `longestFrozenSeconds: 0`). Sepuluh frame masuk daftar `inspect` dan seluruh strip diperiksa:
  - `99`, `408`, `727`, `990`, `1139`, `1218`, `1537`: 7 potongan shot `pov-3d` terencana (`S01b`, `S02b`, `S03b`, `S04b`, `S04c`, `S04d`, `S05b`, bukan cacat).
  - `jumps/frame-110.png`: `lightBeat` `sweep` cahaya keemasan terencana pada potongan celah oli `S01b` (bukan cacat).
  - `jumps/frame-623.png`: akhir transisi `fade` 12 frame dari `S02` ke `S03` (bukan cacat).
  - `jumps/frame-1252.png`: `lightBeat` `sweep` cahaya biru terencana pada kata `"berputar"` di `S04d` (bukan cacat).
  - Seluruh 4 cacat gerak yang ditemukan pada render pertama (kliping near-plane balok panjang `S01b` pada f=115–141 dan reset modulo arus kendaraan pada f=700 serta f=1244) sudah diperbaiki dan terkonfirmasi hilang pada render final. Catatan jujur: pemutaran video penuh belum ditonton langsung.
- **3D POV Audit (`4b1`):**
  1. Figur teknisi jalan layang modern (`S01a`, `S05a`) berdiri mantap di trotoar dengan bayangan kontak `feetShadow` dan helm proyek kuning tepat di `RIG.head (-566)` (tidak tenggelam atau melayang). **PASS**.
  2. Seluruh 12 shot memakai sudut 3/4 dengan pitch aman (`-25°` sampai `+12°`, `<= 70°`); teknisi `S01a` dan `S05a` berputar halus lewat `faceTurn` 24 frame. **PASS**.
  3. Peta `TELUK JAKARTA · TG. PRIOK / Jl. Ahmad Yani Jakarta Timur`, kartu nama `Ir. Tjokorda Raka Sukawati`, meteran jarum `78 kg/cm²`, kartu sumber `Sumber: ITB · UGM · UB · Kompas`, dan seluruh plakat dunia dipetakan rata ke permukaan 3D lewat `affineTo` dalam wadah `260×88` tanpa teks terpotong atau melar. **PASS**.
  4. Perbandingan `final-0310.png` vs `final-0320.png` (selang 10 frame) dan `no-texture-310.png` memastikan tekstur `TexOver` (`texTf` pada kayu meja, kain merah, dinding plester, lantai, aspal, beton pilar, dan median) aktif dan terkunci pada permukaan 3D tanpa meluncur. **PASS**.
  5. Langit siang pada `S01a` dan bukaan jendela `S02a` memakai `daySky` bergradien dengan pendar matahari dan awan bergeser. **PASS**.
  6. Setelah 8 perbaikan visual dan gerak (ruang koordinat plakat `260×88`, penggantian `GrassTuft` berbatang vertikal menjadi rumpun rumput rendah, pemindahan kartu nama penemu & `PIRING + MINYAK` ke atas meja di luar pita caption, pemisahan papan malam `S02b` & pelebaran menara sorot, penempatan `✕ JALAN TERTUTUP` di depan perancah `S03b`, pemendekan stub balok `S01b` agar bebas kliping near-plane, kontinuitas gerak kendaraan tanpa modulo wrap, serta peninggian label `LPBH · 80 cm` di `S04c`), tidak ada objek yang menghalangi subjek maupun teks yang tumpang tindih atau terpotong tepi frame. **PASS**.
- **Loudness (`master-audio.mjs --check`):** **PASS** (`integratedLufs: -13.9`, target `-14 ± 1 LUFS`; `truePeakDb: -2.5`, batas `<= -1.0 dB`; `errors: []`).

## 4. Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** `CoverBadge` `THE ARCHITALES` dan judul 1 baris `"Teknik Putar Sosrobahu"` (`titleSize: 58`) terbaca tajam 100% di dalam crop 3:4 (`y 240–1680`), berlatar Jalan Ahmad Yani, balok beton berputar `90°`, dan teknisi berhelm kuning di bawah langit `daySky`. **PASS**.
- **Who-is-who & karakter:** Tidak ada tokoh sejarah bernama yang digambar wajahnya (Ir. Tjokorda Raka Sukawati dikenali lewat kartu nama pada `S02a`) dan tidak ada figur manusia pada kilas balik 1988 (`S02b`, `S03a–b`). Satu figur teknisi proyek modern tanpa wajah (`Person` rig `src/art/Kit.tsx` via `src/pov/person.tsx`, rompi dan helm proyek kuning) berdiri konsisten sebagai pembanding skala di `S01a` dan `S05a` tanpa wajah tak sengaja. **PASS**.

## 5. Skill Process Audit

| Skill | Invoked for this video | Notes |
| :--- | :--- | :--- |
| `motion-voice-production` | Ya | Edge-TTS `id-ID-ArdiNeural` (`+0%`), per-sentence `SentenceBoundary` + kalibrasi `silencedetect`, `audio-manifest.json` |
| `motion-asset-production` | Ya | `asset-manifest.json` + komponen 3D SVG token-driven di `src/pov/` |
| `motion-production-planning` | Ya | `scripts/build-spec.mjs` -> `.motion/production-spec.json` (`staging: pov-3d`) |
| `motion-remotion-bridge` | Ya | `sync-motion-kit` (`KIT CHECK: PASS`), `pov/engine.tsx`, `pov/person.tsx`, `Cinema`, `TextureProvider`, `TransitionSeries` |
| `remotion-best-practices` | Ya | Dibaca sebelum menulis kode |
| `remotion-markup` | Ya | Dibaca sebelum menulis kode; pure frame-driven `interpolate`/`Easing`, tanpa CSS animation |
| `remotion-captions` | Ya | Dibaca sebelum menulis kode; `wordsToCaptions` + `NarrationCaptions` |
| `remotion-render` | Ya | Render MP4 + export `out/cover.png` & QA stills |
| `motion-video-qa` | Ya | Audit teknis, loudness, render motion, SNR, pause check, audit 3D POV `4b1`, dan inspeksi visual still + safe-area dari MP4 final |
| `motion-upload-copy` | Ya | Dijalankan setelah QA visual lulus (membaca `no-ai-tells.md` & `platform-limits.md`) |

## 6. Visual Inspection of Key Stills (Final MP4 + Safe-Area Overlay)

| Frame # | Scene | Visual Checks (Contrast, Clipping, Safe Area, Esthetics) | Status |
| :--- | :--- | :--- | :--- |
| `30` (`safe-0030.png` / `out/cover.png`) | `S01_Hook_BalokBerputar` | `CoverBadge` `THE ARCHITALES`, judul `Teknik Putar Sosrobahu`, balok berputar `90°`, plakat `90° DIPUTAR`, teknisi berhelm kuning, dan caption `macet` 100% berada dalam zona aman | PASS |
| `125` & `156` (`final-0125.png`, `final-0156.png`) | `S01_Hook_BalokBerputar` | Hub beton di puncak pilar berputar mulus di atas lapisan oli keemasan tanpa kliping kamera; plakat `LAPISAN OLI` tajam dan bebas tumpang tindih | PASS |
| `310` vs `320` & `no-texture-310.png` (`safe-0310.png`) | `S02_Lokasi_AhmadYani1988` | Meja kayu bertekstur, peta `TELUK JAKARTA · TG. PRIOK / Jl. Ahmad Yani Jakarta Timur`, kartu nama `Ir. Tjokorda Raka Sukawati`, dan caption `di Jalan` / `Ahmad` 100% di zona aman; tekstur terkunci tanpa meluncur | PASS |
| `520` (`safe-0520.png`) | `S02_Lokasi_AhmadYani1988` | Malam sorot `27 JULI 1988` dengan dua papan terpisah rapi (`27 JULI 1988` & `22 METER · 480 TON`) bebas penghalang menara lampu dan caption `480 ton` bersih | PASS |
| `665` & `815` (`safe-0815.png`) | `S03_Ancaman_MacetTanjungPriok` | Antrean truk menuju `PELABUHAN TANJUNG PRIOK ↑`, lalu perancah melintang dengan rambu merah `✕ JALAN TERTUTUP` utuh 100% di dalam zona aman | PASS |
| `925` (`safe-0925.png`), `1060`, `1185` (`safe-1185.png`), `1275` (`safe-1275.png`) | `S04_Rahasia_PiringanOli80cm` | Peraga `PIRING + MINYAK`, balok `DICOR SEJAJAR JALAN`, meteran `78 kg/cm²` + label `LPBH · 80 cm` terpisah rapi dari caption `menghapus`, dan `PUTAR 90° MULUS` + `Sumber: ITB · UGM · UB · Kompas` 100% terbaca jelas | PASS |
| `1430` (`safe-1430.png`) & `1595` (`contact-sheet.png`) | `S05_Warisan_PatenSosrobahu` | Senja keemasan dengan teknisi, kartu `PATEN INTERNASIONAL` & `MANILA & KUALA LUMPUR` 100% di zona aman, ditutup tarik mundur lebar `TOL WIYOTO WIYONO` yang tenang dan penuh | PASS |

Contact sheet gabungan 12 frame dari MP4 final tersimpan di `out/qa-stills/contact-sheet.png`.

## 7. Final Recommendation
- **Verdict:** READY FOR OWNER REVIEW (Gate 6) — video `pov-3d` Teknik Putar Sosrobahu lolos seluruh pengecekan teknis, loudness (`-13.9 LUFS`, `-2.5 dBTP`), kamera `pov-3d`, kit check (`KIT CHECK: PASS`), render motion (`0` error, `0` lompatan tak terencana setelah perbaikan), SNR narasi (`+10.2 dB`), pause check (`0` drift jeda), dan inspeksi visual still + safe-area dari MP4 final; catatan terbuka yang tersisa (STT Whisper tidak terpasang di host Windows dan pemutaran audio/video penuh belum didengar/ditonton langsung) dicatat jujur untuk tinjauan cepat pemilik.
