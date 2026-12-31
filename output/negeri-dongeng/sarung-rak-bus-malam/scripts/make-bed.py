"""Project music bed and custom everyday SFX for Sarung Rak Bus Malam (Negeri Dongeng).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def bed(seconds=60.0):
    """Warm reflective bed: night terminal, rainy bus kindness, dawn doubt, 15-year leap, golden front seat."""
    x = t(seconds)
    out = np.zeros_like(x)
    chords = [
        (0.0, 13.5, [220.00, 261.63, 329.63], 0.15),           # S01 Night terminal (Am warm)
        (13.5, 29.0, [174.61, 220.00, 261.63, 329.63], 0.17),  # S02 22.00 bus rain kindness (Fmaj7 warm)
        (29.0, 37.0, [196.00, 233.08, 293.66], 0.13),          # S03 Dawn drizzle doubt (Gm soft)
        (37.0, 44.0, [196.00, 246.94, 293.66], 0.15),          # S04 15-year leap & morning terminal (G calm)
        (44.0, seconds, [261.63, 329.63, 392.00, 523.25], 0.23),  # S05 Golden morning payoff (C add8)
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
        gain = 0.10 if (28.5 <= k * beat <= 37.5) else 0.13
        p = pluck(notes[k % len(notes)], 0.48, 7.0) * gain
        end = min(len(out), pos + len(p))
        out[pos:end] += p[: end - pos]

    fade_in = np.minimum(x / 0.5, 1.0)
    fade_out = np.minimum((seconds - x) / 1.5, 1.0)
    return lowpass(out * fade_in * fade_out, 0.25) * 1.06


def terminal_night_loop(seconds=6.0):
    """Quiet night intercity bus terminal air with faint distant idling diesel hum."""
    seed("terminal-night-loop")
    x = t(seconds)
    air = lowpass(noise(seconds), 0.09) * 0.34
    idle = (np.sin(2 * np.pi * 62.0 * x) * 0.045 + np.sin(2 * np.pi * 124.0 * x) * 0.022)
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (air + idle) * env * 0.85


def bus_rain_loop(seconds=6.0):
    """Moving night economy bus cabin hum with steady rain on windows and soft door breeze."""
    seed("bus-rain-loop")
    x = t(seconds)
    cabin = lowpass(noise(seconds), 0.11) * 0.34 + np.sin(2 * np.pi * 76.0 * x) * 0.04
    rain_hiss = (lowpass(noise(seconds), 0.28) - lowpass(noise(seconds), 0.08)) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.45 * x)) * 0.28
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (cabin + rain_hiss) * env * 0.85


def dawn_drizzle_loop(seconds=6.0):
    """Soft pre-dawn drizzle pattering lightly on a parked bus roof and window glass."""
    seed("dawn-drizzle-loop")
    x = t(seconds)
    patter = (lowpass(noise(seconds), 0.34) - lowpass(noise(seconds), 0.11)) * 0.38
    low = lowpass(noise(seconds), 0.08) * 0.26
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (patter + low) * env * 0.86


def morning_terminal_loop(seconds=6.0):
    """Calm, clean early morning air at a bright bus terminal."""
    seed("morning-terminal-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.10) * 0.32 + np.sin(2 * np.pi * 118.0 * x) * 0.02
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.84


def golden_cabin_loop(seconds=6.0):
    """Warm sunlit morning bus cabin ambience with gentle morning birdsong outside."""
    seed("golden-cabin-loop")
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


def air_brake_hiss(seconds=0.85):
    """Gentle pneumatic bus air-brake release hiss at the terminal."""
    seed("air-brake-hiss")
    x = t(seconds)
    hiss = (lowpass(noise(seconds), 0.46) - lowpass(noise(seconds), 0.16)) * 0.46
    env = np.minimum(x / 0.05, 1.0) * np.exp(-3.4 * x)
    return lowpass(hiss * env, 0.42) * 0.90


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
    save("terminal-night-loop", terminal_night_loop(), out_dir)
    save("bus-rain-loop", bus_rain_loop(), out_dir)
    save("dawn-drizzle-loop", dawn_drizzle_loop(), out_dir)
    save("morning-terminal-loop", morning_terminal_loop(), out_dir)
    save("golden-cabin-loop", golden_cabin_loop(), out_dir)
    save("air-brake-hiss", air_brake_hiss(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
