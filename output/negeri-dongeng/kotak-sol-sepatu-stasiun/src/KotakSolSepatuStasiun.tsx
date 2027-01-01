import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import spec from "../.motion/production-spec.json";
import words from "../public/audio/narration-words.json";
import { CoverBadge } from "./kit/CoverBadge";
import { NarrationCaptions } from "./kit/NarrationCaptions";
import { wordsToCaptions } from "./kit/captions";
import { FilmGrain } from "./kit/cinema/Cinema";
import { TextureProvider } from "./kit/cinema/Texture";
import { specTransition, type SpecTransition } from "./kit/transitions/Transitions";
import sfxDurations from "./sfx-durations.json";
import { S01HookDuaLapak } from "./scenes/S01HookDuaLapak";
import { S02RutinitasJamEnam } from "./scenes/S02RutinitasJamEnam";
import { S03KeraguanTerpalBocor } from "./scenes/S03KeraguanTerpalBocor";
import { S04LompatanKemasKotak } from "./scenes/S04LompatanKemasKotak";
import { S05PayoffKunciKios } from "./scenes/S05PayoffKunciKios";
import { ALL_TOKENS, getTheme } from "./theme";

export interface KotakSolSepatuStasiunProps {
  texture?: boolean;
}

const SCENE_COMPONENTS: Record<string, React.FC> = {
  S01_Hook_DuaLapak: S01HookDuaLapak,
  S02_Rutinitas_JamEnam: S02RutinitasJamEnam,
  S03_Keraguan_TerpalBocor: S03KeraguanTerpalBocor,
  S04_Lompatan_KemasKotak: S04LompatanKemasKotak,
  S05_Payoff_KunciKios: S05PayoffKunciKios,
};

const CAPTIONS = wordsToCaptions(words);
const SFX_LEN = sfxDurations as Record<string, number>;

export const KotakSolSepatuStasiun: React.FC<KotakSolSepatuStasiunProps> = ({ texture = true }) => {
  const baseTheme = getTheme("warm");

  return (
    <AbsoluteFill style={{ backgroundColor: baseTheme.panel }}>
      <TextureProvider
        on={texture}
        paper={spec.texture.paper}
        line={spec.texture.line}
        rough={spec.texture.rough}
        ink={baseTheme.outline}
      >
        <TransitionSeries>
          {spec.scenes.map((scene, idx) => {
            const SceneComp = SCENE_COMPONENTS[scene.id];
            const cut =
              idx < spec.scenes.length - 1
                ? specTransition((scene as { transition?: SpecTransition }).transition, ALL_TOKENS)
                : null;
            return (
              <React.Fragment key={scene.id}>
                <TransitionSeries.Sequence durationInFrames={scene.durationInFrames}>
                  <SceneComp />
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

      <FilmGrain amount={0.045} />

      <CoverBadge
        label={spec.cover.badge}
        title={spec.cover.title}
        centerY={320}
        titleTop={404}
        titleSize={82}
        fontFamily={baseTheme.fontDisplay}
        accentColor={baseTheme.accent}
        textColor={baseTheme.text}
        panelColor={baseTheme.panel}
      />

      <NarrationCaptions
        captions={CAPTIONS}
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

      {/* Edge-TTS narration */}
      <Audio src={staticFile("audio/narration.mp3")} volume={spec.audio.narration.volume} />

      {/* Warm reflective music bed */}
      <Audio src={staticFile("sfx/bed.mp3")} volume={spec.audio.music.volume} />

      {/* Synchronized physical SFX and ambient loops */}
      {spec.sfx.map((cue, idx) => {
        const dur = Math.max(6, SFX_LEN[cue.name] ?? 30);
        return (
          <Sequence key={`${cue.name}-${cue.atFrame}-${idx}`} from={cue.atFrame} durationInFrames={dur}>
            <Audio src={staticFile(`sfx/${cue.name}.mp3`)} volume={cue.volume} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
