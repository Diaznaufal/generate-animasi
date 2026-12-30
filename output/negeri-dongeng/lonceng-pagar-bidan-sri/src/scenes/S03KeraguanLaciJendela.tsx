import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt, flicker, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { Figure } from "../art/Kit";
import { BrassGateBell, LeatherMedicalBag, PorchBulb, RainStreaks, VillageSky } from "../art/Props";
import { figureTheme, mixHex, themeAt } from "../theme";
import { ramp, sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S03_Keraguan_LaciJendela";
const sceneSpec = spec.scenes[2];
const keys = sceneKeys(SCENE_ID) as DepthKey[];
const anchor = sceneSpec.anchor;

export const S03KeraguanLaciJendela: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = sceneSpec.startFrame + frame;
  const t = themeAt(absFrame);
  const clock = sceneClock(SCENE_ID);

  const cam = depthCameraAt(keys, frame, { drift: sceneSpec.drift, impacts: sceneSpec.impacts });

  const lampFlick = flicker(frame, 4, 0.14);
  const lookWindow = ramp(frame, clock.word("menatap", 1) - 8, 22);
  const ropeSway = Math.sin(frame * 0.08) * 5;

  const sriT = figureTheme(t, "sri");

  return (
    <AbsoluteFill>
      <CineScene keys={[]} lighting={sceneSpec.lighting as unknown as SceneLighting}>
        <DepthStage keys={keys} anchor={anchor} cam={cam} dof={1.15}>
          {/* Plane 1: Dark rainy night sky visible through window cutout (k = 40) */}
          <DepthPlane k={40}>
            <VillageSky t={t} frame={frame} mode="night" celestialX={270} celestialY={430} />
          </DepthPlane>

          {/* Plane 2: Outside wet gate post, swaying bell rope & village tree (swells on dolly-zoom!) (k = 3.5) */}
          <DepthPlane k={3.5}>
            <Foliage cx={760} cy={670} r={140} fill={mixHex(t.foliageGreen, t.panel, 0.55)} seed={6} />
            <TexOver
              layers={["woodV", "under"]}
              shape={<rect x={470} y={550} width={38} height={470} fill={mixHex(t.woodDark, t.panel, 0.35)} stroke={t.outline} strokeWidth={4} />}
            />
            {/* Bell & wet hemp rope hanging outside the study window */}
            <BrassGateBell t={t} x={508} y={585} scale={1.08} swing={ropeSway} ropeLen={185} />
            <RainStreaks t={t} frame={frame} x={240} y={420} width={600} height={540} count={22} opacity={0.55} />
          </DepthPlane>

          {/* Plane 3: Dim plastered study wall with real window cutout & curtain (k = 1.25) */}
          <DepthPlane k={1.25}>
            <TexOver
              layers={["plaster", "slab"]}
              shape={
                <path
                  d="M-160 -200 L1240 -200 L1240 1380 L-160 1380 Z M325 510 L325 875 L755 875 L755 510 Z"
                  fillRule="evenodd"
                  fill={mixHex(t.villageWall, t.panel, 0.52)}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />
            {/* Wooden ceiling beam */}
            <TexOver
              layers={["wood", "under"]}
              shape={<rect x={-160} y={295} width={1400} height={36} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />}
            />
            {/* Wooden window mullions */}
            <rect x={315} y={498} width={450} height={18} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />
            <rect x={315} y={872} width={450} height={22} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />
            <line x1={540} y1={510} x2={540} y2={875} stroke={t.woodDark} strokeWidth={8} />
            <line x1={325} y1={692} x2={755} y2={692} stroke={t.woodDark} strokeWidth={8} />

            {/* Subtle rain streaks on glass */}
            <g opacity={0.35} stroke={t.rainDrop} strokeWidth={2.5} strokeLinecap="round">
              <line x1={380} y1={560 + ((frame * 2) % 90)} x2={376} y2={595 + ((frame * 2) % 90)} />
              <line x1={650} y1={540 + ((frame * 2.4) % 110)} x2={645} y2={580 + ((frame * 2.4) % 110)} />
              <line x1={470} y1={715 + ((frame * 1.8) % 85)} x2={466} y2={748 + ((frame * 1.8) % 85)} />
            </g>

            {/* Still cloth curtain framing left edge of window */}
            <Sway x={332} y={516} amp={0.9} period={140} seed={1}>
              <TexOver
                layers={["fabric", "slab"]}
                shape={
                  <path
                    d="M325 516 L395 516 L385 874 Q355 864 325 876 Z"
                    fill={mixHex(t.bidanScarf, t.panel, 0.4)}
                    stroke={t.outline}
                    strokeWidth={3.5}
                  />
                }
              />
            </Sway>

            {/* Dim flickering overhead bulb */}
            <PorchBulb t={t} x={540} y={425} cordLen={90} glow={0.72 * lampFlick} />
          </DepthPlane>

          {/* Plane 4: Bidan Sri seated beside open thin cash drawer & torn leather medical bag (k = 1.0) */}
          <DepthPlane k={1.0}>
            {/* Bidan Sri seated quietly behind desk, turning head toward window */}
            <Figure
              t={sriT}
              kind="wife"
              x={445}
              y={1145}
              scale={0.8}
              sit={0.7}
              tilt={6 - lookWindow * 12}
              look={0.45 + lookWindow * 0.4}
              handL={{ x: -55, y: -235 }}
              handR={{ x: 92, y: -242 }}
            />

            {/* Wooden study desk */}
            <TexOver
              layers={["wood", "slab"]}
              shape={
                <rect
                  x={195}
                  y={960}
                  width={690}
                  height={250}
                  rx={10}
                  fill={t.woodWarm}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />

            {/* Pulled-out cash drawer showing only two thin muted banknotes */}
            <g transform="translate(260, 1020)">
              <rect x={0} y={0} width={220} height={115} rx={6} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />
              <rect x={16} y={14} width={188} height={82} rx={4} fill={mixHex(t.panel, t.woodDark, 0.45)} stroke={t.outline} strokeWidth={3} />
              {/* Two thin folded banknotes */}
              <rect x={44} y={42} width={86} height={38} rx={4} transform="rotate(-6 86 60)" fill={t.banknoteMuted} stroke={t.outline} strokeWidth={3} />
              <rect x={78} y={50} width={84} height={36} rx={4} transform="rotate(5 120 68)" fill={mixHex(t.banknoteMuted, t.textSoft, 0.25)} stroke={t.outline} strokeWidth={3} />
              {/* Drawer handle */}
              <rect x={82} y={96} width={56} height={12} rx={6} fill={t.brassRust} stroke={t.outline} strokeWidth={2.5} />
            </g>

            {/* Torn leather medical bag resting on desk right */}
            <LeatherMedicalBag t={t} x={700} y={935} scale={1.18} torn />

            {/* Dust motes floating slowly in dim lamp cone */}
            <Motes x={300} y={480} w={480} h={460} count={18} color={t.lampGlow} size={3.2} seed={21} opacity={0.45} />
          </DepthPlane>

          {/* Plane 5: Foreground desk edge, cloth & floor tiles (k = 0.62) */}
          <DepthPlane k={0.62} blur={2.4}>
            <TexOver
              layers={["patches", "stone"]}
              shape={<rect x={-180} y={1380} width={1440} height={660} fill={mixHex(t.panel, t.floor, 0.28)} stroke={t.outline} strokeWidth={4} />}
            />
            <TexOver
              layers={["fabric", "slab"]}
              shape={<rect x={-80} y={1420} width={450} height={240} rx={10} fill={mixHex(t.bidanScarf, t.panel, 0.5)} stroke={t.outline} strokeWidth={4} />}
            />
            <TexOver
              layers={["wood", "slab"]}
              shape={<rect x={680} y={1440} width={460} height={220} rx={10} fill={t.woodDark} stroke={t.outline} strokeWidth={4.5} />}
            />
          </DepthPlane>
        </DepthStage>
      </CineScene>
    </AbsoluteFill>
  );
};
