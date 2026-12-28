import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import spec from "../.motion/production-spec.json";
import words from "../public/audio/narration-words.json";
import sfxDurations from "./sfx-durations.json";
import { FilmGrain } from "./kit/cinema/Cinema";
import { CoverBadge } from "./kit/CoverBadge";
import { NarrationCaptions } from "./kit/NarrationCaptions";
import { wordsToCaptions } from "./kit/captions";
import { specTransition, type SpecTransition } from "./kit/transitions/Transitions";
import { getTheme, mergedStyleTokens } from "./theme";
import { S01HookKubahTerbuka } from "./scenes/S01HookKubahTerbuka";
import { S02LokasiSkala43m } from "./scenes/S02LokasiSkala43m";
import { S03AncamanRetakHujan } from "./scenes/S03AncamanRetakHujan";
import { S04RahasiaSusunanBeton } from "./scenes/S04RahasiaSusunanBeton";
import { S05WarisanUnesco } from "./scenes/S05WarisanUnesco";

export interface KubahPantheonRomaProps {
  /** Storybook texture toggle (default true; pass false for before/after QA still). */
  texture?: boolean;
}

const SCENE_COMPONENTS: Record<string, React.FC<{ texture?: boolean }>> = {
  S01_Hook_KubahTerbuka: S01HookKubahTerbuka,
  S02_Lokasi_Skala43m: S02LokasiSkala43m,
  S03_Ancaman_RetakHujan: S03AncamanRetakHujan,
  S04_Rahasia_SusunanBeton: S04RahasiaSusunanBeton,
  S05_Warisan_Unesco: S05WarisanUnesco,
};

const sfxDurMap = sfxDurations as Record<string, number>;
const publicRel = (p: string) => p.replace(/^public\//, "");

export const KubahPantheonRoma: React.FC<KubahPantheonRomaProps> = ({ texture = true }) => {
  const baseTheme = getTheme("warm");
  const captions = useMemo(() => wordsToCaptions(words), []);

  return (
    <AbsoluteFill style={{ backgroundColor: baseTheme.panel }}>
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
                <Comp texture={texture} />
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

      {/* One film grain layer above scenes, below CoverBadge and captions */}
      <FilmGrain amount={0.04} />

      {/* Channel badge and cover title from frame 0 */}
      <CoverBadge
        label={spec.cover.badge}
        title={spec.cover.title}
        titleSize={66}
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

      {/* Narration + music bed + 28 timed SFX cues */}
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
