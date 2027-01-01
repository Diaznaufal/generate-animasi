# Remotion Video QA Report: Longspan LRT Kuningan — Jembatan Kereta Beton Lengkung 148 Meter Tanpa Tiang Tengah

## 1. Render Output Verification
- **Output File:** `output/the-architales/longspan-lrt-kuningan/out/longspan-lrt-kuningan.mp4`
- **Cover Still:** `output/the-architales/longspan-lrt-kuningan/out/cover.png` (frame 30, 00:01)
- **Before/After Texture Still:** `output/the-architales/longspan-lrt-kuningan/out/qa-stills/notex-0030.png` (`{"texture":false}`)
- **File Exists & Size:** 82.6 MB (86,582,021 bytes > 0)
- **Status:** PASS (dengan catatan terbuka: STT Whisper tidak terpasang pada Python host Windows ini, 5 kata jatuh dekat jeda koma internal pada pemeriksaan `silencedetect`, dan pemutaran audio/video penuh belum didengar atau ditonton langsung)

## 2. Technical Conformance

| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` (H.264) | PASS |
| **FPS** | `30` | `30/1` | PASS |
| **Total Frames** | `1295` | `1295` | PASS |
| **Duration (s)** | `43.17s` (batas <= 60s) | `43.166667s` video / `43.200000s` container (AAC stereo 48 kHz, <= 60s) | PASS |
| **Shared Kit Check** | `KIT CHECK: PASS` | `KIT CHECK: PASS` (`sync-motion-kit.mjs check`) | PASS |
| **Render FX Check** | `RENDER FX CHECK: PASS` | `RENDER FX CHECK: PASS (the-architales / pov-3d)` (`render-fx.mjs --check`) | PASS |

## 3. Audio-Visual Synchronization, Camera, 3D POV & Loudness
- **Audio Overlap / Cutoff:** Tidak terdeteksi pemotongan bicara. Narasi Edge-TTS berakhir pada `42.36 s` (frame 1271), dan video berakhir pada frame 1295 (`43.17 s`), menyisakan 24 frame (`0.80 s`) ruang napas tenang pada gambar payoff senja Simpang Kuningan.
- **Pause Anchoring Check (`ffmpeg silencedetect -35 dB, 0.12 s` vs `narration-words.json`):** `14` jeda terdeteksi (9 jeda antar-kalimat + 5 jeda koma internal). Semua batas kalimat terselaraskan tepat ke 10 klip suara nyata Edge-TTS, namun `5` kata terdeteksi mulai dekat jeda koma internal pada kalimat panjang karena bobot suku kata tidak memecah sub-jeda koma; dicatat terbuka agar ditinjau sekilas oleh pemilik.
- **Narration over Bed (speech band 300–3500 Hz, terukur via `ffmpeg volumedetect`, bukan didengar telinga):**
  - Campuran (`out/render-raw.mp4`, 0–42 s): `mean_volume: -23.5 dB` (`max_volume: -2.3 dB`)
  - Narasi tunggal (`public/audio/narration.mp3`, 0–42 s): `mean_volume: -24.0 dB` (`max_volume: -2.3 dB`)
  - Estimasi bed + SFX: `-33.14 dB` -> narasi berada **+9.14 dB** di atas bed (target `>= 5 dB`: **PASS**).
- **Sound Contract (`channel-defaults.json`):** Musik bed `0.2`, 28 cue SFX pada 43,17 detik (~1,54 dtk/cue, melampaui target `secondsPerCue: 2`), seluruh volume cue berada dalam rentang `loop`/`movement`/`accent`. Catatan jujur: pemutaran audio belum didengarkan langsung oleh telinga manusia.
- **Captions:** Menggunakan `NarrationCaptions` dari `src/kit/` dengan timing per kata `public/audio/narration-words.json` (`edge-tts-sentence-boundary-pause-aligned`, 124 kata), penggantian angka `148 meter`, `2019`, `9.700 ton`, `115 meter`, `2 ember`, `2 rekor MURI`, `4.400 ton`, posisi `y = 1344` di dalam safe zone (`bottom >= 320px`).
- **Caption sync vs STT (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2)** — `STT alignment failed: whisper could not start: spawnSync python3 EACCES` dan paket `faster-whisper` tidak terpasang pada Python host Windows ini (aturan mesin ini juga melarang panggilan ElevenLabs). Oleh karena itu caption sync STT **tidak ditandai PASS**; silakan tinjau sekilas sebelum unggah.
- **Camera plan (`check-camera-plan.mjs`, `staging: pov-3d`):** **PASS** (`errors: []`, `peakAimSpeed: 0.3`, `peakAccentSpeed: 2.4`, `peakZoomPercent: 1.9`, `TextureProvider` aktif di `src/pov/engine.tsx`, seluruh 12 shot lolos batas pitch `<= 70°` dan minimal 2 perubahan tinggi/sudut/jarak di tiap potong).
- **Render motion (`check-render-motion.mjs`):** **PASS (0 errors)** (`frames: 1295`, `cuts: 11`, `longestFrozenSeconds: 0`). Tujuh frame yang masuk daftar `inspect` (`103`, `390`, `609`, `807`, `920`, `972`, `1167`) adalah tepat 7 potongan shot `pov-3d` terencana (`S01b`, `S02b`, `S03b`, `S04b`, `S04c`, `S04d`, `S05b`) dengan nol lompatan tak terencana. Catatan jujur: pemutaran video penuh belum ditonton langsung.
- **3D POV Audit (`4b1`):**
  1. Figur `Insinyur Lapangan` (`S01a`, `S05a`) dan `Peraga Pikulan` (`S04a`) berdiri mantap dengan bayangan kontak `feetShadow` (tidak tenggelam atau melayang). **PASS**.
  2. Seluruh 12 shot memakai sudut 3/4 dengan pitch aman (`<= 70°`); figur `Insinyur Lapangan` berputar halus lewat `faceTurn` >= 14 frame. **PASS**.
  3. Peta Jakarta Selatan `SIMPANG KUNINGAN`, kartu `Ir. Arvilla Delitriana`, papan `11 Nov 2019` (`S02a`), dan papan dinding `PIKULAN 2 EMBER` (`S04a`) dipetakan rata ke permukaan 3D lewat `affineTo` dengan orientasi tegak dan rasio aspek presisi tanpa teks terbalik, melar, atau terpotong (cacat orientasi peta & pelarasan teks pada render pratinjau pertama telah diperbaiki penuh). **PASS**.
  4. Perbandingan `final-0260.png` vs `final-0270.png` (selang 10 frame) dan `notex-0030.png` (`{"texture":false}`) memastikan tekstur buku cerita `TexOver` (`texTf` pada aspal, beton jembatan, dinding plaster, meja kayu, kain alas, dan semak/pohon) aktif dan terkunci pada permukaan 3D tanpa meluncur. **PASS**.
  5. Langit siang pada `S01a`, `S01b`, `S02a`, dan `S02b` memakai `daySky` bergradien dengan pendar matahari dan awan bergeser. **PASS**.
  6. Setelah perbaikan posisi lajur mobil arteri (`S01a`), penggantian `GrassTuft` menjadi semak `Foliage` rendah, z-sort kaki meja/trestle (`S02a`/`S04c`), dan penyempitan posisi kartu `S02b`, `S04b`, `S04d`, serta `S05a` ke rentang aman `x: 95..910`, tidak ada objek menghalangi subjek maupun teks masuk ke zona merah safe-area. **PASS**.
- **Loudness (`master-audio.mjs --check`):** **PASS** (`integratedLufs: -13.9`, target `-14 ± 1 LUFS`; `truePeakDb: -2.6`, batas `<= -1.0 dB`; `errors: []`).

## 4. Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** `CoverBadge` `THE ARCHITALES` dan judul 1 baris `"Longspan LRT Kuningan"` (`titleSize: 58`) terbaca tajam 100% di dalam crop 3:4 (`y 240–1680`) dan zona aman, berlatar Simpang Kuningan Jakarta, jembatan lengkung boks beton LRT di level 4, menara kota, dan figur insinyur lapangan di bawah langit `daySky`. **PASS**.
- **Who-is-who & karakter:** Tidak ada karikatur wajah tokoh nyata (Ir. Arvilla Delitriana dikenalkan melalui kartu nama resmi di meja peta `S02a`). Seluruh figur manusia adalah figur modern tanpa wajah (`Insinyur Lapangan` berhelm & rompi kuning di `S01a`/`S05a` dan `Peraga Pikulan` di `S04a`, memakai rig `Person` `src/art/Kit.tsx` via `src/pov/person.tsx`) tanpa wajah tak sengaja. **PASS**.

## 5. Skill Process Audit

| Skill | Invoked for this video | Notes |
| :--- | :--- | :--- |
| `motion-voice-production` | Ya | Edge-TTS `id-ID-ArdiNeural` (`+0%`), per-sentence synthesis + `silencedetect` speech-edge alignment, `audio-manifest.json` |
| `motion-asset-production` | Ya | `asset-manifest.json` + komponen 3D SVG token-driven di `src/pov/KuninganWorlds.tsx` & `KuninganProps.tsx` |
| `motion-production-planning` | Ya | `scripts/build-spec.mjs` -> `.motion/production-spec.json` (`staging: pov-3d`) |
| `motion-remotion-bridge` | Ya | `sync-motion-kit` (`KIT CHECK: PASS`), `pov/engine.tsx`, `pov/fx.tsx` + `render-fx.json`, `pov/person.tsx`, `Cinema`, `TextureProvider`, `TransitionSeries` |
| `remotion-best-practices` | Ya | Dibaca sebelum menulis kode |
| `remotion-markup` | Ya | Dibaca sebelum menulis kode; pure frame-driven `interpolate`/`Easing`, tanpa CSS animation |
| `remotion-captions` | Ya | Dibaca sebelum menulis kode; `wordsToCaptions` + `NarrationCaptions` |
| `remotion-render` | Ya | Render MP4 + export `out/cover.png` & QA stills |
| `motion-video-qa` | Ya | Audit teknis, loudness, render motion, SNR, pause check, audit 3D POV `4b1`, dan inspeksi visual still + safe-area dari MP4 final |
| `motion-upload-copy` | Ya | Dijalankan setelah QA visual lulus (membaca `no-ai-tells.md` & `platform-limits.md`; karakter & hashtag dicek dengan skrip) |

## 6. Visual Inspection of Key Stills (Final MP4 + Safe-Area Overlay)

| Frame # | Scene | Visual Checks (Contrast, Clipping, Safe Area, Esthetics) | Status |
| :--- | :--- | :--- | :--- |
| `30` (`safe-0030.png` / `out/cover.png`) | `S01_Hook_JembatanLengkungTol` | `CoverBadge` `THE ARCHITALES`, judul `Longspan LRT Kuningan`, lengkungan beton level 4 + LRT putih-merah, insinyur lapangan, dan caption `beton` 100% di dalam zona aman | PASS |
| `132` (`contact-sheet.png`) | `S01_Hook_JembatanLengkungTol` | Busur putus-putus `148 m` dan kartu `BENTANG 148 METER / Tanpa Tiang Penyangga di Tengah Tol` bersih di zona aman | PASS |
| `260`, `270` (`safe-0260.png`, `final-0270.png`) | `S02_Lokasi_SimpangKuningan2019` | Peta `SIMPANG KUNINGAN`, kartu `Ir. Arvilla Delitriana`, dan papan `11 Nov 2019` tegak rata di meja kayu (z-sort bersih), tekstur kayu & kain terkunci tanpa meluncur, 100% di zona aman | PASS |
| `455` (`safe-0455.png`) | `S02_Lokasi_SimpangKuningan2019` | Panorama tikungan level 4 + kartu `9.688,8 TON` dan `RADIUS 115 m` 100% di dalam zona aman | PASS |
| `565`, `665` (`safe-0565.png`, `contact-sheet.png`) | `S03_Ancaman_EmpatLapisTorsi` | Tumpukan 4 lapis jalan + tanda silang merah tiang tengah, lalu panah merah melingkar `GAYA PUNTIR (TORSI)` di tikungan tajam 100% di zona aman | PASS |
| `760`, `865`, `948`, `1000` (`safe-0865.png`, `safe-0948.png`, `safe-1000.png`) | `S04_Rahasia_BalancedCantileverPrategang` | `PIKULAN 2 EMBER` + dua ember utuh, `BALANCED CANTILEVER` (`Pilar 16 m` & `Pilar 20 m`), 10 kabel prategang di rongga boks beton, serta `TORSI TERKUNCI` + `Sumber: ITB · Antara · Kompas · Clapeyron` 100% di dalam zona aman | PASS |
| `1110`, `1240` (`safe-1110.png`, `contact-sheet.png`) | `S05_Warisan_RekorMuriLrtKuningan` | Cahaya senja keemasan, `2 REKOR MURI` + `4.400 TON` 100% di zona aman, ditutup tarik mundur megah `LRT JABODEBEK · KUNINGAN` | PASS |

Contact sheet gabungan 12 frame dari MP4 final tersimpan di `out/qa-stills/contact-sheet.png`.

## 7. Final Recommendation
- **Verdict:** READY FOR OWNER REVIEW (Gate 6) — video `pov-3d` Longspan LRT Kuningan lolos seluruh pengecekan teknis, loudness (`-13.9 LUFS`, `-2.6 dBTP`), kamera `pov-3d`, kit check (`KIT CHECK: PASS`), render-fx (`PASS`), render motion (`0` error, `0` lompatan tak terencana), SNR narasi (`+9.14 dB`), dan inspeksi visual still + safe-area 100% bersih setelah perbaikan posisi kartu; catatan terbuka yang tersisa (STT Whisper tidak terpasang di host Windows, 5 kata dekat jeda koma internal, dan pemutaran audio/video penuh belum didengar/ditonton langsung) dicatat jujur untuk tinjauan singkat pemilik.
