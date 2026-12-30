"""Project music bed and custom waterway/ship SFX for Jembatan Air Magdeburg (The Architales).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def bed(seconds=48.0):
    """Editorial architectural-synth bed matched to Jembatan Air Magdeburg measured beats."""
    x = t(seconds)
    out = np.zeros_like(x)
    chords = [
        (0.0, 5.77, [261.63, 329.63, 392.00], 0.16),               # S01 Hook (C major)
        (5.77, 14.60, [196.00, 293.66, 392.00], 0.16),             # S02 Magdeburg 2003 scale (G)
        (14.60, 23.40, [220.00, 261.63, 329.63], 0.15),            # S03 Shallow Elbe & load question (Am)
        (23.40, 36.57, [174.61, 220.00, 261.63, 329.63], 0.21),    # S04 Archimedes basin & trough (Fmaj7)
        (36.57, seconds, [261.63, 329.63, 392.00, 523.25], 0.24),  # S05 Two German canals payoff (Cadd9)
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


def river_ambience_loop(seconds=5.5):
    """Gentle River Elbe current and open valley breeze beneath the water bridge."""
    seed("river-ambience-loop")
    x = t(seconds)
    flow = lowpass(noise(seconds), 0.12) * (0.72 + 0.28 * np.sin(2 * np.pi * 0.38 * x))
    breeze = lowpass(noise(seconds), 0.06) * 0.35
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.4, 1.0)
    return (flow + breeze) * env * 0.90


def ship_horn_soft(seconds=2.2):
    """Distant warm cargo barge horn as the vessel glides across the water bridge."""
    seed("ship-horn-soft")
    x = t(seconds)
    horn = (
        0.58 * np.sin(2 * np.pi * 116.5 * x)
        + 0.32 * np.sin(2 * np.pi * 174.6 * x)
        + 0.18 * np.sin(2 * np.pi * 233.1 * x)
    )
    air = lowpass(noise(seconds), 0.14) * 0.18
    env = np.minimum(x / 0.18, 1.0) * np.minimum((seconds - x) / 0.55, 1.0)
    return lowpass((horn + air) * env, 0.22) * 0.88


def shallow_river_loop(seconds=5.0):
    """Overcast wind and shallow riverbed trickle along the 12 km detour."""
    seed("shallow-river-loop")
    x = t(seconds)
    trickle = lowpass(noise(seconds), 0.16) * (0.65 + 0.35 * np.sin(2 * np.pi * 0.65 * x))
    wind = np.sin(2 * np.pi * 72.0 * x) * 0.12
    env = np.minimum(x / 0.3, 1.0) * np.minimum((seconds - x) / 0.35, 1.0)
    return lowpass((trickle + wind) * env, 0.21) * 0.92


def hull_scrape_low(seconds=1.8):
    """Low hollow hull drag as a cargo barge slows over shallow sandbars."""
    seed("hull-scrape-low")
    x = t(seconds)
    drag = np.sin(2 * np.pi * (82 - 18 * (x / seconds)) * x) * 0.52
    grit = lowpass(noise(seconds), 0.17) * 0.58
    env = np.sin(np.pi * x / seconds) ** 0.9
    return lowpass((drag + grit) * env, 0.22) * 0.92


def load_tension_thud(seconds=1.6):
    """Heavy low concrete-pier weight thud on the '? Ton' load question."""
    seed("load-tension-thud")
    x = t(seconds)
    sub = np.sin(2 * np.pi * (74 - 28 * (x / seconds)) * x) * 0.74
    body = lowpass(noise(seconds), 0.16) * 0.66
    env = np.minimum(x / 0.03, 1.0) * np.exp(-2.8 * x)
    return lowpass((sub + body) * env, 0.24) * 1.0


def water_displace_flow(seconds=2.2):
    """Smooth fluid displacement whoosh as canal water flows out equally to the hull weight."""
    seed("water-displace-flow")
    x = t(seconds)
    flow = lowpass(noise(seconds), 0.19) * (0.70 + 0.30 * np.sin(2 * np.pi * 2.4 * x))
    shimmer = np.sin(2 * np.pi * (180 + 45 * (x / seconds)) * x) * 0.22
    env = np.sin(np.pi * x / seconds) ** 0.85
    return lowpass((flow + shimmer) * env, 0.25) * 0.92


def canal_calm_loop(seconds=6.0):
    """Calm golden-hour waterway ambience over the connected German canals."""
    seed("canal-calm-loop")
    x = t(seconds)
    air = lowpass(noise(seconds), 0.07) * 0.50
    tone = np.sin(2 * np.pi * 196.0 * x) * 0.07
    env = np.minimum(x / 0.4, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (air + tone) * env * 0.90


def warm_swell(seconds=1.8):
    """Warm golden twilight chord swell for the S05 water bridge payoff."""
    x = t(seconds)
    chord = (
        np.sin(2 * np.pi * 261.63 * x)
        + 0.70 * np.sin(2 * np.pi * 329.63 * x)
        + 0.60 * np.sin(2 * np.pi * 392.00 * x)
        + 0.45 * np.sin(2 * np.pi * 523.25 * x)
    ) / 2.75
    env = np.sin(np.pi * x / seconds) ** 1.35
    return chord * env * 0.58


if __name__ == "__main__":
    out_dir = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
    save("bed", bed(), out_dir)
    save("river-ambience-loop", river_ambience_loop(), out_dir)
    save("ship-horn-soft", ship_horn_soft(), out_dir)
    save("shallow-river-loop", shallow_river_loop(), out_dir)
    save("hull-scrape-low", hull_scrape_low(), out_dir)
    save("load-tension-thud", load_tension_thud(), out_dir)
    save("water-displace-flow", water_displace_flow(), out_dir)
    save("canal-calm-loop", canal_calm_loop(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
