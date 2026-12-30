"""Project music bed and custom everyday SFX for Nasi Bungkus Karet Dua (Negeri Dongeng).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def bed(seconds=60.0):
    """Warm reflective bed: dawn warung opening, 04.00 kitchen routine, dim doubt night, golden glass-case lift."""
    x = t(seconds)
    out = np.zeros_like(x)
    chords = [
        (0.0, 12.0, [261.63, 329.63, 392.00], 0.16),          # S01 Hook (C major warm dawn)
        (12.0, 27.0, [174.61, 220.00, 261.63, 329.63], 0.17), # S02 Subuh & Meja (Fmaj7 warm)
        (27.0, 35.5, [220.00, 261.63, 329.63], 0.13),         # S03 Dapur Redup (Am soft)
        (35.5, 42.5, [196.00, 246.94, 293.66], 0.15),         # S04 Lompatan 15 Tahun (G calm)
        (42.5, seconds, [261.63, 329.63, 392.00, 523.25], 0.23), # S05 Payoff (C add8 golden warmth)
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
        gain = 0.10 if (26.5 <= k * beat <= 36.0) else 0.13
        p = pluck(notes[k % len(notes)], 0.48, 7.0) * gain
        end = min(len(out), pos + len(p))
        out[pos:end] += p[: end - pos]

    fade_in = np.minimum(x / 0.5, 1.0)
    fade_out = np.minimum((seconds - x) / 1.5, 1.0)
    return lowpass(out * fade_in * fade_out, 0.25) * 1.06


def dawn_warung_loop(seconds=6.0):
    """Gentle dawn kampung alley ambience outside Bu Marni's wooden warung."""
    seed("dawn-warung-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.11) * 0.36
    for start, f0, f1 in [(0.6, 2250, 2850), (1.8, 2650, 2150), (3.5, 2450, 3050), (4.9, 2350, 1950)]:
        dur = 0.12
        i0 = int(start * SR)
        i1 = min(len(out), i0 + int(dur * SR))
        seg = np.arange(i1 - i0) / SR
        freq = f0 + (f1 - f0) * (seg / dur)
        chirp = np.sin(2 * np.pi * freq * seg) * np.sin(np.pi * seg / dur) ** 1.5
        out[i0:i1] += chirp * 0.14
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.85


def kitchen_steam_loop(seconds=6.0):
    """Soft steaming rice pot hiss in a 04.00 dawn kitchen."""
    seed("kitchen-steam-loop")
    x = t(seconds)
    hiss = lowpass(noise(seconds), 0.38) - lowpass(noise(seconds), 0.10)
    mod = 0.72 + 0.28 * np.sin(2 * np.pi * 0.9 * x)
    bubble = lowpass(noise(seconds), 0.08) * 0.28
    out = hiss * mod * 0.45 + bubble
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.85


def night_kitchen_loop(seconds=6.0):
    """Quiet dim night kitchen air with subtle bulb hum and distant crickets."""
    seed("night-kitchen-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.06) * 0.36 + np.sin(2 * np.pi * 100.0 * x) * 0.07
    cricket = np.sin(2 * np.pi * 4120.0 * x) * (0.5 + 0.5 * np.sin(2 * np.pi * 16.0 * x))
    gate = (np.sin(2 * np.pi * 0.8 * x) > 0.3).astype(float)
    out += cricket * gate * 0.04
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.84


def quiet_dusk_loop(seconds=6.0):
    """Quiet dusk air outside an aging wooden warung."""
    seed("quiet-dusk-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.08) * 0.42 + np.sin(2 * np.pi * 98.0 * x) * 0.05
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.84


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


def door_creak(seconds=0.72):
    """Aged wooden warung door hinge creaking slowly shut."""
    seed("door-creak")
    x = t(seconds)
    freq = 185 + 70 * np.sin(2 * np.pi * 1.5 * x) + 32 * (x / seconds)
    sig = (np.sin(2 * np.pi * freq * x) + 0.36 * np.sin(3 * np.pi * freq * x)) * 0.46
    env = np.sin(np.pi * x / seconds) ** 1.35
    return lowpass(sig * env, 0.21) * 0.86


def footsteps_crowd(seconds=1.6):
    """Warm rhythmic footsteps of returning former regulars arriving in front of the warung."""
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
    save("dawn-warung-loop", dawn_warung_loop(), out_dir)
    save("kitchen-steam-loop", kitchen_steam_loop(), out_dir)
    save("night-kitchen-loop", night_kitchen_loop(), out_dir)
    save("quiet-dusk-loop", quiet_dusk_loop(), out_dir)
    save("morning-glow-loop", morning_glow_loop(), out_dir)
    save("door-creak", door_creak(), out_dir)
    save("footsteps-crowd", footsteps_crowd(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
