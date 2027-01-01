import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CobblerBox, GreyHairCap, KioskKey, TornShoe, Umbrella } from "../art/CobblerProps";
import { Figure, pose, REST_L, REST_R } from "../art/Kit";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, LandBloom, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, GrassTuft, TexOver } from "../kit/cinema/Texture";
import { makeFigureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S05_Payoff_KunciKios";
const SCENE = spec.scenes[4];
const KEYS = sceneKeys(SCENE_ID) as DepthKey[];
const CLOCK = sceneClock(SCENE_ID);
const ANCHOR = SCENE.anchor;
const LIGHTING = SCENE.lighting as unknown as SceneLighting;

export const S05PayoffKunciKios: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = SCENE.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const mamanOldTheme = makeFigureTheme(t, { shirt: t.mamanOldShirt, trousers: t.darkTrousers });
  const youngManTheme = makeFigureTheme(t, { shirt: t.youngManShirt, trousers: t.darkTrousers });
  const custOneTheme = makeFigureTheme(t, { shirt: t.customerWarm, trousers: t.darkTrousers });
  const custTwoTheme = makeFigureTheme(t, { shirt: t.customerMuted, trousers: t.darkTrousers });

  const fPayung = CLOCK.word("payung");
  const fDulu = CLOCK.word("Dulu");
  const fMenuntunnya = CLOCK.word("menuntunnya");
  const fKunci = CLOCK.word("kunci");
  const fTangannya = CLOCK.word("tangannya");

  const umbrellaOpen = ramp(frame, Math.max(0, fPayung - 26), 22);
  const memoryIn = pop(frame, fDulu - 4);
  const memoryOut = 1 - ramp(frame, fMenuntunnya - 14, 18);
  const memoryVis = Math.max(0, memoryIn * memoryOut);

  const kioskReveal = ramp(frame, fMenuntunnya - 10, 26);
  const keyPass = ramp(frame, fKunci - 8, 28);

  // Pak Maman holds wooden box, then reaches calmly to receive gleaming brass kiosk key
  const mamanHandR = pose(
    frame,
    [
      [0, { x: 84, y: -278 }],
      [fKunci - 10, { x: 112, y: -355 }],
      [fTangannya, { x: 122, y: -368 }],
    ],
    16
  );
  const mamanHandL = pose(
    frame,
    [
      [0, REST_L],
      [fKunci, { x: -72, y: -305 }],
    ],
    16
  );

  // Young man holds umbrella over Pak Maman, then extends brass kiosk key warmly
  const youngHandL = pose(
    frame,
    [
      [0, { x: -115, y: -480 }],
      [fMenuntunnya, { x: -110, y: -460 }],
      [fKunci, { x: -136, y: -368 }],
    ],
    16
  );
  const youngHandR = pose(
    frame,
    [
      [0, REST_R],
      [fMenuntunnya, { x: 76, y: -275 }],
    ],
    16
  );

  // Returning customers wave warmly beside the permanent roofed kiosk
  const wave1 = Math.sin(frame * 0.14) * 14;
  const landAt = KEYS[5]?.at ?? Math.max(20, fTangannya + 10);

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={ANCHOR} cam={cam} dof={1.1}>
        {/* Plane 1 (k=40): Morning sky opening into warm golden light */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="s05-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={t.sky} />
              <stop offset="55%" stopColor={t.horizon} />
              <stop offset="100%" stopColor={mixHex(t.horizon, t.lampGlow, 0.45)} />
            </linearGradient>
          </defs>
          <rect x={-500} y={-400} width={2200} height={2600} fill="url(#s05-sky)" />
          {/* Warm low morning sun */}
          <circle cx={230} cy={475} r={165} fill={t.lampGlow} opacity={0.32 + kioskReveal * 0.25} />
          <circle cx={230} cy={475} r={78} fill={t.text} opacity={0.45 + kioskReveal * 0.35} />
        </DepthPlane>

        {/* Plane 2 (k=5.2): Station exit canopy & shimmering lush post-rain trees */}
        <DepthPlane k={5.2}>
          <TexOver
            layers={["stucco", "slab"]}
            shape={<rect x={-320} y={540} width={960} height={540} fill={t.stationWall} stroke={t.outline} strokeWidth={4} />}
          />
          <rect x={-320} y={520} width={960} height={42} fill={t.stationRoof} stroke={t.outline} strokeWidth={4} />
          <Sway x={980} y={840} amp={2.1} period={110} seed={8}>
            <Foliage cx={980} cy={715} r={138} fill={t.foliageGreen} stroke={t.outline} strokeWidth={4} />
          </Sway>
          <Sway x={1120} y={850} amp={2.3} period={125} seed={9}>
            <Foliage cx={1120} cy={745} r={116} fill={mixHex(t.foliageGreen, t.accent, 0.16)} stroke={t.outline} strokeWidth={4} />
          </Sway>
        </DepthPlane>

        {/* Plane 3 (k=1.6): Charming permanent roofed cobbler kiosk beside station exit */}
        <DepthPlane k={1.6}>
          {/* Paving ground */}
          <TexOver
            layers={["stone", "patches"]}
            shape={<rect x={-340} y={1085} width={1780} height={540} fill={t.sidewalkTile} stroke={t.outline} strokeWidth={4} />}
          />
          {/* Permanent kiosk structure */}
          <g opacity={0.55 + kioskReveal * 0.45}>
            {/* Plastered kiosk walls */}
            <TexOver
              layers={["plaster", "slab"]}
              shape={<rect x={315} y={625} width={530} height={470} rx={8} fill={t.kioskWall} stroke={t.outline} strokeWidth={4.5} />}
            />
            {/* Strong permanent tiled roof lifted cleanly above figures */}
            <TexOver
              layers={["stucco", "under"]}
              shape={<path d="M 270 640 L 580 532 L 890 640 Z" fill={t.kioskRoof} stroke={t.outline} strokeWidth={4.5} strokeLinejoin="round" />}
            />
            {/* Clean service window & open teal shutter */}
            <rect x={375} y={765} width={225} height={180} rx={8} fill={t.panel} stroke={t.outline} strokeWidth={4} />
            <rect x={383} y={773} width={209} height={164} rx={5} fill={mixHex(t.kioskWall, t.lampGlow, 0.35)} />
            {/* Small fabric curtain inside kiosk window */}
            <TexOver
              layers={["fabric"]}
              shape={<path d="M 383 773 L 435 773 L 420 865 Q 402 872 383 865 Z" fill={t.kioskShutter} stroke={t.outline} strokeWidth={3} />}
            />
            {/* Clean wood workbench inside kiosk */}
            <TexOver
              layers={["wood"]}
              shape={<rect x={370} y={935} width={235} height={24} rx={5} fill={t.woodBox} stroke={t.outline} strokeWidth={3.5} />}
            />
            {/* Open wooden kiosk door on right */}
            <TexOver
              layers={["woodV"]}
              shape={<rect x={645} y={765} width={140} height={325} rx={6} fill={t.kioskShutter} stroke={t.outline} strokeWidth={4} />}
            />
            <circle cx={755} cy={925} r={8} fill={t.brassKey} stroke={t.outline} strokeWidth={2.5} />
            {/* Crisp untextured kiosk signboard "KIOS SOL" high above heads */}
            <rect x={432} y={644} width={296} height={58} rx={12} fill={t.panel} stroke={t.accent} strokeWidth={4} />
            <text x={580} y={683} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={32} fill={t.accent}>
              KIOS SOL
            </text>
          </g>
        </DepthPlane>

        {/* Plane 4 (k=1.0): Pak Maman, former job applicant with umbrella, returning customers & brass key */}
        <DepthPlane k={1.0}>
          {/* Returning old customers gathered warmly near the kiosk (fade in smoothly as kiosk reveals) */}
          <g opacity={kioskReveal}>
            <Figure
              kind="mas"
              x={818}
              y={1135}
              scale={0.68}
              t={custOneTheme}
              look={-0.45}
              handL={{ x: -96, y: -445 + wave1 }}
              handR={REST_R}
            />
            <Figure
              kind="wife"
              x={922}
              y={1135}
              scale={0.64}
              t={custTwoTheme}
              look={-0.55}
              handL={REST_L}
              handR={{ x: 88, y: -425 - wave1 * 0.7 }}
            />
          </g>

          {/* Grey-haired Pak Maman standing warmly */}
          <Figure
            kind="mas"
            x={396}
            y={1142}
            scale={0.76}
            t={mamanOldTheme}
            look={0.45}
            lean={2}
            handL={mamanHandL}
            handR={mamanHandR}
          />
          {/* Grey hair cap pixel-locked to Pak Maman's head */}
          <GreyHairCap x={396} y={1142} scale={0.76} t={t} sit={0} lean={2} look={0.45} />

          {/* Former job applicant in crisp work shirt */}
          <Figure
            kind="mas"
            x={648}
            y={1142}
            scale={0.78}
            t={youngManTheme}
            look={-0.45}
            lean={-2}
            handL={youngHandL}
            handR={youngHandR}
          />

          {/* Umbrella sheltering Pak Maman in Paruh 1, then gently lifted back as golden sun opens */}
          <g
            transform={`translate(${interpolate(kioskReveal, [0, 1], [505, 690])} ${interpolate(kioskReveal, [0, 1], [670, 650])})`}
            opacity={1 - kioskReveal * 0.45}
          >
            <Umbrella x={0} y={0} t={t} openProgress={umbrellaOpen} scale={0.95} />
          </g>

          {/* Wooden cobbler box resting neatly beside Pak Maman */}
          <CobblerBox x={286} y={1102} t={t} open={false} tied scale={0.86} />

          {/* Warm memory vignette cleanly above kiosk & heads */}
          {memoryVis > 0.02 ? (
            <g transform={`translate(525 462) scale(${0.75 + memoryVis * 0.25})`} opacity={memoryVis}>
              <circle cx={0} cy={0} r={116} fill={t.panel} stroke={t.accent} strokeWidth={5} />
              <circle cx={0} cy={0} r={104} fill={mixHex(t.panel, t.horizon, 0.28)} />
              <TornShoe x={0} y={24} t={t} tearProgress={0.15} stitchProgress={1} scale={0.95} />
              {/* Clean untextured watch pill: 5 MNT */}
              <rect x={-64} y={-68} width={128} height={42} rx={12} fill={t.clockFace} stroke={t.outline} strokeWidth={3.5} />
              <text x={0} y={-39} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={26} fill={t.panel}>
                5 MNT
              </text>
            </g>
          ) : null}

          {/* Gleaming brass kiosk key passing into Pak Maman's hand */}
          {keyPass > 0.02 ? (
            <KioskKey
              x={interpolate(keyPass, [0, 1], [552, 500])}
              y={interpolate(keyPass, [0, 1], [855, 845])}
              t={t}
              glow={0.6 + keyPass * 0.4}
              rotate={interpolate(keyPass, [0, 1], [16, -8])}
              scale={1.15}
            />
          ) : null}

          <Motes x={60} y={300} w={960} h={860} count={24} color={t.lampGlow} seed={55} />
        </DepthPlane>

        {/* Plane 5 (k=0.64): Golden sunlit wet paving & grass tufts filling lower third */}
        <DepthPlane k={0.64} blur={2}>
          <TexOver
            layers={["stone", "patches"]}
            shape={<rect x={-420} y={1205} width={1960} height={640} fill={mixHex(t.curbStone, t.horizon, 0.24)} stroke={t.outline} strokeWidth={4} />}
          />
          <GrassTuft x={125} y={1255} fill={t.foliageGreen} stroke={t.outline} />
          <GrassTuft x={955} y={1250} fill={t.foliageGreen} stroke={t.outline} />
        </DepthPlane>
      </DepthStage>

      <LandBloom at={landAt} x={540} y={760} color={t.lampGlow} strength={0.95} />
    </CineScene>
  );
};
