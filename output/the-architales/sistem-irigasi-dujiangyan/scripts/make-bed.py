"""Project music bed and custom Minjiang/Dujiangyan hydraulic SFX for Sistem Irigasi Dujiangyan (The Architales).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import json
import os
import sys
import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def load_beat_times(default_total=52.0):
    """Read measured narration duration and beat boundaries from audio-manifest/narration-words if available."""
    proj = os.path.join(os.path.dirname(__file__), "..")
    manifest_p = os.path.join(proj, ".motion", "audio-manifest.json")
    words_p = os.path.join(proj, "public", "audio", "narration-words.json")
    total = default_total
    cuts = [0.0, 6.5, 17.0, 25.0, 40.0]
    if os.path.exists(manifest_p):
        with open(manifest_p, "r", encoding="utf-8") as f:
            m = json.load(f)
            total = max(20.0, float(m["narration"]["recommendedFrames"]) / 30.0 + 2.0)
    if os.path.exists(words_p):
        with open(words_p, "r", encoding="utf-8") as f:
            words = json.load(f)
        # Beat start word indices: 0, 16, 41, 60, 96 (122 words total)
        idxs = [0, 16, 41, 60, 96]
        if len(words) >= 97:
            cuts = [max(0.0, float(words[i]["start"]) - 0.15) for i in idxs]
    return total, cuts


def bed(seconds=54.0, cuts=None):
    """Warm editorial-historical synth bed matched to Sistem Irigasi Dujiangyan measured beats."""
    if cuts is None:
        cuts = [0.0, 6.5, 17.0, 25.0, 40.0]
    x = t(seconds)
    out = np.zeros_like(x)
    chords = [
        (cuts[0], cuts[1], [220.00, 293.66, 329.63], 0.16),          # S01 Hook (Asus4/D)
        (cuts[1], cuts[2], [196.00, 246.94, 293.66], 0.16),          # S02 Sichuan & 256 SM (G)
        (cuts[2], cuts[3], [164.81, 196.00, 246.94], 0.15),          # S03 Flood & silt tension (Em)
        (cuts[3], cuts[4], [146.83, 220.00, 277.18, 329.63], 0.21),  # S04 Li Bing hydraulics (Dmaj7)
        (cuts[4], seconds, [220.00, 277.18, 329.63, 440.00], 0.24),  # S05 Chengdu UNESCO payoff (Aadd9)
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

    # Pentatonic-inflected gentle pluck pulse
    notes = [293.66, 329.63, 440.00, 329.63, 293.66, 246.94, 329.63, 440.00]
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


def minjiang_rush_loop(seconds=5.5):
    """Steady mountain current of the Min River splitting cleanly at Yuzui."""
    seed("minjiang-rush-loop")
    x = t(seconds)
    flow = lowpass(noise(seconds), 0.16) * (0.74 + 0.26 * np.sin(2 * np.pi * 0.45 * x))
    undertow = lowpass(noise(seconds), 0.06) * 0.42
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.4, 1.0)
    return (flow + undertow) * env * 0.90


def water_split_swell(seconds=1.8):
    """Crisp water surge parting around the stone fish-mouth levee."""
    seed("water-split-swell")
    x = t(seconds)
    foam = lowpass(noise(seconds), 0.24) * (0.6 + 0.4 * np.sin(2 * np.pi * 1.9 * x))
    env = np.sin(np.pi * x / seconds) ** 1.15
    return lowpass(foam * env, 0.26) * 0.88


def flood_rain_loop(seconds=5.5):
    """Heavy seasonal monsoon rain and surging muddy Min River floodwaters."""
    seed("flood-rain-loop")
    x = t(seconds)
    rain = lowpass(noise(seconds), 0.28) * 0.55
    roar = lowpass(noise(seconds), 0.09) * (0.78 + 0.22 * np.sin(2 * np.pi * 0.52 * x)) * 0.78
    env = np.minimum(x / 0.3, 1.0) * np.minimum((seconds - x) / 0.35, 1.0)
    return lowpass((rain + roar) * env, 0.26) * 0.92


def flood_wave_surge(seconds=1.8):
    """Swelling flood crest washing over embankments."""
    seed("flood-wave-surge")
    x = t(seconds)
    rush = lowpass(noise(seconds), 0.18) * np.sin(np.pi * x / seconds) ** 0.95
    sub = np.sin(2 * np.pi * (76 - 24 * (x / seconds)) * x) * np.sin(np.pi * x / seconds) * 0.36
    return lowpass(rush + sub, 0.22) * 0.95


def gravel_pile_rumble(seconds=1.6):
    """Coarse mountain gravel and silt tumbling and piling up behind a solid dam wall."""
    seed("gravel-pile-rumble")
    x = t(seconds)
    grit = lowpass(noise(seconds), 0.22) * (0.65 + 0.35 * np.sin(2 * np.pi * 7.5 * x))
    low = lowpass(noise(seconds), 0.08) * 0.65
    env = np.minimum(x / 0.18, 1.0) * np.minimum((seconds - x) / 0.25, 1.0)
    return lowpass((grit + low) * env, 0.25) * 0.94


def zhulong_basket_drop(seconds=1.4):
    """Woven bamboo basket filled with stones dropping heavily into shallow river water."""
    seed("zhulong-basket-drop")
    x = t(seconds)
    thud = np.sin(2 * np.pi * (96 - 38 * np.minimum(1.0, x * 4.5)) * x) * np.exp(-9.5 * x) * 0.72
    stones = lowpass(noise(seconds), 0.30) * np.exp(-12.0 * x) * 0.58
    splash_x = np.maximum(0.0, x - 0.10)
    splash = lowpass(noise(seconds), 0.24) * np.exp(-3.2 * splash_x) * (x >= 0.10) * 0.75
    return lowpass(thud + stones + splash, 0.28) * 0.96


def vortex_gravel_flush(seconds=1.8):
    """Swirling bend-flow vortex sweeping gravel and floodwater over the Feishayan weir."""
    seed("vortex-gravel-flush")
    x = t(seconds)
    swirl = lowpass(noise(seconds), 0.23) * (0.6 + 0.4 * np.sin(2 * np.pi * 3.4 * x))
    pebbles = lowpass(noise(seconds), 0.34) * (0.5 + 0.5 * np.sin(2 * np.pi * 9.0 * x)) * 0.45
    env = np.sin(np.pi * x / seconds) ** 0.9
    return lowpass((swirl + pebbles) * env, 0.28) * 0.92


def canal_calm_loop(seconds=6.0):
    """Calm irrigation water gliding out of Baopingkou toward Chengdu rice fields."""
    seed("canal-calm-loop")
    x = t(seconds)
    air = lowpass(noise(seconds), 0.08) * 0.48
    tone = np.sin(2 * np.pi * 220.0 * x) * 0.05
    env = np.minimum(x / 0.4, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (air + tone) * env * 0.88


def wood_step_gentle(seconds=1.2):
    """Two light footsteps on the wooden canal bridge overlooking the terraces."""
    seed("wood-step-gentle")
    x = t(seconds)
    out = np.zeros_like(x)
    for step_t in (0.12, 0.62):
        sx = np.maximum(0.0, x - step_t)
        mask = x >= step_t
        thud = np.sin(2 * np.pi * 115.0 * sx) * np.exp(-22.0 * sx) * mask * 0.75
        grit = lowpass(noise(seconds), 0.22) * np.exp(-26.0 * sx) * mask * 0.45
        out += thud + grit
    return lowpass(out, 0.25) * 0.92


def warm_swell(seconds=1.8):
    """Warm golden afternoon chord swell for the S05 Chengdu UNESCO payoff."""
    x = t(seconds)
    chord = (
        np.sin(2 * np.pi * 220.00 * x)
        + 0.70 * np.sin(2 * np.pi * 277.18 * x)
        + 0.60 * np.sin(2 * np.pi * 329.63 * x)
        + 0.45 * np.sin(2 * np.pi * 440.00 * x)
    ) / 2.75
    env = np.sin(np.pi * x / seconds) ** 1.35
    return chord * env * 0.58


if __name__ == "__main__":
    out_dir = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
    total_sec, beat_cuts = load_beat_times()
    save("bed", bed(total_sec, beat_cuts), out_dir)
    save("minjiang-rush-loop", minjiang_rush_loop(), out_dir)
    save("water-split-swell", water_split_swell(), out_dir)
    save("flood-rain-loop", flood_rain_loop(), out_dir)
    save("flood-wave-surge", flood_wave_surge(), out_dir)
    save("gravel-pile-rumble", gravel_pile_rumble(), out_dir)
    save("zhulong-basket-drop", zhulong_basket_drop(), out_dir)
    save("vortex-gravel-flush", vortex_gravel_flush(), out_dir)
    save("canal-calm-loop", canal_calm_loop(), out_dir)
    save("wood-step-gentle", wood_step_gentle(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    print(f"Generated custom SFX + bed ({total_sec:.2f}s) in {out_dir}")
