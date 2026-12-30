import React from "react";
import { Composition } from "remotion";
import spec from "../.motion/production-spec.json";
import { KacamataLoketKelurahan } from "./KacamataLoketKelurahan";
import { loadTokenFonts } from "./kit/fonts/Fonts";
import { seriesFrames, specOverlapFrames, type SpecTransition } from "./kit/transitions/Transitions";
import { ALL_TOKENS } from "./theme";

loadTokenFonts(ALL_TOKENS);

const SCENE_FRAMES = spec.scenes.map((scene) => scene.durationInFrames);
const TRANSITIONS = spec.scenes.map((scene) => (scene as { transition?: SpecTransition }).transition);
const TOTAL_FRAMES = seriesFrames(SCENE_FRAMES, [specOverlapFrames(TRANSITIONS, ALL_TOKENS)]);

export const Root: React.FC = () => (
  <Composition
    id={spec.composition.id}
    component={KacamataLoketKelurahan}
    durationInFrames={TOTAL_FRAMES}
    fps={spec.composition.fps}
    width={spec.composition.width}
    height={spec.composition.height}
    defaultProps={{ texture: true }}
  />
);
