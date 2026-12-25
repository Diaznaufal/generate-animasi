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
| `cel.js` | The look and the helpers: `createStage`, `add`, `group`, `mat`, `glowMat`, shapes, `spring`, `pop`, `span`. |
| `page.js` | The page layer: `badge`, `title`, `cap`, `chip`, `bubble`, `note`, `flash`. |
| `CelFilm.tsx` | Mounts a film in a Remotion composition and waits for the font. |
| `film.example.js` | A full 10-second film to start from. |

## Build a video

1. Start the Remotion project as usual (`sync-motion-kit.mjs new ...`).
2. Copy this folder to the video's `src/cel/`. Rename `film.example.js` to `film.js`.
3. Install three.js in the video: `npm install three@0.180.0`. Other videos do not get it.
4. In `film.js`, replace the set, the cast, the camera keys and the page. Keep `export const END` equal to the spec's `composition.totalDurationFrames`.
5. Mount it: `<CelFilm create={create} />` in the composition, with the narration and sound as `<Audio>`.
6. Render stills of every shot before the full render: `npx remotion still <id> out/qa/<frame>.png --frame=<frame> --gl=angle`.
7. Render with `--gl=angle`, so Chrome draws on the GPU.

## Rules

1. **`draw(frame)` is pure.** The same frame gives the same picture in any order: no timers, no state kept between frames. Seed anything random from an index.
2. **Give every part a pass.** `scene` (default) takes light and shadow. `hero` is the same today and marks the cast and props. `flat` is unlit (screens, sky, liquids). `fx` is an added glow.
3. **One key light and at most one painting lamp per shot.** More lights flatten the tones.
4. **Set `near` and `eps` per shot** in `stage.render`: `near` is the distance in metres where the line has full width, `eps` the smallest depth step that counts as an edge (0.02 in a room, 0.0015 in a macro shot).
5. **Keep the badge corner and the caption band clear** (badge y 236, captions centred at y 1344), as in every staging.

## Measured (25 Dec 2026, a Windows PC with a GTX 1060)

10 seconds at 1080x1920 rendered in 21 s. The same scene in raea took 53 s. A 62-second film in an earlier version of this look took 101.5 s.

## Limits

- The cast is built from simple rounded parts. A new character is modelled per video.
- The line follows object edges. It does not draw creases inside one object.
- Only `--gl=angle` was tested. The automation server has not rendered this staging.
