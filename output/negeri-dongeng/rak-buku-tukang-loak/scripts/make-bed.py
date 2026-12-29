"""Project music bed and custom everyday SFX for Rak Buku Tukang Loak (Negeri Dongeng).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def bed(seconds=60.0):
    """Warm reflective bed: kampung morning opening, gentle afternoon sorting, rainy doubt, golden Taman Baca lift."""
    x = t(seconds)
    out = np.zeros_like(x)
    chords = [
        (0.0, 11.8, [261.63, 329.63, 392.00], 0.16),          # S01 Hook (C major)
        (11.8, 25.5, [174.61, 220.00, 261.63, 329.63], 0.17), # S02 Rutinitas (Fmaj7 warm)
        (25.5, 34.0, [220.00, 261.63, 329.63], 0.13),         # S03 Malam Hujan (Am soft)
        (34.0, 41.8, [196.00, 246.94, 293.66], 0.15),         # S04 Lompatan 18 Tahun (G/Em calm)
        (41.8, seconds, [261.63, 329.63, 392.00, 523.25], 0.23), # S05 Payoff (C add8 golden warmth)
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
        gain = 0.10 if (25.0 <= k * beat <= 34.5) else 0.13
        p = pluck(notes[k % len(notes)], 0.48, 7.0) * gain
        end = min(len(out), pos + len(p))
        out[pos:end] += p[: end - pos]

    fade_in = np.minimum(x / 0.5, 1.0)
    fade_out = np.minimum((seconds - x) / 1.5, 1.0)
    return lowpass(out * fade_in * fade_out, 0.25) * 1.06


def alley_morning_loop(seconds=6.0):
    """Gentle kampung alley morning ambience with soft breeze and distant birds."""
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


def porch_afternoon_loop(seconds=6.0):
    """Warm quiet afternoon ambience on a kampung porch."""
    seed("porch-afternoon-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.09) * 0.44
    for start, f0, f1 in [(1.1, 2100, 2550), (3.7, 2350, 1950)]:
        dur = 0.11
        i0 = int(start * SR)
        i1 = min(len(out), i0 + int(dur * SR))
        seg = np.arange(i1 - i0) / SR
        freq = f0 + (f1 - f0) * (seg / dur)
        chirp = np.sin(2 * np.pi * freq * seg) * np.sin(np.pi * seg / dur) ** 1.5
        out[i0:i1] += chirp * 0.10
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.85


def quiet_dusk_loop(seconds=6.0):
    """Quiet aged porch dusk air with soft lamp hum and faint crickets."""
    seed("quiet-dusk-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.07) * 0.40 + np.sin(2 * np.pi * 100.0 * x) * 0.06
    cricket = np.sin(2 * np.pi * 4050.0 * x) * (0.5 + 0.5 * np.sin(2 * np.pi * 17.0 * x))
    gate = (np.sin(2 * np.pi * 0.85 * x) > 0.25).astype(float)
    out += cricket * gate * 0.04
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.85


def morning_glow_loop(seconds=6.0):
    """Bright golden kampung morning air with cheerful birds."""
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


def cart_creak(seconds=0.68):
    """Wooden scrap-collector handcart wheel creak."""
    seed("cart-creak")
    x = t(seconds)
    freq = 195 + 75 * np.sin(2 * np.pi * 1.6 * x) + 35 * (x / seconds)
    sig = (np.sin(2 * np.pi * freq * x) + 0.38 * np.sin(3 * np.pi * freq * x)) * 0.46
    env = np.sin(np.pi * x / seconds) ** 1.35
    return lowpass(sig * env, 0.22) * 0.86


def footsteps_crowd(seconds=1.6):
    """Warm rhythmic footsteps of returning former kampung kids walking down the alley."""
    seed("footsteps-crowd")
    x = t(seconds)
    out = np.zeros_like(x)
    hits = [0.06, 0.24, 0.39, 0.55, 0.72, 0.88, 1.04, 1.22, 1.38]
    for start in hits:
        dur = 0.08
        i0 = int(start * SR)
        i1 = min(len(out), i0 + int(dur * SR))
        seg = np.arange(i1 - i0) / SR
        thud = np.sin(2 * np.pi * 135.0 * seg) * np.exp(-seg * 36.0) * 0.55
        gravel = (lowpass(noise(dur), 0.35) - lowpass(noise(dur), 0.08))[: i1 - i0] * np.exp(-seg * 28.0) * 0.45
        out[i0:i1] += thud + gravel
    env = np.minimum(x / 0.12, 1.0) * np.minimum((seconds - x) / 0.25, 1.0)
    return out * env * 0.9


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
    save("porch-afternoon-loop", porch_afternoon_loop(), out_dir)
    save("quiet-dusk-loop", quiet_dusk_loop(), out_dir)
    save("morning-glow-loop", morning_glow_loop(), out_dir)
    save("cart-creak", cart_creak(), out_dir)
    save("footsteps-crowd", footsteps_crowd(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
