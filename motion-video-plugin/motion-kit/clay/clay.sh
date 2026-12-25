#!/usr/bin/env bash
# clay-3d build and render. Run from the video project folder (it holds src-3d/film.cpp and .motion/).
#   clay.sh build                      compile src-3d/film.cpp
#   clay.sh sheet 30 90 240 ...        small stills of those frames in one image: out/clay/sheet.png
#   clay.sh render [chunk=200]         full 1080x1920 render in chunks; run it again to resume (CLAY_W=270 = quick draft)
#   clay.sh finish out/<name>.mp4      captions, labels and sound on top of the render
#   clay.sh proj <frame> x y z         where a 3D point lands on screen (for clay-labels.json)
set -euo pipefail
KIT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
W=out/clay; mkdir -p "$W"
EXE="$W/film"; case "$(uname -s)" in MINGW*|MSYS*) EXE="$W/film.exe";; esac
ZIG="${CLAY_ZIG:-}"  # optional: path to a Zig executable; without it clang++ or g++ is used
PY=python; command -v python >/dev/null || PY=python3
cmd="${1:-}"; [ $# -gt 0 ] && shift
need() { [ -f "$EXE" ] || { echo "run 'clay.sh build' first" >&2; exit 1; }; }
case "$cmd" in
build)
  if [ -x "$ZIG" ]; then CXX=("$ZIG" c++); elif command -v clang++ >/dev/null; then CXX=(clang++ -pthread); else CXX=(g++ -pthread); fi
  "${CXX[@]}" -std=c++20 -O3 -I "$KIT" src-3d/film.cpp -o "$EXE"
  echo "built $EXE, $("$EXE" frames) frames";;
sheet)
  need; [ $# -gt 0 ] || { echo "give frame numbers" >&2; exit 1; }
  for f in "$@"; do "$EXE" "$f" "$f" 270 2 2>/dev/null; done > "$W/sheet.ppm"
  ffmpeg -loglevel error -y -f image2pipe -c:v ppm -i "$W/sheet.ppm" -vf "tile=$#x1" -frames:v 1 "$W/sheet.png"
  rm "$W/sheet.ppm"; echo "$W/sheet.png";;
render)
  need; N=$(( $("$EXE" frames) )); C=${1:-200}; PX=${CLAY_W:-1080}; mkdir -p "$W/parts"; start=$(date +%s)
  # Chunks from an older build or another chunk size must not be mixed in.
  KEY="$(cksum < "$EXE") $C $PX"; [ "$(cat "$W/parts/key" 2>/dev/null)" = "$KEY" ] || { rm -f "$W"/parts/p_*.mp4; echo "$KEY" > "$W/parts/key"; }
  : > "$W/list.txt"
  for ((a=0; a<N; a+=C)); do
    b=$((a+C-1)); [ $b -lt $N ] || b=$((N-1)); p=$(printf "p_%05d.mp4" $a); echo "file 'parts/$p'" >> "$W/list.txt"
    [ -f "$W/parts/$p" ] && continue
    "$EXE" $a $b "$PX" 1 2>/dev/null | ffmpeg -loglevel error -y -f image2pipe -framerate 30 -i - -c:v libx264 -crf 14 -preset medium -pix_fmt yuv420p "$W/parts/tmp.mp4"
    mv "$W/parts/tmp.mp4" "$W/parts/$p"; echo "frames $a-$b of $N done, $(( ($(date +%s) - start) / 60 )) min"
  done
  ffmpeg -loglevel error -y -f concat -safe 0 -i "$W/list.txt" -c copy "$W/silent.mp4"; echo "$W/silent.mp4";;
finish) "$PY" "$KIT/finish.py" "${1:?give the output mp4}";;
proj) need; "$EXE" proj "$@";;
*) sed -n '2,8p' "${BASH_SOURCE[0]}"; exit 1;;
esac
