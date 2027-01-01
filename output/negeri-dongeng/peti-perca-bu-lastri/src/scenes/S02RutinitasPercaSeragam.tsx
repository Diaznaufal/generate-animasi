import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { TexOver } from "../kit/cinema/Texture";
import { Figure, Mark, REST_L, REST_R } from "../art/Kit";
import {
  KioskForegroundFloor,
  KioskInteriorWall,
  MarketSky,
  MeasuringTapeNeck,
  SchoolUniformGarment,
  ScrapChest,
  TailorScissors,
  ThreadSpoolRack,
  VintageSewingMachine,
  WallClock0700,
} from "../art/TailorProps";
import { figureTheme, mixHex, themeAt } from "../theme";
import { sceneClock, sceneKeys } from "../timing";

const SCENE = spec.scenes[1];
const KEYS = sceneKeys(SCENE.id) as DepthKey[];
const CLOCK = sceneClock(SCENE.id);
const LIGHTING = SCENE.lighting as SceneLighting;

export const S02RutinitasPercaSeragam: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = SCENE.startFrame + frame;
  const t = themeAt(absFrame);
  const ft = figureTheme(t, "lastri");
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const keluargaAt = CLOCK.word("Keluarga");
  const menyambungAt = CLOCK.word("menyambungnya");
  const cobaAt = CLOCK.word("Coba");
  const upahAt = CLOCK.word("Upahnya");

  // Smooth phase transitions (no abrupt single-frame pops)
  const familyIn = interpolate(frame, [keluargaAt - 12, keluargaAt + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const mendedP = interpolate(frame, [menyambungAt, cobaAt], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.67, 1),
  });
  const handoverP = interpolate(frame, [cobaAt - 6, cobaAt + 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const coinsPop = interpolate(frame, [upahAt - 8, upahAt + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Sewing machine motion during stitching beat
  const isSewing = frame >= menyambungAt - 10 && frame <= cobaAt + 8;
  const wheelDeg = isSewing ? (frame - menyambungAt) * 18 : 0;
  const needleLift = isSewing ? 0.5 + 0.5 * Math.sin(frame * 1.1) : 0;
  const scissorOpen = 0.25 + 0.55 * Math.abs(Math.sin(frame * 0.24));
  const tickDeg = (frame * 6) % 360;

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={SCENE.anchor} cam={cam} dof={1.2}>
        {/* Plane 1: Outside sky through window (k = 40) */}
        <DepthPlane k={40} anchor={SCENE.anchor}>
          <MarketSky t={t} frame={frame} />
        </DepthPlane>

        {/* Plane 2: Outside market alley & neighbor glancing in (k = 3.5) */}
        <DepthPlane k={3.5} anchor={SCENE.anchor}>
          <TexOver
            shape={<rect x={-260} y={400} width={1600} height={680} fill={mixHex(t.marketWall, t.horizon, 0.25)} stroke={t.outline} strokeWidth={3} />}
            layers={["stucco"]}
          />
          {/* Neighbor tailor peeking curiously from across the alley when coins appear */}
          <g opacity={coinsPop}>
            <Figure
              t={figureTheme(t, "neighborTailor")}
              kind="wife"
              x={275}
              y={875}
              scale={0.44}
              look={0.6}
              tilt={-6}
            />
            <Mark t={ft} x={325} y={595} pop={coinsPop} text="?" />
          </g>
        </DepthPlane>

        {/* Plane 3: Kiosk interior back wall with real window, 07.00 clock, full thread rack (k = 1.25) */}
        <DepthPlane k={1.25} anchor={SCENE.anchor}>
          <KioskInteriorWall t={t} windowX={120} windowY={430} windowW={280} windowH={300} />
          <WallClock0700 t={t} ft={ft} x={540} y={525} tickDeg={tickDeg} />
          <ThreadSpoolRack t={t} ft={ft} x={820} y={565} mode="full" />
        </DepthPlane>

        {/* Plane 4: Actors & sewing station (k = 1.0) */}
        <DepthPlane k={1.0} anchor={SCENE.anchor}>
          {/* Vintage sewing table & wooden scrap chest below */}
          <VintageSewingMachine t={t} x={470} y={928} scale={0.76} wheelDeg={wheelDeg} needleLift={needleLift} />
          <ScrapChest t={t} x={470} y={1048} scale={0.72} lidOpen={1} mode="scraps" />

          {/* Tailor scissors resting/working on tabletop in early morning beat */}
          <g opacity={1 - familyIn * 0.65}>
            <TailorScissors t={t} x={375} y={892} open={scissorOpen} scale={0.95} />
          </g>

          {/* Bu Lastri sitting/standing beside sewing machine */}
          <Figure
            t={ft}
            kind="wife"
            x={332}
            y={1102}
            scale={0.62}
            lean={isSewing ? 6 : 2}
            tilt={isSewing ? 8 : handoverP * 6}
            pin={<MeasuringTapeNeck t={t} />}
            handL={isSewing ? { x: 110, y: -335 } : REST_L}
            handR={
              handoverP > 0.05
                ? { x: 145 + handoverP * 80, y: -365 }
                : isSewing
                  ? { x: 148, y: -340 + Math.sin(frame * 0.6) * 8 }
                  : { x: 118, y: -275 + Math.sin(frame * 0.25) * 14 }
            }
            holdR={
              handoverP > 0.05 ? (
                <SchoolUniformGarment t={t} x={24} y={8} scale={0.85} state={mendedP > 0.5 ? "mended" : "torn"} />
              ) : undefined
            }
          />

          {/* Laborer parent & school child arriving on right */}
          <g opacity={familyIn} transform={`translate(${(1 - familyIn) * 90} 0)`}>
            <Figure
              t={figureTheme(t, "laborerParent")}
              kind="mas"
              x={820}
              y={1104}
              scale={0.61}
              flip
              tilt={-4}
              handL={REST_L}
              handR={{ x: 64, y: -320 }}
            />
            <Figure
              t={figureTheme(t, handoverP > 0.6 ? "schoolChildNeat" : "schoolChildWorn")}
              kind="mas"
              x={702}
              y={1104}
              scale={0.44}
              flip
              bob={handoverP > 0.65 ? Math.abs(Math.sin(frame * 0.22)) * 12 : 0}
              handL={REST_L}
              handR={handoverP > 0.15 ? { x: 85, y: -345 } : REST_R}
            />
          </g>

          {/* Humble coins placed on the table edge */}
          {coinsPop > 0.02 ? (
            <g transform={`translate(585 916) scale(${coinsPop})`}>
              {[0, 14, 28].map((cx, i) => (
                <ellipse
                  key={i}
                  cx={cx}
                  cy={-i * 4}
                  rx={12}
                  ry={5.5}
                  fill={t.accent}
                  stroke={t.outline}
                  strokeWidth={2.5}
                />
              ))}
            </g>
          ) : null}

          <Motes x={220} y={480} w={620} h={480} count={22} color={t.accent} size={3.2} opacity={0.5} />
        </DepthPlane>

        {/* Plane 5: Foreground floor, stool & cloth basket (k = 0.62) */}
        <DepthPlane k={0.62} anchor={SCENE.anchor} blur={2.4}>
          <KioskForegroundFloor t={t} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
