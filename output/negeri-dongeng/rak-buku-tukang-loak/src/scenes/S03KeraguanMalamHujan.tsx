import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, Glow, Rays, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, depthCameraAt, flicker, type DepthKey } from "../kit/cinema/DepthStage";
import { TexOver } from "../kit/cinema/Texture";
import { Figure, REST_L, pose } from "../art/Kit";
import {
  BookProp,
  DarmanHeadTop,
  FarKampungRoofs,
  ForegroundPorch,
  HangingScale,
  KampungSky,
  PorchBookShelf,
  TornBooksAndMoney,
} from "../art/Props";
import { figureTheme, mixHex, themeAt } from "../theme";
import { pop, sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S03_Keraguan_MalamHujan";
const sceneSpec = spec.scenes[2];
const keys = sceneKeys(SCENE_ID) as DepthKey[];
const clock = sceneClock(SCENE_ID);

export const S03KeraguanMalamHujan: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = sceneSpec.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(keys, frame, { drift: sceneSpec.drift, impacts: sceneSpec.impacts });

  const sobekF = clock.word("sobek");
  const raguF = clock.word("ragu");
  const satuF = clock.word("satu");

  const badge2Pop = pop(frame, Math.max(8, sobekF - 10));
  const badge1Pop = pop(frame, Math.max(18, satuF - 8));

  // Pak Darman holds 1 intact book hovering over the scale sack, hesitates, then gently pulls it back
  const darmanHandR = pose(
    frame,
    [
      [0, { x: 66, y: -315 }],
      [Math.max(20, raguF - 6), { x: 112, y: -310 }],
      [Math.max(38, satuF + 6), { x: 120, y: -292 }],
      [Math.max(58, satuF + 42), { x: 82, y: -328 }],
    ],
    16
  );

  const scaleSway = Math.sin(frame / 22) * 2.4;
  const bulbGlow = flicker(frame, 7, 0.12);
  const lighting = sceneSpec.lighting as SceneLighting;

  // Deterministic falling rain streaks outside the porch
  const rainDrops = Array.from({ length: 42 }, (_, i) => {
    const rx = ((i * 43) % 1360) - 120;
    const ry = ((i * 97 + frame * 28) % 1500) - 120;
    return { x: rx, y: ry, len: 52 + (i % 4) * 16 };
  });

  const bookHoverY = interpolate(frame, [Math.max(16, raguF), Math.max(40, satuF + 18)], [0, 8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <CineScene keys={[]} lighting={{ mood: lighting.mood, beats: lighting.beats }}>
      <DepthStage keys={keys} anchor={sceneSpec.anchor} cam={cam} dof={1.2}>
        {/* Plane 1: Dark rainy night sky (k=40) */}
        <DepthPlane k={40}>
          <KampungSky t={t} frame={frame} sunX={220} sunY={370} night />
        </DepthPlane>

        {/* Plane 2: Outside dark alley & heavy rain streaks swelling on dolly-zoom (k=3.5) */}
        <DepthPlane k={3.5}>
          <g>
            <FarKampungRoofs t={t} y={900} night />
            <g opacity={0.68}>
              {rainDrops.map((r, i) => (
                <line
                  key={i}
                  x1={r.x}
                  y1={r.y}
                  x2={r.x - 14}
                  y2={r.y + r.len}
                  stroke={t.rainDrop}
                  strokeWidth={3}
                  strokeLinecap="round"
                />
              ))}
            </g>
          </g>
        </DepthPlane>

        {/* Plane 3: Dim rainy porch back wall, half-empty shelf, dim hanging bulb (k=1.25) */}
        <DepthPlane k={1.25}>
          <g>
            {/* Porch back wall */}
            <TexOver
              shape={<rect x={-120} y={460} width={760} height={860} fill={mixHex(t.alleyWall, t.panel, 0.56)} stroke={t.outline} strokeWidth={4.5} />}
              layers={["plaster", "slab"]}
              seed={301}
            />
            <TexOver
              shape={<rect x={-120} y={985} width={760} height={335} fill={mixHex(t.woodDark, t.panel, 0.35)} stroke={t.outline} strokeWidth={4} />}
              layers={["woodV"]}
              seed={302}
            />
            {/* Roof eaves & dripping eaves edge */}
            <TexOver
              shape={<rect x={-140} y={420} width={1360} height={74} fill={mixHex(t.woodDark, t.panel, 0.45)} stroke={t.outline} strokeWidth={4.5} />}
              layers={["wood", "under"]}
              seed={303}
            />
            <TexOver
              shape={<rect x={616} y={490} width={34} height={830} fill={mixHex(t.woodWarm, t.panel, 0.45)} stroke={t.outline} strokeWidth={4.5} />}
              layers={["woodV"]}
              seed={304}
            />
            {/* Porch wet floor */}
            <TexOver
              shape={<rect x={-240} y={1185} width={1560} height={960} fill={mixHex(t.ground, t.panel, 0.42)} stroke={t.outline} strokeWidth={4.5} />}
              layers={["patches", "stone"]}
              seed={305}
            />

            {/* Half-empty bookshelf on back left */}
            <PorchBookShelf t={t} x={175} y={1188} w={210} h={262} variant="half" />

            {/* Dim flickering yellow porch bulb */}
            <line x1={520} y1={492} x2={520} y2={560} stroke={t.outline} strokeWidth={4} />
            <circle cx={520} cy={574} r={16} fill={t.accent} stroke={t.outline} strokeWidth={3.5} opacity={0.85 * bulbGlow} />

            {/* Hanging iron scale waiting on right */}
            <HangingScale t={t} x={720} y={494} sway={scaleSway} load="empty" scale={1.12} />

            {/* Motivated night lights & cold window rays */}
            {(lighting.lights ?? []).map((l, i) => (
              <Glow key={i} light={l} frame={frame} index={i} />
            ))}
            {(lighting.rays ?? []).map((r, i) => (
              <Rays key={i} ray={r} frame={frame} index={i} />
            ))}
          </g>
        </DepthPlane>

        {/* Plane 4: Bench with thin money & 2 torn books + Pak Darman hesitating with 1 book (k=1.0) */}
        <DepthPlane k={1.0}>
          <g>
            {/* Bench on left-center */}
            <TornBooksAndMoney t={t} x={338} y={1082} popVal={badge2Pop} />

            {/* Pak Darman holding 1 intact book hesitantly above the scale sack */}
            <Figure
              t={figureTheme(t, "darman")}
              kind="mas"
              x={558}
              y={1242}
              scale={0.8}
              lean={5}
              tilt={11}
              look={0.45}
              handL={REST_L}
              handR={darmanHandR}
              pin={<DarmanHeadTop t={t} kind="cap" tilt={11} look={0.45} />}
              holdR={
                <g transform={`translate(10 ${(-16 + bookHoverY).toFixed(1)})`}>
                  <BookProp t={t} x={0} y={0} w={54} h={68} color={t.bookTeal} rotate={-6} />
                </g>
              }
            />

            {/* Crisp untextured badge "1" above the held book */}
            <g transform={`translate(662 872) scale(${badge1Pop.toFixed(3)})`}>
              <circle r={26} fill={t.panel} stroke={t.outline} strokeWidth={4} />
              <text x={0} y={9} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={30} fill={t.accent}>
                1
              </text>
            </g>

            {/* Slow drifting dust under dim lamp */}
            <Motes x={360} y={580} w={360} h={460} count={14} color={t.accent} size={3.2} seed={31} opacity={0.35} />
          </g>
        </DepthPlane>

        {/* Plane 5: Foreground dark porch edge (k=0.62) */}
        <DepthPlane k={0.62} blur={2.0}>
          <ForegroundPorch t={t} frame={frame} night />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
