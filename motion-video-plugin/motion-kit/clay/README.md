# clay-3d: playdough 3D films

Staging `clay-3d` (The Architales, on request only). A small C++ program draws every frame: rounded clay people, cars and props with soft shadows. It replaces Remotion for that video; narration, captions, sound effects and publishing stay the same. Reference: Animation Video repo `output/akal-dan-otak/kopi-lalu-tidur-3d` (18 Dec 2026); this repo has no clay-3d video yet.

| File | What it is |
|---|---|
| `clay.h` | The renderer: shapes, clay letters, colours, light, camera, people, props. Do not copy it into a project |
| `film.example.cpp` | Starter film: a street with two people and a car, then a bar chart |
| `clay.sh` | Build, stills, render, finish |
| `finish.py` | Cover badge and title, captions, labels and sound (called by `clay.sh finish`) |

## Make a video

Gates 1 to 5 are unchanged. `production-spec.json` needs `"staging": "clay-3d"`, `composition.totalDurationFrames`, `cover` (`{"badge": "THE ARCHITALES", "title": "2 to 5 words"}`), `captions`, `audio` and `sfx`. Run everything from the project folder, in Git Bash:

1. `mkdir -p src-3d && cp ../../../motion-video-plugin/motion-kit/clay/film.example.cpp src-3d/film.cpp`
2. Write the film: `FRAMES` equal to the spec, one set per place, acting and camera keys timed to `narration-words.json`.
3. `CLAY=../../../motion-video-plugin/motion-kit/clay/clay.sh; bash $CLAY build`
4. `bash $CLAY sheet 30 90 240 ...`: look at one still per shot and per prop that pops in. Fix, build, repeat.
5. Labels on charts: write `src-3d/clay-labels.json` (format in `finish.py`), with positions from `bash $CLAY proj <frame> x y z`.
6. `CLAY_W=270 bash $CLAY render && bash $CLAY finish out/draft.mp4`: a quick draft with sound. Send it to the user before the full render.
7. `bash $CLAY render && bash $CLAY finish out/<slug>.mp4`: the full render, in the background. Stopped halfway? Run it again and it resumes.
8. Delete `out/draft.mp4` and `out/clay/` before the upload script runs. The full-size finish has already made `out/cover.png` (frame 30).

## What the kit has

- **People:** `person()` with a `Pose` (feet, yaw, sit, droop, turn, eyes, mouth, hands, shirt, bun). `head()` alone for someone behind a window or in bed.
- **Props:** `car`, `trees`, `cup`, `steam`, `zzz`, `sparkles`, `chip` (a sign that faces the camera), `sdText` (clay letters: A-Z, 0-9 and `: ? ! . - + / %`).
- **Shapes for new props:** `sdRoundBox`, `sdCapsule`, `sdSphere`, `sdEllipsoid`, `sdCyl`, `sdTorusZ`, joined with `un()` or softly with `smin()`.
- **Timing:** `ease(t, {times}, {values})`, `pop(t, in, out)`.
- **Light:** `light(DAY)`, `light(GOLD)`, `light(NIGHT)` (data scenes).
- **Colours:** the `M_...` list, plus 16 own colours per video with `paint(i, 0xRRGGBB)` and `own(i)`.

Fixes to a shape or person that other videos can use go into `clay.h`, not into one film. `kopi_full.cpp` is older than the kit and has its own copy of the renderer; use it for ideas (phone, rice cooker, bed, toll gate, curve chart).

## Rules learned on Kopi 3D

- **-z is toward the camera, +x is right, y is up.** Metres. A person's face looks to -z at yaw 0.
- **Wrap every detailed object in a bounding shape** (see the car in the example). Without it each frame is several times slower.
- **Keep the camera out of heads, seats and roofs**, and check chips are not cut at the frame edge. Both happened, and only stills show it.
- **Scenes with labels use a locked camera** (`camKeys({...}, true)`), otherwise the text drifts off the bars.
- **Badge and title from frame 0:** the same as the 2D videos. The badge and title fade over the hook for 2.4 seconds, then the badge stays top-left. Frame the first shot so the face is not behind the title (y 430 to 740), and keep signs and labels out of the badge corner (x 50 to 310, y 240 to 300) for the whole film. Kopi 3D shipped without a badge, and its signs ("MENIT 10", "KANTUK") sit in that corner, so do not copy its layout there.
- **Keep the caption band clear:** nothing important around y 1344 of 1920.
- **Lower-case letters do not exist** in the clay font. An unknown letter is left blank.

## Machine

- **Compiler:** set `CLAY_ZIG` to a Zig executable (tested with Zig 0.15.2; `pip install ziglang==0.15.2` provides one in its `ziglang` folder), or install `clang++` or `g++`; `clay.sh` finds them.
- **Speed:** 4 to 8 seconds a frame at 1080x1920, all cores busy. Kopi 3D (1,895 frames) took about 4 hours.
- **Not for the server:** never tried on the automation server, and the daily runner does not use it.

The look follows style #595 of github.com/petergpt/cpp-3d-styles. How much code the first 10 s trial took from that repo is not recorded, so check its licence before sharing this kit outside.
Font: Nunito 900, OFL (`../fonts/licenses/nunito-OFL.txt`).
