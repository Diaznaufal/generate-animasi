"""Local synthesized SFX and low synthetic music bed for Omo Sebua Nias (The Architales).
Base: output/the-architales/_look-reference/scripts/generate-sfx.py (calibrated to channel-defaults.json cueVolumes).
Generates public/sfx/*.mp3 and src/sfx-durations.json (exact frame lengths @ 30 fps).
"""
import json
import math
import os
import subprocess
import wave
import numpy as np

SR = 44100
FPS = 30
OUT = "public/sfx"
rng = np.random.default_rng(2005)


def save(name, samples):
    wav_path = f"{OUT}/{name}.wav"
    mp3_path = f"{OUT}/{name}.mp3"
    data = (np.clip(samples, -1, 1) * 32767).astype("<i2")
    with wave.open(wav_path, "w") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-i", wav_path, "-b:a", "128k", mp3_path],
        check=True,
    )
    os.remove(wav_path)
    dur = float(
        subprocess.check_output(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp3_path],
            text=True,
        ).strip()
    )
    return max(1, math.ceil(dur * FPS))


def t(seconds):
    return np.arange(int(SR * seconds)) / SR


def lowpass(x, a):
    out = np.zeros_like(x)
    y = 0.0
    for i, s in enumerate(x):
        y += a * (s - y)
        out[i] = y
    return out


def noise(seconds):
    return rng.uniform(-1, 1, int(SR * seconds))


def pluck(freq, seconds, decay):
    x = t(seconds)
    return (np.sin(2 * np.pi * freq * x) + 0.3 * np.sin(4 * np.pi * freq * x)) * np.exp(-x * decay)


def pop():
    x = t(0.25)
    return np.sin(2 * np.pi * (300 + 700 * np.minimum(x / 0.06, 1)) * x) * np.exp(-x * 22) * 0.75


def tap():
    x = t(0.12)
    return lowpass(noise(0.12), 0.3) * np.exp(-x * 60) * 1.5


def whoosh():
    x = t(0.65)
    return lowpass(noise(0.65), 0.1) * np.sin(np.pi * x / 0.65) ** 2 * 2.0


def ping():
    x = t(0.5)
    return (np.sin(2 * np.pi * 1046 * x) + 0.35 * np.sin(2 * np.pi * 1568 * x)) * np.exp(-x * 9) * 0.5


def ding():
    x = t(1.1)
    return (np.sin(2 * np.pi * 1320 * x) + 0.4 * np.sin(2 * np.pi * 2640 * x)) * np.exp(-x * 5.2) * 0.5


def sparkle():
    x = t(0.8)
    return (
        sum(
            np.sin(2 * np.pi * f * x) * np.exp(-np.maximum(x - d, 0) * 9) * (x >= d)
            for f, d in [(1760, 0), (2349, 0.08), (2637, 0.16)]
        )
        * 0.25
    )


def tick():
    out = np.zeros(int(SR * 0.9))
    for i in range(4):
        x = t(0.05)
        c = np.sin(2 * np.pi * 2100 * x) * np.exp(-x * 110) * 0.55
        s = int(i * 0.2 * SR)
        out[s : s + len(c)] += c
    return out


def crack():
    x = t(0.45)
    n = noise(0.45)
    return (n - lowpass(n, 0.45)) * np.exp(-x * 22) * 1.3 + np.sin(2 * np.pi * 140 * x) * np.exp(-x * 16) * 0.5


def rubble():
    x = t(0.9)
    n = noise(0.9)
    burst = lowpass(n, 0.14) * np.exp(-x * 4.5) * 1.8
    grit = (n - lowpass(n, 0.35)) * np.exp(-x * 8) * 0.55
    return burst + grit


def rumble():
    x = t(2.2)
    env = np.minimum(x / 0.25, 1) * np.minimum((2.2 - x) / 0.5, 1)
    low = lowpass(noise(2.2), 0.03) * 2.6 + np.sin(2 * np.pi * 48 * x) * 0.35
    return low * env


def wood_sway():
    x = t(0.95)
    freq = 165 + 45 * np.sin(2 * np.pi * 2.2 * x)
    creak = np.sin(2 * np.pi * np.cumsum(freq) / SR) * 0.35 + lowpass(noise(0.95), 0.12) * 0.65
    return creak * np.sin(np.pi * x / 0.95) ** 1.5


def wind_hill():
    x = t(2.4)
    return lowpass(noise(2.4), 0.06) * np.sin(np.pi * x / 2.4) ** 2 * 1.4


def clunk():
    x = t(0.55)
    return (np.sin(2 * np.pi * 95 * x) * 0.85 + np.sin(2 * np.pi * 520 * x) * 0.25) * np.exp(-x * 9.5) + lowpass(
        noise(0.55), 0.28
    ) * np.exp(-x * 38)


def slide():
    x = t(0.6)
    n = noise(0.6)
    return (lowpass(n, 0.28) - lowpass(n, 0.06)) * np.sin(np.pi * x / 0.6) * 1.25


def rattle():
    out = np.zeros(int(SR * 0.6))
    for i in range(5):
        x = t(0.05)
        c = np.sin(2 * np.pi * (1600 + 130 * i) * x) * np.exp(-x * 65) * 0.3 + lowpass(noise(0.05), 0.45) * np.exp(
            -x * 85
        ) * 0.45
        s = int(i * 0.1 * SR)
        out[s : s + len(c)] += c[: len(out) - s]
    return out


def knock():
    out = np.zeros(int(SR * 0.45))
    for at in [0.0, 0.17]:
        x = t(0.1)
        k = (lowpass(noise(0.1), 0.2) * 1.5 + np.sin(2 * np.pi * 175 * x) * 0.55) * np.exp(-x * 42)
        s = int(at * SR)
        out[s : s + len(k)] += k[: len(out) - s]
    return out


def flutter():
    out = np.zeros(int(SR * 0.65))
    for i in range(6):
        x = t(0.06)
        f = lowpass(noise(0.06), 0.35) * np.sin(np.pi * x / 0.06) * (1 - i / 7) * 1.0
        s = int(i * 0.095 * SR)
        out[s : s + len(f)] += f[: len(out) - s]
    return out


def bed(words):
    seconds = words[-1]["end"] + 1.0
    start_of = lambda target: next(w["start"] for w in words if w["text"].lower().strip(",.?") == target)
    turn = start_of("rahasianya")
    payoff = start_of("prinsip")
    n = int(SR * seconds)
    out = np.zeros(n)
    beat = 60 / 82 / 2
    chords = [
        [220, 262, 330, 440],
        [175, 220, 262, 349],
        [262, 330, 392, 523],
        [196, 247, 294, 392],
    ]
    i = 0
    while i * beat < seconds:
        chord = chords[(i // 8) % 4]
        note = pluck(chord[[0, 2, 1, 3, 2, 1, 3, 2][i % 8]], 1.0, 5.2) * 0.22
        if i % 8 == 0:
            note = note + pluck(chord[0] / 2, 1.0, 3.0) * 0.38
        s = int(i * beat * SR)
        e = min(n, s + len(note))
        out[s:e] += note[: e - s]
        i += 1
    x = np.arange(n) / SR
    env = np.interp(
        x,
        [0, turn - 1.0, turn + 0.8, payoff - 1.0, payoff + 0.8, seconds - 1.4, seconds],
        [0.45, 0.45, 0.78, 0.55, 0.92, 0.85, 0.0],
    )
    return lowpass(out, 0.32) * env


def main():
    os.makedirs(OUT, exist_ok=True)
    with open("public/audio/narration-words.json", encoding="utf-8") as f:
        words = json.load(f)

    generators = {
        "rumble": rumble,
        "crack": crack,
        "rubble": rubble,
        "pop": pop,
        "wood-sway": wood_sway,
        "whoosh": whoosh,
        "ping": ping,
        "wind-hill": wind_hill,
        "tap": tap,
        "tick": tick,
        "clunk": clunk,
        "slide": slide,
        "rattle": rattle,
        "knock": knock,
        "ding": ding,
        "sparkle": sparkle,
        "flutter": flutter,
        "bed": lambda: bed(words),
    }

    durations = {}
    for name, fn in generators.items():
        durations[name] = save(name, fn())
    os.makedirs("src", exist_ok=True)
    with open("src/sfx-durations.json", "w", encoding="utf-8", newline="\n") as f:
        json.dump(durations, f, indent=2)
        f.write("\n")
    print(f"Generated {len(durations)} SFX/bed files into {OUT} and wrote src/sfx-durations.json")


if __name__ == "__main__":
    main()
