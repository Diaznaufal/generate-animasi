"""Project music bed and custom railway/valley SFX for Jembatan Cirahong (The Architales).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def bed(seconds=60.0):
    """Editorial acoustic-synth bed matched to Jembatan Cirahong beats (0-5.6s, 5.6-17.4s, 17.4-25.0s, 25.0-41.6s, 41.6s+)."""
    x = t(seconds)
    out = np.zeros_like(x)
    chords = [
        (0.0, 5.6, [261.63, 329.63, 392.00], 0.16),             # S01 Hook (C major)
        (5.6, 17.4, [196.00, 293.66, 392.00], 0.16),            # S02 Lokasi & Skala (G)
        (17.4, 25.0, [220.00, 261.63, 329.63], 0.15),           # S03 Ancaman jurang & getaran (Am)
        (25.0, 41.6, [174.61, 220.00, 261.63, 329.63], 0.21),   # S04 Rahasia rangka & busur (Fmaj7)
        (41.6, seconds, [261.63, 329.63, 392.00, 523.25], 0.24),# S05 Warisan senja emas (Cadd9)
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

    notes = [392.00, 440.00, 523.25, 392.00, 329.63, 392.00, 440.00, 523.25]
    beat = 0.5
    n_beats = int((seconds - 1.2) / beat)
    for k in range(n_beats):
        pos = int(k * beat * SR)
        p = pluck(notes[k % len(notes)], 0.40, 7.6) * 0.13
        end = min(len(out), pos + len(p))
        out[pos:end] += p[: end - pos]

    fade_in = np.minimum(x / 0.45, 1.0)
    fade_out = np.minimum((seconds - x) / 1.4, 1.0)
    return lowpass(out * fade_in * fade_out, 0.28) * 1.08


def valley_wind_loop(seconds=5.5):
    """Gentle tropical valley breeze with soft distant river flow across the Citanduy gorge."""
    seed("valley-wind-loop")
    x = t(seconds)
    n = noise(seconds)
    breeze = lowpass(n, 0.08) * (0.68 + 0.32 * np.sin(2 * np.pi * 0.32 * x))
    river = lowpass(noise(seconds), 0.13) * 0.25
    env = np.minimum(x / 0.4, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (breeze + river) * env * 1.0


def train_rumble(seconds=2.4):
    """Rhythmic railway steel-bridge pass overhead with low wheel rumble and rail joint ticks."""
    seed("train-rumble")
    x = t(seconds)
    rumble = lowpass(noise(seconds), 0.12) * 0.9
    bass = np.sin(2 * np.pi * (68 + 6 * np.sin(2 * np.pi * 1.8 * x)) * x) * 0.35
    out = rumble + bass
    for hit in [0.25, 0.42, 0.95, 1.12, 1.65, 1.82]:
        i0 = int(hit * SR)
        seg_len = int(0.06 * SR)
        i1 = min(len(out), i0 + seg_len)
        seg = np.arange(i1 - i0) / SR
        clack = np.sin(2 * np.pi * 240 * seg) * np.exp(-38 * seg) * 0.45
        out[i0:i1] += clack
    env = np.sin(np.pi * x / seconds) ** 0.9
    return lowpass(out * env, 0.26) * 0.95


def storm_valley_loop(seconds=6.5):
    """Dark wind howl and heavy bridge tension drone for S03."""
    seed("storm-valley-loop")
    x = t(seconds)
    n = lowpass(noise(seconds), 0.14)
    drone = np.sin(2 * np.pi * (86 + 10 * np.sin(2 * np.pi * 0.35 * x)) * x) * 0.18
    env = np.minimum(x / 0.3, 1.0) * np.minimum((seconds - x) / 0.4, 1.0)
    return (n * 1.0 + drone) * env * 0.95


def wind_gust(seconds=1.1):
    """Sharp valley wind gust sweeping past the steep cliffs."""
    seed("wind-gust")
    x = t(seconds)
    n = lowpass(noise(seconds), 0.22)
    env = np.sin(np.pi * x / seconds) ** 1.55
    return n * env * 1.1


def arch_chime(seconds=1.4):
    """Metallic resonant harmonic lock chime when the 1954 steel arch locks under the truss."""
    x = t(seconds)
    sig = (
        np.sin(2 * np.pi * 523.25 * x)
        + 0.65 * np.sin(2 * np.pi * 659.25 * x)
        + 0.50 * np.sin(2 * np.pi * 783.99 * x)
        + 0.35 * np.sin(2 * np.pi * 1046.5 * x)
    ) / 2.5
    env = np.minimum(x / 0.015, 1.0) * np.exp(-3.1 * x)
    return sig * env * 0.85


def warm_swell(seconds=1.8):
    """Warm golden sunset chord swell for the S05 payoff."""
    x = t(seconds)
    chord = (
        np.sin(2 * np.pi * 261.63 * x)
        + 0.70 * np.sin(2 * np.pi * 329.63 * x)
        + 0.60 * np.sin(2 * np.pi * 392.00 * x)
        + 0.45 * np.sin(2 * np.pi * 523.25 * x)
    ) / 2.75
    env = np.sin(np.pi * x / seconds) ** 1.35
    return chord * env * 0.58


def priangan_dusk_loop(seconds=6.0):
    """Subtle warm Priangan dusk ambiance with gentle river air and distant birds."""
    seed("priangan-dusk-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.065) * 0.40
    for start, f0, f1 in [(0.7, 2300, 2900), (1.2, 2650, 2150), (3.0, 2450, 3050), (4.6, 2250, 1900)]:
        dur = 0.14
        i0 = int(start * SR)
        i1 = min(len(out), i0 + int(dur * SR))
        seg = np.arange(i1 - i0) / SR
        freq = f0 + (f1 - f0) * (seg / dur)
        chirp = np.sin(2 * np.pi * freq * seg) * np.sin(np.pi * seg / dur) ** 1.5
        out[i0:i1] += chirp * 0.16
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.9


if __name__ == "__main__":
    out_dir = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
    save("bed", bed(), out_dir)
    save("valley-wind-loop", valley_wind_loop(), out_dir)
    save("train-rumble", train_rumble(), out_dir)
    save("storm-valley-loop", storm_valley_loop(), out_dir)
    save("wind-gust", wind_gust(), out_dir)
    save("arch-chime", arch_chime(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    save("priangan-dusk-loop", priangan_dusk_loop(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
