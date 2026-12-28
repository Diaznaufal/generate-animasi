import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import spec from "../.motion/production-spec.json";
import words from "../public/audio/narration-words.json";
import sfxDurations from "./sfx-durations.json";
import { FilmGrain } from "./kit/cinema/Cinema";
import { TextureProvider } from "./kit/cinema/Texture";
import { CoverBadge } from "./kit/CoverBadge";
import { NarrationCaptions } from "./kit/NarrationCaptions";
import { wordsToCaptions } from "./kit/captions";
import { specTransition, type SpecTransition } from "./kit/transitions/Transitions";
import { getTheme, mergedStyleTokens } from "./theme";
import { S01HookPayungGerbang } from "./scenes/S01HookPayungGerbang";
import { S02RutinitasLakbanGerbang } from "./scenes/S02RutinitasLakbanGerbang";
import { S03KeraguanPayungRobek } from "./scenes/S03KeraguanPayungRobek";
import { S04LompatanAtapBocor } from "./scenes/S04LompatanAtapBocor";
import { S05PayoffBarisanPayung } from "./scenes/S05PayoffBarisanPayung";

export interface PayungGerbangSekolahProps {
  /** Storybook texture toggle (default true; pass false for before/after QA still). */
  texture?: boolean;
}

const SCENE_COMPONENTS: Record<string, React.FC> = {
  S01_Hook_PayungGerbang: S01HookPayungGerbang,
  S02_Rutinitas_LakbanGerbang: S02RutinitasLakbanGerbang,
  S03_Keraguan_PayungRobek: S03KeraguanPayungRobek,
  S04_Lompatan_AtapBocor: S04LompatanAtapBocor,
  S05_Payoff_BarisanPayung: S05PayoffBarisanPayung,
};

const sfxDurMap = sfxDurations as Record<string, number>;
const publicRel = (p: string) => p.replace(/^public\//, "");

export const PayungGerbangSekolah: React.FC<PayungGerbangSekolahProps> = ({ texture = true }) => {
  const baseTheme = getTheme("warm");
  const captions = useMemo(() => wordsToCaptions(words), []);

  return (
    <AbsoluteFill style={{ backgroundColor: baseTheme.panel }}>
      <TextureProvider on={texture} paper={spec.texture.paper} line={spec.texture.line} ink={baseTheme.outline}>
        <TransitionSeries>
          {spec.scenes.map((scene, index) => {
            const Comp = SCENE_COMPONENTS[scene.id];
            const cut =
              index < spec.scenes.length - 1
                ? specTransition((scene as { transition?: SpecTransition }).transition, mergedStyleTokens)
                : null;
            return (
              <React.Fragment key={scene.id}>
                <TransitionSeries.Sequence durationInFrames={scene.durationInFrames}>
                  <Comp />
                </TransitionSeries.Sequence>
                {cut?.kind === "transition" ? (
                  <TransitionSeries.Transition presentation={cut.presentation} timing={cut.timing} />
                ) : null}
                {cut?.kind === "overlay" ? (
                  <TransitionSeries.Overlay durationInFrames={cut.frames}>{cut.element}</TransitionSeries.Overlay>
                ) : null}
              </React.Fragment>
            );
          })}
        </TransitionSeries>
      </TextureProvider>

      {/* One subtle film grain layer above scenes, below CoverBadge and captions */}
      <FilmGrain amount={0.04} />

      {/* Channel badge and cover title from frame 0 */}
      <CoverBadge
        label={spec.cover.badge}
        title={spec.cover.title}
        titleSize={72}
        titleUntil={46}
        dockAt={58}
        centerY={370}
        titleTop={445}
        fontFamily={baseTheme.fontDisplay}
        accentColor={baseTheme.accent}
        textColor={baseTheme.text}
        panelColor={baseTheme.panel}
      />

      {/* Burned-in word-synced captions at composition root */}
      <NarrationCaptions
        captions={captions}
        maxWordsPerGroup={spec.captions.maxWordsPerGroup}
        mergeWordsUpToChars={spec.captions.mergeWordsUpToChars}
        replacements={spec.captions.replacements}
        centerY={spec.captions.centerY}
        sideMargin={baseTheme.safeSide}
        fontFamily={baseTheme.fontDisplay}
        fontSize={baseTheme.sizeCaption}
        color={baseTheme.text}
        outlineColor={baseTheme.panel}
      />

      {/* Narration + music bed + 34 timed SFX cues */}
      <Audio src={staticFile(publicRel(spec.audio.narration.file))} volume={spec.audio.narration.volume} />
      <Audio src={staticFile(publicRel(spec.audio.music.file))} volume={spec.audio.music.volume} />
      {spec.sfx.map((cue, i) => (
        <Sequence key={`${cue.name}-${i}`} from={cue.atFrame} durationInFrames={sfxDurMap[cue.name] ?? 45}>
          <Audio src={staticFile(`sfx/${cue.name}.mp3`)} volume={cue.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
