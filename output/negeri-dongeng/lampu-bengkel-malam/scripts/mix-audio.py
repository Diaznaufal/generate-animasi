"""Mixes narration, music bed, and all timed SFX cues from .motion/production-spec.json
into one continuous 48kHz WAV track (out/audio-mix.wav) matching Remotion's exact <Audio> volumes and frame offsets.
"""
import json
import os
import subprocess
import wave
import numpy as np

PROJECT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SPEC_PATH = os.path.join(PROJECT, ".motion", "production-spec.json")
OUT_WAV = os.path.join(PROJECT, "out", "audio-mix.wav")
SR = 48000


def load_pcm(path: str) -> np.ndarray:
    raw = subprocess.check_output(
        [
            "ffmpeg",
            "-v",
            "error",
            "-i",
            path,
            "-f",
            "f32le",
            "-ac",
            "1",
            "-ar",
            str(SR),
            "-",
        ]
    )
    return np.frombuffer(raw, dtype=np.float32)


def main() -> None:
    with open(SPEC_PATH, "r", encoding="utf-8") as f:
        spec = json.load(f)

    fps = spec["composition"]["fps"]
    total_frames = spec["composition"]["totalDurationFrames"]
    total_samples = int(round((total_frames / fps) * SR))
    mix = np.zeros(total_samples, dtype=np.float64)

    def add_track(rel_path: str, start_frame: int, volume: float) -> None:
        full = os.path.join(PROJECT, rel_path)
        samples = load_pcm(full)
        pos = max(0, int(round((start_frame / fps) * SR)))
        if pos >= total_samples:
            return
        n = min(len(samples), total_samples - pos)
        mix[pos : pos + n] += samples[:n].astype(np.float64) * float(volume)

    narr = spec["audio"]["narration"]
    add_track(narr["file"], narr.get("startFrame", 0), narr.get("volume", 1.0))

    music = spec["audio"]["music"]
    add_track(music["file"], 0, music.get("volume", 0.2))

    sfx_dir = spec["audio"]["sfxDir"]
    for cue in spec.get("sfx", []):
        add_track(f"{sfx_dir}/{cue['name']}.mp3", cue["atFrame"], cue["volume"])

    # Soft safety clip before mastering so WAV never wraps
    peak = float(np.max(np.abs(mix))) if len(mix) else 1.0
    if peak > 0.98:
        mix = mix * (0.98 / peak)

    os.makedirs(os.path.dirname(OUT_WAV), exist_ok=True)
    pcm16 = (np.clip(mix, -1.0, 1.0) * 32767.0).astype("<i2")
    stereo = np.column_stack([pcm16, pcm16]).ravel()
    with wave.open(OUT_WAV, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(stereo.tobytes())

    print(f"Mixed audio ready: {OUT_WAV} ({total_samples / SR:.3f}s, peak={peak:.3f}, cues={len(spec.get('sfx', []))})")


if __name__ == "__main__":
    main()
