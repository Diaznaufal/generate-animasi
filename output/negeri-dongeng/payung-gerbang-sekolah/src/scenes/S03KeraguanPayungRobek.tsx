import React from "react";
import { useCurrentFrame } from "remotion";
import { CineScene } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes } from "../kit/cinema/DepthStage";
import { TexOver } from "../kit/cinema/Texture";
import { Figure, mixPt } from "../art/Kit";
import {
  FarKampungPlane,
  RainCurtain,
  ShedBackWallPlane,
  ShedWorkbenchLayer,
  StorySky,
  TapedUmbrella,
} from "../art/StoryProps";
import { figureTheme, getTheme, mixHex } from "../theme";
import { depthKeys, ramp, sceneClock, sceneLighting, sceneSpec } from "../timing";

const ID = "S03_Keraguan_PayungRobek";
const spec = sceneSpec(ID);
const clock = sceneClock(ID);
const keys = depthKeys(ID);
const lighting = sceneLighting(ID);

export const S03KeraguanPayungRobek: React.FC = () => {
  const frame = useCurrentFrame();
  const t = getTheme("night");

  // Pak Yanto sets the duct-tape roll down quietly on the wooden table and bows his head slightly
  const setDown = ramp(frame, Math.max(45, clock.word("meletakkan") - 6), 34);
  const headTilt = 8 + setDown * 12;
  const handR = mixPt({ x: 145, y: -340 }, { x: 132, y: -305 }, setDown);
  const tapeX = 565 + setDown * 36;
  const tapeY = 955 + setDown * 44;

  return (
    <CineScene keys={[]} lighting={lighting}>
      <DepthStage keys={keys} anchor={spec.anchor} drift={spec.drift} impacts={spec.impacts} dof={1.2}>
        <DepthPlane k={40}>
          <StorySky t={t} mode="dusk" />
        </DepthPlane>
        <DepthPlane k={3.2}>
          {/* Empty school gate silhouetted outside the shed window — swells subtly during dolly-zoom */}
          <FarKampungPlane t={t} yBase={920} dark />
          <g opacity={0.85}>
            {[155, 195, 235, 275, 315, 355].map((gx) => (
              <line key={gx} x1={gx} y1={570} x2={gx} y2={820} stroke={t.outline} strokeWidth={6} />
            ))}
            <line x1={130} y1={605} x2={380} y2={605} stroke={t.outline} strokeWidth={8} />
          </g>
          <RainCurtain t={t} count={24} speed={15} opacity={0.3} />
        </DepthPlane>
        <DepthPlane k={1.25}>
          {/* Dim shed wall with almost empty rack (only 2 worn umbrellas left) */}
          <ShedBackWallPlane t={t} dim rackCount={2} />
          <Motes x={360} y={450} w={360} h={420} count={20} color={t.accent} size={3.2} opacity={0.42} />
        </DepthPlane>
        <DepthPlane k={1.0}>
          {/* Pak Yanto seated quietly at the workbench, shoulders and head clearly visible above tabletop */}
          <Figure
            t={figureTheme(t, "janitor")}
            kind="mas"
            x={405}
            y={1048}
            scale={0.55}
            lean={4 + setDown * 3}
            tilt={headTilt}
            sit={0.52}
            legs={false}
            handL={{ x: 102, y: -315 }}
            handR={handR}
          />
          <ShedWorkbenchLayer t={t}>
            {/* The last torn umbrella resting on the wooden table */}
            <TapedUmbrella t={t} x={685} y={968} scale={0.95} rotate={-28} color={t.umbrellaTeal} torn />
            {/* Duct tape roll placed slowly down on table */}
            <g transform={`translate(${tapeX.toFixed(1)} ${tapeY.toFixed(1)})`}>
              <ellipse cx={0} cy={14} rx={26} ry={10} fill={t.ductTape} stroke={t.outline} strokeWidth={3.5} />
              <ellipse cx={0} cy={0} rx={26} ry={10} fill={t.ductTape} stroke={t.outline} strokeWidth={3.5} />
              <ellipse cx={0} cy={0} rx={11} ry={4.5} fill={t.shedWood} stroke={t.outline} strokeWidth={2.5} />
            </g>
          </ShedWorkbenchLayer>
        </DepthPlane>
        <DepthPlane k={0.62} blur={2.2}>
          {/* Dark shed floor & empty overturned bucket edge filling lower third */}
          <TexOver
            shape={<rect x={-260} y={1195} width={1600} height={850} fill={mixHex(t.panel, t.ground, 0.35)} stroke={t.outline} strokeWidth={4} />}
            layers={["stone", "patches"]}
          />
          <TexOver
            shape={<rect x={80} y={1470} width={220} height={150} rx={12} fill={mixHex(t.shedWood, t.panel, 0.45)} stroke={t.outline} strokeWidth={4} />}
            layers={["wood"]}
          />
          <TexOver
            shape={<path d="M770 1510 L960 1510 L935 1675 L795 1675 Z" fill={mixHex(t.bucketBlue, t.panel, 0.4)} stroke={t.outline} strokeWidth={4} />}
            layers={["slab"]}
          />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
