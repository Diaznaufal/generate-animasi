import React from "react";
import { Composition, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import spec from "../.motion/production-spec.json";
import words from "../public/audio/narration-words.json";
import { loadTokenFonts } from "./components/fonts/Fonts";
import { specTransition, specOverlapFrames, seriesFrames, type SpecTransition } from "./components/transitions/Transitions";
import { wordsToCaptions } from "./components/captions";
import { NarrationCaptions } from "./components/NarrationCaptions";
import { CoverBadge } from "./components/CoverBadge";
import { FilmGrain } from "./components/cinema/Cinema";
import { LandBloom } from "./components/cinema/DepthStage";
import { TextureProvider } from "./components/cinema/Texture";
import { ALL_TOKENS, getTheme } from "./theme";
import sfxDurations from "./sfx-durations.json";
import { S01Hook } from "./scenes/S01Hook";
import { S02PetaBawomataluo } from "./scenes/S02PetaBawomataluo";
import { S03SkalaOmoSebua } from "./scenes/S03SkalaOmoSebua";
import { S04AncamanGempa } from "./scenes/S04AncamanGempa";
import { S05KolongBatuUmpak } from "./scenes/S05KolongBatuUmpak";
import { S06NdriwaPasak } from "./scenes/S06NdriwaPasak";
import { S07WarisanPayoff } from "./scenes/S07WarisanPayoff";

// Load bundled fonts declared in .motion/style-tokens.json before rendering.
loadTokenFonts(ALL_TOKENS);

const SCENES: Record<string, React.FC> = {
  S01_Hook: S01Hook,
  S02_Peta_Bawomataluo: S02PetaBawomataluo,
  S03_Skala_OmoSebua: S03SkalaOmoSebua,
  S04_Ancaman_Gempa: S04AncamanGempa,
  S05_Kolong_BatuUmpak: S05KolongBatuUmpak,
  S06_Ndriwa_Pasak: S06NdriwaPasak,
  S07_Warisan_Payoff: S07WarisanPayoff,
};

const CAPTIONS = wordsToCaptions(words);
const T = getTheme("warm");

const SCENE_TRANSITIONS = spec.scenes.map((s) => ("transition" in s ? (s.transition as SpecTransition) : undefined));
const TOTAL_FRAMES = seriesFrames(
  spec.scenes.map((s) => s.durationInFrames),
  [specOverlapFrames(SCENE_TRANSITIONS, ALL_TOKENS)],
);

const OmoSebuaNias: React.FC<{ texture: boolean }> = ({ texture }) => (
  <>
    <TextureProvider on={texture} ink={T.outline}>
      <TransitionSeries>
        {spec.scenes.flatMap((scene) => {
          const Scene = SCENES[scene.id];
          const items: React.ReactNode[] = [
            <TransitionSeries.Sequence key={scene.id} durationInFrames={scene.durationInFrames}>
              <Scene />
            </TransitionSeries.Sequence>,
          ];
          const cut = specTransition("transition" in scene ? (scene.transition as SpecTransition) : undefined, ALL_TOKENS);
          if (cut?.kind === "transition") {
            items.push(
              <TransitionSeries.Transition
                key={`${scene.id}-t`}
                presentation={cut.presentation}
                timing={cut.timing}
              />,
            );
          } else if (cut?.kind === "overlay") {
            items.push(
              <TransitionSeries.Overlay key={`${scene.id}-o`} durationInFrames={cut.frames}>
                {cut.element}
              </TransitionSeries.Overlay>,
            );
          }
          return items;
        })}
      </TransitionSeries>
    </TextureProvider>
    <LandBloom at={1849} length={28} x={540} y={760} color={T.accent} strength={0.38} />
    <FilmGrain amount={0.045} />
    <CoverBadge
      label={spec.cover.badge}
      title={spec.cover.title}
      titleSize={62}
      fontFamily={T.fontDisplay}
      accentColor={T.accent}
      textColor={T.text}
      panelColor={T.panel}
    />
    <NarrationCaptions
      captions={CAPTIONS}
      maxWordsPerGroup={spec.captions.maxWordsPerGroup}
      mergeWordsUpToChars={spec.captions.mergeWordsUpToChars}
      replacements={spec.captions.replacements}
      centerY={spec.captions.centerY}
      sideMargin={60}
      fontFamily={T.fontDisplay}
      fontSize={T.sizeCaption}
      color={T.text}
      outlineColor={T.panel}
      outlineWidth={10}
    />
    <Audio src={staticFile("audio/narration.mp3")} />
    <Audio src={staticFile("sfx/bed.mp3")} volume={spec.audio.music.volume} />
    {spec.sfx.map((cue, idx) => (
      <Sequence
        key={`${cue.name}-${cue.atFrame}-${idx}`}
        from={cue.atFrame}
        durationInFrames={sfxDurations[cue.name as keyof typeof sfxDurations]}
        layout="none"
      >
        <Audio src={staticFile(`sfx/${cue.name}.mp3`)} volume={cue.volume} />
      </Sequence>
    ))}
  </>
);

export const Root: React.FC = () => (
  <Composition
    id={spec.composition.id}
    component={OmoSebuaNias}
    durationInFrames={TOTAL_FRAMES}
    fps={spec.composition.fps}
    width={spec.composition.width}
    height={spec.composition.height}
    defaultProps={{ texture: true }}
  />
);
