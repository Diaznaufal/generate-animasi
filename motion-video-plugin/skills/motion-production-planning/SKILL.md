---
name: motion-production-planning
description: Use when the creative brief, script, storyboard and audio are approved and must be merged into .motion/production-spec.json before any Remotion code is written
---

# Motion Production Planning (The Master Spec)

Synthesizes the creative brief, narrative script, storyboard, audio durations, and visual assets into a single deterministic blueprint: `.motion/production-spec.json`.

---

## When to Use

- After storyboard and audio/assets are prepared.
- Before writing any Remotion React code or creating compositions.

---

## Directorial Synthesis Rules

1. **Deterministic Frame Alignment:**
   - Every scene's `durationInFrames` must be explicitly calculated based on:
     `durationInFrames = Math.max(audioDurationFrames + Math.max(15, transitionFrames), storyboardMinFrames)`
   - `transitionFrames` is the length of this scene's outgoing `whip`, `iris` or `match-zoom`, and 0 for everything else (`fade`, `cut`, `light-leak`, the last scene), so a scene that fades out is `audioDurationFrames + 15` as before. With a kit transition the pause after speech is never shorter than the transition, so narration ends before the picture changes. It is not added on top of the 15.
2. **Transition Overlap Budget:**
   - `transition.type` is `fade`, `cut`, or a kit id from `motion-video-plugin/motion-kit/transitions/transitions.json` (`whip`, `iris`, `match-zoom`, `light-leak`). `iris` and `match-zoom` need `origin: [x, y]` as shares of the frame (0 to 1), placed on the object named in the storyboard; `whip` takes `direction`.
   - A scene's `transition` is the cut out of that scene into the next. A kit transition still needs a `move` or a `reason`, like any other.
   - Write `durationInFrames` on every `fade`, `whip`, `iris` and `match-zoom`, so the arithmetic below can be read from the spec alone. A `fade` keeps the length the channel already uses (default 20 frames); a kit transition uses the `motion.transition.overlapFrames` token unless the storyboard asks for another length.
   - These four play two scenes at once. Rule 1 sets the scene length; add nothing more here.
   - `light-leak` is an overlay centred on a hard cut. It adds no frames to any scene; leave its `durationInFrames` out (it runs three times the overlap token) unless the storyboard asks for another length.
   - `startFrame` of a scene = previous scene's `startFrame` + its `durationInFrames` − the frames of the previous scene's `fade`, `whip`, `iris` or `match-zoom` (0 after `light-leak`, `cut` or none).
   - `totalDurationFrames = sum(scenes.durationInFrames) - sum(frames of fade, whip, iris and match-zoom)`, which equals the last scene's `startFrame` + its `durationInFrames`.
   - **Shot cuts (`pov-3d`, or any scene that lists `shots`):** copy a shot's `transition` from the storyboard onto that shot in the spec. It plays half before and half after the cut into the next shot of the same scene and adds or removes no frames, so none of the arithmetic above applies to it. `durationInFrames` is optional on a shot transition (default: the overlap token, three times it for `light-leak`). Shot `start` and `end` stay as they are: seconds on the video's story clock. The camera gate rejects a type that is not a kit id, a missing `origin`, a transition on the last shot of a scene, one longer than half of a shot it touches, and a `whip` into a shot with `whipIn`.
3. **Caption Contract:**
   - If the brief or script formula calls for burned-in captions, add a `captions` block with `maxWordsPerGroup`, `mergeWordsUpToChars`, `centerY` and optional `replacements`, and list `remotion-captions` as required.
4. **Sound Contract:**
   - Build the `audio` block and `sfx` cues from the approved brief and storyboard. When they keep the channel default, use `sound` in `motion-video-plugin/style-library/channel-defaults.json`: the music setting, about one cue per `secondsPerCue` seconds, and volumes inside each role's `cueVolumes.range`.
   - **No `src/kit/` (older videos, videos made on Linux):** skip the next three points. Copy the channel's `sfxGenerator` into `scripts/`, then change only the sounds this story needs. Measure any other source and match its level before using these volumes.
   - **Shared sounds first:** `node motion-video-plugin/scripts/sync-motion-kit.mjs sounds output/<channel-slug>/<project-slug> pop whoosh` copies ready-made sounds into `public/sfx/`. The names are the files in `motion-video-plugin/motion-kit/sfx/files/`. Do not write a new `generate-sfx.py`.
   - **The music bed and sounds the kit lacks** (wind, footsteps, a water drop) come from a short `scripts/make-bed.py` that imports the helpers in `src/kit/sfx/sfxlib.py`. Example: Animation Video repo `output/akal-dan-otak/_pilot-video-kit/scripts/make-bed.py` (this repo has no pilot yet). For a sound the channel's `sfxGenerator` already makes, take only that function from it. Run it from the project folder with `python` (Mac: `python3`); it needs `numpy` and `ffmpeg`.
   - **Levels:** the shared sounds match the `cueVolumes` of The Architales and Negeri Dongeng, so use those volumes as they are. A channel or format whose volumes assume quieter sounds from its own `sfxGenerator` is different: the shared `pop` and `whoosh` can be 9 to 17 dB louder. There, take the volume for the cue's role from `cueVolumes`, measure the shared sound and the reference with `ffmpeg -i <file> -af volumedetect -f null -`, and multiply the volume by `10^((reference mean - shared mean) / 20)`. The reference is the same sound in the `public/sfx/` folder of the `sfxGenerator` project, or else its sound with the same role. The result may fall below `cueVolumes.range`: the range is for the reference sounds. Do the same for any other source.
   - The sound rules apply whichever formula the brief chose. A video drops them only if the user asked for that.
5. **Camera Contract:**
   - Copy each scene's `cameraKeys`, `focusPulls`, and `staticReason` from the storyboard into the spec, retimed to real audio. Give every `transition` a `move` or a `reason`. The camera gate also rejects a kit transition that lacks its `origin` or has an unknown `direction`.
   - Run `node motion-video-plugin/scripts/check-camera-plan.mjs output/<channel-slug>/<project-slug>` and fix the plan before Gate 5. It replays the keys with the kit's own curve, so its numbers are what a build with the current kit shows: pan speed of glide and linear moves (both directions counted), the peak of each `snap` or `settle` move, zoom change per frame, and how long the camera sits still, including before the first key and after the last. A scene where the camera must hold (a card being read) takes `"holdReason"`. Keys must be in rising `at` order, one per frame. 2D keys kept under `shots` are read shot by shot (a shot boundary is a cut). For `"staging": "clay-3d"` it only checks that `src-3d/film.cpp` exists and has the spec's length, and that `cover` has a badge and title, so scenes need no `cameraKeys`. For `"staging": "pov-3d"` it replays the 3D shots too and reports how far the picture shifts per frame and how fast the subject changes size, against the limits in the channel's `staging.pov-3d` block. The script takes the camera targets of the spec's `format` when the channel has `formatOverrides` for it. If the user chose a different camera style, record it in `cameraOverride`.
   - **Cinema (channels with a `cinema` block):** give every scene a `lighting` block — `mood` (a mood id or `[{ at, mood }]` keys), `lights` (`{ x, y, radius, color, intensity?, flicker?, kind: "glow"|"pool", on? }` placed on real sources in the set: window, door, lamp, phone screen, sun), `rays` (`{ x, y, angle, length, spread, count?, color, intensity?, on? }` for god rays through windows and doors) and `beats` (`{ at, kind: "flash"|"sweep"|"pulse" }` on the key spoken word). Add `ease` (`snap`, `whip`, `settle`, `cut`) and `roll` to the camera keys that carry a beat, `drift` (px, handheld) to emotional scenes and `impacts` (frames) to big physical actions. The same script checks the channel's `cinema` targets; a user-chosen plain look goes in `cinemaOverride`.
   - **Depth stage (all channels, `depth` block):** copy each scene's `planes` (`{ id, k, anchor? }`), `ambient` and `namedMoves` (`{ move, at, seconds, beat }`) from the storyboard, retimed to the words. Camera keys keep the `CineKey` shape and may add `lens`: a key that changes only `zoom` is a physical dolly, a key that keeps `zoom` and changes `lens` is a dolly zoom (lens at most the channel's `depth.maxLens` when it sets one). Put light sources in `lighting.lights` / `lighting.rays` on every channel. The same script checks the `depth` targets; a user-chosen flat look goes in `depthOverride`.
   - **Texture (all channels, `texture` block):** add `texture: { surfaces: [{ target, layers }] }` from the storyboard, with layers from the channel's `texture.layers` and at least `texture.minSurfaces` surfaces. The same script rejects a target that is text, a card, a badge or a face; a user-chosen flat look goes in `textureOverride`.
   - If the channel's `humor.required` is `true`, stage each joke in `jokeBeats` as `{ line, at, pauseSeconds, sound, visual }`. The same script checks it.
6. **Series Contract:**
   - For a series episode, add `"series": { "id", "episode", "total", "previous", "next" }`, with project slugs or `null`, and the next episode's title from the bible as `nextTitle`. QA compares these with the recap and the next card.
7. **Required Remotion Skills Checklist:**
   - Explicitly list which official Remotion skills the implementation stage will need (e.g. `remotion-markup`, `remotion-captions`, `remotion-render`).

---

## Spec Builder (`scripts/build-spec.mjs`)

For a video with one narration track, don't type frames by hand. Exceptions: older videos and videos made on Linux use `scripts/build-spec.py` with rules 1 and 2 above (`motion-remotion-bridge/references/hand-copies.md`), and `clay-3d` has no Remotion project. A `cel-3d` video is a Remotion project: its camera keys live in `src/cel/film.js`, not in `cameraKeys`.

1. Start the shared code if `video-kit.json` does not exist yet (not on Linux): `node motion-video-plugin/scripts/sync-motion-kit.mjs new output/<channel-slug>/<project-slug>`.
2. Write `scripts/build-spec.mjs` with the helpers in `src/kit/spec-kit.mjs`. Example: Animation Video repo `output/akal-dan-otak/_pilot-video-kit/scripts/build-spec.mjs` (this repo has no pilot yet). It holds only content: scenes (word count, first word, camera keys tied to words), cues, joke beats and the other blocks above.
3. Run it from the project folder: `node scripts/build-spec.mjs`. It writes `.motion/production-spec.json`. Change the script and run it again; never edit the JSON.

- **Scene times:** `createSpec` starts each scene `lead` frames before its first word and keeps it on screen `overlap` frames into the next scene. This replaces rule 1 and the `startFrame` sum in rule 2. The other rules stay.
- **Transitions of different lengths:** `overlap` is one length for all scenes. For a scene whose cut has another length (0 for `cut` and `light-leak`), set `times[i].durationInFrames = times[i + 1].startFrame - times[i].startFrame + <transition frames>` before you call `cameraKeys`.
- **`ease`, `roll` and `lens`:** `cameraKeys` returns only `at`, `cx`, `cy` and `zoom`. Put the rest in a 7th item, `["tapi", 1, 0, 940, 800, 1.05, { ease: "snap" }]`, and merge it: `cameraKeys(id, keys).map((key, i) => ({ ...key, ...keys[i][6] }))`.
- **Keep `wordsFrom`** (it comes with `times`) on every scene: `src/timing.ts` uses it.
- **`cameraKeys` on every scene**, or `src/timing.ts` fails the typecheck. A `pov-3d` scene (its camera is in `shots`) and a scene with a `staticReason` take `[]`.

---

## Deliverable & Hard Gate

Write `.motion/production-spec.json` in the shape of `motion-video-plugin/templates/production-spec.template.json`, plus the `format`, `cover`, `captions`, `audio` and `sfx` blocks (see the example `build-spec.mjs` above).

```markdown
<HARD-GATE 5: Production Specification Approval>
Do not proceed to Remotion implementation until user approves .motion/production-spec.json.
```

## Next Step Handoff
Upon user approval:
`Skill({ skill: "motion-remotion-bridge" })`
