"""Cover badge and title, captions, data labels and sound for a clay-3d render. Run by `clay.sh finish out/<name>.mp4` in the project folder.

Reads .motion/production-spec.json (composition, captions, audio, sfx), the narration word times
(audio.narration.wordTimings, default public/audio/narration-words.json) and, if present, src-3d/clay-labels.json:
  [{"from": 37.45, "to": 42.2, "x": 540, "y": 262, "text": "Kadar kafein", "small": false}]
The badge and cover title come from the spec's `cover`: {"badge": "THE ARCHITALES", "title": "Benteng Terluas"}. They look
and move like motion-kit/CoverBadge.tsx, with the same optional names and defaults (titleSize, titleTop, titleUntil,
dockAt, centerY, dockX, dockY). A full-size render also writes out/cover.png (frame `stillFrame`, default 30).

Sound plays as in a Remotion episode: narration from 0, music at its volume, each sfx cue at `atFrame` and `volume`
(cut to `durationInFrames` when the cue has one). Sfx files: public/sfx/<name>.mp3.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

KIT = Path(__file__).resolve().parent
P = Path.cwd()
W = P / "out/clay"
load = lambda p: json.loads((P / p).read_text(encoding="utf-8"))
spec = load(".motion/production-spec.json")
fps = spec["composition"].get("fps", 30)
total = spec["composition"]["totalDurationFrames"] / fps
words = load(spec["audio"]["narration"].get("wordTimings", "public/audio/narration-words.json"))
cap = {"maxWordsPerGroup": 2, "mergeWordsUpToChars": 4, "centerY": 1344, "replacements": [], **spec.get("captions", {})}
audio = spec["audio"]


def media(ref):
    """Spec paths are written from the project root or from public/."""
    for base in (P, P / "public"):
        if (base / ref).is_file():
            return str(base / ref)
    sys.exit(f"missing audio file: {ref}")


clean = lambda s: re.sub(r"[.,?!\"'“”]", "", s)
ends = lambda s: re.search(r"[.,?!][\"'”]?$", s) is not None


def replacement(i):
    for r in cap["replacements"]:
        if [clean(w["text"]).lower() for w in words[i:i + len(r["words"])]] == r["words"]:
            return r
    return None


groups, i = [], 0
while i < len(words):
    r = replacement(i)
    n = len(r["words"]) if r else 1
    if not r and cap["maxWordsPerGroup"] > 1 and i + 1 < len(words) and not replacement(i + 1) \
            and len(clean(words[i]["text"])) <= cap["mergeWordsUpToChars"] and not ends(words[i]["text"]):
        n = 2
    text = r["text"] if r else " ".join(clean(w["text"]) for w in words[i:i + n])
    groups.append((text, words[i]["start"], words[i + n - 1]["end"]))
    i += n


def ts(t):
    cs = round(t * 100)
    return f"{cs // 360000}:{cs // 6000 % 60:02d}:{cs // 100 % 60:02d}.{cs % 100:02d}"


safe = lambda s: s.replace("{", "(").replace("}", ")")
events = []
for k, (text, start, end) in enumerate(groups):
    stop = min(end + 0.35, groups[k + 1][1] if k + 1 < len(groups) else total)
    events.append(f"Dialogue: 1,{ts(start)},{ts(max(stop, start + 0.05))},Cap,,0,0,0,,{{\\pos(540,{cap['centerY']})}}{safe(text)}")
labels = load("src-3d/clay-labels.json") if (P / "src-3d/clay-labels.json").is_file() else []
for l in labels:
    events.append(f"Dialogue: 0,{ts(l['from'])},{ts(l['to'])},{'Small' if l.get('small') else 'Lab'},,0,0,0,,"
                  f"{{\\pos({l['x']},{l['y']})\\fad(180,200)}}{safe(l['text'])}")

# Badge and cover title from frame 0, then the badge docks top-left: motion-kit/CoverBadge.tsx redrawn in ASS.
cover = {"titleSize": 104, "titleTop": 520, "titleUntil": 54, "dockAt": 72, "centerY": 430, "dockX": 60, "dockY": 250,
         "stillFrame": 30, **spec.get("cover", {})}
if not cover.get("badge") or not cover.get("title"):
    sys.exit('production-spec.json needs "cover": {"badge": ..., "title": ...}: every video shows both from frame 0')
EM = 1.364  # ASS font size is the line height; CSS font size is the em (Nunito: 1.364 em per line)
ACCENT, TEXT, PANEL = "&H2FB6F4&", "&HEAF6FB&", "&H3B3426&"  # F4B62F, FBF6EA, 26343B as in the channel's tokens
badge, BS = cover["badge"].upper(), 34
bw, bh, br = len(badge) * BS * 0.68 + 70, BS * 1.9, BS * 0.95
k = br * 0.448
pill = (f"m {br:.0f} 0 l {bw - br:.0f} 0 b {bw - k:.0f} 0 {bw:.0f} {k:.0f} {bw:.0f} {br:.0f} b {bw:.0f} {bh - k:.0f} {bw - k:.0f} {bh:.0f} {bw - br:.0f} {bh:.0f} "
        f"l {br:.0f} {bh:.0f} b {k:.0f} {bh:.0f} 0 {bh - k:.0f} 0 {br:.0f} b 0 {k:.0f} {k:.0f} 0 {br:.0f} 0")


def badge_at(start, stop, dock):
    s, a = 1 - dock * 0.36, f"&H{round((0.4 * dock) * 255):02X}&"
    x, y = 540 - bw / 2 + (cover["dockX"] - 540 + bw / 2) * dock, cover["centerY"] + (cover["dockY"] - cover["centerY"]) * dock
    size = f"\\fscx{s * 100:.2f}\\fscy{s * 100:.2f}\\alpha{a}"
    when = f"{ts(start / fps)},{ts(stop / fps)}"
    events.append(f"Dialogue: 2,{when},Cover,,0,0,0,,{{\\an7\\pos({x:.2f},{y:.2f}){size}\\bord{4 * s:.2f}\\1c{PANEL}\\3c{ACCENT}\\p1}}{pill}{{\\p0}}")
    events.append(f"Dialogue: 3,{when},Cover,,0,0,0,,{{\\an5\\pos({x + bw * s / 2:.2f},{y + bh * s / 2:.2f}){size}\\bord0\\fsp2"
                  f"\\fs{BS * EM:.1f}\\1c{ACCENT}}}{safe(badge)}")


badge_at(0, cover["dockAt"], 0)
for f in range(18):
    p = f / 18
    badge_at(cover["dockAt"] + f, cover["dockAt"] + f + 1, p * p * (3 - 2 * p))
badge_at(cover["dockAt"] + 18, round(total * fps), 1)

tw = cover["title"].split()
wide = lambda size, line: len(line) * 0.6 * size
size, lines = cover["titleSize"], [cover["title"]]
if wide(size, cover["title"]) > 960 and len(tw) > 1:  # two lines, as even as possible
    lines = min(([" ".join(tw[:n]), " ".join(tw[n:])] for n in range(1, len(tw))), key=lambda two: max(map(len, two)))
size = min(size, size * 960 / max(wide(size, l) for l in lines))
fade = (round(cover["titleUntil"] / fps * 1000), round((cover["titleUntil"] + 12) / fps * 1000))
for n, line in enumerate(lines):
    y = cover["titleTop"] + size * 1.05 * (n + 0.5)
    events.append(f"Dialogue: 2,{ts(0)},{ts((cover['titleUntil'] + 12) / fps)},Cover,,0,0,0,,{{\\an5\\pos(540,{y:.1f})\\fs{size * EM:.1f}\\bord7"
                  f"\\1c{TEXT}\\3c{PANEL}\\fade(0,0,255,0,0,{fade[0]},{fade[1]})}}{safe(line)}")

style = lambda name, size, colour, line: (f"Style: {name},Nunito ExtraLight Black,{size},{colour},{colour},&H003B3426,&H00000000,"
                                          f"0,0,0,0,100,100,0,0,1,{line},0,5,40,40,0,1")
W.mkdir(parents=True, exist_ok=True)
(W / "captions.ass").write_text("\n".join([
    "[Script Info]", "ScriptType: v4.00+", "PlayResX: 1080", "PlayResY: 1920", "WrapStyle: 2", "", "[V4+ Styles]",
    "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, "
    "StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
    style("Cap", 62, "&H00EAF6FB", 5), style("Lab", 58, "&H00EAF6FB", 4), style("Small", 34, "&H00CDDDE2", 3), style("Cover", 46, "&H00EAF6FB", 0), "",
    "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text", *events, ""]), encoding="utf-8")
# ffmpeg's subtitles filter cannot take a Windows drive path, so the font sits next to the .ass file.
(W / "fonts").mkdir(exist_ok=True)
(W / "fonts/nunito-900.ttf").write_bytes((KIT / "fonts/nunito-900.ttf").read_bytes())

inputs = ["-i", "silent.mp4", "-i", media(audio["narration"]["file"])]
fc, mix = [f"[1:a]apad=whole_dur={total}[nar]"], ["[nar]"]
if audio.get("music"):
    inputs += ["-i", media(audio["music"]["file"])]
    fc.append(f"[2:a]volume={audio['music']['volume']},apad=whole_dur={total}[bed]")
    mix.append("[bed]")
for k, cue in enumerate(spec.get("sfx", [])):
    n = inputs.count("-i")
    inputs += ["-i", media(cue.get("file", f"sfx/{cue['name']}.mp3"))]
    ms = round(cue["atFrame"] / fps * 1000)
    trim = f"atrim=0:{cue['durationInFrames'] / fps}," if cue.get("durationInFrames") else ""
    fc.append(f"[{n}:a]{trim}volume={cue.get('volume', 1)},adelay={ms}:all=1[c{k}]")
    mix.append(f"[c{k}]")
fc.append(f"{''.join(mix)}amix=inputs={len(mix)}:normalize=0:duration=longest,atrim=0:{total}[a]")
fc.append("[0:v]subtitles=captions.ass:fontsdir=fonts[v]")
out = (P / sys.argv[1]).resolve()
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", *inputs, "-filter_complex", ";".join(fc), "-map", "[v]", "-map", "[a]",
                "-c:v", "libx264", "-crf", "17", "-preset", "slow", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k",
                "-t", f"{total:.4f}", "-movflags", "+faststart", str(out)], cwd=W, check=True)
width = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=width", "-of", "csv=p=0", str(out)],
                       capture_output=True, text=True, check=True).stdout.strip()
if width == "1080":
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", f"{(cover['stillFrame'] + 0.5) / fps - 1 / fps:.4f}", "-i", str(out),
                    "-frames:v", "1", str(P / "out/cover.png")], check=True)
print(f"{len(groups)} caption groups, {len(labels)} labels, {len(spec.get('sfx', []))} sfx cues, {total:.2f} s -> {out}")
