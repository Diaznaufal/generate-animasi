"""Generate Edge-TTS narration (id-ID-ArdiNeural) with measured WordBoundary timings.
Uses Edge-TTS only (no OmniRoute, no ElevenLabs, no .env.local).
"""
import asyncio
import json
import os
import re
import subprocess
import sys
import tempfile

import edge_tts

PROJECT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SCRIPT_MD = os.path.join(PROJECT, ".motion", "script.md")
OUT_MP3 = os.path.join(PROJECT, "public", "audio", "narration.mp3")
OUT_WORDS = os.path.join(PROJECT, "public", "audio", "narration-words.json")
OUT_MANIFEST = os.path.join(PROJECT, ".motion", "audio-manifest.json")

VOICE = "id-ID-ArdiNeural"
RATE = "+10%"
PAUSE_SECONDS = 0.45
FPS = 30
BUFFER_FRAMES = 25


def extract_clean_text(md_path: str) -> tuple[str, str | None]:
    with open(md_path, "r", encoding="utf-8") as f:
        text = f.read()
    m = re.search(r"## 3\. Narasi Utuh.*?\r?\n\r?\n(.*?)\r?\n\r?\n## 3a\.", text, re.S)
    if not m:
        raise RuntimeError("Section 3 (Narasi Utuh) not found in .motion/script.md")
    raw = m.group(1).strip()
    parts = [p.strip() for p in re.split(r"\s*\[Pause\]\s*", raw) if p.strip()]
    if len(parts) == 1:
        return parts[0], None
    if len(parts) == 2:
        return parts[0], parts[1]
    raise RuntimeError(f"Expected at most one [Pause], found {len(parts) - 1}")


async def synth_part(text: str, out_mp3: str) -> list[dict]:
    comm = edge_tts.Communicate(text, VOICE, rate=RATE, boundary="WordBoundary")
    words: list[dict] = []
    with open(out_mp3, "wb") as audio_file:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                audio_file.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start = round(chunk["offset"] / 10_000_000, 4)
                end = round((chunk["offset"] + chunk["duration"]) / 10_000_000, 4)
                words.append({"text": chunk["text"], "start": start, "end": end})
    return words


def ffprobe_duration(path: str) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            path,
        ],
        text=True,
    ).strip()
    return float(out)


async def main() -> None:
    os.makedirs(os.path.dirname(OUT_MP3), exist_ok=True)
    part1, part2 = extract_clean_text(SCRIPT_MD)

    with tempfile.TemporaryDirectory() as tmp:
        p1_mp3 = os.path.join(tmp, "p1.mp3")
        words1 = await synth_part(part1, p1_mp3)
        dur1 = ffprobe_duration(p1_mp3)

        if part2 is None:
            subprocess.check_call(
                ["ffmpeg", "-y", "-i", p1_mp3, "-c", "copy", OUT_MP3],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
            )
            all_words = words1
        else:
            p2_mp3 = os.path.join(tmp, "p2.mp3")
            words2 = await synth_part(part2, p2_mp3)
            shift = dur1 + PAUSE_SECONDS
            shifted_words2 = [
                {
                    "text": w["text"],
                    "start": round(w["start"] + shift, 4),
                    "end": round(w["end"] + shift, 4),
                }
                for w in words2
            ]
            all_words = words1 + shifted_words2

            # Concat part1 + exact silence + part2 at 44.1kHz mono MP3
            sil_mp3 = os.path.join(tmp, "sil.mp3")
            subprocess.check_call(
                [
                    "ffmpeg",
                    "-y",
                    "-f",
                    "lavfi",
                    "-i",
                    "anullsrc=r=24000:cl=mono",
                    "-t",
                    f"{PAUSE_SECONDS:.3f}",
                    "-q:a",
                    "4",
                    sil_mp3,
                ],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
            )
            filter_complex = "[0:a][1:a][2:a]concat=n=3:v=0:a=1[a]"
            subprocess.check_call(
                [
                    "ffmpeg",
                    "-y",
                    "-i",
                    p1_mp3,
                    "-i",
                    sil_mp3,
                    "-i",
                    p2_mp3,
                    "-filter_complex",
                    filter_complex,
                    "-map",
                    "[a]",
                    "-ar",
                    "44100",
                    "-ac",
                    "1",
                    "-b:a",
                    "128k",
                    OUT_MP3,
                ],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
            )

    total_dur = ffprobe_duration(OUT_MP3)
    total_frames = int(-(-total_dur * FPS // 1))  # math.ceil
    recommended_frames = total_frames + BUFFER_FRAMES
    wps = round(len(all_words) / total_dur, 2)

    with open(OUT_WORDS, "w", encoding="utf-8", newline="\n") as f:
        json.dump(all_words, f, ensure_ascii=False, indent=2)
        f.write("\n")

    manifest = {
        "provider": "Edge-TTS",
        "voiceId": VOICE,
        "modelId": "edge-tts-neural",
        "voiceSettings": {
            "rate": RATE,
            "boundary": "WordBoundary",
            "pauseBeforePayoffSeconds": PAUSE_SECONDS if part2 else 0,
            "postProcess": "none (44.1kHz mono MP3; loudness mastered at render/QA)",
        },
        "narration": {
            "file": "public/audio/narration.mp3",
            "wordTimings": "public/audio/narration-words.json",
            "wordTimingMethod": "edge-tts-word-boundary",
            "audioDurationSeconds": round(total_dur, 3),
            "audioDurationFrames": total_frames,
            "recommendedFrames": recommended_frames,
            "words": len(all_words),
            "wordsPerSecond": wps,
        },
    }
    with open(OUT_MANIFEST, "w", encoding="utf-8", newline="\n") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)
        f.write("\n")

    print(
        f"Edge-TTS ready: {total_dur:.3f}s ({total_frames}f, rec={recommended_frames}f), "
        f"words={len(all_words)}, wps={wps}"
    )


if __name__ == "__main__":
    asyncio.run(main())
