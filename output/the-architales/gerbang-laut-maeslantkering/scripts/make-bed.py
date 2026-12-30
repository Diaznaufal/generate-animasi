"""Project music bed and custom maritime/hydraulic SFX for Gerbang Laut Maeslantkering (The Architales).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def bed(seconds=60.0):
    """Editorial maritime-synth bed matched to Gerbang Laut Maeslantkering beats."""
    x = t(seconds)
    out = np.zeros_like(x)
    chords = [
        (0.0, 7.6, [261.63, 329.63, 392.00], 0.16),               # S01 Hook (C major)
        (7.6, 18.6, [196.00, 293.66, 392.00], 0.16),              # S02 Hoek van Holland 1997 (G)
        (18.6, 27.6, [220.00, 261.63, 329.63], 0.15),             # S03 Badai 1953 & blokade (Am)
        (27.6, 42.6, [174.61, 220.00, 261.63, 329.63], 0.21),     # S04 Botol, BOS & engsel bola (Fmaj7)
        (42.6, seconds, [261.63, 329.63, 392.00, 523.25], 0.24),  # S05 Badai Pia 2023 payoff (Cadd9)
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


def harbor_wind_loop(seconds=5.0):
    """Coastal North Sea breeze over Rotterdam harbor canal."""
    seed("harbor-wind-loop")
    x = t(seconds)
    breeze = lowpass(noise(seconds), 0.10) * (0.65 + 0.35 * np.sin(2 * np.pi * 0.36 * x))
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.4, 1.0)
    return breeze * env * 0.95


def gate_swing_hum(seconds=2.2):
    """Low mechanical steel hum as the 210m floating barrier arms swing across the canal."""
    seed("gate-swing-hum")
    x = t(seconds)
    hum = np.sin(2 * np.pi * (82 + 12 * (x / seconds)) * x) * 0.42
    wash = lowpass(noise(seconds), 0.14) * 0.68
    env = np.sin(np.pi * x / seconds) ** 0.9
    return lowpass((hum + wash) * env, 0.22) * 0.92


def wave_crash_dike(seconds=2.0):
    """North Sea storm wave crashing against coastal dike."""
    seed("wave-crash-dike")
    x = t(seconds)
    surf = lowpass(noise(seconds), 0.22) * 0.92
    sub = np.sin(2 * np.pi * (58 - 18 * (x / seconds)) * x) * 0.45
    env = np.minimum(x / 0.18, 1.0) * np.exp(-1.7 * x)
    return lowpass((surf + sub) * env, 0.26) * 0.98


def thunder_distant(seconds=2.4):
    """Low rolling North Sea storm thunder."""
    seed("thunder-distant")
    x = t(seconds)
    rumble = lowpass(noise(seconds), 0.08) * (0.7 + 0.3 * np.sin(2 * np.pi * 1.4 * x))
    sub = np.sin(2 * np.pi * (46 - 10 * (x / seconds)) * x) * 0.5
    env = np.minimum(x / 0.12, 1.0) * np.exp(-1.35 * x)
    return lowpass((rumble + sub) * env, 0.16) * 1.0


def wall_slam_thud(seconds=1.6):
    """Heavy concrete dam wall slamming shut across the canal."""
    seed("wall-slam-thud")
    x = t(seconds)
    sub = np.sin(2 * np.pi * (74 - 28 * (x / seconds)) * x) * 0.7
    grit = lowpass(noise(seconds), 0.15) * 0.72
    env = np.minimum(x / 0.03, 1.0) * np.exp(-2.8 * x)
    return lowpass((sub + grit) * env, 0.24) * 1.0


def ballast_fill_rush(seconds=2.2):
    """Water rushing through intake valves into the hollow steel ballast chambers."""
    seed("ballast-fill-rush")
    x = t(seconds)
    rush = lowpass(noise(seconds), 0.20) * (0.75 + 0.25 * np.sin(2 * np.pi * 2.2 * x))
    low = np.sin(2 * np.pi * (95 - 25 * (x / seconds)) * x) * 0.25
    env = np.sin(np.pi * x / seconds) ** 0.85
    return lowpass((rush + low) * env, 0.25) * 0.94


def balljoint_lock_chime(seconds=1.6):
    """Solid resonant steel-harmonic chord when the 10m ball joint locks against storm thrust."""
    x = t(seconds)
    sig = (
        np.sin(2 * np.pi * 523.25 * x)
        + 0.65 * np.sin(2 * np.pi * 659.25 * x)
        + 0.50 * np.sin(2 * np.pi * 783.99 * x)
        + 0.35 * np.sin(2 * np.pi * 1046.5 * x)
    ) / 2.5
    env = np.minimum(x / 0.015, 1.0) * np.exp(-2.9 * x)
    return sig * env * 0.85


def warm_swell(seconds=1.8):
    """Warm golden morning light chord swell for the S05 payoff."""
    x = t(seconds)
    chord = (
        np.sin(2 * np.pi * 261.63 * x)
        + 0.70 * np.sin(2 * np.pi * 329.63 * x)
        + 0.60 * np.sin(2 * np.pi * 392.00 * x)
        + 0.45 * np.sin(2 * np.pi * 523.25 * x)
    ) / 2.75
    env = np.sin(np.pi * x / seconds) ** 1.35
    return chord * env * 0.58


def morning_harbor_loop(seconds=6.0):
    """Calm golden-hour harbor horizon ambiance."""
    seed("morning-harbor-loop")
    x = t(seconds)
    air = lowpass(noise(seconds), 0.06) * 0.48
    tone = np.sin(2 * np.pi * 196.0 * x) * 0.07
    env = np.minimum(x / 0.4, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (air + tone) * env * 0.9


if __name__ == "__main__":
    out_dir = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
    save("bed", bed(), out_dir)
    save("harbor-wind-loop", harbor_wind_loop(), out_dir)
    save("gate-swing-hum", gate_swing_hum(), out_dir)
    save("wave-crash-dike", wave_crash_dike(), out_dir)
    save("thunder-distant", thunder_distant(), out_dir)
    save("wall-slam-thud", wall_slam_thud(), out_dir)
    save("ballast-fill-rush", ballast_fill_rush(), out_dir)
    save("balljoint-lock-chime", balljoint_lock_chime(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    save("morning-harbor-loop", morning_harbor_loop(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
