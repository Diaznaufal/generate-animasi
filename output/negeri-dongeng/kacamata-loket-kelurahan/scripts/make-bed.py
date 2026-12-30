"""Project music bed and custom everyday SFX for Kacamata Loket Kelurahan (Negeri Dongeng).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def bed(seconds=60.0):
    """Warm reflective bed: morning office hall, 07.00 routine, quiet dusk doubt, 15-year leap, golden new hall lift."""
    x = t(seconds)
    out = np.zeros_like(x)
    chords = [
        (0.0, 12.0, [261.63, 329.63, 392.00], 0.16),          # S01 Hook (C major bright morning hall)
        (12.0, 27.0, [174.61, 220.00, 261.63, 329.63], 0.17), # S02 Routine 07.00 & queue (Fmaj7 warm)
        (27.0, 35.0, [220.00, 261.63, 329.63], 0.13),         # S03 Empty dusk doubt (Am soft)
        (35.0, 42.0, [196.00, 246.94, 293.66], 0.15),         # S04 15-year leap & new hall entry (G calm)
        (42.0, seconds, [261.63, 329.63, 392.00, 523.25], 0.23), # S05 Payoff golden morning (C add8)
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
        gain = 0.10 if (26.5 <= k * beat <= 35.5) else 0.13
        p = pluck(notes[k % len(notes)], 0.48, 7.0) * gain
        end = min(len(out), pos + len(p))
        out[pos:end] += p[: end - pos]

    fade_in = np.minimum(x / 0.5, 1.0)
    fade_out = np.minimum((seconds - x) / 1.5, 1.0)
    return lowpass(out * fade_in * fade_out, 0.25) * 1.06


def office_morning_loop(seconds=6.0):
    """Calm morning air in a local kelurahan waiting hall with gentle paper rustle."""
    seed("office-morning-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.10) * 0.34 + np.sin(2 * np.pi * 110.0 * x) * 0.03
    for start in [0.7, 2.3, 4.1]:
        dur = 0.12
        i0 = int(start * SR)
        i1 = min(len(out), i0 + int(dur * SR))
        seg = np.arange(i1 - i0) / SR
        rustle = (lowpass(noise(dur), 0.42) - lowpass(noise(dur), 0.12))[: i1 - i0]
        out[i0:i1] += rustle * np.sin(np.pi * seg / dur) * 0.18
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.85


def office_queue_loop(seconds=6.0):
    """Soft ambient murmur of citizens waiting in line and turning forms."""
    seed("office-queue-loop")
    x = t(seconds)
    room = lowpass(noise(seconds), 0.14) * 0.38
    murmur = (lowpass(noise(seconds), 0.22) - lowpass(noise(seconds), 0.07)) * (0.65 + 0.35 * np.sin(2 * np.pi * 0.9 * x)) * 0.28
    out = room + murmur
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.86


def empty_dusk_loop(seconds=6.0):
    """Still empty office at dusk with faint distant clock ticks."""
    seed("empty-dusk-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.07) * 0.38 + np.sin(2 * np.pi * 92.0 * x) * 0.045
    for sec in range(1, 6):
        i0 = int(sec * SR)
        dur = 0.03
        i1 = min(len(out), i0 + int(dur * SR))
        seg = np.arange(i1 - i0) / SR
        tick = np.sin(2 * np.pi * 1450.0 * seg) * np.exp(-seg * 140.0) * 0.16
        out[i0:i1] += tick
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.84


def new_hall_loop(seconds=6.0):
    """Clean airy ambience in a renovated kelurahan service hall."""
    seed("new-hall-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.12) * 0.34 + np.sin(2 * np.pi * 128.0 * x) * 0.025
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.84


def golden_hall_loop(seconds=6.0):
    """Warm bright morning hall ambience with soft birdsong outside wide windows."""
    seed("golden-hall-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.12) * 0.35
    for start, f0, f1 in [(0.6, 2450, 3150), (1.9, 2950, 2380), (3.4, 2550, 3220), (4.8, 2800, 2300)]:
        dur = 0.12
        i0 = int(start * SR)
        i1 = min(len(out), i0 + int(dur * SR))
        seg = np.arange(i1 - i0) / SR
        freq = f0 + (f1 - f0) * (seg / dur)
        chirp = np.sin(2 * np.pi * freq * seg) * np.sin(np.pi * seg / dur) ** 1.5
        out[i0:i1] += chirp * 0.15
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.86


def photocopier_hum(seconds=1.1):
    """Gentle mechanical scan hum of a corner office photocopier."""
    seed("photocopier-hum")
    x = t(seconds)
    sweep = 165.0 + 45.0 * np.sin(2 * np.pi * 1.1 * x)
    motor = (np.sin(2 * np.pi * sweep * x) + 0.4 * np.sin(4 * np.pi * sweep * x)) * 0.28
    whir = (lowpass(noise(seconds), 0.26) - lowpass(noise(seconds), 0.08)) * 0.25
    env = np.minimum(x / 0.12, 1.0) * np.minimum((seconds - x) / 0.18, 1.0)
    return lowpass((motor + whir) * env, 0.28) * 0.9


def glass_box_clink(seconds=0.85):
    """Crisp delicate clink of a small glass reading-glasses case opening."""
    x = t(seconds)
    tone = (
        1.0 * np.sin(2 * np.pi * 1560.0 * x) * np.exp(-x * 11.0)
        + 0.55 * np.sin(2 * np.pi * 2780.0 * x) * np.exp(-x * 15.0)
        + 0.28 * np.sin(2 * np.pi * 4120.0 * x) * np.exp(-x * 20.0)
    )
    attack = np.minimum(x / 0.004, 1.0)
    fade_out = np.minimum((seconds - x) / 0.08, 1.0)
    return tone * attack * fade_out * 0.52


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
    save("office-morning-loop", office_morning_loop(), out_dir)
    save("office-queue-loop", office_queue_loop(), out_dir)
    save("empty-dusk-loop", empty_dusk_loop(), out_dir)
    save("new-hall-loop", new_hall_loop(), out_dir)
    save("golden-hall-loop", golden_hall_loop(), out_dir)
    save("photocopier-hum", photocopier_hum(), out_dir)
    save("glass-box-clink", glass_box_clink(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
