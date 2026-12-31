# 3D Cel Tinta (`cel/`, staging `cel-3d`)

A 3D world drawn as flat cel tones with a thin ink line: three.js inside Remotion. At Gate 1 it is an extra choice on every channel, named with its warning (heavy and slow) and never recommended. The clay kit stays in `../clay/` and is used only when the user asks for clay by name.

**Reference:** `film.example.js`, a 10-second night kitchen scene from the Animation Video repo. Its title and chips are placeholders: replace them. No published video uses this staging yet.

## What the look is

| Part | Rule |
|---|---|
| Tones | Lit = the surface's own colour. Turned from the key light = colour x `mid`. In a cast shadow = colour x `shadow`. Edges are hard. |
| Lamp | A `PointLight` with a `distance` paints hard warm bands: full to its reach, a quarter brighter inside half its reach, nothing past it. |
| Line | One thin dark ink line on every near edge. Only the line wanders; colours stay sharp. |
| Glow | Lamp cones, dust, glints and halos are added on top (`pass: "fx"`) and are never inked. |
| Page | Badge, cover title, captions and chips are HTML over the picture (`page.js`). |

Moods (`MOODS` in `cel.js`) hold the tints per light state: `night` and `day` exist. Add a mood for a new light state; do not type tints in a film.

## Files

| File | Job |
|---|---|
| `cel.js` | The look, the render effects and the helpers: `createStage`, `add`, `group`, `mat`, `glowMat`, `GLOW`, shapes, `spring`, `pop`, `span`. |
| `page.js` | The page layer: `badge`, `title`, `cap`, `chip`, `bubble`, `note`, `flash`. |
| `CelFilm.tsx` | Mounts a film in a Remotion composition and waits for the font. |
| `film.example.js` | A full 10-second film to start from. |

## Render effects

Eleven render effects each have a switch and a strength per channel. The list is `style-library/render-fx.json`. The channel's values are in `channel-defaults.json`, block `renderFx`. Never type a strength in a film.

```js
import RFX from "../../.motion/render-fx.json";
const stage = createStage(root, fontUrl, MOODS.night, { fx: RFX });
```

- **Write the file:** `node motion-video-plugin/scripts/render-fx.mjs <channel> cel-3d --write <project>`. It is a generated copy. Write it again after the channel's values change.
- **Check the file before a render:** `node motion-video-plugin/scripts/render-fx.mjs --check <project>`.
- **Without `fx`:** the stage draws the picture of the kit before the effects (`FX_OFF`).
- **A fade or a QA still:** `stage.render({ fx: { bloom: 0.5 } })` multiplies single effects for one frame.

A switch only allows an effect. The set has to give the effect something to work on:

| Effect | What the set must have |
|---|---|
| `noise` | Surfaces with `kind: "stone"` (walls) or `kind: "paving"` (the ground). |
| `bump`, `wet`, `refl` | A ground with `kind: "paving"`. Set `userData.noMirror = true` on it. Put the sure wet patch with `tune: { puddle: [x, z, spread, boost] }`. |
| `sss` | Leaf shapes with `kind: "leaf"`, between the camera and the key light. |
| `rim` | Parts in the `hero` pass, and a key light that comes from behind the scene. With the key light on the camera's side the rim fades out. |
| `bloom` | Light sources made with `GLOW(colour)`: `add(g, ball(0.06), null, p, GLOW("#ffe9b4"))`. |
| `ao`, `shadow`, `fog`, `tone` | Nothing. They work on every set. Fog starts at `tune.fogStart` (7 m), so a room gets none. It skips the `flat` pass (a moon or a skyline behind a window). |

- **`kind: "paving"` draws its flat joint lines also with every effect off.** Size and darkness: `tune: { paver: [0.6, 0.3], joint: 0.12 }`.
- **A set with a long ground to the horizon** (a street, a field) needs `open: true` in `createStage`. Without it the far ground gets ink lines.
- **Values of one set** (puddle, fog distance, rim colour) go in `createStage(..., { tune: { ... } })`. The names and defaults are `FX_TUNE` in `cel.js`.
- **The highest strength** per effect is `max` in `render-fx.json`. The script refuses a higher value.

## Build a video

1. Start the Remotion project as usual (`sync-motion-kit.mjs new ...`).
2. Copy this folder to the video's `src/cel/`. Rename `film.example.js` to `film.js`.
3. Install three.js in the video: `npm install three@0.180.0`. Other videos do not get it.
4. Write the channel's render effects: `node motion-video-plugin/scripts/render-fx.mjs <channel> cel-3d --write <project>` (see "Render effects").
5. In `film.js`, replace the set, the cast, the camera keys and the page. Keep `export const END` equal to the spec's `composition.totalDurationFrames`.
6. Mount it: `<CelFilm create={create} />` in the composition, with the narration and sound as `<Audio>`.
7. Render stills of every shot before the full render: `npx remotion still <id> out/qa/<frame>.png --frame=<frame> --gl=angle`.
8. Render with `--gl=angle`, so Chrome draws on the GPU.

## Rules

1. **`draw(frame)` is pure.** The same frame gives the same picture in any order: no timers, no state kept between frames. Seed anything random from an index.
2. **Give every part a pass.** `scene` (default) takes light and shadow. `hero` is the same and marks the cast and props; the `rim` effect works on it. `flat` is unlit (screens, sky, liquids). `glow` is an unlit light source that blooms (`GLOW`). `fx` is an added glow.
3. **One key light and at most one painting lamp per shot.** More lights flatten the tones.
4. **Set `near` and `eps` per shot** in `stage.render`: `near` is the distance in metres where the line has full width, `eps` the smallest depth step that counts as an edge (0.02 in a room, 0.0015 in a macro shot).
5. **Keep the badge corner and the caption band clear** (badge y 236, captions centred at y 1344), as in every staging.

## Measured (25 Dec 2026, a Windows PC with a GTX 1060)

10 seconds at 1080x1920 rendered in 21 s. The same scene in raea took 53 s. A 62-second film in an earlier version of this look took 101.5 s.

## Limits

- The cast is built from simple rounded parts. A new character is modelled per video.
- The line follows object edges. It does not draw creases inside one object.
- Only `--gl=angle` was tested. The automation server has not rendered this staging.
- The render effects were tested on two sets in the Animation Video repo, on a Windows PC with a GPU. A strength above 1 was not rendered. They were not rendered on this laptop.
