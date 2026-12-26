import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { mixHex, type Theme } from "../theme";

/** Untextured Jakarta/Senayan location card with pulsing pin, 1962 plate, and 100.000 counter (S02). */
export const MapJakarta: React.FC<{
  t: Theme;
  enterProgress: number;
  yearProgress: number;
  crowdProgress: number;
}> = ({ t, enterProgress, yearProgress, crowdProgress }) => {
  const frame = useCurrentFrame();
  const pulseR = 22 + ((frame * 1.1) % 36);
  const pulseOp = interpolate(pulseR, [22, 58], [0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const crowdVal = Math.round(
    interpolate(crowdProgress, [0, 1], [0, 100000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    })
  );
  const formattedCrowd = crowdVal.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const scale = interpolate(enterProgress, [0, 1], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <g transform={`translate(500 770) scale(${(scale * 0.78).toFixed(3)}) translate(-540 -760)`} opacity={enterProgress}>
      {/* Main editorial map panel (untextured card) */}
      <rect
        x={120}
        y={390}
        width={840}
        height={670}
        rx={28}
        fill={t.panel}
        stroke={t.accent}
        strokeWidth={t.strokePanel}
      />
      {/* Stylized Jakarta coastal bay (top) & land mass */}
      <clipPath id="map-jakarta-clip">
        <rect x={132} y={402} width={816} height={450} rx={20} />
      </clipPath>
      <g clipPath="url(#map-jakarta-clip)">
        <rect x={132} y={402} width={816} height={450} fill={mixHex(t.sky, t.panel, 0.25)} />
        {/* Stylized Jakarta land silhouette */}
        <path
          d="M 132 520 Q 290 485 450 515 Q 630 540 770 490 Q 875 470 948 510 L 948 860 L 132 860 Z"
          fill={mixHex(t.horizon, t.concreteLight, 0.45)}
          stroke={t.outline}
          strokeWidth={4}
        />
        {/* Subtle Jakarta grid arteries (Sudirman-Thamrin / Senayan ring) */}
        <path
          d="M 520 510 L 505 852 M 310 670 Q 520 645 785 695 M 420 540 Q 490 660 620 840"
          fill="none"
          stroke={mixHex(t.ground, t.text, 0.4)}
          strokeWidth={7}
          strokeLinecap="round"
          opacity={0.55}
        />
        {/* Green Senayan complex oval */}
        <ellipse
          cx={500}
          cy={668}
          rx={56}
          ry={34}
          fill={t.pitchGreen}
          stroke={t.outline}
          strokeWidth={3.5}
        />
        {/* Pulsing Senayan location pin */}
        <circle cx={500} cy={668} r={pulseR} fill="none" stroke={t.accent} strokeWidth={5} opacity={pulseOp} />
        <path
          d="M 500 668 C 500 668 470 626 470 604 A 30 30 0 1 1 530 604 C 530 626 500 668 500 668 Z"
          fill={t.accent2}
          stroke={t.outline}
          strokeWidth={4}
        />
        <circle cx={500} cy={604} r={11} fill={t.text} />
        {/* Location label tag */}
        <g transform="translate(546 588)">
          <rect x={0} y={-28} width={316} height={58} rx={14} fill={t.panel} stroke={t.accent} strokeWidth={3.5} />
          <text
            x={158}
            y={11}
            textAnchor="middle"
            fill={t.text}
            fontFamily={t.fontDisplay}
            fontWeight={800}
            fontSize={30}
          >
            Senayan, Jakarta
          </text>
        </g>
        {/* Top-left compass / Jakarta Sea caption */}
        <text
          x={172}
          y={458}
          fill={t.text}
          fontFamily={t.fontBody}
          fontWeight={700}
          fontSize={24}
          opacity={0.85}
        >
          TELUK JAKARTA
        </text>
      </g>

      {/* Bottom metric strip inside card: 1962 + 100.000 penonton */}
      <g transform="translate(152 884)" opacity={yearProgress}>
        <rect x={0} y={0} width={356} height={144} rx={18} fill={mixHex(t.panel, t.sky, 0.16)} stroke={t.accent} strokeWidth={3} />
        <text x={178} y={46} textAnchor="middle" fill={t.textSoft} fontFamily={t.fontBody} fontWeight={700} fontSize={24}>
          SELESAI DIBANGUN
        </text>
        <text x={178} y={114} textAnchor="middle" fill={t.accent} fontFamily={t.fontDisplay} fontWeight={900} fontSize={62}>
          1962
        </text>
      </g>
      <g transform="translate(534 884)" opacity={crowdProgress}>
        <rect x={0} y={0} width={394} height={144} rx={18} fill={mixHex(t.panel, t.sky, 0.16)} stroke={t.accent2} strokeWidth={3} />
        <text x={197} y={46} textAnchor="middle" fill={t.textSoft} fontFamily={t.fontBody} fontWeight={700} fontSize={24}>
          KAPASITAS AWAL
        </text>
        <text x={197} y={114} textAnchor="middle" fill={t.text} fontFamily={t.fontDisplay} fontWeight={900} fontSize={54}>
          {formattedCrowd}
        </text>
      </g>
    </g>
  );
};
