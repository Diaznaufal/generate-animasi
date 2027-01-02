import React from "react";
import { RIG } from "../art/Kit";
import { TexOver } from "../components/Texture";
import { T, mixHex } from "../theme";
import { affineTo, box, castShadow, cylinder, feetShadow, flat, flatNode, quad, rectY, strokeAt, texTf, tipXf, type Env, type Node } from "./engine";
import { figure, handAt, seatFlip, sitFor } from "./person";
import { add, depthOf, faceTurn, len, polyPts, project, scale, v, type CamSpace, type Facing, type V3 } from "./proj";

const C = T.c;

/**
 * Crisp untextured world-mapped signboard or plaque via affineTo (never textured).
 * Uses real pixel coordinates (W x H matching the world aspect ratio |U| : |V|) so SVG text never stretches or clips.
 */
export function worldBoard(
  cs: CamSpace,
  o: V3,
  U: V3,
  V: V3,
  key: string,
  render: (w: number, h: number) => React.ReactNode,
  opacity = 1,
  pixelWidth = 480,
): Node | null {
  const uLen = len(U) || 1;
  const vLen = len(V) || 1;
  const W = pixelWidth;
  const H = Math.max(80, Math.round(W * (vLen / uLen)));
  const mat = affineTo(cs, o, scale(U, 1 / W), scale(V, 1 / H));
  if (!mat || opacity <= 0.01) return null;
  const center = v(o.x + (U.x + V.x) * 0.5, o.y + (U.y + V.y) * 0.5, o.z + (U.z + V.z) * 0.5);
  const clipId = `wb-clip-${key}`;
  return {
    d: depthOf(cs, center),
    el: (
      <g key={key} transform={mat} opacity={opacity}>
        <defs>
          <clipPath id={clipId}>
            <rect x={0} y={0} width={W} height={H} rx={18} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>{render(W, H)}</g>
      </g>
    ),
  };
}

/** Textured world quad (set surfaces only: walls, decks, wood, cloth). */
export function texturedQuadNode(
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: ("plaster" | "stone" | "patches" | "sand" | "wood" | "woodV" | "fabric")[],
  key: string,
  seed: number,
  stroke = 1.6,
): Node | null {
  const p = polyPts(cs, pts);
  if (!p) return null;
  const c = pts.reduce((a, q) => add(a, scale(q, 1 / pts.length)), v(0, 0, 0));
  const shape = <polygon points={p} fill={fill} stroke={stroke > 0 ? T.outline : "none"} strokeWidth={stroke} strokeLinejoin="round" />;
  return {
    d: depthOf(cs, c),
    el: <TexOver key={key} seed={seed} shape={shape} layers={layers} tf={texTf(cs, pts)} />,
  };
}

/** Modern motorcycle + seated faceless rider (Person rig with sitFor + handAt + snug modern helmet at RIG.head). */
export function pushMotorcycleWithRider(
  nodes: Node[],
  ground: React.ReactNode[],
  cs: CamSpace,
  env: Env,
  pos: V3,
  key: string,
  opts: {
    bodyColor?: string;
    helmetColor?: string;
    leanDeg?: number;
    bob?: number;
    face?: Facing;
  } = {},
) {
  const bodyCol = opts.bodyColor ?? C.motoRed;
  const helmetCol = opts.helmetColor ?? C.helmetWhite;
  const leanDeg = opts.leanDeg ?? 0;
  const bob = opts.bob ?? 0;
  const face: Facing = opts.face ?? { x: 0, z: 1 };
  const base = v(pos.x, pos.y + bob, pos.z);
  const xf = Math.abs(leanDeg) > 0.1 ? tipXf(base, leanDeg, 1, 0) : undefined;

  // Ground contact shadow
  const sh = feetShadow(cs, env, v(pos.x, pos.y, pos.z), `${key}-sh`, 1.4);
  if (sh) ground.push(sh);

  // Wheels (front & rear)
  const wheelY0 = base.y;
  const wheelY1 = base.y + 0.52;
  nodes.push(
    box(cs, { x0: base.x - 0.12, x1: base.x + 0.12, y0: wheelY0, y1: wheelY1, z0: base.z - 0.88, z1: base.z - 0.36, color: C.asphaltDark, xf }, `${key}-rw`, env),
    box(cs, { x0: base.x - 0.11, x1: base.x + 0.11, y0: wheelY0, y1: wheelY1, z0: base.z + 0.44, z1: base.z + 0.94, color: C.asphaltDark, xf }, `${key}-fw`, env),
  );
  // Motorcycle chassis, seat, front shield & handlebar
  nodes.push(
    box(cs, { x0: base.x - 0.24, x1: base.x + 0.24, y0: base.y + 0.34, y1: base.y + 0.72, z0: base.z - 0.72, z1: base.z + 0.62, color: bodyCol, xf }, `${key}-body`, env),
    box(cs, { x0: base.x - 0.22, x1: base.x + 0.22, y0: base.y + 0.70, y1: base.y + 0.82, z0: base.z - 0.55, z1: base.z + 0.16, color: C.panel, xf }, `${key}-seat`, env),
    box(cs, { x0: base.x - 0.25, x1: base.x + 0.25, y0: base.y + 0.62, y1: base.y + 1.12, z0: base.z + 0.42, z1: base.z + 0.72, color: bodyCol, xf }, `${key}-shield`, env),
    box(cs, { x0: base.x - 0.42, x1: base.x + 0.42, y0: base.y + 1.06, y1: base.y + 1.14, z0: base.z + 0.44, z1: base.z + 0.54, color: C.anemometerMetal, xf }, `${key}-hbar`, env),
    box(cs, { x0: base.x - 0.12, x1: base.x + 0.12, y0: base.y + 0.82, y1: base.y + 0.98, z0: base.z + 0.71, z1: base.z + 0.76, color: C.sunLight, glow: true, xf }, `${key}-hl`, env),
    box(cs, { x0: base.x - 0.12, x1: base.x + 0.12, y0: base.y + 0.60, y1: base.y + 0.70, z0: base.z - 0.75, z1: base.z - 0.71, color: C.stopRed, glow: true, xf }, `${key}-tl`, env),
  );

  // Seated modern faceless rider anchored to seat height via sitFor + handAt
  const seatH = 0.76;
  const sit = sitFor(seatH);
  const leanVal = 8 + Math.abs(leanDeg) * 0.35;
  const riderPos = v(base.x + Math.sin((leanDeg * Math.PI) / 180) * 0.18, base.y + 0.05, base.z - 0.15);
  const flip = seatFlip(cs, riderPos, face);
  const barTarget = v(base.x, base.y + 1.08, base.z + 0.48);
  const hPt = handAt(cs, riderPos, barTarget, sit, flip);
  const fig = figure(
    cs,
    riderPos,
    face,
    {
      kind: "kamu",
      sit,
      flip,
      lean: leanVal,
      handR: hPt ? { x: hPt.x, y: hPt.y } : { x: 28, y: -225 },
      handL: hPt ? { x: hPt.x - 8, y: hPt.y + 4 } : { x: 18, y: -220 },
    },
    `${key}-rider`,
    (fx, fy, s) => {
      // Exact Figure.tsx transform so helmet sits snugly over RIG.head (-566) + hipDrop (118 * sit)
      const hipDrop = sit * 118;
      const hr = RIG.headR + 8;
      return (
        <g transform={`translate(${fx.toFixed(1)} ${fy.toFixed(1)}) scale(${(flip ? -s : s).toFixed(4)} ${s.toFixed(4)}) rotate(${leanVal.toFixed(1)}) translate(0 ${hipDrop.toFixed(1)})`}>
          <circle cx={0} cy={RIG.head} r={hr} fill={helmetCol} stroke={T.outline} strokeWidth={T.stroke} />
          <path
            d={`M ${(-hr * 0.85).toFixed(1)} ${(RIG.head - 4).toFixed(1)} Q 0 ${(RIG.head + 18).toFixed(1)} ${(hr * 0.85).toFixed(1)} ${(RIG.head - 4).toFixed(1)} L ${(hr * 0.72).toFixed(1)} ${(RIG.head + 24).toFixed(1)} Q 0 ${(RIG.head + 36).toFixed(1)} ${(-hr * 0.72).toFixed(1)} ${(RIG.head + 24).toFixed(1)} Z`}
            fill={C.panel}
            opacity={0.82}
          />
          <path
            d={`M ${(-hr * 0.55).toFixed(1)} ${(RIG.head - hr * 0.62).toFixed(1)} Q 0 ${(RIG.head - hr * 0.88).toFixed(1)} ${(hr * 0.55).toFixed(1)} ${(RIG.head - hr * 0.62).toFixed(1)}`}
            fill="none"
            stroke={C.sunLight}
            strokeWidth={7}
            strokeLinecap="round"
            opacity={0.75}
          />
        </g>
      );
    },
  );
  if (fig) nodes.push(fig);
}

/** Modern car cruising on the Bali Mandara car lane. */
export function pushTollCar(
  nodes: Node[],
  ground: React.ReactNode[],
  cs: CamSpace,
  env: Env,
  pos: V3,
  color: string,
  key: string,
) {
  const b1 = box(cs, { x0: pos.x - 0.92, x1: pos.x + 0.92, y0: pos.y + 0.26, y1: pos.y + 0.96, z0: pos.z - 2.1, z1: pos.z + 2.1, color }, `${key}-lo`, env);
  const b2 = box(cs, { x0: pos.x - 0.78, x1: pos.x + 0.78, y0: pos.y + 0.94, y1: pos.y + 1.48, z0: pos.z - 1.1, z1: pos.z + 0.95, color: mixHex(color, C.text, 0.12) }, `${key}-hi`, env);
  nodes.push(
    b1,
    b2,
    box(cs, { x0: pos.x - 0.94, x1: pos.x - 0.68, y0: pos.y, y1: pos.y + 0.42, z0: pos.z - 1.55, z1: pos.z - 1.0, color: C.asphaltDark }, `${key}-w1`, env),
    box(cs, { x0: pos.x + 0.68, x1: pos.x + 0.94, y0: pos.y, y1: pos.y + 0.42, z0: pos.z - 1.55, z1: pos.z - 1.0, color: C.asphaltDark }, `${key}-w2`, env),
    box(cs, { x0: pos.x - 0.94, x1: pos.x - 0.68, y0: pos.y, y1: pos.y + 0.42, z0: pos.z + 0.95, z1: pos.z + 1.50, color: C.asphaltDark }, `${key}-w3`, env),
    box(cs, { x0: pos.x + 0.68, x1: pos.x + 0.94, y0: pos.y, y1: pos.y + 0.42, z0: pos.z + 0.95, z1: pos.z + 1.50, color: C.asphaltDark }, `${key}-w4`, env),
    box(cs, { x0: pos.x - 0.72, x1: pos.x + 0.72, y0: pos.y + 1.02, y1: pos.y + 1.40, z0: pos.z - 1.12, z1: pos.z - 1.06, color: C.panel }, `${key}-rw`, env),
    box(cs, { x0: pos.x - 0.75, x1: pos.x - 0.45, y0: pos.y + 0.52, y1: pos.y + 0.72, z0: pos.z - 2.13, z1: pos.z - 2.09, color: C.stopRed, glow: true }, `${key}-tl1`, env),
    box(cs, { x0: pos.x + 0.45, x1: pos.x + 0.75, y0: pos.y + 0.52, y1: pos.y + 0.72, z0: pos.z - 2.13, z1: pos.z - 2.09, color: C.stopRed, glow: true }, `${key}-tl2`, env),
  );
  const sh = castShadow(cs, env, rectY(pos.x - 0.95, pos.x + 0.95, pos.z - 2.1, pos.z + 2.1, pos.y + 0.05), `${key}-sh`, pos.y, 0.24);
  if (sh) ground.push(sh);
}

/** Spinning 3-cup anemometer mast on the toll road edge. */
export function pushAnemometerMast(
  nodes: Node[],
  cs: CamSpace,
  env: Env,
  base: V3,
  height: number,
  spinAngle: number,
  key: string,
  alertColor?: string,
) {
  const mast = cylinder(cs, env, base, 0.09, base.y, base.y + height, C.anemometerMetal, `${key}-mast`, { seg: 10 });
  if (mast) nodes.push(mast);
  const hub = cylinder(cs, env, v(base.x, base.y, base.z), 0.16, base.y + height - 0.18, base.y + height + 0.18, alertColor ?? C.accent, `${key}-hub`, { seg: 10, glow: !!alertColor });
  if (hub) nodes.push(hub);

  const armY = base.y + height + 0.02;
  const armLen = 0.72;
  for (let i = 0; i < 3; i++) {
    const a = spinAngle + (i * Math.PI * 2) / 3;
    const cx = base.x + Math.cos(a) * armLen;
    const cz = base.z + Math.sin(a) * armLen;
    const p0 = project(cs, v(base.x, armY, base.z));
    const p1 = project(cs, v(cx, armY, cz));
    if (p0 && p1) {
      const sw = strokeAt(cs, p1.z);
      const rCup = Math.max(4, (cs.cam.f * 0.18) / p1.z);
      nodes.push({
        d: p1.z,
        el: (
          <g key={`${key}-cup-${i}`}>
            <line x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke={T.outline} strokeWidth={Math.max(2.2, sw * 1.1)} strokeLinecap="round" />
            <circle cx={p1.x} cy={p1.y} r={rCup} fill={C.anemometerCup} stroke={T.outline} strokeWidth={Math.max(1.5, sw * 0.9)} />
            <circle cx={p1.x - rCup * 0.22} cy={p1.y - rCup * 0.22} r={rCup * 0.36} fill={C.sunLight} opacity={0.7} />
          </g>
        ),
      });
    }
  }
}

/** Red-white toll gate barrier arm that rotates from open (74 deg) to closed (0 deg). */
export function pushTollBarrier(
  nodes: Node[],
  cs: CamSpace,
  env: Env,
  pivot: V3,
  lengthX: number,
  closedProgress: number,
  key: string,
) {
  nodes.push(
    box(cs, { x0: pivot.x - 0.24, x1: pivot.x + 0.24, y0: pivot.y, y1: pivot.y + 1.12, z0: pivot.z - 0.24, z1: pivot.z + 0.24, color: C.warnAmber }, `${key}-ped`, env),
  );
  const openDeg = (1 - Math.max(0, Math.min(1, closedProgress))) * 70;
  const dir = lengthX >= 0 ? 1 : -1;
  const lenAbs = Math.abs(lengthX);
  const segs = 6;
  const armPivot = v(pivot.x, pivot.y + 0.96, pivot.z);
  const rad = (openDeg * Math.PI) / 180;
  for (let i = 0; i < segs; i++) {
    const s0 = (i / segs) * lenAbs;
    const s1 = ((i + 1) / segs) * lenAbs;
    const x0 = armPivot.x + dir * Math.cos(rad) * s0;
    const y0 = armPivot.y + Math.sin(rad) * s0;
    const x1 = armPivot.x + dir * Math.cos(rad) * s1;
    const y1 = armPivot.y + Math.sin(rad) * s1;
    const n = flatNode(
      cs,
      [v(x0, y0 - 0.08, armPivot.z), v(x1, y1 - 0.08, armPivot.z), v(x1, y1 + 0.08, armPivot.z), v(x0, y0 + 0.08, armPivot.z)],
      i % 2 === 0 ? C.barrierRed : C.barrierWhite,
      `${key}-seg-${i}`,
      1.8,
    );
    if (n) nodes.push(n);
  }
}

/** Fluttering fabric wind flag on a wooden post (gives fabric + wood texture in coastal sets). */
export function pushWindFlag(
  nodes: Node[],
  cs: CamSpace,
  env: Env,
  base: V3,
  frame: number,
  windStrength: number,
  key: string,
) {
  const postPts = [v(base.x - 0.07, base.y, base.z), v(base.x + 0.07, base.y, base.z), v(base.x + 0.07, base.y + 2.6, base.z), v(base.x - 0.07, base.y + 2.6, base.z)];
  const pNode = texturedQuadNode(cs, postPts, C.woodDesk, ["woodV"], `${key}-post`, 31, 1.5);
  if (pNode) nodes.push(pNode);

  const flap = Math.sin(frame * (0.18 + windStrength * 0.25)) * (0.12 + windStrength * 0.22);
  const flagLen = 1.15 + windStrength * 0.35;
  const fPts = [
    v(base.x + 0.06, base.y + 2.52, base.z),
    v(base.x + 0.06 + flagLen, base.y + 2.46 + flap, base.z + flap * 0.4),
    v(base.x + 0.06 + flagLen * 0.92, base.y + 1.98 + flap * 0.8, base.z + flap * 0.3),
    v(base.x + 0.06, base.y + 1.96, base.z),
  ];
  const fNode = texturedQuadNode(cs, fPts, C.anemometerCup, ["fabric"], `${key}-flag`, 43, 1.5);
  if (fNode) nodes.push(fNode);
}

/** Animated coastal wind streak arrows sweeping horizontally across the scene. */
export function pushWindStreaks(
  nodes: Node[],
  cs: CamSpace,
  frame: number,
  yBase: number,
  zRange: [number, number],
  count: number,
  key: string,
  color = C.windStreak,
) {
  for (let i = 0; i < count; i++) {
    const phase = (frame * 0.045 + i * 0.37) % 1;
    const xStart = -8.0 + phase * 14.0;
    const y = yBase + ((i * 7) % 5) * 0.42;
    const z = zRange[0] + (((i * 13) % 10) / 10) * (zRange[1] - zRange[0]);
    const p0 = project(cs, v(xStart, y, z));
    const p1 = project(cs, v(xStart + 2.8, y + Math.sin(frame * 0.12 + i) * 0.12, z));
    if (!p0 || !p1) continue;
    const alpha = Math.sin(phase * Math.PI) * 0.85;
    nodes.push({
      d: Math.min(p0.z, p1.z),
      el: (
        <g key={`${key}-${i}`} opacity={alpha}>
          <line x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke={color} strokeWidth={5.5} strokeLinecap="round" />
          <polygon points={`${p1.x},${p1.y} ${p1.x - 14},${p1.y - 7} ${p1.x - 14},${p1.y + 7}`} fill={color} />
        </g>
      ),
    });
  }
}

/** Toll gate officer (modern navy shirt + safety vest + snug safety helmet at RIG.head) turning via faceTurn. */
export function pushTollOfficer(
  nodes: Node[],
  ground: React.ReactNode[],
  cs: CamSpace,
  env: Env,
  pos: V3,
  turnProgress: number,
  prevTurnProgress: number,
  key: string,
) {
  const fromFace: Facing = { x: 0.7, z: -0.7 };
  const toFace: Facing = { x: -0.6, z: -0.8 };
  const face = faceTurn(fromFace, toFace, turnProgress);
  const was = faceTurn(fromFace, toFace, prevTurnProgress);
  const sh = feetShadow(cs, env, pos, `${key}-sh`, 1.2);
  if (sh) ground.push(sh);
  const leanVal = 3;
  const fig = figure(
    cs,
    pos,
    face,
    {
      kind: "crowd",
      handR: { x: 48, y: -245 },
      handL: { x: -24, y: -210 },
      lean: leanVal,
    },
    key,
    (fx, fy, s) => {
      const hr = RIG.headR + 6;
      return (
        <g transform={`translate(${fx.toFixed(1)} ${fy.toFixed(1)}) scale(${s.toFixed(4)}) rotate(${leanVal})`}>
          {/* High-visibility yellow safety vest over torso */}
          <rect x={-52} y={RIG.torsoTop + 4} width={104} height={150} rx={22} fill={C.safetyYellow} stroke={T.outline} strokeWidth={T.stroke} />
          <rect x={-48} y={RIG.torsoTop + 70} width={96} height={22} fill={C.text} opacity={0.9} />
          {/* Hard hat sitting snugly on RIG.head */}
          <path
            d={`M ${(-hr - 4).toFixed(1)} ${(RIG.head - 12).toFixed(1)} A ${(hr + 4).toFixed(1)} ${(hr + 2).toFixed(1)} 0 0 1 ${(hr + 4).toFixed(1)} ${(RIG.head - 12).toFixed(1)} L ${(hr + 18).toFixed(1)} ${(RIG.head + 2).toFixed(1)} L ${(-hr - 18).toFixed(1)} ${(RIG.head + 2).toFixed(1)} Z`}
            fill={C.safetyYellow}
            stroke={T.outline}
            strokeWidth={T.stroke}
            strokeLinejoin="round"
          />
        </g>
      );
    },
    1,
    was,
  );
  if (fig) nodes.push(fig);
}

/** Untextured crisp world-pinned plaque renderer in real pixel coordinates (W x H). */
export function plaqueGraphic(title: string, subtitle: string, accent = C.accent, badge?: string) {
  return (w: number, h: number) => (
    <g>
      <rect x={4} y={4} width={w - 8} height={h - 8} rx={18} fill={C.panel} stroke={accent} strokeWidth={8} />
      {badge ? (
        <>
          <rect x={24} y={18} width={w - 48} height={Math.round(h * 0.24)} rx={10} fill={accent} />
          <text
            x={w / 2}
            y={18 + Math.round(h * 0.175)}
            textAnchor="middle"
            fill={C.panel}
            fontFamily={T.font}
            fontWeight={900}
            fontSize={Math.min(26, Math.round(h * 0.145))}
          >
            {badge}
          </text>
          <text
            x={w / 2}
            y={Math.round(h * 0.65)}
            textAnchor="middle"
            fill={C.text}
            fontFamily={T.font}
            fontWeight={900}
            fontSize={Math.min(52, Math.round(h * 0.27))}
          >
            {title}
          </text>
          <text
            x={w / 2}
            y={Math.round(h * 0.88)}
            textAnchor="middle"
            fill={C.textSecondary}
            fontFamily={T.fontBody}
            fontWeight={700}
            fontSize={Math.min(24, Math.round(h * 0.135))}
          >
            {subtitle}
          </text>
        </>
      ) : (
        <>
          <text
            x={w / 2}
            y={Math.round(h * 0.48)}
            textAnchor="middle"
            fill={accent}
            fontFamily={T.font}
            fontWeight={900}
            fontSize={Math.min(40, Math.round(h * 0.27))}
          >
            {title}
          </text>
          <text
            x={w / 2}
            y={Math.round(h * 0.80)}
            textAnchor="middle"
            fill={C.text}
            fontFamily={T.fontBody}
            fontWeight={700}
            fontSize={Math.min(26, Math.round(h * 0.17))}
          >
            {subtitle}
          </text>
        </>
      )}
    </g>
  );
}

/** Mini citation card renderer in real pixel coordinates (W x H). */
export function citationCard(lines: string[]) {
  return (w: number, h: number) => (
    <g>
      <rect x={4} y={4} width={w - 8} height={h - 8} rx={14} fill={C.panel} opacity={0.95} stroke={C.accent} strokeWidth={6} />
      <text x={24} y={Math.round(h * 0.32)} fill={C.accent} fontFamily={T.font} fontWeight={900} fontSize={Math.min(24, Math.round(h * 0.19))}>
        SUMBER DATA
      </text>
      {lines.map((ln, idx) => (
        <text
          key={idx}
          x={24}
          y={Math.round(h * (0.58 + idx * 0.25))}
          fill={C.textSecondary}
          fontFamily={T.fontBody}
          fontWeight={700}
          fontSize={Math.min(22, Math.round(h * 0.17))}
        >
          {ln}
        </text>
      ))}
    </g>
  );
}

/** Helper to draw a textured wood/concrete/cloth quad directly into ground array. */
export function pushTexturedGround(
  ground: React.ReactNode[],
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: ("plaster" | "stone" | "patches" | "sand" | "wood" | "woodV" | "fabric")[],
  key: string,
  seed: number,
  stroke = 0,
) {
  const p = polyPts(cs, pts);
  if (!p) return;
  const shape = <polygon points={p} fill={fill} stroke={stroke > 0 ? T.outline : "none"} strokeWidth={stroke} strokeLinejoin="round" />;
  ground.push(<TexOver key={key} seed={seed} shape={shape} layers={layers} tf={texTf(cs, pts)} />);
}

/** Crisp 3D arrow ribbon on a horizontal or vertical plane. */
export function pushFlowArrow(
  nodes: Node[],
  cs: CamSpace,
  from: V3,
  to: V3,
  color: string,
  key: string,
  width = 8,
  opacity = 0.92,
) {
  const a = project(cs, from);
  const b = project(cs, to);
  if (!a || !b) return;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const l = Math.hypot(dx, dy) || 1;
  const ux = dx / l;
  const uy = dy / l;
  const px = -uy;
  const py = ux;
  const hs = Math.max(10, width * 2.1);
  nodes.push({
    d: (a.z + b.z) * 0.5,
    el: (
      <g key={key} opacity={opacity}>
        <line x1={a.x} y1={a.y} x2={b.x - ux * hs * 0.7} y2={b.y - uy * hs * 0.7} stroke={color} strokeWidth={width} strokeLinecap="round" />
        <polygon
          points={`${b.x.toFixed(1)},${b.y.toFixed(1)} ${(b.x - ux * hs + px * hs * 0.55).toFixed(1)},${(b.y - uy * hs + py * hs * 0.55).toFixed(1)} ${(b.x - ux * hs - px * hs * 0.55).toFixed(1)},${(b.y - uy * hs - py * hs * 0.55).toFixed(1)}`}
          fill={color}
          stroke={T.outline}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
      </g>
    ),
  });
}

export { quad, flat, rectY };
