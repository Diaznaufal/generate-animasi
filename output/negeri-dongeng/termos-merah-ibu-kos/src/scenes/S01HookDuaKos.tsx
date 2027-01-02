import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { Figure, REST_L, REST_R, toLocal } from "../art/Kit";
import {
  AlleySky,
  FarKampungRoofs,
  ModernKosFacade,
  PorchForegroundFloor,
  RainStreaks,
  ThreeThermosesBench,
} from "../art/KosProps";
import { figureTheme, mixHex, themeAt } from "../theme";
import { sceneClock, sceneKeys } from "../timing";

const SCENE = spec.scenes[0];
const KEYS = sceneKeys(SCENE.id) as DepthKey[];
const CLOCK = sceneClock(SCENE.id);
const LIGHTING = SCENE.lighting as SceneLighting;

export const S01HookDuaKos: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = SCENE.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const kunciAt = CLOCK.word("kunci");
  const cardBeep = interpolate(frame, [kunciAt - 6, kunciAt + 4, kunciAt + 22], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardReach = interpolate(frame, [kunciAt - 18, kunciAt, kunciAt + 24], [0, 1, 0.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.67, 1),
  });

  // Left modern tenant tapping card key
  const tenantX = 338;
  const tenantY = 1095;
  const tenantScale = 0.54;
  const readerTarget = toLocal({ x: 398, y: 896 }, tenantX, tenantY, tenantScale);
  const tenantHandR = {
    x: REST_R.x + (readerTarget.x - REST_R.x) * cardReach,
    y: REST_R.y + (readerTarget.y - REST_R.y) * cardReach,
  };

  // Right: Bu Ratna placing the third red thermos on her wooden terrace bench
  const termosAt = CLOCK.word("termos");
  const ratnaX = 858;
  const ratnaY = 1092;
  const ratnaScale = 0.56;
  const benchReach = interpolate(frame, [termosAt - 18, termosAt + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const benchTargetRaw = toLocal({ x: 755, y: 952 }, ratnaX, ratnaY, ratnaScale);
  // Bu Ratna is mirrored (flip=true), so negate local X so her front hand reaches left toward the bench
  const benchTarget = { x: -benchTargetRaw.x, y: benchTargetRaw.y };
  const ratnaHandR = {
    x: REST_R.x + (benchTarget.x - REST_R.x) * benchReach,
    y: REST_R.y + (benchTarget.y - REST_R.y) * benchReach,
  };

  // Warm glimpse of future Lebaran glow when narration jumps 12 years
  const duaAt = CLOCK.word("Dua");
  const futureGlow = interpolate(frame, [duaAt, duaAt + 26, SCENE.durationInFrames - 12], [0, 0.36, 0.22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={SCENE.anchor} cam={cam} dof={1.2}>
        {/* Plane 1: Night sky (k = 40) */}
        <DepthPlane k={40} anchor={SCENE.anchor}>
          <AlleySky t={t} frame={frame} mode="night" />
        </DepthPlane>

        {/* Plane 2: Far kampung roofs (k = 5.5) */}
        <DepthPlane k={5.5} anchor={SCENE.anchor}>
          <FarKampungRoofs t={t} night />
        </DepthPlane>

        {/* Plane 3: Mid campus alley walls (k = 2.2) */}
        <DepthPlane k={2.2} anchor={SCENE.anchor}>
          <TexOver
            shape={<rect x={-340} y={580} width={1760} height={580} fill={mixHex(t.kosPlaster, t.panel, 0.56)} stroke={t.outline} strokeWidth={3.5} />}
            layers={["stucco"]}
          />
          <TexOver
            shape={<rect x={-340} y={1035} width={1760} height={240} fill={mixHex(t.alleyPaving, t.panel, 0.35)} stroke={t.outline} strokeWidth={3.5} />}
            layers={["stone", "patches"]}
          />
          <Sway x={525} y={965} amp={2.2} period={90}>
            <Foliage cx={525} cy={908} r={50} fill={mixHex(t.foliageGreen, t.panel, 0.35)} stroke={t.outline} />
          </Sway>
        </DepthPlane>

        {/* Plane 4: Two kos houses side by side (k = 1.25) */}
        <DepthPlane k={1.25} anchor={SCENE.anchor}>
          {/* Left: Modern glass kos with card-key reader */}
          <ModernKosFacade t={t} x={265} y={920} frame={frame} cardBeep={cardBeep} />

          {/* Right: Bu Ratna's old wooden-porch kos */}
          <g transform="translate(790 920)">
            {/* Warm cozy interior seen through open terrace */}
            <rect x={-210} y={-320} width={420} height={520} fill={mixHex(t.panel, t.kosWoodDark, 0.5)} />
            {/* Plaster wall with open wooden terrace cutout */}
            <TexOver
              shape={
                <path
                  d="M -226 -356 H 226 V 205 H -226 Z M -174 -235 V 205 H 174 V -235 Z"
                  fillRule="evenodd"
                  fill={t.kosPlaster}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
              layers={["plaster", "slab"]}
            />
            {/* Wooden terrace posts & pitched roof */}
            <TexOver
              shape={<path d="M -248 -356 L 0 -428 L 248 -356 L 236 -302 L -236 -302 Z" fill={t.structure} stroke={t.outline} strokeWidth={5} />}
              layers={["wood", "under"]}
            />
            <TexOver
              shape={<rect x={-194} y={-298} width={22} height={503} fill={t.kosWood} stroke={t.outline} strokeWidth={4} />}
              layers={["woodV"]}
            />
            <TexOver
              shape={<rect x={172} y={-298} width={22} height={503} fill={t.kosWood} stroke={t.outline} strokeWidth={4} />}
              layers={["woodV"]}
            />
            {/* Curtained window inside terrace */}
            <rect x={-136} y={-196} width={118} height={106} rx={4} fill={mixHex(t.bulbGlow, t.kosWood, 0.45)} stroke={t.outline} strokeWidth={4} />
            <TexOver
              shape={<path d="M -134 -194 H -82 Q -96 -140 -134 -92 Z" fill={t.lebaranCream} stroke={t.outline} strokeWidth={3} />}
              layers={["fabric"]}
            />
            {/* Warm hanging terrace bulb */}
            <line x1={0} y1={-300} x2={0} y2={-228} stroke={t.outline} strokeWidth={3.5} />
            <circle cx={0} cy={-216} r={15} fill={t.bulbGlow} stroke={t.outline} strokeWidth={3} />
            <circle cx={0} cy={-216} r={88} fill={t.bulbGlow} opacity={0.18 + futureGlow * 0.45} />
          </g>
        </DepthPlane>

        {/* Plane 5: Actors & three red thermoses on bench (k = 1.0) */}
        <DepthPlane k={1.0} anchor={SCENE.anchor}>
          {/* Left tenant tapping access card */}
          <Figure
            kind="mas"
            t={figureTheme(t, "modernTenant")}
            x={tenantX}
            y={tenantY}
            scale={tenantScale}
            tilt={-4 * cardReach}
            handL={REST_L}
            handR={tenantHandR}
            holdR={
              <rect x={-16} y={-10} width={32} height={22} rx={4} fill={t.keycardBlue} stroke={t.outline} strokeWidth={3} />
            }
          />

          {/* Right: wooden terrace bench with 3 steaming red thermoses */}
          <ThreeThermosesBench t={t} x={738} y={1028} frame={frame} count={3} steam />

          {/* Bu Ratna standing beside bench gently tending thermoses */}
          <Figure
            kind="wife"
            t={figureTheme(t, "ratna")}
            x={ratnaX}
            y={ratnaY}
            scale={ratnaScale}
            flip
            tilt={-6 * benchReach}
            lean={-3 * benchReach}
            handL={REST_L}
            handR={ratnaHandR}
          />

          {/* Subtle warm Lebaran glow over terrace when time jump is spoken */}
          {futureGlow > 0.02 ? (
            <ellipse cx={765} cy={980} rx={210} ry={125} fill={t.bulbGlow} opacity={futureGlow} />
          ) : null}

          <RainStreaks t={t} frame={frame} />
          <Motes count={14} color={t.bulbGlow} x={540} y={680} w={460} h={460} opacity={0.35} />
        </DepthPlane>

        {/* Plane 6: Foreground wet alley paving & porch plants (k = 0.64) */}
        <DepthPlane k={0.64} anchor={SCENE.anchor} blur={2.4}>
          <PorchForegroundFloor t={t} mode="alley" />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
