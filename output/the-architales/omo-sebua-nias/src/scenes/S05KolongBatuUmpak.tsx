import React from "react";
import { useCurrentFrame } from "remotion";
import { CineScene } from "../components/cinema/Cinema";
import { DepthStage, DepthPlane, depthCameraAt } from "../components/cinema/DepthStage";
import { TexOver, GrassTuft } from "../components/cinema/Texture";
import { Chip } from "../art/Kit";
import { themeAt } from "../theme";
import { sceneSpec, pop, ramp } from "../world";
import { SkyPlane, FarHillsPlane } from "../art/OmoSebuaArt";

const S = sceneSpec("S05_Kolong_BatuUmpak");

export const S05KolongBatuUmpak: React.FC = () => {
  const frame = useCurrentFrame();
  const t = themeAt(S.startFrame + frame);
  const cam = depthCameraAt(S.cameraKeys, frame, { drift: S.drift, impacts: S.impacts });

  const slideActive = ramp(frame, 185, 22);
  const shiftX = Math.sin(frame * 0.24) * 28 * slideActive;
  const ehomoPop = pop(frame, 82, 16) * (1 - ramp(frame, 218, 14));
  const umpakPop = pop(frame, 118, 16);
  const insetPop = pop(frame, 232, 18);
  const tableShift = Math.sin(frame * 0.24) * 36 * ramp(frame, 248, 18);

  return (
    <CineScene keys={[]} lighting={S.lighting}>
      <DepthStage keys={S.cameraKeys} anchor={S.anchor} cam={cam} dof={1.2}>
        <DepthPlane k={40} anchor={S.anchor}>
          <SkyPlane t={t} frame={frame} night />
        </DepthPlane>
        <DepthPlane k={3.5} anchor={S.anchor}>
          {/* Distant village hills visible through genuine open pillar gaps (swells during dolly-zoom!) */}
          <FarHillsPlane t={t} />
        </DepthPlane>
        <DepthPlane k={1.3} anchor={S.anchor}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
            {/* Upper stilt floor deck framing top of undercroft */}
            <TexOver
              seed={150}
              layers={["wood"]}
              shape={<rect x={-320} y={320} width={1720} height={120} fill={t.timberDark} stroke={t.outline} strokeWidth={5} />}
            />
            {/* Back row ehomo pillars leaving wide open gaps so far-village swells on dolly-zoom */}
            {[120, 340, 740, 960].map((px, i) => (
              <TexOver
                key={i}
                seed={152 + i}
                layers={["woodV"]}
                shape={
                  <rect
                    x={px - 26}
                    y={430}
                    width={52}
                    height={760}
                    rx={6}
                    fill={t.timberDark}
                    opacity={0.78}
                    stroke={t.outline}
                    strokeWidth={4}
                  />
                }
              />
            ))}
            {/* Undercroft soil ground */}
            <TexOver
              seed={158}
              layers={["sand", "patches"]}
              shape={<rect x={-320} y={1170} width={1720} height={820} fill={t.ground} stroke={t.outline} strokeWidth={4} />}
            />
          </svg>
        </DepthPlane>
        <DepthPlane k={1} anchor={S.anchor}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
            {/* Flat stone foundation (batu umpak) sitting on ground, NOT buried */}
            <TexOver
              seed={160}
              layers={["stone"]}
              shape={
                <path
                  d="M385 1175 L418 1065 L622 1065 L655 1175 Z"
                  fill={t.umpakStone}
                  stroke={t.outline}
                  strokeWidth={6}
                  strokeLinejoin="round"
                />
              }
            />

            {/* Main vertical ehomo timber column resting freely on top of batu umpak (slides horizontally!) */}
            <g transform={`translate(${shiftX.toFixed(1)} 0)`}>
              <TexOver
                seed={161}
                layers={["woodV", "bark"]}
                shape={
                  <rect
                    x={458}
                    y={415}
                    width={124}
                    height={648}
                    rx={14}
                    fill={t.timberWarm}
                    stroke={t.outline}
                    strokeWidth={6}
                  />
                }
              />
              {/* Timber vertical grain detail lines */}
              {[492, 520, 548].map((lx) => (
                <line key={lx} x1={lx} y1={435} x2={lx} y2={1045} stroke={t.outline} strokeWidth={2.5} opacity={0.3} />
              ))}
              <Chip t={t} x={520} y={640} lines={["Tiang Ehomo"]} size={30} fill={t.panel} color={t.accent} pop={ehomoPop} />
            </g>

            {/* Glowing free-sliding contact gap indicator + lateral glide arrows */}
            <g opacity={umpakPop}>
              <line x1={422} y1={1065} x2={618} y2={1065} stroke={t.accent} strokeWidth={8} strokeLinecap="round" />
              <path
                d="M360 1035 L425 1035 M382 1018 L355 1035 L382 1052"
                fill="none"
                stroke={t.accent2}
                strokeWidth={7}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M615 1035 L680 1035 M658 1018 L685 1035 L658 1052"
                fill="none"
                stroke={t.accent2}
                strokeWidth={7}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
            <Chip t={t} x={520} y={1082} lines={["Batu Umpak"]} size={26} fill={t.panel} color={t.text} pop={umpakPop} />

            {/* World-anchored analogy inset: wooden table gliding smoothly on slick tile */}
            {insetPop > 0.01 && (
              <g transform={`translate(765 730) scale(${insetPop.toFixed(3)})`}>
                <rect x={-190} y={-150} width={380} height={300} rx={26} fill={t.panel} stroke={t.accent} strokeWidth={5} />
                <text y={-106} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={24} fill={t.accent}>
                  ANALOGI BASE ISOLATION
                </text>
                {/* Slick tile floor */}
                <rect x={-160} y={66} width={320} height={24} rx={6} fill={t.textSoft} stroke={t.outline} strokeWidth={3} />
                {[-96, -32, 32, 96].map((tx) => (
                  <line key={tx} x1={tx} y1={66} x2={tx} y2={90} stroke={t.panel} strokeWidth={3} />
                ))}
                {/* Wooden table gliding smoothly left-right on top of tile */}
                <g transform={`translate(${tableShift.toFixed(1)} 0)`}>
                  <rect x={-82} y={-32} width={164} height={22} rx={6} fill={t.timberWarm} stroke={t.outline} strokeWidth={4} />
                  <rect x={-68} y={-10} width={18} height={74} rx={4} fill={t.timberDark} stroke={t.outline} strokeWidth={4} />
                  <rect x={50} y={-10} width={18} height={74} rx={4} fill={t.timberDark} stroke={t.outline} strokeWidth={4} />
                </g>
                <text y={126} textAnchor="middle" fontFamily={t.fontBody} fontWeight={700} fontSize={22} fill={t.text}>
                  Meja Kayu di Ubin Licin
                </text>
              </g>
            )}
          </svg>
        </DepthPlane>
        <DepthPlane k={0.6} anchor={S.anchor} blur={2.4}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
            <TexOver
              seed={168}
              layers={["stone", "sand"]}
              shape={<path d="M-320 1445 Q540 1405 1400 1445 L1400 2180 L-320 2180 Z" fill={t.panel} stroke={t.outline} strokeWidth={5} />}
            />
            <GrassTuft x={90} y={1680} fill={t.foliageNias} stroke={t.outline} width={250} height={170} sway={Math.sin(frame * 0.05) * 8} seed={169} />
            <GrassTuft x={990} y={1690} fill={t.foliageNias} stroke={t.outline} width={250} height={175} sway={-Math.sin(frame * 0.05) * 8} seed={170} />
          </svg>
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
