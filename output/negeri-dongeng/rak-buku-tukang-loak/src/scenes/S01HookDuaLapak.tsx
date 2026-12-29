import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, Glow, Rays, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, GrassTuft, TexOver } from "../kit/cinema/Texture";
import { Figure, REST_L, pose } from "../art/Kit";
import {
  BookProp,
  DarmanHeadTop,
  FarKampungRoofs,
  HangingScale,
  KampungSky,
  PorchBookShelf,
  WoodenHandcart,
} from "../art/Props";
import { figureTheme, mixHex, themeAt } from "../theme";
import { sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S01_Hook_DuaLapak";
const sceneSpec = spec.scenes[0];
const keys = sceneKeys(SCENE_ID) as DepthKey[];
const clock = sceneClock(SCENE_ID);

export const S01HookDuaLapak: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = sceneSpec.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(keys, frame, { drift: sceneSpec.drift, impacts: sceneSpec.impacts });

  const darmanF = clock.word("Darman");
  const rakF = clock.word("rak");

  const sway = Math.sin(frame / 19) * 3.8;
  const clothLineSway = Math.sin(frame / 24) * 5;
  const leafSway = Math.sin(frame / 26) * 3;

  // Collector hoists scrap book bundle into scale sack
  const collectorHandR = pose(
    frame,
    [
      [0, { x: 88, y: -320 }],
      [38, { x: 112, y: -405 }],
      [78, { x: 96, y: -338 }],
    ],
    14
  );

  // Pak Darman lifts intact colorful book gently onto his porch wooden shelf
  const darmanHandR = pose(
    frame,
    [
      [0, { x: 70, y: -300 }],
      [Math.max(12, darmanF - 10), { x: 64, y: -332 }],
      [Math.max(24, rakF + 4), { x: 118, y: -355 }],
    ],
    16
  );

  const bookPlaced = interpolate(frame, [Math.max(18, rakF - 4), Math.max(30, rakF + 10)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lighting = sceneSpec.lighting as SceneLighting;

  return (
    <CineScene keys={[]} lighting={{ mood: lighting.mood, beats: lighting.beats }}>
      <DepthStage keys={keys} anchor={sceneSpec.anchor} cam={cam} dof={1.1}>
        {/* Plane 1: Sky (k=40) */}
        <DepthPlane k={40}>
          <KampungSky t={t} frame={frame} sunX={820} sunY={370} />
        </DepthPlane>

        {/* Plane 2: Far kampung roofs (k=5.5) */}
        <DepthPlane k={5.5}>
          <FarKampungRoofs t={t} y={890} />
        </DepthPlane>

        {/* Plane 3: Mid-alley houses & swaying clothesline (k=2.2) */}
        <DepthPlane k={2.2}>
          <g>
            {/* Mid left house */}
            <TexOver
              shape={<rect x={-160} y={640} width={410} height={640} fill={t.alleyWall} stroke={t.outline} strokeWidth={4} />}
              layers={["stucco", "slab"]}
              seed={101}
            />
            <path d="M-190 648 L45 545 L280 648 Z" fill={t.structure} stroke={t.outline} strokeWidth={4} strokeLinejoin="round" />
            {/* Mid right house */}
            <TexOver
              shape={<rect x={830} y={625} width={420} height={660} fill={mixHex(t.alleyWall, t.horizon, 0.25)} stroke={t.outline} strokeWidth={4} />}
              layers={["stucco", "slab"]}
              seed={102}
            />
            <path d="M800 632 L1040 532 L1280 632 Z" fill={t.structure} stroke={t.outline} strokeWidth={4} strokeLinejoin="round" />
            {/* Alley paving vanishing toward back */}
            <TexOver
              shape={<path d="M250 1120 L830 1120 L1320 2200 L-240 2200 Z" fill={t.alleyPaving} stroke={t.outline} strokeWidth={4} />}
              layers={["stone", "patches"]}
              seed={103}
            />
            {/* Distant clothesline swaying in kampung breeze */}
            <path
              d={`M235 760 Q540 ${(795 + clothLineSway).toFixed(1)} 845 752`}
              fill="none"
              stroke={t.outline}
              strokeWidth={3}
            />
            {[370, 480, 600, 710].map((cx, idx) => (
              <TexOver
                key={idx}
                shape={
                  <rect
                    x={cx - 22}
                    y={774 + (idx % 2) * 8 + clothLineSway * 0.45}
                    width={44}
                    height={56}
                    rx={6}
                    fill={[t.bookTeal, t.clothRag, t.bookYellow, t.kidShirtA][idx]}
                    stroke={t.outline}
                    strokeWidth={3}
                  />
                }
                layers={["fabric"]}
                seed={105 + idx}
              />
            ))}
          </g>
        </DepthPlane>

        {/* Plane 4: Two stalls facade — left scrap collector stall vs right Pak Darman porch (k=1.25) */}
        <DepthPlane k={1.25}>
          <g>
            {/* LEFT STALL: Zinc-roofed scrap collector */}
            <TexOver
              shape={<rect x={-70} y={660} width={455} height={580} fill={mixHex(t.alleyWall, t.ground, 0.28)} stroke={t.outline} strokeWidth={4.5} />}
              layers={["plaster", "slab"]}
              seed={110}
            />
            {/* Corrugated zinc roof */}
            <TexOver
              shape={<path d="M-95 668 L415 622 L415 668 L-95 702 Z" fill={t.zincRoof} stroke={t.outline} strokeWidth={4.5} strokeLinejoin="round" />}
              layers={["slab", "under"]}
              seed={111}
            />
            {/* Stacked scrap sacks inside left stall */}
            <TexOver
              shape={<rect x={-20} y={1035} width={142} height={155} rx={24} fill={t.sackCloth} stroke={t.outline} strokeWidth={4} />}
              layers={["fabric"]}
              seed={112}
            />
            <TexOver
              shape={<rect x={95} y={1060} width={132} height={135} rx={22} fill={mixHex(t.sackCloth, t.cardboard, 0.35)} stroke={t.outline} strokeWidth={4} />}
              layers={["fabric"]}
              seed={113}
            />
            {/* Heavy hanging iron scale on left stall */}
            <HangingScale t={t} x={338} y={692} sway={sway} load="heavy" scale={0.96} />

            {/* RIGHT SIDE: Pak Darman's warm wooden kampung porch */}
            <TexOver
              shape={<rect x={570} y={640} width={580} height={600} fill={t.alleyWall} stroke={t.outline} strokeWidth={4.5} />}
              layers={["plaster", "slab"]}
              seed={114}
            />
            {/* Wooden porch eaves & pillar */}
            <TexOver
              shape={<path d="M542 648 L1170 618 L1170 666 L542 688 Z" fill={t.woodDark} stroke={t.outline} strokeWidth={4.5} strokeLinejoin="round" />}
              layers={["wood", "under"]}
              seed={115}
            />
            <TexOver
              shape={<rect x={568} y={678} width={28} height={560} fill={t.woodWarm} stroke={t.outline} strokeWidth={4} />}
              layers={["woodV"]}
              seed={116}
            />
            {/* Open wooden house window showing warm interior */}
            <rect x={942} y={760} width={126} height={150} rx={6} fill={mixHex(t.accent, t.woodDark, 0.55)} stroke={t.outline} strokeWidth={4} />
            <line x1={1005} y1={760} x2={1005} y2={910} stroke={t.outline} strokeWidth={3.5} />
            <line x1={942} y1={835} x2={1068} y2={835} stroke={t.outline} strokeWidth={3.5} />
            {/* Porch bulb under eaves */}
            <line x1={760} y1={676} x2={760} y2={720} stroke={t.outline} strokeWidth={3.5} />
            <circle cx={760} cy={732} r={14} fill={t.accent} stroke={t.outline} strokeWidth={3.5} />
            {/* Pak Darman's colorful wooden porch bookshelf */}
            <PorchBookShelf t={t} x={832} y={1195} w={218} h={272} variant="full" />

            {/* Motivated lights & rays in set coordinates */}
            {(lighting.lights ?? []).map((l, i) => (
              <Glow key={i} light={l} frame={frame} index={i} />
            ))}
            {(lighting.rays ?? []).map((r, i) => (
              <Rays key={i} ray={r} frame={frame} index={i} />
            ))}
          </g>
        </DepthPlane>

        {/* Plane 5: Actors & handcart (k=1.0) */}
        <DepthPlane k={1.0}>
          <g>
            {/* Left scrap collector hoisting paper into scale */}
            <Figure
              t={figureTheme(t, "collector")}
              kind="mas"
              x={175}
              y={1245}
              scale={0.68}
              lean={3}
              look={0.4}
              handL={{ x: -55, y: -305 }}
              handR={collectorHandR}
              holdR={<BookProp t={t} x={6} y={-24} w={42} h={52} color={t.cardboard} rotate={14} />}
            />

            {/* Pak Darman's loaded handcart near porch */}
            <WoodenHandcart t={t} x={635} y={1252} scale={0.66} loaded />

            {/* Pak Darman placing an intact colorful book onto his porch shelf */}
            <Figure
              t={figureTheme(t, "darman")}
              kind="mas"
              x={728}
              y={1255}
              scale={0.7}
              lean={2}
              tilt={-4}
              look={0.5}
              handL={REST_L}
              handR={darmanHandR}
              pin={<DarmanHeadTop t={t} kind="cap" tilt={-4} look={0.5} />}
              holdR={
                bookPlaced < 0.92 ? (
                  <BookProp t={t} x={8} y={-22} w={44} h={56} color={t.bookRed} rotate={-10} />
                ) : null
              }
            />

            {/* Morning floating dust motes */}
            <Motes x={460} y={560} w={540} h={620} count={20} color={t.accent} size={4} seed={11} opacity={0.55} />
          </g>
        </DepthPlane>

        {/* Plane 6: Foreground alley paving & pots filling lower third outside caption band (k=0.65) */}
        <DepthPlane k={0.65} blur={1.6}>
          <g>
            <TexOver
              shape={<rect x={-360} y={1490} width={1800} height={860} fill={t.alleyPaving} stroke={t.outline} strokeWidth={4.5} />}
              layers={["stone", "patches", "under"]}
              seed={120}
            />
            <g transform={`translate(95 1565) rotate(${leafSway.toFixed(2)})`}>
              <Foliage cx={0} cy={-55} r={64} fill={t.foliageGreen} stroke={t.outline} strokeWidth={4} seed={121} />
              <path d="M-40 -10 L40 -10 L28 54 L-28 54 Z" fill={t.structure} stroke={t.outline} strokeWidth={4} strokeLinejoin="round" />
            </g>
            <g transform={`translate(985 1590) rotate(${(-leafSway * 0.9).toFixed(2)})`}>
              <GrassTuft x={0} y={0} fill={t.foliageGreen} width={155} height={118} seed={122} />
            </g>
          </g>
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
