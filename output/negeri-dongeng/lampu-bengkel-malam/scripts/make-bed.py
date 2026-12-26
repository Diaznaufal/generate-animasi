"""Project music bed and custom workshop/roadside SFX for Lampu Bengkel Malam (Negeri Dongeng).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import json
import os
import sys
import numpy as np

PROJECT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
sys.path.insert(0, os.path.join(PROJECT, "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def target_seconds() -> float:
    manifest_path = os.path.join(PROJECT, ".motion", "audio-manifest.json")
    if os.path.exists(manifest_path):
        with open(manifest_path, "r", encoding="utf-8") as f:
            data = json.load(f)
        return float(data["narration"]["recommendedFrames"]) / 30.0 + 1.5
    return 84.0


def bed(seconds: float):
    """Warm reflective Negeri Dongeng bed: gentle in acts 1-2, quiet in act 3 rain doubt, lifting warmly in act 5."""
    x = t(seconds)
    out = np.zeros_like(x)

    # Chord progression in F major / D minor (warm Indonesian storytelling tone)
    # (start_ratio, end_ratio, freqs, gain)
    sections = [
        (0.00, 0.14, [174.61, 220.00, 261.63], 0.16),  # Act 1: Fmaj warm dusk
        (0.14, 0.27, [146.83, 220.00, 261.63], 0.15),  # Act 2a: Dm7 quiet night
        (0.27, 0.41, [196.00, 246.94, 293.66], 0.17),  # Act 2b: helping riders
        (0.41, 0.59, [146.83, 174.61, 220.00], 0.10),  # Act 3: rain doubt dip
        (0.59, 0.73, [130.81, 196.00, 261.63], 0.14),  # Act 4: 12-year time leap
        (0.73, 0.87, [174.61, 220.00, 261.63, 349.23], 0.21),  # Act 5a: morning visitors lift
        (0.87, 1.00, [174.61, 220.00, 261.63, 349.23, 440.00], 0.24),  # Act 5b: golden payoff
    ]
    for r0, r1, freqs, gain in sections:
        i0 = int(r0 * seconds * SR)
        i1 = min(len(out), int(r1 * seconds * SR))
        if i1 <= i0:
            continue
        seg = np.arange(i1 - i0) / SR
        env = np.minimum(seg / 0.6, 1.0) * np.minimum((seg[-1] - seg) / 0.7, 1.0)
        pad = sum(np.sin(2 * np.pi * f * seg) for f in freqs) / len(freqs)
        out[i0:i1] += pad * env * gain

    # Gentle warm acoustic plucks (slower during act 3 rain doubt)
    notes = [349.23, 440.00, 523.25, 440.00, 392.00, 349.23, 293.66, 349.23]
    beat = 0.75
    n_beats = int((seconds - 1.2) / beat)
    for k in range(n_beats):
        sec_pos = k * beat
        ratio = sec_pos / seconds
        if 0.42 <= ratio <= 0.58 and k % 2 == 1:
            continue  # sparser during quiet rain doubt
        amp = 0.08 if 0.42 <= ratio <= 0.58 else (0.14 if ratio >= 0.73 else 0.11)
        pos = int(sec_pos * SR)
        p = pluck(notes[k % len(notes)], 0.65, 5.8) * amp
        end = min(len(out), pos + len(p))
        out[pos:end] += p[: end - pos]

    fade_in = np.minimum(x / 0.5, 1.0)
    fade_out = np.minimum((seconds - x) / 1.6, 1.0)
    return lowpass(out * fade_in * fade_out, 0.25) * 1.05


def evening_road(seconds=4.5):
    seed("evening-road")
    x = t(seconds)
    n = lowpass(noise(seconds), 0.07)
    env = np.minimum(x / 0.4, 1.0) * np.minimum((seconds - x) / 0.5, 1.0)
    return n * (0.75 + 0.25 * np.sin(2 * np.pi * 0.35 * x)) * env * 1.1


def bulb_hum(seconds=3.5):
    x = t(seconds)
    hum = 0.6 * np.sin(2 * np.pi * 100 * x) + 0.3 * np.sin(2 * np.pi * 200 * x)
    env = np.minimum(x / 0.25, 1.0) * np.minimum((seconds - x) / 0.35, 1.0)
    return hum * env * 0.28


def night_crickets(seconds=4.5):
    seed("night-crickets")
    x = t(seconds)
    chirp = np.sin(2 * np.pi * 4150 * x) * (0.5 + 0.5 * np.sin(2 * np.pi * 22 * x))
    gate = (np.sin(2 * np.pi * 1.4 * x) > 0.1).astype(float)
    air = lowpass(noise(seconds), 0.06) * 0.45
    env = np.minimum(x / 0.3, 1.0) * np.minimum((seconds - x) / 0.4, 1.0)
    return (chirp * gate * 0.14 + air) * env


def motor_pass(seconds=2.2):
    seed("motor-pass")
    x = t(seconds)
    freq = 92 + 38 * np.exp(-((x - 1.0) ** 2) / 0.22)
    eng = np.sin(2 * np.pi * np.cumsum(freq) / SR) * 0.4 + lowpass(noise(seconds), 0.14) * 0.55
    env = np.sin(np.pi * x / seconds) ** 1.4
    return eng * env * 0.85


def motor_approach(seconds=2.0):
    seed("motor-approach")
    x = t(seconds)
    freq = 115 - 45 * (x / seconds)
    eng = np.sin(2 * np.pi * np.cumsum(freq) / SR) * 0.45 + lowpass(noise(seconds), 0.16) * 0.55
    env = np.minimum(x / 0.45, 1.0) * np.minimum((seconds - x) / 0.3, 1.0)
    return eng * env * 0.9


def motor_leave(seconds=1.8):
    seed("motor-leave")
    x = t(seconds)
    freq = 75 + 70 * (x / seconds)
    eng = np.sin(2 * np.pi * np.cumsum(freq) / SR) * 0.42 + lowpass(noise(seconds), 0.16) * 0.5
    env = np.minimum(x / 0.18, 1.0) * np.exp(-x * 1.1)
    return eng * env * 0.9


def iron_gate(seconds=1.1):
    seed("iron-gate")
    x = t(seconds)
    rattle = lowpass(noise(seconds), 0.22) * (0.6 + 0.4 * np.sin(2 * np.pi * 18 * x))
    clank = np.sin(2 * np.pi * 165 * x) * np.exp(-np.maximum(x - 0.85, 0) * 18) * (x > 0.82)
    env = np.minimum(x / 0.12, 1.0) * np.minimum((seconds - x) / 0.15, 1.0)
    return (rattle * 0.8 + clank * 0.65) * env


def switch_click(seconds=0.16):
    seed("switch-click")
    x = t(seconds)
    snap = (noise(seconds) - lowpass(noise(seconds), 0.45)) * np.exp(-x * 75) * 1.5
    tone = np.sin(2 * np.pi * 1450 * x) * np.exp(-x * 65) * 0.45
    return snap + tone


def heavy_rain(seconds=5.0):
    seed("heavy-rain")
    x = t(seconds)
    n = noise(seconds)
    tin = (n - lowpass(n, 0.4)) * 0.55 + lowpass(n, 0.18) * 0.6
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return tin * env * 0.85


def power_drop(seconds=0.75):
    x = t(seconds)
    drop = np.sin(2 * np.pi * (140 - 90 * x / seconds) * x) * np.exp(-x * 5.5) * 0.75
    return drop


def traffic_loop(seconds=4.0):
    seed("traffic-loop")
    x = t(seconds)
    n = lowpass(noise(seconds), 0.11)
    swell = 0.65 + 0.35 * np.sin(2 * np.pi * 0.7 * x)
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return n * swell * env * 1.05


def morning_birds(seconds=4.0):
    seed("morning-birds")
    out = np.zeros(int(SR * seconds))
    for at, f0, f1 in [(0.25, 2200, 2900), (0.65, 2600, 2100), (1.45, 2400, 3100), (2.35, 2100, 2750), (3.1, 2500, 2950)]:
        x = t(0.14)
        f = f0 + (f1 - f0) * (x / 0.14)
        b = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * x / 0.14) * 0.32
        s = int(at * SR)
        out[s : s + len(b)] += b[: len(out) - s]
    return out + lowpass(noise(seconds), 0.05) * 0.18


def chatter_warm(seconds=4.5):
    seed("chatter-warm")
    x = t(seconds)
    murmur = lowpass(noise(seconds), 0.09) * (0.6 + 0.4 * np.sin(2 * np.pi * 2.4 * x))
    env = np.minimum(x / 0.4, 1.0) * np.minimum((seconds - x) / 0.5, 1.0)
    return murmur * env * 0.75


def warm_chord(seconds=2.2):
    x = t(seconds)
    chord = (
        np.sin(2 * np.pi * 174.61 * x)
        + 0.75 * np.sin(2 * np.pi * 220.00 * x)
        + 0.70 * np.sin(2 * np.pi * 261.63 * x)
        + 0.55 * np.sin(2 * np.pi * 349.23 * x)
        + 0.35 * np.sin(2 * np.pi * 440.00 * x)
    ) / 3.35
    env = np.sin(np.pi * x / seconds) ** 1.3
    return chord * env * 0.58


if __name__ == "__main__":
    out_dir = os.path.join(PROJECT, "public", "sfx")
    dur = target_seconds()
    save("bed", bed(dur), out_dir)
    save("evening-road", evening_road(), out_dir)
    save("bulb-hum", bulb_hum(), out_dir)
    save("night-crickets", night_crickets(), out_dir)
    save("motor-pass", motor_pass(), out_dir)
    save("motor-approach", motor_approach(), out_dir)
    save("motor-leave", motor_leave(), out_dir)
    save("iron-gate", iron_gate(), out_dir)
    save("switch-click", switch_click(), out_dir)
    save("heavy-rain", heavy_rain(), out_dir)
    save("power-drop", power_drop(), out_dir)
    save("traffic-loop", traffic_loop(), out_dir)
    save("morning-birds", morning_birds(), out_dir)
    save("chatter-warm", chatter_warm(), out_dir)
    save("warm-chord", warm_chord(), out_dir)
    print(f"Generated custom SFX + bed ({dur:.1f}s) in {out_dir}")
