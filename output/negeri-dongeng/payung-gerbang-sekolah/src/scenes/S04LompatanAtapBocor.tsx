import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CineScene } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Sway } from "../kit/cinema/DepthStage";
import { TexOver } from "../kit/cinema/Texture";
import { Figure } from "../art/Kit";
import { FarKampungPlane, RainCurtain, StorySky, TimeLeapCard15Y } from "../art/StoryProps";
import { figureTheme, getTheme, mixHex } from "../theme";
import { depthKeys, pop, ramp, sceneClock, sceneLighting, sceneSpec } from "../timing";

const ID = "S04_Lompatan_AtapBocor";
const spec = sceneSpec(ID);
const clock = sceneClock(ID);
const keys = depthKeys(ID);
const lighting = sceneLighting(ID);

export const S04LompatanAtapBocor: React.FC = () => {
  const frame = useCurrentFrame();
  const t = getTheme("night");

  // 15 TAHUN time-leap card shown cleanly at the top during opening 2.4s, then smoothly fades as camera cranes down
  const cardPop = pop(frame, 4);
  const cardOp =
    cardPop *
    interpolate(frame, [clock.word("Saat") - 4, clock.word("hujan") + 4], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  // Water fill rise inside the 3 buckets as heavy rain drips through roof tiles
  const fillLevel = ramp(frame, Math.max(60, clock.word("membocorkan") - 6), 90);
  const bucketPositions = [355, 540, 725];
  const wallCol = mixHex(t.alleyWall, t.panel, 0.35);

  return (
    <CineScene keys={[]} lighting={lighting}>
      <DepthStage keys={keys} anchor={spec.anchor} drift={spec.drift} impacts={spec.impacts} dof={1.15}>
        <DepthPlane k={40}>
          <StorySky t={t} mode="night" />
        </DepthPlane>
        <DepthPlane k={5.5}>
          <FarKampungPlane t={t} yBase={980} dark />
          <RainCurtain t={t} count={36} speed={26} opacity={0.42} />
        </DepthPlane>
        <DepthPlane k={1.25}>
          {/* Cutaway rented house interior plaster walls with real window cutout (x: 100..310, y: 690..980) */}
          <TexOver shape={<rect x={-200} y={500} width={1480} height={190} fill={wallCol} />} layers={["plaster"]} />
          <TexOver shape={<rect x={-200} y={690} width={300} height={700} fill={wallCol} />} layers={["plaster"]} />
          <TexOver shape={<rect x={310} y={690} width={970} height={700} fill={wallCol} />} layers={["plaster"]} />
          <TexOver shape={<rect x={100} y={980} width={210} height={410} fill={wallCol} />} layers={["plaster"]} />

          {/* Wooden window frame + swaying fabric curtain */}
          <rect x={100} y={690} width={210} height={290} fill="none" stroke={t.shedWood} strokeWidth={14} />
          <Sway x={108} y={695} amp={3.5} period={65} seed={2}>
            <TexOver
              shape={<path d="M104 694 L182 694 L168 972 L104 972 Z" fill={t.accent2} stroke={t.outline} strokeWidth={3} />}
              layers={["fabric"]}
            />
          </Sway>

          {/* Leaking wooden rafters and clay roof tiles cutaway above */}
          <TexOver
            shape={<polygon points="-220,560 540,350 1300,560 1300,625 540,425 -220,625" fill={t.roofTile} stroke={t.outline} strokeWidth={4.5} />}
            layers={["stone", "under"]}
          />
          <TexOver
            shape={<rect x={-180} y={555} width={1440} height={36} fill={t.shedWood} stroke={t.outline} strokeWidth={4} />}
            layers={["wood"]}
          />
          {/* Visible gaps in leaking tiles */}
          {bucketPositions.map((bx, i) => (
            <rect key={i} x={bx - 16} y={485 + Math.abs(i - 1) * 35} width={32} height={18} rx={4} fill={t.panel} />
          ))}

          {/* Dim hanging house bulb */}
          <line x1={540} y1={425} x2={540} y2={560} stroke={t.outline} strokeWidth={4} />
          <circle cx={540} cy={572} r={16} fill={t.accent} opacity={0.78} />
        </DepthPlane>
        <DepthPlane k={1.0}>
          {/* Older retired Pak Yanto (silver-white hair cap aligned cleanly to head) tending to the 3 buckets */}
          <g transform="translate(0 -115)">
            <Figure
              t={figureTheme(t, "old")}
              kind="mas"
              x={840}
              y={1285}
              scale={0.46}
              flip
              lean={0}
              tilt={-10}
              handL={{ x: 86, y: -275 }}
              handR={{ x: 105, y: -260 }}
            />
            {/* Silver-white hair cap seated snugly on head at (840, 1285 - 566*0.46 = 1024.6) */}
            <path
              d="M812 1018 Q840 982 868 1018 Q840 1006 812 1018 Z"
              fill={t.text}
              stroke={t.outline}
              strokeWidth={3}
            />
          </g>

          {/* 3 falling raindrop streams from roof leaks into 3 plastic buckets */}
          {bucketPositions.map((bx, i) => {
            const topY = 540 + Math.abs(i - 1) * 30;
            const waterH = 32 + fillLevel * 58;
            const waterTop = 1153 - waterH;
            return (
              <g key={i}>
                {[0, 1, 2, 3].map((d) => {
                  const p = ((frame * 14 + d * 180 + i * 75) % (waterTop - topY)) / (waterTop - topY);
                  const dy = topY + p * (waterTop - topY);
                  return (
                    <ellipse
                      key={d}
                      cx={bx}
                      cy={dy}
                      rx={4}
                      ry={12}
                      fill={t.rainStreak}
                      opacity={0.85}
                    />
                  );
                })}
                {/* Bucket body */}
                <path
                  d={`M${bx - 56} 1049 L${bx + 56} 1049 L${bx + 44} 1157 Q${bx} 1165 ${bx - 44} 1157 Z`}
                  fill={t.bucketBlue}
                  stroke={t.outline}
                  strokeWidth={4}
                />
                {/* Rising water surface + splash ripple */}
                <ellipse cx={bx} cy={waterTop} rx={48} ry={10} fill={t.rainStreak} opacity={0.78} />
                <ellipse
                  cx={bx}
                  cy={waterTop}
                  rx={12 + ((frame * 2 + i * 9) % 30)}
                  ry={3 + ((frame * 2 + i * 9) % 30) * 0.22}
                  fill="none"
                  stroke={t.text}
                  strokeWidth={2.4}
                  opacity={1 - ((frame * 2 + i * 9) % 30) / 32}
                />
              </g>
            );
          })}

          {/* Untextured clean prop badge "3 EMBER PENUH" with generous padding */}
          {fillLevel > 0.15 && (
            <g opacity={Math.min(1, fillLevel * 2)}>
              <rect x={375} y={928} width={330} height={64} rx={16} fill={t.panel} stroke={t.accent} strokeWidth={3.5} />
              <text x={540} y={971} textAnchor="middle" fill={t.accent} fontFamily={t.fontDisplay} fontWeight={900} fontSize={32}>
                3 EMBER PENUH
              </text>
            </g>
          )}

          {/* Untextured 15 TAHUN time-leap card */}
          <TimeLeapCard15Y t={t} progress={cardPop} opacity={cardOp} />
        </DepthPlane>
        <DepthPlane k={0.62} blur={2.0}>
          {/* Rented house cement floor & woven mat filling lower third */}
          <TexOver
            shape={<rect x={-260} y={1160} width={1600} height={880} fill={mixHex(t.ground, t.panel, 0.32)} stroke={t.outline} strokeWidth={4} />}
            layers={["patches", "sand"]}
          />
          <TexOver
            shape={<polygon points="120,1450 960,1450 1040,1640 40,1640" fill={t.structure} stroke={t.outline} strokeWidth={4} />}
            layers={["fabric"]}
          />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
