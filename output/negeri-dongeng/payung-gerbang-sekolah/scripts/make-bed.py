"""Project music bed and custom everyday SFX for Payung Gerbang Sekolah (Negeri Dongeng).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def bed(seconds=60.0):
    """Warm reflective bed: gentle rainy opening, steady kindness, quiet doubt dip, golden morning lift."""
    x = t(seconds)
    out = np.zeros_like(x)
    # 5-act harmonic progression aligned to ~53-57s runtime
    chords = [
        (0.0, 11.0, [261.63, 329.63, 392.00], 0.16),          # S01 Hook (C major)
        (11.0, 24.5, [174.61, 220.00, 261.63, 329.63], 0.17), # S02 Rutinitas (Fmaj7 warm)
        (24.5, 33.0, [220.00, 261.63, 329.63], 0.13),         # S03 Keraguan (Am soft)
        (33.0, 41.0, [196.00, 246.94, 293.66], 0.15),         # S04 Lompatan & Bocor (G/Em moody)
        (41.0, seconds, [261.63, 329.63, 392.00, 523.25], 0.23),  # S05 Payoff (C add8 golden warmth)
    ]
    for start, end, freqs, gain in chords:
        i0 = int(start * SR)
        i1 = min(len(out), int(end * SR))
        if i1 <= i0:
            continue
        seg = np.arange(i1 - i0) / SR
        env = np.minimum(seg / 0.6, 1.0) * np.minimum((seg[-1] - seg) / 0.7, 1.0)
        pad = sum(np.sin(2 * np.pi * f * seg) for f in freqs) / len(freqs)
        out[i0:i1] += pad * env * gain

    # Gentle music-box / acoustic pluck pulse every 0.6s
    notes = [392.00, 440.00, 523.25, 440.00, 392.00, 329.63, 392.00, 440.00]
    beat = 0.6
    n_beats = int((seconds - 1.2) / beat)
    for k in range(n_beats):
        pos = int(k * beat * SR)
        gain = 0.10 if (24.0 <= k * beat <= 33.0) else 0.13
        p = pluck(notes[k % len(notes)], 0.48, 7.0) * gain
        end = min(len(out), pos + len(p))
        out[pos:end] += p[: end - pos]

    fade_in = np.minimum(x / 0.5, 1.0)
    fade_out = np.minimum((seconds - x) / 1.5, 1.0)
    return lowpass(out * fade_in * fade_out, 0.25) * 1.06


def rain_loop(seconds=6.0):
    """Steady afternoon rain at the school gate."""
    seed("rain-loop")
    x = t(seconds)
    n = noise(seconds)
    body = lowpass(n, 0.22) * (0.78 + 0.22 * np.sin(2 * np.pi * 0.45 * x))
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return body * env * 0.95


def rain_shed_loop(seconds=6.0):
    """Soft muffled rain heard from inside the janitor shed."""
    seed("rain-shed-loop")
    x = t(seconds)
    n = lowpass(noise(seconds), 0.10)
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return n * env * 0.85


def rain_roof_loop(seconds=5.5):
    """Heavier night rain pattering on clay roof tiles."""
    seed("rain-roof-loop")
    x = t(seconds)
    n = lowpass(noise(seconds), 0.26)
    patter = lowpass(noise(seconds), 0.35) * (0.5 + 0.5 * np.sin(2 * np.pi * 3.2 * x))
    env = np.minimum(x / 0.3, 1.0) * np.minimum((seconds - x) / 0.4, 1.0)
    return (n * 0.8 + patter * 0.35) * env * 0.95


def drizzle_morning_loop(seconds=6.0):
    """Light golden morning drizzle with subtle distant birds."""
    seed("drizzle-morning-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.14) * 0.42
    for start, f0, f1 in [(0.8, 2400, 3000), (1.3, 2850, 2300), (3.1, 2600, 3200), (4.6, 2500, 2100)]:
        dur = 0.13
        i0 = int(start * SR)
        i1 = min(len(out), i0 + int(dur * SR))
        seg = np.arange(i1 - i0) / SR
        freq = f0 + (f1 - f0) * (seg / dur)
        chirp = np.sin(2 * np.pi * freq * seg) * np.sin(np.pi * seg / dur) ** 1.5
        out[i0:i1] += chirp * 0.16
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.85


def door_creak(seconds=0.65):
    """Gentle wooden shed or kontrakan door opening."""
    x = t(seconds)
    freq = 210 + 95 * np.sin(2 * np.pi * 1.4 * x) + 45 * (x / seconds)
    sig = (np.sin(2 * np.pi * freq * x) + 0.4 * np.sin(4 * np.pi * freq * x)) * 0.45
    env = np.sin(np.pi * x / seconds) ** 1.4
    return lowpass(sig * env, 0.22) * 0.85


def warm_swell(seconds=1.8):
    """Warm golden morning payoff chord swell."""
    x = t(seconds)
    chord = (
        np.sin(2 * np.pi * 261.63 * x)
        + 0.7 * np.sin(2 * np.pi * 329.63 * x)
        + 0.6 * np.sin(2 * np.pi * 392.00 * x)
        + 0.45 * np.sin(2 * np.pi * 523.25 * x)
    ) / 2.75
    env = np.sin(np.pi * x / seconds) ** 1.35
    return chord * env * 0.58


if __name__ == "__main__":
    out_dir = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
    save("bed", bed(), out_dir)
    save("rain-loop", rain_loop(), out_dir)
    save("rain-shed-loop", rain_shed_loop(), out_dir)
    save("rain-roof-loop", rain_roof_loop(), out_dir)
    save("drizzle-morning-loop", drizzle_morning_loop(), out_dir)
    save("door-creak", door_creak(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
