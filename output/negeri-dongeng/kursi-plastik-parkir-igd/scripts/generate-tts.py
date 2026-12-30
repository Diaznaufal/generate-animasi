"""Generate Edge-TTS narration with exact WordBoundary timings for Kursi Plastik Parkir IGD.
Machine rule: Edge-TTS only (no OmniRoute, no ElevenLabs, no .env.local).
"""
import asyncio
import json
import math
import os
import subprocess
import tempfile
import edge_tts

PROJECT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
VOICE = "id-ID-ArdiNeural"
RATE = "+0%"
SR = 24000
FPS = 30

SEGMENTS = [
    ("Di depan i-ge-de itu, pos pertama menjaga palang. Pos Pak Soleh menjajarkan enam kursi merah dan termos panas. Lima belas tahun kemudian, kursi samping ranjangnya tak pernah kosong.", 0.28),
    ("Tiap jam dua pagi, ia menata kursi plastik di trotoar. Duduk sini, Bu. Ia menuang air hangat untuk keluarga pasien, lalu sering mengikhlaskan ongkos parkir saat uang mereka habis menebus obat.", 0.28),
    ("Suatu malam gerimis, rompinya basah dan satu kursinya retak. Ia menatap laci receh tipis, ragu meneruskan.", 0.30),
    ("Lima belas tahun berlalu. Rambut Pak Soleh memutih, dan ia dirawat sendirian di rumah sakit.", 0.30),
    ("Pagi itu, perawat jaga membawa termos hangat. Dulu ia anak kecil yang bermalam di kursi merahnya.", 0.42),
    ("Warga yang dulu ia bantu datang bergantian, hingga kursi samping ranjangnya tak pernah kosong.", 0.0),
]


def normalize_spoken_words(words):
    """Map spoken 'i-ge-de' (single or split tokens) back to caption token 'IGD' with measured timestamps."""
    out = []
    i = 0
    while i < len(words):
        t0 = words[i]["text"].strip("-").lower()
        if t0 == "i-ge-de":
            out.append({"text": "IGD", "start": words[i]["start"], "end": words[i]["end"]})
            i += 1
            continue
        if (
            i + 2 < len(words)
            and t0 == "i"
            and words[i + 1]["text"].strip("-").lower() == "ge"
            and words[i + 2]["text"].strip("-").lower() == "de"
        ):
            out.append({
                "text": "IGD",
                "start": words[i]["start"],
                "end": words[i + 2]["end"],
            })
            i += 3
            continue
        out.append(words[i])
        i += 1
    return out


async def synth_segment(text: str, mp3_path: str, rate: str):
    comm = edge_tts.Communicate(text, VOICE, rate=rate, boundary="WordBoundary")
    words = []
    with open(mp3_path, "wb") as f:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start = chunk["offset"] / 10_000_000.0
                dur = chunk["duration"] / 10_000_000.0
                words.append({
                    "text": chunk["text"],
                    "start": start,
                    "end": start + dur,
                })
    return normalize_spoken_words(words)


def mp3_to_pcm_bytes(mp3_path: str) -> bytes:
    proc = subprocess.run(
        ["ffmpeg", "-y", "-i", mp3_path, "-f", "s16le", "-acodec", "pcm_s16le", "-ar", str(SR), "-ac", "1", "pipe:1"],
        capture_output=True,
        check=True,
    )
    return proc.stdout


def probe_duration(path: str) -> float:
    out = subprocess.check_output(
        ["ffprobe", "-i", path, "-show_entries", "format=duration", "-v", "quiet", "-of", "csv=p=0"],
        text=True,
    ).strip()
    return float(out)


async def build(rate: str):
    audio_dir = os.path.join(PROJECT, "public", "audio")
    os.makedirs(audio_dir, exist_ok=True)
    all_pcm = bytearray()
    all_words = []
    offset_sec = 0.0

    with tempfile.TemporaryDirectory() as tmp:
        for idx, (text, pause_sec) in enumerate(SEGMENTS):
            seg_mp3 = os.path.join(tmp, f"seg_{idx}.mp3")
            seg_words = await synth_segment(text, seg_mp3, rate)
            pcm = mp3_to_pcm_bytes(seg_mp3)
            seg_dur = len(pcm) / (SR * 2)
            for w in seg_words:
                all_words.append({
                    "text": w["text"],
                    "start": round(offset_sec + w["start"], 3),
                    "end": round(offset_sec + w["end"], 3),
                })
            all_pcm.extend(pcm)
            offset_sec += seg_dur
            if pause_sec > 0:
                pause_samples = int(round(pause_sec * SR))
                all_pcm.extend(b"\x00\x00" * pause_samples)
                offset_sec += pause_samples / SR

        out_mp3 = os.path.join(audio_dir, "narration.mp3")
        raw_path = os.path.join(tmp, "narration.pcm")
        with open(raw_path, "wb") as f:
            f.write(all_pcm)
        subprocess.run(
            ["ffmpeg", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", raw_path, "-b:a", "128k", out_mp3],
            capture_output=True,
            check=True,
        )

    dur = round(probe_duration(out_mp3), 2)
    dur_frames = math.ceil(dur * FPS)
    last_word_end = round(all_words[-1]["end"], 2)
    rec_frames = max(dur_frames + 20, math.ceil(last_word_end * FPS) + 24)
    return out_mp3, all_words, dur, dur_frames, last_word_end, rec_frames


async def main():
    rate = RATE
    out_mp3, all_words, dur, dur_frames, last_word_end, rec_frames = await build(rate)
    if rec_frames > 1794:
        # Keep strictly under 60.0s (1800 frames) including 24-frame closing hold
        rate = "+4%"
        out_mp3, all_words, dur, dur_frames, last_word_end, rec_frames = await build(rate)

    words_path = os.path.join(PROJECT, "public", "audio", "narration-words.json")
    with open(words_path, "w", encoding="utf-8") as f:
        json.dump(all_words, f, indent=2, ensure_ascii=False)
        f.write("\n")

    manifest = {
        "provider": "Edge-TTS",
        "voiceId": VOICE,
        "modelId": "edge-tts-neural",
        "voiceSettings": {
            "rate": rate,
            "boundary": "WordBoundary",
            "segmentPausesSeconds": [p for _, p in SEGMENTS],
            "postProcess": "PCM concat to 128k mono MP3; loudness mastered at render/QA",
        },
        "narration": {
            "file": "public/audio/narration.mp3",
            "wordTimings": "public/audio/narration-words.json",
            "wordTimingMethod": "edge-tts-word-boundary",
            "audioDurationSeconds": dur,
            "audioDurationFrames": dur_frames,
            "lastWordEndSeconds": last_word_end,
            "recommendedFrames": rec_frames,
            "words": len(all_words),
            "wordsPerSecond": round(len(all_words) / dur, 2),
        },
    }
    manifest_path = os.path.join(PROJECT, ".motion", "audio-manifest.json")
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)
        f.write("\n")

    print(f"OK rate={rate} words={len(all_words)} dur={dur}s ({dur_frames}f) rec={rec_frames}f ({rec_frames/FPS:.2f}s)")


if __name__ == "__main__":
    asyncio.run(main())
