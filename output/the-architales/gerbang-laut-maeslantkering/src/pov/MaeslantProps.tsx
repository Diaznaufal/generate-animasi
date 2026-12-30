import React from "react";
import { TexOver } from "../components/Texture";
import { T, mixHex } from "../theme";
import {
  affineTo,
  box,
  cylinder,
  feetShadow,
  flatNode,
  lightFace,
  sprite,
  strokeAt,
  texTf,
  type Env,
  type Node,
} from "./engine";
import { figure } from "./person";
import { add, depthOf, norm, polyPts, project, scale, v, type CamSpace, type Facing, type V3 } from "./proj";

type TexLayers = React.ComponentProps<typeof TexOver>["layers"];

const C = T.c;

/** Textured 3D world polygon with texture coordinates pinned to the plane via texTf. */
export function texturedQuad(
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: TexLayers,
  seed: number,
  key: string,
  stroke = 0,
  opacity = 1,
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
      opacity={opacity}
    />
  );
  return <TexOver key={key} seed={seed} shape={shape} layers={layers} tf={texTf(cs, pts)} />;
}

/** Sortable textured 3D quad node. */
export function texturedQuadNode(
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: TexLayers,
  seed: number,
  key: string,
  stroke = 0,
  opacity = 1,
): Node | null {
  const el = texturedQuad(cs, pts, fill, layers, seed, key, stroke, opacity);
  if (!el) return null;
  const center = pts.reduce((a, p) => add(a, scale(p, 1 / pts.length)), v(0, 0, 0));
  return { d: depthOf(cs, center), el };
}

/** Textured 3D wooden crate / table block with explicit wood grain pinned to each visible face. */
export function woodTableNodes(
  cs: CamSpace,
  env: Env,
  cx: number,
  cz: number,
  w: number,
  d: number,
  topY: number,
  clothColor: string,
  key: string,
): Node[] {
  const nodes: Node[] = [];
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  const z0 = cz - d / 2;
  const z1 = cz + d / 2;
  const thick = 0.08;
  // Legs (biased behind the tabletop slab in painter order)
  const legW = 0.07;
  const legs = [
    [x0 + 0.08, z0 + 0.08],
    [x1 - 0.08 - legW, z0 + 0.08],
    [x0 + 0.08, z1 - 0.08 - legW],
    [x1 - 0.08 - legW, z1 - 0.08 - legW],
  ];
  legs.forEach(([lx, lz], idx) => {
    const legNode = box(
      cs,
      { x0: lx, x1: lx + legW, y0: 0, y1: topY - thick, z0: lz, z1: lz + legW, color: C.woodDark },
      `${key}-leg-${idx}`,
      env,
    );
    nodes.push({ ...legNode, d: legNode.d + 0.45 });
  });
  // Tabletop box
  const slabNode = box(
    cs,
    { x0, x1, y0: topY - thick, y1: topY, z0, z1, color: C.woodDesk },
    `${key}-slab`,
    env,
  );
  nodes.push({ ...slabNode, d: slabNode.d - 0.05 });
  // Textured wood top surface pinned with texTf (layered cleanly over slab and legs)
  const topPts = [v(x0, topY + 0.004, z0), v(x1, topY + 0.004, z0), v(x1, topY + 0.004, z1), v(x0, topY + 0.004, z1)];
  const topTex = texturedQuadNode(cs, topPts, lightFace(C.woodDesk, v(0, 1, 0), env), ["wood"], 31, `${key}-woodtop`, 1.4);
  if (topTex) nodes.push({ ...topTex, d: slabNode.d - 0.12 });

  // Draped fabric cloth runner along the right edge of the table (fulfills required fabric surface)
  const rx0 = x1 - 0.42;
  const rx1 = x1 - 0.04;
  const clothTop = [v(rx0, topY + 0.008, z0 + 0.03), v(rx1, topY + 0.008, z0 + 0.03), v(rx1, topY + 0.008, z1 - 0.03), v(rx0, topY + 0.008, z1 - 0.03)];
  const clothNode = texturedQuadNode(cs, clothTop, clothColor, ["fabric"], 47, `${key}-cloth-top`, 1.2);
  if (clothNode) nodes.push({ ...clothNode, d: slabNode.d - 0.16 });

  const clothDrop = [
    v(rx0, topY + 0.006, z0 + 0.02),
    v(rx1, topY + 0.006, z0 + 0.02),
    v(rx1, topY - 0.24, z0 + 0.02),
    v(rx0, topY - 0.24, z0 + 0.02),
  ];
  const clothDropNode = texturedQuadNode(cs, clothDrop, mixHex(clothColor, T.outline, 0.16), ["fabric"], 53, `${key}-cloth-drop`, 1.2);
  if (clothDropNode) nodes.push({ ...clothDropNode, d: slabNode.d - 0.14 });

  return nodes;
}

/** Untextured flat card/plaque mapped onto a 3D world quad via affineTo. */
export function affineSurfaceNode(
  cs: CamSpace,
  o: V3,
  U: V3,
  V: V3,
  key: string,
  renderUnit: () => React.ReactNode,
  depthBias = 0,
): Node | null {
  const tf = affineTo(cs, o, U, V);
  if (!tf) return null;
  const mid = add(o, add(scale(U, 0.5), scale(V, 0.5)));
  return {
    d: depthOf(cs, mid) + depthBias,
    el: (
      <g key={key} transform={tf}>
        {renderUnit()}
      </g>
    ),
  };
}

/** Clean untextured world sign card mapped in 3D space via affineTo (240x86 view so Indonesian titles never clip). */
export function worldPlaque(
  cs: CamSpace,
  o: V3,
  U: V3,
  V: V3,
  title: string,
  subtitle: string | undefined,
  accent: string,
  key: string,
  panelFill = C.panel,
  depthBias = -0.25,
): Node | null {
  const titleSize = title.length > 24 ? 13.2 : title.length > 18 ? 15.2 : 17.5;
  const subSize = subtitle && subtitle.length > 26 ? 10.6 : 12.2;
  return affineSurfaceNode(
    cs,
    o,
    U,
    V,
    key,
    () => (
      <g transform="scale(0.004167 0.011628)">
        <rect x={0} y={0} width={240} height={86} rx={12} fill={panelFill} stroke={accent} strokeWidth={4.5} />
        <rect x={9} y={12} width={7} height={62} rx={3.5} fill={accent} />
        <text
          x={25}
          y={subtitle ? 39 : 51}
          fill={C.text}
          fontFamily={T.font}
          fontWeight={800}
          fontSize={titleSize}
        >
          {title}
        </text>
        {subtitle ? (
          <text x={25} y={65} fill={accent} fontFamily={T.fontBody} fontWeight={700} fontSize={subSize}>
            {subtitle}
          </text>
        ) : null}
      </g>
    ),
    depthBias,
  );
}

/** Modern port technician (Kit.tsx Person rig via figure()) with yellow safety vest and hard hat. */
export function portTechnician(
  cs: CamSpace,
  env: Env,
  pos: V3,
  face: Facing,
  wasFace: Facing | undefined,
  frame: number,
  key: string,
  opts: { pointArm?: { x: number; y: number }; lean?: number } = {},
): { shadow: React.ReactNode; node: Node | null } {
  const shadow = feetShadow(cs, env, pos, `${key}-sh`, 1.3);
  const breathe = Math.sin(frame * 0.1) * 1.4;
  const node = figure(
    cs,
    pos,
    face,
    {
      kind: "kamu",
      lean: (opts.lean ?? 0) + breathe * 0.25,
      handR: opts.pointArm,
    },
    key,
    (x, y, s) => (
      // Safety hard hat anchored cleanly over RIG.head (-566, headR 58)
      <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)})`}>
        <path
          d="M -62 -578 C -62 -636 62 -636 62 -578 Z"
          fill={C.safetyYellow}
          stroke={T.outline}
          strokeWidth={5.2}
          strokeLinejoin="round"
        />
        <rect
          x={-72}
          y={-582}
          width={144}
          height={15}
          rx={7.5}
          fill={C.safetyYellow}
          stroke={T.outline}
          strokeWidth={4.5}
        />
      </g>
    ),
    1,
    wasFace,
  );
  return { shadow, node };
}

/** Animated harbor fabric windsock pole (fulfills fabric surface in canal sets). */
export function harborWindsockNodes(cs: CamSpace, env: Env, base: V3, frame: number, key: string): Node[] {
  const out: Node[] = [];
  const poleH = 4.6;
  const pole = cylinder(cs, env, base, 0.08, base.y, base.y + poleH, C.gateSteelMid, `${key}-pole`, { seg: 10 });
  if (pole) out.push(pole);

  const sway = Math.sin(frame * 0.16) * 0.35;
  const flutter = Math.cos(frame * 0.24) * 0.18;
  const top = v(base.x, base.y + poleH - 0.1, base.z);
  const tip = v(base.x + 1.85, base.y + poleH - 0.35 + sway, base.z + 0.3 + flutter);
  const sockPts = [
    v(top.x, top.y + 0.32, top.z),
    v(tip.x, tip.y + 0.14, tip.z),
    v(tip.x, tip.y - 0.14, tip.z),
    v(top.x, top.y - 0.32, top.z),
  ];
  const sock = texturedQuadNode(cs, sockPts, C.clothAccent, ["fabric"], 61, `${key}-sock`, 1.8);
  if (sock) out.push(sock);
  return out;
}

/** Wooden harbor equipment crate on quay (fulfills wood surface in canal sets). */
export function harborCrateNodes(cs: CamSpace, env: Env, x: number, y: number, z: number, key: string): Node[] {
  const out: Node[] = [];
  const w = 1.25;
  const h = 0.72;
  const d = 0.85;
  out.push(box(cs, { x0: x, x1: x + w, y0: y, y1: y + h, z0: z, z1: z + d, color: C.woodDesk }, `${key}-box`, env));
  const frontPts = [v(x, y, z), v(x + w, y, z), v(x + w, y + h, z), v(x, y + h, z)];
  const front = texturedQuadNode(cs, frontPts, lightFace(C.woodDesk, v(0, 0, -1), env), ["woodV"], 67, `${key}-wfront`, 1.5);
  if (front) out.push(front);
  const topPts = [v(x, y + h + 0.01, z), v(x + w, y + h + 0.01, z), v(x + w, y + h + 0.01, z + d), v(x, y + h + 0.01, z + d)];
  const top = texturedQuadNode(cs, topPts, lightFace(C.woodDesk, v(0, 1, 0), env), ["wood"], 71, `${key}-wtop`, 1.4);
  if (top) out.push(top);
  return out;
}

/** Low organic Dutch dike grass tufts anchored cleanly at y = 0 (never shoots downward). */
export function dikeGrassNodes(cs: CamSpace, spots: { pos: V3; h: number }[], key: string): Node[] {
  const out: Node[] = [];
  spots.forEach((s, idx) => {
    const col = idx % 2 === 0 ? C.dikeGrass : C.dikeGrassDark;
    const n = sprite(
      cs,
      s.pos,
      s.h,
      100,
      `${key}-${idx}`,
      <g>
        <path
          d="M -52 0 Q -58 -48 -72 -76 Q -42 -42 -30 -8 Q -32 -60 -24 -94 Q -10 -46 -4 -8 Q 4 -66 16 -96 Q 18 -46 22 -8 Q 36 -52 56 -78 Q 48 -38 44 0 Z"
          fill={col}
          stroke={T.outline}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
      </g>,
    );
    if (n) out.push(n);
  });
  return out;
}

/** Netherlands & North Sea coastal map mapped flat onto the wooden control-room tabletop via affineTo. */
export function netherlandsMapNode(
  cs: CamSpace,
  o: V3,
  U: V3,
  V: V3,
  frame: number,
  key: string,
): Node | null {
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.22);
  return affineSurfaceNode(
    cs,
    o,
    U,
    V,
    key,
    () => (
      <g transform="scale(0.01 0.014)">
        {/* Map paper base */}
        <rect x={0} y={0} width={100} height={70} rx={3} fill={C.mapWater} stroke={T.outline} strokeWidth={1.6} />
        {/* North Sea label */}
        <text x={8} y={15} fill={C.text} fontFamily={T.fontBody} fontSize={4.8} fontWeight={700} opacity={0.85}>
          LAUT UTARA
        </text>
        {/* Stylized Netherlands coastline */}
        <path
          d="M 48 4 L 68 8 L 88 6 L 96 20 L 92 48 L 82 66 L 34 66 L 38 56 L 46 52 L 36 47 L 43 41 L 34 39 L 44 26 L 46 14 Z"
          fill={C.mapPaper}
          stroke={T.outline}
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
        {/* Nieuwe Waterweg canal cut */}
        <path
          d="M 33 41 Q 44 42 56 44"
          fill="none"
          stroke={C.bosGlow}
          strokeWidth={2.4}
          strokeLinecap="round"
        />
        {/* Pulsing pin at Hoek van Holland */}
        <circle cx={38} cy={41.5} r={4.5 + pulse * 4.5} fill="none" stroke={C.accent} strokeWidth={1.3} opacity={0.85 - pulse * 0.5} />
        <circle cx={38} cy={41.5} r={3.1} fill={C.forceWave} stroke={C.text} strokeWidth={1.2} />
        {/* Location label */}
        <rect x={44} y={31} width={48} height={11} rx={2.5} fill={C.panel} stroke={C.accent} strokeWidth={1} />
        <text x={47} y={38.2} fill={C.text} fontFamily={T.font} fontWeight={800} fontSize={5.0}>
          Hoek van Holland
        </text>
        {/* Rotterdam dot */}
        <circle cx={56} cy={44} r={2.0} fill={C.panel} stroke={C.text} strokeWidth={0.9} />
        <text x={59} y={48} fill={T.outline} fontFamily={T.fontBody} fontWeight={700} fontSize={4.4}>
          Rotterdam
        </text>
        {/* Year 1997 stamp */}
        <rect x={6} y={50} width={28} height={14} rx={2.5} fill={C.panel} stroke={C.accent} strokeWidth={1.2} />
        <text x={20} y={59.5} textAnchor="middle" fill={C.accent} fontFamily={T.font} fontWeight={800} fontSize={7.2}>
          1997
        </text>
      </g>
    ),
    -0.24,
  );
}

/** 3D Cargo container ship sailing along the Nieuwe Waterweg shipping lane. */
export function cargoShipNodes(
  cs: CamSpace,
  env: Env,
  cx: number,
  waterY: number,
  cz: number,
  scaleM: number,
  frame: number,
  key: string,
): Node[] {
  const out: Node[] = [];
  const s = scaleM;
  const bob = Math.sin(frame * 0.09) * 0.15 * s;
  const y0 = waterY - 0.3 * s + bob;
  const hullH = 2.6 * s;
  const w = 4.6 * s;
  const len = 18 * s;

  // Hull
  out.push(
    box(
      cs,
      { x0: cx - w / 2, x1: cx + w / 2, y0, y1: y0 + hullH, z0: cz - len / 2, z1: cz + len / 2, color: C.shipHull },
      `${key}-hull`,
      env,
    ),
  );
  // Red deck trim
  out.push(
    box(
      cs,
      { x0: cx - w / 2 - 0.08 * s, x1: cx + w / 2 + 0.08 * s, y0: y0 + hullH, y1: y0 + hullH + 0.45 * s, z0: cz - len / 2, z1: cz + len / 2, color: C.shipDeck },
      `${key}-deck`,
      env,
    ),
  );
  // Stacked containers
  const colors = [C.containerRed, C.containerBlue, C.containerYellow, C.containerRed, C.containerBlue];
  for (let row = 0; row < 4; row++) {
    const cz0 = cz - len * 0.36 + row * (2.6 * s);
    for (let stack = 0; stack < 2; stack++) {
      const col = colors[(row + stack) % colors.length];
      out.push(
        box(
          cs,
          {
            x0: cx - w * 0.42,
            x1: cx + w * 0.42,
            y0: y0 + hullH + 0.45 * s + stack * 1.15 * s,
            y1: y0 + hullH + 0.45 * s + (stack + 1) * 1.12 * s,
            z0: cz0,
            z1: cz0 + 2.3 * s,
            color: col,
          },
          `${key}-c-${row}-${stack}`,
          env,
        ),
      );
    }
  }
  // White bridge superstructure at rear
  out.push(
    box(
      cs,
      {
        x0: cx - w * 0.44,
        x1: cx + w * 0.44,
        y0: y0 + hullH + 0.45 * s,
        y1: y0 + hullH + 4.8 * s,
        z0: cz + len * 0.28,
        z1: cz + len * 0.46,
        color: C.gateSteelLight,
        win: { rows: 2, cols: 3, color: C.bosGlow },
      },
      `${key}-bridge`,
      env,
    ),
  );
  // Water wake foam ribbon
  const wake = flatNode(
    cs,
    [
      v(cx - w * 0.65, waterY + 0.05, cz - len * 0.62),
      v(cx + w * 0.65, waterY + 0.05, cz - len * 0.62),
      v(cx + w * 0.45, waterY + 0.05, cz + len * 0.68),
      v(cx - w * 0.45, waterY + 0.05, cz + len * 0.68),
    ],
    C.seaFoam,
    `${key}-wake`,
    0,
    0.45,
  );
  if (wake) out.push(wake);
  return out;
}

/**
 * One of Maeslantkering's two iconic curved white hollow steel sector gates (210m x 22m proportional)
 * plus its converging triangular truss arm back to the concrete pivot block on the bank.
 * side: -1 (left bank) or +1 (right bank); closeProgress: 0 (parked in dry dock) .. 1 (meeting at center);
 * sinkDepth: 0 (floating high) .. 3.5 (sunk on canal sill).
 */
export function maeslantGateNodes(
  cs: CamSpace,
  env: Env,
  side: -1 | 1,
  canalZ: number,
  waterY: number,
  closeProgress: number,
  sinkDepth: number,
  key: string,
): Node[] {
  const out: Node[] = [];
  const bankX = side * 26;
  const pivotZ = canalZ - 14;
  const pivot = v(bankX, waterY + 3.2, pivotZ);

  // Concrete onshore pivot dock block (textured plaster + stone)
  const dockX0 = side < 0 ? bankX - 6 : bankX - 2;
  const dockX1 = side < 0 ? bankX + 2 : bankX + 6;
  out.push(
    box(
      cs,
      { x0: dockX0, x1: dockX1, y0: waterY - 1, y1: waterY + 5.8, z0: pivotZ - 4, z1: pivotZ + 4, color: C.concreteMid, tex: true },
      `${key}-pivot-dock`,
      env,
    ),
  );

  // Curved sector gate segments swinging from dry dock into canal center
  const gateH = 14.5; // tall monumental proportions (reads as 22 m / 7 stories against 1.72 m technician)
  const baseY = waterY + 0.8 - sinkDepth;
  const topY = baseY + gateH;
  const segs = 5;

  // Sweep angle: parked (open) near bank -> closed meeting at x=0 across canalZ
  const openStartX = side * 24;
  const openEndX = side * 14;
  const closedStartX = side * 18.5;
  const closedEndX = side * 0.4;

  const startX = openStartX + (closedStartX - openStartX) * closeProgress;
  const endX = openEndX + (closedEndX - openEndX) * closeProgress;
  const startZ = canalZ - 9 + 7 * closeProgress;
  const endZ = canalZ + 1 + 4 * closeProgress;

  for (let i = 0; i < segs; i++) {
    const t0 = i / segs;
    const t1 = (i + 1) / segs;
    const curve0 = Math.sin(t0 * Math.PI) * 2.2;
    const curve1 = Math.sin(t1 * Math.PI) * 2.2;
    const xA = startX + (endX - startX) * t0;
    const xB = startX + (endX - startX) * t1;
    const zA = startZ + (endZ - startZ) * t0 + curve0;
    const zB = startZ + (endZ - startZ) * t1 + curve1;

    const frontFace = [v(xA, baseY, zA), v(xB, baseY, zB), v(xB, topY, zB), v(xA, topY, zA)];
    const segFill = i % 2 === 0 ? C.gateSteelLight : C.gateSteelMid;
    const fNode = flatNode(cs, frontFace, lightFace(segFill, norm(v(0, 0.15, -1)), env), `${key}-seg-${i}`, 2.1);
    if (fNode) out.push(fNode);

    // Top deck thickness rim (15 m thickness visually represented)
    const thickZ = 2.6;
    const topFace = [v(xA, topY, zA), v(xB, topY, zB), v(xB, topY, zB + thickZ), v(xA, topY, zA + thickZ)];
    const tNode = flatNode(cs, topFace, lightFace(C.gateSteelLight, v(0, 1, 0), env), `${key}-top-${i}`, 1.6);
    if (tNode) out.push(tNode);

    // Horizontal dark structural rib stripe halfway up the curved steel wall
    const ribY = baseY + gateH * 0.52;
    const ribFace = [v(xA, ribY, zA - 0.12), v(xB, ribY, zB - 0.12), v(xB, ribY + 0.7, zB - 0.12), v(xA, ribY + 0.7, zA - 0.12)];
    const rNode = flatNode(cs, ribFace, C.gateSteelShadow, `${key}-rib-${i}`, 1.0);
    if (rNode) out.push(rNode);
  }

  // Sweeping white steel truss arms connecting gate ends back to onshore pivot ball joint
  const armTargets = [
    v(startX, topY - 1.2, startZ),
    v(endX, topY - 1.2, endZ),
    v((startX + endX) * 0.5, baseY + gateH * 0.45, (startZ + endZ) * 0.5 + 1.5),
  ];
  armTargets.forEach((pt, idx) => {
    const pA = project(cs, pivot);
    const pB = project(cs, pt);
    if (!pA || !pB) return;
    const d = (pA.z + pB.z) * 0.5;
    const sw = Math.max(2.5, strokeAt(cs, d, 5.5));
    out.push({
      d,
      el: (
        <g key={`${key}-arm-${idx}`}>
          <line x1={pA.x} y1={pA.y} x2={pB.x} y2={pB.y} stroke={T.outline} strokeWidth={sw + 2.8} strokeLinecap="round" />
          <line x1={pA.x} y1={pA.y} x2={pB.x} y2={pB.y} stroke={C.trussSteel} strokeWidth={sw} strokeLinecap="round" />
        </g>
      ),
    });
  });

  return out;
}

/** Glowing BOS autonomous storm-control console screen mapped via affineTo. */
export function bosScreenNode(
  cs: CamSpace,
  o: V3,
  U: V3,
  V: V3,
  frame: number,
  key: string,
): Node | null {
  const blink = Math.sin(frame * 0.32) > -0.2 ? 1 : 0.35;
  const rise = Math.min(1, frame / 55);
  const tideY = 44 - rise * 22;
  return affineSurfaceNode(
    cs,
    o,
    U,
    V,
    key,
    () => (
      <g transform="scale(0.01 0.016)">
        <rect x={0} y={0} width={100} height={62} rx={5} fill={C.bosScreen} stroke={C.bosGlow} strokeWidth={2.4} />
        <rect x={4} y={4} width={92} height={11} rx={2} fill={C.panelNight} />
        <text x={8} y={11.5} fill={C.bosGlow} fontFamily={T.font} fontWeight={800} fontSize={6.5}>
          BOS · AUTO CONTROL
        </text>
        <circle cx={90} cy={9.5} r={2.6} fill={C.forceWave} opacity={blink} />
        {/* Threshold line +3.0 m NAP */}
        <line x1={8} y1={24} x2={92} y2={24} stroke={C.forceWave} strokeWidth={1.3} strokeDasharray="3 2" />
        <text x={91} y={22} textAnchor="end" fill={C.accent} fontFamily={T.font} fontWeight={800} fontSize={6.2}>
          +3.0 m NAP
        </text>
        {/* Rising sea surge curve */}
        <path
          d={`M 8 50 Q 32 46 54 ${tideY + 6} T 92 ${tideY}`}
          fill="none"
          stroke={C.bosGlow}
          strokeWidth={2.4}
          strokeLinecap="round"
        />
        {/* Trigger pill */}
        <rect x={8} y={48} width={84} height={10} rx={3} fill={C.forceWave} opacity={0.22 + blink * 0.65} />
        <text x={50} y={55} textAnchor="middle" fill={C.text} fontFamily={T.font} fontWeight={800} fontSize={5.8}>
          TUTUP OTOMATIS AKTIF
        </text>
      </g>
    ),
    -0.05,
  );
}

/** 3D Ballast cutaway section of hollow steel gate chambers filling with water and lowering to seabed sill. */
export function ballastCutawayNodes(
  cs: CamSpace,
  env: Env,
  cx: number,
  cz: number,
  fillProgress: number,
  sinkY: number,
  frame: number,
  key: string,
): Node[] {
  const out: Node[] = [];
  const sillY = -3.4;

  // Textured concrete seabed sill (stone + sand)
  out.push(
    box(
      cs,
      { x0: cx - 7, x1: cx + 7, y0: sillY - 1.2, y1: sillY, z0: cz - 3.5, z1: cz + 4.5, color: C.concreteDark, tex: true },
      `${key}-sill`,
      env,
    ),
  );
  const sillTop = [v(cx - 7, sillY + 0.02, cz - 3.5), v(cx + 7, sillY + 0.02, cz - 3.5), v(cx + 7, sillY + 0.02, cz + 4.5), v(cx - 7, sillY + 0.02, cz + 4.5)];
  const sillTex = texturedQuadNode(cs, sillTop, C.concreteMid, ["stone", "sand"], 83, `${key}-sill-tex`, 1.6);
  if (sillTex) out.push(sillTex);

  // Outer hollow gate steel casing (sinks down toward sillY as fillProgress grows)
  const gateBaseY = sillY + 1.6 * (1 - sinkY);
  const gateTopY = gateBaseY + 4.8;
  // Back wall + top + bottom + side walls of cutaway box
  out.push(
    box(
      cs,
      { x0: cx - 4.8, x1: cx + 4.8, y0: gateBaseY, y1: gateTopY, z0: cz + 1.8, z1: cz + 3.0, color: C.gateSteelMid, tex: true },
      `${key}-back`,
      env,
    ),
  );
  out.push(
    box(
      cs,
      { x0: cx - 5.1, x1: cx - 4.5, y0: gateBaseY, y1: gateTopY, z0: cz - 1.2, z1: cz + 3.0, color: C.gateSteelLight },
      `${key}-lwall`,
      env,
    ),
  );
  out.push(
    box(
      cs,
      { x0: cx + 4.5, x1: cx + 5.1, y0: gateBaseY, y1: gateTopY, z0: cz - 1.2, z1: cz + 3.0, color: C.gateSteelLight },
      `${key}-rwall`,
      env,
    ),
  );
  out.push(
    box(
      cs,
      { x0: cx - 5.1, x1: cx + 5.1, y0: gateTopY, y1: gateTopY + 0.45, z0: cz - 1.2, z1: cz + 3.0, color: C.gateSteelLight },
      `${key}-roof`,
      env,
    ),
  );
  out.push(
    box(
      cs,
      { x0: cx - 5.1, x1: cx + 5.1, y0: gateBaseY - 0.35, y1: gateBaseY, z0: cz - 1.2, z1: cz + 3.0, color: C.gateSteelShadow },
      `${key}-floor`,
      env,
    ),
  );

  // Two internal steel bulkheads dividing the hollow gate into 3 ballast chambers
  [-1.6, 1.6].forEach((bx, idx) => {
    out.push(
      box(
        cs,
        { x0: cx + bx - 0.16, x1: cx + bx + 0.16, y0: gateBaseY, y1: gateTopY, z0: cz - 1.0, z1: cz + 1.8, color: C.gateSteelShadow },
        `${key}-bulk-${idx}`,
        env,
      ),
    );
  });

  // Rising ballast water inside all 3 chambers
  const waterH = Math.max(0.25, 4.3 * fillProgress);
  const waveOff = Math.sin(frame * 0.25) * 0.1;
  const chambers = [
    [cx - 4.45, cx - 1.78],
    [cx - 1.42, cx + 1.42],
    [cx + 1.78, cx + 4.45],
  ];
  chambers.forEach(([x0, x1], idx) => {
    const wy = gateBaseY + waterH + (idx === 1 ? -waveOff : waveOff);
    const waterFace = [v(x0, gateBaseY + 0.05, cz - 0.9), v(x1, gateBaseY + 0.05, cz - 0.9), v(x1, wy, cz - 0.9), v(x0, wy, cz - 0.9)];
    const wNode = flatNode(cs, waterFace, C.ballastWater, `${key}-w-${idx}`, 1.4, 0.86);
    if (wNode) out.push(wNode);

    // Animated water intake stream pouring from top intake valve
    if (fillProgress > 0.05 && fillProgress < 0.97) {
      const mx = (x0 + x1) * 0.5;
      const streamFace = [v(mx - 0.25, wy, cz - 0.95), v(mx + 0.25, wy, cz - 0.95), v(mx + 0.18, gateTopY, cz - 0.95), v(mx - 0.18, gateTopY, cz - 0.95)];
      const sNode = flatNode(cs, streamFace, C.seaFoam, `${key}-jet-${idx}`, 0, 0.72);
      if (sNode) out.push(sNode);
    }
  });

  // Downward force arrows showing weight locking the gate onto the seabed sill
  if (sinkY > 0.45) {
    [-2.8, 0, 2.8].forEach((ax, idx) => {
      const pTop = project(cs, v(cx + ax, gateTopY + 1.6, cz - 0.4));
      const pBot = project(cs, v(cx + ax, gateTopY + 0.4, cz - 0.4));
      if (!pTop || !pBot) return;
      out.push({
        d: pBot.z - 0.2,
        el: (
          <g key={`${key}-arr-${idx}`}>
            <line x1={pTop.x} y1={pTop.y} x2={pBot.x} y2={pBot.y} stroke={C.accent} strokeWidth={7} strokeLinecap="round" />
            <polygon
              points={`${pBot.x},${pBot.y + 12} ${pBot.x - 13},${pBot.y - 6} ${pBot.x + 13},${pBot.y - 6}`}
              fill={C.accent}
              stroke={T.outline}
              strokeWidth={2}
            />
          </g>
        ),
      });
    });
  }

  return out;
}

/** 3D Aquarium + floating/sinking plastic bottle demo on the wooden control-room tabletop (S04a). */
export function bottleDemoNodes(
  cs: CamSpace,
  env: Env,
  cx: number,
  tableY: number,
  cz: number,
  fillProgress: number,
  frame: number,
  key: string,
): Node[] {
  const out: Node[] = [];
  const w = 1.15;
  const h = 0.62;
  const d = 0.56;
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  const z0 = cz - d / 2;
  const z1 = cz + d / 2;

  // Tank back glass & base
  out.push(box(cs, { x0, x1, y0: tableY, y1: tableY + 0.04, z0, z1, color: C.concreteMid }, `${key}-tbase`, env));
  // Blue water volume inside aquarium
  const waterY = tableY + 0.44;
  const waterFront = [v(x0 + 0.02, tableY + 0.04, z0 + 0.02), v(x1 - 0.02, tableY + 0.04, z0 + 0.02), v(x1 - 0.02, waterY, z0 + 0.02), v(x0 + 0.02, waterY, z0 + 0.02)];
  const wfNode = flatNode(cs, waterFront, C.ballastWater, `${key}-wfront`, 1.4, 0.55);
  if (wfNode) out.push(wfNode);

  const waterTop = [v(x0 + 0.02, waterY, z0 + 0.02), v(x1 - 0.02, waterY, z0 + 0.02), v(x1 - 0.02, waterY, z1 - 0.02), v(x0 + 0.02, waterY, z1 - 0.02)];
  const wtNode = flatNode(cs, waterTop, C.bottleGlass, `${key}-wtop`, 1.2, 0.65);
  if (wtNode) out.push(wtNode);

  // Plastic bottle: empty floats high at waterY - 0.06, filled sinks to tableY + 0.06
  const bob = (1 - fillProgress) * Math.sin(frame * 0.22) * 0.025;
  const bottleBottomY = waterY - 0.06 - fillProgress * 0.30 + bob;
  const bottleH = 0.26;
  const bottleR = 0.085;
  const bottleNode = cylinder(
    cs,
    env,
    v(cx, bottleBottomY, cz),
    bottleR,
    bottleBottomY,
    bottleBottomY + bottleH,
    fillProgress > 0.35 ? C.ballastWater : C.gateSteelLight,
    `${key}-bottle`,
    { top: C.accent, seg: 14, line: 1.2 },
  );
  if (bottleNode) out.push({ ...bottleNode, d: bottleNode.d - 0.08 });

  // Bottle cap
  const cap = cylinder(
    cs,
    env,
    v(cx, bottleBottomY + bottleH, cz),
    0.042,
    bottleBottomY + bottleH,
    bottleBottomY + bottleH + 0.05,
    C.clothAccent,
    `${key}-cap`,
    { seg: 10 },
  );
  if (cap) out.push({ ...cap, d: cap.d - 0.09 });

  // Glass tank outline posts
  const rimPts = [v(x0, tableY + h, z0), v(x1, tableY + h, z0), v(x1, tableY + h, z1), v(x0, tableY + h, z1)];
  const rim = flatNode(cs, rimPts, C.bottleGlass, `${key}-rim`, 2.0, 0.14);
  if (rim) out.push(rim);

  return out;
}

/** Monumental 10-meter steel ball-and-socket joint (680 tons) inside concrete anchor chamber (S04d). */
export function ballJointChamberNodes(
  cs: CamSpace,
  env: Env,
  center: V3,
  frame: number,
  key: string,
): Node[] {
  const out: Node[] = [];
  const p = project(cs, center);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.22);

  // Heavy concrete rear anchor socket wall (plaster + stone)
  out.push(
    box(
      cs,
      { x0: center.x - 7.5, x1: center.x + 8.5, y0: 0, y1: 11.5, z0: center.z + 2.8, z1: center.z + 7.5, color: C.concreteMid, tex: true },
      `${key}-anchor-block`,
      env,
    ),
  );
  // Concrete pedestal cradling the 10m steel sphere
  out.push(
    box(
      cs,
      { x0: center.x - 5.2, x1: center.x + 5.2, y0: 0, y1: 2.2, z0: center.z - 3.6, z1: center.z + 3.2, color: C.concreteDark, tex: true },
      `${key}-pedestal`,
      env,
    ),
  );

  // 10-meter diameter steel ball joint rendered as a perspective-scaled shaded 3D sphere
  if (p) {
    const worldRadiusM = 4.6;
    const screenR = Math.max(40, (cs.cam.f * worldRadiusM) / p.z);
    const gid = `${key}-sphere-grad`;
    out.push({
      d: p.z,
      el: (
        <g key={`${key}-sphere`}>
          <defs>
            <radialGradient id={gid} cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor={C.ballJointHighlight} />
              <stop offset="48%" stopColor={C.ballJointSteel} />
              <stop offset="100%" stopColor={C.panelNight} />
            </radialGradient>
          </defs>
          {/* Outer concrete/steel socket collar ring */}
          <ellipse
            cx={p.x + screenR * 0.14}
            cy={p.y + screenR * 0.06}
            rx={screenR * 1.12}
            ry={screenR * 1.04}
            fill={C.concreteDark}
            stroke={T.outline}
            strokeWidth={5}
          />
          {/* Main 10m steel ball */}
          <circle cx={p.x} cy={p.y} r={screenR} fill={`url(#${gid})`} stroke={T.outline} strokeWidth={5.5} />
          {/* Machined steel seam rings */}
          <ellipse
            cx={p.x}
            cy={p.y}
            rx={screenR * 0.96}
            ry={screenR * 0.28}
            fill="none"
            stroke={C.ballJointHighlight}
            strokeWidth={3.5}
            opacity={0.55}
          />
          <ellipse
            cx={p.x}
            cy={p.y}
            rx={screenR * 0.28}
            ry={screenR * 0.96}
            fill="none"
            stroke={C.ballJointHighlight}
            strokeWidth={3}
            opacity={0.4}
          />
          {/* Glowing load-transfer ring */}
          <circle
            cx={p.x}
            cy={p.y}
            r={screenR * (1.03 + pulse * 0.05)}
            fill="none"
            stroke={C.forceAnchor}
            strokeWidth={4.5}
            opacity={0.45 + pulse * 0.45}
          />
          {/* Incoming storm thrust arrow (red) -> absorbed anchor arrow (cyan) */}
          <line
            x1={p.x - screenR * 1.55}
            y1={p.y - screenR * 0.18}
            x2={p.x - screenR * 0.85}
            y2={p.y - screenR * 0.05}
            stroke={C.forceWave}
            strokeWidth={9}
            strokeLinecap="round"
          />
          <polygon
            points={`${p.x - screenR * 0.72},${p.y - screenR * 0.02} ${p.x - screenR * 0.96},${p.y - screenR * 0.17} ${p.x - screenR * 0.94},${p.y + screenR * 0.10}`}
            fill={C.forceWave}
            stroke={T.outline}
            strokeWidth={2}
          />
          <line
            x1={p.x + screenR * 0.55}
            y1={p.y + screenR * 0.06}
            x2={p.x + screenR * 1.35}
            y2={p.y + screenR * 0.20}
            stroke={C.forceAnchor}
            strokeWidth={9}
            strokeLinecap="round"
          />
          <polygon
            points={`${p.x + screenR * 1.48},${p.y + screenR * 0.22} ${p.x + screenR * 1.24},${p.y + screenR * 0.08} ${p.x + screenR * 1.26},${p.y + screenR * 0.34}`}
            fill={C.forceAnchor}
            stroke={T.outline}
            strokeWidth={2}
          />
        </g>
      ),
    });
  }

  return out;
}

/** Mini source citation card mapped cleanly in 3D space via affineTo (240x48 view so text never overflows). */
export function sourceCardMiniNode(
  cs: CamSpace,
  o: V3,
  U: V3,
  V: V3,
  text: string,
  key: string,
): Node | null {
  return affineSurfaceNode(
    cs,
    o,
    U,
    V,
    key,
    () => (
      <g transform="scale(0.004167 0.020833)">
        <rect x={0} y={0} width={240} height={48} rx={10} fill={C.panelNight} stroke={C.bosGlow} strokeWidth={3.2} opacity={0.94} />
        <text x={120} y={30} textAnchor="middle" fill={C.textSecondary} fontFamily={T.fontBody} fontWeight={700} fontSize={13.5}>
          Sumber: {text}
        </text>
      </g>
    ),
    -0.2,
  );
}
