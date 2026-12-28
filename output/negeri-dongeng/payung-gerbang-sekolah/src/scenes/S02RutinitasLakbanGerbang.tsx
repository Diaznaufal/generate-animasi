import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CineScene } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes } from "../kit/cinema/DepthStage";
import { TexOver } from "../kit/cinema/Texture";
import { Figure, REST_L } from "../art/Kit";
import {
  FarKampungPlane,
  RainCurtain,
  SchoolGateWallPlane,
  ShedBackWallPlane,
  ShedWorkbenchLayer,
  StorySky,
  TapedUmbrella,
  UmbrellaBucket,
  WetYardForeground,
} from "../art/StoryProps";
import { figureTheme, getTheme, mixHex } from "../theme";
import { depthKeys, pop, ramp, sceneClock, sceneLighting, sceneSpec } from "../timing";

const ID = "S02_Rutinitas_LakbanGerbang";
const spec = sceneSpec(ID);
const clock = sceneClock(ID);
const keys = depthKeys(ID);
const lighting = sceneLighting(ID);

export const S02RutinitasLakbanGerbang: React.FC = () => {
  const frame = useCurrentFrame();
  const t = getTheme("warm");

  // Scene 02 splits cleanly at the whip camera move on "Tiap" (part 1: inside shed wrapping tape; part 2: school gate at 14.00)
  const gateCut = Math.max(90, clock.word("Tiap") - 6);
  const inGate = frame >= gateCut;

  // Part 1: hand wrapping black duct tape around umbrella ribs
  const wrapOsc = Math.sin(frame * 0.24) * 26;
  const tapeTight = ramp(frame, Math.max(12, clock.word("melilit") - 4), 40);

  // Part 2: handing taped umbrella to student at 14.00
  const handover = ramp(frame, Math.max(gateCut + 18, clock.word("membagikannya") - 4), 34);
  const bubblePop = pop(frame, Math.max(gateCut + 55, clock.word("Pakai") - 4));
  const bubbleFade =
    bubblePop *
    interpolate(frame, [clock.word("Nak") + 16, clock.word("Bajunya") + 4], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <CineScene keys={[]} lighting={lighting}>
      <DepthStage keys={keys} anchor={spec.anchor} drift={spec.drift} impacts={spec.impacts} dof={1.15}>
        <DepthPlane k={40}>
          <StorySky t={t} mode="rain" />
        </DepthPlane>
        <DepthPlane k={3.2}>
          <FarKampungPlane t={t} yBase={inGate ? 1020 : 920} />
          <RainCurtain t={t} count={26} speed={20} opacity={0.35} />
        </DepthPlane>
        <DepthPlane k={1.25}>
          {!inGate ? (
            <>
              <ShedBackWallPlane t={t} rackCount={7} />
              <Motes x={320} y={440} w={440} h={420} count={22} color={t.accent} size={3.6} opacity={0.55} />
            </>
          ) : (
            <SchoolGateWallPlane t={t} showClock shedDoorOpen={0.9} />
          )}
        </DepthPlane>
        <DepthPlane k={1.0}>
          {!inGate ? (
            <>
              {/* Pak Yanto seated at wooden workbench wrapping black duct tape onto broken umbrella (torso & head cleanly above table!) */}
              <Figure
                t={figureTheme(t, "janitor")}
                kind="mas"
                x={385}
                y={1045}
                scale={0.54}
                lean={6}
                tilt={12}
                sit={0.5}
                legs={false}
                handL={{ x: 118, y: -315 }}
                handR={{ x: 162 + wrapOsc, y: -330 + wrapOsc * 0.4 }}
              />
              <ShedWorkbenchLayer t={t}>
                {/* Umbrella lying across workbench being mended */}
                <TapedUmbrella t={t} x={625} y={978} scale={0.88} rotate={-72} color={t.umbrellaRed} />
                {/* Roll of black duct tape */}
                <g transform={`translate(${(525 + wrapOsc * 0.4).toFixed(1)} 996)`}>
                  <circle cx={0} cy={0} r={26} fill={t.ductTape} stroke={t.outline} strokeWidth={4} />
                  <circle cx={0} cy={0} r={11} fill={t.shedWood} stroke={t.outline} strokeWidth={3} />
                </g>
                {/* Small progress glint on tape wrap */}
                <circle cx={570} cy={988} r={8 + tapeTight * 8} fill={t.accent} opacity={(1 - tapeTight) * 0.6} />
              </ShedWorkbenchLayer>
            </>
          ) : (
            <>
              {/* Pak Yanto in rain at the gate handing a taped umbrella to an elementary student */}
              <Figure
                t={figureTheme(t, "janitor")}
                kind="mas"
                x={545}
                y={1140}
                scale={0.48}
                lean={8}
                tilt={10}
                handL={REST_L}
                handR={{ x: 110 + handover * 50, y: -390 - handover * 24 }}
                holdR={
                  handover < 0.7 ? (
                    <TapedUmbrella t={t} x={24} y={-92} scale={1.55} rotate={12} color={t.umbrellaOchre} />
                  ) : null
                }
              />
              {/* Water droplets dripping from Pak Yanto's soaked shirt */}
              {[0, 1, 2].map((i) => {
                const dy = ((frame * 5 + i * 19) % 52) + 0;
                return (
                  <ellipse
                    key={i}
                    cx={515 + i * 24}
                    cy={920 + dy}
                    rx={3}
                    ry={7}
                    fill={t.rainStreak}
                    opacity={0.75 * (1 - dy / 56)}
                  />
                );
              })}

              {/* Elementary student in red-and-white uniform holding school backpack & receiving umbrella */}
              <Figure
                t={figureTheme(t, "student")}
                kind="mas"
                x={695}
                y={1143}
                scale={0.32}
                flip
                tilt={-8}
                handL={REST_L}
                handR={{ x: 96, y: -420 }}
                holdR={
                  handover >= 0.7 ? (
                    <TapedUmbrella t={t} x={18} y={-110} scale={2.2} rotate={-8} color={t.umbrellaOchre} />
                  ) : null
                }
              />
              {/* Untextured speech bubble for Pak Yanto's 3-word line: "Pakai dulu, Nak." */}
              {bubbleFade > 0.02 && (
                <g
                  transform={`translate(565 770) scale(${(0.75 + 0.25 * bubblePop).toFixed(3)}) translate(-565 -770)`}
                  opacity={bubbleFade}
                >
                  <rect x={415} y={720} width={300} height={74} rx={22} fill={t.text} stroke={t.outline} strokeWidth={4} />
                  <polygon points="535,794 555,820 572,794" fill={t.text} stroke={t.outline} strokeWidth={3.5} strokeLinejoin="round" />
                  <text x={565} y={768} textAnchor="middle" fill={t.panel} fontFamily={t.fontDisplay} fontWeight={900} fontSize={32}>
                    Pakai dulu, Nak.
                  </text>
                </g>
              )}

              {/* Passerby glancing sideways at the packed umbrella bucket in the shed */}
              <Figure
                t={figureTheme(t, "citizen")}
                kind="mas"
                x={875}
                y={1137}
                scale={0.44}
                flip
                look={-0.6}
                tilt={-4}
                handR={{ x: 52, y: -420 }}
                holdR={<TapedUmbrella t={t} x={10} y={-100} scale={1.65} color={t.panel} />}
              />
              <UmbrellaBucket t={t} x={790} y={1055} scale={0.72} showNumber={false} />
              <RainCurtain t={t} count={52} speed={28} opacity={0.55} />
            </>
          )}
        </DepthPlane>
        <DepthPlane k={0.62} blur={2.0}>
          {!inGate ? (
            <g>
              {/* Shed floor + near bucket rim filling lower third */}
              <TexOver
                shape={<rect x={-260} y={1180} width={1600} height={860} fill={mixHex(t.ground, t.shedWood, 0.3)} stroke={t.outline} strokeWidth={4} />}
                layers={["stone", "patches"]}
              />
              <UmbrellaBucket t={t} x={920} y={1560} scale={1.35} showNumber={false} />
            </g>
          ) : (
            <WetYardForeground t={t} />
          )}
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
