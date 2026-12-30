import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { Figure } from "../art/Kit";
import { FileStack, FormSheet, HonorEnvelope, ReadingGlasses } from "../art/Props";
import { CineScene, type CineKey, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt, flicker } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { makeFigureTheme, mixHex, themeAt } from "../theme";
import { ramp, sceneClock } from "../timing";

const SCENE = spec.scenes[2];
const KEYS = SCENE.cameraKeys as CineKey[];
const LIGHTING = SCENE.lighting as SceneLighting;
const ANCHOR = SCENE.anchor;

export const S03KeraguanSoreSepi: React.FC = () => {
  const frame = useCurrentFrame();
  const clock = sceneClock(SCENE.id);
  const absFrame = clock.start + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const raguFrame = clock.word("ragu");
  const slump = ramp(frame, raguFrame - 16, 28);
  const lampF = flicker(frame, 3, 0.12);

  const harisTheme = makeFigureTheme(t, { shirt: t.harisUniform, trousers: t.darkTrousers });

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={ANCHOR} cam={cam} dof={1.2}>
        {/* Plane 1: Deep blue dusk sky without pure black (k=40) */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="s03-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={t.panel} />
              <stop offset="0.6" stopColor={t.sky} />
              <stop offset="1" stopColor={t.horizon} />
            </linearGradient>
          </defs>
          <rect x={-500} y={-400} width={2200} height={2600} fill="url(#s03-sky)" />
        </DepthPlane>

        {/* Plane 2: Outside dusk trees (swell noticeably during dolly-zoom, k=4.2) */}
        <DepthPlane k={4.2}>
          <Sway x={245} y={760} amp={1.4} period={140} seed={11}>
            <Foliage cx={245} cy={595} r={130} fill={mixHex(t.foliageGreen, t.panel, 0.45)} stroke={t.outline} strokeWidth={4} seed={11} />
          </Sway>
          <Sway x={860} y={760} amp={1.3} period={155} seed={14}>
            <Foliage cx={860} cy={605} r={120} fill={mixHex(t.foliageGreen, t.panel, 0.5)} stroke={t.outline} strokeWidth={4} seed={14} />
          </Sway>
        </DepthPlane>

        {/* Plane 3: Dim empty booth wall, dusk window & closed shutter (k=1.3) */}
        <DepthPlane k={1.3}>
          <TexOver
            shape={
              <path
                d="M-300 -100 H1380 V1420 H-300 Z M130 330 H430 V710 H130 Z"
                fillRule="evenodd"
                fill={mixHex(t.wallOld, t.panel, 0.35)}
                stroke={t.outline}
                strokeWidth={t.strokeEnvironment}
              />
            }
            layers={["plaster"]}
            seed={80}
          />
          <TexOver shape={<rect x={130} y={330} width={300} height={380} fill="none" stroke={t.woodDark} strokeWidth={14} />} layers={["woodV"]} seed={81} />
          <line x1={280} y1={330} x2={280} y2={710} stroke={t.woodDark} strokeWidth={8} />
          <line x1={130} y1={520} x2={430} y2={520} stroke={t.woodDark} strokeWidth={8} />
          <TexOver
            shape={<path d="M134 336 H195 Q182 520 192 704 H134 Z" fill={mixHex(t.curtainCloth, t.panel, 0.3)} stroke={t.outline} strokeWidth={3} />}
            layers={["fabric"]}
            seed={82}
          />
          {/* Closed loket glass partition on right wall */}
          <TexOver
            shape={<rect x={630} y={390} width={310} height={320} rx={8} fill={mixHex(t.woodDark, t.panel, 0.35)} stroke={t.outline} strokeWidth={6} />}
            layers={["woodV"]}
            seed={83}
          />
          {/* Dim desk lamp fixture hanging above table */}
          <g opacity={lampF}>
            <line x1={540} y1={140} x2={540} y2={425} stroke={t.outline} strokeWidth={4} />
            <path d="M482 465 Q540 412 598 465 Z" fill={t.panel} stroke={t.outline} strokeWidth={4} />
            <circle cx={540} cy={470} r={14} fill={t.lampGlow} opacity={0.85} />
          </g>
          <Motes x={280} y={460} w={520} h={460} count={20} color={t.lampGlow} size={3} opacity={0.45 * lampF} seed={15} />
        </DepthPlane>

        {/* Plane 4: Seated Pak Haris, tall file stacks, cracked taped reading glasses & thin honor envelope (k=1.0) */}
        <DepthPlane k={1.0}>
          {/* Wooden office chair back behind Pak Haris */}
          <TexOver shape={<rect x={465} y={760} width={150} height={190} rx={18} fill={t.woodDark} stroke={t.outline} strokeWidth={4.5} />} layers={["woodV"]} seed={85} />
          {/* Pak Haris seated alone, shoulders slightly slumped, gazing down at thin honor envelope */}
          <Figure
            t={harisTheme}
            kind="mas"
            x={540}
            y={1112}
            scale={0.68}
            sit={0.8}
            tilt={interpolate(slump, [0, 1], [-4, -12])}
            lean={0}
            handL={{ x: -78, y: -338 }}
            handR={{ x: 86, y: -348 }}
          />
          {/* Wooden desk in front of seated Pak Haris */}
          <TexOver shape={<rect x={155} y={915} width={770} height={38} rx={6} fill={t.woodCounter} stroke={t.outline} strokeWidth={4.5} />} layers={["wood"]} seed={86} />
          <TexOver shape={<rect x={175} y={953} width={730} height={220} fill={t.woodDark} stroke={t.outline} strokeWidth={4.5} />} layers={["woodV"]} seed={87} />

          {/* Tall file stacks pressing in on the left */}
          <FileStack t={t} x={285} y={915} count={8} scale={0.95} />
          <FileStack t={t} x={815} y={915} count={5} scale={0.85} />

          {/* Centerpiece props: cracked taped reading glasses + thin brown honor envelope clearly visible on desk */}
          <ReadingGlasses t={t} x={485} y={898} scale={1.1} rotate={-4} cracked glint={0.35 * lampF} />
          <HonorEnvelope t={t} x={650} y={896} rotate={-6 + slump * 5} scale={0.96} />
        </DepthPlane>

        {/* Plane 5: Foreground desk corner, folded form & dim tiled floor (k=0.60) */}
        <DepthPlane k={0.60} blur={2.4}>
          <TexOver
            shape={<rect x={-300} y={1360} width={1680} height={680} fill={mixHex(t.tileFloor, t.panel, 0.35)} stroke={t.outline} strokeWidth={4} />}
            layers={["patches", "stone"]}
            seed={90}
          />
          <TexOver
            shape={<rect x={-60} y={1450} width={360} height={240} rx={16} fill={t.woodDark} stroke={t.outline} strokeWidth={5} />}
            layers={["wood"]}
            seed={91}
          />
          <FormSheet t={t} x={925} y={1500} scale={1.15} rotate={14} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
