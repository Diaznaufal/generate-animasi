# Remotion Video QA Report: Kuil Bawah Tanah Tokyo — Aula 59 Pilar Penelan Banjir di Bawah Lapangan Bola

## 1. Render Output Verification
- **Output File:** `output/the-architales/kuil-bawah-tanah-tokyo/out/kuil-bawah-tanah-tokyo.mp4`
- **Cover Still:** `output/the-architales/kuil-bawah-tanah-tokyo/out/cover.png` (frame 30, 00:01)
- **Before/After Texture Still:** `output/the-architales/kuil-bawah-tanah-tokyo/out/qa-stills/no-texture-300.png` (`{"texture":false}`)
- **File Exists & Size:** 94.1 MB (98,666,012 bytes > 0)
- **Status:** PASS (dengan catatan terbuka: STT Whisper tidak terpasang pada Python host Windows, pemutaran audio/video penuh belum didengar/ditonton langsung, serta dua transisi properti minor pada `f=12` dan `f=1163` yang dicatat terbuka di bawah)

## 2. Technical Conformance

| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` (H.264) | PASS |
| **FPS** | `30` | `30/1` | PASS |
| **Total Frames** | `1569` | `1569` | PASS |
| **Duration (s)** | `52.30s` (batas <= 60s) | `52.300000s` video / `52.400000s` container (AAC stereo 48 kHz, <= 60s) | PASS |
| **Shared Kit Check** | `KIT CHECK: PASS` | `KIT CHECK: PASS` (`sync-motion-kit.mjs check`) | PASS |

## 3. Audio-Visual Synchronization, Camera, 3D POV & Loudness
- **Audio Overlap / Cutoff:** Tidak terdeteksi pemotongan bicara. Kata terakhir `"ini"` berakhir pada `50.625 s` (frame 1519), trek MP3 selesai di `51.480 s` (frame 1545), dan video berakhir di frame 1569 (`52.30 s`), menyisakan 24 frame ruang napas pada gambar payoff aula keemasan.
- **Narration over Bed (speech band 300–3500 Hz, terukur via `ffmpeg volumedetect`, bukan didengar telinga):**
  - Campuran (`out/render-raw.mp4`, 0–51 s): `mean_volume: -23.8 dB` (`max_volume: -1.7 dB`)
  - Narasi tunggal (`public/audio/narration.mp3`, 0–51 s): `mean_volume: -24.2 dB` (`max_volume: -2.4 dB`)
  - Estimasi bed + SFX: `-34.4 dB` -> narasi berada **+10.2 dB** di atas bed (target `>= 5 dB`: **PASS**).
- **Sound Contract (`channel-defaults.json`):** Musik bed `0.2`, 28 cue SFX pada 52,30 detik (~1,87 dtk/cue, memenuhi target `secondsPerCue: 2`), seluruh volume cue berada dalam rentang `loop`/`movement`/`accent`. Catatan jujur: pemutaran audio belum didengarkan langsung oleh telinga manusia.
- **Captions:** Menggunakan `NarrationCaptions` dari `src/kit/` dengan timing per kata `public/audio/narration-words.json` (`edge-tts-word-boundary`, 125 kata), penggantian angka `59 pilar`, `500 ton`, `2006`, `177 meter`, `6,3 kilometer`, `5 sumur`, `4 pompa`, `200 ton`, posisi `y = 1344` di dalam safe zone (`bottom >= 320px`).
- **Caption sync vs STT (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2)** — `STT alignment failed: whisper failed: faster-whisper is not installed for this Python` pada host Windows ini (aturan mesin ini juga melarang panggilan ElevenLabs). Oleh karena itu caption sync STT **tidak ditandai PASS**; timing kata berasal langsung dari `WordBoundary` Edge-TTS dan perlu didengar sekilas oleh pemilik sebelum unggah.
- **Camera plan (`check-camera-plan.mjs`, `staging: pov-3d`):** **PASS** (`errors: []`, `peakAimSpeed: 0.7`, `peakAccentSpeed: 3`, `peakZoomPercent: 2`, `TextureProvider` aktif di `src/pov/engine.tsx`, seluruh 12 shot lolos batas pitch `<= 70°` dan minimal 2 perubahan tinggi/sudut/jarak di tiap potong).
- **Render motion (`check-render-motion.mjs`):** **PASS (0 errors)** (`frames: 1569`, `cuts: 13`, `longestFrozenSeconds: 0`). Sebelas frame masuk daftar `inspect` dan seluruh strip diperiksa:
  - `62`, `385`, `692`, `1010`, `1130`, `1186`, `1373`: 7 potongan shot `pov-3d` terencana (`S01b`, `S02b`, `S03b`, `S04b`, `S04c`, `S04d`, `S05b`, bukan cacat).
  - `jumps/frame-74.png`: `lightBeat` `sweep` cahaya biru muda terencana saat memasuki aula 59 pilar pada `S01b` (bukan cacat).
  - `jumps/frame-1235.png`: `lightBeat` `sweep` emas-biru terencana saat 59 pilar mengunci daya apung pada kata `"pemberat"` di `S04d` (bukan cacat).
  - `jumps/frame-12.png` (catatan minor di `S01a`): satu rumpun rumput foreground lapangan bola melewati *near plane* kamera saat dorong maju di detik 0,4.
  - `jumps/frame-1163.png` (catatan minor di `S04c`): kemunculan balok batu pemberat analogi dan turunnya ember melewati bibir bak transparan saat mulai ditekan.
  - Catatan jujur: pemutaran video penuh belum ditonton langsung.
- **3D POV Audit (`4b1`):**
  1. Figur teknisi pemeriksa (`S01b`) dan dua pengunjung edukasi (`S05a`–`S05b`) berdiri mantap di lantai beton dengan bayangan kontak `feetShadow` (tidak ada figur tenggelam atau melayang). **PASS**.
  2. Seluruh 12 shot memakai sudut 3/4 dengan pitch aman (`-24°` sampai `+17°`, `<= 70°`); figur berputar halus lewat `faceTurn` 18 frame. **PASS**.
  3. Peta `KASUKABE · Prefektur Saitama` dan seluruh plakat dinding (`59 PILAR`, `AULA KOSONG`, `59 × 500 TON`, `AKTIF SEJAK 2006`) dipetakan rata ke permukaannya lewat `affineTo` tanpa meluber atau bertumpuk. **PASS**.
  4. Perbandingan `final-0300.png` vs `final-0310.png` (selang 10 frame) dan `no-texture-300.png` memastikan tekstur `TexOver` (`texTf` pada kayu meja, kain taplak merah, dinding plester, lantai beton) aktif dan terkunci pada permukaan 3D tanpa meluncur. **PASS**.
  5. Langit siang pada `S01a` dan jendela `S02a` memakai `daySky` bergradien dengan pendar matahari dan awan bergeser. **PASS**.
  6. Setelah perbaikan pre-render (mengosongkan koridor pilar `minRowZ: -10` pada `S02b`/`S04d`/`S05b`, memperbaiki urutan kedalaman kaki meja `S02a`/`S04c`, mengganti rumput tanggul `S03a`, memperlebar padding chip dinamis + batas tepi `w/2 + 46`, serta memisahkan plakat & chip `S05a`), tidak ada pilar di depan subjek maupun label terpotong tepi frame. **PASS**.
- **Loudness (`master-audio.mjs --check`):** **PASS** (`integratedLufs: -14.1`, target `-14 ± 1 LUFS`; `truePeakDb: -2`, batas `<= -1.0 dB`; `errors: []`).

## 4. Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** `CoverBadge` `THE ARCHITALES` dan judul 1–2 baris `"Kuil Bawah Tanah Tokyo"` (`titleSize: 64`) terbaca tajam 100% di dalam kotak aman `safe-area-1080x1920.png` dan crop 3:4 (`y 240–1680`), berlatar lapangan sepak bola pinggiran Tokyo di bawah langit biru cerah. **PASS**.
- **Who-is-who & karakter:** Tidak ada tokoh sejarah bernama atau wajah karikatur. Tiga figur masa kini tanpa wajah (`Person` rig `src/art/Kit.tsx` via `src/pov/person.tsx`, teknisi berhelm kuning dan pengunjung modern polos) berdiri konsisten sebagai pembanding skala pilar 18 m tanpa wajah tak sengaja. **PASS**.

## 5. Skill Process Audit

| Skill | Invoked for this video | Notes |
| :--- | :--- | :--- |
| `motion-voice-production` | Ya | Edge-TTS `id-ID-ArdiNeural` (`+0%`), `WordBoundary`, `audio-manifest.json` |
| `motion-asset-production` | Ya | `asset-manifest.json` + komponen 3D SVG token-driven di `src/pov/` |
| `motion-production-planning` | Ya | `scripts/build-spec.mjs` -> `.motion/production-spec.json` (`staging: pov-3d`) |
| `motion-remotion-bridge` | Ya | `sync-motion-kit` (`KIT CHECK: PASS`), `pov/engine.tsx`, `pov/person.tsx`, `Cinema`, `TextureProvider`, `TransitionSeries` |
| `remotion-best-practices` | Ya | Dibaca sebelum menulis kode |
| `remotion-markup` | Ya | Dibaca sebelum menulis kode; pure frame-driven `interpolate`/`Easing`, tanpa CSS animation |
| `remotion-captions` | Ya | Dibaca sebelum menulis kode; `wordsToCaptions` + `NarrationCaptions` |
| `remotion-render` | Ya | Render MP4 + export `out/cover.png` & QA stills |
| `motion-video-qa` | Ya | Audit teknis, loudness, render motion, SNR, audit 3D POV `4b1`, dan inspeksi visual still dari MP4 final |
| `motion-upload-copy` | Ya | Dijalankan setelah QA visual lulus (membaca `no-ai-tells.md` & `platform-limits.md`) |

## 6. Visual Inspection of Key Stills (Final MP4 + Safe-Area Overlay)

Tujuh temuan visual dari inspeksi pre-check 12 shot telah diperbaiki sebelum render final `out/kuil-bawah-tanah-tokyo.mp4`:
1. **Diperbaiki (`KasukabeWorlds.tsx` & `S02`/`S04`/`S05`):** menambahkan `minRowZ: -10` dan melebarkan koridor tengah pilar ke `x = ±7.2` sehingga kamera `S02b`, `S04d`, dan `S05b` tidak lagi terhalang pilar foreground.
2. **Diperbaiki (`KasukabeWorlds.tsx`):** menggeser kedalaman kaki meja `S02a` & `S04c` (`d + 0.75`) agar papan meja kayu (`wood`) dan kain taplak merah (`fabric`) selalu tampil rapi di atas kaki meja.
3. **Diperbaiki (`TokyoProps.tsx`):** memperlebar padding horizontal `worldChip` + batas tepi dinamis (`w/2 + 46`) serta mengecilkan judul `worldPlaque` (`40px`) agar seluruh teks muat rapi tanpa menyentuh tepi frame.
4. **Diperbaiki (`KasukabeWorlds.tsx`):** mengganti rumput tanggul `S03a` dengan semak `Foliage` proporsional, menaikkan plakat `AULA KOSONG` `S03b`, mempertegas 5 panah aliran masuk sumur `S04a`, dan memisahkan posisi chip & plakat `S05a`.

| Frame # | Scene | Visual Checks (Contrast, Clipping, Safe Area, Esthetics) | Status |
| :--- | :--- | :--- | :--- |
| `30` (`safe-0030.png` / `out/cover.png`) | `S01_Hook_AulaLapangan` | `CoverBadge` `THE ARCHITALES`, judul `Kuil Bawah Tanah Tokyo`, lapangan bola, chip `LAPANGAN BOLA`, dan caption `pinggiran` 100% di dalam zona aman | PASS |
| `135` (`contact-sheet.png`) | `S01_Hook_AulaLapangan` | Aula 59 pilar monumental, figur teknisi berhelm kuning, mistar `Tinggi 18 m`, plakat `59 PILAR`, dan chip `59 PILAR · 500 TON` terbaca bersih | PASS |
| `300` vs `310` & `no-texture-300.png` (`safe-0300.png`) | `S02_Lokasi_SkalaKasukabe` | Meja kayu bertekstur, kain merah, peta `KASUKABE · Prefektur Saitama`, dinding plester, dan caption `Saitama` 100% di dalam zona aman; tekstur terkunci tanpa meluncur | PASS |
| `480` (`contact-sheet.png`) | `S02_Lokasi_SkalaKasukabe` | Koridor panjang 177 m terbuka lebar tanpa pilar menghalangi, dengan mistar `Panjang 177 m` | PASS |
| `630` & `760` (`contact-sheet.png`) | `S03_Ancaman_TopanUplift` | Tanggul sungai topan berhujan miring (`TOPAN · SUNGAI MELUAP`), lalu irisan aula kosong dengan panah merah `TEKANAN AIR TANAH` terbaca tajam | PASS |
| `920`, `1070`, `1162` (`safe-1162.png`), `1240` | `S04_Rahasia_AlurPemberat` | 5 sumur silinder & panah aliran masuk, 4 pompa turbin (`4 POMPA TURBIN · 200 Ton/Detik → Sungai Edo`), meja peraga ember + kartu sumber `MLIT Edogawa · Ebara` 100% di zona aman, dan penguncian pilar `59 × 500 TON` + `PEMBERAT RAKSASA` bersih di dalam batas tepi | PASS |
| `1340` (`safe-1340.png`) & `1500` | `S05_Warisan_WisataKering` | Dua pengunjung di aula kering bermandikan cahaya keemasan, `SIAGA MUSIM TOPAN` dan `AKTIF SEJAK 2006` terpisah rapi 100% di zona aman, ditutup panorama lebar `KUNJUNGAN EDUKASI` | PASS |

Contact sheet gabungan 12 frame dari MP4 final tersimpan di `out/qa-stills/contact-sheet.png`.

## 7. Final Recommendation
- **Verdict:** READY FOR OWNER REVIEW (Gate 6) — video `pov-3d` Kuil Bawah Tanah Tokyo lolos seluruh pengecekan teknis, loudness (`-14.1 LUFS`, `-2 dBTP`), kamera `pov-3d`, kit check (`KIT CHECK: PASS`), SNR narasi (`+10.2 dB`), dan inspeksi visual still + safe-area dari MP4 final; catatan terbuka yang tersisa (STT Whisper tidak terpasang di host Windows, audio/video penuh belum didengar/ditonton langsung, serta 2 transisi properti minor pada `f=12` dan `f=1163`) dicatat jelas untuk tinjauan cepat pemilik.
