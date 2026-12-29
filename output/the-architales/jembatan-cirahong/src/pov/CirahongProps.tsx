import React from "react";
import { TexOver } from "../components/Texture";
import { T, mixHex } from "../theme";
import { affineTo, box, flat, flatNode, lightFace, strokeAt, texTf, type Env, type Node } from "./engine";
import { depthOf, polyPts, project, v, type CamSpace, type V3 } from "./proj";

const C = T.c;

/** Helper: thick 3D steel beam between two world points rendered as a projected quad node. */
export function beam3D(
  cs: CamSpace,
  a: V3,
  b: V3,
  thicknessM: number,
  color: string,
  key: string,
  glow = false,
): Node | null {
  const pa = project(cs, a);
  const pb = project(cs, b);
  if (!pa || !pb) return null;
  const mid = v((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
  const d = depthOf(cs, mid);
  if (d <= 0.12) return null;
  const pxW = Math.max(1.5, Math.min(44, (cs.cam.f * thicknessM) / d));
  const sw = strokeAt(cs, d, 2.2);
  return {
    d,
    el: (
      <g key={key}>
        <line
          x1={pa.x}
          y1={pa.y}
          x2={pb.x}
          y2={pb.y}
          stroke={T.outline}
          strokeWidth={pxW + sw * 1.4}
          strokeLinecap="round"
        />
        <line
          x1={pa.x}
          y1={pa.y}
          x2={pb.x}
          y2={pb.y}
          stroke={color}
          strokeWidth={pxW}
          strokeLinecap="round"
          opacity={glow ? 0.98 : 0.96}
        />
      </g>
    ),
  };
}

/** West Java map table inside the guardpost (x=3.2, y=0.78, z=-103.5), mapped flat with affineTo. */
export function pushMapTable(
  nodes: Node[],
  cs: CamSpace,
  env: Env,
  f: number,
  pinPop: number,
  badgePop: number,
) {
  const cx = 3.2;
  const cz = -103.5;
  const topY = 0.78;
  const hw = 0.92;
  const hd = 0.58;

  // Table legs & apron (wood)
  const legOff = [
    [-hw + 0.08, -hd + 0.08],
    [hw - 0.08, -hd + 0.08],
    [-hw + 0.08, hd - 0.08],
    [hw - 0.08, hd - 0.08],
  ];
  legOff.forEach(([lx, lz], i) => {
    nodes.push(
      box(
        cs,
        { x0: cx + lx - 0.05, x1: cx + lx + 0.05, y0: 0, y1: topY - 0.06, z0: cz + lz - 0.05, z1: cz + lz + 0.05, color: C.woodDark },
        `map-leg-${i}`,
        env,
      ),
    );
  });

  // Table top slab with wood texture
  nodes.push(
    box(
      cs,
      { x0: cx - hw, x1: cx + hw, y0: topY - 0.08, y1: topY, z0: cz - hd, z1: cz + hd, color: C.woodDeck, tex: true },
      "map-top-slab",
      env,
    ),
  );

  // Textured wood surface on top
  const topQuad = [
    v(cx - hw, topY + 0.004, cz + hd),
    v(cx + hw, topY + 0.004, cz + hd),
    v(cx + hw, topY + 0.004, cz - hd),
    v(cx - hw, topY + 0.004, cz - hd),
  ];
  const topPts = polyPts(cs, topQuad);
  if (topPts) {
    nodes.push({
      d: depthOf(cs, v(cx, topY, cz)) - 0.02,
      el: (
        <TexOver
          key="map-top-wood-tex"
          seed={42}
          shape={<polygon points={topPts} fill={lightFace(C.woodDeck, v(0, 1, 0), env)} stroke={T.outline} strokeWidth={2.5} />}
          layers={["wood"]}
          tf={texTf(cs, topQuad)}
        />
      ),
    });
  }

  // Flat map sheet mapped with cardAffine (pixel space 520x310) onto table surface so text never clamps
  const tf = cardAffine(cs, v(cx - 0.8, topY + 0.015, cz + 0.46), v(1.6, 0, 0), v(0, 0, -0.92), 520, 310);
  if (tf) {
    const pulse = 0.5 + 0.5 * Math.sin(f * 0.22);
    nodes.push({
      d: depthOf(cs, v(cx, topY + 0.02, cz)) - 0.06,
      el: (
        <g key="west-java-map-sheet" transform={tf}>
          <rect x={0} y={0} width={520} height={310} rx={14} fill={C.text} stroke={T.outline} strokeWidth={7} />
          <rect x={12} y={12} width={496} height={286} rx={9} fill={mixHex(C.skyTop, C.text, 0.72)} stroke={C.panel} strokeWidth={4} />
          {/* Stylized West Java landmass silhouette */}
          <path
            d="M 32 132 L 114 82 L 240 76 L 354 94 L 458 118 L 484 180 L 406 236 L 270 248 L 125 228 L 52 192 Z"
            fill={mixHex(C.valleyGrass, C.text, 0.22)}
            stroke={T.outline}
            strokeWidth={6}
          />
          {/* Citanduy river blue ribbon */}
          <path d="M 302 98 Q 328 162 364 232" fill="none" stroke={C.riverWater} strokeWidth={13} strokeLinecap="round" />
          {/* Southern railway dashed line crossing the river */}
          <path d="M 94 156 Q 228 168 332 162 T 462 174" fill="none" stroke={C.panel} strokeWidth={8} strokeDasharray="18 11" />
          {/* Pulsing pin at Tasikmalaya - Ciamis */}
          {pinPop > 0.01 && (
            <g opacity={pinPop}>
              <circle cx={332} cy={162} r={22 + 26 * pulse} fill="none" stroke={C.accent} strokeWidth={6} opacity={1 - pulse * 0.65} />
              <circle cx={332} cy={162} r={17} fill={C.accent} stroke={T.outline} strokeWidth={5} />
              <rect x={68} y={24} width={384} height={46} rx={12} fill={C.panel} stroke={C.accent} strokeWidth={5} />
              <text x={260} y={56} textAnchor="middle" fill={C.text} fontFamily={T.font} fontWeight={900} fontSize={27}>
                TASIKMALAYA - CIAMIS
              </text>
            </g>
          )}
          {/* Year 1893 & BH 1290 plates */}
          {badgePop > 0.01 && (
            <g opacity={badgePop}>
              <rect x={32} y={238} width={156} height={48} rx={12} fill={C.panel} stroke={C.accent} strokeWidth={5} />
              <text x={110} y={272} textAnchor="middle" fill={C.accent} fontFamily={T.font} fontWeight={900} fontSize={32}>
                1893
              </text>
              <rect x={208} y={238} width={280} height={48} rx={12} fill={C.panel} stroke={C.textSecondary} strokeWidth={4} />
              <text x={348} y={271} textAnchor="middle" fill={C.text} fontFamily={T.font} fontWeight={800} fontSize={26}>
                BH 1290 · JABAR
              </text>
            </g>
          )}
        </g>
      ),
    });
  }
}

/** 3D Railway Train running along upper deck (y=6.8..10.3) at position trainZ. */
export function pushTrain(
  nodes: Node[],
  cs: CamSpace,
  env: Env,
  trainZ: number,
  f: number,
  diesel = false,
  headlamp = false,
) {
  const railY = 6.85;
  const cars = [
    { dz: 0, len: 13.5, loco: true },
    { dz: -15.2, len: 13.0, loco: false },
    { dz: -30.0, len: 13.0, loco: false },
    { dz: -44.8, len: 13.0, loco: false },
  ];

  cars.forEach((car, idx) => {
    const z1 = trainZ + car.dz;
    const z0 = z1 - car.len;
    if (z1 < -105 || z0 > 105) return;
    const bodyCol = car.loco ? (diesel ? C.accentSecondary : C.trainBody) : C.trainCream;
    const stripeCol = car.loco ? C.accent : C.trainBody;

    // Bogie undercarriage
    nodes.push(
      box(
        cs,
        { x0: -1.15, x1: 1.15, y0: railY, y1: railY + 0.65, z0: z0 + 0.5, z1: z1 - 0.5, color: C.trussSteel },
        `train-bogie-${idx}`,
        env,
      ),
    );
    // Main carriage body
    nodes.push(
      box(
        cs,
        {
          x0: -1.32,
          x1: 1.32,
          y0: railY + 0.65,
          y1: railY + (car.loco ? 3.55 : 3.35),
          z0,
          z1,
          color: bodyCol,
          win: car.loco ? { rows: 1, cols: 3, color: C.panel } : { rows: 1, cols: 6, color: C.skyTop },
        },
        `train-body-${idx}`,
        env,
      ),
    );
    // Roof cap
    nodes.push(
      box(
        cs,
        { x0: -1.24, x1: 1.24, y0: railY + (car.loco ? 3.55 : 3.35), y1: railY + (car.loco ? 3.85 : 3.62), z0: z0 + 0.1, z1: z1 - 0.1, color: stripeCol },
        `train-roof-${idx}`,
        env,
      ),
    );
    // Headlamp on front of locomotive
    if (car.loco && headlamp) {
      const lp = project(cs, v(0, railY + 2.1, z1 + 0.15));
      if (lp) {
        nodes.push({
          d: depthOf(cs, v(0, railY + 2.1, z1)) - 0.3,
          el: (
            <g key="train-headlamp">
              <circle cx={lp.x} cy={lp.y} r={22 + 4 * Math.sin(f * 0.4)} fill={C.accent} opacity={0.35} />
              <circle cx={lp.x} cy={lp.y} r={9} fill={C.text} stroke={C.accent} strokeWidth={2} />
            </g>
          ),
        });
      }
    }
  });
}

/** Simple 3D motorbike on the wooden lower deck (y=0) aligned with Z. */
export function pushMotorbike(nodes: Node[], cs: CamSpace, env: Env, x: number, z: number, key: string) {
  // Rear and front wheels (dark boxes for stable projection)
  nodes.push(
    box(cs, { x0: x - 0.12, x1: x + 0.12, y0: 0.02, y1: 0.56, z0: z - 0.72, z1: z - 0.22, color: C.panel }, `${key}-rw`, env),
    box(cs, { x0: x - 0.12, x1: x + 0.12, y0: 0.02, y1: 0.56, z0: z + 0.38, z1: z + 0.88, color: C.panel }, `${key}-fw`, env),
    // Body & fuel tank
    box(cs, { x0: x - 0.22, x1: x + 0.22, y0: 0.36, y1: 0.82, z0: z - 0.58, z1: z + 0.52, color: C.motoBody }, `${key}-body`, env),
    // Seat cushion at y=0.76
    box(cs, { x0: x - 0.18, x1: x + 0.18, y0: 0.72, y1: 0.84, z0: z - 0.46, z1: z + 0.05, color: C.woodDark }, `${key}-seat`, env),
    // Handlebar column & headlight
    box(cs, { x0: x - 0.34, x1: x + 0.34, y0: 0.88, y1: 1.02, z0: z + 0.36, z1: z + 0.52, color: C.trussSteelLight }, `${key}-bar`, env),
    box(cs, { x0: x - 0.1, x1: x + 0.1, y0: 0.78, y1: 0.94, z0: z + 0.52, z1: z + 0.64, color: C.accent, glow: true }, `${key}-lamp`, env),
  );
}

/** 3D Cross-Braced Iron Shelf Analogy Table in Set B (x=-12, y=0, z=-18) with source card via affineTo. */
export function pushShelfAnalogyTable(
  nodes: Node[],
  cs: CamSpace,
  env: Env,
  _f: number,
  flowProg: number,
) {
  const cx = -12.0;
  const cz = -18.0;
  const topY = 0.76;
  const hw = 1.05;
  const hd = 0.64;

  // Table legs
  [
    [-hw + 0.1, -hd + 0.1],
    [hw - 0.1, -hd + 0.1],
    [-hw + 0.1, hd - 0.1],
    [hw - 0.1, hd - 0.1],
  ].forEach(([lx, lz], i) => {
    nodes.push(
      box(
        cs,
        { x0: cx + lx - 0.05, x1: cx + lx + 0.05, y0: 0, y1: topY - 0.06, z0: cz + lz - 0.05, z1: cz + lz + 0.05, color: C.woodDark },
        `shelf-leg-${i}`,
        env,
      ),
    );
  });

  // Table top wood slab
  nodes.push(
    box(
      cs,
      { x0: cx - hw, x1: cx + hw, y0: topY - 0.08, y1: topY, z0: cz - hd, z1: cz + hd, color: C.woodDeck, tex: true },
      "shelf-table-top",
      env,
    ),
  );

  // Fabric runner cloth across table top (required fabric surface in Set B)
  const clothQuad = [
    v(cx - 0.94, topY + 0.008, cz + 0.54),
    v(cx + 0.94, topY + 0.008, cz + 0.54),
    v(cx + 0.94, topY + 0.008, cz - 0.54),
    v(cx - 0.94, topY + 0.008, cz - 0.54),
  ];
  const clothPts = polyPts(cs, clothQuad);
  if (clothPts) {
    nodes.push({
      d: depthOf(cs, v(cx, topY, cz)) - 0.02,
      el: (
        <TexOver
          key="shelf-cloth-tex"
          seed={77}
          shape={<polygon points={clothPts} fill={C.clothAccent} stroke={T.outline} strokeWidth={2} />}
          layers={["fabric"]}
          tf={texTf(cs, clothQuad)}
        />
      ),
    });
  }

  // 3D Miniature Cross-Braced Iron Shelf (Rak Besi Bersilang) sitting on the table
  const sx0 = cx - 0.62;
  const sx1 = cx + 0.62;
  const sz0 = cz - 0.22;
  const sz1 = cz + 0.22;
  const sy0 = topY + 0.02;
  const syMid = topY + 0.24;
  const syTop = topY + 0.68;

  const glowCol = flowProg > 0.2 ? C.forceFlow : C.trussSteelLight;
  // 4 vertical shelf posts (representing the 4 bridge piers)
  [
    [sx0, sz0],
    [sx1, sz0],
    [sx0, sz1],
    [sx1, sz1],
  ].forEach(([px, pz], i) => {
    const post = beam3D(cs, v(px, sy0, pz), v(px, syTop, pz), 0.045, glowCol, `mini-post-${i}`, flowProg > 0.2);
    if (post) nodes.push(post);
  });

  // Top heavy deck & lower suspended deck
  nodes.push(
    box(cs, { x0: sx0, x1: sx1, y0: syTop - 0.04, y1: syTop + 0.02, z0: sz0, z1: sz1, color: C.trussSteel }, "mini-top-shelf", env),
    box(cs, { x0: sx0 + 0.06, x1: sx1 - 0.06, y0: syMid - 0.03, y1: syMid + 0.01, z0: sz0 + 0.04, z1: sz1 - 0.04, color: C.woodDeck }, "mini-low-shelf", env),
    // Heavy weight block on top shelf (train load)
    box(cs, { x0: cx - 0.34, x1: cx + 0.34, y0: syTop + 0.02, y1: syTop + 0.24, z0: cz - 0.14, z1: cz + 0.14, color: C.trainBody }, "mini-heavy-load", env),
    // Small light block on bottom shelf (motorbike)
    box(cs, { x0: cx - 0.12, x1: cx + 0.12, y0: syMid + 0.01, y1: syMid + 0.11, z0: cz - 0.08, z1: cz + 0.08, color: C.motoBody }, "mini-light-load", env),
  );

  // Diagonal X cross-braces on front and back faces
  for (const sz of [sz0, sz1]) {
    const mx = (sx0 + sx1) / 2;
    const b1 = beam3D(cs, v(sx0, syTop, sz), v(mx, syMid, sz), 0.032, C.forceFlow, `mini-xb1-${sz}`, true);
    const b2 = beam3D(cs, v(mx, syMid, sz), v(sx1, syTop, sz), 0.032, C.forceFlow, `mini-xb2-${sz}`, true);
    const b3 = beam3D(cs, v(sx0, syMid, sz), v(mx, syTop, sz), 0.032, C.accent, `mini-xb3-${sz}`, true);
    const b4 = beam3D(cs, v(mx, syTop, sz), v(sx1, syMid, sz), 0.032, C.accent, `mini-xb4-${sz}`, true);
    [b1, b2, b3, b4].forEach((n) => n && nodes.push(n));
  }

  // Table label & source card are rendered crisply by S04b worldChip above the 3D shelf model.
}

/** Affine matrix mapping pixel-sized local coordinates (0..pxW, 0..pxH) onto world quad o + U + V without font clamping. */
function cardAffine(cs: CamSpace, o: V3, U: V3, V: V3, pxW: number, pxH: number) {
  return affineTo(
    cs,
    o,
    v(U.x / pxW, U.y / pxW, U.z / pxW),
    v(V.x / pxH, V.y / pxH, V.z / pxH),
  );
}

/** Road sign & heritage plaque at south portal mouth mapped cleanly inside S05a frame via cardAffine. */
export function pushPortalSigns(nodes: Node[], cs: CamSpace, env: Env, pop: number) {
  if (pop <= 0.01) return;

  // Right-side traffic sign post placed at z = -96.5 so it sits cleanly inside S05a framing
  nodes.push(
    box(cs, { x0: 1.48, x1: 1.58, y0: 0, y1: 2.1, z0: -96.56, z1: -96.46, color: C.trussSteel }, "sign-post-2021", env),
  );
  // Sign board facing camera at south (-z) in real pixel space 240x170
  const stf = cardAffine(cs, v(0.76, 2.75, -96.62), v(1.52, 0, 0), v(0, -1.08, 0), 240, 170);
  if (stf) {
    nodes.push({
      d: depthOf(cs, v(1.52, 2.2, -96.62)) - 0.14,
      el: (
        <g key="sign-board-2021" transform={stf} opacity={pop}>
          <rect x={0} y={0} width={240} height={170} rx={14} fill={C.panel} stroke={C.accent} strokeWidth={7} />
          <rect x={16} y={14} width={208} height={44} rx={9} fill={C.accent} />
          <text x={120} y={45} textAnchor="middle" fill={C.panel} fontFamily={T.font} fontWeight={900} fontSize={26}>
            SEJAK 2021
          </text>
          <text x={120} y={100} textAnchor="middle" fill={C.text} fontFamily={T.font} fontWeight={900} fontSize={23}>
            KHUSUS MOTOR
          </text>
          <text x={120} y={138} textAnchor="middle" fill={C.textSecondary} fontFamily={T.font} fontWeight={800} fontSize={21}>
            &amp; PEJALAN KAKI
          </text>
        </g>
      ),
    });
  }

  // Overhead heritage plaque suspended cleanly under portal beam at z = -95.2 in real pixel space 420x124
  const ptf = cardAffine(cs, v(-1.6, 4.78, -95.25), v(3.2, 0, 0), v(0, -0.95, 0), 420, 124);
  if (ptf) {
    nodes.push({
      d: depthOf(cs, v(0, 4.3, -95.25)) - 0.16,
      el: (
        <g key="portal-plaque-130" transform={ptf} opacity={pop}>
          <rect x={0} y={0} width={420} height={124} rx={16} fill={C.panel} stroke={C.accent} strokeWidth={8} />
          <text x={210} y={58} textAnchor="middle" fill={C.accent} fontFamily={T.font} fontWeight={900} fontSize={36}>
            &gt;130 TAHUN AKTIF
          </text>
          <text x={210} y={98} textAnchor="middle" fill={C.text} fontFamily={T.font} fontWeight={800} fontSize={23}>
            JEMBATAN CIRAHONG · 1893
          </text>
        </g>
      ),
    });
  }
}

/** World-projected floating technical ruler line (e.g. 66 m height or 202 m span). */
export function worldRuler(
  cs: CamSpace,
  a: V3,
  b: V3,
  label: string,
  color: string,
  key: string,
  prog: number,
  offsetX = 0,
  offsetY = 0,
): React.ReactNode {
  if (prog <= 0.02) return null;
  const pa = project(cs, a);
  const pb = project(cs, b);
  if (!pa || !pb) return null;
  const x2 = pa.x + (pb.x - pa.x) * prog;
  const y2 = pa.y + (pb.y - pa.y) * prog;
  const mx = (pa.x + x2) / 2 + offsetX;
  const my = (pa.y + y2) / 2 + offsetY;
  const pillW = Math.max(150, label.length * 18 + 38);
  return (
    <g key={key} opacity={Math.min(1, prog * 1.4)}>
      <line x1={pa.x} y1={pa.y} x2={x2} y2={y2} stroke={T.outline} strokeWidth={9} strokeLinecap="round" />
      <line x1={pa.x} y1={pa.y} x2={x2} y2={y2} stroke={color} strokeWidth={5} strokeDasharray="14 8" strokeLinecap="round" />
      <circle cx={pa.x} cy={pa.y} r={8} fill={color} stroke={T.outline} strokeWidth={3} />
      <circle cx={x2} cy={y2} r={8} fill={color} stroke={T.outline} strokeWidth={3} />
      <g transform={`translate(${mx.toFixed(1)} ${my.toFixed(1)})`}>
        <rect x={-pillW / 2} y={-28} width={pillW} height={56} rx={16} fill={C.panel} stroke={color} strokeWidth={3.5} />
        <text x={0} y={10} textAnchor="middle" fill={color} fontFamily={T.font} fontWeight={900} fontSize={30}>
          {label}
        </text>
      </g>
    </g>
  );
}

/** Screen-space small world-anchored callout chip kept clear of top badge and bottom captions. */
export function worldChip(
  cs: CamSpace,
  pt: V3,
  title: string,
  subtitle: string | null,
  accent: string,
  key: string,
  prog: number,
  dx = 0,
  dy = 0,
): React.ReactNode {
  if (prog <= 0.02) return null;
  const p = project(cs, pt);
  if (!p) return null;
  const cx = Math.max(170, Math.min(910, p.x + dx));
  const cy = Math.max(430, Math.min(1140, p.y + dy));
  const w = Math.max(220, title.length * 17 + 44, (subtitle?.length ?? 0) * 12 + 44);
  const h = subtitle ? 80 : 54;
  return (
    <g key={key} opacity={Math.min(1, prog * 1.3)}>
      <line x1={p.x} y1={p.y} x2={cx} y2={cy} stroke={accent} strokeWidth={3} strokeDasharray="8 6" opacity={0.85} />
      <circle cx={p.x} cy={p.y} r={7} fill={accent} stroke={T.outline} strokeWidth={2.5} />
      <g transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${(0.86 + 0.14 * prog).toFixed(3)})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill={C.panel} stroke={accent} strokeWidth={3.5} />
        <text x={0} y={subtitle ? -4 : 10} textAnchor="middle" fill={accent} fontFamily={T.font} fontWeight={900} fontSize={27}>
          {title}
        </text>
        {subtitle && (
          <text x={0} y={24} textAnchor="middle" fill={C.text} fontFamily={T.font} fontWeight={700} fontSize={20}>
            {subtitle}
          </text>
        )}
      </g>
    </g>
  );
}

/** Textured polygon helper pinned to 3D world plane with texTf. */
export function texturedPoly(
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: ("plaster" | "stucco" | "sand" | "wood" | "woodV" | "bark" | "grass" | "grass2" | "patches" | "leaf" | "stone" | "fabric" | "ball" | "slab" | "under")[],
  seed: number,
  key: string,
  stroke = 0,
): Node | null {
  const s = polyPts(cs, pts);
  if (!s) return null;
  const c = pts.reduce((a, p) => v(a.x + p.x / pts.length, a.y + p.y / pts.length, a.z + p.z / pts.length), v(0, 0, 0));
  const d = depthOf(cs, c);
  if (d <= 0.1) return null;
  const shape = <polygon points={s} fill={fill} stroke={stroke ? T.outline : "none"} strokeWidth={stroke} strokeLinejoin="round" />;
  return {
    d,
    el: <TexOver key={key} seed={seed} shape={shape} layers={layers} tf={texTf(cs, pts)} />,
  };
}

/** Simple textured ground polygon helper for background layers. */
export function flatTextured(
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: ("plaster" | "stucco" | "sand" | "wood" | "woodV" | "bark" | "grass" | "grass2" | "patches" | "leaf" | "stone" | "fabric" | "ball" | "slab" | "under")[],
  seed: number,
  key: string,
  stroke = 0,
): React.ReactNode {
  const s = polyPts(cs, pts);
  if (!s) return null;
  const shape = <polygon points={s} fill={fill} stroke={stroke ? T.outline : "none"} strokeWidth={stroke} strokeLinejoin="round" />;
  return <TexOver key={key} seed={seed} shape={shape} layers={layers} tf={texTf(cs, pts)} />;
}

export { flat, flatNode };
