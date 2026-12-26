import React from "react";
import { useCurrentFrame } from "remotion";
import { TexOver } from "../kit/cinema/Texture";
import { Figure } from "./Kit";
import { figureTheme, mixHex, type Theme } from "../theme";

/** Beat 3: Single unsupported steel beam bending & cracking under gravity + wind, then columns blocking spectator view. */
export const CantileverStress: React.FC<{
  t: Theme;
  bendProgress: number;
  crackProgress: number;
  windProgress: number;
  pillarDropProgress: number;
  mode: "stress" | "blocked";
}> = ({ t, bendProgress, crackProgress, windProgress, pillarDropProgress, mode }) => {
  const frame = useCurrentFrame();
  const droop = bendProgress * 125;
  const gustShift = (frame * 14) % 420;

  if (mode === "stress") {
    return (
      <g>
        {/* Outer concrete support pier on the left */}
        <TexOver
          shape={<rect x={150} y={640} width={92} height={620} rx={8} fill={t.concreteLight} />}
          layers={["plaster", "stucco", "slab"]}
        />
        <rect x={150} y={640} width={92} height={620} rx={8} fill="none" stroke={t.outline} strokeWidth={4.5} />

        {/* Single unsupported steel cantilever beam bending down toward the right */}
        <path
          d={`M 235 670 Q 520 ${670 + droop * 0.45} 790 ${685 + droop} L 782 ${735 + droop} Q 515 ${718 + droop * 0.45} 235 732 Z`}
          fill={t.steelRoof}
          stroke={t.outline}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        {/* Internal steel diagonal bars curving with droop */}
        {[0.16, 0.34, 0.52, 0.7, 0.86].map((u, idx) => {
          const x = 240 + u * 525;
          const yTop = 674 + u * u * droop;
          return (
            <line
              key={idx}
              x1={x}
              y1={yTop}
              x2={x + 44}
              y2={yTop + 46}
              stroke={t.steelDark}
              strokeWidth={4}
            />
          );
        })}

        {/* Downward red gravity force arrows (flow-arrow-connector role) */}
        {bendProgress > 0.05 &&
          [380, 535, 690].map((x, idx) => {
            const yTip = 625 + (idx + 1) * 18 * bendProgress + Math.sin(frame * 0.25 + idx) * 6;
            return (
              <g key={x} opacity={Math.min(1, bendProgress * 1.4)}>
                <line x1={x} y1={yTip - 105} x2={x} y2={yTip} stroke={t.forceStress} strokeWidth={9} strokeLinecap="round" />
                <polygon points={`${x},${yTip + 22} ${x - 20},${yTip - 8} ${x + 20},${yTip - 8}`} fill={t.forceStress} />
              </g>
            );
          })}
        {bendProgress > 0.1 && (
          <g transform="translate(535 475)">
            <rect x={-118} y={-30} width={236} height={58} rx={14} fill={t.panel} stroke={t.forceStress} strokeWidth={3.5} />
            <text x={0} y={10} textAnchor="middle" fill={t.text} fontFamily={t.fontDisplay} fontWeight={800} fontSize={32}>
              GRAVITASI
            </text>
          </g>
        )}

        {/* Sweeping wind gusts pushing sideways & uplifting */}
        {windProgress > 0.05 && (
          <g opacity={windProgress * 0.92}>
            {[0, 1, 2].map((i) => {
              const x0 = 810 - ((gustShift + i * 120) % 360);
              const y0 = 835 + i * 52;
              return (
                <path
                  key={i}
                  d={`M ${x0} ${y0} Q ${x0 - 70} ${y0 - 20} ${x0 - 145} ${y0} T ${x0 - 235} ${y0 - 8}`}
                  fill="none"
                  stroke={t.forceTension}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
              );
            })}
            <g transform="translate(590 985)">
              <rect x={-96} y={-28} width={192} height={54} rx={14} fill={t.panel} stroke={t.forceTension} strokeWidth={3.5} />
              <text x={0} y={9} textAnchor="middle" fill={t.text} fontFamily={t.fontDisplay} fontWeight={800} fontSize={30}>
                ANGIN
              </text>
            </g>
          </g>
        )}

        {/* Glowing fracture zigzag at the cantilever root when beam fails */}
        {crackProgress > 0.02 && (
          <g opacity={crackProgress}>
            <circle cx={245} cy={702} r={54 * crackProgress} fill={t.forceStress} opacity={0.34} />
            <path
              d="M 232 666 L 266 690 L 242 710 L 274 736"
              fill="none"
              stroke={t.accent}
              strokeWidth={8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 232 666 L 266 690 L 242 710 L 274 736"
              fill="none"
              stroke={t.forceStress}
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}
      </g>
    );
  }

  // Mode === "blocked": Spectator sightline cut off by hypothetical front columns
  const colY = -560 + pillarDropProgress * 1020;

  return (
    <g>
      {/* Green football pitch on the right half */}
      <TexOver
        shape={<rect x={540} y={950} width={560} height={310} rx={12} fill={t.pitchGreen} />}
        layers={["grass", "patches"]}
      />
      <line x1={620} y1={1080} x2={1040} y2={1080} stroke={t.text} strokeWidth={4} opacity={0.7} />

      {/* Spectator tribune floor on the left */}
      <TexOver
        shape={<rect x={60} y={1020} width={480} height={240} rx={10} fill={t.concreteLight} />}
        layers={["plaster", "slab"]}
      />
      {/* Faceless modern spectator trying to watch the pitch */}
      <Figure
        t={figureTheme(t)}
        kind="mas"
        x={275}
        y={1045}
        scale={0.56}
        lean={0.04}
        tilt={-4}
      />

      {/* Dotted sightline from spectator toward pitch */}
      <line
        x1={320}
        y1={765}
        x2={890}
        y2={1020}
        stroke={t.accent}
        strokeWidth={6}
        strokeDasharray="16 12"
        opacity={0.85}
      />

      {/* Hypothetical front columns slamming down in front of the spectator */}
      <g transform={`translate(0 ${colY.toFixed(1)})`}>
        <TexOver
          shape={<rect x={475} y={140} width={76} height={680} rx={8} fill={mixHex(t.steelDark, t.concreteLight, 0.35)} />}
          layers={["plaster", "slab"]}
        />
        <rect x={475} y={140} width={76} height={680} rx={8} fill="none" stroke={t.outline} strokeWidth={5} />
        <TexOver
          shape={<rect x={645} y={170} width={64} height={650} rx={8} fill={mixHex(t.steelDark, t.concreteLight, 0.45)} />}
          layers={["plaster", "slab"]}
        />
        <rect x={645} y={170} width={64} height={650} rx={8} fill="none" stroke={t.outline} strokeWidth={4.5} />
      </g>

      {/* Bold red X showing blocked sightline */}
      {pillarDropProgress > 0.65 && (
        <g transform="translate(514 855)">
          <circle r={62} fill={t.panel} stroke={t.forceStress} strokeWidth={6} />
          <path d="M -28 -28 L 28 28 M 28 -28 L -28 28" stroke={t.forceStress} strokeWidth={11} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};
