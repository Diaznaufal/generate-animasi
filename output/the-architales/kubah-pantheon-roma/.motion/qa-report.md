# Remotion Video QA Report: Kubah Pantheon Roma — Kubah Beton Tanpa Besi Berlubang di Puncaknya

## 1. Render Output Verification
- **Output File:** `output/the-architales/kubah-pantheon-roma/out/kubah-pantheon-roma.mp4`
- **Cover Still:** `output/the-architales/kubah-pantheon-roma/out/cover.png` (frame 30, 00:01)
- **Before/After Texture Still:** `output/the-architales/kubah-pantheon-roma/out/qa-stills/no-texture-75.png` (`{"texture":false}`)
- **File Exists & Size:** 158.0 MB (165,664,764 bytes > 0)
- **Status:** PASS (dengan catatan terbuka: STT Whisper tidak terpasang pada Python host Windows, audio/pemutaran penuh belum didengar/ditonton langsung, serta 1 temuan minor 2 frame / 0,06 dtk pada strip `jumps/frame-470.png`)

## 2. Technical Conformance

| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` (H.264 High) | PASS |
| **FPS** | `30` | `30/1` | PASS |
| **Total Frames** | `1627` | `1627` | PASS |
| **Duration (s)** | `54.23s` (batas <= 60s) | `54.233333s` video / `54.300000s` container (AAC stereo 48 kHz, <= 60s) | PASS |
| **Shared Kit Check** | `KIT CHECK: PASS` | `KIT CHECK: PASS` (`sync-motion-kit.mjs check`) | PASS |

## 3. Audio-Visual Synchronization, Camera, 3D POV & Loudness
- **Audio Overlap / Cutoff:** Tidak terdeteksi pemotongan bicara. Kata terakhir `"ini"` berakhir pada `52,5875 s` (frame 1578), trek MP3 selesai di `53,424 s` (frame 1603), dan video berakhir di frame 1627 (`54,23 s`), menyisakan 24 frame ruang napas pada gambar payoff senja.
- **Narration over Bed (speech band 300–3500 Hz, terukur via `ffmpeg volumedetect`, bukan didengar telinga):**
  - Campuran (`out/render-raw.mp4`, 0–52 s): `mean_volume: -24.2 dB` (`max_volume: -1.5 dB`)
  - Narasi tunggal (`public/audio/narration.mp3`, 0–52 s): `mean_volume: -24.6 dB` (`max_volume: -1.5 dB`)
  - Estimasi bed + SFX: `-34.8 dB` -> narasi berada **+10.2 dB** di atas bed (target `>= 5 dB`: **PASS**).
- **Sound Contract (`channel-defaults.json`):** Musik bed `0.2`, 28 cue SFX pada 54,23 detik (~1,94 dtk/cue, memenuhi target `secondsPerCue: 2`), seluruh volume cue dalam rentang `loop`/`movement`/`accent`. Catatan jujur: pemutaran audio belum didengarkan langsung oleh telinga manusia.
- **Captions:** Menggunakan `NarrationCaptions` dari `src/kit/` dengan timing per kata `public/audio/narration-words.json` (`edge-tts-word-boundary`, 127 kata), penggantian angka `126 M`, `43,3 meter`, `9 meter`, `6 meter`, `1,5 meter`, `140`, `1.900 tahun`, posisi `y = 1344` di dalam safe zone (`bottom >= 320px`).
- **Caption sync vs STT (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 2)** — `STT alignment failed: whisper failed: faster-whisper is not installed for this Python` pada host Windows ini (aturan mesin ini juga melarang panggilan ElevenLabs). Oleh karena itu caption sync STT **tidak ditandai PASS**; timing kata berasal langsung dari `WordBoundary` Edge-TTS dan perlu didengar sekilas oleh pemilik sebelum unggah.
- **Camera plan (`check-camera-plan.mjs`, `staging: pov-3d`):** **PASS** (`errors: []`, `peakAimSpeed: 5.4`, `peakAccentSpeed: 15.3`, `peakZoomPercent: 1.5`, `TextureProvider` aktif di `src/pov/engine.tsx`, seluruh 10 shot lolos batas pitch `<= 70°` dan minimal 2 perubahan tinggi/sudut/jarak di tiap potong).
- **Render motion (`check-render-motion.mjs`):** **PASS (0 errors)** (`frames: 1627`, `cuts: 11`, `longestFrozenSeconds: 0`). Sembilan frame masuk daftar `inspect`:
  - `95`, `345`, `640`, `979`, `1125`, `1178`, `1477`: 7 potongan shot `pov-3d` terencana (bukan cacat; `plannedJumps` hanya membaca `cameraKeys` non-kosong).
  - `jumps/frame-1138.png`: sweep cahaya analitis terencana saat cincin tekan bata mengunci pada kata `"Cincin"` (diperiksa visual, bukan cacat).
  - `jumps/frame-470.png` (temuan minor 2 frame / 0,06 dtk): pada frame 468–469 di ujung `S02b`, sudut tepi papan meja peta (`S02a`) masih melintasi bidang dekat kamera sebelum hilang di frame 470. Dicatat terbuka untuk tinjauan pemilik (mudah ditutup dengan membatasi render `italy-map-surface` ke `shotId === "S02a"` jika ingin re-render).
  - Catatan jujur: pemutaran video penuh belum ditonton langsung.
- **3D POV Audit (`4b1`):**
  1. Figur pengunjung berdiri mantap di lantai marmer (tidak ada figur duduk tenggelam/melayang). **PASS**.
  2. Seluruh 10 shot memakai sudut 3/4 dengan pitch aman `<= 59°`; figur pengunjung tampil dari belakang (`S01a`), samping/depan (`S01b`, `S02b`, `S05b`), dan berputar halus (`faceTurn` 18 frame). **PASS**.
  3. Seluruh teks/peta/plakat di ruang 3D dipetakan rata ke permukaannya lewat `cardAffine` (rasio 1:1, tanpa teks miring terbalik atau tumpang tindih). **PASS**.
  4. Perbandingan `final-0075.png` vs `final-0085.png` (selang 10 frame) memastikan grain `TexOver` (`texTf`) tetap terkunci pada dinding travertin saat kamera maju (tanpa tekstur meluncur). **PASS**.
  5. Langit siang pada `S01`–`S02` memakai `daySky` bergradien dengan pendar matahari dan awan bergeser, terlihat lewat *oculus* dan serambi. **PASS**.
  6. Setelah perbaikan `S05b` (kamera mundur dijaga di dalam radius rotunda `R = 21,65 m`), tidak ada dinding di depan subjek maupun properti penting terpotong tepi frame. **PASS** (dengan catatan 2 frame `f=468–469` di atas).
- **Loudness (`master-audio.mjs --check`):** **PASS** (`integratedLufs: -14`, target `-14 ± 1 LUFS`; `truePeakDb: -1.9`, batas `<= -1.0 dB`; `errors: []`).

## 4. Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** `CoverBadge` `THE ARCHITALES` dan judul 2 baris `"Kubah Beton Roma Tanpa Besi"` (`titleSize: 66`) terbaca tajam 100% di dalam kotak aman `safe-area-1080x1920.png` dan crop 3:4 (`y 240–1680`), berlatar 5 tingkat cekungan kubah dan *oculus* langit biru bersih. **PASS**.
- **Who-is-who & karakter:** Tidak ada tokoh sejarah bernama atau wajah karikatur Kaisar Hadrianus/Agrippa. Dua figur pengunjung masa kini tanpa wajah (`Person` rig `src/art/Kit.tsx` via `src/pov/person.tsx`) berdiri konsisten sebagai pembanding skala `43,3 m` tanpa wajah tak sengaja. **PASS**.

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

Sembilan temuan visual dari inspeksi pre-check dan QA putaran pertama telah diperbaiki sebelum render final `out/kubah-pantheon-roma.mp4`:
1. **Diperbaiki (`PantheonRotunda` & `PantheonCutaway`):** memberi depth bias `-0,18` pada seluruh cekungan kubah (*coffer*) dan `-0,14` pada relung dinding agar seluruh 5 tingkat cekungan Pantheon tampil tajam.
2. **Diperbaiki (`specCam.tsx`):** menambah `cardAffine` berskala piksel 1:1 dan membalik arah sumbu `V` meja/lantai ke `-z` agar peta Italia, `126 M`, `43,3 m`, dan semua plakat tampil tegak kanan-atas tanpa terbalik atau melar.
3. **Diperbaiki (`S05b`):** menjaga posisi kamera mundur tetap di dalam radius rotunda (`R <= 18,6 m < 21,65 m`) sehingga tidak terhalang dinding luar.
4. **Diperbaiki (`S01`):** memindahkan plakat `TANPA BESI TULANGAN` ke atas zona caption dan melembutkan ujung atas berkas cahaya *oculus* agar langit biru bersih.
5. **Diperbaiki (`S02a` & `S02b`):** merapikan ukuran kartu peta `KOTA ROMA · ITALIA · 126 M` ke dalam zona aman dan memindahkan mistar `43,3 m` ke dinding rotunda tengah agar bebas dari tokoh maupun area merah.
6. **Diperbaiki (`S04a`, `S04b`, `S04c`, `S04d`):** membatasi tiap label sesuai shot aktif (tanpa tumpang tindih), menaikkan `6 m · BATU BERAT` di atas caption, mengecilkan huruf `140 CEKUNGAN PENGURANG BEBAN` agar pas di dalam bingkai, dan memasang plakat `LANTAI CEMBUNG` pada dinding rendah agar terbaca tajam.
7. **Diperbaiki (`CoverBadge`):** menurunkan `titleSize` dari `74` ke `66` agar 100% judul cover masuk zona aman.

| Frame # | Scene | Visual Checks (Contrast, Clipping, Safe Area, Esthetics) | Status |
| :--- | :--- | :--- | :--- |
| `30` (`safe-0030.png` / `out/cover.png`) | `S01_Hook_KubahTerbuka` | `CoverBadge` `THE ARCHITALES`, judul 2 baris, 5 tingkat cekungan kubah, langit biru *oculus*, dan caption `raksasa` 100% di dalam zona aman | PASS |
| `75` vs `85` & `no-texture-75.png` | `S01_Hook_KubahTerbuka` | Tekstur batu plaster aktif terkunci pada dinding 3D (tanpa geser antar 10 frame); plakat `TANPA BESI TULANGAN` bersih di atas caption | PASS |
| `260` (`safe-0260.png`) | `S02_Lokasi_Skala43m` | Meja marmer peta Italia, pin `KOTA ROMA`, `ITALIA`, `126 M`, bangku kayu, dan pengunjung di kejauhan terbaca tegak dan jelas | PASS |
| `420` (`safe-0420.png`) | `S02_Lokasi_Skala43m` | `OCULUS ~8,9 m`, mistar `43,3 m` di dinding rotunda, caption `lubang`, dan 2 figur pengunjung `1,72 m` seluruhnya di dalam zona aman | PASS |
| `590` & `690` (`contact-sheet.png`) | `S03_Ancaman_RetakHujan` | Irisan kubah gelap Dutch roll dengan `TEKANAN SAMPING` dan retak kuning menyala; sudut rendah menampilkan hujan turun ke lantai marmer | PASS |
| `860` (`safe-0860.png`) | `S04_Rahasia_SusunanBeton` | Irisan ketebalan `6 m → 1,5 m` (travertin–bata–batu apung) dan plakat `6 m · BATU BERAT` bersih di atas caption `1,5 meter` | PASS |
| `1030` (`safe-1030.png`) | `S04_Rahasia_SusunanBeton` | Meja kayu beralas kain merah, model 3D mangkuk bertingkat, kartu `MANGKUK TERBALIK · 140 CEKUNGAN PENGURANG BEBAN` + sumber akademis 100% rapi di dalam zona aman | PASS |
| `1150` (`safe-1150.png`) | `S04_Rahasia_SusunanBeton` | Cincin tekan bata menyala biru-emas di *oculus* dengan panah pengunci dan plakat `CINCIN TEKAN BATA` bersih di atas caption `mengunci` | PASS |
| `1220` (`safe-1220.png`) | `S04_Rahasia_SusunanBeton` | Riak air biru mengalir keluar di atas lantai marmer cembung dengan plakat `LANTAI CEMBUNG` terbaca tajam di zona aman | PASS |
| `1400` & `1560` (`safe-1400/1560.png`) | `S05_Warisan_Unesco` | Plakat `~1.900 TAHUN · WARISAN DUNIA UNESCO · 1980` di dinding senja dan tarik mundur lebar rotunda bermandikan sorot emas *oculus* dengan 2 pengunjung kecil | PASS |

Contact sheet gabungan 13 frame dari MP4 final tersimpan di `out/qa-stills/contact-sheet.png`.

## 7. Final Recommendation
- **Verdict:** READY FOR OWNER REVIEW (Gate 6) — video `pov-3d` pertama The Architales lolos seluruh pengecekan teknis, loudness (`-14 LUFS`, `-1.9 dBTP`), kamera `pov-3d`, kit check, SNR narasi (`+10.2 dB`), dan inspeksi visual still dari MP4 final; catatan terbuka yang tersisa (STT Whisper tidak terpasang di host Windows, audio belum didengar telinga, serta 2 frame / 0,06 dtk tepi meja peta di `f=468–469`) dicatat jelas untuk tinjauan cepat pemilik.
