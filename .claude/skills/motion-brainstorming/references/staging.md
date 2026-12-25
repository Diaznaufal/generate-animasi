# Staging: 2D stage or 3D POV (3D cel as an extra, with a warning)

Every new video picks one staging at Gate 1. Two stagings are offered on every channel: `stage-2d` and `pov-3d`. The agent recommends one of the two from the reference and the idea, because 3D does not suit every video. `cel-3d` is an extra choice on every channel: it is named after the recommendation, always with its warning, and is never the recommendation. `clay-3d` is used only on request (see the end of "How to choose").

| Staging | Camera | Kit | Reference |
|---|---|---|---|
| `stage-2d` | Pans and zooms across flat or depth planes of art, like a stage seen from the stalls | `motion-kit/cinema/` (Cinema, DepthStage, Texture) | the channel's `referenceVideo` |
| `pov-3d` | Stands inside a world built in metres: walls at 3/4, camera height changes per shot, figures seen from the front and the back | `motion-kit/pov/` (+ Cinema, Texture) | No pilot yet in this channel: start from `motion-kit/pov/host.example.tsx`; the first approved pov-3d video becomes the reference (`staging.pov-3d.reference`) |
| `cel-3d` (extra choice, named with its warning) | Real 3D world in flat cel tones with a thin ink line: a free camera, lamps that paint hard bands of light, hard shadows | `motion-kit/cel/` (three.js inside Remotion) | `motion-kit/cel/film.example.js` (no published video yet) |

**When the user just says "3D"**, that means `pov-3d` (the channel's cartoon drawings, camera inside the room). "Cel", "cel tinta", "toon" or "anime" means `cel-3d`: give its warning first, then build it if the user still wants it. "Clay", "plastisin" or "playdough" means `clay-3d`, which is on request only.

Every channel offers `stage-2d` and `pov-3d` (`staging.allowed` in `style-library/channel-defaults.json`) and names `cel-3d` with a warning (`staging.withWarning`).

- **The cast is the real cost.** Each video draws its own characters, mostly in profile. In 3D every character needs a front and a back view, drawn in the same units as its side art: about 30-45 minutes per character. Without them the cast is only ever seen from the side, the look 3D is meant to leave behind. Soldiers and townsfolk use the `Person` rig, which already has front and back views (`motion-kit/pov/person.tsx`), so they cost no new art (`staging.pov-3d.cast`). Only new characters outside that rig (a ruler in period dress, an animal) need it.
- **Unattended runs** (the daily runner, "approve all") use `stage-2d`. `pov-3d` is only chosen with the user at Gate 1, and `cel-3d` only by the user after its warning.

## How to choose

Score the idea against both columns. Recommend the side with more matches, give the reason in one sentence that names the matches, and let the user decide. The user's pick always wins.

**`pov-3d` fits when:**
1. The story moves through real places the viewer could stand in: a room, a stairwell, a street, a hospital, a fair, a library.
2. "Kamu" is a person inside that world, so being there matters (POV, over the shoulder, looking up at something tall).
3. Space carries the drama: height, scale, being trapped, a frozen world you walk through, a long corridor of years.
4. Hands and bodies touch props: holding hands, a ring on a bottle, a bed, a chair, a table.
5. The reference video puts the camera inside the set.

**`stage-2d` fits when:**
1. The idea is abstract: a paradox, numbers, a graph, a scale, the brain, cause and effect.
2. The video explains with cards, diagrams, comparisons side by side, lists or quotes.
3. The visuals are symbols or icons rather than places (a heart, a battery, a coin).
4. A gag lives on flat timing: pop, squash, a sign falling in.
5. The format is built on the 2D look (the paradox series) or the deadline is tight: a 3D set takes much longer to build than 2D art. Render time is about the same (9 Dec 2026 benchmark: about 9% slower over the whole video).

When the idea is half and half, choose by the opening and the climax: where they happen in a place, `pov-3d`; where they happen in an idea, `stage-2d`.

## What the staging part of the Gate 1 message holds

Three parts, in this order:

1. **The two options and the recommendation.** `stage-2d` and `pov-3d`, each in one line, then the one you recommend with a one-sentence reason that names the matches from the lists above.
2. **One line for `cel-3d`, with its warning.** Say that `cel-3d` (a modelled 3D world in cel tones with an ink line) is also possible, and give the warning from `staging.cel-3d.warning` in the channel's defaults: it is heavy and slow.
3. **The question.** Ask the user to choose.

`cel-3d` suits a video where light and camera carry the story: a night room with a lamp, a storm, a macro push into a small object. Say so in part 2 when the idea is like that. The recommendation in part 1 still names `stage-2d` or `pov-3d`.

**Why `cel-3d` is heavy and slow:**
- Every place, prop and character is modelled in code per video. The kit has the look, the page layer and one example set, not a library of props. This takes much longer than `stage-2d` art or a `pov-3d` set.
- The cast is simple rounded parts, with no drawn faces. It does not suit a video with detailed faces or many different characters.
- Rendering needs a GPU (`--gl=angle`). 10 seconds took 21 s on a Windows PC with a GTX 1060 (25 Dec 2026). On a laptop without a dedicated GPU it has not been measured and can take much longer. The automation server has not rendered it.
- No published video uses it yet, so there is no reference video to match.

When the user picks `cel-3d` after the warning, record it with the note that the warning was given.

How to build it: `motion-kit/cel/README.md`.

**`clay-3d` is on request only.** It is not offered at Gate 1 (since 25 Dec 2026). Use it only when the user names clay. Its kit, checks and guide: `motion-kit/clay/README.md`. The cost: about 4 hours of rendering for 63 seconds on a desktop PC, with new props modelled in C++; the automation server does not render it.

Write the result in `.motion/creative-brief.md` as `Staging: stage-2d | pov-3d` (or `cel-3d` after its warning, or `clay-3d` on request) with the reason, and later as `"staging"` in `production-spec.json`. A spec without the field is `stage-2d`.

## Rules for pov-3d (from the reviews of 9 Dec 2026)

0. **Cast through `actor()`.** Give each character a `CastSpec` (`heightM`, `units`, `draw`). `draw` gets the view (`front`, `side` or `back`), the screen flip and `turn`. Side views reuse the video's art; front and back views are new. A character that turns: change its facing with `faceTurn(from, to, p)` over 8 frames or more, and pass last frame's facing as the last argument, `actor(cs, pos, face, cast, key, 1, castAt(f - 1).face)`, so the figure narrows through the swap between drawings (a card turn) instead of popping. If a character's facing is set per shot and jumps at a cut, pass it only when the frame before is in the same shot (`CAM.shotIndex(f - 1) === i`). Ease `p` so the width comes back gently when the turn ends. Keep the turn under 35 degrees a frame after easing (a half turn needs 8+ frames); faster counts as a switch and gets no card turn. Never switch a facing in one frame. Keep the channel's face rule (`style.faces` in `channel-defaults.json`). Birds and small animals anchor at the body centre so they can fly.

`scripts/check-camera-plan.mjs` checks the first two; the rest are storyboard and QA rules.

1. **Every cut changes at least two of height, angle and distance** (`minCutHeight` 0.35 m, `minCutTurn` 20°, `minCutDistanceRatio` 1.25).
2. **No straight-down or straight-up shots** (steeper than `maxDownPitch` 70° either way) without a `topDownReason`. Billboard figures look flat and odd from above or below, seated ones most of all. Use a high three-quarter over the shoulder instead. To follow a climb, keep the camera a little below the figure and move it with them.
3. **Seated figures sit at the real seat height.** Use `sitFor(seatHeight)` for the `sit` amount, and anchor someone sitting up in bed at `mattress - hipAt(1)`. A figure in bed has `legs={false}` under the blanket. Wrong heights made figures sink into a sofa or float above a bed in an earlier pilot.
4. **Text on a surface lies on that surface.** Numbers on a table, a sign, a photo or a screen are mapped with `affineTo`, never drawn as upright text.
5. **Textures are pinned to their surface.** Pass `tf={texTf(cs, worldPts)}` to every `TexOver` on a wall or floor, otherwise the grain stays on the screen while the room moves.
6. **Day skies use `daySky`**, with its gradient pinned to the horizon, a sun glow and drifting clouds. A flat sky colour reads as a painted wall. Dusk and night skies keep their own gradients.
7. **Every scene ships with the cinema layer from the start:** lighting mood, motivated lights, light beats, depth of field, motion blur and real camera moves. 3D angles alone looked "off" in the first pilot.
8. **Hands that touch are solved from one world point** with `handAt`, so they meet from every camera angle.
9. **Check every set from every shot before the full render**: walls between the camera and the subject, figures blocking the frame, props cut at the frame edge, cameras inside furniture.
