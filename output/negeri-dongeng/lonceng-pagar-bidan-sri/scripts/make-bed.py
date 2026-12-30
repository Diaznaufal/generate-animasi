"""Project music bed and custom everyday SFX for Lonceng Pagar Bidan Sri (Negeri Dongeng).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def bed(seconds=60.0):
    """Warm reflective bed: night village porch, 02.00 rain routine, quiet doubt, 20-year dusk, golden morning lift."""
    x = t(seconds)
    out = np.zeros_like(x)
    chords = [
        (0.0, 12.2, [261.63, 329.63, 392.00], 0.16),          # S01 Hook (C major warm porch in night)
        (12.2, 27.5, [174.61, 220.00, 261.63, 329.63], 0.17), # S02 Routine 02.00 & dawn (Fmaj7 warm)
        (27.5, 36.0, [220.00, 261.63, 329.63], 0.13),         # S03 Dim room doubt (Am soft)
        (36.0, 43.0, [196.00, 246.94, 293.66], 0.15),         # S04 20-year leap & old porch (G calm)
        (43.0, seconds, [261.63, 329.63, 392.00, 523.25], 0.23), # S05 Payoff golden morning (C add8)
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
        gain = 0.10 if (27.0 <= k * beat <= 36.5) else 0.13
        p = pluck(notes[k % len(notes)], 0.48, 7.0) * gain
        end = min(len(out), pos + len(p))
        out[pos:end] += p[: end - pos]

    fade_in = np.minimum(x / 0.5, 1.0)
    fade_out = np.minimum((seconds - x) / 1.5, 1.0)
    return lowpass(out * fade_in * fade_out, 0.25) * 1.06


def night_village_loop(seconds=6.0):
    """Calm Indonesian village night air with soft distant crickets."""
    seed("night-village-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.07) * 0.34
    cricket = np.sin(2 * np.pi * 4080.0 * x) * (0.5 + 0.5 * np.sin(2 * np.pi * 15.0 * x))
    gate = (np.sin(2 * np.pi * 0.85 * x) > 0.25).astype(float)
    out += cricket * gate * 0.055
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.85


def night_rain_loop(seconds=6.0):
    """Steady 02.00 village night rain on wooden porch roof and dirt road."""
    seed("night-rain-loop")
    x = t(seconds)
    patter = lowpass(noise(seconds), 0.40) - lowpass(noise(seconds), 0.09)
    rumble = lowpass(noise(seconds), 0.08) * 0.30
    mod = 0.82 + 0.18 * np.sin(2 * np.pi * 0.55 * x)
    out = patter * mod * 0.46 + rumble
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.86


def rain_window_loop(seconds=6.0):
    """Muffled night rain tapping softly against a glass study window."""
    seed("rain-window-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.16) * 0.38 + np.sin(2 * np.pi * 100.0 * x) * 0.05
    for start in [0.45, 1.32, 2.18, 3.05, 4.10, 5.15]:
        dur = 0.05
        i0 = int(start * SR)
        i1 = min(len(out), i0 + int(dur * SR))
        seg = np.arange(i1 - i0) / SR
        drop = np.sin(2 * np.pi * 920.0 * seg) * np.exp(-seg * 65.0) * 0.18
        out[i0:i1] += drop
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.84


def quiet_dusk_loop(seconds=6.0):
    """Still late afternoon air on an aging wooden village porch."""
    seed("quiet-dusk-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.08) * 0.40 + np.sin(2 * np.pi * 98.0 * x) * 0.05
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.84


def morning_village_loop(seconds=6.0):
    """Bright golden village morning air with gentle birdsong."""
    seed("morning-village-loop")
    x = t(seconds)
    out = lowpass(noise(seconds), 0.13) * 0.36
    for start, f0, f1 in [(0.5, 2500, 3200), (1.15, 3050, 2400), (2.45, 2600, 3320), (3.75, 2850, 2320), (5.0, 2480, 3080)]:
        dur = 0.13
        i0 = int(start * SR)
        i1 = min(len(out), i0 + int(dur * SR))
        seg = np.arange(i1 - i0) / SR
        freq = f0 + (f1 - f0) * (seg / dur)
        chirp = np.sin(2 * np.pi * freq * seg) * np.sin(np.pi * seg / dur) ** 1.5
        out[i0:i1] += chirp * 0.18
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return out * env * 0.88


def brass_bell(seconds=1.15):
    """Warm resonant hand-pulled brass gate bell (double chime)."""
    x = t(seconds)
    out = np.zeros_like(x)
    for onset, gain in [(0.02, 1.0), (0.36, 0.78)]:
        i0 = int(onset * SR)
        seg = np.arange(len(x) - i0) / SR
        tone = (
            1.00 * np.sin(2 * np.pi * 880.0 * seg) * np.exp(-seg * 4.2)
            + 0.48 * np.sin(2 * np.pi * 1768.0 * seg) * np.exp(-seg * 6.5)
            + 0.24 * np.sin(2 * np.pi * 2655.0 * seg) * np.exp(-seg * 9.5)
            + 0.16 * np.sin(2 * np.pi * 3540.0 * seg) * np.exp(-seg * 13.0)
        )
        attack = np.minimum(seg / 0.008, 1.0)
        out[i0:] += tone * attack * gain * 0.42
    fade_out = np.minimum((seconds - x) / 0.12, 1.0)
    return out * fade_out


def porch_creak(seconds=0.72):
    """Aged wooden porch plank and gate hinge creaking gently."""
    seed("porch-creak")
    x = t(seconds)
    freq = 180 + 68 * np.sin(2 * np.pi * 1.5 * x) + 30 * (x / seconds)
    sig = (np.sin(2 * np.pi * freq * x) + 0.36 * np.sin(3 * np.pi * freq * x)) * 0.46
    env = np.sin(np.pi * x / seconds) ** 1.35
    return lowpass(sig * env, 0.21) * 0.86


def footsteps_crowd(seconds=1.6):
    """Warm rhythmic footsteps of grown village children arriving along the dirt road."""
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
    save("night-village-loop", night_village_loop(), out_dir)
    save("night-rain-loop", night_rain_loop(), out_dir)
    save("rain-window-loop", rain_window_loop(), out_dir)
    save("quiet-dusk-loop", quiet_dusk_loop(), out_dir)
    save("morning-village-loop", morning_village_loop(), out_dir)
    save("brass-bell", brass_bell(), out_dir)
    save("porch-creak", porch_creak(), out_dir)
    save("footsteps-crowd", footsteps_crowd(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
