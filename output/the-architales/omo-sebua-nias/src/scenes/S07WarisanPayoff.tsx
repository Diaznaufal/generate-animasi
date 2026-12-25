import React from "react";
import { useCurrentFrame } from "remotion";
import { CineScene } from "../components/cinema/Cinema";
import { DepthStage, DepthPlane, depthCameraAt } from "../components/cinema/DepthStage";
import { TexOver, Foliage } from "../components/cinema/Texture";
import { Figure } from "../art/Kit";
import { themeAt } from "../theme";
import { sceneSpec, pop } from "../world";
import {
  SkyPlane,
  FarHillsPlane,
  MidVillagePlane,
  ForegroundPlazaPlane,
  OmoSebuaBuilding,
  NoNailBadge,
  WorldCard,
} from "../art/OmoSebuaArt";

const S = sceneSpec("S07_Warisan_Payoff");

export const S07WarisanPayoff: React.FC = () => {
  const frame = useCurrentFrame();
  const t = themeAt(S.startFrame + frame);
  const cam = depthCameraAt(S.cameraKeys, frame, { drift: S.drift, impacts: S.impacts });

  const noNailEcho = pop(frame, 68, 16) * (1 - pop(frame, 150, 14));
  const cagarPop = pop(frame, 172, 16);
  const unescoPop = pop(frame, 232, 16);
  const breath = Math.sin(frame * 0.08) * 2.5;
  const birdX = 80 + frame * 1.9;

  return (
    <CineScene keys={[]} lighting={S.lighting}>
      <DepthStage keys={S.cameraKeys} anchor={S.anchor} cam={cam} dof={1.1}>
        <DepthPlane k={40} anchor={S.anchor}>
          <SkyPlane t={t} frame={frame} sunX={190} sunY={410} />
        </DepthPlane>
        <DepthPlane k={5} anchor={S.anchor}>
          <FarHillsPlane t={t} />
        </DepthPlane>
        <DepthPlane k={2} anchor={S.anchor}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
            <MidVillagePlane t={t} />
            {/* Ambient afternoon birds */}
            {[0, 48, 86].map((dx, i) => (
              <path
                key={i}
                d={`M${birdX + dx} ${450 + i * 26} Q${birdX + dx + 11} ${440 + i * 26 + Math.sin(frame * 0.22 + i) * 5} ${birdX + dx + 22} ${450 + i * 26}`}
                fill="none"
                stroke={t.outline}
                strokeWidth={3}
                strokeLinecap="round"
                opacity={0.5}
              />
            ))}
          </svg>
        </DepthPlane>
        <DepthPlane k={1.25} anchor={S.anchor}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
            <TexOver
              seed={181}
              layers={["stone", "patches"]}
              shape={
                <path
                  d="M-300 1230 L1380 1230 L1380 1920 L-300 1920 Z"
                  fill={t.ground}
                  stroke={t.outline}
                  strokeWidth={4}
                />
              }
            />
            {/* Megalithic terraced steps below Omo Sebua */}
            {Array.from({ length: 5 }, (_, i) => (
              <rect
                key={i}
                x={395 - i * 18}
                y={1235 + i * 32}
                width={290 + i * 36}
                height={24}
                rx={4}
                fill={t.umpakStone}
                stroke={t.outline}
                strokeWidth={3}
              />
            ))}
          </svg>
        </DepthPlane>
        <DepthPlane k={1} anchor={S.anchor}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
            {/* Flanking tropical crowns */}
            <Foliage cx={165} cy={1160} r={88} fill={t.foliageNias} stroke={t.outline} strokeWidth={4} seed={183} />
            <Foliage cx={915} cy={1155} r={92} fill={t.foliageNias} stroke={t.outline} strokeWidth={4} seed={184} />

            {/* Omo Sebua bathed in warm golden afternoon light */}
            <OmoSebuaBuilding t={t} x={540} y={1232} scale={0.86} />

            {/* South Nias citizen in sourced traditional attire (nias-selatan-adat, rekonstruksi) standing proudly on plaza */}
            <Figure
              t={t}
              kind="mas"
              costume="nias-selatan-adat"
              x={270}
              y={1236}
              scale={0.22}
              tilt={-6}
              bob={breath}
            />

            {/* Brief echo of no-nail badge on "tanpa sebatang paku pun" */}
            <NoNailBadge t={t} x={540} y={505} pop={noNailEcho} />

            {/* Heritage recognition badges in top safe zone */}
            <WorldCard
              t={t}
              x={315}
              y={410}
              width={400}
              title="Cagar Budaya Nasional"
              subtitle="Desa Adat Bawömataluo"
              pop={cagarPop}
            />
            <WorldCard
              t={t}
              x={765}
              y={410}
              width={400}
              title="UNESCO Tentative List"
              subtitle="Terdaftar Sejak 2009"
              pop={unescoPop}
            />
          </svg>
        </DepthPlane>
        <DepthPlane k={0.62} anchor={S.anchor} blur={2.2}>
          <ForegroundPlazaPlane t={t} frame={frame} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
