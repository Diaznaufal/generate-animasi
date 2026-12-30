import React from "react";
import { Composition } from "remotion";
import spec from "../.motion/production-spec.json";
import { loadTokenFonts } from "./kit/fonts/Fonts";
import { seriesFrames, specOverlapFrames, type SpecTransition } from "./kit/transitions/Transitions";
import { mergedStyleTokens } from "./theme";
import { LoncengPagarBidanSri } from "./LoncengPagarBidanSri";

loadTokenFonts(mergedStyleTokens);

const transitions = spec.scenes.slice(0, -1).map((s) => (s as { transition?: SpecTransition }).transition);
const durationInFrames = seriesFrames(
  spec.scenes.map((s) => s.durationInFrames),
  [specOverlapFrames(transitions, mergedStyleTokens)]
);

export const Root: React.FC = () => {
  return (
    <Composition
      id={spec.composition.id}
      component={LoncengPagarBidanSri}
      durationInFrames={durationInFrames}
      fps={spec.composition.fps}
      width={spec.composition.width}
      height={spec.composition.height}
      defaultProps={{ texture: true }}
    />
  );
};
