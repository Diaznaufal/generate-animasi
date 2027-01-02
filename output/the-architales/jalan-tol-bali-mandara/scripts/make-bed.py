"""Project music bed and custom coastal sea-toll SFX for Jalan Tol Bali Mandara (The Architales).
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
        dur = float(data.get("narration", {}).get("audioDurationSeconds", 48.0))
        return max(30.0, dur + 2.5)
    return 50.0


def load_scene_splits(total_seconds):
    spec_path = os.path.join(PROJECT_DIR, ".motion", "production-spec.json")
    if os.path.exists(spec_path):
        with open(spec_path, "r", encoding="utf-8") as f:
            spec = json.load(f)
        fps = float(spec.get("fps", 30))
        scenes = spec.get("scenes", [])
        if len(scenes) >= 5:
            return [scenes[i]["startFrame"] / fps for i in range(1, 5)]
    return [total_seconds * 0.15, total_seconds * 0.35, total_seconds * 0.51, total_seconds * 0.83]


def bed(seconds=None):
    """Editorial coastal-engineering synth bed matched to Jalan Tol Bali Mandara beats."""
    if seconds is None:
        seconds = load_bed_duration()
    x = t(seconds)
    out = np.zeros_like(x)
    s1, s2, s3, s4 = load_scene_splits(seconds)
    chords = [
        (0.0, s1, [261.63, 329.63, 392.00], 0.16),               # S01 Hook sea highway (C major)
        (s1, s2, [196.00, 293.66, 392.00], 0.16),                # S02 Teluk Benoa 2013 (G)
        (s2, s3, [220.00, 261.63, 329.63], 0.15),                # S03 Threats: reclamation, salt, wind (Am)
        (s3, s4, [174.61, 220.00, 261.63, 329.63], 0.21),        # S04 Stilt analogy, 13,991 piles & anemometer (Fmaj7)
        (s4, seconds, [261.63, 329.63, 392.00, 523.25], 0.24),   # S05 >10 years Bali sunset payoff (Cadd9)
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
    return lowpass(out * fade_in * fade_out, 0.28) * 0.82


def sea_breeze_traffic_loop(seconds=5.5):
    """Coastal breeze, gentle Teluk Benoa surf, and motorcycle lane flow."""
    seed("sea-breeze-traffic-loop")
    x = t(seconds)
    swell = 0.52 + 0.48 * np.sin(2 * np.pi * 0.42 * x) ** 2
    surf = lowpass(noise(seconds), 0.13) * swell
    hum = np.sin(2 * np.pi * 92.0 * x) * 0.10
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.4, 1.0)
    return lowpass((surf + hum) * env, 0.19) * 0.90


def moto_pass_whoosh(seconds=1.6):
    """Motorcycle cruising past along the coastal sea-toll lane."""
    seed("moto-pass-whoosh")
    x = t(seconds)
    air = lowpass(noise(seconds), 0.24) * np.sin(np.pi * x / seconds) ** 1.05
    engine = np.sin(2 * np.pi * (165 + 75 * np.sin(np.pi * x / seconds)) * x) * 0.19
    env = np.sin(np.pi * x / seconds) ** 0.85
    return lowpass((air + engine) * env, 0.27) * 0.90


def anemometer_whir(seconds=1.8):
    """Spinning anemometer cups accelerating in coastal wind."""
    seed("anemometer-whir")
    x = t(seconds)
    rate = 5.0 + 9.0 * (x / seconds)
    flutter = 0.55 + 0.45 * np.sin(2 * np.pi * rate * x)
    wind = lowpass(noise(seconds), 0.22) * flutter
    whistle = np.sin(2 * np.pi * (380 + 180 * (x / seconds)) * x) * 0.14
    env = np.sin(np.pi * x / seconds) ** 0.80
    return lowpass((wind + whistle) * env, 0.28) * 0.88


def storm_waves_loop(seconds=5.5):
    """Dark coastal waves and rising storm crosswind for threat beat."""
    seed("storm-waves-loop")
    x = t(seconds)
    surge = 0.60 + 0.40 * np.sin(2 * np.pi * 0.75 * x)
    waves = lowpass(noise(seconds), 0.14) * surge
    low = np.sin(2 * np.pi * 64.0 * x) * 0.16 + np.sin(2 * np.pi * 96.0 * x) * 0.08
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.4, 1.0)
    return lowpass((waves + low) * env, 0.18) * 0.92


def crosswind_gust_snap(seconds=1.6):
    """Sharp coastal crosswind gust buffeting the motorcycle lane."""
    seed("crosswind-gust-snap")
    x = t(seconds)
    gust = lowpass(noise(seconds), 0.26) * (np.sin(np.pi * x / seconds) ** 0.70)
    howl = np.sin(2 * np.pi * (290 + 160 * np.sin(np.pi * x / seconds)) * x) * 0.22
    env = np.sin(np.pi * x / seconds) ** 0.75
    return lowpass((gust + howl) * env, 0.30) * 0.90


def pile_drive_thud(seconds=1.5):
    """Resonant concrete pile driving thud into seabed under Teluk Benoa."""
    seed("pile-drive-thud")
    x = t(seconds)
    hit1 = np.sin(2 * np.pi * 88.0 * x) * np.exp(-6.5 * x) * 0.55
    x2 = np.maximum(0.0, x - 0.45)
    hit2 = np.where(x >= 0.45, np.sin(2 * np.pi * 92.0 * x2) * np.exp(-6.5 * x2) * 0.50, 0.0)
    grit = lowpass(noise(seconds), 0.16) * (np.exp(-5.0 * x) * 0.35 + np.where(x >= 0.45, np.exp(-5.0 * x2) * 0.30, 0.0))
    return lowpass(hit1 + hit2 + grit, 0.24) * 0.92


def coating_shield_zing(seconds=1.6):
    """Clean protective anti-corrosion coating shimmer repelling saltwater."""
    seed("coating-shield-zing")
    x = t(seconds)
    glide = np.sin(2 * np.pi * (340 + 380 * (x / seconds) ** 1.15) * x) * 0.30
    harmonic = np.sin(2 * np.pi * (680 + 760 * (x / seconds) ** 1.15) * x) * 0.15
    shimmer = lowpass(noise(seconds), 0.25) * 0.20
    env = np.minimum(x / 0.08, 1.0) * np.minimum((seconds - x) / 0.32, 1.0)
    return lowpass((glide + harmonic + shimmer) * env, 0.32) * 0.88


def warn_beep_40(seconds=1.2):
    """Crisp two-tone sensor alert for 40 km/h motorcycle lane warning."""
    x = t(seconds)
    b1 = np.where((x >= 0.04) & (x <= 0.28), np.sin(2 * np.pi * 660.0 * x), 0.0)
    b2 = np.where((x >= 0.36) & (x <= 0.64), np.sin(2 * np.pi * 880.0 * x), 0.0)
    env = np.minimum(x / 0.02, 1.0) * np.minimum((seconds - x) / 0.15, 1.0)
    return lowpass((b1 + b2) * env, 0.34) * 0.72


def stop_alarm_80(seconds=1.3):
    """Firm threshold alert chime for 80 km/h full toll closure."""
    x = t(seconds)
    b1 = np.where((x >= 0.04) & (x <= 0.30), np.sin(2 * np.pi * 523.25 * x) + 0.5 * np.sin(2 * np.pi * 783.99 * x), 0.0)
    b2 = np.where((x >= 0.38) & (x <= 0.82), np.sin(2 * np.pi * 440.0 * x) + 0.5 * np.sin(2 * np.pi * 659.25 * x), 0.0)
    env = np.minimum(x / 0.02, 1.0) * np.minimum((seconds - x) / 0.18, 1.0)
    return lowpass((b1 + b2) * env, 0.32) * 0.76


def golden_sea_traffic_loop(seconds=6.0):
    """Warm golden-hour coastal surf and calm Bali Mandara traffic."""
    seed("golden-sea-traffic-loop")
    x = t(seconds)
    breeze = lowpass(noise(seconds), 0.12) * (0.45 + 0.25 * np.sin(2 * np.pi * 0.38 * x))
    warm = np.sin(2 * np.pi * 196.0 * x) * 0.08
    env = np.minimum(x / 0.4, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return lowpass((breeze + warm) * env, 0.20) * 0.88


def warm_swell(seconds=1.8):
    """Warm golden Bali twilight chord swell for light-leak and payoff."""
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
    save("sea-breeze-traffic-loop", sea_breeze_traffic_loop(), out_dir)
    save("moto-pass-whoosh", moto_pass_whoosh(), out_dir)
    save("anemometer-whir", anemometer_whir(), out_dir)
    save("storm-waves-loop", storm_waves_loop(), out_dir)
    save("crosswind-gust-snap", crosswind_gust_snap(), out_dir)
    save("pile-drive-thud", pile_drive_thud(), out_dir)
    save("coating-shield-zing", coating_shield_zing(), out_dir)
    save("warn-beep-40", warn_beep_40(), out_dir)
    save("stop-alarm-80", stop_alarm_80(), out_dir)
    save("golden-sea-traffic-loop", golden_sea_traffic_loop(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    print("Generated custom SFX + bed in", out_dir)
