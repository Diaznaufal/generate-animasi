import React from "react";
import { useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { TexOver } from "../kit/cinema/Texture";
import { Figure, REST_L, toLocal } from "../art/Kit";
import {
  AlleySky,
  PadlockedDoorRow,
  PorchForegroundFloor,
  RainStreaks,
  ThreeThermosesBench,
} from "../art/KosProps";
import { figureTheme, mixHex, themeAt } from "../theme";
import { sceneKeys } from "../timing";

const SCENE = spec.scenes[2];
const KEYS = sceneKeys(SCENE.id) as DepthKey[];
const LIGHTING = SCENE.lighting as SceneLighting;

export const S03KeraguanEmpatKamar: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = SCENE.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const lampFlicker = 0.85 + 0.15 * Math.sin(frame * 0.43) * Math.cos(frame * 0.17);
  const rippleR = 16 + ((frame * 1.1) % 36);
  const rippleOp = 1 - ((frame * 1.1) % 36) / 36;

  // Bu Ratna seated firmly on left half of the wide wooden porch bench, hand resting gently on her aching knee
  const ratnaX = 438;
  const ratnaY = 1138;
  const ratnaScale = 0.56;
  const kneeTarget = toLocal({ x: 486, y: 1018 }, ratnaX, ratnaY, ratnaScale);

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={SCENE.anchor} cam={cam} dof={1.2}>
        {/* Plane 1: Rainy night sky (k = 40) */}
        <DepthPlane k={40} anchor={SCENE.anchor}>
          <AlleySky t={t} frame={frame} mode="night" />
        </DepthPlane>

        {/* Plane 2: Outside rainy fence & dark alley pressing in during dolly-zoom (k = 3.4) */}
        <DepthPlane k={3.4} anchor={SCENE.anchor}>
          <TexOver
            shape={<rect x={-320} y={640} width={1720} height={540} fill={mixHex(t.panel, t.sky, 0.25)} stroke={t.outline} strokeWidth={4} />}
            layers={["stucco"]}
          />
          <RainStreaks t={t} frame={frame} heavy />
        </DepthPlane>

        {/* Plane 3: Dim porch back wall with 4 padlocked empty rooms (k = 1.25) */}
        <DepthPlane k={1.25} anchor={SCENE.anchor}>
          <TexOver
            shape={
              <path
                d="M -260 220 H 1340 V 1260 H -260 Z M -140 390 V 1040 H 140 V 390 Z"
                fillRule="evenodd"
                fill={mixHex(t.kosPlaster, t.panel, 0.58)}
                stroke={t.outline}
                strokeWidth={5}
              />
            }
            layers={["plaster", "slab"]}
          />
          {/* Row of 4 dark padlocked kos rooms */}
          <PadlockedDoorRow t={t} x={560} y={845} />
          {/* Dim hanging porch bulb */}
          <line x1={540} y1={240} x2={540} y2={372} stroke={t.outline} strokeWidth={4} />
          <circle cx={540} cy={386} r={16} fill={t.bulbGlow} opacity={0.72 * lampFlicker} stroke={t.outline} strokeWidth={3} />
          <circle cx={540} cy={386} r={140} fill={t.bulbGlow} opacity={0.14 * lampFlicker} />
        </DepthPlane>

        {/* Plane 4: Bu Ratna seated on bench holding knee, gazing at 3 faded red thermoses (k = 1.0) */}
        <DepthPlane k={1.0} anchor={SCENE.anchor}>
          {/* Wide wooden porch bench supporting Bu Ratna on left and 3 faded red thermoses on right */}
          <ThreeThermosesBench t={t} x={560} y={1046} frame={frame} count={3} faded steam={false} wide thermosShiftX={60} />

          {/* Bu Ratna sitting at left end of bench, bowed slightly, hand on aching knee */}
          <Figure
            kind="wife"
            t={figureTheme(t, "ratna")}
            x={ratnaX}
            y={ratnaY}
            scale={ratnaScale}
            sit={0.92}
            tilt={12}
            lean={6}
            handL={REST_L}
            handR={kneeTarget}
          />

          {/* Quiet rain puddle ripple near edge of porch */}
          <ellipse cx={215} cy={1145} rx={rippleR} ry={rippleR * 0.28} fill="none" stroke={t.rainDrop} strokeWidth={3} opacity={rippleOp * 0.55} />
          <RainStreaks t={t} frame={frame} heavy xMin={-120} xMax={260} yMin={320} yMax={1180} />
          <Motes count={12} color={t.bulbGlow} x={340} y={420} w={420} h={480} opacity={0.22 * lampFlicker} />
        </DepthPlane>

        {/* Plane 5: Foreground dim porch floor & doormat (k = 0.62) */}
        <DepthPlane k={0.62} anchor={SCENE.anchor} blur={2.4}>
          <PorchForegroundFloor t={t} mode="interior" />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
