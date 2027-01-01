"""Project music bed and custom everyday SFX for Kotak Sol Sepatu Stasiun (Negeri Dongeng).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def bed(seconds=60.0):
    """Warm reflective bed: morning station sidewalk, stitching kindness, rainy tarp doubt, 10-year leap, golden kiosk."""
    x = t(seconds)
    out = np.zeros_like(x)
    chords = [
        (0.0, 12.8, [220.00, 261.63, 329.63], 0.15),           # S01 Morning station contrast (Am warm)
        (12.8, 27.5, [174.61, 220.00, 261.63, 329.63], 0.17),  # S02 06.00 cobbler kindness (Fmaj7 warm)
        (27.5, 35.0, [196.00, 233.08, 293.66], 0.13),          # S03 Rainy dusk doubt (Gm soft)
        (35.0, 42.0, [196.00, 246.94, 293.66], 0.15),          # S04 10-year leap & drizzle (G calm)
        (42.0, seconds, [261.63, 329.63, 392.00, 523.25], 0.23),  # S05 Golden kiosk payoff (C add8)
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
        gain = 0.10 if (27.0 <= k * beat <= 35.5) else 0.13
        p = pluck(notes[k % len(notes)], 0.48, 7.0) * gain
        end = min(len(out), pos + len(p))
        out[pos:end] += p[: end - pos]

    fade_in = np.minimum(x / 0.5, 1.0)
    fade_out = np.minimum((seconds - x) / 1.5, 1.0)
    return lowpass(out * fade_in * fade_out, 0.25) * 1.06


def station_morning_loop(seconds=6.0):
    """Quiet early morning commuter station sidewalk air with faint distant rail hum."""
    seed("station-morning-loop")
    x = t(seconds)
    air = lowpass(noise(seconds), 0.10) * 0.32
    hum = np.sin(2 * np.pi * 88.0 * x) * 0.03 + np.sin(2 * np.pi * 176.0 * x) * 0.015
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (air + hum) * env * 0.85


def tarp_workbench_loop(seconds=6.0):
    """Sheltered sidewalk ambience under a blue tarp with soft morning breeze."""
    seed("tarp-workbench-loop")
    x = t(seconds)
    breeze = lowpass(noise(seconds), 0.12) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.35 * x)) * 0.32
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return breeze * env * 0.84


def rain_tarp_loop(seconds=6.0):
    """Steady afternoon rain pattering on a blue plastic tarp with soft wet-street air."""
    seed("rain-tarp-loop")
    x = t(seconds)
    patter = (lowpass(noise(seconds), 0.36) - lowpass(noise(seconds), 0.11)) * 0.40
    low = lowpass(noise(seconds), 0.08) * 0.28
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (patter + low) * env * 0.86


def morning_drizzle_loop(seconds=6.0):
    """Light fading morning drizzle on wet station pavement."""
    seed("morning-drizzle-loop")
    x = t(seconds)
    patter = (lowpass(noise(seconds), 0.30) - lowpass(noise(seconds), 0.10)) * 0.30
    air = lowpass(noise(seconds), 0.09) * 0.26
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (patter + air) * env * 0.84


def golden_kiosk_loop(seconds=6.0):
    """Warm sunlit morning after rain outside the station with gentle birdsong."""
    seed("golden-kiosk-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.12) * 0.32
    for start, f0, f1 in [(0.7, 2400, 3100), (2.0, 2900, 2350), (3.5, 2500, 3180), (4.9, 2750, 2280)]:
        dur = 0.12
        i0 = int(start * SR)
        i1 = min(len(out), i0 + int(dur * SR))
        seg = np.arange(i1 - i0) / SR
        freq = f0 + (f1 - f0) * (seg / dur)
        chirp = np.sin(2 * np.pi * freq * seg) * np.sin(np.pi * seg / dur) ** 1.5
        out[i0:i1] += chirp * 0.15
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.86


def train_pass_distant(seconds=1.5):
    """Soft distant commuter train glide passing behind the station gate."""
    seed("train-pass-distant")
    x = t(seconds)
    body = lowpass(noise(seconds), 0.18) * 0.45 + np.sin(2 * np.pi * 105.0 * x) * 0.08
    pulse = 0.82 + 0.18 * np.sin(2 * np.pi * 5.5 * x)
    env = np.sin(np.pi * x / seconds) ** 1.4
    return body * pulse * env * 0.88


def umbrella_open(seconds=0.45):
    """Crisp cloth pop and latch click as an umbrella opens."""
    seed("umbrella-open")
    x = t(seconds)
    cloth = (lowpass(noise(seconds), 0.42) - lowpass(noise(seconds), 0.12)) * np.exp(-9.0 * x) * 0.52
    click = np.sin(2 * np.pi * 1420.0 * x) * np.exp(-32.0 * x) * 0.28
    return (cloth + click) * 0.90


def kiosk_keys(seconds=0.9):
    """Bright warm metallic jingle of brass kiosk keys handed over."""
    seed("kiosk-keys")
    x = t(seconds)
    out = np.zeros_like(x)
    for start, f1, f2 in [(0.02, 2650, 3980), (0.14, 2940, 4410), (0.29, 2480, 3720)]:
        i0 = int(start * SR)
        seg = np.arange(len(x) - i0) / SR
        ring = (np.sin(2 * np.pi * f1 * seg) * 0.55 + np.sin(2 * np.pi * f2 * seg) * 0.45) * np.exp(-11.0 * seg)
        out[i0:] += ring * 0.36
    return lowpass(out, 0.55) * 0.92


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
    save("station-morning-loop", station_morning_loop(), out_dir)
    save("tarp-workbench-loop", tarp_workbench_loop(), out_dir)
    save("rain-tarp-loop", rain_tarp_loop(), out_dir)
    save("morning-drizzle-loop", morning_drizzle_loop(), out_dir)
    save("golden-kiosk-loop", golden_kiosk_loop(), out_dir)
    save("train-pass-distant", train_pass_distant(), out_dir)
    save("umbrella-open", umbrella_open(), out_dir)
    save("kiosk-keys", kiosk_keys(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
