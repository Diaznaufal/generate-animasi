"""Project music bed and custom urban-viaduct SFX for Longspan LRT Kuningan (The Architales).
Uses shared helpers in src/kit/sfx/sfxlib.py; standard SFX come from sync-motion-kit.mjs sounds.
"""
import json
import os
import sys
import numpy as np

PROJECT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
sys.path.insert(0, os.path.join(PROJECT_DIR, "src", "kit", "sfx"))
from sfxlib import SR, lowpass, noise, pluck, save, seed, t


def load_bed_duration():
    manifest_path = os.path.join(PROJECT_DIR, ".motion", "audio-manifest.json")
    if os.path.exists(manifest_path):
        with open(manifest_path, "r", encoding="utf-8") as f:
            data = json.load(f)
        dur = float(data.get("narration", {}).get("audioDurationSeconds", 44.0))
        return max(30.0, dur + 2.5)
    return 46.0


def bed(seconds=None):
    """Editorial architectural-synth bed matched to calibrated Longspan LRT Kuningan beats."""
    if seconds is None:
        seconds = load_bed_duration()
    x = t(seconds)
    out = np.zeros_like(x)
    s1 = 5.17
    s2 = 16.97
    s3 = 23.63
    s4 = 34.20
    chords = [
        (0.0, s1, [261.63, 329.63, 392.00], 0.16),               # S01 Hook (C major)
        (s1, s2, [196.00, 293.66, 392.00], 0.16),                # S02 Simpang Kuningan 2019 (G)
        (s2, s3, [220.00, 261.63, 329.63], 0.15),                # S03 Ancaman 4 lapis & torsi (Am)
        (s3, s4, [174.61, 220.00, 261.63, 329.63], 0.21),        # S04 Balanced cantilever & prategang (Fmaj7)
        (s4, seconds, [261.63, 329.63, 392.00, 523.25], 0.24),   # S05 2 Rekor MURI & LRT (Cadd9)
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


def city_toll_traffic_loop(seconds=5.5):
    """Smooth urban toll-road traffic flow beneath the Kuningan viaduct."""
    seed("city-toll-traffic-loop")
    x = t(seconds)
    swell = 0.55 + 0.45 * np.sin(2 * np.pi * 0.65 * x) ** 2
    road = lowpass(noise(seconds), 0.12) * swell
    hum = np.sin(2 * np.pi * 78.0 * x) * 0.12
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.4, 1.0)
    return lowpass((road + hum) * env, 0.18) * 0.90


def lrt_glide_whoosh(seconds=1.8):
    """Clean electric LRT train gliding smoothly along the curved viaduct."""
    seed("lrt-glide-whoosh")
    x = t(seconds)
    air = lowpass(noise(seconds), 0.22) * np.sin(np.pi * x / seconds) ** 1.1
    motor = np.sin(2 * np.pi * (240 + 110 * (x / seconds)) * x) * 0.18
    env = np.sin(np.pi * x / seconds) ** 0.85
    return lowpass((air + motor) * env, 0.26) * 0.90


def concrete_weight_swell(seconds=2.2):
    """Deep structural concrete mass swell for 9,688.8 ton / 115 m curve reveal."""
    seed("concrete-weight-swell")
    x = t(seconds)
    sub = np.sin(2 * np.pi * (62 + 28 * (x / seconds)) * x) * 0.38
    air = lowpass(noise(seconds), 0.10) * 0.42
    env = np.sin(np.pi * x / seconds) ** 1.05
    return lowpass((sub + air) * env, 0.16) * 0.92


def heavy_traffic_hum_loop(seconds=5.5):
    """Dense four-level Kuningan intersection traffic hum under tension."""
    seed("heavy-traffic-hum-loop")
    x = t(seconds)
    rumble = lowpass(noise(seconds), 0.11) * (0.65 + 0.35 * np.sin(2 * np.pi * 0.9 * x))
    low = np.sin(2 * np.pi * 66.0 * x) * 0.16 + np.sin(2 * np.pi * 99.0 * x) * 0.08
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.4, 1.0)
    return lowpass((rumble + low) * env, 0.17) * 0.92


def torsion_creak_snap(seconds=1.6):
    """Structural twisting tension accent illustrating curved-span torsion."""
    seed("torsion-creak-snap")
    x = t(seconds)
    s1 = np.sin(2 * np.pi * (190 + 95 * np.sin(2 * np.pi * 4.2 * x)) * x) * 0.30
    grit = lowpass(noise(seconds), 0.24) * 0.44
    env = np.sin(np.pi * x / seconds) ** 0.75
    return lowpass((s1 + grit) * env, 0.28) * 0.90


def cantilever_join_chime(seconds=1.6):
    """Crisp balanced-cantilever closure chord as both arms meet over the toll road."""
    x = t(seconds)
    sig = (
        np.sin(2 * np.pi * 392.00 * x)
        + 0.72 * np.sin(2 * np.pi * 493.88 * x)
        + 0.55 * np.sin(2 * np.pi * 587.33 * x)
        + 0.30 * np.sin(2 * np.pi * 783.99 * x)
    ) / 2.57
    env = np.minimum(x / 0.05, 1.0) * np.exp(-2.1 * x)
    return lowpass(sig * env, 0.30) * 0.84


def tendon_pull_zing(seconds=1.7):
    """High-tension steel prestressing tendon tightening inside the box girder."""
    seed("tendon-pull-zing")
    x = t(seconds)
    glide = np.sin(2 * np.pi * (310 + 360 * (x / seconds) ** 1.2) * x) * 0.32
    harmonic = np.sin(2 * np.pi * (620 + 720 * (x / seconds) ** 1.2) * x) * 0.14
    hiss = lowpass(noise(seconds), 0.25) * 0.24
    env = np.minimum(x / 0.08, 1.0) * np.minimum((seconds - x) / 0.30, 1.0)
    return lowpass((glide + harmonic + hiss) * env, 0.32) * 0.88


def pier_tendon_lock(seconds=1.8):
    """Firm vertical pier tendon lock stabilizing the curved span against torsion."""
    seed("pier-tendon-lock")
    x = t(seconds)
    thump = np.sin(2 * np.pi * 118.0 * x) * np.exp(-5.0 * x) * 0.45
    tone = (np.sin(2 * np.pi * 329.63 * x) + 0.6 * np.sin(2 * np.pi * 493.88 * x)) * 0.24
    env = np.minimum(x / 0.04, 1.0) * np.minimum((seconds - x) / 0.40, 1.0)
    return lowpass((thump + tone) * env, 0.28) * 0.90


def golden_lrt_loop(seconds=6.0):
    """Warm golden-hour LRT glide and soft Jakarta evening breeze."""
    seed("golden-lrt-loop")
    x = t(seconds)
    breeze = lowpass(noise(seconds), 0.12) * (0.42 + 0.28 * np.sin(2 * np.pi * 0.5 * x))
    warm = np.sin(2 * np.pi * 196.0 * x) * 0.08
    env = np.minimum(x / 0.4, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return lowpass((breeze + warm) * env, 0.20) * 0.88


def warm_swell(seconds=1.8):
    """Warm golden twilight chord swell for light-leak and city payoff."""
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
    out_dir = os.path.join(PROJECT_DIR, "public", "sfx")
    save("bed", bed(), out_dir)
    save("city-toll-traffic-loop", city_toll_traffic_loop(), out_dir)
    save("lrt-glide-whoosh", lrt_glide_whoosh(), out_dir)
    save("concrete-weight-swell", concrete_weight_swell(), out_dir)
    save("heavy-traffic-hum-loop", heavy_traffic_hum_loop(), out_dir)
    save("torsion-creak-snap", torsion_creak_snap(), out_dir)
    save("cantilever-join-chime", cantilever_join_chime(), out_dir)
    save("tendon-pull-zing", tendon_pull_zing(), out_dir)
    save("pier-tendon-lock", pier_tendon_lock(), out_dir)
    save("golden-lrt-loop", golden_lrt_loop(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
