"""Project music bed and custom architectural SFX for Kubah Pantheon Roma (The Architales).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def bed(seconds=62.0):
    """Editorial acoustic-synth bed: warm Roman opening, tense rain dip (~17s), analytical lift (~25s), gold payoff (~42s)."""
    x = t(seconds)
    out = np.zeros_like(x)
    chords = [
        (0.0, 6.8, [261.63, 329.63, 392.00], 0.16),       # S01 Hook (C major)
        (6.8, 17.5, [196.00, 293.66, 392.00], 0.16),      # S02 Lokasi & Skala (G)
        (17.5, 25.8, [220.00, 261.63, 329.63], 0.15),     # S03 Ancaman (Am tension)
        (25.8, 42.8, [174.61, 220.00, 261.63, 329.63], 0.21),  # S04 Rahasia lift (Fmaj7)
        (42.8, seconds, [261.63, 329.63, 392.00, 523.25], 0.24),  # S05 Warisan gold payoff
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


def rotunda_air_loop(seconds=6.5):
    """Quiet cavernous marble hall room tone with gentle oculus air."""
    seed("rotunda-air-loop")
    x = t(seconds)
    n = noise(seconds)
    air = lowpass(n, 0.065) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.28 * x))
    hum = np.sin(2 * np.pi * 110.0 * x) * 0.06
    env = np.minimum(x / 0.4, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (air + hum) * env * 1.05


def rain_storm_loop(seconds=6.0):
    """Distant storm wind and rain echo inside the rotunda for S03."""
    seed("rain-storm-loop")
    x = t(seconds)
    n = lowpass(noise(seconds), 0.14)
    rumble = np.sin(2 * np.pi * (95 + 14 * np.sin(2 * np.pi * 0.4 * x)) * x) * 0.15
    env = np.minimum(x / 0.3, 1.0) * np.minimum((seconds - x) / 0.4, 1.0)
    return (n * 1.05 + rumble) * env * 0.95


def wind_gust(seconds=1.1):
    """Sharp gust of storm air sweeping through the oculus."""
    seed("wind-gust")
    x = t(seconds)
    n = lowpass(noise(seconds), 0.22)
    env = np.sin(np.pi * x / seconds) ** 1.6
    return n * env * 1.1


def ring_chime(seconds=1.4):
    """Resonant harmonic lock chime when the brick compression ring stabilizes the oculus."""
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
    """Warm golden sunset chord swell for the S05 payoff."""
    x = t(seconds)
    chord = (
        np.sin(2 * np.pi * 261.63 * x)
        + 0.7 * np.sin(2 * np.pi * 329.63 * x)
        + 0.6 * np.sin(2 * np.pi * 392.00 * x)
        + 0.45 * np.sin(2 * np.pi * 523.25 * x)
    ) / 2.75
    env = np.sin(np.pi * x / seconds) ** 1.35
    return chord * env * 0.58


def rome_dusk_loop(seconds=6.0):
    """Subtle warm Roman dusk ambiance with distant birds."""
    seed("rome-dusk-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.06) * 0.38
    for start, f0, f1 in [(0.8, 2200, 2800), (1.3, 2600, 2100), (3.1, 2400, 3000), (4.5, 2300, 1950)]:
        dur = 0.14
        i0 = int(start * SR)
        i1 = min(len(out), i0 + int(dur * SR))
        seg = np.arange(i1 - i0) / SR
        freq = f0 + (f1 - f0) * (seg / dur)
        chirp = np.sin(2 * np.pi * freq * seg) * np.sin(np.pi * seg / dur) ** 1.5
        out[i0:i1] += chirp * 0.17
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.9


if __name__ == "__main__":
    out_dir = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
    save("bed", bed(), out_dir)
    save("rotunda-air-loop", rotunda_air_loop(), out_dir)
    save("rain-storm-loop", rain_storm_loop(), out_dir)
    save("wind-gust", wind_gust(), out_dir)
    save("ring-chime", ring_chime(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    save("rome-dusk-loop", rome_dusk_loop(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
