import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { TexOver } from "../kit/cinema/Texture";
import { Figure, toLocal } from "../art/Kit";
import {
  CardboardBox,
  FarCityRoofs,
  GrayHairPin,
  RentNotice2x,
  ScissorsProp,
  SkyBackdrop,
  TimeLeapCard10Y,
} from "../art/Props";
import { figureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock } from "../timing";

const SCENE = spec.scenes[3];
const KEYS = SCENE.cameraKeys as DepthKey[];
const LIGHTING = SCENE.lighting as SceneLighting;

export const S04LompatanSewaKardus: React.FC = () => {
  const frame = useCurrentFrame();
  const clock = sceneClock(SCENE.id);
  const t = themeAt(SCENE.startFrame + frame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const wSewa = clock.word("Sewa");
  const wGuntingnya = clock.word("guntingnya");

  const cardPop = pop(frame, 4) * (1 - ramp(frame, wSewa + 12, 22));
  const noticePop = pop(frame, wSewa - 4);
  const packProgress = ramp(frame, wGuntingnya - 14, 34);

  const karnoHandR = toLocal(
    {
      x: interpolate(packProgress, [0, 1], [560, 670]),
      y: interpolate(packProgress, [0, 1], [892, 916]),
    },
    365,
    1185,
    0.78
  );

  return (
    <CineScene keys={[]} lighting={LIGHTING}>
      <DepthStage keys={KEYS} anchor={SCENE.anchor} cam={cam} dof={1.15}>
        {/* Plane 1: Cold night sky (k = 40) */}
        <DepthPlane k={40}>
          <SkyBackdrop t={t} frame={frame} mode="night" />
        </DepthPlane>

        {/* Plane 2: Far night alley roofs (k = 3.5) */}
        <DepthPlane k={3.5}>
          <FarCityRoofs t={t} baseY={920} night />
        </DepthPlane>

        {/* Plane 3: Cutaway kiosk roof beams + dim wooden back wall & window curtain (k = 1.25) */}
        <DepthPlane k={1.25}>
          {/* Cutaway roof triangle beam */}
          <TexOver
            shape={
              <polygon
                points="60,575 540,425 1020,575 990,612 540,478 90,612"
                fill={mixHex(t.kioskWoodDark, t.panel, 0.35)}
                stroke={t.outline}
                strokeWidth={5}
              />
            }
            layers={["wood", "under"]}
          />
          {/* Cutaway kiosk interior wall with night window cutout */}
          <TexOver
            shape={
              <path
                d="M 90 605 H 990 V 1340 H 90 Z M 155 660 V 915 H 355 V 660 Z"
                fillRule="evenodd"
                fill={mixHex(t.structure, t.panel, 0.55)}
                stroke={t.outline}
                strokeWidth={5}
              />
            }
            layers={["plaster", "slab"]}
          />
          {/* Lower wooden boards */}
          <TexOver
            shape={
              <rect
                x={95}
                y={980}
                width={890}
                height={360}
                fill={mixHex(t.kioskWoodDark, t.panel, 0.35)}
                stroke={t.outline}
                strokeWidth={4}
              />
            }
            layers={["woodV"]}
          />
          {/* Window frame + gently swaying night curtain */}
          <rect
            x={152}
            y={656}
            width={206}
            height={262}
            fill="none"
            stroke={t.kioskWoodDark}
            strokeWidth={12}
          />
          <Sway x={165} y={664} amp={3.2} period={76} seed={9}>
            <TexOver
              shape={
                <path
                  d="M 158 662 L 222 662 L 208 910 L 158 910 Z"
                  fill={mixHex(t.curtainTeal, t.panel, 0.35)}
                  stroke={t.outline}
                  strokeWidth={3.5}
                />
              }
              layers={["fabric"]}
            />
          </Sway>
          {/* Mirror frame & nearly empty shelf */}
          <rect
            x={475}
            y={650}
            width={250}
            height={240}
            rx={10}
            fill={mixHex(t.mirrorGlass, t.panel, 0.55)}
            stroke={t.kioskWoodDark}
            strokeWidth={10}
          />
        </DepthPlane>

        {/* Plane 4: Older Pak Karno (gray hair, no apron), 2x rent notice & cardboard packing box (k = 1.0) */}
        <DepthPlane k={1.0}>
          {/* Wooden mirror counter */}
          <TexOver
            shape={
              <rect
                x={420}
                y={990}
                width={450}
                height={34}
                rx={10}
                fill={t.kioskWoodDark}
                stroke={t.outline}
                strokeWidth={4.5}
              />
            }
            layers={["wood"]}
          />
          <rect x={448} y={1024} width={22} height={175} fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={4} />
          <rect x={818} y={1024} width={22} height={175} fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={4} />

          {/* Cardboard box on right of counter */}
          <CardboardBox t={t} x={708} y={962} scale={0.96} filled={packProgress} />

          {/* Rent increase notice 2x placed cleanly above counter in front of mirror (unobstructed) */}
          {noticePop > 0.01 ? (
            <g transform={`translate(562 780) scale(${noticePop})`}>
              <RentNotice2x t={t} x={0} y={0} scale={0.76} rotate={-5} />
            </g>
          ) : null}

          {/* Older Pak Karno with aligned gray hair standing cleanly beside the counter */}
          <Figure
            t={figureTheme(t, "karnoOld")}
            kind="mas"
            x={365}
            y={1185}
            scale={0.78}
            lean={5}
            tilt={8}
            look={1}
            pin={<GrayHairPin t={t} look={1} tilt={8} />}
            handL={{ x: -74, y: -258 }}
            handR={karnoHandR}
            holdR={packProgress < 0.65 ? <ScissorsProp t={t} open={0.12} scale={1.08} /> : undefined}
          />

          {/* Bold untextured 10 TAHUN time-leap card above the cutaway roof */}
          <TimeLeapCard10Y t={t} x={540} y={550} frame={frame} pop={cardPop} />

          <Motes x={220} y={620} w={620} h={460} count={18} color={t.textSoft} size={3.2} seed={31} opacity={0.42} />
        </DepthPlane>

        {/* Plane 5: Foreground cement floor & folded barber apron on bench (k = 0.62) */}
        <DepthPlane k={0.62} blur={1.8}>
          <TexOver
            shape={
              <rect
                x={-260}
                y={1375}
                width={1600}
                height={680}
                fill={mixHex(t.ground, t.panel, 0.5)}
                stroke={t.outline}
                strokeWidth={5}
              />
            }
            layers={["patches", "sand"]}
          />
          <TexOver
            shape={
              <rect
                x={-35}
                y={1495}
                width={260}
                height={150}
                rx={16}
                fill={mixHex(t.kioskWoodDark, t.panel, 0.35)}
                stroke={t.outline}
                strokeWidth={5}
              />
            }
            layers={["wood"]}
          />
          {/* Folded blue-teal apron resting at corner */}
          <TexOver
            shape={
              <rect
                x={840}
                y={1500}
                width={210}
                height={120}
                rx={14}
                fill={t.barberApron}
                stroke={t.outline}
                strokeWidth={5}
              />
            }
            layers={["fabric"]}
          />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
