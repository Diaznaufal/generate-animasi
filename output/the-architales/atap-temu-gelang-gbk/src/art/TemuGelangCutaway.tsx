import React from "react";
import { useCurrentFrame } from "remotion";
import { TexOver } from "../kit/cinema/Texture";
import { mixHex, type Theme } from "../theme";

/** Beat 4: Balanced cantilever (18 m tail vs 48 m inner span) + Seesaw inset + 360-degree 96-truss ring lock. */
export const TemuGelangCutaway: React.FC<{
  t: Theme;
  mode: "seesaw" | "ring";
  balanceProgress: number;
  ringLockProgress: number;
  sourceProgress: number;
}> = ({ t, mode, balanceProgress, ringLockProgress, sourceProgress }) => {
  const frame = useCurrentFrame();
  const seesawAngle = Math.sin(frame * 0.09) * 3.2 * (1 - balanceProgress * 0.65);

  if (mode === "seesaw") {
    return (
      <g>
        {/* Outer fulcrum pier at x=410 */}
        <TexOver
          shape={<rect x={374} y={760} width={72} height={470} rx={8} fill={t.concreteLight} />}
          layers={["plaster", "stucco", "slab"]}
        />
        <rect x={374} y={760} width={72} height={470} rx={8} fill="none" stroke={t.outline} strokeWidth={4.5} />

        {/* Fulcrum pivot triangle */}
        <polygon
          points="410,735 378,782 442,782"
          fill={t.accent}
          stroke={t.outline}
          strokeWidth={4}
        />

        {/* Balanced steel cantilever truss pivoting cleanly on fulcrum (410, 735) */}
        <g transform={`rotate(${seesawAngle.toFixed(2)} 410 735)`}>
          <polygon
            points="145,716 410,676 935,720 935,754 410,742 145,748"
            fill={t.steelRoof}
            stroke={t.outline}
            strokeWidth={4.5}
            strokeLinejoin="round"
          />
          {/* Steel truss diagonals */}
          {[175, 255, 335, 410, 495, 585, 675, 765, 855].map((x, idx, arr) => {
            if (idx === arr.length - 1) return null;
            return (
              <g key={x} stroke={t.steelDark} strokeWidth={3.5}>
                <line x1={x} y1={704} x2={arr[idx + 1]} y2={746} />
                <line x1={arr[idx + 1]} y1={704} x2={x} y2={746} opacity={0.5} />
              </g>
            );
          })}

          {/* Left counterweight force arrow (18 m tail anchoring downward) */}
          <g opacity={Math.max(0.25, balanceProgress)}>
            <line x1={235} y1={762} x2={235} y2={875} stroke={t.forceTension} strokeWidth={8} strokeLinecap="round" />
            <polygon points="235,896 216,866 254,866" fill={t.forceTension} />
          </g>
          {/* Right inner overhang gravity arrow balanced smoothly */}
          <g opacity={Math.max(0.25, balanceProgress)}>
            <line x1={740} y1={764} x2={740} y2={855} stroke={t.accent} strokeWidth={8} strokeLinecap="round" />
            <polygon points="740,876 721,846 759,846" fill={t.accent} />
          </g>
        </g>

        {/* Dimension callouts: 18 m outer tail vs 48 m inner span */}
        <g opacity={balanceProgress}>
          <line x1={145} y1={632} x2={402} y2={632} stroke={t.forceTension} strokeWidth={5} />
          <rect x={175} y={562} width={198} height={54} rx={14} fill={t.panel} stroke={t.forceTension} strokeWidth={3.5} />
          <text x={274} y={598} textAnchor="middle" fill={t.forceTension} fontFamily={t.fontDisplay} fontWeight={900} fontSize={32}>
            Ekor 18 m
          </text>

          <line x1={418} y1={632} x2={935} y2={632} stroke={t.accent} strokeWidth={5} />
          <rect x={570} y={562} width={224} height={54} rx={14} fill={t.panel} stroke={t.accent} strokeWidth={3.5} />
          <text x={682} y={598} textAnchor="middle" fill={t.accent} fontFamily={t.fontDisplay} fontWeight={900} fontSize={32}>
            Dalam 48 m
          </text>
        </g>

        {/* Untextured Indonesian everyday analogy inset: Jungkat-Jungkit (kept cleanly inside zoom frame) */}
        <g transform="translate(420 885) scale(0.84)" opacity={balanceProgress}>
          <rect x={0} y={0} width={385} height={228} rx={22} fill={t.panel} stroke={t.accent} strokeWidth={4} />
          <text x={192} y={42} textAnchor="middle" fill={t.accent} fontFamily={t.fontDisplay} fontWeight={900} fontSize={28}>
            JUNGKAT-JUNGKIT
          </text>
          {/* Seesaw fulcrum & plank */}
          <polygon points="168,176 142,206 194,206" fill={t.accent2} stroke={t.text} strokeWidth={3} />
          <g transform={`rotate(${(seesawAngle * 1.4).toFixed(2)} 168 172)`}>
            <rect x={58} y={160} width={270} height={18} rx={9} fill={t.text} />
            <rect x={68} y={118} width={52} height={42} rx={8} fill={t.forceTension} />
            <rect x={256} y={132} width={60} height={28} rx={8} fill={t.accent} />
          </g>
          <text x={192} y={92} textAnchor="middle" fill={t.textSoft} fontFamily={t.fontBody} fontWeight={700} fontSize={22}>
            Sisi luar menahan beban dalam
          </text>
        </g>
      </g>
    );
  }

  // Mode === "ring": 360-degree oval ring closing & locking 96 trusses
  const count = 48; // visually represents 96 rhythmic radial ribs crisply at 1080p
  const visibleRibs = Math.max(4, Math.round(count * ringLockProgress));
  const spinDash = -frame * 3.5;

  return (
    <g>
      {/* Stadium oval shadow base */}
      <ellipse cx={540} cy={785} rx={430} ry={255} fill={mixHex(t.panel, t.steelDark, 0.5)} opacity={0.55} />
      {/* Green inner pitch seen from elevated crane angle */}
      <ellipse cx={540} cy={770} rx={235} ry={136} fill={t.pitchGreen} stroke={t.outline} strokeWidth={4} />
      <line x1={540} y1={634} x2={540} y2={906} stroke={t.text} strokeWidth={3.5} opacity={0.65} />
      <ellipse cx={540} cy={770} rx={52} ry={30} fill="none" stroke={t.text} strokeWidth={3.5} opacity={0.65} />

      {/* Outer perimeter ring shell */}
      <ellipse
        cx={540}
        cy={770}
        rx={412}
        ry={242}
        fill="none"
        stroke={t.steelRoof}
        strokeWidth={92}
        opacity={0.94}
      />

      {/* 96 radial trusses locking around the full 360-degree perimeter */}
      {Array.from({ length: visibleRibs }, (_, i) => {
        const a = (i / count) * Math.PI * 2 - Math.PI / 2;
        const x1 = 540 + Math.cos(a) * 238;
        const y1 = 770 + Math.sin(a) * 140;
        const x2 = 540 + Math.cos(a) * 455;
        const y2 = 770 + Math.sin(a) * 268;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={t.steelDark}
            strokeWidth={4.5}
            strokeLinecap="round"
          />
        );
      })}

      {/* Inner & outer locked compression / tension rings glowing */}
      <ellipse
        cx={540}
        cy={770}
        rx={238}
        ry={140}
        fill="none"
        stroke={t.accent}
        strokeWidth={8}
        strokeDasharray="24 14"
        strokeDashoffset={spinDash}
        opacity={ringLockProgress}
      />
      <ellipse
        cx={540}
        cy={770}
        rx={455}
        ry={268}
        fill="none"
        stroke={t.forceTension}
        strokeWidth={8}
        strokeDasharray="28 16"
        strokeDashoffset={-spinDash}
        opacity={ringLockProgress}
      />

      {/* Center top metric & explanation header card (clear of oval and lower caption band) */}
      <g transform="translate(540 420)" opacity={ringLockProgress}>
        <rect x={-275} y={-44} width={550} height={108} rx={20} fill={t.panel} stroke={t.accent} strokeWidth={4} />
        <text x={0} y={2} textAnchor="middle" fill={t.accent} fontFamily={t.fontDisplay} fontWeight={900} fontSize={36}>
          96 RANGKA · CINCIN 360°
        </text>
        <text x={0} y={44} textAnchor="middle" fill={t.text} fontFamily={t.fontBody} fontWeight={700} fontSize={24}>
          Cincin tekan & tarik saling mengunci
        </text>
      </g>

      {/* Compact academic source card in top-right safe area */}
      {sourceProgress > 0.05 && (
        <g transform="translate(608 296)" opacity={sourceProgress}>
          <rect x={0} y={0} width={388} height={46} rx={12} fill={t.panel} stroke={t.textSoft} strokeWidth={2.5} opacity={0.92} />
          <text x={194} y={30} textAnchor="middle" fill={t.textSoft} fontFamily={t.fontBody} fontWeight={600} fontSize={20}>
            Sumber: PPKGBK · Rizaldy dkk. · UB
          </text>
        </g>
      )}
    </g>
  );
};
