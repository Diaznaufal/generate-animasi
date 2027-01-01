import React from "react";
import { T, mixHex } from "../theme";
import { affineTo, box, cylinder, feetShadow, type Env, type Node } from "./engine";
import { figure } from "./person";
import { add, depthOf, project, scale, v, type CamSpace, type Facing, type V3 } from "./proj";
import { longspanNormal, longspanPoint, longspanTangent } from "./KuninganWorlds";

const C = T.c;

/** Animated 3-car white-and-red LRT Jabodebek trainset gliding along the curved level-4 viaduct. */
export function pushLrtTrain(
  nodes: Node[],
  cs: CamSpace,
  env: Env,
  centerS: number,
  keyPrefix: string,
) {
  const carOffsets = [-0.24, 0, 0.24];
  carOffsets.forEach((off, idx) => {
    const s = centerS + off;
    if (s < -0.95 || s > 0.95) return;
    const p = longspanPoint(s);
    const tang = longspanTangent(s);
    const normN = longspanNormal(s);
    const halfL = 3.1;
    const halfW = 1.25;
    const y0 = p.y + 0.55;
    const y1 = p.y + 3.25;

    const xf = (q: V3): V3 => {
      const lx = q.x;
      const ly = q.y;
      const lz = q.z;
      return add(v(p.x, y0 + ly, p.z), add(scale(tang, lx), scale(normN, lz)));
    };

    // Main white train car body
    nodes.push(
      box(
        cs,
        {
          x0: -halfL,
          x1: halfL,
          y0: 0,
          y1: y1 - y0,
          z0: -halfW,
          z1: halfW,
          color: C.lrtBody,
          xf,
          line: 0.9,
        },
        `${keyPrefix}-car-${idx}`,
        env,
      ),
    );
    // Distinctive red LRT Jabodebek waist stripe
    nodes.push(
      box(
        cs,
        {
          x0: -halfL - 0.03,
          x1: halfL + 0.03,
          y0: 0.45,
          y1: 1.05,
          z0: -halfW - 0.04,
          z1: halfW + 0.04,
          color: C.lrtRed,
          xf,
          line: 0.6,
        },
        `${keyPrefix}-stripe-${idx}`,
        env,
      ),
    );
    // Dark window band
    nodes.push(
      box(
        cs,
        {
          x0: -halfL + 0.35,
          x1: halfL - 0.35,
          y0: 1.35,
          y1: 2.25,
          z0: -halfW - 0.04,
          z1: halfW + 0.04,
          color: C.lrtDark,
          xf,
          line: 0.5,
        },
        `${keyPrefix}-win-${idx}`,
        env,
      ),
    );
  });
}

/** Animated cars flowing continuously on the Tol Dalam Kota flyover (y=6.55) and arterial road (y=0.05). */
export function pushTollTraffic(nodes: Node[], cs: CamSpace, env: Env, absFrame: number, dense = false) {
  const palette = [C.carRed, C.carBlue, C.carSilver, C.carYellow];
  const count = dense ? 10 : 6;
  for (let i = 0; i < count; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    const laneZ = dir > 0 ? -1.8 : 1.8;
    const speed = dense ? 0.38 : 0.52;
    const rawX = ((i * (96 / count) + absFrame * speed * dir) % 96 + 96) % 96 - 48;
    const col = palette[i % palette.length];
    nodes.push(
      box(
        cs,
        {
          x0: rawX - 1.9,
          x1: rawX + 1.9,
          y0: 6.58,
          y1: 7.75,
          z0: laneZ - 0.85,
          z1: laneZ + 0.85,
          color: col,
          line: 0.75,
        },
        `fly-car-${i}`,
        env,
      ),
    );
    nodes.push(
      box(
        cs,
        {
          x0: rawX - 1.0,
          x1: rawX + 1.0,
          y0: 7.75,
          y1: 8.35,
          z0: laneZ - 0.7,
          z1: laneZ + 0.7,
          color: mixHex(col, C.lrtBody, 0.35),
          line: 0.65,
        },
        `fly-car-cab-${i}`,
        env,
      ),
    );
  }

  // Arterial road cars crossing along z (kept in outer lanes x = +3.2 and x = -8.5 so S01a engineer at x = -3.2 stays crystal clear)
  const artCount = dense ? 6 : 3;
  for (let i = 0; i < artCount; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    const laneX = dir > 0 ? 3.2 : -8.5;
    const rawZ = ((i * (38 / artCount) + absFrame * 0.42 * dir) % 38 + 38) % 38 - 10;
    const col = palette[(i + 2) % palette.length];
    nodes.push(
      box(
        cs,
        {
          x0: laneX - 0.85,
          x1: laneX + 0.85,
          y0: 0.08,
          y1: 1.25,
          z0: rawZ - 1.85,
          z1: rawZ + 1.85,
          color: col,
          line: 0.75,
        },
        `art-car-${i}`,
        env,
      ),
    );
  }
}

/** Modern faceless project engineer (Kit.tsx Person rig with yellow safety vest + hard hat). */
export function pushProjectEngineer(
  nodes: Node[],
  ground: React.ReactNode[],
  cs: CamSpace,
  env: Env,
  pos: V3,
  face: Facing,
  was: Facing | undefined,
  key: string,
  lookUp = false,
) {
  ground.push(feetShadow(cs, env, pos, `${key}-sh`, 1.2));
  const fig = figure(
    cs,
    pos,
    face,
    {
      kind: "kamu",
      tilt: lookUp ? -10 : 0,
      handR: lookUp ? { x: 112, y: -440 } : undefined,
    },
    key,
    (x, y, s) => (
      // Safety hard hat drawn cleanly on top of the faceless head (RIG.head = -566, headR = 58)
      <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)})`}>
        <path
          d="M -60 -582 C -58 -646 58 -646 60 -582 Z"
          fill={C.safetyYellow}
          stroke={T.outline}
          strokeWidth={5}
          strokeLinejoin="round"
        />
        <rect x={-72} y={-588} width={144} height={15} rx={7} fill={C.safetyYellow} stroke={T.outline} strokeWidth={4.5} />
      </g>
    ),
    1,
    was,
  );
  if (fig) nodes.push(fig);
}

/** Modern demonstrator carrying a bamboo shoulder pole (pikulan) with two balanced water buckets (S04a). */
export function pushPikulanDemonstrator(
  nodes: Node[],
  ground: React.ReactNode[],
  cs: CamSpace,
  env: Env,
  absFrame: number,
  key: string,
) {
  const pos = v(0, 0, 0);
  const swayDeg = Math.sin(absFrame * 0.14) * 3.2;
  const swayRad = (swayDeg * Math.PI) / 180;

  ground.push(feetShadow(cs, env, pos, `${key}-sh`, 1.1));
  const fig = figure(
    cs,
    pos,
    { x: 0.25, z: -0.97 },
    {
      kind: "crowd",
      handL: { x: -135, y: -485 },
      handR: { x: 135, y: -485 },
    },
    key,
  );
  if (fig) nodes.push(fig);

  // Bamboo pole resting across shoulders at y = 1.42 m, length 2.5 m along x
  const poleY = 1.42;
  const halfPole = 1.25;
  const leftEnd = v(-halfPole * Math.cos(swayRad), poleY + halfPole * Math.sin(swayRad), -0.08);
  const rightEnd = v(halfPole * Math.cos(swayRad), poleY - halfPole * Math.sin(swayRad), -0.08);

  const pL = project(cs, leftEnd);
  const pR = project(cs, rightEnd);
  if (pL && pR) {
    nodes.push({
      d: depthOf(cs, v(0, poleY, -0.08)) - 0.12,
      el: (
        <g key={`${key}-pole`}>
          <line x1={pL.x} y1={pL.y} x2={pR.x} y2={pR.y} stroke={T.outline} strokeWidth={18} strokeLinecap="round" />
          <line x1={pL.x} y1={pL.y} x2={pR.x} y2={pR.y} stroke={C.bambooPole} strokeWidth={11} strokeLinecap="round" />
        </g>
      ),
    });
  }

  // Twin equal-weight water buckets hanging from leftEnd and rightEnd
  const ropeLen = 0.56;
  const ends = [
    { id: "L", tip: leftEnd },
    { id: "R", tip: rightEnd },
  ];
  for (const e of ends) {
    const bTopY = e.tip.y - ropeLen;
    const bBotY = bTopY - 0.42;
    const pTip = project(cs, e.tip);
    const pRimL = project(cs, v(e.tip.x - 0.18, bTopY, e.tip.z));
    const pRimR = project(cs, v(e.tip.x + 0.18, bTopY, e.tip.z));
    if (pTip && pRimL && pRimR) {
      nodes.push({
        d: depthOf(cs, e.tip) - 0.08,
        el: (
          <g key={`${key}-rope-${e.id}`}>
            <line x1={pTip.x} y1={pTip.y} x2={pRimL.x} y2={pRimL.y} stroke={T.outline} strokeWidth={3.5} />
            <line x1={pTip.x} y1={pTip.y} x2={pRimR.x} y2={pRimR.y} stroke={T.outline} strokeWidth={3.5} />
          </g>
        ),
      });
    }
    const cyl = cylinder(
      cs,
      env,
      v(e.tip.x, 0, e.tip.z),
      0.22,
      bBotY,
      bTopY,
      C.bucketBlue,
      `${key}-bucket-${e.id}`,
      { top: C.bucketWater, seg: 14 },
    );
    if (cyl) nodes.push(cyl);
  }
}

/** Affine-projected flat South Jakarta intersection map + designer card + 2019 plaque on the wooden table (S02a). */
export function pushDraftingTableMapProps(nodes: Node[], cs: CamSpace, absFrame: number, pinPop: number) {
  // vVec points toward -z (toward the camera) so SVG +y reads upright right-side-up on the table!
  const mapOrigin = v(2.12, 0.80, 0.36);
  const mapU = v(1.88, 0, 0);
  const mapV = v(0, 0, -1.32);
  const tf = affineTo(cs, mapOrigin, mapU, mapV);
  if (!tf) return;

  const pulse = 1 + Math.sin(absFrame * 0.18) * 0.14;
  const d = depthOf(cs, v(3.06, 0.75, -0.32)) - 0.35;

  nodes.push({
    d,
    el: (
      <g key="kuningan-map-affine" transform={tf}>
        {/* Stylized South Jakarta map sheet */}
        <rect x={0} y={0} width={1} height={1} rx={0.025} fill={C.mapPaper} stroke={T.outline} strokeWidth={0.012} />
        {/* Map grid */}
        <line x1={0.08} y1={0.48} x2={0.92} y2={0.48} stroke={C.mapRoad} strokeWidth={0.048} />
        <line x1={0.48} y1={0.08} x2={0.48} y2={0.92} stroke={C.mapRoad} strokeWidth={0.048} />
        {/* Curved LRT Kuningan longspan route */}
        <path
          d="M 0.14 0.50 Q 0.48 0.50 0.50 0.14"
          fill="none"
          stroke={C.mapRoute}
          strokeWidth={0.036}
          strokeLinecap="round"
        />
        {/* Pulsing Simpang Kuningan location pin */}
        <circle cx={0.48} cy={0.46} r={0.085 * pulse * pinPop} fill="none" stroke={C.mapRoute} strokeWidth={0.016} opacity={0.65} />
        <circle cx={0.48} cy={0.46} r={0.042 * pinPop} fill={C.mapRoute} stroke={T.outline} strokeWidth={0.01} />
        {/* Map title label flat on sheet with generous side padding */}
        <rect x={0.04} y={0.04} width={0.56} height={0.13} rx={0.02} fill={C.panel} />
        <text x={0.32} y={0.123} textAnchor="middle" fill={C.text} fontFamily={T.font} fontSize={0.042} fontWeight={800}>
          SIMPANG KUNINGAN
        </text>
        <text x={0.32} y={0.225} textAnchor="middle" fill={C.panel} fontFamily={T.fontBody} fontSize={0.036} fontWeight={700}>
          Jakarta Selatan
        </text>
        {/* Designer card flat on bottom-left of desk */}
        <rect x={0.04} y={0.68} width={0.54} height={0.26} rx={0.022} fill={C.panel} stroke={C.accent} strokeWidth={0.012} />
        <text x={0.31} y={0.785} textAnchor="middle" fill={C.accent} fontFamily={T.font} fontSize={0.046} fontWeight={800}>
          Ir. Arvilla Delitriana
        </text>
        <text x={0.31} y={0.88} textAnchor="middle" fill={C.text} fontFamily={T.fontBody} fontSize={0.036} fontWeight={600}>
          Alumni Teknik Sipil ITB
        </text>
        {/* 11 November 2019 plaque flat on bottom-right */}
        <rect x={0.62} y={0.72} width={0.34} height={0.22} rx={0.022} fill={C.accent} stroke={T.outline} strokeWidth={0.01} />
        <text x={0.79} y={0.82} textAnchor="middle" fill={C.panel} fontFamily={T.font} fontSize={0.044} fontWeight={800}>
          11 Nov 2019
        </text>
        <text x={0.79} y={0.90} textAnchor="middle" fill={C.panel} fontFamily={T.fontBody} fontSize={0.032} fontWeight={700}>
          Tersambung
        </text>
      </g>
    ),
  });
}

/** World-space 3D plaque mounted cleanly on a vertical plane via affineTo. */
export function pushWorldPlaque(
  nodes: Node[],
  cs: CamSpace,
  origin: V3,
  uVec: V3,
  vVec: V3,
  key: string,
  title: string,
  subtitle: string,
  opts: { accent?: string; bg?: string; titleColor?: string; opacity?: number } = {},
) {
  const tf = affineTo(cs, origin, uVec, vVec);
  if (!tf) return;
  const center = add(origin, add(scale(uVec, 0.5), scale(vVec, 0.5)));
  const bg = opts.bg ?? C.panel;
  const accent = opts.accent ?? C.accent;
  const titleColor = opts.titleColor ?? accent;
  const aspect = Math.hypot(uVec.x, uVec.y, uVec.z) / Math.max(0.01, Math.hypot(vVec.x, vVec.y, vVec.z));
  const invX = 1 / Math.max(1, aspect);
  nodes.push({
    d: depthOf(cs, center) - 0.12,
    el: (
      <g key={key} transform={tf} opacity={opts.opacity ?? 1}>
        <rect x={0} y={0} width={1} height={1} rx={0.08 * invX} ry={0.08} fill={bg} stroke={accent} strokeWidth={0.03} />
        <g transform={`translate(0.5 0) scale(${invX.toFixed(4)} 1)`}>
          <text x={0} y={subtitle ? 0.48 : 0.62} textAnchor="middle" fill={titleColor} fontFamily={T.font} fontSize={0.28} fontWeight={900}>
            {title}
          </text>
          {subtitle && (
            <text x={0} y={0.80} textAnchor="middle" fill={C.text} fontFamily={T.fontBody} fontSize={0.17} fontWeight={700}>
              {subtitle}
            </text>
          )}
        </g>
      </g>
    ),
  });
}

/** Red circular torsion arrows wrapping around the curved concrete box girder (S03b & S04d). */
export function pushTorsionArrows(
  nodes: Node[],
  cs: CamSpace,
  center: V3,
  radiusM: number,
  absFrame: number,
  strength: number,
  key: string,
) {
  if (strength <= 0.02) return;
  const cScreen = project(cs, center);
  const topScreen = project(cs, add(center, v(0, radiusM, 0)));
  if (!cScreen || !topScreen) return;
  const rPx = Math.max(26, Math.abs(cScreen.y - topScreen.y));
  const spin = (absFrame * 2.8) % 360;
  nodes.push({
    d: depthOf(cs, center) - 1.2,
    el: (
      <g key={key} transform={`translate(${cScreen.x.toFixed(1)} ${cScreen.y.toFixed(1)}) rotate(${spin.toFixed(1)})`} opacity={strength}>
        <path
          d={`M ${(-rPx).toFixed(1)} 0 A ${rPx.toFixed(1)} ${rPx.toFixed(1)} 0 0 1 ${rPx.toFixed(1)} 0`}
          fill="none"
          stroke={C.torsionRed}
          strokeWidth={12}
          strokeLinecap="round"
        />
        <polygon points={`${rPx},6 ${rPx - 16},-18 ${rPx + 14},-16`} fill={C.torsionRed} stroke={T.outline} strokeWidth={3} />
        <path
          d={`M ${rPx.toFixed(1)} 0 A ${rPx.toFixed(1)} ${rPx.toFixed(1)} 0 0 1 ${(-rPx).toFixed(1)} 0`}
          fill="none"
          stroke={C.torsionRed}
          strokeWidth={12}
          strokeLinecap="round"
          strokeDasharray="24 14"
        />
        <polygon points={`${-rPx},-6 ${-rPx + 16},18 ${-rPx - 14},16`} fill={C.torsionRed} stroke={T.outline} strokeWidth={3} />
      </g>
    ),
  });
}

/** Crisp HUD card inside safe zone (never overlapping CoverBadge or NarrationCaptions). */
export const SafeInfoCard: React.FC<{
  x: number;
  y: number;
  width: number;
  title: string;
  subtitle?: string;
  accent?: string;
  opacity?: number;
}> = ({ x, y, width, title, subtitle, accent = C.accent, opacity = 1 }) => {
  const h = subtitle ? 114 : 74;
  const titleFs = width < 420 ? 33 : 38;
  const subFs = width < 420 ? 20 : 24;
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      <rect x={0} y={0} width={width} height={h} rx={20} fill={C.panel} stroke={accent} strokeWidth={4} />
      <text
        x={width / 2}
        y={subtitle ? 52 : 50}
        textAnchor="middle"
        fill={accent}
        fontFamily={T.font}
        fontSize={titleFs}
        fontWeight={900}
      >
        {title}
      </text>
      {subtitle && (
        <text
          x={width / 2}
          y={92}
          textAnchor="middle"
          fill={C.text}
          fontFamily={T.fontBody}
          fontSize={subFs}
          fontWeight={700}
        >
          {subtitle}
        </text>
      )}
    </g>
  );
};

/** Small discreet citation card placed strictly inside the 1080x1920 safe area (x: 435..910) above the caption band. */
export const MiniSourceCard: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => (
  <g transform="translate(435 1135)" opacity={opacity}>
    <rect x={0} y={0} width={475} height={64} rx={14} fill={C.panel} stroke={C.tendonCyan} strokeWidth={2.5} opacity={0.94} />
    <text x={237.5} y={40} textAnchor="middle" fill={C.textSecondary} fontFamily={T.fontBody} fontSize={22} fontWeight={700}>
      Sumber: ITB · Antara · Kompas · Clapeyron
    </text>
  </g>
);
