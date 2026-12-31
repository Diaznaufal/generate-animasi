---
name: motion-remotion-bridge
description: Use when an approved production-spec.json must become Remotion code, be previewed in Remotion Studio or be rendered to MP4
---

# Motion Remotion Bridge (Integration & Delegation Layer)

The official gateway between creative planning and the Remotion engine. Enforces Remotion best practices, coordinates official Remotion skills, manages Studio preview, and executes deterministic renders.

---

## When to Use

- After `.motion/production-spec.json` is approved.
- When generating Remotion React code, setting up compositions, running Remotion Studio, or rendering final MP4 files.

---

## Integration Checklist

### 1. Shared Code Preflight

A new video takes its kit code, packages, theme, timing and common sounds from one command. Run the `sync-motion-kit.mjs` commands from the repo root, and `npx remotion` and `npx tsc` from the project folder.

| Situation | Do |
|---|---|
| New video, no `video-kit.json` yet | `node motion-video-plugin/scripts/sync-motion-kit.mjs new output/<channel-slug>/<project-slug>` |
| `video-kit.json` exists, but `node_modules` is missing (another computer, a new worktree) | `node motion-video-plugin/scripts/sync-motion-kit.mjs setup output/<channel-slug>/<project-slug>` |
| Older video (it has `src/` but no `video-kit.json`), or any video on Linux | Follow `references/hand-copies.md` instead of this section |
| `"staging": "cel-3d"` | The `new` command above, then copy `motion-kit/cel/` to `src/cel/` and run `npm install three@0.180.0` in the video (`motion-kit/cel/README.md`) |
| `"staging": "clay-3d"` (on request only) | None of this: no Remotion |

- **What `new` makes:** `src/kit/` (locked kit code), `video-kit.json`, `package.json`, `tsconfig.json`, `remotion.config.ts`, `src/index.ts`, `src/timing.ts`, `src/theme.ts`, fonts in `public/fonts/`, and the link to the shared packages. You write `src/Root.tsx`, the scenes and the art. Commit all of it.
- **Run it before you write code.** It refuses a folder that already has `src/` or a `package.json`. `.motion/` and `public/audio/` may exist. The first run on a computer installs the packages and a browser (about 6 minutes, so run it in the background); later runs take seconds.
- **Never edit or add files in `src/kit/`.** A fix goes into `motion-video-plugin/motion-kit/`, then `node motion-video-plugin/scripts/sync-motion-kit.mjs update output/<channel-slug>/<project-slug>` brings it into this unfinished video. Code for one video goes outside `src/kit/`.
- **Never run `npm install`, `npx remotion add` or `remotion-create`** in the video. A package the kit lacks goes into `motion-kit/runtime/` (see `motion-kit/README.md`).
- **Before every render:** `node motion-video-plugin/scripts/sync-motion-kit.mjs check output/<channel-slug>/<project-slug>` must print `KIT CHECK: PASS` with no warning.
- **No voiceover:** delete `src/timing.ts`, because it reads `public/audio/narration-words.json`.

**Parts that are still copied by hand.** These read the video's own files, so they are not in `src/kit/`. Copy them from `motion-video-plugin/motion-kit/`:

| Copy | To | Re-export files it needs in `src/components/` |
|---|---|---|
| `amal/AmalKit.tsx` | `src/components/` | `keyCurve.ts` |
| `amal/SceneTrack.ts` | `src/` | none |
| `series/*` | `src/components/` | `Camera.tsx` |
| `cast/GwiPerson.tsx` | `src/cast/` | none |
| `art/Kit.tsx` | `src/art/` | none |
| `art/Stage.tsx` | `src/art/` | `Cinema.tsx`, `DepthStage.tsx` |
| `pov/*` | `src/pov/` | `Cinema.tsx`, `keyCurve.ts`, `Texture.tsx` |

A re-export file is one line that points at the locked file, so the copied part and your scenes use the same code. Never put a second copy of a locked file there: two copies of `Texture.tsx` do not share their `TextureProvider`.

```ts
// src/components/Cinema.tsx (the same for DepthStage and Texture; keyCurve.ts points at "../kit/cinema/keyCurve")
export * from "../kit/cinema/Cinema";
// src/components/Camera.tsx
export * from "../kit/Camera";
```

### 2. Load Required Remotion Skills
- Before writing any code, invoke every skill in `requiredRemotionSkills` from `.motion/production-spec.json` with the Skill tool. Listing or verifying a skill does not count.
- Always invoke `remotion-best-practices`, `remotion-markup` and `remotion-render`.
- If `production-spec.json` has a `captions` block, invoke `remotion-captions`.
- If a required skill cannot be loaded, stop and tell the user. Do not substitute remembered guidance or code copied from another project.

### 3. Read Best Practices First
- Consult `remotion-best-practices` before authoring or modifying any code.
- Key invariants:
  - `useCurrentFrame()` only inside smallest descendant components.
  - Constant timing derived from `fps` via `useVideoConfig()`.
  - Zero CSS `transition`/`animation` or Tailwind animations; use `interpolate()` with `Easing.bezier()` or `Easing.spring()`, or `spring()`.
  - Use transform shorthands (`scale`, `translate`, `rotate`) over raw `transform`.

### 4. Code Implementation Delegation
- Read `.motion/production-spec.json`.
- From `src/kit/MotionKit.tsx`, use `<CameraRig>`, `<ParallaxLayer>`, `<MotionItem>`, `usePuppetMotion`, and `<PulseRippleSVG>` matching each scene's `cameraPreset` and `objectMotionPresets`.
- **Cinema channels (channel `components` = `motion-kit/cinema/Cinema.tsx`):** from `src/kit/cinema/Cinema.tsx`, build every camera plane with `<CineLayer keys={scene.cameraKeys} depth={...} drift={scene.drift} impacts={scene.impacts} dof={14}>` instead of `<Layer>` (same keys, plus `ease`/`roll`). Wrap each scene once at the root in `<CineScene keys={scene.cameraKeys} lighting={scene.lighting} camera={{ drift: scene.drift, impacts: scene.impacts }}>` and mount one `<FilmGrain amount={0.045} />` above the scenes, below badge and captions. Keep a far backdrop at depth 0.5–0.8 and a foreground at 1.1–1.3 so depth of field and parallax read. Reference: `motion-kit/README.md`, Cinema.
- **Depth stage (all channels, `depth` block):** use `src/kit/cinema/DepthStage.tsx` and `src/kit/cinema/Cinema.tsx`. Two `glide` moves in a row that keep going the same way pass the key between them without stopping; add a hold key (same values a few frames later) where the camera must rest. Solve the camera once per frame with `depthCameraAt(keys, frame, { drift, impacts })`, pass it to `<DepthStage keys anchor cam dof={1.2}>` and draw each spec plane as `<DepthPlane k={...} anchor={...}>`, far to near (foreground `blur` about 2.5). Place labels and sparkles with `projectPoint(cam, x, y, k, anchor)` at the depth of their subject, and move objects between planes (a dish from a wall shelf to a hand) with `reproject`. Use `Rays`/`Glow`/`Flame` for the light sources, `Birds`/`Motes`/`Sway`/`flicker`/`twinkle` for ambient life, `<LandBloom>` on the land beat, and wrap the stage in `<CineScene keys={[]} lighting={{ mood, beats }}>`. Reference: `output/the-architales/tes-edge-15s` (read only, never copy it as a template) and `motion-kit/README.md`, Depth stage.
- **2D figure rig (`stage-2d`, when the cast uses it):** hand-copy `art/Kit.tsx` (section 1) and draw the characters with its `Figure` rig (theme passed as `t`; `toLocal`, `Chip`, `Mark` and `Outlined` come with it), never from another video. Per-video props go in the project copy; a fix to the rig itself goes into the kit file in the same commit.
- **Faceless person rig (when the cast uses it):** hand-copy `cast/GwiPerson.tsx` (section 1) and draw every faceless person with its `Person`, `PersonSpec` and `handAt` (colours as props; stand, sit, kneel), never from another video. Per-video props go in the project copy; a fix to the rig itself goes into the kit file in the same commit.
- **3D Cel Tinta (spec `"staging": "cel-3d"`):** three.js inside Remotion. Follow `motion-kit/cel/README.md`: write `src/cel/film.js` from `film.example.js`, mount it with `CelFilm`, and render with `--gl=angle`.
- **Clay 3D (spec `"staging": "clay-3d"`, on request only):** no Remotion. Follow `motion-kit/clay/README.md`: write `src-3d/film.cpp`, then build, render and finish with `motion-kit/clay/clay.sh`.
- **3D POV (spec `"staging": "pov-3d"`, all channels):** hand-copy `pov/proj.ts`, `pov/engine.tsx` and `pov/fx.tsx` with their re-export files (section 1), write the channel's render effects with `node motion-video-plugin/scripts/render-fx.mjs <channel> pov-3d --write <project>` (how to use them: `motion-kit/README.md`, "Efek render"), then write `src/pov/host.tsx` from the project's theme (template: `motion-kit/pov/host.example.tsx`). Give each scene `"cameraKeys": []` in the spec next to its `shots`: `src/timing.ts` needs the field.
  - **Shot transitions:** when any shot in the spec has a `transition`, wrap the 3D frame (`<PovFrame>`, not the captions, badge or cards) in `<ShotCuts cuts={specShotCuts(shots, fps)} frame={storyFrame} matte={background}>` from `src/kit/transitions/ShotCuts.tsx`. `shots` is every scene's `shots` in order, read from the spec; `frame` is story time in frames (the same value the 3D camera is sampled with, story seconds × fps); `matte` is the colour passed to `<PovFrame background>`. Pass `tokens` when the project has style tokens. Do not write cut frames or types in code. Reference: `motion-kit/README.md`, Transisi antar-scene.
  - **Cast:** give each character a `CastSpec` and place it with `actor()`. Side views reuse the video's art; front and back views are drawn new in the same units, keeping the channel's face rule. For a character that turns, turn the facing with `faceTurn` over 8+ frames and pass last frame's facing to `actor()` (last argument) for the card turn; `figure()` (the `Figure` rig) takes the same last argument; give `handAt` the width from `figureWidth` so hands stay on target during the turn.
  - **`Person` rig (soldiers and townsfolk, `staging.pov-3d.cast` in `channel-defaults.json`):** also hand-copy `pov/person.tsx`, `pov/Figure.tsx`, `art/Kit.tsx` and `art/Stage.tsx`, and add an `export const T` to `src/theme.ts` (fields: `GlobalTheme` in `art/Kit.tsx`; `mixHex` comes from `./kit/theme`). The kit's `art/` is the one source of this rig: do not copy it from another video, and put a fix to the rig itself into the kit file in the same commit. Then use `figure`, `sitFor`, `hipAt` and `handAt`.
  - **Sets:** build each set as a function of `CamSpace` from `box`, `flat`, `cylinder` and `sprite`.
  - **Render:** read the shots from the spec into `makeCamera`, and render through `PovFrame` (mood, lights, rays, beats, depth of field, motion blur). Register it as its own composition with its own entry `src/pov/index.ts`.
  - **Required in every set:**
    - pass `tf={texTf(cs, worldPts)}` to every wall and floor `TexOver`;
    - use `daySky` for day skies and `affineTo` for flat text and reflections;
    - clip reflections to their glass;
    - clip anything rising out of a hole (a well, a pit) to the space above the hole's rim.
  - **Before the full render:** render stills of every shot, and check for:
    - a wall in front of the subject;
    - figures blocking the frame;
    - figures seen from straight above or straight below;
    - props cut at the frame edge;
    - cameras inside furniture.
  - **Reference:** `motion-video-plugin/skills/motion-brainstorming/references/staging.md` and `motion-kit/README.md`, 3D POV.
- **Storybook texture (all channels, `texture` block):** from `src/kit/cinema/Texture.tsx`: give the composition a `texture` prop (default `true`) and wrap the depth stage in `<TextureProvider on={texture} ink={theme.outline}>`. Draw each `spec.texture.surfaces` target with `<TexOver shape={...} layers={...} />` (or `overlay` over shared art you must not edit), crowns and bushes with `<Foliage>`, big foreground grass with `<GrassTuft>`. Keep captions, badges, cards, text, faces and characters outside it, and leave `Rough` off. Render a still with `--props='{"texture":false}'` for the before/after QA. Reference: `motion-kit/README.md`, Tekstur buku cerita.
- **Plain 2D camera:** for every scene with `cameraKeys`, drive `<Layer>` from `src/kit/Camera.tsx` with `sceneKeys(id)` from `src/timing.ts`. Two moves in a row that keep going the same way do not stop at the key between them. Do not retype keys in scene code, and do not copy camera code from another video.
- **For `painted-ai-layers` (S6):** hand-copy `series/PaintedStage.tsx` (`World`, `Backdrop`, `Paint`, `Ripple`), `PaintedEffects.tsx` and `SeriesTheme.ts` (section 1). Structure each scene using multi-plane `<World keys={cameraKeys} depth={...}>` (Backdrop ~0.55, Midground subject ~0.92 with subtle breath/ripple, Foreground subject ~1.25) so virtual camera pan and zoom produce true physical parallax depth.
- **Fonts (every video):** the files are already in `public/fonts/`. In `Root.tsx`, at module level, call `loadTokenFonts({ ...styleTokens.tokens, ...styleTokens.projectExtensions })` from `src/kit/fonts/Fonts.ts`, where `styleTokens` is the imported `.motion/style-tokens.json`. No `await`: the loader holds the render itself. Pass the same merged map as `tokens` to the transitions. Scenes take `fontFamily` from the `type.family.*` tokens and never type a font name. If the render log prints `[motion-kit fonts] not bundled`, stop: add the family to `motion-kit/fonts/fonts.json` (file and licence) or change the token.
- **Scene transitions:** when any `scene.transition.type` is a kit id (`whip`, `iris`, `match-zoom`, `light-leak`), build the root timeline with `<TransitionSeries>` and get each cut from `specTransition(scene.transition, tokens)` (a scene's `transition` is the cut out of that scene, so it sits between that scene and the next) in `src/kit/transitions/Transitions.tsx`. A result of kind `transition` goes in `<TransitionSeries.Transition>`, kind `overlay` in `<TransitionSeries.Overlay>`, and `null` (`cut`, `none`, `continuous-camera`) means no element. Check that each scene then starts on its `startFrame` in the spec; if it does not, the plan's durations are wrong, so fix the spec, not the code. A spec with only `fade`, `cut` or camera moves keeps the layout the project already uses. Do not name a transition, a length or a colour in `Root.tsx`. Composition length is `seriesFrames(sceneFrames, [specOverlapFrames(transitions, tokens)])`. Reference: `motion-kit/README.md`, Transisi antar-scene, and `examples/style-preview/src/KitShowcase.tsx`.
- Implement each `focusPulls` entry with `ease()` on the layers' `blur`, and each transition's `move` by continuing the camera through the fade with the same curve in both scenes (see `motion-kit/README.md`).
- Scaffold scene files under `src/scenes/` using `remotion-markup` conventions:
  - `src/scenes/Scene1_Hook.tsx`
  - `src/scenes/Scene2_Driver.tsx`
  - ...
- If the spec has a `captions` block, mount one `<NarrationCaptions>` (`src/kit/NarrationCaptions.tsx`) at the composition root above the scenes. Build its input from `public/audio/narration-words.json` with `wordsToCaptions()` (`src/kit/captions.ts`), and pass values from the spec and semantic tokens. A single narration track spans every scene, so one root overlay is correct here. A project with separate captioned clips keeps captions inside each clip's sequence, as `remotion-captions` describes. Do not copy a `Captions` component from another project.
- **Badge and cover title on every video:** mount one `<CoverBadge>` (`src/kit/CoverBadge.tsx`) at the composition root, above the scenes and below the captions. `label` is the channel's `cover.badge` in `channel-defaults.json`; a series episode uses `SeriesBadge` with the bible's badge text instead. `title` is a short cover title (2 to 7 words) that names who or what the story is about, so the cover alone tells the topic ("Rahasia Benteng Terluas di Buton", not "Hari yang Amat Sulit"), and doesn't give away the reveal. Pass `titleSize` when the title would wrap to three lines. Colors and font come from semantic tokens. After rendering, export `out/cover.png` with `npx remotion still <id> out/cover.png --frame=30`. See `motion-kit/README.md`, CoverBadge.
- **Time scenes from words, not numbers.** `src/timing.ts` gives `at(word, nth)` (absolute frame), `sceneClock(id).word(word, nth)` (frame inside the scene), `sceneKeys(id)`, `pop`, `ramp` and `stride`. `scripts/build-spec.mjs`, written in `motion-production-planning`, uses the same word lookup. A re-recorded narration then needs only `node scripts/build-spec.mjs`.
- **Light from the absolute frame:** when the palette changes across scenes, export `themeAt = themeTimeline([{ light: "warm" }, { light: "night", from: <frame> }])` from `src/theme.ts` and call it with the absolute frame, so a scene cut never jumps colour. `getTheme(light)` gives one light; every `color.prop.<name>` token is `t.<name>`. For a token it does not return (such as `color.outline.ink`), export a constant from `src/theme.ts` that reads it from the tokens; never type a hex value.
- **Deep zoom:** for a zoom past about 3×, use `src/kit/View.tsx` (or `Plane.tsx`, which adds `depth`) instead of `Layer`, so the art stays sharp.
- Register master `<Composition>` in `src/Root.tsx` with dimensions and `durationInFrames` matching `production-spec.json`.
- Wire audio via `<Audio src={staticFile("audio/...")} />` from `@remotion/media`.

### 5. Studio Preview Coordination
- Launch interactive preview in background via `remotion-studio` (`npx remotion studio --no-open` or open browser).
- Give user local preview URL (e.g. `http://localhost:3000`).

### 6. Delegated Rendering Execution
- Run `node motion-video-plugin/scripts/sync-motion-kit.mjs check output/<channel-slug>/<project-slug>` first (videos with `video-kit.json`). Do not render on a FAIL or a warning.
- Render final video via official `remotion-render` skill:
  ```bash
  npx remotion render [composition-id] out/render-raw.mp4
  ```
- Master the audio. Every channel uses the same loudness target, and the script fails if the result misses it:
  ```bash
  node motion-video-plugin/scripts/master-audio.mjs out/render-raw.mp4 out/[video-name].mp4
  ```
- Export key QA stills for verification:
  ```bash
  npx remotion render [composition-id] out/qa-stills --frames=[qa_frame_list] --image-format=png
  ```

### 7. Error Handling & Interception
- If bundling or rendering fails:
  - Isolate the error to specific scene component.
  - Fix Remotion React syntax without mutating `.motion/` creative files.
  - Re-render.

---

## Next Step Handoff
Once render completes and files exist in `out/`:
`Skill({ skill: "motion-video-qa" })`
