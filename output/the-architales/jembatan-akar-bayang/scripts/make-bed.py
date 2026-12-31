"""Project music bed and custom valley/river/root SFX for Jembatan Akar Bayang (The Architales).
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
    cuts = [0.0, 7.0, 16.0, 24.0, 39.0]
    if os.path.exists(manifest_p):
        with open(manifest_p, "r", encoding="utf-8") as f:
            m = json.load(f)
            total = max(20.0, float(m["narration"]["recommendedFrames"]) / 30.0 + 2.0)
    if os.path.exists(words_p):
        with open(words_p, "r", encoding="utf-8") as f:
            words = json.load(f)
        # Beat start word indices: 0, 17, 39, 59, 97 (124 words total)
        idxs = [0, 17, 39, 59, 97]
        if len(words) >= 98:
            cuts = [max(0.0, float(words[i]["start"]) - 0.15) for i in idxs]
    return total, cuts


def bed(seconds=54.0, cuts=None):
    """Warm organic-editorial synth bed matched to Jembatan Akar Bayang measured beats."""
    if cuts is None:
        cuts = [0.0, 7.0, 16.0, 24.0, 39.0]
    x = t(seconds)
    out = np.zeros_like(x)
    chords = [
        (cuts[0], cuts[1], [220.00, 277.18, 329.63], 0.16),              # S01 Hook (A major)
        (cuts[1], cuts[2], [196.00, 246.94, 293.66], 0.16),              # S02 Bayang Utara scale (G)
        (cuts[2], cuts[3], [164.81, 196.00, 246.94], 0.15),              # S03 1890 flood tension (Em)
        (cuts[3], cuts[4], [146.83, 220.00, 277.18, 329.63], 0.21),      # S04 Pakiah Sokan & inosculation (Dmaj7)
        (cuts[4], seconds, [220.00, 277.18, 329.63, 440.00], 0.24),      # S05 Titian Aka golden payoff (Aadd9)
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

    notes = [329.63, 369.99, 440.00, 329.63, 277.18, 329.63, 369.99, 440.00]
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


def river_valley_loop(seconds=5.5):
    """Gentle Sungai Batang Bayang mountain current and tropical valley breeze."""
    seed("river-valley-loop")
    x = t(seconds)
    flow = lowpass(noise(seconds), 0.14) * (0.72 + 0.28 * np.sin(2 * np.pi * 0.42 * x))
    breeze = lowpass(noise(seconds), 0.06) * 0.34
    env = np.minimum(x / 0.35, 1.0) * np.minimum((seconds - x) / 0.4, 1.0)
    return (flow + breeze) * env * 0.90


def canopy_rustle(seconds=1.8):
    """Soft tropical banyan canopy leaves swaying in the valley wind."""
    seed("canopy-rustle")
    x = t(seconds)
    leaves = lowpass(noise(seconds), 0.24) * (0.65 + 0.35 * np.sin(2 * np.pi * 1.7 * x))
    env = np.sin(np.pi * x / seconds) ** 1.15
    return lowpass(leaves * env, 0.26) * 0.85


def wood_crack_contrast(seconds=1.4):
    """Dry brittle timber crack followed by a warm resonant living-root chime."""
    seed("wood-crack-contrast")
    x = t(seconds)
    crack_env = np.exp(-18.0 * np.maximum(0.0, x - 0.05)) * (x >= 0.05)
    crack_body = lowpass(noise(seconds), 0.32) * crack_env * 0.95
    chime_x = np.maximum(0.0, x - 0.38)
    chime_env = np.minimum(chime_x / 0.05, 1.0) * np.exp(-3.4 * chime_x) * (x >= 0.38)
    chime = (0.65 * np.sin(2 * np.pi * 329.63 * chime_x) + 0.35 * np.sin(2 * np.pi * 493.88 * chime_x)) * chime_env
    return lowpass(crack_body + chime * 0.72, 0.34) * 0.95


def flood_rain_loop(seconds=5.5):
    """Heavy 1890 storm rain and rushing muddy Batang Bayang floodwaters."""
    seed("flood-rain-loop")
    x = t(seconds)
    rain = lowpass(noise(seconds), 0.28) * 0.55
    roar = lowpass(noise(seconds), 0.09) * (0.78 + 0.22 * np.sin(2 * np.pi * 0.55 * x)) * 0.75
    env = np.minimum(x / 0.3, 1.0) * np.minimum((seconds - x) / 0.35, 1.0)
    return lowpass((rain + roar) * env, 0.26) * 0.92


def bamboo_snap_crash(seconds=1.6):
    """Hollow bamboo footbridge snapping and plunging into surging floodwaters."""
    seed("bamboo-snap-crash")
    x = t(seconds)
    snap_env = np.exp(-16.0 * x)
    hollow = np.sin(2 * np.pi * (420 - 180 * np.minimum(1.0, x * 4.0)) * x) * snap_env * 0.65
    splash_x = np.maximum(0.0, x - 0.14)
    splash = lowpass(noise(seconds), 0.22) * np.exp(-2.6 * splash_x) * (x >= 0.14) * 0.85
    sub = np.sin(2 * np.pi * (82 - 30 * (x / seconds)) * x) * np.exp(-3.2 * x) * 0.52
    return lowpass(hollow + splash + sub, 0.28) * 0.98


def thunder_distant_low(seconds=2.4):
    """Low distant tropical storm thunder rolling across the cut-off valley."""
    seed("thunder-distant-low")
    x = t(seconds)
    rumble = lowpass(noise(seconds), 0.07) * (0.7 + 0.3 * np.sin(2 * np.pi * 1.9 * x))
    sub = np.sin(2 * np.pi * (58 - 14 * (x / seconds)) * x) * 0.42
    env = np.minimum(x / 0.25, 1.0) * np.exp(-1.2 * x)
    return lowpass((rumble + sub) * env, 0.14) * 0.95


def branch_twine_creak(seconds=1.6):
    """Organic fibrous branches twisting and thickening together."""
    seed("branch-twine-creak")
    x = t(seconds)
    fibers = lowpass(noise(seconds), 0.20) * (0.6 + 0.4 * np.sin(2 * np.pi * 4.5 * x))
    wood = np.sin(2 * np.pi * (145 + 38 * (x / seconds)) * x) * 0.32
    env = np.sin(np.pi * x / seconds) ** 0.9
    return lowpass((fibers + wood) * env, 0.25) * 0.90


def vine_wrap_rustle(seconds=1.8):
    """Supple aerial banyan roots wrapping snugly around bamboo guide poles."""
    seed("vine-wrap-rustle")
    x = t(seconds)
    brush = lowpass(noise(seconds), 0.22) * (0.55 + 0.45 * np.sin(2 * np.pi * 2.8 * x))
    tap = pluck(260.0, seconds, 6.0) * 0.20
    env = np.sin(np.pi * x / seconds) ** 0.85
    return lowpass((brush + tap) * env, 0.26) * 0.88


def cambium_fuse_glow(seconds=1.8):
    """Warm harmonic bloom as two living Ficus root cambia fuse naturally."""
    x = t(seconds)
    tone = (
        0.52 * np.sin(2 * np.pi * 293.66 * x)
        + 0.36 * np.sin(2 * np.pi * 440.00 * x)
        + 0.24 * np.sin(2 * np.pi * 554.37 * x)
        + 0.16 * np.sin(2 * np.pi * 659.25 * x)
    )
    env = np.minimum(x / 0.22, 1.0) * np.exp(-1.6 * np.maximum(0.0, x - 0.22))
    return lowpass(tone * env, 0.32) * 0.72


def valley_calm_loop(seconds=6.0):
    """Calm golden-hour river shimmer and gentle afternoon valley breeze."""
    seed("valley-calm-loop")
    x = t(seconds)
    air = lowpass(noise(seconds), 0.08) * 0.48
    tone = np.sin(2 * np.pi * 220.0 * x) * 0.06
    env = np.minimum(x / 0.4, 1.0) * np.minimum((seconds - x) / 0.45, 1.0)
    return (air + tone) * env * 0.90


def wood_step_gentle(seconds=1.2):
    """Two light footsteps walking across wooden planks over the woven roots."""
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
    """Warm golden afternoon chord swell for the S05 Titian Aka payoff."""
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
    save("river-valley-loop", river_valley_loop(), out_dir)
    save("canopy-rustle", canopy_rustle(), out_dir)
    save("wood-crack-contrast", wood_crack_contrast(), out_dir)
    save("flood-rain-loop", flood_rain_loop(), out_dir)
    save("bamboo-snap-crash", bamboo_snap_crash(), out_dir)
    save("thunder-distant-low", thunder_distant_low(), out_dir)
    save("branch-twine-creak", branch_twine_creak(), out_dir)
    save("vine-wrap-rustle", vine_wrap_rustle(), out_dir)
    save("cambium-fuse-glow", cambium_fuse_glow(), out_dir)
    save("valley-calm-loop", valley_calm_loop(), out_dir)
    save("wood-step-gentle", wood_step_gentle(), out_dir)
    save("warm-swell", warm_swell(), out_dir)
    print(f"Generated custom SFX + bed ({total_sec:.2f}s) in {out_dir}")
