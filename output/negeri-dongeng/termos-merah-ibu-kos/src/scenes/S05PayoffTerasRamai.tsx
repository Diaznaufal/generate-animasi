import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { Birds, DepthPlane, DepthStage, LandBloom, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { Figure, REST_L, REST_R } from "../art/Kit";
import {
  AlleySky,
  FarKampungRoofs,
  KetupatBunting,
  PorchForegroundFloor,
  RantangStack,
  RedThermos,
  ThreeThermosesBench,
} from "../art/KosProps";
import { figureTheme, mixHex, themeAt } from "../theme";
import { sceneClock, sceneKeys } from "../timing";

const SCENE = spec.scenes[4];
const KEYS = sceneKeys(SCENE.id) as DepthKey[];
const CLOCK = sceneClock(SCENE.id);
const LIGHTING = SCENE.lighting as SceneLighting;

export const S05PayoffTerasRamai: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = SCENE.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const ramaiAt = CLOCK.word("ramai");
  const tigaAt = CLOCK.word("Tiga");
  const terasnyaAt = CLOCK.word("terasnya");

  // Alumni walk in warmly from the bright left alley entrance
  const arrive = interpolate(frame, [0, ramaiAt + 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const walkPhase = arrive < 0.96 ? frame * 0.28 : 0;

  // Smooth transition when the 3 new red thermoses and rantang are placed onto the bench
  const benchMix = interpolate(frame, [tigaAt - 18, tigaAt - 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const benchFilled = benchMix > 0.5;

  // Well-spaced alumni positions arriving warmly around Bu Ratna (no overlapping arms)
  const guest1X = interpolate(arrive, [0, 1], [110, 248]);
  const guest2X = interpolate(arrive, [0, 1], [35, 392]);
  const guest3X = interpolate(arrive, [0, 1], [950, 700]);
  const guest4X = interpolate(arrive, [0, 1], [1035, 848]);

  const ratnaX = 548;
  const ratnaY = 1110;
  const ratnaScale = 0.54;
  const greet = interpolate(frame, [ramaiAt, ramaiAt + 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.67, 1),
  });
  // Gentle welcoming hand open toward left guests (negated for flip=false -> stands facing right/center warmly)
  const ratnaHandL = {
    x: REST_L.x - 16 * greet,
    y: REST_L.y - 34 * greet,
  };
  const ratnaHandR = {
    x: REST_R.x + 16 * greet,
    y: REST_R.y - 34 * greet,
  };

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={SCENE.anchor} cam={cam} dof={1.2}>
        {/* Plane 1: Golden Lebaran morning sky with birds (k = 40) */}
        <DepthPlane k={40} anchor={SCENE.anchor}>
          <AlleySky t={t} frame={frame} mode="gold" />
          <Birds x={120} y={240} w={840} h={160} count={5} size={13} color={t.outline} speed={1.5} />
        </DepthPlane>

        {/* Plane 2: Far kampung roofs bathed in golden morning light (k = 5.5) */}
        <DepthPlane k={5.5} anchor={SCENE.anchor}>
          <FarKampungRoofs t={t} />
        </DepthPlane>

        {/* Plane 3: Mid alley crowd & bright campus alley walls (k = 2.2) */}
        <DepthPlane k={2.2} anchor={SCENE.anchor}>
          <TexOver
            shape={<rect x={-340} y={620} width={1760} height={520} fill={mixHex(t.kosPlaster, t.horizon, 0.25)} stroke={t.outline} strokeWidth={3.5} />}
            layers={["stucco"]}
          />
          {/* Farther alumni silhouettes still arriving down the sunlit alley */}
          <Figure kind="mas" t={figureTheme(t, "alumniTeal")} x={165 + arrive * 40} y={1035} scale={0.36} walk={walkPhase * 0.8} handL={REST_L} handR={REST_R} />
          <Figure kind="wife" t={figureTheme(t, "alumniCream")} x={235 + arrive * 32} y={1038} scale={0.36} walk={walkPhase * 0.7} handL={REST_L} handR={REST_R} />
          <Figure kind="mas" t={figureTheme(t, "alumniTerracotta")} x={865 - arrive * 26} y={1036} scale={0.36} flip walk={walkPhase * 0.75} handL={REST_L} handR={REST_R} />
          <Sway x={960} y={960} amp={2.2} period={90}>
            <Foliage cx={960} cy={900} r={54} fill={t.foliageGreen} stroke={t.outline} />
          </Sway>
        </DepthPlane>

        {/* Plane 4: Bright sunlit kos terrace facade with ketupat bunting (k = 1.25) */}
        <DepthPlane k={1.25} anchor={SCENE.anchor}>
          <g transform="translate(540 930)">
            {/* Warm sunlit roof & front plaster wall */}
            <TexOver
              shape={<path d="M -420 -260 L 0 -385 L 420 -260 L 398 -200 L -398 -200 Z" fill={t.structure} stroke={t.outline} strokeWidth={5} />}
              layers={["wood", "under"]}
            />
            <TexOver
              shape={<rect x={-380} y={-200} width={760} height={405} fill={mixHex(t.kosPlaster, t.bulbGlow, 0.22)} stroke={t.outline} strokeWidth={5} />}
              layers={["plaster", "slab"]}
            />
            {/* Wide open front door glowing warmly */}
            <rect x={-290} y={-120} width={155} height={320} fill={mixHex(t.bulbGlow, t.kosWood, 0.35)} stroke={t.outline} strokeWidth={4.5} />
            <TexOver
              shape={<path d="M -290 -120 L -226 -96 L -226 184 L -290 200 Z" fill={t.kosWood} stroke={t.outline} strokeWidth={4.5} />}
              layers={["woodV"]}
            />
            {/* Sunlit curtained window */}
            <rect x={140} y={-105} width={166} height={134} rx={5} fill={mixHex(t.bulbGlow, t.horizon, 0.45)} stroke={t.outline} strokeWidth={4.5} />
            <TexOver
              shape={<path d="M 144 -102 H 204 Q 186 -34 144 26 Z" fill={t.lebaranCream} stroke={t.outline} strokeWidth={3} />}
              layers={["fabric"]}
            />
            <KetupatBunting t={t} x={0} y={-192} frame={frame} />
          </g>
        </DepthPlane>

        {/* Plane 5: Bu Ratna surrounded warmly by alumni, rantang, and 3 shiny new red thermoses (k = 1.0) */}
        <DepthPlane k={1.0} anchor={SCENE.anchor}>
          {/* Alumni 1 carrying warm enamel rantang */}
          <Figure
            kind="wife"
            t={figureTheme(t, "alumniCream")}
            x={guest1X}
            y={1112}
            scale={0.51}
            walk={walkPhase}
            tilt={4}
            handL={REST_L}
            handR={{ x: 86, y: -275 }}
            holdR={!benchFilled ? <RantangStack t={t} x={0} y={76} scale={0.96} /> : undefined}
          />
          {/* Alumni 2 carrying brand-new shiny red thermos */}
          <Figure
            kind="mas"
            t={figureTheme(t, "alumniTeal")}
            x={guest2X}
            y={1110}
            scale={0.52}
            walk={walkPhase}
            tilt={6}
            handL={REST_L}
            handR={{ x: 88, y: -292 }}
            holdR={!benchFilled ? <RedThermos t={t} x={0} y={24} scale={1.1} frame={frame} steam /> : undefined}
          />

          {/* Bu Ratna standing warmly upright in the middle of her terrace */}
          <Figure
            kind="wife"
            t={figureTheme(t, "ratnaOld")}
            x={ratnaX}
            y={ratnaY}
            scale={ratnaScale}
            tilt={-3 * greet}
            handL={ratnaHandL}
            handR={ratnaHandR}
          />

          {/* Alumni 3 & 4 gathering warmly from right side */}
          <Figure
            kind="wife"
            t={figureTheme(t, "alumniTerracotta")}
            x={guest3X}
            y={1110}
            scale={0.52}
            flip
            walk={walkPhase}
            tilt={-5}
            handL={REST_L}
            handR={{ x: 82, y: -286 }}
            holdR={!benchFilled ? <RedThermos t={t} x={0} y={24} scale={1.08} frame={frame + 8} steam /> : undefined}
          />
          <Figure
            kind="mas"
            t={figureTheme(t, "alumniCream")}
            x={guest4X}
            y={1112}
            scale={0.5}
            flip
            walk={walkPhase}
            tilt={-4}
            handL={REST_L}
            handR={REST_R}
          />

          {/* Front wooden terrace bench with 3 brand-new steaming red thermoses & rantang */}
          <ThreeThermosesBench
            t={t}
            x={540}
            y={1094}
            frame={frame}
            count={benchFilled ? 3 : 1}
            faded={!benchFilled}
            steam={benchFilled}
            showRantang={benchFilled}
          />

          <Motes count={22} color={t.bulbGlow} x={140} y={420} w={800} h={640} opacity={0.45} />
        </DepthPlane>

        {/* Plane 6: Sunlit golden foreground paving & porch greenery (k = 0.64) */}
        <DepthPlane k={0.64} anchor={SCENE.anchor} blur={2.2}>
          <PorchForegroundFloor t={t} mode="gold" />
        </DepthPlane>
      </DepthStage>

      {/* Golden bloom landing right on the closing payoff line */}
      <LandBloom at={terasnyaAt} length={28} x={540} y={840} color={t.bulbGlow} strength={0.48} />
    </CineScene>
  );
};
