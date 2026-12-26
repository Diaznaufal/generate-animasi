import React, { useMemo } from "react";
import { AbsoluteFill, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import spec from "../../.motion/production-spec.json";
import words from "../../public/audio/narration-words.json";
import sfxDurations from "../sfx-durations.json";
import { wordsToCaptions } from "../kit/captions";
import { FilmGrain, type GlowLight, type LightBeat, type MoodKey, type MoveEase, type RayLight } from "../kit/cinema/Cinema";
import { CoverBadge } from "../kit/CoverBadge";
import { NarrationCaptions } from "../kit/NarrationCaptions";
import { ShotCuts, specShotCuts, type ShotCut, type ShotCutType, type SpecShot } from "../kit/transitions/ShotCuts";
import { getTheme, mergedStyleTokens, T } from "../theme";
import { at as wordAt } from "../timing";
import { makeCamera, PovFrame, type Key, type ShotBase } from "./engine";
import { camSpace, v } from "./proj";
import { buildInteriorSet, buildRoadsideSet, WORLD_DEFS, type WorldState } from "./sets";

export interface LampuBengkelPovProps {
  /** Storybook texture toggle (default true; pass false for before/after QA stills). */
  texture?: boolean;
}

interface SpecShotRaw extends SpecShot {
  id: string;
  end: number;
  drift: number;
  focus: number;
  dof: number;
  keys: { at: number; pos: number[]; target: number[]; f: number; ease?: string; roll?: number }[];
}

interface PovShot extends ShotBase {
  id: string;
  sceneId: string;
  startFrame: number;
  endFrame: number;
  raw: SpecShotRaw;
}

const FPS = spec.composition.fps;
const sfxDurMap = sfxDurations as Record<string, number>;
const publicRel = (p: string) => p.replace(/^public\//, "");

// Flatten all 16 pov-3d shots directly from production-spec.json (single source of truth).
const ALL_SHOTS: PovShot[] = spec.scenes.flatMap((scene) =>
  ((scene as unknown as { shots: SpecShotRaw[] }).shots ?? []).map((s) => ({
    id: s.id,
    sceneId: scene.id,
    startFrame: Math.round(s.start * FPS),
    endFrame: Math.round(s.end * FPS),
    drift: s.drift,
    focus: s.focus,
    dof: s.dof,
    keys: s.keys.map(
      (k): Key => ({
        at: k.at,
        pos: v(k.pos[0], k.pos[1], k.pos[2]),
        target: v(k.target[0], k.target[1], k.target[2]),
        f: k.f,
        ease: (k.ease ?? "glide") as MoveEase,
        roll: k.roll ?? 0,
      }),
    ),
    raw: s,
  })),
);

const SHOT_STARTS = ALL_SHOTS.map((s) => s.startFrame);

const IMPACTS = spec.scenes.flatMap((scene) =>
  ((scene as unknown as { impacts?: number[] }).impacts ?? []).map((localAt) => ({
    at: scene.startFrame + localAt,
    amp: 0.55,
  })),
);

const CAM = makeCamera(ALL_SHOTS, SHOT_STARTS, { impacts: IMPACTS });

// Combine shot-level kit transitions with scene-level kit transitions (light-leak S05 -> S06).
const ALL_CUTS: ShotCut[] = [
  ...specShotCuts(
    ALL_SHOTS.map((s) => s.raw),
    FPS,
  ),
  ...spec.scenes.flatMap((scene, idx) => {
    const tr = (scene as unknown as { transition?: { type?: string; durationInFrames?: number } }).transition;
    const next = spec.scenes[idx + 1];
    if (!tr || !next) return [];
    if (tr.type === "light-leak" || tr.type === "whip" || tr.type === "iris" || tr.type === "match-zoom") {
      return [{ at: next.startFrame, type: tr.type as ShotCutType, frames: tr.durationInFrames ?? (tr.type === "light-leak" ? 36 : 16), seed: idx + 1 }];
    }
    return [];
  }),
];

// Absolute-frame mood timeline and light beats read from production-spec.json.
const MOOD_TIMELINE: MoodKey[] = spec.scenes.flatMap((scene) => {
  const lighting = (scene as unknown as { lighting?: { mood?: MoodKey[] } }).lighting;
  return (lighting?.mood ?? []).map((m) => ({ at: scene.startFrame + m.at, mood: m.mood }));
});

const ALL_BEATS: LightBeat[] = spec.scenes.flatMap((scene) => {
  const lighting = (scene as unknown as { lighting?: { beats?: LightBeat[] } }).lighting;
  return (lighting?.beats ?? []).map((b) => ({ ...b, at: scene.startFrame + b.at }));
});

// Key spoken-word anchor frames for physical actions (resolved once from narration-words.json).
const F_TUTUP = wordAt("tutup", 1);
const F_MENDORONG = wordAt("mendorong", 1);
const F_BEKERJA = wordAt("bekerja", 1);
const F_MELAMBAI = wordAt("melambai", 1);
const F_DULU = wordAt("dulu", 1);
const F_SAKELAR_OFF = wordAt("sakelar", 1);
const F_PADAM_S4 = wordAt("padam", 1);
const F_DIKETUK = wordAt("diketuk", 1);
const F_AMPLOP = wordAt("amplop", 1);
const F_SAKELAR_ON = wordAt("sakelar", 2);
const F_MENYALA_S7 = wordAt("menyala", 2);

const ease01 = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.67, 1),
  });

const PovStage: React.FC<{ texture: boolean }> = ({ texture }) => {
  const frame = useCurrentFrame();
  const { cam, i: shotIdx, shot } = CAM.cameraAt(frame);
  const cs = camSpace(cam);
  const mb = CAM.motionBlur(frame, cam, shotIdx);
  const activeScene = spec.scenes.find((s) => s.id === shot.sceneId) ?? spec.scenes[0];

  const isNight =
    shot.id !== "S01_1_SeberangTutup" &&
    shot.id !== "S06_1_PintuPagiBubur" &&
    shot.id !== "S06_2_MejaObatAmplop";

  const isGold = shot.sceneId === "S07_Lampu_Menyala_Lagi" || shot.id === "S06_2_MejaObatAmplop";
  const isRain = shot.sceneId === "S04_Keraguan_Hujan";

  const bulbOn =
    shot.id === "S01_2_BohlamWawan" ||
    shot.sceneId === "S02_Rutinitas_Sepi" ||
    shot.sceneId === "S03_Menolong_Malam" ||
    (shot.sceneId === "S04_Keraguan_Hujan" && frame < F_PADAM_S4) ||
    (shot.sceneId === "S07_Lampu_Menyala_Lagi" && frame >= F_SAKELAR_ON + 2);

  const shutterClosed = shot.id === "S01_1_SeberangTutup" ? ease01(frame, F_TUTUP - 18, F_TUTUP + 48) : 1;
  const doorOpen = shot.sceneId === "S06_Ketukan_Pagi" ? ease01(frame, F_DIKETUK + 6, F_DIKETUK + 38) : 0;

  let motorProgress = 0;
  if (shot.id === "S03_1_SorotMotorMasuk") {
    motorProgress = ease01(frame, shot.startFrame, F_MENDORONG + 65);
  } else if (shot.id === "S03_2_BakAirMelambai") {
    motorProgress = 1;
  } else if (shot.id === "S03_3_SeberangGelap") {
    motorProgress = 1 + ease01(frame, Math.max(shot.startFrame, F_DULU - 10), shot.endFrame);
  }

  const bubblePhase = shot.id === "S03_2_BakAirMelambai" && frame >= F_BEKERJA - 15 && frame < F_MELAMBAI ? (frame * 0.04) % 1 : 0;
  const waveAmount = shot.id === "S03_2_BakAirMelambai" ? ease01(frame, F_MELAMBAI - 10, F_MELAMBAI + 12) : 0;

  const switchReach =
    shot.id === "S04_2_SakelarPadam"
      ? ease01(frame, shot.startFrame + 6, F_SAKELAR_OFF + 2) * (1 - ease01(frame, F_PADAM_S4 + 12, F_PADAM_S4 + 45))
      : shot.id === "S07_1_SakelarMenyala"
        ? ease01(frame, shot.startFrame + 6, F_SAKELAR_ON + 2) * (1 - ease01(frame, F_MENYALA_S7 + 8, F_MENYALA_S7 + 34))
        : 0;

  const nursePlace = shot.id === "S06_2_MejaObatAmplop" ? ease01(frame, shot.startFrame + 10, F_AMPLOP + 6) : 1;
  const older = shot.sceneId === "S05_Lompatan_12_Tahun" || shot.sceneId === "S06_Ketukan_Pagi" || shot.sceneId === "S07_Lampu_Menyala_Lagi";
  const clockHour = shot.id === "S01_1_SeberangTutup" ? 17 : shot.sceneId === "S04_Keraguan_Hujan" ? 1 : 0;
  const trafficPhase = shot.id === "S05_1_Kartu12Tahun" ? (frame - shot.startFrame) / FPS : 0;

  const worldState: WorldState = {
    frame,
    sceneId: shot.sceneId,
    shotId: shot.id,
    bulbOn,
    isNight,
    isGold,
    isRain,
    shutterClosed,
    doorOpen,
    motorProgress,
    bubblePhase,
    waveAmount,
    switchReach,
    nursePlace,
    older,
    clockHour,
    trafficPhase,
  };

  const isInterior = shot.id === "S05_2_DipanDemam" || shot.sceneId === "S06_Ketukan_Pagi";
  const { ground, nodes, overlay } = isInterior ? buildInteriorSet(cs, worldState) : buildRoadsideSet(cs, worldState);

  const sceneLighting = (activeScene as unknown as { lighting?: { lights?: GlowLight[]; rays?: RayLight[] } }).lighting;
  const lights: GlowLight[] = (sceneLighting?.lights ?? []).map((l) =>
    l.on ? { ...l, on: [activeScene.startFrame + l.on[0], activeScene.startFrame + l.on[1]] } : l,
  );
  const rays: RayLight[] = sceneLighting?.rays ?? [];

  const background = isNight ? T.c.skyDeep : "url(#pov-sky)";
  const groundBlur = 0;

  return (
    <ShotCuts cuts={ALL_CUTS} frame={frame} tokens={mergedStyleTokens} matte={T.panel}>
      <PovFrame
        nodes={nodes}
        ground={ground}
        background={background}
        groundBlur={groundBlur}
        shot={{ dof: shot.dof, focus: shot.focus }}
        fz={0}
        mb={mb}
        mood={MOOD_TIMELINE}
        lights={lights}
        rays={rays}
        beats={ALL_BEATS}
        overlay={overlay}
        defs={WORLD_DEFS}
        texture={texture}
      />
    </ShotCuts>
  );
};

export const LampuBengkelPov: React.FC<LampuBengkelPovProps> = ({ texture = true }) => {
  const baseTheme = getTheme("warm");
  const captions = useMemo(() => wordsToCaptions(words), []);

  return (
    <AbsoluteFill style={{ backgroundColor: baseTheme.panel }}>
      <PovStage texture={texture} />

      {/* One film grain layer above the 3D scene, below CoverBadge and captions */}
      <FilmGrain amount={0.04} />

      {/* Channel badge and cover title from frame 0 */}
      <CoverBadge
        label={spec.cover.badge}
        title={spec.cover.title}
        titleSize={74}
        titleUntil={62}
        dockAt={74}
        centerY={385}
        titleTop={470}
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

      {/* Narration + music bed + timed SFX */}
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
