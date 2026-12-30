# Remotion Video QA Report: Gerbang Laut Maeslantkering — Gerbang Baja Berongga yang Sengaja Ditenggelamkan

## 1. Render Output Verification
- **Output File:** `output/the-architales/gerbang-laut-maeslantkering/out/gerbang-laut-maeslantkering.mp4`
- **Cover Still:** `output/the-architales/gerbang-laut-maeslantkering/out/cover.png` (frame 30, 00:01)
- **Before/After Texture Still:** `output/the-architales/gerbang-laut-maeslantkering/out/qa-stills/no-texture-307.png` (`{"texture":false}`)
- **File Exists & Size:** 55.8 MB (58,484,171 bytes > 0)
- **Status:** PASS (dengan catatan terbuka: STT Whisper tidak terpasang pada Python host Windows ini, dan pemutaran audio/video penuh belum didengar atau ditonton langsung)

## 2. Technical Conformance

| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` (H.264) | PASS |
| **FPS** | `30` | `30/1` | PASS |
| **Total Frames** | `1608` | `1608` | PASS |
| **Duration (s)** | `53.60s` (batas <= 60s) | `53.600000s` video / `53.700000s` container (AAC stereo 48 kHz, <= 60s) | PASS |
| **Shared Kit Check** | `KIT CHECK: PASS` | `KIT CHECK: PASS` (`sync-motion-kit.mjs check`) | PASS |

## 3. Audio-Visual Synchronization, Camera, 3D POV & Loudness
- **Audio Overlap / Cutoff:** Tidak terdeteksi pemotongan bicara. Kata terakhir `"ini"` berakhir pada `51.9375 s` (frame 1559), trek MP3 selesai di `52.78 s` (frame 1584), dan video berakhir di frame 1608 (`53.60 s`), menyisakan 24 frame ruang napas pada gambar payoff pagi keemasan kanal Rotterdam.
- **Pause Anchoring Check (`ffmpeg silencedetect` vs `narration-words.json`):** `19` jeda terdeteksi, `0` kata mulai > `0.15 s` di dalam jeda (setelah menggeser start `"Rahasianya"` dari `27.1125 s` ke `27.27 s` agar sejajar akhir jeda `27.267 s`).
- **Narration over Bed (speech band 300–3500 Hz, terukur via `ffmpeg volumedetect`, bukan didengar telinga):**
  - Campuran (`out/render-raw.mp4`, 0–52 s): `mean_volume: -24.0 dB` (`max_volume: -1.7 dB`)
  - Narasi tunggal (`public/audio/narration.mp3`, 0–52 s): `mean_volume: -24.3 dB` (`max_volume: -1.8 dB`)
  - Estimasi bed + SFX: `-35.8 dB` -> narasi berada **+11.5 dB** di atas bed (target `>= 5 dB`: **PASS**).
- **Sound Contract (`channel-defaults.json`):** Musik bed `0.2`, 28 cue SFX pada 53,60 detik (~1,91 dtk/cue, memenuhi target `secondsPerCue: 2`), seluruh volume cue berada dalam rentang `loop`/`movement`/`accent`. Catatan jujur: pemutaran audio belum didengarkan langsung oleh telinga manusia.
- **Captions:** Menggunakan `NarrationCaptions` dari `src/kit/` dengan timing per kata `public/audio/narration-words.json` (`edge-tts-word-boundary`, 125 kata), penggantian angka `7 lantai`, `1997`, `360 meter`, `1953`, `3 meter`, `10 meter`, `2023`, posisi `y = 1344` di dalam safe zone (`bottom >= 320px`).
- **Caption sync vs STT (`stt-align-words.mjs --check`):** **TIDAK DAPAT DIJALANKAN (exit 1)** — `STT alignment failed: whisper failed: faster-whisper is not installed for this Python` pada host Windows ini (aturan mesin ini juga melarang panggilan ElevenLabs). Oleh karena itu caption sync STT **tidak ditandai PASS**; timing kata berasal langsung dari `WordBoundary` Edge-TTS dengan `0` kata mulai > `0.15 s` dalam jeda, dan perlu didengar sekilas oleh pemilik sebelum unggah.
- **Camera plan (`check-camera-plan.mjs`, `staging: pov-3d`):** **PASS** (`errors: []`, `peakAimSpeed: 0.4`, `peakAccentSpeed: 1.8`, `peakZoomPercent: 1.2`, `TextureProvider` aktif di `src/pov/engine.tsx`, seluruh 12 shot lolos batas pitch `<= 70°` dan minimal 2 perubahan tinggi/sudut/jarak di tiap potong).
- **Render motion (`check-render-motion.mjs`):** **PASS (0 errors)** (`frames: 1608`, `cuts: 17`, `longestFrozenSeconds: 0`). Sembilan frame masuk daftar `inspect` dan seluruh strip diperiksa:
  - `113`, `400`, `698`, `902`, `1067`, `1168`, `1439`: 7 potongan shot `pov-3d` terencana (`S01b`, `S02b`, `S03b`, `S04b`, `S04c`, `S04d`, `S05b`, bukan cacat).
  - `jumps/frame-125.png`: `lightBeat` `sweep` cahaya biru muda terencana pada potongan ruang pemberat `S01b` (bukan cacat).
  - `jumps/frame-1193.png`: `lightBeat` `sweep` cahaya keemasan terencana pada kata `"engsel"` di ruang engsel bola `10 m` `S04d` (bukan cacat).
  - Tidak ada lompatan figur atau properti tak terencana. Catatan jujur: pemutaran video penuh belum ditonton langsung.
- **3D POV Audit (`4b1`):**
  1. Figur teknisi pelabuhan modern (`S01a`, `S04d`, `S05a`) berdiri mantap di lantai dermaga/ruang engsel dengan bayangan kontak `feetShadow` dan helm keselamatan kuning tepat di `RIG.head (-566)` (tidak tenggelam atau melayang). **PASS**.
  2. Seluruh 12 shot memakai sudut 3/4 dengan pitch aman (`-24°` sampai `+11°`, `<= 70°`); teknisi `S01a` dan `S05a` berputar halus lewat `faceTurn` 16–18 frame. **PASS**.
  3. Peta `LAUT UTARA / Hoek van Holland / Rotterdam / 1997`, layar `BOS · AUTO CONTROL`, kartu sumber `Sumber: Rijkswaterstaat; UGent`, dan seluruh plakat dunia dipetakan rata ke permukaan 3D lewat `affineTo` dengan wadah `240×86` tanpa teks terpotong. **PASS**.
  4. Perbandingan `final-0307.png` vs `final-0317.png` (selang 10 frame) dan `no-texture-307.png` memastikan tekstur `TexOver` (`texTf` pada kayu meja, kain taplak merah, dinding plester, lantai beton, dermaga, dan tanggul rumput) aktif dan terkunci pada permukaan 3D tanpa meluncur. **PASS**.
  5. Langit siang pada `S01a`, jendela `S02a`/`S04a`, dan `S02b` memakai `daySky` bergradien dengan pendar matahari dan awan bergeser. **PASS**.
  6. Setelah 7 perbaikan pre-render (wadah plakat `240×86` dan kartu sumber `240×48`, penggantian `GrassTuft` batang vertikal menjadi rumpun rumput rendah, urutan kedalaman kaki meja `woodTableNodes`, penghapusan meja cokelat penghalang di `S04b` dan penurunan posisi layar `BOS` di bawah badge atas, perkuatan massa tanggul 3D `S03a`, peninggian plakat blokade `S03b` di atas jembatan kapal, serta peninggian label akuarium `S04a`), tidak ada objek yang menghalangi subjek maupun teks yang terpotong tepi frame. **PASS**.
- **Loudness (`master-audio.mjs --check`):** **PASS** (`integratedLufs: -14.1`, target `-14 ± 1 LUFS`; `truePeakDb: -2.0`, batas `<= -1.0 dB`; `errors: []`).

## 4. Cover & Who-is-Who Audit
- **Cover (`out/cover.png`, frame 30):** `CoverBadge` `THE ARCHITALES` dan judul 1 baris `"Gerbang Laut Maeslantkering"` (`titleSize: 58`) terbaca tajam di dalam crop 3:4 (`y 240–1680`), berlatar dermaga Rotterdam, dua gerbang baja putih 22 meter, dan teknisi berhelm kuning di bawah langit `daySky`. **PASS**.
- **Who-is-who & karakter:** Tidak ada tokoh sejarah bernama yang digambar wajahnya dan tidak ada figur manusia pada kilas balik banjir 1953 (`S03a`). Satu figur teknisi pelabuhan modern tanpa wajah (`Person` rig `src/art/Kit.tsx` via `src/pov/person.tsx`, rompi dan helm kuning) berdiri konsisten sebagai pembanding skala di `S01a`, `S04d`, dan `S05a` tanpa wajah tak sengaja. **PASS**.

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
| `motion-video-qa` | Ya | Audit teknis, loudness, render motion, SNR, pause check, audit 3D POV `4b1`, dan inspeksi visual still + safe-area dari MP4 final |
| `motion-upload-copy` | Ya | Dijalankan setelah QA visual lulus (membaca `no-ai-tells.md` & `platform-limits.md`) |

## 6. Visual Inspection of Key Stills (Final MP4 + Safe-Area Overlay)

Tujuh perbaikan visual diterapkan dari hasil inspeksi pre-check 14 still sebelum render final `out/gerbang-laut-maeslantkering.mp4`:
1. **Diperbaiki (`MaeslantProps.tsx`):** Memperlebar ruang koordinat `worldPlaque` (`240×86`) dan `sourceCardMiniNode` (`240×48`) agar seluruh teks Indonesia duduk rapi di dalam bingkai kartu.
2. **Diperbaiki (`MaeslantProps.tsx`):** Mengganti `GrassTuft` berbatang vertikal dengan rumpun rumput rendah di atas `y = 0` pada `S01a`, `S03a`, dan `S05a`.
3. **Diperbaiki (`MaeslantProps.tsx`):** Mengatur urutan kedalaman `woodTableNodes` sehingga permukaan meja kayu, kain merah, dan peta Belanda tampil bersih di atas kaki meja.
4. **Diperbaiki (`MaeslantProps.tsx`):** Menyelaraskan posisi helm keselamatan kuning pada `RIG.head (-566, headR 58)`.
5. **Diperbaiki (`MaeslantWorlds.tsx`):** Menghapus blok meja cokelat penghalang di `S04b` dan menurunkan posisi layar `BOS` agar duduk bersih di bawah badge `THE ARCHITALES` tanpa menutupi dua gerbang menutup.
6. **Diperbaiki (`MaeslantWorlds.tsx`):** Memperkuat massa tanggul 3D `S03a` ke bawah muka air dan menaikkan plakat blokade `S03b` di atas jembatan kapal kargo.
7. **Diperbaiki (`MaeslantWorlds.tsx`):** Menaikkan label `Diisi Air → Tenggelam` di `S04a` agar bersih di atas tutup botol dan bibir akuarium.

| Frame # | Scene | Visual Checks (Contrast, Clipping, Safe Area, Esthetics) | Status |
| :--- | :--- | :--- | :--- |
| `30` (`safe-0030.png` / `out/cover.png`) | `S01_Hook_GerbangBerongga` | `CoverBadge` `THE ARCHITALES`, judul `Gerbang Laut Maeslantkering`, dua gerbang 22 m, teknisi berhelm kuning, plakat `22 m · 7 Lantai`, dan caption `Rotterdam` terbaca jelas dalam zona aman (ujung huruf `g` judul tepat di batas kanan zona aman) | PASS |
| `163` (`contact-sheet.png`) | `S01_Hook_GerbangBerongga` | Irisan ruang pemberat 3 kompartemen terisi air biru dengan plakat `Gerbang Berongga / Diisi Air → Tenggelam` tajam dan bebas tumpang tindih | PASS |
| `307` vs `317` & `no-texture-307.png` (`safe-0307.png`) | `S02_Lokasi_HoekVanHolland1997` | Meja kayu bertekstur, taplak kain merah, peta `Hoek van Holland / Rotterdam / 1997`, plakat `210 × 22 × 15 m`, dan caption `Belanda` 100% di dalam zona aman; tekstur terkunci tanpa meluncur | PASS |
| `479` (`contact-sheet.png`) | `S02_Lokasi_HoekVanHolland1997` | Panorama kanal `360 m` dengan dua gerbang terbuka di dok kering, kapal kargo kontainer melintas, dan mistar `Kanal 360 m` terbaca rapi | PASS |
| `622` & `762` (`contact-sheet.png`) | `S03_Ancaman_Badai1953Blokade` | Tanggul badai `1953 · Badai Laut Utara` bermassa kokoh dengan hujan miring, lalu tembok permanen menghentikan kapal kargo dengan tanda `✕ Jalur Kapal Terputus` bersih di atas kapal | PASS |
| `855`, `985` (`safe-0985.png`), `1118`, `1222` (`safe-1222.png`) | `S04_Rahasia_BotolBOSBallJoint` | Akuarium peraga botol `Diisi Air → Tenggelam`, layar `BOS · AUTO CONTROL (+3.0 m NAP)` 100% di zona aman di bawah badge, katup `Tangki Pemberat`, dan engsel bola `10 m · 680 Ton` dengan teknisi pembanding skala (ujung kanan kartu sumber mini menyentuh tepi zona merah kanan, teks tetap utuh terbaca) | PASS |
| `1358` (`safe-1358.png`) & `1524` (`contact-sheet.png`) | `S05_Warisan_BadaiPia2023` | Dermaga pagi keemasan, teknisi, peti kayu, panji angin merah, plakat `Desember 2023 · Badai Pia` 100% di zona aman, ditutup panorama gerbang membuka kembali dan kapal kargo melintas tenang | PASS |

Contact sheet gabungan 12 frame dari MP4 final tersimpan di `out/qa-stills/contact-sheet.png`.

## 7. Final Recommendation
- **Verdict:** READY FOR OWNER REVIEW (Gate 6) — video `pov-3d` Gerbang Laut Maeslantkering lolos seluruh pengecekan teknis, loudness (`-14.1 LUFS`, `-2.0 dBTP`), kamera `pov-3d`, kit check (`KIT CHECK: PASS`), render motion (`0` error, `0` lompatan tak terencana), SNR narasi (`+11.5 dB`), pause check (`0` drift jeda), dan inspeksi visual still + safe-area dari MP4 final; catatan terbuka yang tersisa (STT Whisper tidak terpasang di host Windows dan audio/video penuh belum didengar/ditonton langsung) dicatat jujur untuk tinjauan cepat pemilik.
