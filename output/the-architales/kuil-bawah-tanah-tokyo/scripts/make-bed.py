"""Project music bed and custom subterranean flood-engineering SFX for Kuil Bawah Tanah Tokyo (The Architales).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def bed(seconds=60.0):
    """Editorial acoustic-synth bed matched to Kuil Bawah Tanah Tokyo beats."""
    x = t(seconds)
    out = np.zeros_like(x)
    chords = [
        (0.0, 6.6, [261.63, 329.63, 392.00], 0.16),              # S01 Hook (C major)
        (6.6, 18.7, [196.00, 293.66, 392.00], 0.16),             # S02 Lokasi & Skala (G)
        (18.7, 27.8, [220.00, 261.63, 329.63], 0.15),            # S03 Ancaman topan & uplift (Am)
        (27.8, 42.9, [174.61, 220.00, 261.63, 329.63], 0.21),    # S04 Rahasia alur & pemberat (Fmaj7)
        (42.9, seconds, [261.63, 329.63, 392.00, 523.25], 0.24), # S05 Warisan kunjungan emas (Cadd9)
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


def field_breeze_loop(seconds=4.5):
    """Open suburban Kasukabe soccer pitch breeze."""
    seed("field-breeze-loop")
    x = t(seconds)
    breeze = lowpass(noise(seconds), 0.085) * (0.65 + 0.35 * np.sin(2 * np.pi * 0.35 * x))
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.4, 1.0)
    return breeze * env * 0.95


def cavern_hum_loop(seconds=5.5):
    """Deep resonant concrete hall hum for the 59-pillar underground surge tank."""
    seed("cavern-hum-loop")
    x = t(seconds)
    air = lowpass(noise(seconds), 0.06) * 0.55
    hum = (
        np.sin(2 * np.pi * 72 * x) * 0.25
        + np.sin(2 * np.pi * 108 * x) * 0.14
    ) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.28 * x))
    env = np.minimum(x / 0.4, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (air + hum) * env * 0.95


def uplift_rumble(seconds=1.8):
    """Low groundwater hydraulic uplift rumble beneath an empty concrete tank."""
    seed("uplift-rumble")
    x = t(seconds)
    sub = np.sin(2 * np.pi * (58 + 14 * (x / seconds)) * x) * 0.55
    rumble = lowpass(noise(seconds), 0.12) * 0.85
    env = np.sin(np.pi * x / seconds) ** 1.1
    return lowpass((sub + rumble) * env, 0.22) * 1.0


def turbine_blast(seconds=2.2):
    """Heavy turbine pump surge discharging 200 tons/sec of water into the Edo River."""
    seed("turbine-blast")
    x = t(seconds)
    rush = lowpass(noise(seconds), 0.24) * 0.85
    whine = np.sin(2 * np.pi * (160 + 95 * np.minimum(x / 0.7, 1.0)) * x) * 0.22
    env = np.sin(np.pi * x / seconds) ** 0.85
    return lowpass((rush + whine) * env, 0.32) * 0.95


def ballast_chime(seconds=1.5):
    """Solid resonant harmonic lock when the 59 x 500-ton concrete pillars anchor the tank."""
    x = t(seconds)
    sig = (
        np.sin(2 * np.pi * 523.25 * x)
        + 0.65 * np.sin(2 * np.pi * 659.25 * x)
        + 0.50 * np.sin(2 * np.pi * 783.99 * x)
        + 0.35 * np.sin(2 * np.pi * 1046.5 * x)
    ) / 2.5
    env = np.minimum(x / 0.015, 1.0) * np.exp(-3.0 * x)
    return sig * env * 0.85


def warm_swell(seconds=1.8):
    """Warm golden light chord swell for the S05 payoff."""
    x = t(seconds)
    chord = (
        np.sin(2 * np.pi * 261.63 * x)
        + 0.70 * np.sin(2 * np.pi * 329.63 * x)
        + 0.60 * np.sin(2 * np.pi * 392.00 * x)
        + 0.45 * np.sin(2 * np.pi * 523.25 * x)
    ) / 2.75
    env = np.sin(np.pi * x / seconds) ** 1.35
    return chord * env * 0.58


def warm_hall_loop(seconds=6.0):
    """Calm dry underground hall air ambiance during educational tour visits."""
    seed("warm-hall-loop")
    x = t(seconds)
    air = lowpass(noise(seconds), 0.06) * 0.45
    tone = np.sin(2 * np.pi * 196.0 * x) * 0.07
    env = np.minimum(x / 0.4, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (air + tone) * env * 0.9


if __name__ == "__main__":
    out_dir = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
    save("bed", bed(), out_dir)
    save("field-breeze-loop", field_breeze_loop(), out_dir)
    save("cavern-hum-loop", cavern_hum_loop(), out_dir)
    save("uplift-rumble", uplift_rumble(), out_dir)
    save("turbine-blast", turbine_blast(), out_dir)
    save("ballast-chime", ballast_chime(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    save("warm-hall-loop", warm_hall_loop(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
