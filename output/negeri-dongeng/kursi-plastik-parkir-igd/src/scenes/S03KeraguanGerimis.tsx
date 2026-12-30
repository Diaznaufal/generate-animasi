import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { Figure } from "../art/Kit";
import { CoinDrawer, HangingWetVest, IgdSign, PaperCup, RedPlasticChair } from "../art/HospitalProps";
import { CineScene, type CineKey, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Sway, depthCameraAt, flicker } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { makeFigureTheme, mixHex, themeAt } from "../theme";
import { ramp, sceneClock } from "../timing";

const SCENE = spec.scenes[2];
const KEYS = SCENE.cameraKeys as CineKey[];
const LIGHTING = SCENE.lighting as SceneLighting;
const ANCHOR = SCENE.anchor;

export const S03KeraguanGerimis: React.FC = () => {
  const frame = useCurrentFrame();
  const clock = sceneClock(SCENE.id);
  const absFrame = clock.start + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const drawerFrame = clock.word("laci");
  const doubtFrame = clock.word("ragu");
  const slump = ramp(frame, doubtFrame - 12, 34);
  const drawerPull = ramp(frame, drawerFrame - 10, 24);
  const bulbFlicker = flicker(frame, 4, 0.14);

  const solehTheme = makeFigureTheme(t, { shirt: t.solehShirt, trousers: t.darkTrousers });

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={ANCHOR} cam={cam} dof={1.2}>
        {/* Plane 1: Dark pre-dawn rain sky outside booth window (k=40) */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="s03-rain-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={t.panel} />
              <stop offset="0.65" stopColor={t.sky} />
              <stop offset="1" stopColor={t.asphaltNight} />
            </linearGradient>
          </defs>
          <rect x={-500} y={-400} width={2200} height={2600} fill="url(#s03-rain-sky)" />
        </DepthPlane>

        {/* Plane 2: Distant dim IGD glow & wet silhouettes (swells during dolly-zoom) (k=4.2) */}
        <DepthPlane k={4.2}>
          <rect x={80} y={470} width={920} height={360} rx={10} fill={mixHex(t.panel, t.sky, 0.4)} stroke={t.outline} strokeWidth={4} />
          <IgdSign t={t} x={360} y={535} scale={0.72} pulse={0.35} />
          <Sway x={780} y={760} amp={2.6} period={75} seed={12}>
            <Foliage cx={780} cy={615} r={115} fill={mixHex(t.foliageGreen, t.panel, 0.55)} stroke={t.outline} strokeWidth={4} seed={12} />
          </Sway>
          {/* Slanted drizzle lines outside */}
          <g opacity={0.52}>
            {Array.from({ length: 28 }, (_, i) => {
              const rx = ((i * 53 + frame * 5) % 1080) - 40;
              const ry = ((i * 97 + frame * 18) % 900) + 220;
              return (
                <line
                  key={i}
                  x1={rx}
                  y1={ry}
                  x2={rx - 14}
                  y2={ry + 38}
                  stroke={t.rainDrop}
                  strokeWidth={2.5}
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        </DepthPlane>

        {/* Plane 3: Inside wooden booth wall, rain-streaked window showing 1 cracked red chair, hanging wet vest (k=1.3) */}
        <DepthPlane k={1.3}>
          {/* Outside the glass window: 1 cracked red plastic chair sitting wet in the drizzle */}
          <RedPlasticChair t={t} x={340} y={845} scale={0.95} cracked />

          {/* Wooden booth interior wall with real window cutout */}
          <TexOver
            shape={
              <path
                d="M-300 120 H1380 V1420 H-300 Z M170 430 H520 V850 H170 Z"
                fillRule="evenodd"
                fill={mixHex(t.woodBooth, t.panel, 0.3)}
                stroke={t.outline}
                strokeWidth={4}
              />
            }
            layers={["woodV", "plaster"]}
            seed={62}
          />
          {/* Window frame & rain streaks on glass */}
          <rect x={170} y={430} width={350} height={420} fill={t.rainDrop} opacity={0.09} stroke={t.woodDark} strokeWidth={14} />
          <line x1={345} y1={430} x2={345} y2={850} stroke={t.woodDark} strokeWidth={8} />
          {[220, 290, 410, 470].map((gx, i) => {
            const dy = ((frame * 2.2 + i * 75) % 340);
            return (
              <line
                key={gx}
                x1={gx}
                y1={460 + dy}
                x2={gx - 4}
                y2={486 + dy}
                stroke={t.rainDrop}
                strokeWidth={3}
                strokeLinecap="round"
                opacity={0.65}
              />
            );
          })}
          {/* Still cloth curtain at window edge */}
          <Sway x={178} y={436} amp={0.7} period={150} seed={6}>
            <TexOver
              shape={<path d="M174 436 H232 Q220 630 226 844 H174 Z" fill={mixHex(t.curtainCloth, t.panel, 0.3)} stroke={t.outline} strokeWidth={3} />}
              layers={["fabric"]}
              seed={65}
            />
          </Sway>

          {/* Wet orange parking vest hanging on wall hook & dripping */}
          <HangingWetVest t={t} x={790} y={565} frame={frame} />

          {/* Dim flickering hanging bulb */}
          <line x1={540} y1={140} x2={540} y2={385} stroke={t.outline} strokeWidth={4} />
          <path d="M500 412 Q540 374 580 412 Z" fill={t.panel} stroke={t.outline} strokeWidth={4} />
          <circle cx={540} cy={418} r={54} fill={t.lampGlow} opacity={0.22 * bulbFlicker} />
          <circle cx={540} cy={418} r={13} fill={t.lampGlow} opacity={0.85 * bulbFlicker} stroke={t.outline} strokeWidth={3} />
        </DepthPlane>

        {/* Plane 4: Pak Soleh sitting alone looking down at thin open coin drawer (k=1.0) */}
        <DepthPlane k={1.0}>
          {/* Pak Soleh seated behind wooden booth desk, head tilted down in quiet doubt */}
          <Figure
            t={solehTheme}
            kind="mas"
            x={560}
            y={1135}
            scale={0.74}
            sit={0.9}
            tilt={interpolate(slump, [0, 1], [-8, -16])}
            lean={interpolate(slump, [0, 1], [-3, -7])}
            handL={{ x: -82, y: -268 }}
            handR={{ x: 64, y: -264 }}
          />
          {/* Wooden booth desk counter */}
          <TexOver
            shape={<rect x={150} y={960} width={780} height={240} rx={8} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />}
            layers={["wood"]}
            seed={68}
          />
          {/* Open coin drawer with sparse coins and thin folded notes */}
          <CoinDrawer t={t} x={530} y={1020 + drawerPull * 18} scale={1.12} />
        </DepthPlane>

        {/* Plane 5: Foreground dark booth counter lip, ticket stub & floor filling lower third (k=0.60) */}
        <DepthPlane k={0.60} blur={2.4}>
          <TexOver
            shape={<rect x={-320} y={1190} width={1720} height={820} fill={mixHex(t.woodDark, t.panel, 0.45)} stroke={t.outline} strokeWidth={4} />}
            layers={["wood", "patches"]}
            seed={72}
          />
          <rect x={210} y={1172} width={92} height={20} rx={4} fill={t.ticketPaper} stroke={t.outline} strokeWidth={3} opacity={0.85} />
          <PaperCup t={t} x={855} y={1186} scale={1.1} frame={frame} steaming={false} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
