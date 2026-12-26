"""Shared sounds and helpers. `python sfxlib.py [name...]` (in motion-kit/sfx/, needs numpy and ffmpeg) writes files/<name>.mp3.
A video copies finished sounds with `sync-motion-kit.mjs sounds`, and imports the helpers for its own music bed:

    sys.path.insert(0, "src/kit/sfx"); from sfxlib import SR, lowpass, pluck, save

Every sound gets its own random numbers, seeded by its name, so adding or changing one never changes another."""
import os
import subprocess
import sys
import wave
import zlib

import numpy as np

SR = 44100
rng = np.random.default_rng(0)


def seed(name):
    """Call before a sound that uses noise()."""
    global rng
    rng = np.random.default_rng(zlib.crc32(name.encode()))


def save(name, samples, out="public/sfx"):
    os.makedirs(out, exist_ok=True)
    path = f"{out}/{name}.wav"
    data = (np.clip(samples, -1, 1) * 32767).astype("<i2")
    with wave.open(path, "w") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", path, "-b:a", "128k", f"{out}/{name}.mp3"], check=True)
    os.remove(path)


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
    return np.sin(2 * np.pi * (300 + 700 * np.minimum(x / 0.06, 1)) * x) * np.exp(-x * 22) * 0.8


def tap():
    x = t(0.12)
    return lowpass(noise(0.12), 0.3) * np.exp(-x * 60) * 1.6


def whoosh():
    x = t(0.7)
    return lowpass(noise(0.7), 0.1) * np.sin(np.pi * x / 0.7) ** 2 * 2.2


def ding():
    x = t(1.2)
    return (np.sin(2 * np.pi * 1320 * x) + 0.4 * np.sin(2 * np.pi * 2640 * x)) * np.exp(-x * 5) * 0.55


def tick():
    out = np.zeros(int(SR * 1.2))
    for i in range(4):
        x = t(0.05)
        c = np.sin(2 * np.pi * 2200 * x) * np.exp(-x * 120) * 0.6
        s = int(i * 0.3 * SR)
        out[s:s + len(c)] += c
    return out


def page():
    x = t(0.3)
    return lowpass(noise(0.3), 0.5) * np.exp(-x * 14) * 1.2


def cloth():
    x = t(0.35)
    return lowpass(noise(0.35), 0.25) * np.sin(np.pi * x / 0.35) * 1.3


def ping():
    x = t(0.5)
    return (np.sin(2 * np.pi * 1046 * x) + 0.35 * np.sin(2 * np.pi * 1568 * x)) * np.exp(-x * 9) * 0.55


def giggle():
    out = np.zeros(int(SR * 0.55))
    for i, f in enumerate([440, 520, 480, 580]):
        x = t(0.09)
        b = np.sin(2 * np.pi * f * x) * np.sin(np.pi * x / 0.09) * 0.35
        s = int(i * 0.12 * SR)
        out[s:s + len(b)] += b
    return out


def sting():
    return (pluck(523, 1.1, 3.2) + 0.6 * pluck(659, 1.1, 3.2) + 0.5 * pluck(784, 1.1, 3.2)) * 0.45


def keyboard():
    """Short burst of office keyboard typing."""
    out = np.zeros(int(SR * 0.6))
    for at in [0.0, 0.09, 0.16, 0.27, 0.35, 0.46]:
        x = t(0.04)
        k = (noise(0.04) - lowpass(noise(0.04), 0.4)) * np.exp(-x * 120) * 1.2
        s = int(at * SR)
        out[s:s + len(k)] += k[:len(out) - s]
    return out


def rattle():
    """Coffee cup rattling on a desk."""
    out = np.zeros(int(SR * 0.5))
    for i in range(5):
        x = t(0.05)
        c = np.sin(2 * np.pi * (1900 + 150 * i) * x) * np.exp(-x * 70) * 0.35 + lowpass(noise(0.05), 0.5) * np.exp(-x * 90) * 0.5
        s = int(i * 0.09 * SR)
        out[s:s + len(c)] += c[:len(out) - s]
    return out


def coin():
    """Small coin hop jingle."""
    x = t(0.45)
    return (np.sin(2 * np.pi * 2093 * x) + 0.7 * np.sin(2 * np.pi * 2637 * x) * (x > 0.07)) * np.exp(-x * 9) * 0.4


def slide():
    """Stack of paper folders sliding on a desk."""
    x = t(0.6)
    n = noise(0.6)
    return (lowpass(n, 0.3) - lowpass(n, 0.06)) * np.sin(np.pi * x / 0.6) * 1.3


def pulse():
    """Soft low heartbeat-like blood pulse."""
    out = np.zeros(int(SR * 0.7))
    for at, amp in [(0.0, 1.0), (0.22, 0.7)]:
        x = t(0.18)
        b = np.sin(2 * np.pi * (70 - 20 * x / 0.18) * x) * np.exp(-x * 18) * amp
        s = int(at * SR)
        out[s:s + len(b)] += b[:len(out) - s]
    return out


def water():
    """Garden hose spurt."""
    x = t(0.8)
    n = noise(0.8)
    return (n - lowpass(n, 0.25)) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * x)) * np.sin(np.pi * x / 0.8) * 0.7


def sparkle():
    """Rising bright sparkle for the energy flame."""
    x = t(0.7)
    f = 1200 + 1600 * x / 0.7
    return np.sin(2 * np.pi * f * x) * np.exp(-x * 4) * 0.3 + (noise(0.7) - lowpass(noise(0.7), 0.6)) * np.exp(-x * 6) * 0.2


def bonk():
    """Cartoon head bonk on a wall: low thud plus a falling pitch."""
    x = t(0.5)
    thud = lowpass(noise(0.5), 0.15) * np.exp(-x * 30) * 2.0
    boing = np.sin(2 * np.pi * (420 - 260 * x / 0.5) * x) * np.exp(-x * 7) * 0.5
    return thud + boing


def flutter():
    """Bird wings flapping away."""
    out = np.zeros(int(SR * 0.6))
    for i in range(6):
        x = t(0.06)
        f = lowpass(noise(0.06), 0.35) * np.sin(np.pi * x / 0.06) * (1 - i / 7) * 1.2
        s = int(i * 0.09 * SR)
        out[s:s + len(f)] += f[:len(out) - s]
    return out


def crack():
    """Ceramic piggy bank cracking."""
    x = t(0.4)
    n = noise(0.4)
    return (n - lowpass(n, 0.5)) * np.exp(-x * 25) * 1.4 + np.sin(2 * np.pi * 1800 * x) * np.exp(-x * 40) * 0.3


def knock():
    """Two knocks on a wooden door."""
    out = np.zeros(int(SR * 0.45))
    for at in [0.0, 0.18]:
        x = t(0.1)
        k = (lowpass(noise(0.1), 0.2) * 1.6 + np.sin(2 * np.pi * 180 * x) * 0.6) * np.exp(-x * 45)
        s = int(at * SR)
        out[s:s + len(k)] += k[:len(out) - s]
    return out


def clunk():
    """Heavy weight landing on a scale pan."""
    x = t(0.6)
    return (np.sin(2 * np.pi * 95 * x) * 0.9 + np.sin(2 * np.pi * 610 * x) * 0.25) * np.exp(-x * 9) + lowpass(noise(0.6), 0.3) * np.exp(-x * 40)


def splash():
    """Small water splash for the swim ring."""
    x = t(0.6)
    n = noise(0.6)
    return (n - lowpass(n, 0.2)) * np.exp(-x * 7) * 0.9 + lowpass(n, 0.08) * np.exp(-x * 10) * 1.2


def rain():
    """Short rain shower."""
    x = t(2.4)
    n = noise(2.4)
    return (n - lowpass(n, 0.5)) * np.sin(np.pi * x / 2.4) ** 0.5 * 0.6


def ring():
    """Phone ringing: two short trills."""
    out = np.zeros(int(SR * 1.6))
    for at in [0.0, 0.8]:
        x = t(0.5)
        r = np.sin(2 * np.pi * 880 * x) * (np.sign(np.sin(2 * np.pi * 20 * x)) * 0.5 + 0.5) * 0.4
        s = int(at * SR)
        out[s:s + len(r)] += r[:len(out) - s]
    return out


def blare():
    """Megaphone blare: buzzy square tone."""
    x = t(0.8)
    return np.sign(np.sin(2 * np.pi * 330 * x)) * 0.25 * np.minimum(x / 0.03, 1) * np.exp(-x * 2.5)


SOUNDS = {fn.__name__: fn for fn in [
    pop, tap, whoosh, ding, tick, page, cloth, ping, giggle, sting, keyboard, rattle, coin, slide, pulse, water, sparkle, bonk, flutter, crack, knock, clunk, splash, rain, ring, blare,
]}

if __name__ == "__main__":
    here = os.path.dirname(os.path.abspath(__file__))
    for name in sys.argv[1:] or SOUNDS:
        seed(name)
        save(name, SOUNDS[name](), os.path.join(here, "files"))
