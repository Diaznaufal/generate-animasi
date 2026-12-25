# Projects without `src/kit/`

Use this page only for:

- **An older video** (no `video-kit.json`): keep its own files, `package.json` and `node_modules` as they are. Never run `new`, `setup`, `check`, `update` or `sounds` on it.
- **A new video on Linux** (the automation server): the shared install is not tested there yet, so make the whole video this way.

This page wins over the skills and `CLAUDE.md` where they say `new`, `setup`, `check`, `sounds`, `src/timing.ts` or "no `npm install`". Read every `src/kit/<file>` in the skills as the hand copy below. All other rules stay the same.

## Start

- No Remotion project yet: `Skill({ skill: "remotion-create" })`, then `npm install`. The project folder already holds `.motion/`, so scaffold in a temporary folder and move the files in; never overwrite `.motion/` or `public/audio/`.
- Packages: `remotion`, `@remotion/cli`, `@remotion/transitions`, `@remotion/fonts`, `@remotion/media`, `@remotion/captions`. Every `@remotion/*` package has the same version as `remotion`.
- `tsconfig.json` needs `resolveJsonModule`.

## Copies

From `motion-video-plugin/motion-kit/`, flat into `src/components/`:

| In the skills | Copy |
|---|---|
| `src/kit/Camera`, `View`, `Plane` | `Camera.tsx` (plus `View.tsx` or `Plane.tsx` when used) and `cinema/keyCurve.ts` |
| `src/kit/cinema/*` | `cinema/Cinema.tsx`, `cinema/keyCurve.ts`, and `cinema/DepthStage.tsx`, `cinema/Texture.tsx` when used |
| `src/kit/MotionKit`, `CoverBadge`, `NameTag` | the file with that name |
| `src/kit/SeriesBadge` | `SeriesBadge.tsx` and `CoverBadge.tsx` |
| `src/kit/captions`, `NarrationCaptions` | `captions.ts` and `NarrationCaptions.tsx` |
| `src/kit/fonts/*`, `src/kit/transitions/*` | `node motion-video-plugin/scripts/sync-motion-kit.mjs output/<channel-slug>/<project-slug> fonts transitions` (3D POV shot cuts only: `shot-cuts`). It writes `src/components/fonts/` and `src/components/transitions/`; install any package it lists |

The hand copies in the bridge skill (`art/`, `pov/`, `cast/`, `amal/`, `series/`) go to the same place here. They find these files in `src/components/`, so no re-export files are needed.

## Theme, timing, spec and sounds

- **`src/theme.ts`:** written per video from `.motion/style-tokens.json`, with a `themeAt(abs)` that interpolates between light states.
- **Words:** `src/world.ts` reads `public/audio/narration-words.json` and exports `at(word, nth)`, the frame a word starts. `scripts/build-spec.py` computes scene starts, camera keys, cues and QA frames from the same words.
- **Sounds:** copy the channel's `sfxGenerator` into `scripts/`, then change only the sounds this story needs.
