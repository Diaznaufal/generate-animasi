"""Project music bed and custom everyday SFX for Kemeja Kios Pangkas (Negeri Dongeng).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def bed(seconds=60.0):
    """Warm reflective bed: bright alley opening, steady ironing kindness, quiet night doubt, golden morning lift."""
    x = t(seconds)
    out = np.zeros_like(x)
    chords = [
        (0.0, 12.0, [261.63, 329.63, 392.00], 0.16),          # S01 Hook (C major)
        (12.0, 26.5, [174.61, 220.00, 261.63, 329.63], 0.17), # S02 Rutinitas (Fmaj7 warm)
        (26.5, 34.5, [220.00, 261.63, 329.63], 0.13),         # S03 Keraguan (Am soft)
        (34.5, 42.5, [196.00, 246.94, 293.66], 0.15),         # S04 Lompatan & Sewa (G/Em moody)
        (42.5, seconds, [261.63, 329.63, 392.00, 523.25], 0.23),  # S05 Payoff (C add8 golden warmth)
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

    notes = [392.00, 440.00, 523.25, 440.00, 392.00, 329.63, 392.00, 440.00]
    beat = 0.6
    n_beats = int((seconds - 1.2) / beat)
    for k in range(n_beats):
        pos = int(k * beat * SR)
        gain = 0.10 if (26.0 <= k * beat <= 35.0) else 0.13
        p = pluck(notes[k % len(notes)], 0.48, 7.0) * gain
        end = min(len(out), pos + len(p))
        out[pos:end] += p[: end - pos]

    fade_in = np.minimum(x / 0.5, 1.0)
    fade_out = np.minimum((seconds - x) / 1.5, 1.0)
    return lowpass(out * fade_in * fade_out, 0.25) * 1.06


def alley_morning_loop(seconds=6.0):
    """Gentle city alley morning ambience with soft breeze and distant birds."""
    seed("alley-morning-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.11) * 0.36
    for start, f0, f1 in [(0.7, 2300, 2900), (1.4, 2750, 2200), (3.4, 2500, 3100), (4.8, 2400, 2000)]:
        dur = 0.12
        i0 = int(start * SR)
        i1 = min(len(out), i0 + int(dur * SR))
        seg = np.arange(i1 - i0) / SR
        freq = f0 + (f1 - f0) * (seg / dur)
        chirp = np.sin(2 * np.pi * freq * seg) * np.sin(np.pi * seg / dur) ** 1.5
        out[i0:i1] += chirp * 0.15
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.85


def kiosk_warm_loop(seconds=6.0):
    """Quiet warm interior room tone of the wooden barbershop."""
    seed("kiosk-warm-loop")
    x = t(seconds)
    n = lowpass(noise(seconds), 0.08) * 0.55
    hum = np.sin(2 * np.pi * 100.0 * x) * 0.06
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (n + hum) * env * 0.85


def night_quiet_loop(seconds=6.0):
    """Quiet night inside the wooden kiosk with soft lamp hum and faint crickets."""
    seed("night-quiet-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.07) * 0.42 + np.sin(2 * np.pi * 100.0 * x) * 0.07
    cricket = np.sin(2 * np.pi * 4100.0 * x) * (0.5 + 0.5 * np.sin(2 * np.pi * 18.0 * x))
    gate = (np.sin(2 * np.pi * 0.9 * x) > 0.25).astype(float)
    out += cricket * gate * 0.045
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.85


def morning_glow_loop(seconds=6.0):
    """Bright golden morning air with cheerful distant chirps."""
    seed("morning-glow-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.13) * 0.38
    for start, f0, f1 in [(0.5, 2500, 3200), (1.1, 3000, 2400), (2.5, 2600, 3300), (3.8, 2850, 2300), (5.0, 2450, 3050)]:
        dur = 0.13
        i0 = int(start * SR)
        i1 = min(len(out), i0 + int(dur * SR))
        seg = np.arange(i1 - i0) / SR
        freq = f0 + (f1 - f0) * (seg / dur)
        chirp = np.sin(2 * np.pi * freq * seg) * np.sin(np.pi * seg / dur) ** 1.5
        out[i0:i1] += chirp * 0.18
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.88


def steam_hiss(seconds=0.75):
    """Soft iron steam hiss across freshly pressed cotton shirt."""
    seed("steam-hiss")
    x = t(seconds)
    n = noise(seconds)
    hiss = lowpass(n, 0.32) - lowpass(n, 0.06)
    env = np.minimum(x / 0.08, 1.0) * np.exp(-x * 3.4)
    return hiss * env * 0.92


def scissors_snip(seconds=0.45):
    """Two crisp metallic barber scissors snips."""
    seed("scissors-snip")
    x = t(seconds)
    out = np.zeros_like(x)
    for start in (0.04, 0.22):
        dur = 0.09
        i0 = int(start * SR)
        i1 = min(len(out), i0 + int(dur * SR))
        seg = np.arange(i1 - i0) / SR
        ring = np.sin(2 * np.pi * 3400.0 * seg) * 0.45 + np.sin(2 * np.pi * 5200.0 * seg) * 0.3
        scrape = (lowpass(noise(dur), 0.45) - lowpass(noise(dur), 0.12))[: i1 - i0] * 0.55
        env = np.exp(-seg * 42.0)
        out[i0:i1] += (ring + scrape) * env
    return out * 0.9


def door_creak(seconds=0.65):
    """Gentle wooden kiosk door pushed open."""
    x = t(seconds)
    freq = 215 + 90 * np.sin(2 * np.pi * 1.4 * x) + 45 * (x / seconds)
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
    save("alley-morning-loop", alley_morning_loop(), out_dir)
    save("kiosk-warm-loop", kiosk_warm_loop(), out_dir)
    save("night-quiet-loop", night_quiet_loop(), out_dir)
    save("morning-glow-loop", morning_glow_loop(), out_dir)
    save("steam-hiss", steam_hiss(), out_dir)
    save("scissors-snip", scissors_snip(), out_dir)
    save("door-creak", door_creak(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
