import React from "react";
import { affineTo, flat, strokeAt, type Node } from "./engine";
import { T, mixHex } from "./host";
import { add, depthOf, project, scale, v, type CamSpace, type V3 } from "./proj";

const C = T.c;

/** Map a 2D (0..viewW x 0..viewH) SVG drawing flat onto a 3D world quad (o + U*u + V*v) without stretching text. */
export const affinePanel = (
  cs: CamSpace,
  o: V3,
  U: V3,
  V: V3,
  viewW: number,
  viewH: number,
  key: string,
  draw: React.ReactNode,
  bias = 0,
): Node | null => {
  const tf = affineTo(cs, o, U, V);
  if (!tf) return null;
  const center = add(o, add(scale(U, 0.5), scale(V, 0.5)));
  return {
    d: depthOf(cs, center) + bias,
    el: (
      <g key={key} transform={tf}>
        <g transform={`scale(${(1 / viewW).toFixed(6)} ${(1 / viewH).toFixed(6)})`}>{draw}</g>
      </g>
    ),
  };
};

/** 3D-mapped untextured world sign/plaque using affineTo (clean aspect ratio, zero text overflow). */
export const worldPlaque = (
  cs: CamSpace,
  o: V3,
  U: V3,
  V: V3,
  title: string,
  subtitle: string,
  accent: string,
  key: string,
  bgColor = C.panel,
  opacity = 1,
  bias = -0.15,
): Node | null => {
  if (opacity <= 0.01) return null;
  const viewW = 680;
  const viewH = 160;
  const titleSize = Math.min(44, Math.floor((viewW - 96) / Math.max(10, title.length * 0.58)));
  const subSize = Math.min(28, Math.floor((viewW - 96) / Math.max(12, subtitle.length * 0.54)));
  return affinePanel(
    cs,
    o,
    U,
    V,
    viewW,
    viewH,
    key,
    <g opacity={opacity}>
      <rect x={4} y={4} width={viewW - 8} height={viewH - 8} rx={20} fill={bgColor} stroke={T.outline} strokeWidth={8} />
      <rect x={24} y={24} width={14} height={viewH - 48} rx={7} fill={accent} />
      <text
        x={58}
        y={subtitle ? 74 : 98}
        fill={C.text}
        fontFamily={T.font}
        fontWeight={800}
        fontSize={titleSize}
      >
        {title}
      </text>
      {subtitle ? (
        <text
          x={58}
          y={124}
          fill={accent}
          fontFamily={T.fontBody}
          fontWeight={700}
          fontSize={subSize}
        >
          {subtitle}
        </text>
      ) : null}
    </g>,
    bias,
  );
};

/** Illustrated Jakarta Utara - Ancol - Cengkareng map projected flat onto the wooden drafting table (S02a). */
export const jakartaAncolMapQuad = (
  cs: CamSpace,
  o: V3,
  U: V3,
  V: V3,
  f: number,
  pinReveal: number,
  key = "jakarta-map",
): Node | null => {
  const pulse = 0.5 + 0.5 * Math.sin(f * 0.22);
  const W = 600;
  const H = 380;
  return affinePanel(
    cs,
    o,
    U,
    V,
    W,
    H,
    key,
    <g>
      <rect x={4} y={4} width={W - 8} height={H - 8} rx={14} fill={C.mapPaper} stroke={T.outline} strokeWidth={7} />
      {/* Jakarta Bay (north) */}
      <path
        d="M 10 10 L 590 10 L 590 124 Q 445 108 350 132 Q 216 154 108 120 L 10 134 Z"
        fill={C.mapWater}
        stroke={T.outline}
        strokeWidth={4}
      />
      {/* Soft coastal swamp zones along Ancol & Cengkareng */}
      <ellipse cx={376} cy={176} rx={78} ry={34} fill={mixHex(C.swampGrass, C.mapPaper, 0.45)} />
      <ellipse cx={142} cy={192} rx={72} ry={36} fill={mixHex(C.swampGrass, C.mapPaper, 0.45)} />
      {/* Subtle map grid */}
      {[150, 300, 450].map((gx) => (
        <line key={gx} x1={gx} y1={12} x2={gx} y2={H - 12} stroke={T.outline} strokeWidth={2} opacity={0.18} />
      ))}
      {[120, 240].map((gy) => (
        <line key={gy} x1={12} y1={gy} x2={W - 12} y2={gy} stroke={T.outline} strokeWidth={2} opacity={0.18} />
      ))}
      {/* Transmission line Ancol -> Senayan & corridor to Cengkareng */}
      <path
        d="M 376 172 Q 344 246 312 310"
        fill="none"
        stroke={C.accentSecondary}
        strokeWidth={8}
        strokeDasharray="16 10"
      />
      <path
        d="M 376 172 Q 260 176 142 192"
        fill="none"
        stroke={C.panel}
        strokeWidth={6}
        strokeDasharray="12 10"
        opacity={0.7}
      />
      <text x={300} y={76} textAnchor="middle" fill={C.text} fontFamily={T.fontBody} fontWeight={800} fontSize={26}>
        TELUK JAKARTA
      </text>
      {/* Cengkareng */}
      <circle cx={142} cy={192} r={12} fill={C.panel} stroke={C.text} strokeWidth={4} />
      <text x={142} y={244} textAnchor="middle" fill={T.outline} fontFamily={T.font} fontWeight={800} fontSize={26}>
        Cengkareng
      </text>
      {/* Senayan */}
      <circle cx={312} cy={310} r={11} fill={C.panel} stroke={C.text} strokeWidth={4} />
      <text x={312} y={352} textAnchor="middle" fill={T.outline} fontFamily={T.font} fontWeight={800} fontSize={24}>
        Senayan
      </text>
      {/* Pulsing Ancol pin */}
      {pinReveal > 0.05 ? (
        <g opacity={pinReveal}>
          <circle
            cx={376}
            cy={172}
            r={22 + pulse * 24}
            fill="none"
            stroke={C.accent}
            strokeWidth={7}
            opacity={1 - pulse * 0.7}
          />
          <circle cx={376} cy={172} r={16} fill={C.forceLoad} stroke={T.outline} strokeWidth={5} />
          <circle cx={376} cy={172} r={6} fill={C.text} />
          <rect x={228} y={96} width={310} height={46} rx={12} fill={C.panel} stroke={T.outline} strokeWidth={4} />
          <text x={383} y={128} textAnchor="middle" fill={C.accent} fontFamily={T.font} fontWeight={800} fontSize={23}>
            ANCOL, JAKARTA UTARA
          </text>
        </g>
      ) : null}
    </g>,
    -0.45,
  );
};

/** Small academic citation card flat on the geotech workbench (S04c). */
export const sourceCardQuad = (cs: CamSpace, o: V3, U: V3, V: V3, key = "source-card"): Node | null => {
  const W = 480;
  const H = 140;
  return affinePanel(
    cs,
    o,
    U,
    V,
    W,
    H,
    key,
    <g>
      <rect x={4} y={4} width={W - 8} height={H - 8} rx={16} fill={C.panelNight} stroke={T.outline} strokeWidth={6} />
      <rect x={24} y={20} width={W - 48} height={10} rx={5} fill={C.forcePassive} />
      <text x={28} y={70} fill={C.text} fontFamily={T.font} fontWeight={800} fontSize={28}>
        SUMBER TEKNIK
      </text>
      <text x={28} y={110} fill={C.accent} fontFamily={T.fontBody} fontWeight={700} fontSize={23}>
        UGM · ITB · Unila · Pemda DIY
      </text>
    </g>,
    -0.45,
  );
};

/** 3D projected engineering ruler between two world points with crisp untextured label pill. */
export const worldRuler = (
  cs: CamSpace,
  p0: V3,
  p1: V3,
  label: string,
  accent: string,
  key: string,
  opacity = 1,
): Node | null => {
  if (opacity <= 0.02) return null;
  const a = project(cs, p0);
  const b = project(cs, p1);
  if (!a || !b) return null;
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const length = Math.hypot(dx, dy) || 1;
  const nx = (-dy / length) * 14;
  const ny = (dx / length) * 14;
  const pillW = Math.max(134, label.length * 17 + 44);
  const pillH = 46;
  const clampedX = Math.min(1080 - 52 - pillW / 2, Math.max(52 + pillW / 2, mx));
  const d = Math.min(a.z, b.z) - 0.16;
  return {
    d,
    el: (
      <g key={key} opacity={opacity}>
        <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={T.outline} strokeWidth={8} strokeLinecap="round" />
        <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={accent} strokeWidth={4.5} strokeLinecap="round" />
        <line x1={a.x - nx} y1={a.y - ny} x2={a.x + nx} y2={a.y + ny} stroke={accent} strokeWidth={4.5} strokeLinecap="round" />
        <line x1={b.x - nx} y1={b.y - ny} x2={b.x + nx} y2={b.y + ny} stroke={accent} strokeWidth={4.5} strokeLinecap="round" />
        <rect
          x={clampedX - pillW / 2}
          y={my - pillH / 2}
          width={pillW}
          height={pillH}
          rx={12}
          fill={C.panel}
          stroke={T.outline}
          strokeWidth={3.5}
        />
        <text
          x={clampedX}
          y={my + 9}
          textAnchor="middle"
          fill={accent}
          fontFamily={T.font}
          fontWeight={800}
          fontSize={26}
        >
          {label}
        </text>
      </g>
    ),
  };
};

/** 3D projected force arrow (flow-arrow-connector) for loads & passive earth pressure. */
export const forceArrow3D = (
  cs: CamSpace,
  from: V3,
  to: V3,
  color: string,
  key: string,
  progress = 1,
  thickness = 10,
): Node | null => {
  if (progress <= 0.02) return null;
  const tipWorld = v(
    from.x + (to.x - from.x) * progress,
    from.y + (to.y - from.y) * progress,
    from.z + (to.z - from.z) * progress,
  );
  const a = project(cs, from);
  const b = project(cs, tipWorld);
  if (!a || !b) return null;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const L = Math.hypot(dx, dy);
  if (L < 8) return null;
  const ux = dx / L;
  const uy = dy / L;
  const head = Math.min(28, L * 0.42);
  const w = head * 0.62;
  const hx = b.x - ux * head;
  const hy = b.y - uy * head;
  const p1 = `${b.x.toFixed(1)},${b.y.toFixed(1)}`;
  const p2 = `${(hx - uy * w).toFixed(1)},${(hy + ux * w).toFixed(1)}`;
  const p3 = `${(hx + uy * w).toFixed(1)},${(hy - ux * w).toFixed(1)}`;
  const sw = strokeAt(cs, Math.min(a.z, b.z), 3.6);
  return {
    d: Math.min(a.z, b.z) - 0.18,
    el: (
      <g key={key}>
        <line x1={a.x} y1={a.y} x2={hx} y2={hy} stroke={T.outline} strokeWidth={thickness + 5} strokeLinecap="round" />
        <line x1={a.x} y1={a.y} x2={hx} y2={hy} stroke={color} strokeWidth={thickness} strokeLinecap="round" />
        <polygon points={`${p1} ${p2} ${p3}`} fill={color} stroke={T.outline} strokeWidth={sw} strokeLinejoin="round" />
      </g>
    ),
  };
};

/** 3D ground highlight polygon for empty tower pads or water rings. */
export const padRingNode = (
  cs: CamSpace,
  cx: number,
  y: number,
  cz: number,
  half: number,
  fill: string,
  key: string,
  opacity = 0.85,
): Node | null => {
  const pts = [
    v(cx - half, y, cz - half),
    v(cx + half, y, cz - half),
    v(cx + half, y, cz + half),
    v(cx - half, y, cz + half),
  ];
  const el = flat(cs, pts, fill, key, 3.2, opacity);
  if (!el) return null;
  return { d: depthOf(cs, v(cx, y, cz)), el };
};

/** Clean screen-space callout chip (auto-padded & clamped strictly inside safe margins). */
export const screenChip = (
  x: number,
  y: number,
  title: string,
  subtitle: string,
  accent: string,
  opacity: number,
  key: string,
): React.ReactNode => {
  if (opacity <= 0.02) return null;
  const w = Math.min(620, Math.max(300, Math.max(title.length * 22, subtitle.length * 14.5) + 86));
  const h = subtitle ? 90 : 64;
  const cx = Math.min(1080 - 52 - w / 2, Math.max(52 + w / 2, x));
  return (
    <g key={key} opacity={opacity} transform={`translate(${cx.toFixed(1)} ${y.toFixed(1)})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill={C.panel} stroke={T.outline} strokeWidth={4} />
      <rect x={-w / 2 + 14} y={-h / 2 + 14} width={8} height={h - 28} rx={4} fill={accent} />
      <text
        x={-w / 2 + 38}
        y={subtitle ? -4 : 10}
        fill={C.text}
        fontFamily={T.font}
        fontWeight={800}
        fontSize={29}
      >
        {title}
      </text>
      {subtitle ? (
        <text
          x={-w / 2 + 38}
          y={27}
          fill={accent}
          fontFamily={T.fontBody}
          fontWeight={700}
          fontSize={21}
        >
          {subtitle}
        </text>
      ) : null}
    </g>
  );
};
