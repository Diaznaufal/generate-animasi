import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CineScene, wobble } from "../components/cinema/Cinema";
import { DepthStage, DepthPlane, depthCameraAt } from "../components/cinema/DepthStage";
import { TexOver } from "../components/cinema/Texture";
import { PulseRippleSVG } from "../components/MotionKit";
import { Chip } from "../art/Kit";
import { themeAt } from "../theme";
import { sceneSpec, pop, ramp } from "../world";
import { SkyPlane, ConcreteBuilding, WorldCard } from "../art/OmoSebuaArt";

const S = sceneSpec("S04_Ancaman_Gempa");

export const S04AncamanGempa: React.FC = () => {
  const frame = useCurrentFrame();
  const t = themeAt(S.startFrame + frame);
  const cam = depthCameraAt(S.cameraKeys, frame, { drift: S.drift, impacts: S.impacts });

  const platePush = ramp(frame, 20, 145) * 44;
  const datePop = pop(frame, 110, 16);
  const quakePulse = ramp(frame, 160, 20);
  const crackProg = ramp(frame, 265, 50);
  const collapseProg = ramp(frame, 290, 68);
  const shakeX = Math.sin(frame * 0.72) * 10 * ramp(frame, 225, 25);
  const flickerVal = Math.sin(frame * 0.85) > -0.2 ? 1 : 0.2;

  return (
    <CineScene keys={[]} lighting={S.lighting}>
      <DepthStage keys={S.cameraKeys} anchor={S.anchor} cam={cam} dof={1.2}>
        <DepthPlane k={40} anchor={S.anchor}>
          <SkyPlane t={t} frame={frame} night />
        </DepthPlane>
        <DepthPlane k={4.5} anchor={S.anchor}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
            {/* Indian Ocean water surface */}
            <rect x={-350} y={960} width={1780} height={260} fill={t.sky} opacity={0.85} />
            <path
              d="M-350 960 Q200 946 540 960 T1430 960"
              fill="none"
              stroke={t.textSoft}
              strokeWidth={4}
              opacity={0.45}
            />
          </svg>
        </DepthPlane>
        <DepthPlane k={2.2} anchor={S.anchor}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
            {/* Deep crust cross-section */}
            <TexOver
              seed={140}
              layers={["stone", "patches"]}
              shape={<rect x={-350} y={1020} width={1780} height={1000} fill={t.panel} stroke={t.outline} strokeWidth={4} />}
            />
            {/* Glowing subduction fault line */}
            <path
              d="M220 1050 L540 1200 L860 1440"
              fill="none"
              stroke={t.seismicWave}
              strokeWidth={14 + quakePulse * 10}
              strokeLinecap="round"
              opacity={0.55 + Math.sin(frame * 0.25) * 0.25}
            />
          </svg>
        </DepthPlane>
        <DepthPlane k={1.25} anchor={S.anchor}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
            {/* Background row of modern concrete buildings with open windows */}
            {[170, 880].map((bx, i) => (
              <ConcreteBuilding
                key={i}
                t={t}
                x={bx}
                y={990}
                width={190}
                height={330}
                crack={crackProg * 0.7}
                collapse={collapseProg * 0.45}
                flicker={flickerVal}
              />
            ))}
          </svg>
        </DepthPlane>
        <DepthPlane k={1} anchor={S.anchor}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
            {/* Subducting oceanic plate (left pushing under Sumatra right) */}
            <g transform={`translate(${platePush.toFixed(1)} ${(platePush * 0.42).toFixed(1)})`}>
              <TexOver
                seed={142}
                layers={["stone", "sand"]}
                shape={
                  <path
                    d="M-240 1030 L470 1030 L570 1190 L220 1380 L-240 1380 Z"
                    fill={t.ground}
                    stroke={t.outline}
                    strokeWidth={5}
                  />
                }
              />
              {/* Flow arrow connector showing tectonic push */}
              <path
                d="M150 1135 L395 1135 M355 1105 L405 1135 L355 1165"
                fill="none"
                stroke={t.accent}
                strokeWidth={12}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Overriding Sumatra plate (right) */}
            <TexOver
              seed={143}
              layers={["stone", "patches"]}
              shape={
                <path
                  d="M490 990 L1320 990 L1320 1400 L590 1400 L490 1180 Z"
                  fill={t.structure}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />
            <Chip t={t} x={720} y={1175} lines={["Lempeng Sumatra"]} size={22} pop={pop(frame, 35, 16)} />

            {/* Seismic shockwaves radiating from megathrust hypocenter */}
            <PulseRippleSVG
              cx={520}
              cy={1155}
              color={t.seismicWave}
              periodFrames={34}
              minRadius={24}
              maxRadius={340}
              strokeWidth={7}
            />

            {/* Date plate 28 Maret 2005 */}
            <WorldCard
              t={t}
              x={540}
              y={1285}
              width={430}
              accentValue="28 Maret 2005"
              title="GEMPA MEGATHRUST Mw 8,6"
              pop={datePop}
            />

            {/* Center foreground concrete block fracturing under rigid stress */}
            <ConcreteBuilding
              t={t}
              x={530 + shakeX + wobble(frame, 5) * 6}
              y={995}
              width={280}
              height={440}
              crack={crackProg}
              collapse={collapseProg}
              flicker={flickerVal}
            />
            <Chip
              t={t}
              x={530}
              y={520}
              lines={["Struktur Kaku Patah"]}
              size={28}
              fill={t.danger}
              color={t.text}
              pop={pop(frame, 330, 14)}
            />
          </svg>
        </DepthPlane>
        <DepthPlane k={0.65} anchor={S.anchor} blur={2.2}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
            {/* Foreground cracked asphalt & falling concrete rubble in lower third */}
            <TexOver
              seed={148}
              layers={["stone", "plaster"]}
              shape={
                <path
                  d="M-320 1460 Q540 1420 1400 1460 L1400 2180 L-320 2180 Z"
                  fill={t.panel}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />
            <path
              d="M210 1455 L340 1560 L290 1680 M790 1455 L700 1575 L765 1690"
              fill="none"
              stroke={t.seismicWave}
              strokeWidth={6}
              opacity={0.75}
            />
            {[-20, 140, 860, 980].map((rx, i) => (
              <rect
                key={i}
                x={rx}
                y={1520 + (i % 2) * 35}
                width={68}
                height={42}
                rx={6}
                transform={`rotate(${(i - 1.5) * 14} ${rx} 1540)`}
                fill={t.concreteWall}
                stroke={t.outline}
                strokeWidth={4}
                opacity={interpolate(frame, [230, 270], [0.3, 0.95], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
              />
            ))}
          </svg>
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
