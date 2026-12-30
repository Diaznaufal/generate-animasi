import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { TexOver } from "../kit/cinema/Texture";
import { Figure, REST_L, REST_R } from "../art/Kit";
import { FarKampungRoofs, KampungSky, MarniApron, TimeLeapCard15Y } from "../art/Props";
import { figureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S04_Lompatan_PintuWarung";
const sceneSpec = spec.scenes[3];
const keys = sceneKeys(SCENE_ID) as DepthKey[];
const anchor = sceneSpec.anchor;

export const S04LompatanPintuWarung: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = sceneSpec.startFrame + frame;
  const t = themeAt(absFrame);
  const clock = sceneClock(SCENE_ID);

  const cam = depthCameraAt(keys, frame, { drift: sceneSpec.drift, impacts: sceneSpec.impacts });

  const cardPop = pop(frame, 4);
  const cardOut = interpolate(
    frame,
    [clock.word("Tangan", 1) - 8, clock.word("Tangan", 1) + 12],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const doorClose = ramp(frame, clock.word("menutup", 1) - 10, 38);
  const handTremble = Math.sin(frame * 1.45) * 3.5;

  const marniOldT = figureTheme(t, "marniOld");

  return (
    <AbsoluteFill>
      <CineScene keys={[]} lighting={sceneSpec.lighting as unknown as SceneLighting}>
        <DepthStage keys={keys} anchor={anchor} cam={cam} dof={1.1}>
          {/* Plane 1: Cool dusk sky (k = 40) */}
          <DepthPlane k={40}>
            <KampungSky t={t} frame={frame} sunX={230} sunY={470} night />
          </DepthPlane>

          {/* Plane 2: Distant quiet kampung roofs (k = 5.5) */}
          <DepthPlane k={5.5}>
            <FarKampungRoofs t={t} y={820} />
          </DepthPlane>

          {/* Plane 3: Cutaway of aging wooden warung facade & empty counter (k = 1.25) */}
          <DepthPlane k={1.25}>
            {/* Roofline */}
            <TexOver
              layers={["wood", "under"]}
              shape={
                <polygon
                  points="95,620 985,620 1030,705 50,705"
                  fill={mixHex(t.structure, t.sky, 0.35)}
                  stroke={t.outline}
                  strokeWidth={5}
                  strokeLinejoin="round"
                />
              }
            />
            {/* Weathered plastered & wooden warung wall */}
            <TexOver
              layers={["plaster", "slab"]}
              shape={
                <rect
                  x={120}
                  y={705}
                  width={840}
                  height={620}
                  fill={mixHex(t.alleyWall, t.sky, 0.44)}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />
            {/* Dark interior doorway opening */}
            <rect x={445} y={760} width={220} height={540} fill={t.panel} stroke={t.outline} strokeWidth={5} />
            {/* Empty bare wooden counter on left */}
            <TexOver
              layers={["wood", "slab"]}
              shape={
                <rect
                  x={160}
                  y={1045}
                  width={265}
                  height={34}
                  rx={6}
                  fill={mixHex(t.woodWarm, t.sky, 0.38)}
                  stroke={t.outline}
                  strokeWidth={4}
                />
              }
            />
            {/* Quiet window with swaying evening curtain on right */}
            <rect x={715} y={775} width={190} height={195} rx={6} fill={t.sky} stroke={t.outline} strokeWidth={4} />
            <Sway x={810} y={775} amp={1.8} period={110} seed={12}>
              <TexOver
                layers={["fabric", "slab"]}
                shape={
                  <path
                    d="M722 778 L805 778 L798 960 Q760 950 726 962 Z"
                    fill={mixHex(t.marniApron, t.sky, 0.42)}
                    stroke={t.outline}
                    strokeWidth={3.5}
                  />
                }
              />
            </Sway>
          </DepthPlane>

          {/* Plane 4: Aged gray-haired Bu Marni gently pushing shut her weathered wooden warung door + 15 TAHUN card (k = 1.0) */}
          <DepthPlane k={1.0}>
            {/* Untextured 15 TAHUN time-leap card above roofline during top crane hold */}
            <g opacity={cardOut}>
              <TimeLeapCard15Y t={t} x={540} y={530} frame={frame} popScale={cardPop} />
            </g>

            {/* Aged Bu Marni with gray hair & gently trembling hand pushing door shut */}
            <Figure
              t={marniOldT}
              kind="wife"
              x={415}
              y={1275}
              scale={0.78}
              tilt={-6}
              look={0.4}
              lean={5}
              pin={<MarniApron t={t} />}
              handL={{ x: REST_L.x + 14, y: REST_L.y - 12 }}
              handR={{
                x: REST_R.x + 56 + doorClose * 42 + handTremble,
                y: REST_R.y - 54 + handTremble * 0.4,
              }}
            />

            {/* Weathered wooden warung door leaf swinging gradually closed */}
            <g transform={`translate(${662 - doorClose * 95} 765)`}>
              <TexOver
                layers={["woodV", "slab"]}
                shape={
                  <rect
                    x={0}
                    y={0}
                    width={118 + doorClose * 75}
                    height={525}
                    rx={4}
                    fill={mixHex(t.woodDark, t.woodWarm, 0.32)}
                    stroke={t.outline}
                    strokeWidth={5}
                  />
                }
              />
              {/* Door wood cross brace & handle */}
              <line
                x1={18}
                y1={245}
                x2={98 + doorClose * 68}
                y2={245}
                stroke={t.outline}
                strokeWidth={5}
                opacity={0.7}
              />
              <circle cx={26} cy={272} r={10} fill={t.metalPot} stroke={t.outline} strokeWidth={3} />
            </g>

            <Motes x={180} y={710} w={720} h={460} count={16} color={t.textSoft} size={3.2} seed={41} opacity={0.38} />
          </DepthPlane>

          {/* Plane 5: Foreground alley paving, empty wooden bench & folded cloth (k = 0.64) */}
          <DepthPlane k={0.64} blur={1.7}>
            <TexOver
              layers={["stone", "patches"]}
              shape={<rect x={-180} y={1455} width={1440} height={520} fill={t.ground} stroke={t.outline} strokeWidth={4} />}
            />
            <TexOver
              layers={["wood", "slab"]}
              shape={
                <rect
                  x={120}
                  y={1535}
                  width={540}
                  height={42}
                  rx={10}
                  fill={mixHex(t.woodWarm, t.sky, 0.42)}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />
            <TexOver
              layers={["fabric", "slab"]}
              shape={
                <path
                  d="M735 1545 L925 1538 L940 1645 L745 1652 Z"
                  fill={mixHex(t.marniApron, t.sky, 0.42)}
                  stroke={t.outline}
                  strokeWidth={4}
                />
              }
            />
          </DepthPlane>
        </DepthStage>
      </CineScene>
    </AbsoluteFill>
  );
};
