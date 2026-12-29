"""Project music bed and custom geotechnical SFX for Fondasi Cakar Ayam Prof. Sedyatmo (The Architales).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def bed(seconds=60.0):
    """Editorial acoustic-synth bed matched to Fondasi Cakar Ayam beats."""
    x = t(seconds)
    out = np.zeros_like(x)
    chords = [
        (0.0, 6.9, [261.63, 329.63, 392.00], 0.16),               # S01 Hook (C major)
        (6.9, 17.2, [196.00, 293.66, 392.00], 0.16),              # S02 Ancol 1961 (G)
        (17.2, 25.6, [220.00, 261.63, 329.63], 0.15),             # S03 Rawa lembek (Am)
        (25.6, 40.2, [174.61, 220.00, 261.63, 329.63], 0.21),     # S04 Akar kelapa & Cakar Ayam (Fmaj7)
        (40.2, seconds, [261.63, 329.63, 392.00, 523.25], 0.24),  # S05 Warisan Soetta & Tol Sedyatmo (Cadd9)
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


def runway_wind_loop(seconds=5.0):
    """Open airport runway breeze."""
    seed("runway-wind-loop")
    x = t(seconds)
    breeze = lowpass(noise(seconds), 0.09) * (0.68 + 0.32 * np.sin(2 * np.pi * 0.34 * x))
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.4, 1.0)
    return breeze * env * 0.95


def jet_pass(seconds=2.4):
    """Smooth widebody aircraft touchdown pass across the runway."""
    seed("jet-pass")
    x = t(seconds)
    rush = lowpass(noise(seconds), 0.22) * 0.85
    turbine = np.sin(2 * np.pi * (190 - 55 * (x / seconds)) * x) * 0.20
    env = np.sin(np.pi * x / seconds) ** 0.95
    return lowpass((rush + turbine) * env, 0.28) * 0.95


def swamp_breeze_loop(seconds=5.5):
    """Humid Ancol coastal swamp air with gentle low transmission hum."""
    seed("swamp-breeze-loop")
    x = t(seconds)
    air = lowpass(noise(seconds), 0.07) * 0.58
    hum = (np.sin(2 * np.pi * 100 * x) * 0.12 + np.sin(2 * np.pi * 150 * x) * 0.06)
    env = np.minimum(x / 0.4, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (air + hum) * env * 0.92


def mud_sink_rumble(seconds=1.8):
    """Heavy concrete footing sinking into soft swamp mud."""
    seed("mud-sink-rumble")
    x = t(seconds)
    sub = np.sin(2 * np.pi * (68 - 22 * (x / seconds)) * x) * 0.58
    mud = lowpass(noise(seconds), 0.13) * 0.82
    env = np.sin(np.pi * x / seconds) ** 1.05
    return lowpass((sub + mud) * env, 0.22) * 1.0


def palm_rustle(seconds=1.9):
    """Coastal breeze rustling coconut palm fronds."""
    seed("palm-rustle")
    x = t(seconds)
    rustle = lowpass(noise(seconds), 0.18) * (0.65 + 0.35 * np.sin(2 * np.pi * 1.8 * x))
    env = np.sin(np.pi * x / seconds) ** 1.1
    return rustle * env * 0.85


def passive_lock_chime(seconds=1.5):
    """Solid resonant harmonic lock when passive earth pressure locks the Cakar Ayam slab and pipes."""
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


def dusk_runway_loop(seconds=6.0):
    """Calm golden-hour airport horizon ambiance."""
    seed("dusk-runway-loop")
    x = t(seconds)
    air = lowpass(noise(seconds), 0.06) * 0.48
    tone = np.sin(2 * np.pi * 196.0 * x) * 0.07
    env = np.minimum(x / 0.4, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (air + tone) * env * 0.9


if __name__ == "__main__":
    out_dir = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
    save("bed", bed(), out_dir)
    save("runway-wind-loop", runway_wind_loop(), out_dir)
    save("jet-pass", jet_pass(), out_dir)
    save("swamp-breeze-loop", swamp_breeze_loop(), out_dir)
    save("mud-sink-rumble", mud_sink_rumble(), out_dir)
    save("palm-rustle", palm_rustle(), out_dir)
    save("passive-lock-chime", passive_lock_chime(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    save("dusk-runway-loop", dusk_runway_loop(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
