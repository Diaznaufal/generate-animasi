import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, GrassTuft, TexOver } from "../kit/cinema/Texture";
import { Figure, Outlined, toLocal } from "../art/Kit";
import { BarberApronPin, CurtainShirtRack, FarCityRoofs, SkyBackdrop } from "../art/Props";
import { figureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock, stride } from "../timing";

const SCENE = spec.scenes[0];
const KEYS = SCENE.cameraKeys as DepthKey[];
const LIGHTING = SCENE.lighting as SceneLighting;

export const S01HookDuaKios: React.FC = () => {
  const frame = useCurrentFrame();
  const clock = sceneClock(SCENE.id);
  const t = themeAt(SCENE.startFrame + frame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const wTiga = clock.word("tiga");
  const wTirai = clock.word("tirai");
  const wSepuluh = clock.word("Sepuluh");

  // Curtain slides open right as "menggantung tiga kemeja putih di balik tirai" plays
  const curtainOpen = ramp(frame, Math.max(20, wTiga - 22), 26);
  const badge3Pop = pop(frame, wTiga - 6);
  // Customer on left walks smoothly into the modern glass barbershop
  const custWalk = ramp(frame, 10, 66);
  const custX = interpolate(custWalk, [0, 1], [110, 290]);
  // Right hand reaches smoothly to the right to pull back the curtain (never crosses face)
  const karnoHandR = toLocal(
    { x: 706 + (1 - curtainOpen) * 115, y: 805 },
    615,
    1140,
    0.72
  );
  const warmGlow = 0.22 + 0.14 * ramp(frame, wSepuluh - 10, 28);

  return (
    <CineScene keys={[]} lighting={LIGHTING}>
      <DepthStage keys={KEYS} anchor={SCENE.anchor} cam={cam} dof={1.1}>
        {/* Plane 1: Sky (k = 40) */}
        <DepthPlane k={40}>
          <SkyBackdrop t={t} frame={frame} mode="day" />
        </DepthPlane>

        {/* Plane 2: Far city rooftops & alley cables (k = 5.5) */}
        <DepthPlane k={5.5}>
          <FarCityRoofs t={t} baseY={920} />
        </DepthPlane>

        {/* Plane 3: Midground alley walls & potted plants (k = 2.2) */}
        <DepthPlane k={2.2}>
          <TexOver
            shape={
              <rect
                x={-160}
                y={690}
                width={1400}
                height={520}
                fill={t.alleyWall}
                stroke={t.outline}
                strokeWidth={4}
              />
            }
            layers={["stucco", "slab"]}
          />
          {/* Midground alley corridor gap between shops */}
          <rect
            x={468}
            y={740}
            width={118}
            height={420}
            fill={mixHex(t.alleyWall, t.sky, 0.35)}
            stroke={t.outline}
            strokeWidth={3.5}
          />
          <Sway x={526} y={960} amp={2.2} period={95} seed={2}>
            <Foliage cx={526} cy={925} r={54} fill={t.foliageGreen} />
          </Sway>
        </DepthPlane>

        {/* Plane 4: Two barbershop facades — Left modern glass, Right Pak Karno wooden kiosk (k = 1.25) */}
        <DepthPlane k={1.25}>
          {/* Alley street floor strip */}
          <TexOver
            shape={
              <rect
                x={-200}
                y={1090}
                width={1480}
                height={620}
                fill={t.alleyAsphalt}
                stroke={t.outline}
                strokeWidth={4}
              />
            }
            layers={["stone", "patches"]}
          />

          {/* LEFT: Modern bright glass barbershop */}
          <g>
            <TexOver
              shape={
                <rect
                  x={45}
                  y={525}
                  width={415}
                  height={590}
                  rx={12}
                  fill={t.modernShopFrame}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
              layers={["plaster", "slab"]}
            />
            {/* Bright glass storefront */}
            <rect
              x={72}
              y={615}
              width={360}
              height={468}
              rx={8}
              fill={t.modernShopGlass}
              stroke={t.outline}
              strokeWidth={4}
            />
            {/* Diagonal glass shine */}
            <polygon
              points="102,620 170,620 96,1076 76,1076"
              fill={t.text}
              opacity={0.28}
            />
            <polygon
              points="196,620 222,620 148,1076 122,1076"
              fill={t.text}
              opacity={0.18}
            />
            {/* Haircut style posters inside window */}
            {[110, 224, 338].map((px, idx) => (
              <g key={idx} transform={`translate(${px} 728)`}>
                <rect
                  x={-36}
                  y={-52}
                  width={72}
                  height={102}
                  rx={6}
                  fill={t.text}
                  stroke={t.outline}
                  strokeWidth={3.5}
                />
                <circle cx={0} cy={-8} r={20} fill={t.skin} stroke={t.outline} strokeWidth={3} />
                <path
                  d={
                    idx === 0
                      ? "M -20 -12 Q -18 -34 0 -34 Q 18 -34 20 -12 Q 8 -22 0 -20 Q -10 -22 -20 -12 Z"
                      : idx === 1
                        ? "M -22 -8 L -16 -34 L 18 -30 L 22 -8 Z"
                        : "M -20 -10 Q 0 -38 22 -14 L 14 -6 Q 0 -18 -16 -6 Z"
                  }
                  fill={t.panel}
                />
              </g>
            ))}
            {/* Neon header board (clean untextured text) */}
            <rect
              x={84}
              y={548}
              width={336}
              height={48}
              rx={10}
              fill={t.panel}
              stroke={t.modernShopGlass}
              strokeWidth={4}
            />
            <text
              x={252}
              y={582}
              textAnchor="middle"
              fontFamily={t.fontDisplay}
              fontWeight={900}
              fontSize={28}
              fill={t.text}
            >
              BARBERSHOP
            </text>
          </g>

          {/* RIGHT: Pak Karno's wooden alley barbershop with open door & curtain corner */}
          <g>
            {/* Sloped corrugated roof */}
            <TexOver
              shape={
                <polygon
                  points="540,565 1035,535 1055,595 525,610"
                  fill={t.structure}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
              layers={["wood", "under"]}
            />
            {/* Wooden kiosk body */}
            <TexOver
              shape={
                <rect
                  x={555}
                  y={600}
                  width={465}
                  height={515}
                  rx={10}
                  fill={t.kioskWood}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
              layers={["woodV", "slab"]}
            />
            {/* Warm open interior wall */}
            <TexOver
              shape={
                <rect
                  x={586}
                  y={638}
                  width={406}
                  height={446}
                  rx={8}
                  fill={mixHex(t.alleyWall, t.horizon, 0.35)}
                  stroke={t.outline}
                  strokeWidth={4}
                />
              }
              layers={["plaster"]}
            />
            {/* Warm interior light wash */}
            <rect
              x={590}
              y={642}
              width={398}
              height={438}
              fill={t.accent}
              opacity={warmGlow}
            />
            {/* Mirror on left interior wall */}
            <rect
              x={608}
              y={678}
              width={86}
              height={138}
              rx={6}
              fill={t.mirrorGlass}
              stroke={t.kioskWoodDark}
              strokeWidth={7}
            />
            {/* Curtain + 3 white shirts rack in right interior corner */}
            <CurtainShirtRack
              t={t}
              x={688}
              y={668}
              frame={frame}
              open={curtainOpen}
              shirtsCount={3}
              scale={0.86}
              glow={frame > wTirai - 10}
            />
            {/* Wooden sign board */}
            <rect
              x={586}
              y={585}
              width={242}
              height={42}
              rx={8}
              fill={t.kioskWoodDark}
              stroke={t.outline}
              strokeWidth={4}
            />
            <text
              x={707}
              y={615}
              textAnchor="middle"
              fontFamily={t.fontDisplay}
              fontWeight={900}
              fontSize={23}
              fill={t.text}
            >
              PANGKAS RAMBUT
            </text>
          </g>
        </DepthPlane>

        {/* Plane 5: Actors & numeric prop marker (k = 1.0) */}
        <DepthPlane k={1.0}>
          {/* Customer walking into modern shop on left */}
          <Figure
            t={figureTheme(t, "citizen")}
            kind="mas"
            x={custX}
            y={1145}
            scale={0.68}
            walk={stride(frame, custWalk)}
            handL={{ x: -86, y: -265 }}
            handR={{ x: 86, y: -295 }}
            look={1}
          />
          {/* Pak Karno inside right kiosk pulling back the curtain */}
          <Figure
            t={figureTheme(t, "karno")}
            kind="mas"
            x={615}
            y={1140}
            scale={0.72}
            look={1}
            tilt={-3}
            pin={<BarberApronPin t={t} />}
            handL={{ x: -78, y: -265 }}
            handR={karnoHandR}
          />
          {/* Clean untextured numeral marker "3" well inside safe area */}
          {badge3Pop > 0.01 ? (
            <g transform={`translate(872 622) scale(${badge3Pop})`}>
              <circle r={30} fill={t.panel} stroke={t.accent} strokeWidth={4.5} />
              <Outlined t={figureTheme(t, "karno")} x={0} y={12} size={38} text="3" color={t.accent} />
            </g>
          ) : null}
          <Motes x={560} y={620} w={420} h={460} count={20} color={t.text} size={3.6} seed={3} opacity={0.55} />
        </DepthPlane>

        {/* Plane 6: Foreground alley paving, planter pot & grass tufts filling lower third (k = 0.65) */}
        <DepthPlane k={0.65} blur={1.6}>
          <TexOver
            shape={
              <rect
                x={-260}
                y={1375}
                width={1600}
                height={660}
                fill={mixHex(t.alleyAsphalt, t.ground, 0.35)}
                stroke={t.outline}
                strokeWidth={5}
              />
            }
            layers={["stone", "patches"]}
          />
          {/* Alley curb stones */}
          <TexOver
            shape={
              <rect
                x={-240}
                y={1358}
                width={1560}
                height={34}
                fill={t.alleyWall}
                stroke={t.outline}
                strokeWidth={4}
              />
            }
            layers={["stone"]}
          />
          {/* Foreground corner terracotta pot + foliage (left & right corners, clear of caption band) */}
          <TexOver
            shape={
              <polygon
                points="24,1480 144,1480 124,1625 44,1625"
                fill={t.structure}
                stroke={t.outline}
                strokeWidth={4.5}
              />
            }
            layers={["stucco", "slab"]}
          />
          <Sway x={84} y={1478} amp={3} period={84} seed={5}>
            <Foliage cx={84} cy={1445} r={66} fill={t.foliageGreen} />
          </Sway>
          <GrassTuft x={950} y={1545} fill={t.foliageGreen} />
          <GrassTuft x={1015} y={1568} fill={t.foliageGreen} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
