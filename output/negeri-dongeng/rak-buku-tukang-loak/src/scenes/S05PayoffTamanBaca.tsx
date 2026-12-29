import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, Glow, Rays, type SceneLighting } from "../kit/cinema/Cinema";
import { Birds, DepthPlane, DepthStage, LandBloom, Motes, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { Figure, REST_L, REST_R, pose } from "../art/Kit";
import {
  CardboardBookBox,
  DarmanHeadTop,
  FarKampungRoofs,
  ForegroundPorch,
  KampungSky,
  PorchBookShelf,
  TamanBacaSignboard,
} from "../art/Props";
import { figureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S05_Payoff_TamanBaca";
const sceneSpec = spec.scenes[4];
const keys = sceneKeys(SCENE_ID) as DepthKey[];
const clock = sceneClock(SCENE_ID);

export const S05PayoffTamanBaca: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = sceneSpec.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(keys, frame, { drift: sceneSpec.drift, impacts: sceneSpec.impacts });

  const papanF = clock.word("Papan");
  const terpasangF = clock.word("terpasang");

  // Visitors walk warmly down the alley into the porch in the first half
  const walkProgress = ramp(frame, 8, 95);
  const visitor1X = interpolate(walkProgress, [0, 1], [1040, 760]);
  const visitor2X = interpolate(walkProgress, [0, 1], [1195, 922]);
  const walkPhase = walkProgress < 0.98 ? frame * 0.34 : 0;

  // New wooden shelf & signboard appear warmly
  const signPop = pop(frame, Math.max(18, papanF - 10));
  const signY = interpolate(signPop, [0, 1], [590, 668]);
  const signGleam = interpolate(frame, [Math.max(24, terpasangF - 6), Math.max(54, terpasangF + 28)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Aged Pak Darman raises hand warmly toward the new Taman Baca shelf and returning grown-up kids
  const darmanHandR = pose(
    frame,
    [
      [0, REST_R],
      [Math.max(12, papanF - 16), { x: 96, y: -318 }],
      [Math.max(30, terpasangF + 6), { x: 112, y: -328 }],
    ],
    18
  );

  const lighting = sceneSpec.lighting as SceneLighting;

  return (
    <CineScene keys={[]} lighting={{ mood: lighting.mood, beats: lighting.beats }}>
      <DepthStage keys={keys} anchor={sceneSpec.anchor} cam={cam} dof={1.1}>
        {/* Plane 1: Golden morning sky + distant birds (k=40) */}
        <DepthPlane k={40}>
          <KampungSky t={t} frame={frame} sunX={230} sunY={410} gold />
          <Birds x={160} y={320} w={840} h={210} count={5} size={13} color={t.panel} speed={1.5} seed={51} />
        </DepthPlane>

        {/* Plane 2: Far kampung roofs (k=5.5) */}
        <DepthPlane k={5.5}>
          <FarKampungRoofs t={t} y={890} />
        </DepthPlane>

        {/* Plane 3: Outside alley with warm walls, potted foliage & more visitors arriving (k=2.2) */}
        <DepthPlane k={2.2}>
          <g>
            <TexOver
              shape={<rect x={760} y={660} width={480} height={580} fill={t.alleyWall} stroke={t.outline} strokeWidth={4} />}
              layers={["stucco", "slab"]}
              seed={501}
            />
            <Foliage cx={940} cy={1120} r={54} fill={t.foliageGreen} stroke={t.outline} strokeWidth={3.5} seed={502} />
            {/* Farther visitors walking in along the alley */}
            <Figure
              t={figureTheme(t, "visitorB")}
              kind="mas"
              x={interpolate(walkProgress, [0, 1], [1110, 945])}
              y={1210}
              scale={0.54}
              flip
              walk={walkPhase}
              handL={{ x: 52, y: -320 }}
              handR={{ x: 70, y: -315 }}
            />
            <Figure
              t={figureTheme(t, "visitorA")}
              kind="wife"
              x={interpolate(walkProgress, [0, 1], [1220, 1035])}
              y={1215}
              scale={0.52}
              flip
              walk={walkPhase * 0.95}
              handL={{ x: 48, y: -315 }}
              handR={{ x: 66, y: -310 }}
            />
          </g>
        </DepthPlane>

        {/* Plane 4: Bright golden porch wall, brand new wooden bookshelf & Taman Baca signboard (k=1.25) */}
        <DepthPlane k={1.25}>
          <g>
            <TexOver
              shape={<rect x={-120} y={460} width={860} height={860} fill={mixHex(t.alleyWall, t.horizon, 0.28)} stroke={t.outline} strokeWidth={4.5} />}
              layers={["plaster", "slab"]}
              seed={504}
            />
            <TexOver
              shape={<rect x={-120} y={985} width={860} height={335} fill={t.woodNew} stroke={t.outline} strokeWidth={4} />}
              layers={["woodV"]}
              seed={505}
            />
            {/* Roof eaves & porch beam */}
            <TexOver
              shape={<rect x={-140} y={420} width={1360} height={74} fill={t.woodWarm} stroke={t.outline} strokeWidth={4.5} />}
              layers={["wood", "under"]}
              seed={506}
            />
            <TexOver
              shape={<rect x={718} y={490} width={34} height={830} fill={t.woodNew} stroke={t.outline} strokeWidth={4.5} />}
              layers={["woodV"]}
              seed={507}
            />
            {/* Warm porch floor */}
            <TexOver
              shape={<rect x={-240} y={1195} width={1560} height={960} fill={mixHex(t.ground, t.horizon, 0.35)} stroke={t.outline} strokeWidth={4.5} />}
              layers={["patches", "stone"]}
              seed={508}
            />

            {/* Brand-new wooden bookshelf brimming with fresh books */}
            <PorchBookShelf t={t} x={342} y={1202} w={252} h={308} variant="new" />

            {/* Signboard "TAMAN BACA Pak Darman" mounted above shelf */}
            <TamanBacaSignboard t={t} x={365} y={signY} popVal={signPop} gleam={signGleam} />

            {/* Golden motivated sunbeams & glow */}
            {(lighting.lights ?? []).map((l, i) => (
              <Glow key={i} light={l} frame={frame} index={i} />
            ))}
            {(lighting.rays ?? []).map((r, i) => (
              <Rays key={i} ray={r} frame={frame} index={i} />
            ))}
          </g>
        </DepthPlane>

        {/* Plane 5: Aged Pak Darman standing warmly + grown-up returning visitors carrying book boxes (k=1.0) */}
        <DepthPlane k={1.0}>
          <g>
            {/* Fresh woven mat spread across porch again */}
            <TexOver
              shape={<path d="M120 1178 L720 1178 L765 1272 L75 1272 Z" fill={t.matWoven} stroke={t.outline} strokeWidth={4} />}
              layers={["fabric"]}
              seed={510}
            />
            {/* Stacked cardboard boxes filled with clean books */}
            <CardboardBookBox t={t} x={175} y={1248} scale={0.82} />
            <CardboardBookBox t={t} x={640} y={1252} scale={0.86} />

            {/* Aged gray-haired Pak Darman standing proud and warm */}
            <Figure
              t={figureTheme(t, "darmanOld")}
              kind="mas"
              x={518}
              y={1248}
              scale={0.78}
              lean={-1}
              tilt={-5}
              look={0.45}
              handL={REST_L}
              handR={darmanHandR}
              pin={<DarmanHeadTop t={t} kind="gray" tilt={-5} look={0.45} />}
            />

            {/* Two grown-up former kampung kids carrying book boxes & smiling warmly */}
            <Figure
              t={figureTheme(t, "visitorA")}
              kind="mas"
              x={visitor1X}
              y={1252}
              scale={0.76}
              flip
              walk={walkPhase}
              tilt={-4}
              look={0.4}
              handL={{ x: 52, y: -306 }}
              handR={{ x: 84, y: -306 }}
              holdR={<CardboardBookBox t={t} x={14} y={24} scale={0.56} />}
            />
            <Figure
              t={figureTheme(t, "visitorB")}
              kind="wife"
              x={visitor2X}
              y={1258}
              scale={0.74}
              flip
              walk={walkPhase * 0.94}
              tilt={-3}
              look={0.35}
              handL={REST_L}
              handR={REST_R}
            />

            {/* Sparkling golden morning motes */}
            <Motes x={120} y={540} w={840} h={640} count={28} color={t.accent} size={4.5} seed={52} opacity={0.72} />
          </g>
        </DepthPlane>

        {/* Plane 6: Foreground sunlit porch edge & mat (k=0.62) */}
        <DepthPlane k={0.62} blur={1.7}>
          <ForegroundPorch t={t} frame={frame} matSpread />
        </DepthPlane>
      </DepthStage>

      {/* Warm golden LandBloom when "Taman Baca Pak Darman" settles on screen */}
      <LandBloom at={Math.max(30, terpasangF - 4)} length={28} x={540} y={760} color={t.accent} strength={0.85} />
    </CineScene>
  );
};
