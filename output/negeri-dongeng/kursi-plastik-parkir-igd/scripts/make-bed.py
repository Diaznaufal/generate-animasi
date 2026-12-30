"""Project music bed and custom everyday SFX for Kursi Plastik Parkir IGD (Negeri Dongeng).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def bed(seconds=60.0):
    """Warm reflective bed: night IGD lot, 02.00 kindness, drizzle doubt, 15-year calm ward, golden morning lift."""
    x = t(seconds)
    out = np.zeros_like(x)
    chords = [
        (0.0, 13.0, [220.00, 261.63, 329.63], 0.15),           # S01 Night parking lot (Am warm)
        (13.0, 28.0, [174.61, 220.00, 261.63, 329.63], 0.17),  # S02 02.00 thermos & chairs (Fmaj7 warm)
        (28.0, 36.0, [196.00, 233.08, 293.66], 0.13),          # S03 Drizzle doubt (Gm soft)
        (36.0, 43.0, [196.00, 246.94, 293.66], 0.15),          # S04 15-year leap & calm ward (G calm)
        (43.0, seconds, [261.63, 329.63, 392.00, 523.25], 0.23),  # S05 Golden morning payoff (C add8)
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

    notes = [329.63, 392.00, 440.00, 392.00, 329.63, 293.66, 329.63, 392.00]
    beat = 0.6
    n_beats = int((seconds - 1.2) / beat)
    for k in range(n_beats):
        pos = int(k * beat * SR)
        gain = 0.10 if (27.5 <= k * beat <= 36.5) else 0.13
        p = pluck(notes[k % len(notes)], 0.48, 7.0) * gain
        end = min(len(out), pos + len(p))
        out[pos:end] += p[: end - pos]

    fade_in = np.minimum(x / 0.5, 1.0)
    fade_out = np.minimum((seconds - x) / 1.5, 1.0)
    return lowpass(out * fade_in * fade_out, 0.25) * 1.06


def parking_night_loop(seconds=6.0):
    """Quiet night hospital parking lot air with faint distant lamp hum."""
    seed("parking-night-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.09) * 0.36 + np.sin(2 * np.pi * 100.0 * x) * 0.035
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.85


def booth_midnight_loop(seconds=6.0):
    """Soft 02.00 wooden booth air with gentle breeze outside."""
    seed("booth-midnight-loop")
    x = t(seconds)
    air = lowpass(noise(seconds), 0.12) * 0.36
    breeze = (lowpass(noise(seconds), 0.20) - lowpass(noise(seconds), 0.06)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.5 * x)) * 0.24
    out = air + breeze
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.85


def drizzle_dusk_loop(seconds=6.0):
    """Soft pre-dawn drizzle pattering lightly on a wooden booth roof."""
    seed("drizzle-dusk-loop")
    x = t(seconds)
    patter = (lowpass(noise(seconds), 0.34) - lowpass(noise(seconds), 0.11)) * 0.38
    low = lowpass(noise(seconds), 0.08) * 0.26
    out = patter + low
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.86


def ward_morning_loop(seconds=6.0):
    """Calm, clean early morning air inside a quiet hospital ward."""
    seed("ward-morning-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.10) * 0.32 + np.sin(2 * np.pi * 124.0 * x) * 0.022
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.84


def golden_ward_loop(seconds=6.0):
    """Warm sunlit hospital ward ambience with gentle morning birdsong outside the window."""
    seed("golden-ward-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.12) * 0.34
    for start, f0, f1 in [(0.7, 2400, 3100), (2.0, 2900, 2350), (3.5, 2500, 3180), (4.9, 2750, 2280)]:
        dur = 0.12
        i0 = int(start * SR)
        i1 = min(len(out), i0 + int(dur * SR))
        seg = np.arange(i1 - i0) / SR
        freq = f0 + (f1 - f0) * (seg / dur)
        chirp = np.sin(2 * np.pi * freq * seg) * np.sin(np.pi * seg / dur) ** 1.5
        out[i0:i1] += chirp * 0.15
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.86


def thermos_pour(seconds=1.15):
    """Warm water pouring steadily from a thermos into a paper cup."""
    seed("thermos-pour")
    x = t(seconds)
    stream = (lowpass(noise(seconds), 0.38) - lowpass(noise(seconds), 0.12)) * 0.42
    rise_freq = 420.0 + 360.0 * (x / seconds)
    fill = np.sin(2 * np.pi * rise_freq * x) * 0.14
    env = np.minimum(x / 0.10, 1.0) * np.minimum((seconds - x) / 0.18, 1.0)
    return lowpass((stream + fill) * env, 0.34) * 0.88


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
    save("parking-night-loop", parking_night_loop(), out_dir)
    save("booth-midnight-loop", booth_midnight_loop(), out_dir)
    save("drizzle-dusk-loop", drizzle_dusk_loop(), out_dir)
    save("ward-morning-loop", ward_morning_loop(), out_dir)
    save("golden-ward-loop", golden_ward_loop(), out_dir)
    save("thermos-pour", thermos_pour(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
