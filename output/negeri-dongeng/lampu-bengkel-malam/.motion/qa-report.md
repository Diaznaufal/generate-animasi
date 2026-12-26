# Remotion Video QA Report: Lampu Bengkel Malam — Satu Bohlam Kuning di Pinggir Jalan Sepi

## 1. Render Output Verification
- **Output File:** `out/lampu-bengkel-malam.mp4`
- **Cover Still:** `out/cover.png` (frame 30, 0:01 — badge `NEGERI DONGENG`, judul `Lampu Bengkel Tengah Malam`, dan visual pembuka bengkel tambal ban saat senja terbaca jelas di dalam crop 3:4 tengah)
- **File Exists & Size:** `123,577,176` bytes (~117,85 MB > 0 MB)
- **Shared Kit Check (`sync-motion-kit.mjs check`):** `KIT CHECK: PASS` (0 errors, 0 warnings)
- **TypeScript Check (`npx tsc --noEmit`):** PASS (exit 0)
- **Status:** PASS

## 2. Technical Conformance
| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | `1080x1920` | `1080x1920` | PASS |
| **FPS** | `30` | `30/1` | PASS |
| **Total Frames** | `2663` | `2663` | PASS |
| **Duration (s)** | `88.767s` | `88.800s` (delta `0.033s <= 0.05s`) | PASS |

## 3. Audio-Visual Synchronization, Camera & Loudness
- **Audio Overlap / Cutoff:** None detected. Narasi selesai pada `87,11s` (`2614f`) dan video berakhir pada `88,80s` (`2663f`), memberi buffer penutup > 25 frame pada gambar payoff. Audio tidak didengarkan langsung dengan telinga (verifikasi dilakukan lewat pengukuran `ffprobe`, `volumedetect`, dan `ebur128`).
- **Sound Plan vs Channel Default (`negeri-dongeng`):** Musik bed `volume: 0.2`, 45 SFX cue pada 88,8 detik (~1,97 dtk/cue, sesuai target `secondsPerCue: 2`), semua volume cue berada dalam rentang `cueVolumes` channel.
- **Narration Over the Bed (300–3500 Hz `volumedetect`, terukur bukan didengar):**
  - S01 dusk (`1–10s`): mix `-24.7 dB`, narration `-25.0 dB`, bed `-36.5 dB`, margin **`+11.5 dB`** (>= 5 dB, PASS)
  - S03 motor & air (`21–32s`): mix `-24.5 dB`, narration `-24.7 dB`, bed `-38.0 dB`, margin **`+13.3 dB`** (>= 5 dB, PASS)
  - S04 hujan deras (`35–48s`): mix `-25.5 dB`, narration `-25.7 dB`, bed `-39.0 dB`, margin **`+13.3 dB`** (>= 5 dB, PASS)
  - S07 payoff (`78–87s`): mix `-23.9 dB`, narration `-24.2 dB`, bed `-35.7 dB`, margin **`+11.5 dB`** (>= 5 dB, PASS)
- **Captions:** Menggunakan `NarrationCaptions` dari `src/kit/NarrationCaptions.tsx` dengan timing kata dari `public/audio/narration-words.json` (`edge-tts-word-boundary`). Safe-area overlay (`safe-cover.png`, `safe-card12.png`, `safe-payoff.png`) mengonfirmasi badge, kartu `12 TAHUN`, dan caption berada di area aman.
- **Caption sync vs STT:** `stt-align-words.mjs --check` **tidak dapat dijalankan** pada mesin ini (`faster-whisper` tidak terpasang dan ElevenLabs dilarang oleh aturan mesin ini), sehingga bagian STT tidak ditandai PASS. Sebagai verifikasi pengganti, timing kata berasal langsung dari `edge-tts` `WordBoundary` (`id-ID-ArdiNeural`, rate `+10%`) dan 12 still MP4 final pada `+0,12 dtk` setelah awal kata (`out/qa-stills/final-mp4-sheet.png`) telah diperiksa secara visual: seluruh 12 frame menampilkan kata caption yang tepat. Playback video penuh tidak ditonton langsung.
- **Camera plan (`check-camera-plan.mjs`):** PASS (`errors: []`, `peakAimSpeed: 6.9`, `peakAccentSpeed: 34.4`, `peakZoomPercent: 5.3`; seluruh 16 shot `pov-3d`, aturan cinema, dan `TextureProvider` pada `src/` lolos tanpa galat).
- **Pixel Motion Audit (`check-render-motion.mjs`):** PASS (`errors: []`, `frames: 2663`, `cuts: 26`, `longestFrozenSeconds: 0`). Seluruh 19 entri `inspect` telah diperiksa: 9 di antaranya adalah potongan shot `pov-3d` terencana (`133, 526, 704, 935, 1352, 1707, 1819, 2182, 2519`), 3 adalah beat cahaya/sakelar terencana (`678, 2350, 2382`), dan sisanya (`564, 818–819, 1092, 1594, 1639, 1685`) merupakan transisi gerak tangan/kendaraan minor (`diff 1.87–5.69`) tanpa artefak rusak.
- **Loudness (`master-audio.mjs --check`):** PASS (`integratedLufs: -14`, `truePeakDb: -2`, `errors: []`; target `-14 +/- 1 LUFS`, max true peak `-1 dB`).

## 4. 3D POV & Texture Audit (`staging: pov-3d`)
- **Perbaikan pra-render dari inspeksi 17 preview still:**
  1. Memperbaiki urutan kedalaman dinding belakang & kiri (`depthBias`) agar dinding tidak pernah menutupi tokoh, meja, atau sakelar.
  2. Memperbaiki skala lokal `affineTo` (`300x68` & `100x100`) dan arah sumbu `U` pada papan `TAMBAL BAN` agar teks rata, tajam, dan tidak terbalik.
  3. Memperbaiki token `C.bulbGlow` & `T.panel` dan memakai `radialGradient` agar bohlam kuning, `3 MALAM`, dan `12 TAHUN` berpendar hangat tanpa lingkaran gelap.
  4. Memindahkan engsel pintu kayu S06.1 ke kanan membuka keluar, menambah plafon ruang dalam, dan menggeser tirai ke dinding belakang agar buruh pabrik di pintu pagi dan Pak Wawan di dipan terlihat utuh.
  5. Menambah jarak antara ikon jam dan teks `12 TAHUN` pada kartu lompatan waktu S05.1.
- **Audit 6 aturan `pov-3d` pada hasil final:**
  1. Tokoh duduk di bangku (`sitFor(0.45)`) dan bersandar di dipan (`legs={false}`, `0.62 - hipAt(1)`) duduk tepat tanpa melayang atau tenggelam: PASS.
  2. Tidak ada shot lurus ke bawah atau lurus ke atas (> 70°); tokoh tampil dari depan, samping, dan belakang (`faceTurn` di S03.1): PASS.
  3. Teks papan, jam dinding, tagihan listrik, dan amplop menempel rata pada permukaan (`affineTo`): PASS.
  4. Tekstur buku cerita (`TextureProvider` + `texTf`) menempel di bidang 3D; still pembanding `out/qa-stills/before-no-texture-0423.png` (`texture: false`) vs `element-0423.png` (`texture: true`) mengonfirmasi tekstur aktif hanya pada dinding, aspal, kayu, dan kain, serta bebas tekstur pada tokoh, badge, kartu, dan caption: PASS.
  5. Langit siang/senja memakai `daySky` dengan gradien cakrawala, cahaya matahari, dan awan: PASS.
  6. Tidak ada dinding atau properti menghalangi subjek utama di seluruh 16 shot: PASS.

## 5. Skill Process Audit
| Skill | Invoked for this video | Notes |
| :--- | :--- | :--- |
| `motion-new-video` | Yes | Menjalankan 6 gate berurutan dengan persetujuan pemilik di tiap gate |
| `motion-brainstorming` | Yes | Gate 1: usulan 3 topik, brief `lampu-bengkel-malam`, rekomendasi panggung `pov-3d` |
| `motion-scriptwriting` | Yes | Gate 2: naskah 5 babak `kisah-hidup`, 210 kata, 0 digit/akronim di TTS |
| `motion-style-direction` | Yes | Gate 3: preset `faceless-2d-cutout`, 46 token tervalidasi, pakaian masa kini disetujui |
| `motion-storyboarding` | Yes | Gate 4: 7 adegan, 16 shot `pov-3d`, 45 cue audio, 5 permukaan tekstur |
| `motion-voice-production` | Yes | Gate 5: Edge-TTS `id-ID-ArdiNeural` (aturan mesin ini) dengan `WordBoundary` |
| `motion-production-planning` | Yes | Gate 5: `scripts/build-spec.mjs` menghasilkan `.motion/production-spec.json` |
| `motion-remotion-bridge` | Yes | Gate 6: `sync-motion-kit.mjs`, `pov-3d` + `Cinema` + `Texture` + `CoverBadge` + `NarrationCaptions` |
| `remotion-best-practices` | Yes | Dibaca dan diterapkan di Gate 6 |
| `remotion-markup` | Yes | Dibaca dan diterapkan di Gate 6 (pure frame-driven animation, zero CSS transitions) |
| `remotion-captions` | Yes | Dibaca dan diterapkan lewat `NarrationCaptions` + `wordsToCaptions` |
| `remotion-render` | Yes | Dibaca dan dipakai untuk render 3 chunk GPU ANGLE + still QA + `out/cover.png` |
| `motion-video-qa` | Yes | Audit teknis, loudness, gerak piksel, safe area, dan inspeksi visual still final |
| `motion-upload-copy` | Yes | `UPLOAD.md` + `output/negeri-dongeng/README.md` (batas karakter & hashtag terverifikasi skrip) |

## 6. Visual Inspection of Final MP4 Stills (`out/qa-stills/final-mp4-sheet.png`)
| Still # | Time | Scene | Visual Checks | Status |
| :--- | :--- | :--- | :--- | :--- |
| `cover` (`001`) | `1.00s` | S01 Hook | Badge `NEGERI DONGENG`, judul `Lampu Bengkel Tengah Malam`, `TAMBAL BAN / BUKA`, caption terbaca jelas | PASS |
| `002–004` | `7–20s` | S01–S02 | Bohlam kuning berpendar hangat, Pak Wawan duduk tepat di bangku kayu, badge `3 MALAM` bersih | PASS |
| `005` | `26.16s` | S03 | Bak air bergelembung, Pak Wawan berdiri di depan bak, caption `mereka` pas | PASS |
| `006–007` | `37–46s` | S04 | Hujan deras, tagihan listrik rata di meja, sakelar & jam `01.00` jelas di dinding plester | PASS |
| `008–009` | `53–59s` | S05 | Kartu `12 TAHUN` rapi di safe zone, Pak Wawan terbaring berselimut di dipan tanpa kaki menembus | PASS |
| `010–011` | `66–74s` | S06 | Pintu kayu pagi terbuka dengan sinar hangat, termos bubur beruap, obat & amplop di meja | PASS |
| `012` | `85.97s` | S07 Payoff | `TAMBAL BAN / BUKA MALAM`, bohlam emas terang, 4 tokoh berkumpul hangat di bangku kayu | PASS |

## 7. Final Recommendation
- **Verdict:** READY FOR DELIVERY (PENDING GATE 6 OWNER SIGN-OFF)
- **Open review notes:** Playback video dan suara belum ditonton/didengarkan langsung; pemeriksaan STT otomatis tidak berjalan karena `faster-whisper` tidak terpasang (diganti verifikasi visual 12 still MP4 dari `edge-tts-word-boundary`).
- **Date:** 2026-12-26
