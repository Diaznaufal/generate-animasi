"""Project music bed and custom everyday SFX for Termos Merah Ibu Kos (Negeri Dongeng).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def bed(seconds=60.0):
    """Warm reflective bed: rainy night opening, cozy kitchen kindness, quiet doubt, golden Lebaran lift."""
    x = t(seconds)
    out = np.zeros_like(x)
    chords = [
        (0.0, 12.2, [220.00, 261.63, 329.63], 0.16),          # S01 Hook (Am7 warm night)
        (12.2, 27.5, [174.61, 220.00, 261.63, 329.63], 0.17), # S02 Rutinitas (Fmaj7 warm)
        (27.5, 36.2, [220.00, 261.63, 329.63], 0.13),         # S03 Keraguan (Am soft)
        (36.2, 42.8, [196.00, 246.94, 293.66], 0.15),         # S04 Lompatan (G calm morning)
        (42.8, seconds, [261.63, 329.63, 392.00, 523.25], 0.23),  # S05 Payoff (C add8 golden warmth)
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
        gain = 0.10 if (27.0 <= k * beat <= 36.5) else 0.13
        p = pluck(notes[k % len(notes)], 0.48, 7.0) * gain
        end = min(len(out), pos + len(p))
        out[pos:end] += p[: end - pos]

    fade_in = np.minimum(x / 0.5, 1.0)
    fade_out = np.minimum((seconds - x) / 1.5, 1.0)
    return lowpass(out * fade_in * fade_out, 0.25) * 1.06


def alley_rain_loop(seconds=6.0):
    """Light night drizzle in a quiet campus alley."""
    seed("alley-rain-loop")
    x = t(seconds)
    n = noise(seconds)
    drizzle = (lowpass(n, 0.20) - lowpass(n, 0.05)) * 0.42
    air = lowpass(n, 0.06) * 0.24
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (drizzle + air) * env * 0.85


def kitchen_warm_loop(seconds=6.0):
    """Cozy kitchen room tone with gentle simmering ginger tea."""
    seed("kitchen-warm-loop")
    x = t(seconds)
    n = noise(seconds)
    simmer = (lowpass(n, 0.26) - lowpass(n, 0.09)) * (0.28 + 0.08 * np.sin(2 * np.pi * 2.5 * x))
    warmth = np.sin(2 * np.pi * 110.0 * x) * 0.05
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (simmer + warmth) * env * 0.85


def night_rain_loop(seconds=6.0):
    """Steady rainy night outside the dim wooden kos terrace with faint bulb hum."""
    seed("night-rain-loop")
    x = t(seconds)
    n = noise(seconds)
    rain_bed = (lowpass(n, 0.25) - lowpass(n, 0.05)) * 0.50
    hum = np.sin(2 * np.pi * 100.0 * x) * 0.065
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (rain_bed + hum) * env * 0.85


def lebaran_morning_loop(seconds=6.0):
    """Bright golden Lebaran morning air with cheerful distant birds."""
    seed("lebaran-morning-loop")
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


def keycard_beep(seconds=0.35):
    """Clean short double electronic card-reader beep."""
    x = t(seconds)
    out = np.zeros_like(x)
    for start, freq in [(0.02, 1760.0), (0.14, 2217.46)]:
        dur = 0.08
        i0 = int(start * SR)
        i1 = min(len(out), i0 + int(dur * SR))
        seg = np.arange(i1 - i0) / SR
        env = np.minimum(seg / 0.006, 1.0) * np.minimum((dur - seg) / 0.015, 1.0)
        out[i0:i1] += np.sin(2 * np.pi * freq * seg) * env * 0.55
    return out * 0.85


def kettle_pour(seconds=0.95):
    """Warm pouring ginger tea into a thermos with gentle rising resonance."""
    seed("kettle-pour")
    x = t(seconds)
    n = noise(seconds)
    stream = (lowpass(n, 0.32) - lowpass(n, 0.08)) * 0.55
    pitch = 420.0 + 340.0 * (x / seconds)
    fill = np.sin(2 * np.pi * pitch * x) * 0.14 + np.sin(2 * np.pi * pitch * 1.5 * x) * 0.07
    env = np.minimum(x / 0.10, 1.0) * np.minimum((seconds - x) / 0.16, 1.0)
    return (stream + fill) * env * 0.90


def thermos_clink(seconds=0.45):
    """Soft metallic thermos base placed onto a wooden bench."""
    x = t(seconds)
    wood = np.sin(2 * np.pi * 145.0 * x) * np.exp(-x * 26.0) * 0.55
    metal = (np.sin(2 * np.pi * 1180.0 * x) + 0.5 * np.sin(2 * np.pi * 2360.0 * x)) * np.exp(-x * 18.0) * 0.32
    return (wood + metal) * 0.90


def padlock_clink(seconds=0.45):
    """Crisp brass padlock clink on a locked kos door."""
    x = t(seconds)
    out = np.zeros_like(x)
    for start, gain in [(0.02, 0.65), (0.15, 0.45)]:
        dur = 0.16
        i0 = int(start * SR)
        i1 = min(len(out), i0 + int(dur * SR))
        seg = np.arange(i1 - i0) / SR
        ring = (
            np.sin(2 * np.pi * 2450.0 * seg) * 0.5
            + np.sin(2 * np.pi * 3920.0 * seg) * 0.35
            + np.sin(2 * np.pi * 5100.0 * seg) * 0.2
        ) * np.exp(-seg * 28.0)
        out[i0:i1] += ring * gain
    return out * 0.90


def door_creak(seconds=0.65):
    """Gentle wooden kos room door opening."""
    x = t(seconds)
    freq = 215 + 90 * np.sin(2 * np.pi * 1.4 * x) + 45 * (x / seconds)
    sig = (np.sin(2 * np.pi * freq * x) + 0.4 * np.sin(4 * np.pi * freq * x)) * 0.45
    env = np.sin(np.pi * x / seconds) ** 1.4
    return lowpass(sig * env, 0.22) * 0.85


def warm_swell(seconds=1.8):
    """Warm golden Lebaran morning payoff chord swell."""
    x = t(seconds)
    chord = (
        np.sin(2 * np.pi * 261.63 * x)
        + 0.7 * np.sin(2 * np.pi * 329.63 * x)
        + 0.6 * np.sin(2 * np.pi * 392.00 * x)
        + 0.45 * np.sin(2 * np.pi * 523.25 * x)
    ) / 2.75
    env = np.sin(np.pi * x / seconds) ** 1.5
    return lowpass(chord * env, 0.28) * 0.90


def main():
    save("bed", bed(60.0))
    save("alley-rain-loop", alley_rain_loop(6.0))
    save("kitchen-warm-loop", kitchen_warm_loop(6.0))
    save("night-rain-loop", night_rain_loop(6.0))
    save("lebaran-morning-loop", lebaran_morning_loop(6.0))
    save("keycard-beep", keycard_beep(0.35))
    save("kettle-pour", kettle_pour(0.95))
    save("thermos-clink", thermos_clink(0.45))
    save("padlock-clink", padlock_clink(0.45))
    save("door-creak", door_creak(0.65))
    save("warm-swell", warm_swell(1.8))
    print("Generated bed.mp3 and 10 custom SFX files in public/sfx")


if __name__ == "__main__":
    main()
