# Remotion Video QA Report: Jembatan Akar Bayang — Jembatan Akar Beringin Hidup yang Makin Tebal Seiring Waktu

## 1. Render Output Verification
- **Output File:** `output/the-architales/jembatan-akar-bayang/out/jembatan-akar-bayang.mp4`
- **Cover Still:** `output/the-architales/jembatan-akar-bayang/out/cover.png` (frame 30, 00:01)
- **Before/After Texture Still:** `output/the-architales/jembatan-akar-bayang/out/qa-stills/no-texture-220.png` (`{"texture":false}`)
- **File Exists & Size:** 61.3 MB (64,279,689 bytes > 0)
- **Status:** PASS (dengan catatan terbuka: STT Whisper tidak terpasang pada Python host Windows ini sehingga `stt-align-words.mjs --check` mengembalikan exit 2; waktu tiap kata berasal langsung dari event `WordBoundary` bawaan Edge-TTS `id-ID-ArdiNeural`, dan pemutaran audio/video penuh belum didengar atau ditonton langsung)

## 2. Technical Conformance

| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` (H.264) | PASS |
| **FPS** | `30` | `30/1` | PASS |
| **Total Frames** | `1347` | `1347` | PASS |
| **Duration (s)** | `44.90s` (batas <= 60s) | `44.90s` video / `45.000000s` container (AAC stereo 48 kHz, <= 60s) | PASS |
| **Shared Kit Check** | `KIT CHECK: PASS` | `KIT CHECK: PASS` (`sync-motion-kit.mjs check`) | PASS |
| **TypeScript Check** | `0` errors | `0` errors (`npx tsc --noEmit`) | PASS |

## 3. Audio-Visual Synchronization, Camera, 3D POV & Loudness
- **Audio Overlap / Cutoff:** Tidak terdeteksi pemotongan bicara. Narasi 124 kata selesai pada `44.08 s` (frame 1323), dan video berakhir di frame 1347 (`44.90 s`), menyisakan 24 frame (`0.8 s`) ruang napas tenang pada panorama sore *Titian Aka* dan jembatan permanen.
- **Narration over Bed (speech band 300–3500 Hz, terukur via `ffmpeg volumedetect`, bukan didengar telinga):**
  - Campuran (`out/render-raw.mp4`, 0–44 s): `mean_volume: -23.9 dB` (`max_volume: -2.8 dB`)
  - Narasi tunggal (`public/audio/narration.mp3`, 0–44 s): `mean_volume: -24.3 dB` (`max_volume: -2.7 dB`)
  - Estimasi bed + SFX: `-34.45 dB` -> narasi berada **+10.15 dB** di atas bed (target `>= 5 dB`: **PASS**).
- **Sound Contract (`channel-defaults.json`):** Musik bed `0.2` (diselaraskan dengan waktu pindah 5 adegan nyata), 28 cue SFX pada `44.90` detik (~`1.60` dtk/cue, memenuhi target `secondsPerCue: 2`), seluruh volume cue berada dalam rentang `loop`/`movement`/`accent`. Catatan jujur: pemutaran audio belum didengarkan langsung oleh telinga manusia.
- **Captions:** Menggunakan `NarrationCaptions` dari `src/kit/` dengan timing per kata `public/audio/narration-words.json` (`edge-tts-word-boundary`, 124 kata, tanpa judul/catatan naskah), penggantian angka `25 meter`, `10 meter`, `1890`, `26 tahun`, `1916`, posisi `y = 1344` di dalam safe zone (`bottom >= 320px`).
- **Caption sync vs STT (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2)** — `STT alignment failed: whisper could not start: spawnSync python3 EACCES` dan paket `faster-whisper` tidak terpasang pada Python host Windows ini (aturan mesin ini juga melarang panggilan ElevenLabs). Oleh karena itu caption sync STT **tidak ditandai PASS**; timing kata bersumber langsung dari event `WordBoundary` Edge-TTS per kalimat dan perlu ditinjau sekilas oleh pemilik sebelum unggah.
- **Camera plan (`check-camera-plan.mjs`, `staging: pov-3d`):** **PASS** (`errors: []`, `peakAimSpeed: 0.3`, `peakAccentSpeed: 3`, `peakZoomPercent: 3.1`, `TextureProvider` aktif di `src/pov/engine.tsx`, seluruh 12 shot lolos batas pitch `<= 70°` dan minimal 2 perubahan tinggi/sudut/jarak di tiap potong).
- **Render motion (`check-render-motion.mjs`):** **PASS (0 errors)** (`frames: 1347`, `cuts: 13`, `longestFrozenSeconds: 0`). Setelah perbaikan posisi pohon beringin dekat (`x = 3.8, z = -13.4`) dan transisi fade halus penyatuan kambium `S04c`, keempat loncatan tak terencana pada render pertama (`777`, `829`, `899`, `929`) hilang 100%. Delapan frame yang tercatat di `inspect` seluruhnya adalah potongan/beat terencana:
  - `107`, `292`, `558`, `748`, `904`, `996`, `1247`: 7 potongan shot `pov-3d` terencana (`S01b`, `S02b`, `S03b`, `S04b`, `S04c`, `S04d`, `S05b`, bukan cacat).
  - `118`: `lightBeat` `sweep` cahaya pada `S01b` (bukan cacat).
  - Catatan jujur: pemutaran video penuh belum ditonton langsung.
- **3D POV Audit (`4b1`):**
  1. Seluruh figur (`Pengunjung` modern pada `S01a`/`S02b`/`S05a`, `Warga 1890` & `Anak Mengaji` berkostum `minang-harian-1900` pada `S03b`, serta `Pakiah Sokan` berkostum `minang-ulama-1900` pada `S04b`) berpijak mantap di atas dek titian dan jalan setapak tebing tanpa tenggelam atau melayang. **PASS**.
  2. Seluruh 12 shot memakai sudut 3/4 dengan pitch aman (`<= 70°`); `Pengunjung` pada `S01a` dan `S05a` berputar halus lewat `faceTurn` (> 20 frame). **PASS**.
  3. Peta `SUMATERA BARAT` pada `S02a` dan plakat dunia dipetakan rata ke permukaan 3D lewat `affineTo`; seluruh kartu informasi dan `NameTag` `Pakiah Sokan` bebas tumpang tindih dan berada 100% di dalam safe zone. **PASS**.
  4. Perbandingan `final-0220.png` vs `final-0230.png` (selang 10 frame) dan `no-texture-220.png` (`{"texture":false}`) memastikan tekstur `TexOver` (`texTf` pada meja kayu, kain merah, dinding plester, lantai, tebing batu, kulit beringin, dan jalan setapak) aktif dan terkunci pada permukaan 3D tanpa meluncur. **PASS**.
  5. Langit siang pada `S01a`, `S02a`, dan `S02b` memakai `daySky` bergradien dengan pendar matahari dan awan bergeser. **PASS**.
  6. Setelah perbaikan prarender & QA (pemindahan permukaan tebing dan lantai ruang ke lapisan `ground`, pemindahan kamera `S02b` & `S05b` ke lembah terbuka, pergeseran posisi pohon beringin dekat agar tidak melewati lensa `S04b`, penghapusan pop 1-frame pada kambium `S04c`, dan penempatan `Pengunjung` di garis pandang `S01a` & `S05a`), tidak ada dinding/batang/kanopi menghalangi subjek maupun properti terpotong di tepi frame. **PASS**.
- **Loudness (`master-audio.mjs --check`):** **PASS** (`integratedLufs: -14`, target `-14 ± 1 LUFS`; `truePeakDb: -2`, batas `<= -1.0 dB`; `errors: []`).

## 4. Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** `CoverBadge` `THE ARCHITALES` dan judul 1 baris `"Jembatan Akar Bayang"` (`titleSize: 58`) terbaca tajam 100% di dalam crop 3:4 (`y 240–1680`), berlatar Sungai Batang Bayang, jembatan akar hidup dengan pengunjung melintas di atasnya, dan pohon beringin induk di bawah langit `daySky`. **PASS**.
- **Who-is-who & karakter:** Tokoh sejarah `Pakiah Sokan` (`S04b`) digambar tanpa wajah karikatur dengan pakaian rekonstruksi bersumber (`minang-ulama-1900`) dan langsung membawa `NameTag` dunia `"Pakiah Sokan"` sejak frame pertama kemunculannya (100% di dalam safe zone pada `safe-0820.png`). Figur warga & anak mengaji era 1890 (`minang-harian-1900`, `S03b`) serta pengunjung masa kini (`S01a`, `S02b`, `S05a`) tampil konsisten tanpa wajah tak sengaja. **PASS**.

## 5. Skill Process Audit

| Skill | Invoked for this video | Notes |
| :--- | :--- | :--- |
| `motion-voice-production` | Ya | Edge-TTS `id-ID-ArdiNeural` (`+0%`), native `WordBoundary`, `audio-manifest.json` |
| `motion-asset-production` | Ya | `asset-manifest.json` + komponen 3D SVG token-driven di `src/pov/BayangWorlds.tsx` + kostum bersumber di `costumes.ts` |
| `motion-production-planning` | Ya | `scripts/build-spec.mjs` -> `.motion/production-spec.json` (`staging: pov-3d`) |
| `motion-remotion-bridge` | Ya | `sync-motion-kit` (`KIT CHECK: PASS`), `pov/engine.tsx`, `pov/person.tsx`, `Cinema`, `TextureProvider`, `TransitionSeries` |
| `remotion-best-practices` | Ya | Dibaca sebelum menulis kode |
| `remotion-markup` | Ya | Dibaca sebelum menulis kode; pure frame-driven `interpolate`/`Easing`, tanpa CSS animation |
| `remotion-captions` | Ya | Dibaca sebelum menulis kode; `wordsToCaptions` + `NarrationCaptions` |
| `remotion-render` | Ya | Render MP4 penuh + export `out/cover.png` & QA stills |
| `motion-video-qa` | Ya | Audit teknis, loudness, render motion + strip, SNR, audit 3D POV `4b1`, dan inspeksi visual still + safe-area dari MP4 final |
| `motion-upload-copy` | Ya | Dijalankan setelah QA visual lulus (membaca `no-ai-tells.md` & `platform-limits.md`; semua batas karakter & hashtag lolos cek skrip) |

## 6. Visual Inspection of Key Stills (Final MP4 + Safe-Area Overlay)

| Frame # | Scene | Visual Checks (Contrast, Clipping, Safe Area, Esthetics) | Status |
| :--- | :--- | :--- | :--- |
| `30` (`safe-0030.png` / `out/cover.png`) | `S01_Hook_AkarMakinTebal` | `CoverBadge` `THE ARCHITALES`, judul `Jembatan Akar Bayang`, pengunjung di atas anyaman akar, pohon beringin, sungai, dan caption `Bayang` 100% di dalam zona aman | PASS |
| `130` (`contact-sheet.png`) | `S01_Hook_AkarMakinTebal` | Perbandingan `KAYU LAPUK` retak vs `AKAR HIDUP` menebal tajam dan kontras, bebas tumpang tindih dengan caption `jembatan` | PASS |
| `220` vs `230` & `no-texture-220.png` (`safe-0220.png`) | `S02_Skala_BayangUtara` | Meja kayu bertekstur lengkap dengan kaki, kain merah, peta `SUMATERA BARAT` + pin, kartu `Bayang Utara, Pesisir Selatan`, dan caption `Utara`/`Pesisir` 100% di dalam zona aman; tekstur terkunci tanpa meluncur | PASS |
| `350` (`safe-0350.png`) | `S02_Skala_BayangUtara` | Bentang penuh `Panjang ~25 m` dengan pengunjung `1,7 m` di tengah titian, garis `Tinggi ~10 m` turun ke sungai di bawah `daySky`, dan caption `25 meter` 100% di dalam zona aman | PASS |
| `490` (`contact-sheet.png`) & `600` (`safe-0600.png`) | `S03_Ancaman_Banjir1890` | Hujan deras banjir `Sekitar Tahun 1890` mematahkan titian bambu, lalu `Warga 1890` & `Anak Mengaji` berkostum `minang-harian-1900` terhenti di tepi tebing 100% di dalam zona aman | PASS |
| `700`, `820` (`safe-0820.png`), `940`, `1018` (`safe-1018.png`) | `S04_Rahasia_PakiahSokanInosculation` | Meja `Analogi Tali Ranting Hidup`, `Pakiah Sokan` (`minang-ulama-1900` + `NameTag` 100% di zona aman), cutaway `Inosculation · Akar Ficus` dengan cincin kambium dan aliran nutrisi mulus tanpa pop 1-frame, serta `Daya Tarik Bertambah` + `Sumber: Pemkab Pesisir Selatan · Scientific Reports (2019)` 100% di zona aman | PASS |
| `1130` (`contact-sheet.png`) & `1290` (`safe-1290.png`) | `S05_Warisan_TitianAka` | Cahaya sore keemasan menampilkan pengunjung di dek `Titian Aka · Sejak 1916` berkawat pengaman, lalu tarik mundur lebar menampilkan *Titian Aka* dan `Jembatan Permanen` di latar 100% di zona aman | PASS |

Contact sheet gabungan 12 frame dari MP4 final tersimpan di `out/qa-stills/contact-sheet.png`.

## 7. Final Recommendation
- **Verdict:** READY FOR OWNER REVIEW (Gate 6) — video `pov-3d` Jembatan Akar Bayang lolos seluruh pemeriksaan teknis (`1080x1920`, `30 fps`, `44,9 detik` <= 60 detik), loudness (`-14.0 LUFS`, `-2.0 dBTP`), kamera `pov-3d`, kit check (`KIT CHECK: PASS`), typecheck (`0` error), render motion (`0` error, `0` loncatan tak terencana), SNR narasi (`+10.15 dB`), dan inspeksi visual still + safe-area dari MP4 final; catatan terbuka yang tersisa (STT Whisper tidak terpasang di host Windows dan pemutaran audio/video penuh belum didengar/ditonton langsung) dicatat jujur untuk tinjauan cepat pemilik.
