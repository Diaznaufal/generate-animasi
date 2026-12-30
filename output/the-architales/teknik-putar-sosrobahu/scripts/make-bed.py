"""Project music bed and custom urban/hydraulic SFX for Teknik Putar Sosrobahu (The Architales).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def bed(seconds=60.0):
    """Editorial architectural-synth bed matched to Teknik Putar Sosrobahu beats."""
    x = t(seconds)
    out = np.zeros_like(x)
    chords = [
        (0.0, 7.8, [261.63, 329.63, 392.00], 0.16),               # S01 Hook (C major)
        (7.8, 22.0, [196.00, 293.66, 392.00], 0.16),              # S02 Ahmad Yani 1988 (G)
        (22.0, 29.2, [220.00, 261.63, 329.63], 0.15),             # S03 Macet Tanjung Priok (Am)
        (29.2, 43.4, [174.61, 220.00, 261.63, 329.63], 0.21),     # S04 Piringan 80 cm & oli 78 kg/cm2 (Fmaj7)
        (43.4, seconds, [261.63, 329.63, 392.00, 523.25], 0.24),  # S05 Warisan Paten & Tol Layang (Cadd9)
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


def city_traffic_loop(seconds=5.0):
    """Steady Jakarta Bypass arterial traffic hum beneath the rotating pier head."""
    seed("city-traffic-loop")
    x = t(seconds)
    rumble = lowpass(noise(seconds), 0.11) * (0.72 + 0.28 * np.sin(2 * np.pi * 0.42 * x))
    engine = np.sin(2 * np.pi * 78.0 * x) * 0.12
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.4, 1.0)
    return (rumble + engine) * env * 0.92


def beam_rotate_hum(seconds=2.2):
    """Smooth low hydraulic steel glide as the 480-ton concrete beam rotates 90 degrees."""
    seed("beam-rotate-hum")
    x = t(seconds)
    hum = np.sin(2 * np.pi * (86 + 14 * (x / seconds)) * x) * 0.44
    oil = lowpass(noise(seconds), 0.15) * 0.62
    env = np.sin(np.pi * x / seconds) ** 0.9
    return lowpass((hum + oil) * env, 0.23) * 0.92


def floodlight_hum(seconds=2.0):
    """Warm site floodlight power-on buzz for the 27 July 1988 night rotation."""
    seed("floodlight-hum")
    x = t(seconds)
    buzz = (np.sin(2 * np.pi * 100.0 * x) + 0.45 * np.sin(2 * np.pi * 200.0 * x)) * 0.36
    air = lowpass(noise(seconds), 0.12) * 0.38
    env = np.minimum(x / 0.12, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return lowpass((buzz + air) * env, 0.22) * 0.85


def heavy_traffic_loop(seconds=5.0):
    """Congested container-truck corridor rumble heading toward Tanjung Priok."""
    seed("heavy-traffic-loop")
    x = t(seconds)
    rumble = lowpass(noise(seconds), 0.14) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.6 * x))
    diesel = np.sin(2 * np.pi * 64.0 * x) * 0.22
    env = np.minimum(x / 0.3, 1.0) * np.minimum((seconds - x) / 0.35, 1.0)
    return lowpass((rumble + diesel) * env, 0.20) * 0.95


def scaffold_slam_thud(seconds=1.6):
    """Heavy steel scaffolding blockade dropping across the arterial road."""
    seed("scaffold-slam-thud")
    x = t(seconds)
    sub = np.sin(2 * np.pi * (76 - 30 * (x / seconds)) * x) * 0.72
    metal = lowpass(noise(seconds), 0.18) * 0.70
    env = np.minimum(x / 0.03, 1.0) * np.exp(-2.8 * x)
    return lowpass((sub + metal) * env, 0.25) * 1.0


def hydraulic_pump_rise(seconds=2.2):
    """Hydraulic oil pump building pressure up to 78 kg/cm2 inside the LPBH steel discs."""
    seed("hydraulic-pump-rise")
    x = t(seconds)
    freq = 92 + 58 * (x / seconds)
    pump = np.sin(2 * np.pi * freq * x) * 0.40
    flow = lowpass(noise(seconds), 0.20) * (0.72 + 0.28 * np.sin(2 * np.pi * 3.0 * x))
    env = np.sin(np.pi * x / seconds) ** 0.85
    return lowpass((pump + flow) * env, 0.26) * 0.94


def smooth_turn_lock(seconds=1.6):
    """Solid resonant harmonic chime when the 22m beam locks into its 90-degree final position."""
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
    """Warm golden twilight chord swell for the S05 elevated highway payoff."""
    x = t(seconds)
    chord = (
        np.sin(2 * np.pi * 261.63 * x)
        + 0.70 * np.sin(2 * np.pi * 329.63 * x)
        + 0.60 * np.sin(2 * np.pi * 392.00 * x)
        + 0.45 * np.sin(2 * np.pi * 523.25 * x)
    ) / 2.75
    env = np.sin(np.pi * x / seconds) ** 1.35
    return chord * env * 0.58


def highway_flow_loop(seconds=6.0):
    """Calm golden-hour elevated highway airflow ambiance."""
    seed("highway-flow-loop")
    x = t(seconds)
    air = lowpass(noise(seconds), 0.07) * 0.50
    tone = np.sin(2 * np.pi * 196.0 * x) * 0.07
    env = np.minimum(x / 0.4, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (air + tone) * env * 0.90


if __name__ == "__main__":
    out_dir = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
    save("bed", bed(), out_dir)
    save("city-traffic-loop", city_traffic_loop(), out_dir)
    save("beam-rotate-hum", beam_rotate_hum(), out_dir)
    save("floodlight-hum", floodlight_hum(), out_dir)
    save("heavy-traffic-loop", heavy_traffic_loop(), out_dir)
    save("scaffold-slam-thud", scaffold_slam_thud(), out_dir)
    save("hydraulic-pump-rise", hydraulic_pump_rise(), out_dir)
    save("smooth-turn-lock", smooth_turn_lock(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    save("highway-flow-loop", highway_flow_loop(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
