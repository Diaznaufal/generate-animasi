"""Project music bed and custom bridge SFX for Jembatan Ampera Palembang (The Architales).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def bed(seconds=21.0):
    """Warm editorial acoustic-synth bed: gentle pulse, lifts at turning point (~9s) and gold payoff (~14s)."""
    x = t(seconds)
    out = np.zeros_like(x)
    # Soft warm chord progression (C - G - Am - F, 4s per bar, gentle editorial feel)
    chords = [
        (0.0, 4.0, [261.63, 329.63, 392.00], 0.16),
        (4.0, 8.5, [196.00, 293.66, 392.00], 0.17),
        (8.5, 13.0, [220.00, 261.63, 329.63], 0.21),  # S03 turning point lift
        (13.0, 21.0, [174.61, 261.63, 349.23, 440.00], 0.24),  # S04 gold payoff lift
    ]
    for start, end, freqs, gain in chords:
        i0 = int(start * SR)
        i1 = min(len(out), int(end * SR))
        seg = np.arange(i1 - i0) / SR
        env = np.minimum(seg / 0.35, 1.0) * np.minimum((seg[-1] - seg) / 0.45, 1.0)
        pad = sum(np.sin(2 * np.pi * f * seg) for f in freqs) / len(freqs)
        out[i0:i1] += pad * env * gain

    # Gentle marimba-like plucks every 0.5s for forward momentum
    notes = [523.25, 392.00, 440.00, 392.00, 329.63, 392.00, 440.00, 523.25]
    beat = 0.5
    n_beats = int((seconds - 0.8) / beat)
    for k in range(n_beats):
        pos = int(k * beat * SR)
        p = pluck(notes[k % len(notes)], 0.45, 7.5) * 0.14
        end = min(len(out), pos + len(p))
        out[pos:end] += p[: end - pos]

    # Smooth fade in/out
    fade_in = np.minimum(x / 0.4, 1.0)
    fade_out = np.minimum((seconds - x) / 1.2, 1.0)
    return lowpass(out * fade_in * fade_out, 0.28) * 1.1


def river_loop(seconds=4.5):
    """Gentle Sungai Musi river water flow ambient."""
    seed("river-loop")
    x = t(seconds)
    n = noise(seconds)
    flow = lowpass(n, 0.09) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.45 * x))
    env = np.minimum(x / 0.3, 1.0) * np.minimum((seconds - x) / 0.4, 1.0)
    return flow * env * 1.2


def steel_lift(seconds=1.4):
    """Smooth mechanical winch & steel cable lift whir."""
    seed("steel-lift")
    x = t(seconds)
    hum = np.sin(2 * np.pi * (110 + 55 * x / seconds) * x) * 0.35
    gear = lowpass(noise(seconds), 0.18) * (0.6 + 0.4 * np.sin(2 * np.pi * 12 * x)) * 0.9
    env = np.minimum(x / 0.15, 1.0) * np.minimum((seconds - x) / 0.25, 1.0)
    return (hum + gear) * env * 0.85


def warm_swell(seconds=1.6):
    """Warm golden payoff chord swell."""
    x = t(seconds)
    chord = (
        np.sin(2 * np.pi * 261.63 * x)
        + 0.7 * np.sin(2 * np.pi * 329.63 * x)
        + 0.6 * np.sin(2 * np.pi * 392.00 * x)
        + 0.45 * np.sin(2 * np.pi * 523.25 * x)
    ) / 2.75
    env = np.sin(np.pi * x / seconds) ** 1.4
    return chord * env * 0.55


if __name__ == "__main__":
    out_dir = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
    save("bed", bed(), out_dir)
    save("river-loop", river_loop(), out_dir)
    save("steel-lift", steel_lift(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
