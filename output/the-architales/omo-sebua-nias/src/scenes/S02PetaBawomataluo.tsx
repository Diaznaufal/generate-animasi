import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CineScene } from "../components/cinema/Cinema";
import { DepthStage, DepthPlane, depthCameraAt } from "../components/cinema/DepthStage";
import { TexOver, Foliage } from "../components/cinema/Texture";
import { PulseRippleSVG } from "../components/MotionKit";
import { themeAt } from "../theme";
import { sceneSpec, pop, ramp } from "../world";
import {
  SkyPlane,
  FarHillsPlane,
  MidVillagePlane,
  ForegroundPlazaPlane,
  OmoSebuaBuilding,
  WorldCard,
} from "../art/OmoSebuaArt";

const S = sceneSpec("S02_Peta_Bawomataluo");

export const S02PetaBawomataluo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = themeAt(S.startFrame + frame);
  const cam = depthCameraAt(S.cameraKeys, frame, { drift: S.drift, impacts: S.impacts });

  // First half shows stylized Sumatra-Nias location map; second half opens hilltop Bawomataluo vista
  const mapFade = interpolate(frame, [118, 145], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const vistaReveal = ramp(frame, 125, 24);
  const pinPop = pop(frame, 36, 16);
  const elevPop = pop(frame, 175, 16);
  const birdX = 160 + frame * 2.4;

  return (
    <CineScene keys={[]} lighting={S.lighting}>
      <DepthStage keys={S.cameraKeys} anchor={S.anchor} cam={cam} dof={1.1}>
        <DepthPlane k={40} anchor={S.anchor}>
          <SkyPlane t={t} frame={frame} />
        </DepthPlane>
        <DepthPlane k={5} anchor={S.anchor}>
          <FarHillsPlane t={t} />
        </DepthPlane>
        <DepthPlane k={2} anchor={S.anchor}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
            <MidVillagePlane t={t} />
            {/* Ambient distant hill birds */}
            {[0, 42, 78].map((dx, i) => (
              <path
                key={i}
                d={`M${birdX + dx} ${500 + i * 24} Q${birdX + dx + 10} ${490 + i * 24 + Math.sin(frame * 0.25 + i) * 5} ${birdX + dx + 20} ${500 + i * 24}`}
                fill="none"
                stroke={t.outline}
                strokeWidth={3}
                strokeLinecap="round"
                opacity={0.55}
              />
            ))}
          </svg>
        </DepthPlane>
        <DepthPlane k={1.25} anchor={S.anchor}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
            {/* Flat hilltop plateau of Bawömataluo (270 mdpl) */}
            <TexOver
              seed={120}
              layers={["stone", "patches"]}
              shape={
                <path
                  d="M-240 1240 L120 1080 L960 1080 L1320 1240 L1320 1920 L-240 1920 Z"
                  fill={t.ground}
                  stroke={t.outline}
                  strokeWidth={4}
                />
              }
            />
            {/* Grand megalithic terraced stone stairway (shown with hilltop vista) */}
            <g opacity={vistaReveal}>
              {Array.from({ length: 6 }, (_, i) => (
                <rect
                  key={i}
                  x={410 - i * 16}
                  y={1092 + i * 32}
                  width={260 + i * 32}
                  height={24}
                  rx={4}
                  fill={t.umpakStone}
                  stroke={t.outline}
                  strokeWidth={3}
                />
              ))}
            </g>
          </svg>
        </DepthPlane>
        <DepthPlane k={1} anchor={S.anchor}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
            {/* Vista Omo Sebua at center of hilltop plaza */}
            <g opacity={vistaReveal}>
              <OmoSebuaBuilding t={t} x={540} y={1088} scale={0.72} />
              <Foliage cx={230} cy={1040} r={74} fill={t.foliageNias} stroke={t.outline} strokeWidth={4} seed={125} />
              <Foliage cx={850} cy={1045} r={76} fill={t.foliageNias} stroke={t.outline} strokeWidth={4} seed={126} />
              <WorldCard
                t={t}
                x={540}
                y={430}
                width={390}
                accentValue="270 mdpl"
                title="BUKIT BAWÖMATALUO"
                pop={elevPop}
              />
            </g>

            {/* Stylized storybook map of Sumatra and South Nias (first half of S02) */}
            {mapFade > 0.01 && (
              <g opacity={mapFade}>
                <rect
                  x={110}
                  y={420}
                  width={860}
                  height={760}
                  rx={32}
                  fill={t.panel}
                  stroke={t.accent}
                  strokeWidth={6}
                />
                {/* Ocean panel */}
                <rect x={132} y={442} width={816} height={716} rx={22} fill={t.sky} opacity={0.85} />
                {/* Stylized Sumatra landmass (organic curved coastline) */}
                <path
                  d="M415 468 Q490 462 555 510 Q640 580 715 680 Q805 805 918 1030 Q895 1110 825 1122 Q740 1045 655 935 Q560 815 470 675 Q395 570 385 515 Q388 475 415 468 Z"
                  fill={t.horizon}
                  stroke={t.outline}
                  strokeWidth={5}
                  strokeLinejoin="round"
                />
                {/* Pulau Nias off the west coast of North Sumatra */}
                <path
                  d="M430 825 Q465 815 492 855 Q508 910 478 948 Q442 958 420 915 Q408 860 430 825 Z"
                  fill={t.accent}
                  stroke={t.outline}
                  strokeWidth={5}
                />
                {/* Pulsing location ripple on South Nias / Bawömataluo */}
                <PulseRippleSVG cx={468} cy={922} color={t.accent2} periodFrames={42} minRadius={16} maxRadius={96} strokeWidth={5} />
                {/* Location pin */}
                <g transform={`translate(468 922) scale(${pinPop.toFixed(3)})`}>
                  <path
                    d="M0 0 C-22 -28 -26 -54 0 -66 C26 -54 22 -28 0 0 Z"
                    fill={t.danger}
                    stroke={t.outline}
                    strokeWidth={4}
                  />
                  <circle cx={0} cy={-44} r={9} fill={t.text} />
                </g>
                <WorldCard
                  t={t}
                  x={480}
                  y={1045}
                  width={490}
                  title="Desa Bawömataluo"
                  subtitle="Nias Selatan · Sumatera Utara"
                  pop={pinPop}
                />
              </g>
            )}
          </svg>
        </DepthPlane>
        <DepthPlane k={0.62} anchor={S.anchor} blur={2.2}>
          <ForegroundPlazaPlane t={t} frame={frame} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
