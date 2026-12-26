"""Project music bed and custom architectural SFX for Atap Temu Gelang GBK (The Architales).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def bed(seconds=62.0):
    """Editorial acoustic-synth bed: steady opening, tense mid dip (~19s), engineering lift (~29s), gold payoff (~43s)."""
    x = t(seconds)
    out = np.zeros_like(x)
    # Section-aligned progression matching 5 beats (~55-58s)
    chords = [
        (0.0, 8.0, [261.63, 329.63, 392.00], 0.16),      # S01 Hook (C major)
        (8.0, 19.0, [196.00, 293.66, 392.00], 0.16),     # S02 Lokasi & Skala (G)
        (19.0, 29.0, [220.00, 261.63, 329.63], 0.15),    # S03 Ancaman (Am tension)
        (29.0, 43.0, [174.61, 220.00, 261.63, 329.63], 0.21),  # S04 Rahasia lift (Fmaj7)
        (43.0, seconds, [261.63, 329.63, 392.00, 523.25], 0.24),  # S05 Warisan gold payoff
    ]
    for start, end, freqs, gain in chords:
        i0 = int(start * SR)
        i1 = min(len(out), int(end * SR))
        if i1 <= i0:
            continue
        seg = np.arange(i1 - i0) / SR
        env = np.minimum(seg / 0.5, 1.0) * np.minimum((seg[-1] - seg) / 0.6, 1.0)
        pad = sum(np.sin(2 * np.pi * f * seg) for f in freqs) / len(freqs)
        out[i0:i1] += pad * env * gain

    # Gentle marimba-like rhythmic pulse every 0.5s
    notes = [523.25, 392.00, 440.00, 392.00, 329.63, 392.00, 440.00, 523.25]
    beat = 0.5
    n_beats = int((seconds - 1.2) / beat)
    for k in range(n_beats):
        pos = int(k * beat * SR)
        p = pluck(notes[k % len(notes)], 0.42, 7.8) * 0.13
        end = min(len(out), pos + len(p))
        out[pos:end] += p[: end - pos]

    fade_in = np.minimum(x / 0.45, 1.0)
    fade_out = np.minimum((seconds - x) / 1.4, 1.0)
    return lowpass(out * fade_in * fade_out, 0.28) * 1.08


def breeze_loop(seconds=6.0):
    """Open-air stadium breeze ambient loop."""
    seed("breeze-loop")
    x = t(seconds)
    n = noise(seconds)
    air = lowpass(n, 0.08) * (0.65 + 0.35 * np.sin(2 * np.pi * 0.35 * x))
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return air * env * 1.15


def wind_tension_loop(seconds=5.5):
    """Low whistling wind & tension rumble for S03 stress scene."""
    seed("wind-tension")
    x = t(seconds)
    n = lowpass(noise(seconds), 0.11)
    whistle = np.sin(2 * np.pi * (165 + 22 * np.sin(2 * np.pi * 0.5 * x)) * x) * 0.16
    env = np.minimum(x / 0.3, 1.0) * np.minimum((seconds - x) / 0.4, 1.0)
    return (n * 1.1 + whistle) * env * 0.95


def wind_gust(seconds=1.1):
    """Sharp wind gust sweeping across steel beam."""
    seed("wind-gust")
    x = t(seconds)
    n = lowpass(noise(seconds), 0.22)
    env = np.sin(np.pi * x / seconds) ** 1.6
    return n * env * 1.1


def ring_chime(seconds=1.4):
    """Crisp metallic harmonic lock chime when 96 trusses form the 360-degree ring."""
    x = t(seconds)
    sig = (
        np.sin(2 * np.pi * 523.25 * x)
        + 0.65 * np.sin(2 * np.pi * 659.25 * x)
        + 0.5 * np.sin(2 * np.pi * 783.99 * x)
        + 0.35 * np.sin(2 * np.pi * 1046.5 * x)
    ) / 2.5
    env = np.minimum(x / 0.015, 1.0) * np.exp(-3.1 * x)
    return sig * env * 0.85


def warm_swell(seconds=1.8):
    """Warm golden sunset payoff chord swell."""
    x = t(seconds)
    chord = (
        np.sin(2 * np.pi * 261.63 * x)
        + 0.7 * np.sin(2 * np.pi * 329.63 * x)
        + 0.6 * np.sin(2 * np.pi * 392.00 * x)
        + 0.45 * np.sin(2 * np.pi * 523.25 * x)
    ) / 2.75
    env = np.sin(np.pi * x / seconds) ** 1.35
    return chord * env * 0.58


def birds_loop(seconds=5.5):
    """Subtle distant Senayan park evening birds + warm breeze."""
    seed("birds-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.06) * 0.4
    for start, f0, f1 in [(0.7, 2300, 2900), (1.1, 2700, 2200), (2.9, 2500, 3100), (4.2, 2400, 2000)]:
        dur = 0.14
        i0 = int(start * SR)
        i1 = min(len(out), i0 + int(dur * SR))
        seg = np.arange(i1 - i0) / SR
        freq = f0 + (f1 - f0) * (seg / dur)
        chirp = np.sin(2 * np.pi * freq * seg) * np.sin(np.pi * seg / dur) ** 1.5
        out[i0:i1] += chirp * 0.18
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.9


if __name__ == "__main__":
    out_dir = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
    save("bed", bed(), out_dir)
    save("breeze-loop", breeze_loop(), out_dir)
    save("wind-tension-loop", wind_tension_loop(), out_dir)
    save("wind-gust", wind_gust(), out_dir)
    save("ring-chime", ring_chime(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    save("birds-loop", birds_loop(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
