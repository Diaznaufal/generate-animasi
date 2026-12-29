import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { TexOver } from "../kit/cinema/Texture";
import { Figure, toLocal } from "../art/Kit";
import {
  BarberApronPin,
  BarberChair,
  CurtainShirtRack,
  HangingShirt,
  ScissorsProp,
  SkyBackdrop,
  SteamIron,
  WallClock,
} from "../art/Props";
import { figureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock } from "../timing";

const SCENE = spec.scenes[1];
const KEYS = SCENE.cameraKeys as DepthKey[];
const LIGHTING = SCENE.lighting as SceneLighting;

export const S02RutinitasSetrikaKursi: React.FC = () => {
  const frame = useCurrentFrame();
  const clock = sceneClock(SCENE.id);
  const t = themeAt(SCENE.startFrame + frame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const wPerantau = clock.word("Perantau");
  const wPakai = clock.word("Pakai");
  const wKusut = clock.word("kusut");
  const wWarga = clock.word("warga");

  // Part 1 = morning ironing at 06.00; Part 2 (at the whip) = barber chair & handing over shirt
  const part2 = frame >= wPerantau - 4;
  const duskMix = ramp(frame, wKusut - 8, 30);

  // Iron glides smoothly back and forth across shirt on ironing table
  const ironX = 520 + Math.sin(frame * 0.14) * 58;
  const ironY = 928;
  const karnoIronHand = toLocal({ x: ironX - 8, y: ironY - 26 }, 382, 1185, 0.8);

  // Part 2 actions: snip scissors -> hand over crisp white shirt -> shirt returns creased on bench
  const handover = ramp(frame, wPakai - 10, 24);
  const snipPhase = Math.max(0, 1 - handover) * (0.5 + 0.5 * Math.sin(frame * 0.55));
  const creasedShow = pop(frame, wKusut - 4);
  const citizenPass = ramp(frame, wWarga - 18, 65);
  const citizenX = interpolate(citizenPass, [0, 1], [150, 410]);

  // Pak Karno has flip={true}, so positive local X reaches LEFT toward the applicant in the barber chair!
  const targetWorldP2 =
    handover < 0.15
      ? { x: 545, y: 748 }
      : {
          x: interpolate(handover, [0, 1], [670, 562]),
          y: interpolate(handover, [0, 1], [820, 868]),
        };
  const karnoP2HandR = {
    x: (715 - targetWorldP2.x) / 0.78,
    y: (targetWorldP2.y - 1175) / 0.78,
  };

  const shirtsLeft: 1 | 2 | 3 = duskMix > 0.5 ? 1 : handover > 0.5 ? 2 : 3;

  return (
    <CineScene keys={[]} lighting={LIGHTING}>
      <DepthStage keys={KEYS} anchor={SCENE.anchor} cam={cam} dof={1.1}>
        {/* Plane 1: Outside sky through kiosk window (k = 40) */}
        <DepthPlane k={40}>
          <SkyBackdrop t={t} frame={frame} mode={duskMix > 0.45 ? "dusk" : "day"} />
        </DepthPlane>

        {/* Plane 2: Outside alley wall + passing neighbor seen through open window (k = 3.5) */}
        <DepthPlane k={3.5}>
          <TexOver
            shape={
              <rect
                x={-100}
                y={560}
                width={1280}
                height={620}
                fill={mixHex(t.alleyWall, t.panel, duskMix * 0.25)}
                stroke={t.outline}
                strokeWidth={4}
              />
            }
            layers={["stucco"]}
          />
          {part2 && duskMix > 0.15 ? (
            <Figure
              t={figureTheme(t, "citizen")}
              kind="wife"
              x={citizenX}
              y={1040}
              scale={0.56}
              tilt={Math.sin(frame * 0.24) * 6}
              handL={{ x: -72, y: -270 }}
              handR={{ x: 76, y: -270 }}
            />
          ) : null}
        </DepthPlane>

        {/* Plane 3: Kiosk wooden & plaster interior back wall with real window opening (k = 1.25) */}
        <DepthPlane k={1.25}>
          {/* Interior upper plaster wall around window cutout (x 110..420, y 520..820) */}
          <TexOver
            shape={
              <path
                d="M -160 120 H 1240 V 1460 H -160 Z M 110 520 V 820 H 420 V 520 Z"
                fillRule="evenodd"
                fill={mixHex(t.wall, t.kioskWood, 0.22)}
                stroke={t.outline}
                strokeWidth={4}
              />
            }
            layers={["plaster", "slab"]}
          />
          {/* Lower wooden wainscoting */}
          <TexOver
            shape={
              <rect
                x={-160}
                y={960}
                width={1400}
                height={520}
                fill={t.kioskWood}
                stroke={t.outline}
                strokeWidth={4}
              />
            }
            layers={["woodV", "under"]}
          />
          {/* Window wooden frame + sill */}
          <rect
            x={106}
            y={516}
            width={318}
            height={308}
            fill="none"
            stroke={t.kioskWoodDark}
            strokeWidth={14}
          />
          <line x1={265} y1={520} x2={265} y2={820} stroke={t.kioskWoodDark} strokeWidth={8} />
          <rect
            x={92}
            y={820}
            width={346}
            height={22}
            rx={6}
            fill={t.kioskWoodDark}
            stroke={t.outline}
            strokeWidth={4}
          />

          {!part2 ? (
            <>
              {/* Part 1: Wall clock showing 06.00 + curtain rack with 3 white shirts */}
              <WallClock t={t} x={538} y={560} r={54} hourAngle={180} minAngle={0} label="06.00" />
              <CurtainShirtRack
                t={t}
                x={668}
                y={530}
                frame={frame}
                open={0.96}
                shirtsCount={3}
                scale={0.82}
              />
            </>
          ) : (
            <>
              {/* Part 2: Large wooden mirror + tool shelf + corner curtain rack */}
              <TexOver
                shape={
                  <rect
                    x={465}
                    y={515}
                    width={220}
                    height={315}
                    rx={12}
                    fill={t.kioskWoodDark}
                    stroke={t.outline}
                    strokeWidth={5}
                  />
                }
                layers={["wood"]}
              />
              <rect
                x={485}
                y={535}
                width={180}
                height={275}
                rx={6}
                fill={t.mirrorGlass}
                stroke={t.outline}
                strokeWidth={4}
              />
              <polygon points="502,540 546,540 492,760 488,760" fill={t.text} opacity={0.28} />
              <CurtainShirtRack
                t={t}
                x={702}
                y={530}
                frame={frame}
                open={0.95}
                shirtsCount={shirtsLeft}
                creasedIndex={duskMix > 0.5 ? 0 : -1}
                scale={0.8}
              />
            </>
          )}
        </DepthPlane>

        {/* Plane 4: Actors & work stations (k = 1.0) */}
        <DepthPlane k={1.0}>
          {!part2 ? (
            <g>
              {/* Ironing table + textured fabric ironing pad */}
              <TexOver
                shape={
                  <rect
                    x={405}
                    y={946}
                    width={365}
                    height={30}
                    rx={10}
                    fill={t.kioskWoodDark}
                    stroke={t.outline}
                    strokeWidth={4}
                  />
                }
                layers={["wood"]}
              />
              <TexOver
                shape={
                  <rect
                    x={420}
                    y={932}
                    width={335}
                    height={18}
                    rx={6}
                    fill={t.curtainTeal}
                    stroke={t.outline}
                    strokeWidth={3.5}
                  />
                }
                layers={["fabric"]}
              />
              {/* Table legs */}
              <rect x={442} y={976} width={20} height={210} fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={4} />
              <rect x={712} y={976} width={20} height={210} fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={4} />

              {/* Crisp white shirt laid flat on ironing board */}
              <path
                d="M 455 934 L 695 934 L 712 952 L 442 952 Z"
                fill={t.shirtWhite}
                stroke={t.outline}
                strokeWidth={3.5}
              />
              <SteamIron t={t} x={ironX} y={ironY} frame={frame} steam={1} scale={0.95} />

              {/* Pak Karno leaning warmly over ironing board */}
              <Figure
                t={figureTheme(t, "karno")}
                kind="mas"
                x={382}
                y={1185}
                scale={0.8}
                lean={5}
                tilt={8}
                look={1}
                pin={<BarberApronPin t={t} />}
                handL={{ x: -70, y: -260 }}
                handR={karnoIronHand}
              />
            </g>
          ) : (
            <g>
              {/* Barber chair + young job applicant with brown folder */}
              <BarberChair t={t} x={475} y={1175} scale={0.95} />
              <Figure
                t={figureTheme(t, handover > 0.72 ? "applicantWhite" : "applicant")}
                kind="mas"
                x={482}
                y={1145}
                scale={0.76}
                sit={0.88}
                look={1}
                handL={{ x: -64, y: -275 }}
                handR={{ x: 88, y: -290 }}
                holdR={
                  <rect
                    x={-16}
                    y={-28}
                    width={52}
                    height={66}
                    rx={6}
                    fill={t.folderBrown}
                    stroke={t.outline}
                    strokeWidth={3.5}
                  />
                }
              />
              {/* Pak Karno cutting hair, then handing over crisp white shirt */}
              <Figure
                t={figureTheme(t, "karno")}
                kind="mas"
                x={715}
                y={1175}
                scale={0.78}
                flip
                look={-1}
                tilt={-4}
                pin={<BarberApronPin t={t} />}
                handL={{ x: -76, y: -260 }}
                handR={karnoP2HandR}
                holdR={
                  handover < 0.18 ? (
                    <ScissorsProp t={t} open={snipPhase} scale={1.05} />
                  ) : (
                    <g transform="translate(0 -18) scale(0.55)">
                      <HangingShirt t={t} x={0} y={0} glow={handover > 0.3} />
                    </g>
                  )
                }
              />

              {/* Later in dusk: creased shirt tossed onto side wooden bench */}
              {creasedShow > 0.01 ? (
                <g transform={`translate(810 1075) scale(${creasedShow})`}>
                  <TexOver
                    shape={
                      <rect
                        x={-90}
                        y={28}
                        width={180}
                        height={24}
                        rx={8}
                        fill={t.kioskWoodDark}
                        stroke={t.outline}
                        strokeWidth={4}
                      />
                    }
                    layers={["wood"]}
                  />
                  <path
                    d="M -62 28 Q -42 -12 8 -6 Q 54 -14 68 28 Z"
                    fill={t.shirtCreased}
                    stroke={t.outline}
                    strokeWidth={4}
                    strokeLinejoin="round"
                  />
                  <path
                    d="M -30 6 L -6 18 L -22 24 M 18 4 L 36 16"
                    fill="none"
                    stroke={t.outline}
                    strokeWidth={3}
                    opacity={0.55}
                  />
                </g>
              ) : null}
            </g>
          )}
          <Motes x={180} y={480} w={700} h={580} count={24} color={t.text} size={3.6} seed={11} opacity={0.5} />
        </DepthPlane>

        {/* Plane 5: Foreground kiosk cement floor & near waiting bench edge (k = 0.62) */}
        <DepthPlane k={0.62} blur={1.8}>
          <TexOver
            shape={
              <rect
                x={-260}
                y={1370}
                width={1600}
                height={680}
                fill={mixHex(t.floor, t.ground, 0.35)}
                stroke={t.outline}
                strokeWidth={5}
              />
            }
            layers={["patches", "stone"]}
          />
          {/* Corner of wooden waiting bench & cloth basket (outside caption band) */}
          <TexOver
            shape={
              <rect
                x={-40}
                y={1495}
                width={260}
                height={155}
                rx={16}
                fill={t.kioskWoodDark}
                stroke={t.outline}
                strokeWidth={5}
              />
            }
            layers={["wood"]}
          />
          <TexOver
            shape={
              <rect
                x={850}
                y={1490}
                width={210}
                height={145}
                rx={18}
                fill={t.curtainTeal}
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
