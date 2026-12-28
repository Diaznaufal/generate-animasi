import React from "react";
import { useCurrentFrame } from "remotion";
import { CineScene } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, LandBloom, Motes, Sway } from "../kit/cinema/DepthStage";
import { Foliage, GrassTuft, TexOver } from "../kit/cinema/Texture";
import { Figure, REST_L } from "../art/Kit";
import { FarKampungPlane, RainCurtain, StorySky, TapedUmbrella, WetYardForeground } from "../art/StoryProps";
import { figureTheme, getTheme, mixHex } from "../theme";
import { depthKeys, ramp, sceneClock, sceneLighting, sceneSpec } from "../timing";

const ID = "S05_Payoff_BarisanPayung";
const spec = sceneSpec(ID);
const clock = sceneClock(ID);
const keys = depthKeys(ID);
const lighting = sceneLighting(ID);

export const S05PayoffBarisanPayung: React.FC = () => {
  const frame = useCurrentFrame();
  const t = getTheme("gold");

  // Wooden door swings open right after "pintu diketuk"
  const doorOpen = ramp(frame, Math.max(24, clock.word("diketuk") + 4), 30);
  // Alumni parade of colorful umbrellas blooms along the alley on "Di bawah gerimis pagi, deretan payung..."
  const paradeGrow = ramp(frame, Math.max(180, clock.word("Di") - 8), 52);
  const landAt = Math.max(260, clock.word("gang") + 6);

  const umbrellaPalette = [t.umbrellaRed, t.umbrellaOchre, t.umbrellaTeal, t.umbrellaSage, t.accent2, t.umbrellaRed, t.umbrellaOchre];

  return (
    <CineScene keys={[]} lighting={lighting}>
      <DepthStage keys={keys} anchor={spec.anchor} drift={spec.drift} impacts={spec.impacts} dof={1.1}>
        <DepthPlane k={40}>
          <StorySky t={t} mode="morning" sunX={220} sunY={440} birds />
        </DepthPlane>
        <DepthPlane k={5.5}>
          <FarKampungPlane t={t} yBase={1020} />
        </DepthPlane>
        <DepthPlane k={2.2}>
          {/* Narrow Indonesian kampung alley walls converging warmly toward Pak Yanto's house */}
          <TexOver
            shape={<polygon points="-240,660 290,780 290,1260 -240,1360" fill={t.alleyWall} stroke={t.outline} strokeWidth={4} />}
            layers={["stucco"]}
          />
          <TexOver
            shape={<polygon points="1320,660 800,780 800,1260 1320,1360" fill={mixHex(t.alleyWall, t.horizon, 0.25)} stroke={t.outline} strokeWidth={4} />}
            layers={["stucco"]}
          />
          {/* Alley potted trees with Foliage */}
          <Sway x={170} y={1080} amp={2} period={95} seed={5}>
            <Foliage cx={170} cy={970} r={74} fill={t.foliageGreen} />
          </Sway>
          <Sway x={930} y={1090} amp={1.8} period={105} seed={8}>
            <Foliage cx={930} cy={980} r={68} fill={t.foliageGreen} />
          </Sway>
        </DepthPlane>
        <DepthPlane k={1.25}>
          {/* Pak Yanto's rented house facade & wooden door opening into golden morning */}
          <g transform="translate(0 -125)">
          <TexOver
            shape={<rect x={250} y={670} width={580} height={590} fill={t.schoolWall} stroke={t.outline} strokeWidth={4} />}
            layers={["plaster", "slab"]}
          />
          <TexOver
            shape={<polygon points="210,672 870,672 830,570 250,570" fill={t.roofTile} stroke={t.outline} strokeWidth={4} />}
            layers={["stone", "under"]}
          />
          {/* Doorway opening bathed in golden interior/morning light */}
          <rect x={315} y={810} width={165} height={450} fill={mixHex(t.panel, t.accent, 0.25 + doorOpen * 0.35)} stroke={t.outline} strokeWidth={4} />
          <g transform={`translate(315 810) scale(${(1 - doorOpen * 0.72).toFixed(3)} 1)`}>
            <TexOver
              shape={<rect x={0} y={0} width={165} height={450} fill={t.shedWood} stroke={t.outline} strokeWidth={4} />}
              layers={["woodV"]}
            />
            <circle cx={138} cy={225} r={8} fill={t.accent} stroke={t.outline} strokeWidth={2.5} />
          </g>
          {/* Curtained window on facade */}
          <rect x={545} y={845} width={180} height={155} fill={mixHex(t.panel, t.accent, 0.35)} stroke={t.shedWood} strokeWidth={12} />
          <TexOver
            shape={<rect x={551} y={851} width={68} height={143} fill={t.accent2} stroke={t.outline} strokeWidth={2.5} />}
            layers={["fabric"]}
          />
          {/* Porch doormat */}
          <TexOver
            shape={<polygon points="295,1260 500,1260 520,1296 275,1296" fill={t.structure} stroke={t.outline} strokeWidth={3} />}
            layers={["fabric"]}
          />
          <Motes x={300} y={760} w={360} h={420} count={26} color={t.accent} size={3.6} opacity={0.68} />
          </g>
        </DepthPlane>
        <DepthPlane k={1.0}>
          <g transform="translate(0 -125)">
          {/* Retired Pak Yanto stepping out the opened door warmly */}
          {doorOpen > 0.2 && (
            <g opacity={Math.min(1, (doorOpen - 0.2) * 1.6)}>
              <Figure
                t={figureTheme(t, "old")}
                kind="mas"
                x={395}
                y={1265}
                scale={0.46}
                tilt={6}
                handL={REST_L}
                handR={{ x: 88, y: -365 }}
              />
              <path d="M368 986 Q395 954 422 984 Q395 976 368 986 Z" fill={t.text} stroke={t.outline} strokeWidth={3} />
            </g>
          )}

          {/* Grown former students standing warmly on the porch holding wooden ladder, new clay tiles, and an umbrella */}
          <Figure
            t={figureTheme(t, "citizen")}
            kind="mas"
            x={565}
            y={1272}
            scale={0.46}
            flip
            tilt={-6}
            handL={{ x: -58, y: -380 }}
            handR={{ x: 96, y: -420 }}
            holdR={<TapedUmbrella t={t} x={10} y={-110} scale={1.55} rotate={-6} color={t.umbrellaOchre} />}
          />
          {/* Wooden ladder carried upright */}
          <g transform="translate(612 910) rotate(-9)">
            <TexOver shape={<rect x={-26} y={0} width={14} height={340} rx={4} fill={t.shedWood} stroke={t.outline} strokeWidth={3.5} />} layers={["woodV"]} />
            <TexOver shape={<rect x={26} y={0} width={14} height={340} rx={4} fill={t.shedWood} stroke={t.outline} strokeWidth={3.5} />} layers={["woodV"]} />
            {[40, 100, 160, 220, 280].map((ry) => (
              <rect key={ry} x={-22} y={ry} width={58} height={11} rx={3} fill={t.shedWood} stroke={t.outline} strokeWidth={3} />
            ))}
          </g>

          {/* Second grown former student holding stack of new clay roof tiles */}
          <Figure
            t={figureTheme(t, "citizen")}
            kind="wife"
            x={720}
            y={1278}
            scale={0.45}
            flip
            tilt={-5}
            handL={{ x: 64, y: -340 }}
            handR={{ x: 92, y: -340 }}
          />
          <g transform="translate(662 1098)">
            {[0, 1, 2, 3].map((k) => (
              <rect
                key={k}
                x={-34}
                y={-k * 16}
                width={68}
                height={15}
                rx={4}
                fill={t.roofTile}
                stroke={t.outline}
                strokeWidth={3}
              />
            ))}
          </g>

          {/* Row of colorful open umbrellas filling the narrow alley under golden morning drizzle */}
          {[
            { x: 110, y: 1135, s: 0.72, delay: 0.0 },
            { x: 245, y: 1120, s: 0.68, delay: 0.12 },
            { x: 375, y: 1155, s: 0.66, delay: 0.24 },
            { x: 830, y: 1125, s: 0.72, delay: 0.16 },
            { x: 955, y: 1145, s: 0.78, delay: 0.28 },
          ].map((u, i) => {
            const p = Math.max(0, Math.min(1, (paradeGrow - u.delay) / 0.55));
            if (p <= 0.01) return null;
            const bob = Math.sin(frame * 0.08 + i * 1.4) * 5;
            return (
              <g
                key={i}
                transform={`translate(${u.x} ${(u.y + bob).toFixed(1)}) scale(${(p * u.s).toFixed(3)}) translate(${-u.x} ${-(u.y + bob).toFixed(1)})`}
                opacity={p}
              >
                <TapedUmbrella t={t} x={u.x} y={u.y + bob} scale={1.0} rotate={i % 2 === 0 ? -6 : 6} color={umbrellaPalette[i % umbrellaPalette.length]} />
              </g>
            );
          })}
          </g>

          {/* Shimmering golden morning drizzle */}
          <RainCurtain t={t} count={44} slant={-8} speed={18} opacity={0.45} golden />
        </DepthPlane>
        <DepthPlane k={0.62} blur={1.6}>
          <WetYardForeground t={t} golden />
          {/* Near foreground open umbrella edges framing bottom-left & bottom-right corners safely outside caption band */}
          {paradeGrow > 0.25 && (
            <g opacity={Math.min(1, (paradeGrow - 0.25) * 1.6)}>
              <TapedUmbrella t={t} x={95} y={1680} scale={1.15} rotate={14} color={t.umbrellaRed} />
              <TapedUmbrella t={t} x={985} y={1675} scale={1.15} rotate={-14} color={t.umbrellaTeal} />
            </g>
          )}
          <GrassTuft x={140} y={1780} fill={t.foliageGreen} />
          <GrassTuft x={940} y={1775} fill={t.foliageGreen} />
        </DepthPlane>
      </DepthStage>
      <LandBloom at={landAt} length={28} x={540} y={590} color={t.accent} strength={0.55} />
    </CineScene>
  );
};
