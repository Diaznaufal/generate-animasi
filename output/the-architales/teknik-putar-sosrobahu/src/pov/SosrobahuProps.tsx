import React from "react";
import { Easing, interpolate } from "remotion";
import { TexOver } from "../components/Texture";
import { T, mixHex } from "../theme";
import { affineTo, box, cylinder, flat, flatNode, lightFace, strokeAt, texTf, type Env, type Node } from "./engine";
import { add, depthOf, polyPts, project, scale, v, type CamSpace, type V3 } from "./proj";

const C = T.c;

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

export const smooth = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

/** Rotate point p around vertical Y axis passing through (cx, cz) by rad radians. */
export const rotY =
  (cx: number, cz: number, rad: number) =>
  (p: V3): V3 => {
    const dx = p.x - cx;
    const dz = p.z - cz;
    const c = Math.cos(rad);
    const s = Math.sin(rad);
    return v(cx + dx * c - dz * s, p.y, cz + dx * s + dz * c);
  };

/** Textured flat quad pinned to its 3D world plane with texTf. */
export function texturedQuad(
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: ("plaster" | "stone" | "patches" | "sand" | "wood" | "woodV" | "fabric" | "grass" | "slab")[],
  key: string,
  seed: number,
  stroke = 0,
): React.ReactNode {
  const p = polyPts(cs, pts);
  if (!p) return null;
  const shape = (
    <polygon
      points={p}
      fill={fill}
      stroke={stroke ? T.outline : "none"}
      strokeWidth={stroke}
      strokeLinejoin="round"
    />
  );
  return <TexOver key={key} seed={seed} shape={shape} layers={layers} tf={texTf(cs, pts)} />;
}

/** World-projected compact low grass cluster pinned at ground point p (no downward curtain). */
export function worldGrassTuft(cs: CamSpace, p: V3, hM: number, key: string, color = C.medianGrass): Node | null {
  const base = project(cs, p);
  const top = project(cs, v(p.x, p.y + hM, p.z));
  if (!base || !top) return null;
  const h = Math.max(10, Math.min(82, Math.abs(base.y - top.y)));
  const w = h * 0.95;
  const dark = mixHex(color, C.medianGrassDark, 0.45);
  return {
    d: base.z,
    el: (
      <g key={key} transform={`translate(${base.x.toFixed(1)} ${base.y.toFixed(1)})`}>
        <path
          d={`M${(-w * 0.55).toFixed(1)} 0 Q${(-w * 0.65).toFixed(1)} ${(-h * 0.55).toFixed(1)} ${(-w * 0.35).toFixed(1)} ${(-h * 0.85).toFixed(1)} Q${(-w * 0.15).toFixed(1)} ${(-h * 0.4).toFixed(1)} ${(-w * 0.1).toFixed(1)} 0 Z`}
          fill={dark}
          stroke={T.outline}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <path
          d={`M${(-w * 0.18).toFixed(1)} 0 Q${(-w * 0.05).toFixed(1)} ${(-h * 0.72).toFixed(1)} 0 ${(-h).toFixed(1)} Q${(w * 0.1).toFixed(1)} ${(-h * 0.65).toFixed(1)} ${(w * 0.18).toFixed(1)} 0 Z`}
          fill={color}
          stroke={T.outline}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <path
          d={`M${(w * 0.1).toFixed(1)} 0 Q${(w * 0.25).toFixed(1)} ${(-h * 0.5).toFixed(1)} ${(w * 0.42).toFixed(1)} ${(-h * 0.78).toFixed(1)} Q${(w * 0.58).toFixed(1)} ${(-h * 0.42).toFixed(1)} ${(w * 0.52).toFixed(1)} 0 Z`}
          fill={dark}
          stroke={T.outline}
          strokeWidth={2}
          strokeLinejoin="round"
        />
      </g>
    ),
  };
}

/** A clean untextured world-mapped panel/sign via affineTo (never textured, lies flat on its 3D surface). */
export function worldCard(
  cs: CamSpace,
  o: V3,
  U: V3,
  V: V3,
  key: string,
  content: React.ReactNode,
  depthBias = 0,
): Node | null {
  const tf = affineTo(cs, o, U, V);
  if (!tf) return null;
  const center = add(o, add(scale(U, 0.5), scale(V, 0.5)));
  return {
    d: depthOf(cs, center) + depthBias,
    el: (
      <g key={key} transform={tf}>
        {content}
      </g>
    ),
  };
}

/** Stylized 3D car driving along Z on Jalan Ahmad Yani. */
export function pushCar(
  nodes: Node[],
  cs: CamSpace,
  env: Env,
  x: number,
  z: number,
  color: string,
  key: string,
  headingZ: 1 | -1 = 1,
  braking = false,
  nightLights = false,
) {
  const y0 = 0.22;
  // Lower body
  nodes.push(
    box(cs, { x0: x - 0.92, x1: x + 0.92, y0, y1: y0 + 0.78, z0: z - 2.0, z1: z + 2.0, color, line: 0.75 }, `${key}-b`, env),
  );
  // Cabin
  nodes.push(
    box(
      cs,
      {
        x0: x - 0.78,
        x1: x + 0.78,
        y0: y0 + 0.78,
        y1: y0 + 1.42,
        z0: z - 1.05,
        z1: z + 0.95,
        color: mixHex(color, C.text, 0.22),
        line: 0.7,
      },
      `${key}-c`,
      env,
    ),
  );
  // Wheels
  for (const [wx, wz, wi] of [
    [x - 0.85, z - 1.25, 0],
    [x + 0.85, z - 1.25, 1],
    [x - 0.85, z + 1.25, 2],
    [x + 0.85, z + 1.25, 3],
  ] as const) {
    nodes.push(
      box(cs, { x0: wx - 0.16, x1: wx + 0.16, y0: 0.02, y1: 0.56, z0: wz - 0.34, z1: wz + 0.34, color: C.rubberSeal, line: 0.5 }, `${key}-w${wi}`, env),
    );
  }
  // Headlights / Taillights
  const rearZ = headingZ === 1 ? z - 2.04 : z + 2.04;
  const frontZ = headingZ === 1 ? z + 2.04 : z - 2.04;
  if (braking || nightLights) {
    const tailCol = braking ? C.taillightRed : mixHex(C.taillightRed, C.accentSecondary, 0.3);
    nodes.push(
      box(cs, { x0: x - 0.78, x1: x - 0.38, y0: y0 + 0.32, y1: y0 + 0.56, z0: rearZ - 0.04, z1: rearZ + 0.04, color: tailCol, glow: true, line: 0.4 }, `${key}-tl`, env),
    );
    nodes.push(
      box(cs, { x0: x + 0.38, x1: x + 0.78, y0: y0 + 0.32, y1: y0 + 0.56, z0: rearZ - 0.04, z1: rearZ + 0.04, color: tailCol, glow: true, line: 0.4 }, `${key}-tr`, env),
    );
  }
  if (nightLights) {
    nodes.push(
      box(cs, { x0: x - 0.76, x1: x - 0.36, y0: y0 + 0.32, y1: y0 + 0.56, z0: frontZ - 0.04, z1: frontZ + 0.04, color: C.headlightGlow, glow: true, line: 0.4 }, `${key}-hl`, env),
    );
    nodes.push(
      box(cs, { x0: x + 0.36, x1: x + 0.76, y0: y0 + 0.32, y1: y0 + 0.56, z0: frontZ - 0.04, z1: frontZ + 0.04, color: C.headlightGlow, glow: true, line: 0.4 }, `${key}-hr`, env),
    );
  }
}

/** Stylized 3D container truck heading toward Pelabuhan Tanjung Priok. */
export function pushTruck(
  nodes: Node[],
  cs: CamSpace,
  env: Env,
  x: number,
  z: number,
  containerColor: string,
  key: string,
  braking = false,
) {
  // Cargo container
  nodes.push(
    box(cs, { x0: x - 1.2, x1: x + 1.2, y0: 0.7, y1: 3.1, z0: z - 3.6, z1: z + 2.2, color: containerColor, line: 0.85 }, `${key}-box`, env),
  );
  // Cab
  nodes.push(
    box(cs, { x0: x - 1.12, x1: x + 1.12, y0: 0.55, y1: 2.65, z0: z + 2.35, z1: z + 4.3, color: C.truckCab, line: 0.85 }, `${key}-cab`, env),
  );
  // Windshield band
  nodes.push(
    box(cs, { x0: x - 1.0, x1: x + 1.0, y0: 1.65, y1: 2.38, z0: z + 4.28, z1: z + 4.34, color: C.forcePressure, line: 0.4 }, `${key}-win`, env),
  );
  // Chassis
  nodes.push(
    box(cs, { x0: x - 1.05, x1: x + 1.05, y0: 0.32, y1: 0.7, z0: z - 3.5, z1: z + 4.1, color: C.asphaltDark, line: 0.5 }, `${key}-ch`, env),
  );
  if (braking) {
    nodes.push(
      box(cs, { x0: x - 1.05, x1: x - 0.5, y0: 0.45, y1: 0.78, z0: z - 3.66, z1: z - 3.56, color: C.taillightRed, glow: true, line: 0.4 }, `${key}-bl`, env),
    );
    nodes.push(
      box(cs, { x0: x + 0.5, x1: x + 1.05, y0: 0.45, y1: 0.78, z0: z - 3.66, z1: z - 3.56, color: C.taillightRed, glow: true, line: 0.4 }, `${key}-br`, env),
    );
  }
}

/** Wooden tool crate + fabric safety pennant (satisfies wood + fabric textured surfaces on corridor sets). */
export function pushSidewalkSiteProps(
  nodes: Node[],
  cs: CamSpace,
  env: Env,
  xCrate: number,
  zCrate: number,
  absFrame: number,
  key: string,
) {
  // Wooden tool crate with explicit wood TexOver on visible faces
  const y0 = 0.25;
  const y1 = 0.96;
  const crateFaces: { pts: V3[]; n: V3; id: string }[] = [
    { pts: [v(xCrate - 0.65, y0, zCrate - 0.48), v(xCrate + 0.65, y0, zCrate - 0.48), v(xCrate + 0.65, y1, zCrate - 0.48), v(xCrate - 0.65, y1, zCrate - 0.48)], n: v(0, 0, -1), id: "nz" },
    { pts: [v(xCrate + 0.65, y0, zCrate - 0.48), v(xCrate + 0.65, y0, zCrate + 0.48), v(xCrate + 0.65, y1, zCrate + 0.48), v(xCrate + 0.65, y1, zCrate - 0.48)], n: v(1, 0, 0), id: "px" },
    { pts: [v(xCrate - 0.65, y0, zCrate + 0.48), v(xCrate - 0.65, y0, zCrate - 0.48), v(xCrate - 0.65, y1, zCrate - 0.48), v(xCrate - 0.65, y1, zCrate + 0.48)], n: v(-1, 0, 0), id: "nx" },
    { pts: [v(xCrate - 0.65, y1, zCrate - 0.48), v(xCrate + 0.65, y1, zCrate - 0.48), v(xCrate + 0.65, y1, zCrate + 0.48), v(xCrate - 0.65, y1, zCrate + 0.48)], n: v(0, 1, 0), id: "top" },
  ];
  const dCrate = depthOf(cs, v(xCrate, (y0 + y1) / 2, zCrate));
  const sw = strokeAt(cs, dCrate, T.strokeEnv);
  nodes.push({
    d: dCrate,
    el: (
      <g key={`${key}-crate`}>
        {crateFaces.map((f, idx) =>
          texturedQuad(cs, f.pts, lightFace(C.woodDesk, f.n, env), ["wood"], `${key}-cf${idx}`, 31 + idx, sw),
        )}
      </g>
    ),
  });

  // Safety pennant pole + swaying fabric cloth flag
  const px = xCrate - 1.3;
  const pz = zCrate + 1.6;
  const pole = cylinder(cs, env, v(px, 0, pz), 0.06, 0.25, 3.1, C.ironDiscLight, `${key}-pole`, { seg: 8, line: 0.6 });
  if (pole) nodes.push(pole);
  const sway = Math.sin(absFrame * 0.14) * 0.18;
  const flagPts = [
    v(px + 0.06, 2.95, pz),
    v(px + 1.15, 2.75 + sway * 0.4, pz + sway),
    v(px + 1.12, 2.25 + sway * 0.4, pz + sway * 1.1),
    v(px + 0.06, 2.38, pz),
  ];
  const dFlag = depthOf(cs, v(px + 0.5, 2.6, pz));
  nodes.push({
    d: dFlag,
    el: <g key={`${key}-flag`}>{texturedQuad(cs, flagPts, C.clothAccent, ["fabric"], `${key}-flg`, 47, strokeAt(cs, dFlag, 2.4))}</g>,
  });
}

/**
 * Hero Sosrobahu median concrete pier + LPBH 80cm steel discs + 22m rotating concrete pier head.
 * `angleDeg = 0` means cast parallel along Z; `angleDeg = 90` means rotated transverse across X!
 */
export function pushSosrobahuPier(
  nodes: Node[],
  cs: CamSpace,
  env: Env,
  cx: number,
  cz: number,
  angleDeg: number,
  key: string,
  o: { oilGlowAmt?: number; showArc?: boolean; showDims?: boolean; highlightDisc?: boolean } = {},
) {
  const rad = (angleDeg * Math.PI) / 180;
  const xf = rotY(cx, cz, rad);

  // Pedestal base on median
  nodes.push(
    box(cs, { x0: cx - 1.55, x1: cx + 1.55, y0: 0.22, y1: 1.1, z0: cz - 1.55, z1: cz + 1.55, color: C.concreteDark, tex: true, line: 0.9 }, `${key}-base`, env),
  );
  // Main concrete column (textured plaster + stone via box tex)
  nodes.push(
    box(cs, { x0: cx - 1.25, x1: cx + 1.25, y0: 1.1, y1: 6.45, z0: cz - 1.25, z1: cz + 1.25, color: C.concreteMid, tex: true, line: 0.95 }, `${key}-col`, env),
  );

  // LPBH 80cm cast-iron discs (lower & upper disc + oil seam glow)
  const discR = o.highlightDisc ? 1.18 : 0.95;
  const dBot = cylinder(cs, env, v(cx, 0, cz), discR, 6.45, 6.68, C.ironDiscMid, `${key}-db`, { top: C.ironDiscLight, seg: 16, line: 0.85 });
  if (dBot) nodes.push(dBot);
  if ((o.oilGlowAmt ?? 0) > 0.05) {
    const oilRim = cylinder(cs, env, v(cx, 0, cz), discR * 1.03, 6.66, 6.79, C.oilGlow, `${key}-oil`, {
      top: C.hydraulicOil,
      seg: 16,
      line: 0.5,
      glow: true,
    });
    if (oilRim) nodes.push(oilRim);
  }
  const dTop = cylinder(cs, env, v(cx, 0, cz), discR, 6.76, 6.98, C.ironDiscLight, `${key}-dt`, { top: C.ironDiscLight, seg: 16, line: 0.85 });
  if (dTop) nodes.push(dTop);

  // 22-meter concrete pier head (length along Z when angleDeg=0, along X when angleDeg=90)
  // Tapered underside corbels + main top beam
  const halfLen = 10.6;
  const halfW = 1.55;
  // Center hub block
  nodes.push(
    box(cs, { x0: cx - halfW, x1: cx + halfW, y0: 6.98, y1: 8.85, z0: cz - 2.8, z1: cz + 2.8, color: C.concreteLight, tex: true, xf, line: 1.0 }, `${key}-hub`, env),
  );
  // Left/front cantilever wing (along -Z in local coords)
  nodes.push(
    box(cs, { x0: cx - halfW * 0.94, x1: cx + halfW * 0.94, y0: 7.42, y1: 8.85, z0: cz - halfLen, z1: cz - 2.8, color: C.concreteLight, tex: true, xf, line: 0.95 }, `${key}-w1`, env),
  );
  // Right/back cantilever wing (along +Z in local coords)
  nodes.push(
    box(cs, { x0: cx - halfW * 0.94, x1: cx + halfW * 0.94, y0: 7.42, y1: 8.85, z0: cz + 2.8, z1: cz + halfLen, color: C.concreteLight, tex: true, xf, line: 0.95 }, `${key}-w2`, env),
  );
  // Side accent chamfer strip for crisp readability against sky
  nodes.push(
    box(cs, { x0: cx - halfW * 1.02, x1: cx + halfW * 1.02, y0: 8.68, y1: 8.98, z0: cz - halfLen, z1: cz + halfLen, color: C.concreteMid, xf, line: 0.7 }, `${key}-cap`, env),
  );

  // Optional glowing 90-degree rotation arc at pier-head level
  if (o.showArc) {
    const segs = 14;
    const rArc = 8.4;
    const arcPts: V3[] = [];
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * rad;
      arcPts.push(v(cx - Math.sin(a) * rArc, 8.95, cz + Math.cos(a) * rArc));
    }
    const projArc = arcPts.map((pt) => project(cs, pt)).filter((pt): pt is { x: number; y: number; z: number } => Boolean(pt));
    if (projArc.length >= 2) {
      const dStr = projArc.map((p, idx) => `${idx === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
      const endPt = projArc[projArc.length - 1];
      nodes.push({
        d: depthOf(cs, v(cx, 8.95, cz)) - 2,
        el: (
          <g key={`${key}-arc`}>
            <path d={dStr} fill="none" stroke={C.forceRotation} strokeWidth={8} strokeLinecap="round" strokeDasharray="16 10" opacity={0.95} />
            <circle cx={endPt.x} cy={endPt.y} r={11} fill={C.forceRotation} stroke={T.outline} strokeWidth={3} />
          </g>
        ),
      });
    }
  }
}

/** World-mapped plaque card drawn in crisp 260x88 coordinates (scaled into unit quad so text never stretches or overflows). */
export function plaqueCard(
  title: string,
  subtitle: string,
  o: { accent?: string; bg?: string; titleSize?: number; subSize?: number; w?: number; h?: number } = {},
) {
  const bg = o.bg ?? C.panel;
  const accent = o.accent ?? C.accent;
  const Wc = o.w ?? 260;
  const Hc = o.h ?? 88;
  const tSize = o.titleSize ? (o.titleSize <= 1 ? Math.round(o.titleSize * 96) : o.titleSize) : 21;
  const sSize = o.subSize ? (o.subSize <= 1 ? Math.round(o.subSize * 96) : o.subSize) : 13;
  return (
    <g transform={`scale(${(1 / Wc).toFixed(6)} ${(1 / Hc).toFixed(6)})`}>
      <rect x={0} y={0} width={Wc} height={Hc} rx={10} fill={bg} stroke={accent} strokeWidth={4} />
      <rect x={6} y={6} width={Wc - 12} height={14} rx={4} fill={accent} opacity={0.22} />
      <text
        x={Wc / 2}
        y={subtitle ? Hc * 0.50 : Hc * 0.62}
        textAnchor="middle"
        fontFamily={T.font}
        fontWeight={900}
        fontSize={tSize}
        fill={accent}
      >
        {title}
      </text>
      {subtitle ? (
        <text
          x={Wc / 2}
          y={Hc * 0.80}
          textAnchor="middle"
          fontFamily={T.fontBody}
          fontWeight={700}
          fontSize={sSize}
          fill={C.text}
        >
          {subtitle}
        </text>
      ) : null}
    </g>
  );
}

/** Flat tabletop Jakarta Timur–Tanjung Priok map via affineTo (S02a). */
export function jakartaMapArt(pinPulse: number) {
  return (
    <g>
      <rect x={0} y={0} width={1} height={1} rx={0.03} fill={C.mapPaper} stroke={T.outline} strokeWidth={0.018} />
      {/* Jakarta Bay water at north (top) */}
      <path d="M0 0 L1 0 L1 0.24 Q0.72 0.29 0.48 0.22 Q0.24 0.17 0 0.26 Z" fill={C.mapWater} stroke={T.outline} strokeWidth={0.008} />
      <text x={0.5} y={0.13} textAnchor="middle" fontFamily={T.fontBody} fontWeight={700} fontSize={0.048} fill={C.text}>
        TELUK JAKARTA · TG. PRIOK
      </text>
      {/* Subtle map grid */}
      {[0.25, 0.5, 0.75].map((g) => (
        <React.Fragment key={g}>
          <line x1={g} y1={0.24} x2={g} y2={1} stroke={T.outline} strokeWidth={0.003} opacity={0.18} />
          <line x1={0} y1={g} x2={1} y2={g} stroke={T.outline} strokeWidth={0.003} opacity={0.18} />
        </React.Fragment>
      ))}
      {/* Corridor line Cawang -> Ahmad Yani -> Tanjung Priok */}
      <path
        d="M0.42 0.88 C0.44 0.72 0.48 0.56 0.49 0.42 C0.50 0.34 0.53 0.28 0.56 0.22"
        fill="none"
        stroke={C.accentSecondary}
        strokeWidth={0.032}
        strokeLinecap="round"
      />
      <path
        d="M0.42 0.88 C0.44 0.72 0.48 0.56 0.49 0.42 C0.50 0.34 0.53 0.28 0.56 0.22"
        fill="none"
        stroke={C.accent}
        strokeWidth={0.012}
        strokeDasharray="0.03 0.025"
      />
      {/* Cawang node */}
      <circle cx={0.42} cy={0.88} r={0.026} fill={C.panel} stroke={C.accent} strokeWidth={0.01} />
      <text x={0.47} y={0.91} fontFamily={T.fontBody} fontWeight={800} fontSize={0.045} fill={C.panel}>
        Cawang
      </text>
      {/* Tanjung Priok port node */}
      <circle cx={0.56} cy={0.22} r={0.028} fill={C.tollGreen} stroke={C.text} strokeWidth={0.01} />
      {/* Animated pin on Jalan Ahmad Yani, Jakarta Timur */}
      <circle cx={0.49} cy={0.52} r={0.045 + pinPulse * 0.065} fill="none" stroke={C.barrierRed} strokeWidth={0.012} opacity={1 - pinPulse * 0.8} />
      <circle cx={0.49} cy={0.52} r={0.036} fill={C.barrierRed} stroke={C.text} strokeWidth={0.012} />
      {/* Pin label box */}
      <rect x={0.55} y={0.43} width={0.42} height={0.18} rx={0.025} fill={C.panel} stroke={C.accent} strokeWidth={0.01} />
      <text x={0.76} y={0.505} textAnchor="middle" fontFamily={T.font} fontWeight={900} fontSize={0.042} fill={C.accent}>
        Jl. Ahmad Yani
      </text>
      <text x={0.76} y={0.575} textAnchor="middle" fontFamily={T.fontBody} fontWeight={700} fontSize={0.037} fill={C.text}>
        Jakarta Timur
      </text>
    </g>
  );
}

/** Analog hydraulic pressure gauge dial (`78 kg/cm²`) mapped via affineTo (S04c). */
export function pressureGaugeArt(pressureVal: number) {
  const pct = clamp01(pressureVal / 100);
  const startDeg = -135;
  const endDeg = 135;
  const deg = startDeg + pct * (endDeg - startDeg);
  const rad = ((deg - 90) * Math.PI) / 180;
  const nx = 0.5 + Math.cos(rad) * 0.28;
  const ny = 0.45 + Math.sin(rad) * 0.28;
  const hit78 = pressureVal >= 76;
  return (
    <g>
      <rect x={0} y={0} width={1} height={1} rx={0.08} fill={C.panel} stroke={hit78 ? C.oilGlow : C.forcePressure} strokeWidth={0.032} />
      {/* Dial circle */}
      <circle cx={0.5} cy={0.45} r={0.34} fill={C.gaugeFace} stroke={T.outline} strokeWidth={0.025} />
      {/* Scale ticks */}
      {[0, 0.25, 0.5, 0.78, 1].map((tVal, i) => {
        const td = ((startDeg + tVal * 270 - 90) * Math.PI) / 180;
        const x1 = 0.5 + Math.cos(td) * 0.25;
        const y1 = 0.45 + Math.sin(td) * 0.25;
        const x2 = 0.5 + Math.cos(td) * 0.32;
        const y2 = 0.45 + Math.sin(td) * 0.32;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={tVal === 0.78 ? C.gaugeNeedle : T.outline}
            strokeWidth={tVal === 0.78 ? 0.024 : 0.014}
          />
        );
      })}
      {/* Needle */}
      <line x1={0.5} y1={0.45} x2={nx} y2={ny} stroke={C.gaugeNeedle} strokeWidth={0.028} strokeLinecap="round" />
      <circle cx={0.5} cy={0.45} r={0.045} fill={T.outline} />
      {/* Digital readout */}
      <text x={0.5} y={0.89} textAnchor="middle" fontFamily={T.font} fontWeight={900} fontSize={0.14} fill={hit78 ? C.oilGlow : C.text}>
        {`${Math.round(pressureVal)} kg/cm²`}
      </text>
    </g>
  );
}

/** Simple 3D flat-node arrow on a plane or standing in space. */
export function pushWorldArrow(
  nodes: Node[],
  cs: CamSpace,
  from: V3,
  to: V3,
  color: string,
  key: string,
  widthPx = 9,
) {
  const a = project(cs, from);
  const b = project(cs, to);
  if (!a || !b) return;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const l = Math.hypot(dx, dy);
  if (l < 6) return;
  const ux = dx / l;
  const uy = dy / l;
  const px = -uy;
  const py = ux;
  const head = Math.min(24, l * 0.35);
  const tip = `${b.x.toFixed(1)},${b.y.toFixed(1)} ${(b.x - ux * head + px * head * 0.55).toFixed(1)},${(b.y - uy * head + py * head * 0.55).toFixed(1)} ${(b.x - ux * head - px * head * 0.55).toFixed(1)},${(b.y - uy * head - py * head * 0.55).toFixed(1)}`;
  nodes.push({
    d: (a.z + b.z) * 0.5 - 0.8,
    el: (
      <g key={key}>
        <line x1={a.x} y1={a.y} x2={b.x - ux * head * 0.6} y2={b.y - uy * head * 0.6} stroke={T.outline} strokeWidth={widthPx + 4} strokeLinecap="round" />
        <line x1={a.x} y1={a.y} x2={b.x - ux * head * 0.6} y2={b.y - uy * head * 0.6} stroke={color} strokeWidth={widthPx} strokeLinecap="round" />
        <polygon points={tip} fill={color} stroke={T.outline} strokeWidth={2.5} strokeLinejoin="round" />
      </g>
    ),
  });
}

/** Reusable corridor ground plane: asphalt, lane markings, median grass & textured sidewalks. */
export function buildCorridorGround(
  ground: React.ReactNode[],
  cs: CamSpace,
  env: Env,
  o: { zMin?: number; zMax?: number; night?: boolean; keyPrefix: string },
) {
  const z0 = o.zMin ?? -42;
  const z1 = o.zMax ?? 66;
  const asphaltCol = o.night ? mixHex(C.asphaltDark, C.panelNight, 0.35) : C.asphaltDark;
  const sidewalkCol = o.night ? mixHex(C.concreteMid, C.panelNight, 0.45) : C.concreteLight;
  const medianCol = o.night ? mixHex(C.medianGrassDark, C.panelNight, 0.4) : C.medianGrass;

  // Main asphalt roadbed (textured with patches + sand)
  ground.push(
    texturedQuad(
      cs,
      [v(-11.5, 0, z0), v(11.5, 0, z0), v(11.5, 0, z1), v(-11.5, 0, z1)],
      asphaltCol,
      ["patches", "sand"],
      `${o.keyPrefix}-road`,
      11,
      0,
    ),
  );
  // Left & right wide sidewalks (textured patches, wide enough for sweeping golden pull-back)
  ground.push(
    texturedQuad(
      cs,
      [v(-44, 0.25, z0), v(-11.5, 0.25, z0), v(-11.5, 0.25, z1), v(-44, 0.25, z1)],
      sidewalkCol,
      ["patches"],
      `${o.keyPrefix}-swl`,
      13,
      2,
    ),
  );
  ground.push(
    texturedQuad(
      cs,
      [v(11.5, 0.25, z0), v(44, 0.25, z0), v(44, 0.25, z1), v(11.5, 0.25, z1)],
      sidewalkCol,
      ["patches"],
      `${o.keyPrefix}-swr`,
      15,
      2,
    ),
  );
  // Curb accents
  ground.push(flat(cs, [v(-11.5, 0.25, z0), v(-11.15, 0.25, z0), v(-11.15, 0.25, z1), v(-11.5, 0.25, z1)], C.curbYellow, `${o.keyPrefix}-cl`));
  ground.push(flat(cs, [v(11.15, 0.25, z0), v(11.5, 0.25, z0), v(11.5, 0.25, z1), v(11.15, 0.25, z1)], C.curbYellow, `${o.keyPrefix}-cr`));

  // Center median island (grass textured)
  ground.push(
    texturedQuad(
      cs,
      [v(-1.7, 0.24, z0), v(1.7, 0.24, z0), v(1.7, 0.24, z1), v(-1.7, 0.24, z1)],
      medianCol,
      ["grass"],
      `${o.keyPrefix}-med`,
      19,
      2,
    ),
  );

  // Dashed white lane lines on both sides
  for (let z = z0 + 2; z < z1 - 4; z += 7.5) {
    for (const lx of [-6.6, 6.6]) {
      ground.push(
        flat(cs, [v(lx - 0.14, 0.03, z), v(lx + 0.14, 0.03, z), v(lx + 0.14, 0.03, z + 3.6), v(lx - 0.14, 0.03, z + 3.6)], C.roadLine, `${o.keyPrefix}-ln${lx}-${z}`, 0, o.night ? 0.7 : 0.9),
      );
    }
  }
  void env;
}

/** Distant Jakarta shophouses & skyline silhouettes framing the corridor horizon. */
export function pushJakartaSkyline(nodes: Node[], cs: CamSpace, env: Env, keyPrefix: string, night = false) {
  const bldgs = [
    { x0: -26, x1: -14, y1: 12, z0: 46, z1: 58, c: C.concreteMid },
    { x0: -18, x1: -9, y1: 19, z0: 58, z1: 66, c: C.rebarSteel },
    { x0: 14, x1: 26, y1: 13.5, z0: 44, z1: 56, c: C.concreteLight },
    { x0: 9, x1: 20, y1: 22, z0: 56, z1: 66, c: C.ironDiscMid },
    { x0: -7, x1: 7, y1: 16, z0: 62, z1: 70, c: C.ironDiscLight },
  ];
  bldgs.forEach((b, i) => {
    nodes.push(
      box(
        cs,
        {
          x0: b.x0,
          x1: b.x1,
          y0: 0,
          y1: b.y1,
          z0: b.z0,
          z1: b.z1,
          color: night ? mixHex(b.c, C.panelNight, 0.55) : b.c,
          win: { rows: 4, cols: 3, color: night ? C.headlightGlow : C.skyTop },
          line: 0.6,
        },
        `${keyPrefix}-bg${i}`,
        env,
      ),
    );
  });
}

export function pushFlatNode(nodes: Node[], cs: CamSpace, pts: V3[], fill: string, key: string, stroke = 0, opacity = 1) {
  const n = flatNode(cs, pts, fill, key, stroke, opacity);
  if (n) nodes.push(n);
}
