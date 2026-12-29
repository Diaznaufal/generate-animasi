import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, Glow, Rays, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { TexOver } from "../kit/cinema/Texture";
import { Figure } from "../art/Kit";
import {
  DarmanHeadTop,
  FarKampungRoofs,
  ForegroundPorch,
  KampungSky,
  PorchBookShelf,
  TimeLeapCard18Y,
  WoodenHandcart,
} from "../art/Props";
import { figureTheme, mixHex, themeAt } from "../theme";
import { pop, sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S04_Lompatan_TerasSepi";
const sceneSpec = spec.scenes[3];
const keys = sceneKeys(SCENE_ID) as DepthKey[];
const clock = sceneClock(SCENE_ID);

export const S04LompatanTerasSepi: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = sceneSpec.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(keys, frame, { drift: sceneSpec.drift, impacts: sceneSpec.impacts });

  const memutihF = clock.word("memutih");
  const cardPop = pop(frame, 4);
  const cardFadeOut = interpolate(frame, [Math.max(40, memutihF - 6), Math.max(58, memutihF + 14)], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const curtainSway = Math.sin(frame / 26) * 5;
  const dryLeafX = interpolate(frame, [0, sceneSpec.durationInFrames], [940, 220]);
  const dryLeafY = 1040 + Math.sin(frame / 18) * 32;
  const dryLeafRot = frame * 2.4;

  const lighting = sceneSpec.lighting as SceneLighting;

  return (
    <CineScene keys={[]} lighting={{ mood: lighting.mood, beats: lighting.beats }}>
      <DepthStage keys={keys} anchor={sceneSpec.anchor} cam={cam} dof={1.1}>
        {/* Plane 1: Calm cool dusk sky (k=40) */}
        <DepthPlane k={40}>
          <KampungSky t={t} frame={frame} sunX={800} sunY={410} night />
        </DepthPlane>

        {/* Plane 2: Silent distant kampung roofs (k=3.5) */}
        <DepthPlane k={3.5}>
          <FarKampungRoofs t={t} y={910} night />
        </DepthPlane>

        {/* Plane 3: Cutaway quiet porch roof, aged bookshelf, gently swaying window curtain (k=1.25) */}
        <DepthPlane k={1.25}>
          <g>
            {/* Cutaway roof silhouette framing the 18 TAHUN card above */}
            <TexOver
              shape={<path d="M-80 715 L540 535 L1160 715 L1160 756 L-80 756 Z" fill={mixHex(t.structure, t.panel, 0.42)} stroke={t.outline} strokeWidth={4.5} strokeLinejoin="round" />}
              layers={["wood", "under"]}
              seed={401}
            />
            {/* Porch back plaster wall */}
            <TexOver
              shape={<rect x={-80} y={752} width={860} height={540} fill={mixHex(t.alleyWall, t.panel, 0.42)} stroke={t.outline} strokeWidth={4.5} />}
              layers={["plaster", "slab"]}
              seed={402}
            />
            {/* Open wooden window with gently swaying curtain */}
            <rect x={442} y={822} width={150} height={164} rx={8} fill={mixHex(t.sky, t.panel, 0.3)} stroke={t.outline} strokeWidth={4} />
            <TexOver
              shape={
                <path
                  d={`M444 824 L502 824 Q${(494 + curtainSway).toFixed(1)} 905 ${(488 + curtainSway).toFixed(1)} 982 L444 982 Z`}
                  fill={t.clothRag}
                  stroke={t.outline}
                  strokeWidth={3.5}
                />
              }
              layers={["fabric"]}
              seed={403}
            />
            {/* Porch terrace floor */}
            <TexOver
              shape={<rect x={-240} y={1210} width={1560} height={960} fill={mixHex(t.ground, t.panel, 0.38)} stroke={t.outline} strokeWidth={4.5} />}
              layers={["patches", "sand"]}
              seed={404}
            />

            {/* Aged faded bookshelf on left */}
            <PorchBookShelf t={t} x={242} y={1212} w={218} h={272} variant="aged" />

            {/* Motivated dusk lights & rays */}
            {(lighting.lights ?? []).map((l, i) => (
              <Glow key={i} light={l} frame={frame} index={i} />
            ))}
            {(lighting.rays ?? []).map((r, i) => (
              <Rays key={i} ray={r} frame={frame} index={i} />
            ))}
          </g>
        </DepthPlane>

        {/* Plane 4: 18 TAHUN time-leap card above + aged Pak Darman seated beside parked empty handcart (k=1.0) */}
        <DepthPlane k={1.0}>
          <g>
            {/* Large untextured 18 TAHUN time leap card */}
            <g opacity={cardFadeOut}>
              <TimeLeapCard18Y t={t} x={540} y={585} frame={frame} popVal={cardPop} />
            </g>

            {/* Wooden porch chair */}
            <TexOver
              shape={<rect x={372} y={1095} width={128} height={24} rx={6} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />}
              layers={["wood"]}
              seed={408}
            />
            <TexOver
              shape={<rect x={378} y={962} width={22} height={152} rx={5} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />}
              layers={["woodV"]}
              seed={409}
            />
            <TexOver
              shape={<rect x={382} y={1118} width={20} height={122} rx={5} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />}
              layers={["woodV"]}
              seed={410}
            />
            <TexOver
              shape={<rect x={470} y={1118} width={20} height={122} rx={5} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />}
              layers={["woodV"]}
              seed={411}
            />

            {/* Aged gray-haired Pak Darman seated peacefully alone */}
            <Figure
              t={figureTheme(t, "darmanOld")}
              kind="mas"
              x={432}
              y={1242}
              scale={0.76}
              sit={0.94}
              lean={2}
              tilt={6}
              look={0.45}
              handL={{ x: 24, y: -278 }}
              handR={{ x: 64, y: -275 }}
              pin={<DarmanHeadTop t={t} kind="gray" tilt={6} look={0.45} />}
            />

            {/* Empty aged wooden handcart parked still on right */}
            <WoodenHandcart t={t} x={735} y={1248} scale={0.78} loaded={false} aged />

            {/* Single dry leaf drifting across empty porch */}
            <g transform={`translate(${dryLeafX.toFixed(1)} ${dryLeafY.toFixed(1)}) rotate(${dryLeafRot.toFixed(1)})`}>
              <path d="M-16 0 Q0 -12 18 0 Q0 12 -16 0 Z" fill={t.cardboardDark} stroke={t.outline} strokeWidth={2.5} />
            </g>

            {/* Quiet floating dust motes */}
            <Motes x={240} y={760} w={600} h={420} count={14} color={t.textSoft} size={3.2} seed={41} opacity={0.32} />
          </g>
        </DepthPlane>

        {/* Plane 5: Foreground dusk terrace edge (k=0.62) */}
        <DepthPlane k={0.62} blur={1.9}>
          <ForegroundPorch t={t} frame={frame} night />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
