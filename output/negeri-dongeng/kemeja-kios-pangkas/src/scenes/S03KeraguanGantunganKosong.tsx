import React from "react";
import { useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, depthCameraAt, twinkle, type DepthKey } from "../kit/cinema/DepthStage";
import { TexOver } from "../kit/cinema/Texture";
import { Figure, Outlined } from "../art/Kit";
import { BarberApronPin, CurtainShirtRack, FarCityRoofs, SkyBackdrop, SteamIron } from "../art/Props";
import { figureTheme, mixHex, themeAt } from "../theme";
import { ramp, sceneClock } from "../timing";

const SCENE = spec.scenes[2];
const KEYS = SCENE.cameraKeys as DepthKey[];
const LIGHTING = SCENE.lighting as SceneLighting;

export const S03KeraguanGantunganKosong: React.FC = () => {
  const frame = useCurrentFrame();
  const clock = sceneClock(SCENE.id);
  const t = themeAt(SCENE.startFrame + frame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const wRagu = clock.word("ragu");
  const slump = ramp(frame, Math.max(12, wRagu - 24), 34);
  const lampBlink = twinkle(frame, 4, 0.8);

  return (
    <CineScene keys={[]} lighting={LIGHTING}>
      <DepthStage keys={KEYS} anchor={SCENE.anchor} cam={cam} dof={1.2}>
        {/* Plane 1: Deep night sky outside kiosk window (k = 40) */}
        <DepthPlane k={40}>
          <SkyBackdrop t={t} frame={frame} mode="night" />
        </DepthPlane>

        {/* Plane 2: Quiet night alley silhouettes that swell during dolly-zoom (k = 3.5) */}
        <DepthPlane k={3.5}>
          <FarCityRoofs t={t} baseY={900} night />
          {/* Distant blinking alley streetlamp */}
          <line x1={270} y1={540} x2={270} y2={980} stroke={t.panel} strokeWidth={10} />
          <circle cx={270} cy={540} r={22} fill={t.accent} opacity={0.28 + 0.4 * lampBlink} />
          <circle cx={270} cy={540} r={8} fill={t.text} opacity={0.6 + 0.35 * lampBlink} />
        </DepthPlane>

        {/* Plane 3: Dim kiosk back wall with open window + 3 empty wooden hangers behind curtain (k = 1.25) */}
        <DepthPlane k={1.25}>
          <TexOver
            shape={
              <path
                d="M -180 120 H 1260 V 1480 H -180 Z M 115 495 V 805 H 415 V 495 Z"
                fillRule="evenodd"
                fill={mixHex(t.structure, t.panel, 0.55)}
                stroke={t.outline}
                strokeWidth={4}
              />
            }
            layers={["plaster", "slab"]}
          />
          {/* Lower wooden wall paneling */}
          <TexOver
            shape={
              <rect
                x={-180}
                y={965}
                width={1440}
                height={520}
                fill={mixHex(t.kioskWoodDark, t.panel, 0.45)}
                stroke={t.outline}
                strokeWidth={4}
              />
            }
            layers={["woodV", "under"]}
          />
          {/* Night window frame */}
          <rect
            x={111}
            y={491}
            width={308}
            height={318}
            fill="none"
            stroke={t.kioskWoodDark}
            strokeWidth={14}
          />
          <line x1={265} y1={495} x2={265} y2={805} stroke={t.kioskWoodDark} strokeWidth={8} />

          {/* Curtain open showing 3 EMPTY swaying wooden hangers */}
          <CurtainShirtRack
            t={t}
            x={575}
            y={492}
            frame={frame}
            open={0.98}
            shirtsCount={0}
            scale={0.86}
          />
          {/* Clean numeral "3" centered above rail — strictly inside safe area */}
          <g transform="translate(722 464)" opacity={0.88}>
            <circle r={27} fill={t.panel} stroke={t.textSoft} strokeWidth={3.5} />
            <Outlined t={figureTheme(t, "karno")} x={0} y={11} size={34} text="3" color={t.textSoft} />
          </g>
        </DepthPlane>

        {/* Plane 4: Pak Karno seated quietly staring at cold iron on wooden table (k = 1.0) */}
        <DepthPlane k={1.0}>
          {/* Wooden table + folded cloth */}
          <TexOver
            shape={
              <rect
                x={375}
                y={945}
                width={395}
                height={34}
                rx={10}
                fill={mixHex(t.kioskWoodDark, t.panel, 0.25)}
                stroke={t.outline}
                strokeWidth={4.5}
              />
            }
            layers={["wood"]}
          />
          <TexOver
            shape={
              <rect
                x={410}
                y={932}
                width={310}
                height={15}
                rx={6}
                fill={mixHex(t.curtainTeal, t.panel, 0.35)}
                stroke={t.outline}
                strokeWidth={3.5}
              />
            }
            layers={["fabric"]}
          />
          <rect x={410} y={979} width={22} height={215} fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={4} />
          <rect x={718} y={979} width={22} height={215} fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={4} />

          {/* Cold iron — steam = 0 */}
          <SteamIron t={t} x={595} y={928} frame={frame} steam={0} scale={1.02} />

          {/* Pak Karno sitting quietly with lowered head */}
          <Figure
            t={figureTheme(t, "karno")}
            kind="mas"
            x={405}
            y={1165}
            scale={0.8}
            sit={0.78}
            lean={4 + slump * 5}
            tilt={8 + slump * 12}
            look={1}
            pin={<BarberApronPin t={t} />}
            handL={{ x: -72, y: -235 }}
            handR={{ x: 96, y: -248 }}
          />
          <Motes x={240} y={420} w={560} h={520} count={18} color={t.textSoft} size={3.2} seed={21} opacity={0.4} />
        </DepthPlane>

        {/* Plane 5: Foreground dark floor & near empty laundry basket (k = 0.62) */}
        <DepthPlane k={0.62} blur={2.0}>
          <TexOver
            shape={
              <rect
                x={-260}
                y={1375}
                width={1600}
                height={680}
                fill={mixHex(t.ground, t.panel, 0.55)}
                stroke={t.outline}
                strokeWidth={5}
              />
            }
            layers={["patches", "stone"]}
          />
          <TexOver
            shape={
              <rect
                x={-35}
                y={1500}
                width={245}
                height={145}
                rx={14}
                fill={mixHex(t.kioskWoodDark, t.panel, 0.45)}
                stroke={t.outline}
                strokeWidth={5}
              />
            }
            layers={["wood"]}
          />
          <TexOver
            shape={
              <rect
                x={855}
                y={1495}
                width={205}
                height={145}
                rx={16}
                fill={mixHex(t.curtainTeal, t.panel, 0.5)}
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
