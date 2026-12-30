import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { Figure, REST_L } from "../art/Kit";
import {
  BarrierGate,
  IgdSign,
  PaperCup,
  ParkingVestPin,
  PosSign,
  RedPlasticChair,
  ThermosFlask,
} from "../art/HospitalProps";
import { CineScene, type CineKey, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt, twinkle } from "../kit/cinema/DepthStage";
import { Foliage, GrassTuft, TexOver } from "../kit/cinema/Texture";
import { makeFigureTheme, mixHex, themeAt } from "../theme";
import { ramp, sceneClock } from "../timing";

const SCENE = spec.scenes[0];
const KEYS = SCENE.cameraKeys as CineKey[];
const LIGHTING = SCENE.lighting as SceneLighting;
const ANCHOR = SCENE.anchor;

export const S01HookDuaPos: React.FC = () => {
  const frame = useCurrentFrame();
  const clock = sceneClock(SCENE.id);
  const absFrame = clock.start + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const gateFrame = clock.word("palang");
  const chairsFrame = clock.word("enam");
  const thermosFrame = clock.word("termos");
  const leapFrame = clock.word("Lima");

  const gateLift = Math.sin(ramp(frame, gateFrame - 6, 42) * Math.PI);
  const barrierAngle = -gateLift * 36;
  const chairArrange = ramp(frame, chairsFrame - 10, 26);
  const thermosCheck = ramp(frame, thermosFrame - 6, 20);
  const leapGlow = ramp(frame, leapFrame - 6, 28);
  const signPulse = Math.sin(frame * 0.12) * 0.5 + 0.5;

  const guardTheme = makeFigureTheme(t, { shirt: t.guardOther, trousers: t.darkTrousers });
  const solehTheme = makeFigureTheme(t, { shirt: t.solehVest, collar: t.solehShirt, trousers: t.darkTrousers });

  const guardHandR = { x: 82 + gateLift * 22, y: -302 - gateLift * 38 };
  const solehHandL = { x: -82 - chairArrange * 18, y: -288 - Math.sin(chairArrange * Math.PI) * 24 };
  const solehHandR = { x: 78 + thermosCheck * 16, y: -292 - Math.sin(thermosCheck * Math.PI) * 20 };

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={ANCHOR} cam={cam} dof={1.15}>
        {/* Plane 1: Night sky above hospital IGD lot (k=40) */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="s01-night-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={t.sky} />
              <stop offset="0.62" stopColor={t.horizon} />
              <stop offset="1" stopColor={t.asphaltNight} />
            </linearGradient>
          </defs>
          <rect x={-500} y={-400} width={2200} height={2600} fill="url(#s01-night-sky)" />
          {/* Pale crescent glow and drifting night cloud bands */}
          <circle cx={880} cy={310} r={44} fill={t.lampGlow} opacity={0.22} />
          <circle cx={880} cy={310} r={22} fill={t.text} opacity={0.55} />
          <g opacity={0.26} transform={`translate(${((frame * 0.35) % 420) - 140} 0)`}>
            <ellipse cx={280} cy={390} rx={155} ry={30} fill={t.text} />
            <ellipse cx={760} cy={350} rx={175} ry={34} fill={t.text} />
          </g>
        </DepthPlane>

        {/* Plane 2: Distant hospital IGD building, glowing IGD sign & courtyard trees (k=5.0) */}
        <DepthPlane k={5.0}>
          <TexOver
            shape={
              <rect
                x={80}
                y={410}
                width={920}
                height={420}
                rx={12}
                fill={mixHex(t.hospitalWall, t.sky, 0.42)}
                stroke={t.outline}
                strokeWidth={4}
              />
            }
            layers={["stucco", "plaster"]}
            seed={11}
          />
          {/* Hospital rows of lit windows */}
          {[140, 240, 340, 660, 760, 860].map((wx, idx) => (
            <g key={wx}>
              <rect
                x={wx}
                y={460}
                width={62}
                height={44}
                rx={6}
                fill={t.lampGlow}
                opacity={0.35 + twinkle(frame, idx, 0.5) * 0.35}
                stroke={t.outline}
                strokeWidth={3}
              />
              <rect
                x={wx}
                y={530}
                width={62}
                height={44}
                rx={6}
                fill={t.lampGlow}
                opacity={0.28 + twinkle(frame, idx + 7, 0.5) * 0.32}
                stroke={t.outline}
                strokeWidth={3}
              />
            </g>
          ))}
          {/* IGD canopy entrance */}
          <rect
            x={390}
            y={565}
            width={300}
            height={145}
            rx={8}
            fill={mixHex(t.panel, t.sky, 0.35)}
            stroke={t.outline}
            strokeWidth={4}
          />
          <rect x={445} y={610} width={190} height={100} fill={t.lampGlow} opacity={0.22 + leapGlow * 0.14} />
          <IgdSign t={t} x={540} y={536} scale={0.92} pulse={signPulse} />
          {/* Courtyard trees flanking hospital */}
          <Sway x={90} y={760} amp={2} period={110} seed={2}>
            <Foliage cx={90} cy={615} r={110} fill={mixHex(t.foliageGreen, t.sky, 0.3)} stroke={t.outline} strokeWidth={4} seed={2} />
          </Sway>
          <Sway x={990} y={760} amp={2.2} period={120} seed={5}>
            <Foliage cx={990} cy={600} r={120} fill={mixHex(t.foliageGreen, t.sky, 0.25)} stroke={t.outline} strokeWidth={4} seed={5} />
          </Sway>
        </DepthPlane>

        {/* Plane 3: Parking yard plaster wall, streetlamps & night asphalt (k=2.0) */}
        <DepthPlane k={2.0}>
          {/* Yard concrete boundary wall */}
          <TexOver
            shape={<rect x={-320} y={740} width={1720} height={180} fill={mixHex(t.hospitalWall, t.panel, 0.45)} stroke={t.outline} strokeWidth={4} />}
            layers={["plaster", "stucco"]}
            seed={19}
          />
          {/* Night parking asphalt lot */}
          <TexOver
            shape={<rect x={-320} y={910} width={1720} height={680} fill={t.asphaltNight} stroke={t.outline} strokeWidth={4} />}
            layers={["patches", "stone"]}
            seed={24}
          />
          {/* Parking lot tall lamps */}
          {[220, 860].map((lx, idx) => (
            <g key={lx}>
              <rect x={lx - 7} y={370} width={14} height={540} fill={t.panel} stroke={t.outline} strokeWidth={3.5} />
              <path d={`M${lx - 4} 376 H${lx + (idx === 0 ? 58 : -58)}`} stroke={t.panel} strokeWidth={10} strokeLinecap="round" />
              <ellipse
                cx={lx + (idx === 0 ? 52 : -52)}
                cy={388}
                rx={24}
                ry={9}
                fill={idx === 1 ? t.lampGlow : t.rainDrop}
                opacity={0.92}
              />
            </g>
          ))}
          <Motes x={520} y={540} w={420} h={420} count={24} color={t.lampGlow} size={3.4} opacity={0.62} seed={3} />
        </DepthPlane>

        {/* Plane 4: Dual parking booths — Left Pos 1 (barrier gate) vs Right Pos 2 (Pak Soleh wooden booth, 6 red chairs & thermos) (k=1.25) */}
        <DepthPlane k={1.25}>
          {/* LEFT: Pos 1 standard parking booth */}
          <TexOver
            shape={
              <rect
                x={145}
                y={675}
                width={215}
                height={345}
                rx={10}
                fill={mixHex(t.hospitalWall, t.panel, 0.32)}
                stroke={t.outline}
                strokeWidth={4}
              />
            }
            layers={["plaster"]}
            seed={31}
          />
          <rect x={125} y={655} width={255} height={28} rx={6} fill={t.panel} stroke={t.outline} strokeWidth={4} />
          {/* Pos 1 booth window */}
          <rect x={176} y={718} width={152} height={116} rx={8} fill={mixHex(t.sky, t.panel, 0.25)} stroke={t.outline} strokeWidth={4} />
          <PosSign t={t} x={252} y={634} text="POS 1" />
          {/* Barrier gate arm */}
          <BarrierGate t={t} x={386} y={880} angleDeg={barrierAngle} length={195} />

          {/* RIGHT: Pos 2 Pak Soleh wooden booth with warm hanging yellow bulb */}
          <TexOver
            shape={
              <rect
                x={615}
                y={665}
                width={295}
                height={355}
                rx={10}
                fill={t.woodBooth}
                stroke={t.outline}
                strokeWidth={4}
              />
            }
            layers={["woodV", "wood"]}
            seed={36}
          />
          {/* Sloped wooden awning roof */}
          <path d="M585 675 L615 635 H915 L945 675 Z" fill={t.woodDark} stroke={t.outline} strokeWidth={4} strokeLinejoin="round" />
          {/* Warm window with cloth curtain */}
          <rect x={645} y={708} width={135} height={118} rx={8} fill={mixHex(t.lampGlow, t.woodBooth, 0.45)} stroke={t.outline} strokeWidth={4} />
          <Sway x={652} y={712} amp={1.8} period={95} seed={9}>
            <TexOver
              shape={<path d="M649 712 H686 Q674 770 682 822 H649 Z" fill={t.curtainCloth} stroke={t.outline} strokeWidth={2.5} />}
              layers={["fabric"]}
              seed={38}
            />
          </Sway>
          {/* Hanging warm yellow bulb under awning */}
          <line x1={765} y1={675} x2={765} y2={710} stroke={t.outline} strokeWidth={3.5} />
          <circle cx={765} cy={718} r={46} fill={t.lampGlow} opacity={0.28 + leapGlow * 0.14} />
          <circle cx={765} cy={718} r={13} fill={t.lampGlow} stroke={t.outline} strokeWidth={3} />
          <PosSign t={t} x={765} y={616} text="POS 2" highlight />

          {/* Small wooden table holding thermos & paper cups */}
          <TexOver
            shape={<rect x={818} y={928} width={96} height={86} rx={6} fill={t.woodDark} stroke={t.outline} strokeWidth={3.5} />}
            layers={["wood"]}
            seed={41}
          />
          <ThermosFlask t={t} x={852} y={926} scale={0.85} />
          <PaperCup t={t} x={892} y={926} scale={0.82} frame={frame} />

          {/* Row of SIX red plastic chairs neatly lined up outside Pos 2 */}
          {[548, 608, 668, 728, 788, 848].map((cx, idx) => (
            <RedPlasticChair
              key={cx}
              t={t}
              x={cx}
              y={1064 + (idx % 2) * 4 - (idx === 5 ? Math.sin(chairArrange * Math.PI) * 10 : 0)}
              scale={0.72}
            />
          ))}
        </DepthPlane>

        {/* Plane 5: Actors — Guard 1 at Pos 1 and Pak Soleh arranging chairs & thermos at Pos 2 (k=1.0) */}
        <DepthPlane k={1.0}>
          {/* Guard 1 at Pos 1 */}
          <Figure
            t={guardTheme}
            kind="mas"
            x={318}
            y={1098}
            scale={0.6}
            tilt={-2}
            handL={REST_L}
            handR={guardHandR}
          />
          {/* Pak Soleh in reflective parking vest beside his chairs & thermos */}
          <Figure
            t={solehTheme}
            kind="mas"
            x={775}
            y={1096}
            scale={0.62}
            tilt={interpolate(chairArrange, [0, 1], [4, -4])}
            lean={-2}
            handL={solehHandL}
            handR={solehHandR}
            pin={<ParkingVestPin t={t} />}
          />
        </DepthPlane>

        {/* Plane 6: Foreground concrete curb, road markings & night plants filling lower third (k=0.62) */}
        <DepthPlane k={0.62} blur={2.2}>
          <TexOver
            shape={<rect x={-320} y={1185} width={1720} height={820} fill={mixHex(t.asphaltNight, t.panel, 0.25)} stroke={t.outline} strokeWidth={4} />}
            layers={["patches", "stone"]}
            seed={51}
          />
          {/* Striped curb stone band */}
          <TexOver
            shape={<rect x={-320} y={1160} width={1720} height={36} fill={t.curbStone} stroke={t.outline} strokeWidth={4} />}
            layers={["stone"]}
            seed={52}
          />
          {[-120, 140, 400, 660, 920].map((mx) => (
            <rect key={mx} x={mx} y={1164} width={110} height={28} fill={t.panel} opacity={0.45} />
          ))}
          <GrassTuft x={86} y={1200} width={96} height={58} fill={mixHex(t.foliageGreen, t.panel, 0.35)} stroke={t.outline} seed={60} />
          <GrassTuft x={990} y={1204} width={104} height={62} fill={mixHex(t.foliageGreen, t.panel, 0.35)} stroke={t.outline} seed={61} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
