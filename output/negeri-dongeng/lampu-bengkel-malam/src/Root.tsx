import React from "react";
import { Composition } from "remotion";
import spec from "../.motion/production-spec.json";
import { loadTokenFonts } from "./kit/fonts/Fonts";
import { mergedStyleTokens } from "./theme";
import { LampuBengkelPov } from "./pov/LampuBengkelPov";

loadTokenFonts(mergedStyleTokens);

export const Root: React.FC = () => {
  return (
    <Composition
      id={spec.composition.id}
      component={LampuBengkelPov}
      durationInFrames={spec.composition.totalDurationFrames}
      fps={spec.composition.fps}
      width={spec.composition.width}
      height={spec.composition.height}
      defaultProps={{ texture: true }}
    />
  );
};
