"""Project music bed and custom mountain-railway SFX for Rel Kereta Bergigi Ambarawa-Bedono (The Architales).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def bed(seconds=43.0):
    """Editorial architectural-synth bed matched to calibrated Rel Kereta Bergigi Ambarawa-Bedono beats."""
    x = t(seconds)
    out = np.zeros_like(x)
    chords = [
        (0.0, 4.83, [261.63, 329.63, 392.00], 0.16),               # S01 Hook (C major)
        (4.83, 15.00, [196.00, 293.66, 392.00], 0.16),             # S02 Ambarawa-Bedono 1905 (G)
        (15.00, 22.00, [220.00, 261.63, 329.63], 0.15),            # S03 Ancaman roda selip (Am)
        (22.00, 32.47, [174.61, 220.00, 261.63, 329.63], 0.21),    # S04 Rahasia Riggenbach & B25 (Fmaj7)
        (32.47, seconds, [261.63, 329.63, 392.00, 523.25], 0.24),  # S05 Warisan >120 tahun (Cadd9)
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


def steam_chug_loop(seconds=5.5):
    """Rhythmic slow climbing chug of the B25 steam locomotive on a 6.5% grade."""
    seed("steam-chug-loop")
    x = t(seconds)
    pulse = np.maximum(0.0, np.sin(2 * np.pi * 2.2 * x)) ** 2.4
    steam = lowpass(noise(seconds), 0.19) * (0.32 + 0.68 * pulse)
    boiler = np.sin(2 * np.pi * 68.0 * x) * 0.14
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.4, 1.0)
    return lowpass((steam + boiler) * env, 0.24) * 0.94


def steam_hiss_climb(seconds=1.8):
    """Pressurized cylinder steam release as the 31-ton locomotive climbs."""
    seed("steam-hiss-climb")
    x = t(seconds)
    hiss = lowpass(noise(seconds), 0.26) - lowpass(noise(seconds), 0.05) * 0.45
    env = np.minimum(x / 0.08, 1.0) * np.exp(-1.9 * x)
    return hiss * env * 0.92


def slope_wind_rise(seconds=2.4):
    """Mountain valley breeze rising along the +474 to +711 mdpl incline."""
    seed("slope-wind-rise")
    x = t(seconds)
    breeze = lowpass(noise(seconds), 0.11) * (0.65 + 0.35 * np.sin(2 * np.pi * 0.45 * x))
    tone = np.sin(2 * np.pi * (170 + 75 * (x / seconds)) * x) * 0.11
    env = np.sin(np.pi * x / seconds) ** 1.0
    return lowpass((breeze + tone) * env, 0.18) * 0.88


def mountain_fog_wind_loop(seconds=5.5):
    """Cold overcast ridge wind over the steep slip-test railway grade."""
    seed("mountain-fog-wind-loop")
    x = t(seconds)
    wind = lowpass(noise(seconds), 0.10) * (0.70 + 0.30 * np.sin(2 * np.pi * 0.35 * x))
    low = np.sin(2 * np.pi * 82.0 * x) * 0.10
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.4, 1.0)
    return lowpass((wind + low) * env, 0.16) * 0.90


def wheel_spin_screech(seconds=1.8):
    """Metallic spinning wheel screech on slick steel rails without a rack."""
    seed("wheel-spin-screech")
    x = t(seconds)
    s1 = np.sin(2 * np.pi * (740 + 180 * np.sin(2 * np.pi * 3.5 * x)) * x) * 0.24
    s2 = np.sin(2 * np.pi * 1120.0 * x) * 0.14
    grit = lowpass(noise(seconds), 0.28) * 0.45
    env = np.sin(np.pi * x / seconds) ** 0.75
    return lowpass((s1 + s2 + grit) * env, 0.30) * 0.88


def piston_steam_drive(seconds=2.2):
    """Two dedicated steam cylinders pumping the underbody pinion gear."""
    seed("piston-steam-drive")
    x = t(seconds)
    beat = np.maximum(0.0, np.sin(2 * np.pi * 3.0 * x)) ** 3.0
    piston = np.sin(2 * np.pi * (96 + 38 * (x / seconds)) * x) * (0.30 + 0.32 * beat)
    puff = lowpass(noise(seconds), 0.20) * (0.35 + 0.55 * beat)
    env = np.sin(np.pi * x / seconds) ** 0.85
    return lowpass((piston + puff) * env, 0.25) * 0.94


def mech_brake_hold(seconds=1.8):
    """Controlled mechanical rack braking hum keeping descent around 10 km/h."""
    seed("mech-brake-hold")
    x = t(seconds)
    ticks = np.maximum(0.0, np.sin(2 * np.pi * 5.0 * x)) ** 6.0
    hold = np.sin(2 * np.pi * 148.0 * x) * 0.28 + ticks * 0.32 * np.sin(2 * np.pi * 420.0 * x)
    steam = lowpass(noise(seconds), 0.16) * 0.32
    env = np.minimum(x / 0.08, 1.0) * np.minimum((seconds - x) / 0.35, 1.0)
    return lowpass((hold + steam) * env, 0.26) * 0.90


def heritage_train_loop(seconds=6.0):
    """Gentle golden-hour heritage steam train glide at the mountain platform."""
    seed("heritage-train-loop")
    x = t(seconds)
    pulse = np.maximum(0.0, np.sin(2 * np.pi * 1.6 * x)) ** 2.2
    air = lowpass(noise(seconds), 0.12) * (0.38 + 0.35 * pulse)
    warm = np.sin(2 * np.pi * 196.0 * x) * 0.07
    env = np.minimum(x / 0.4, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return lowpass((air + warm) * env, 0.20) * 0.88


def whistle_warm_chime(seconds=1.6):
    """Short warm heritage steam whistle chord echoing across the Ambarawa hills."""
    x = t(seconds)
    sig = (
        np.sin(2 * np.pi * 440.00 * x)
        + 0.72 * np.sin(2 * np.pi * 554.37 * x)
        + 0.52 * np.sin(2 * np.pi * 659.25 * x)
        + 0.25 * np.sin(2 * np.pi * 880.00 * x)
    ) / 2.49
    env = np.minimum(x / 0.06, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return lowpass(sig * env, 0.28) * 0.76


def warm_swell(seconds=1.8):
    """Warm golden twilight chord swell for light-leak and mountain payoff."""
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
    save("steam-chug-loop", steam_chug_loop(), out_dir)
    save("steam-hiss-climb", steam_hiss_climb(), out_dir)
    save("slope-wind-rise", slope_wind_rise(), out_dir)
    save("mountain-fog-wind-loop", mountain_fog_wind_loop(), out_dir)
    save("wheel-spin-screech", wheel_spin_screech(), out_dir)
    save("piston-steam-drive", piston_steam_drive(), out_dir)
    save("mech-brake-hold", mech_brake_hold(), out_dir)
    save("heritage-train-loop", heritage_train_loop(), out_dir)
    save("whistle-warm-chime", whistle_warm_chime(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
