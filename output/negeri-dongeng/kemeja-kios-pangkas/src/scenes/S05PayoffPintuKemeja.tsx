import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { Birds, DepthPlane, DepthStage, LandBloom, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, GrassTuft, TexOver } from "../kit/cinema/Texture";
import { Figure, Outlined, toLocal } from "../art/Kit";
import {
  CardboardBox,
  CurtainShirtRack,
  FarCityRoofs,
  GrayHairPin,
  RentEnvelope,
  SkyBackdrop,
} from "../art/Props";
import { figureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock, stride } from "../timing";

const SCENE = spec.scenes[4];
const KEYS = SCENE.cameraKeys as DepthKey[];
const LIGHTING = SCENE.lighting as SceneLighting;

export const S05PayoffPintuKemeja: React.FC = () => {
  const frame = useCurrentFrame();
  const clock = sceneClock(SCENE.id);
  const t = themeAt(SCENE.startFrame + frame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const wTerbuka = clock.word("terbuka");
  const wAmplop = clock.word("amplop");
  const wTiga = clock.word("Tiga");
  const wTirai = clock.word("tirai");

  // Door swings open into bright golden morning
  const doorOpen = ramp(frame, Math.max(8, wTerbuka - 20), 26);
  // Lead returning customer steps forward and places the rent envelope on counter
  const stepIn = ramp(frame, Math.max(18, wTerbuka - 6), 48);
  const worker1X = interpolate(stepIn, [0, 1], [150, 345]);
  const envPlaced = ramp(frame, wAmplop - 10, 22);
  const envPop = pop(frame, wAmplop - 12);
  // Curtain opens wide on "Tiga kemeja putih baru tergantung lagi di balik tirai"
  const freshCurtain = ramp(frame, wTiga - 16, 26);
  const badge3Pop = pop(frame, wTiga);
  const landAt = Math.min(SCENE.durationInFrames - 30, wTirai + 6);

  const workerHandR = toLocal(
    {
      x: interpolate(envPlaced, [0, 1], [worker1X + 75, 498]),
      y: interpolate(envPlaced, [0, 1], [955, 972]),
    },
    worker1X,
    1180,
    0.76
  );

  return (
    <CineScene keys={[]} lighting={LIGHTING}>
      <DepthStage keys={KEYS} anchor={SCENE.anchor} cam={cam} dof={1.1}>
        {/* Plane 1: Golden morning sky outside open doorway (k = 40) */}
        <DepthPlane k={40}>
          <SkyBackdrop t={t} frame={frame} mode="gold" />
          <Birds x={40} y={390} w={520} h={160} count={4} size={13} color={t.panel} speed={1.4} seed={7} />
        </DepthPlane>

        {/* Plane 2: Far golden alley roofs (k = 5.5) */}
        <DepthPlane k={5.5}>
          <FarCityRoofs t={t} baseY={925} />
        </DepthPlane>

        {/* Plane 3: Outside alley walls & line of well-dressed returning alumni waiting outside door (k = 2.2) */}
        <DepthPlane k={2.2}>
          <TexOver
            shape={
              <rect
                x={-160}
                y={695}
                width={760}
                height={520}
                fill={mixHex(t.alleyWall, t.horizon, 0.3)}
                stroke={t.outline}
                strokeWidth={4}
              />
            }
            layers={["stucco", "slab"]}
          />
          {/* Queue of returning former customers in crisp office shirts in the alley */}
          {[
            { x: 118, y: 1125, variant: "workerB" as const, kind: "wife" as const, sc: 0.62 },
            { x: 205, y: 1135, variant: "workerA" as const, kind: "mas" as const, sc: 0.66 },
            { x: 290, y: 1142, variant: "workerB" as const, kind: "mas" as const, sc: 0.69 },
          ].map((person, idx) => (
            <Figure
              key={idx}
              t={figureTheme(t, person.variant)}
              kind={person.kind}
              x={person.x}
              y={person.y}
              scale={person.sc}
              look={1}
              handL={{ x: -76, y: -262 }}
              handR={{ x: 78, y: -268 }}
            />
          ))}
          <Sway x={62} y={965} amp={2.4} period={90} seed={4}>
            <Foliage cx={62} cy={925} r={52} fill={t.foliageGreen} />
          </Sway>
        </DepthPlane>

        {/* Plane 4: Wooden kiosk back wall, wide open morning doorway, mirror & 3 FRESH white shirts (k = 1.25) */}
        <DepthPlane k={1.25}>
          {/* Interior wall with large doorway opening on the left (x 70..385, y 545..1140) */}
          <TexOver
            shape={
              <path
                d="M -160 120 H 1240 V 1480 H -160 Z M 70 545 V 1140 H 385 V 545 Z"
                fillRule="evenodd"
                fill={mixHex(t.wall, t.horizon, 0.35)}
                stroke={t.outline}
                strokeWidth={4}
              />
            }
            layers={["plaster", "slab"]}
          />
          {/* Lower wooden paneling on right side */}
          <TexOver
            shape={
              <rect
                x={385}
                y={960}
                width={840}
                height={520}
                fill={t.kioskWood}
                stroke={t.outline}
                strokeWidth={4}
              />
            }
            layers={["woodV"]}
          />
          {/* Door frame */}
          <rect
            x={64}
            y={539}
            width={327}
            height={605}
            fill="none"
            stroke={t.kioskWoodDark}
            strokeWidth={14}
          />
          {/* Swinging wooden door panel (shrinks in perspective as doorOpen 0 -> 1) */}
          <g transform={`translate(70 545) scale(${Math.max(0.18, 1 - doorOpen * 0.82)} 1)`}>
            <TexOver
              shape={
                <rect
                  x={0}
                  y={0}
                  width={315}
                  height={595}
                  fill={t.kioskWood}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
              layers={["woodV", "slab"]}
            />
            <circle cx={275} cy={310} r={11} fill={t.accent} stroke={t.outline} strokeWidth={3} />
          </g>

          {/* Clean mirror beside the doorway */}
          <rect
            x={425}
            y={565}
            width={195}
            height={280}
            rx={10}
            fill={t.mirrorGlass}
            stroke={t.kioskWoodDark}
            strokeWidth={10}
          />
          <polygon points="440,570 486,570 434,800 430,800" fill={t.text} opacity={0.34} />

          {/* Corner curtain rack with 3 FRESH glowing white shirts — all 3 inside safe area */}
          <CurtainShirtRack
            t={t}
            x={612}
            y={558}
            frame={frame}
            open={0.35 + freshCurtain * 0.64}
            shirtsCount={3}
            scale={0.82}
            glow={freshCurtain > 0.35}
          />
          {badge3Pop > 0.01 ? (
            <g transform={`translate(754 526) scale(${badge3Pop})`}>
              <circle r={29} fill={t.panel} stroke={t.accent} strokeWidth={4.5} />
              <Outlined t={figureTheme(t, "karnoOld")} x={0} y={12} size={36} text="3" color={t.accent} />
            </g>
          ) : null}
        </DepthPlane>

        {/* Plane 5: Older Pak Karno behind counter, lead returning worker placing rent envelope (k = 1.0) */}
        <DepthPlane k={1.0}>
          {/* Older Pak Karno standing warmly behind his wooden counter */}
          <Figure
            t={figureTheme(t, "karnoOld")}
            kind="mas"
            x={635}
            y={1172}
            scale={0.78}
            flip
            look={-1}
            tilt={-3}
            pin={<GrayHairPin t={t} look={-1} tilt={-3} />}
            handL={{ x: -76, y: -255 }}
            handR={{ x: 96, y: -295 }}
          />

          {/* Wooden counter in front of Pak Karno */}
          <TexOver
            shape={
              <rect
                x={425}
                y={986}
                width={390}
                height={32}
                rx={10}
                fill={t.kioskWoodDark}
                stroke={t.outline}
                strokeWidth={4.5}
              />
            }
            layers={["wood"]}
          />
          <rect x={450} y={1018} width={20} height={170} fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={4} />
          <rect x={775} y={1018} width={20} height={170} fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={4} />

          {/* Cardboard box pushed gently aside on right */}
          <CardboardBox t={t} x={735} y={962} scale={0.74} filled={0.15} />

          {/* Rent payment envelope resting on counter */}
          {envPop > 0.01 ? (
            <g transform={`translate(525 964) scale(${envPop})`}>
              <RentEnvelope t={t} x={0} y={0} scale={0.85} rotate={-3} />
            </g>
          ) : null}

          {/* Lead returning customer in crisp white work shirt stepping through open doorway */}
          <Figure
            t={figureTheme(t, "workerA")}
            kind="mas"
            x={worker1X}
            y={1180}
            scale={0.76}
            look={1}
            walk={stride(frame, stepIn) * 0.65}
            handL={{ x: -78, y: -265 }}
            handR={workerHandR}
            holdR={envPlaced < 0.7 ? <RentEnvelope t={t} x={10} y={-4} scale={0.62} /> : undefined}
          />

          <Motes x={80} y={480} w={820} h={640} count={32} color={t.text} size={4.2} seed={42} opacity={0.65} />
        </DepthPlane>

        {/* Plane 6: Foreground sunlit kiosk floor, welcome mat & alley plants (k = 0.62) */}
        <DepthPlane k={0.62} blur={1.6}>
          <TexOver
            shape={
              <rect
                x={-260}
                y={1375}
                width={1600}
                height={680}
                fill={mixHex(t.floor, t.horizon, 0.25)}
                stroke={t.outline}
                strokeWidth={5}
              />
            }
            layers={["stone", "patches"]}
          />
          {/* Woven doorway mat on lower left */}
          <TexOver
            shape={
              <rect
                x={12}
                y={1490}
                width={255}
                height={130}
                rx={16}
                fill={t.curtainTeal}
                stroke={t.outline}
                strokeWidth={5}
              />
            }
            layers={["fabric"]}
          />
          {/* Wooden bench corner + alley grass on lower right */}
          <TexOver
            shape={
              <rect
                x={820}
                y={1500}
                width={240}
                height={145}
                rx={16}
                fill={t.kioskWood}
                stroke={t.outline}
                strokeWidth={5}
              />
            }
            layers={["wood"]}
          />
          <GrassTuft x={30} y={1565} fill={t.foliageGreen} />
          <GrassTuft x={990} y={1555} fill={t.foliageGreen} />
        </DepthPlane>
      </DepthStage>

      {/* Golden bloom right as the camera lands wide on the 3 fresh shirts & bright kiosk */}
      <LandBloom at={landAt} length={26} x={720} y={760} color={t.accent} strength={0.85} />
    </CineScene>
  );
};
