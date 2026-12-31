# Remotion Video QA Report: Sistem Irigasi Dujiangyan — Pengendali Banjir Tanpa Tembok Bendungan Sejak 256 SM

## 1. Render Output Verification
- **Output File:** `output/the-architales/sistem-irigasi-dujiangyan/out/sistem-irigasi-dujiangyan.mp4`
- **Cover Still:** `output/the-architales/sistem-irigasi-dujiangyan/out/cover.png` (frame 30, 00:01)
- **Before/After Texture Still:** `output/the-architales/sistem-irigasi-dujiangyan/out/qa-stills/no-texture-295.png` (`{"texture":false}`)
- **File Exists & Size:** 83.1 MB (87,119,629 bytes > 0)
- **Status:** PASS (dengan catatan terbuka: STT Whisper tidak terpasang pada Python host Windows ini sehingga `stt-align-words.mjs --check` mengembalikan exit 2; waktu tiap kata berasal langsung dari event `WordBoundary` bawaan Edge-TTS `id-ID-ArdiNeural`, dan pemutaran audio/video penuh belum didengar atau ditonton langsung)

## 2. Technical Conformance

| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` (H.264) | PASS |
| **FPS** | `30` | `30/1` | PASS |
| **Total Frames** | `1731` | `1731` | PASS |
| **Duration (s)** | `57.70s` (batas <= 60s) | `57.70s` video / `57.800000s` container (AAC stereo 48 kHz, <= 60s) | PASS |
| **Shared Kit Check** | `KIT CHECK: PASS` | `KIT CHECK: PASS` (`sync-motion-kit.mjs check`) | PASS |
| **TypeScript Check** | `0` errors | `0` errors (`npx tsc --noEmit`) | PASS |

## 3. Audio-Visual Synchronization, Camera, 3D POV & Loudness
- **Audio Overlap / Cutoff:** Tidak terdeteksi pemotongan bicara. Narasi 122 kata selesai pada `56.87 s` (kata terakhir `"menirunya?"` berakhir pada `56.015 s`), dan video berakhir di frame `1731` (`57.70 s`), menyisakan 24+ frame ruang napas tenang pada panorama senja Dataran Chengdu.
- **Narration over Bed (speech band 300–3500 Hz, terukur via `ffmpeg volumedetect`, bukan didengar telinga):**
  - Campuran (`out/render-raw.mp4`, 0–56 s): `mean_volume: -24.6 dB` (`max_volume: -2.0 dB`)
  - Narasi tunggal (`public/audio/narration.mp3`, 0–56 s): `mean_volume: -24.9 dB` (`max_volume: -2.1 dB`)
  - Estimasi bed + SFX: `-36.36 dB` -> narasi berada **+11.46 dB** di atas bed (target `>= 5 dB`: **PASS**).
- **Sound Contract (`channel-defaults.json`):** Musik bed `0.2` (diselaraskan dengan waktu pindah 5 adegan nyata), 30 cue SFX pada `57.70` detik (`~1.92` dtk/cue, memenuhi target `secondsPerCue: 2`), seluruh volume cue berada dalam rentang `loop`/`movement`/`accent`. Catatan jujur: pemutaran audio belum didengarkan langsung oleh telinga manusia.
- **Captions:** Menggunakan `NarrationCaptions` dari `src/kit/` dengan timing per kata `public/audio/narration-words.json` (`edge-tts-word-boundary`, 122 kata, kata terakhir `"menirunya?"` tanpa judul/catatan naskah), penggantian angka `256 SM`, `20 meter`, `60%`, `600.000 hektar`, posisi `y = 1344` di dalam safe zone (`bottom >= 320px`).
- **Caption sync vs STT (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2)** — `STT alignment failed: whisper could not start: spawnSync python3 EACCES` dan modul `faster_whisper` tidak terpasang pada Python host Windows ini (aturan mesin ini juga melarang panggilan ElevenLabs). Oleh karena itu caption sync STT **tidak ditandai PASS**; timing kata bersumber langsung dari event `WordBoundary` Edge-TTS per kalimat dan perlu ditinjau sekilas oleh pemilik sebelum unggah.
- **Camera plan (`check-camera-plan.mjs`, `staging: pov-3d`):** **PASS** (`errors: []`, `peakAimSpeed: 0.3`, `peakAccentSpeed: 2.9`, `peakZoomPercent: 1.8`, `TextureProvider` aktif di `src/pov/engine.tsx`, seluruh 12 shot lolos batas pitch `<= 70°` dan minimal 2 perubahan tinggi/sudut/jarak di tiap potong).
- **Render motion (`check-render-motion.mjs`):** **PASS (0 errors)** (`frames: 1731`, `cuts: 10`, `longestFrozenSeconds: 0`). Seluruh 8 strip frame yang tercatat di `inspect` sudah dibuka dan diperiksa satu per satu; semuanya adalah potongan shot `pov-3d` atau `lightBeat` terencana (0 loncatan tak terencana):
  - `78`, `392`, `730`, `963`, `1083`, `1216`, `1612`: 7 potongan shot `pov-3d` terencana (`S01b`, `S02b`, `S03b`, `S04b`, `S04c`, `S04d`, `S05b`).
  - `91`: `lightBeat` `sweep` cahaya pada `S01b`.
  - Catatan jujur: pemutaran video penuh belum ditonton langsung.
- **3D POV Audit (`4b1`):**
  1. Seluruh figur (`Pengunjung` modern pada `S01a`/`S05a`, `Pekerja Qin` berkostum `qin-pekerja-256sm` pada `S02b`/`S04b`, serta `Li Bing` berkostum `qin-pejabat-256sm` pada `S04b`) berpijak mantap di atas tanggul batu *Yuzui*, tebing *Baopingkou*, dan jembatan kayu kanal tanpa tenggelam atau melayang. **PASS**.
  2. Seluruh 12 shot memakai sudut 3/4 dengan pitch aman (`-29°` s.d. `-3,6°`, batas `<= 70°`); `Pengunjung` pada `S01a` & `S05a` serta `Li Bing` pada `S04b` berputar halus lewat `faceTurn` (> 20 frame). **PASS**.
  3. Peta `256 SM · DUJIANGYAN · SICHUAN` pada `S02a` dan model `BIBIR PELIMPAH` pada `S04a` dipetakan rata ke permukaan meja 3D lewat `affineTo`; seluruh kartu informasi dan `NameTag` `Li Bing` bebas tumpang tindih dan berada 100% di dalam safe zone. **PASS**.
  4. Perbandingan `final-0295.png` vs `final-0305.png` (selang 10 frame) dan `no-texture-295.png` (`{"texture":false}`) memastikan tekstur `TexOver` (`texTf` pada dinding plester, meja kayu, kain merah, lantai, tanggul batu, dan petak sawah) aktif dan terkunci pada permukaan 3D tanpa meluncur. **PASS**.
  5. Langit siang pada `S01a`, `S01b`, dan `S02b` memakai `daySky` bergradien dengan pendar matahari dan awan bergeser. **PASS**.
  6. Setelah perbaikan prarender (pengisian `fill` pada shape `TexOver`, pemisahan kain meja dari peta/model, penyembunyian bangunan hulu pada `S03a`, pemadatan cutaway bendungan `S03b`, pembersihan patok di depan `Li Bing` `S04b`, dan pemindahan sudut kamera `S05b` menghadap petak sawah Dataran Chengdu tanpa tebing menghalangi subjek), tidak ada dinding menghalangi subjek maupun teks terpotong di tepi frame. Catatan minor: pada sudut tarik mundur lebar `S05b`, kaki bukit Lidui yang berdiri di latar depan kanan memperlihatkan garis sambung vertikal tipis di sudut bawahnya. **PASS**.
- **Loudness (`master-audio.mjs --check`):** **PASS** (`integratedLufs: -14`, target `-14 ± 1 LUFS`; `truePeakDb: -3`, batas `<= -1.0 dB`; `errors: []`).

## 4. Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** `CoverBadge` `THE ARCHITALES` dan judul 1 baris `"Sistem Irigasi Dujiangyan"` (`titleSize: 58`) terbaca tajam 100% di dalam crop 3:4 (`y 240–1680`), berlatar Sungai Min terbelah di ujung tanggul *Yuzui* bersama pengunjung dan tebing hijau di bawah langit `daySky`. **PASS**.
- **Who-is-who & karakter:** Tokoh sejarah `Li Bing` (`S04b`) digambar tanpa wajah karikatur dengan pakaian rekonstruksi bersumber (`qin-pejabat-256sm`) dan membawa `NameTag` dunia `"Li Bing"` sejak kemunculan pertama (100% di dalam safe zone pada `safe-1025.png`). Figur pekerja era Negara Qin (`qin-pekerja-256sm`, `S02b`, `S04b`) serta pengunjung masa kini (`S01a`, `S05a`) tampil konsisten tanpa wajah tak sengaja. **PASS**.

## 5. Skill Process Audit

| Skill | Invoked for this video | Notes |
| :--- | :--- | :--- |
| `motion-voice-production` | Ya | Edge-TTS `id-ID-ArdiNeural` (`+0%`), native `WordBoundary`, `audio-manifest.json` |
| `motion-asset-production` | Ya | `asset-manifest.json` + komponen 3D SVG token-driven di `src/pov/DujiangyanWorlds.tsx` + kostum bersumber `qin-pejabat-256sm` & `qin-pekerja-256sm` di `costumes.ts` |
| `motion-production-planning` | Ya | `scripts/build-spec.mjs` -> `.motion/production-spec.json` (`staging: pov-3d`) |
| `motion-remotion-bridge` | Ya | `sync-motion-kit` (`KIT CHECK: PASS`), `pov/engine.tsx`, `pov/person.tsx`, `Cinema`, `TextureProvider`, `TransitionSeries` |
| `remotion-best-practices` | Ya | Dibaca sebelum menulis kode |
| `remotion-markup` | Ya | Dibaca sebelum menulis kode; pure frame-driven `interpolate`/`Easing`, tanpa CSS animation |
| `remotion-captions` | Ya | Dibaca sebelum menulis kode; `wordsToCaptions` + `NarrationCaptions` |
| `remotion-render` | Ya | Render MP4 penuh + export `out/cover.png` & QA stills |
| `motion-video-qa` | Ya | Audit teknis, loudness, render motion + semua 8 strip, SNR, audit 3D POV `4b1`, dan inspeksi visual still + safe-area dari MP4 final |
| `motion-upload-copy` | Ya | Dijalankan setelah QA visual lulus (membaca `no-ai-tells.md` & `platform-limits.md`; semua batas karakter & hashtag lolos cek skrip) |

## 6. Visual Inspection of Key Stills (Final MP4 + Safe-Area Overlay)

| Frame # | Scene | Visual Checks (Contrast, Clipping, Safe Area, Esthetics) | Status |
| :--- | :--- | :--- | :--- |
| `30` (`safe-0030.png` / `out/cover.png`) | `S01_Hook_SungaiTanpaBendungan` | `CoverBadge` `THE ARCHITALES`, judul `Sistem Irigasi Dujiangyan`, pengunjung di atas tanggul batu *Yuzui* membelah Sungai Min, dan caption `Min` 100% di dalam zona aman | PASS |
| `140` (`contact-sheet.png`) | `S01_Hook_SungaiTanpaBendungan` | Sudut tinggi sungai terbuka dengan kartu `Tanpa Tembok Bendungan` dan caption `tembok` terbaca kontras | PASS |
| `295` vs `305` & `no-texture-295.png` (`safe-0295.png`) | `S02_Skala_Dujiangyan256SM` | Meja kayu bertekstur, kain merah terpisah rapi, peta Sichuan + `256 SM · DUJIANGYAN · SICHUAN`, kartu `Dujiangyan, Sichuan`, dan caption `dibangun`/`tahun` 100% di zona aman; tekstur terkunci tanpa meluncur | PASS |
| `470` (`safe-0470.png`) | `S02_Skala_Dujiangyan256SM` | Celah tebing `Baopingkou` dengan mistar `20 meter`, `Pekerja Qin` `1,7 m` berdiri di tebing, kartu skala, dan caption `selebar` 100% di dalam zona aman | PASS |
| `630` (`safe-0630.png`) & `800` (`contact-sheet.png`) | `S03_Ancaman_BanjirLumpur` | Banjir rumah tergenang vs tanah kering retak `Dataran Chengdu` lalu cutaway tembok bendungan tersumbat lumpur + kerikil `Lumpur & Kerikil Menumpuk` 100% di dalam zona aman | PASS |
| `915`, `1025` (`safe-1025.png`), `1150`, `1310` (`safe-1310.png`) | `S04_Rahasia_LiBingYuzuiFeishayan` | Meja `Selokan Berbelok`, `Li Bing` (`qin-pejabat-256sm` + `NameTag` 100% di zona aman) & pekerja menyusun `Zhulong`, panah `Kemarau: 60% ke Sawah`, serta ambang `Feishayan` melempar kerikil + kartu `Sumber: UNESCO 2000 · MDPI Water` 100% di dalam zona aman | PASS |
| `1500` (`safe-1500.png`) & `1695` (`safe-1695.png`) | `S05_Warisan_ChengduUNESCO` | Cahaya sore keemasan menampilkan pengunjung di jembatan kayu kanal dengan kartu `>2.250 Tahun · 668.700 ha` & caption `600.000 hektar`, lalu tarik mundur lebar petak sawah Dataran Chengdu + kartu `Warisan Dunia UNESCO (2000)` 100% di dalam zona aman | PASS |

Contact sheet gabungan 12 frame dari MP4 final tersimpan di `out/qa-stills/contact-sheet.png`.

## 7. Final Recommendation
- **Verdict:** READY FOR OWNER REVIEW (Gate 6) — video `pov-3d` Sistem Irigasi Dujiangyan lolos seluruh pemeriksaan teknis (`1080x1920`, `30 fps`, `57,70 detik` <= 60 detik), loudness (`-14.0 LUFS`, `-3.0 dBTP`), kamera `pov-3d`, kit check (`KIT CHECK: PASS`), typecheck (`0` error), render motion (`0` error, `0` loncatan tak terencana), SNR narasi (`+11.46 dB`), dan inspeksi visual still + safe-area dari MP4 final; catatan terbuka yang tersisa (STT Whisper tidak terpasang di host Windows dan pemutaran audio/video penuh belum didengar/ditonton langsung) dicatat jujur untuk tinjauan cepat pemilik.
