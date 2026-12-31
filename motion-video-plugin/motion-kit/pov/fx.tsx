import React from "react";
import { TexOver, type TexLayer } from "../components/Texture";
import { H, add, cross, dot, norm, polyPts, project, scale, sub, v, type Cam, type CamSpace, type V3 } from "./proj";

// Render effects for the pov-3d painter engine: eleven effects as stylised helpers (the list: style-library/render-fx.json).
// A channel switches them in channel-defaults.json (renderFx). A video reads the generated .motion/render-fx.json
// with fxFrom() and gives each helper its strength.
// Three effects need no helper, because the engine draws them: noise (box textures), shadow (castShadow, feetShadow)
// and fog (env.fog). Give the engine their strength with `env.fx`. Bloom and tone are props of PovFrame.
// The other helpers are placed by hand in each set: a puddle, a joint, a contact shadow, a rim, a mirror pass.
// Rules of this file: it knows the camera maths (proj.ts) and the texture layers, nothing else. Every colour comes
// in as an argument, so the same helpers serve every channel look. Every helper takes a strength `k` and draws
// nothing at 0. Every SVG id gets the caller's prefix `ns`, because one frame can hold the same world twice (the
// mirror pass, or the two halves of a before/after wipe).

export const FX_KEYS = ["noise", "bump", "wet", "ao", "shadow", "sss", "refl", "rim", "fog", "bloom", "tone"] as const;
export type FxKey = (typeof FX_KEYS)[number];
export type Fx = Record<FxKey, number>;
export const fxAll = (k: number): Fx => Object.fromEntries(FX_KEYS.map((key) => [key, k])) as Fx;
/** What a video reads from .motion/render-fx.json (written by scripts/render-fx.mjs). */
export interface RenderFxFile {
  /** Strength per effect, 0 when the channel switched it off. */
  strengths: Record<string, number>;
  params: { tone: { exposure: number } };
}
/**
 * The channel's strengths as an Fx. `scale` multiplies single effects for one frame (a fade, a QA still).
 * It stops when the file has no strength for an effect: the file is then older than the effect list.
 */
export const fxFrom = (file: RenderFxFile, scale: Partial<Fx> = {}): Fx => {
  const out = fxAll(0);
  for (const key of FX_KEYS) {
    const k = file.strengths[key];
    if (typeof k !== "number") throw new Error(`render-fx.json has no strength for "${key}". Write it again: node motion-video-plugin/scripts/render-fx.mjs <channel> pov-3d --write <project>`);
    out[key] = k * (scale[key] ?? 1);
  }
  return out;
};

type P2 = { x: number; y: number };
export interface Box2 {
  x: number;
  y: number;
  w: number;
  h: number;
}
const TAU = Math.PI * 2;
export const smooth = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};
const mid = (a: V3, b: V3) => v((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
/** Screen box around world points, grown by `pad` px. Null when a point is behind the camera. */
export const boxOf = (cs: CamSpace, pts: V3[], pad = 0): Box2 | null => {
  const p = pts.map((q) => project(cs, q));
  if (p.some((q) => !q)) return null;
  const xs = (p as P2[]).map((q) => q.x);
  const ys = (p as P2[]).map((q) => q.y);
  const x = Math.min(...xs) - pad;
  const y = Math.min(...ys) - pad;
  return { x, y, w: Math.max(...xs) + pad - x, h: Math.max(...ys) + pad - y };
};
/** SVG matrix that maps unit coords (u, v) onto the projected plane point o + U*u + V*v (affine at o). */
export const planeTf = (cs: CamSpace, o: V3, U: V3, V: V3): string | null => {
  const p0 = project(cs, o);
  const p1 = project(cs, add(o, U));
  const p2 = project(cs, add(o, V));
  if (!p0 || !p1 || !p2) return null;
  return `matrix(${(p1.x - p0.x).toFixed(3)} ${(p1.y - p0.y).toFixed(3)} ${(p2.x - p0.x).toFixed(3)} ${(p2.y - p0.y).toFixed(3)} ${p0.x.toFixed(2)} ${p0.y.toFixed(2)})`;
};

export type Stop = [offset: number, color: string, opacity: number];
/**
 * A soft radial patch that lies on a world plane (ground, wall): centre `c`, half-axes `U` and `V` in metres.
 * The building block of contact shadows, corner darkening, light pools and the wet sheen.
 */
export const radialOn = (cs: CamSpace, c: V3, U: V3, V: V3, id: string, stops: Stop[], opacity = 1, clip?: string): React.ReactNode => {
  if (opacity <= 0.003) return null;
  const tf = planeTf(cs, c, U, V);
  const ring = polyPts(cs, Array.from({ length: 28 }, (_, i) => add(c, add(scale(U, Math.cos((i / 28) * TAU)), scale(V, Math.sin((i / 28) * TAU))))));
  if (!tf || !ring) return null;
  return (
    <g key={id} clipPath={clip ? `url(#${clip})` : undefined}>
      <defs>
        <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={0} cy={0} r={1} gradientTransform={tf}>
          {stops.map(([o, col, op], i) => (
            <stop key={i} offset={o} stopColor={col} stopOpacity={op} />
          ))}
        </radialGradient>
      </defs>
      <polygon points={ring} fill={`url(#${id})`} opacity={opacity} />
    </g>
  );
};
/** A strip from the world edge a-b that fades out over the vector `out` (its length is the reach in metres). */
export const fadeStrip = (cs: CamSpace, a: V3, b: V3, out: V3, id: string, col: string, opacity: number): React.ReactNode => {
  if (opacity <= 0.003) return null;
  const pp = polyPts(cs, [a, b, add(b, out), add(a, out)]);
  const m0 = project(cs, mid(a, b));
  const m1 = project(cs, add(mid(a, b), out));
  if (!pp || !m0 || !m1) return null;
  return (
    <g key={id}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={m0.x} y1={m0.y} x2={m1.x} y2={m1.y}>
          <stop offset={0} stopColor={col} stopOpacity={1} />
          <stop offset={0.45} stopColor={col} stopOpacity={0.35} />
          <stop offset={1} stopColor={col} stopOpacity={0} />
        </linearGradient>
      </defs>
      <polygon points={pp} fill={`url(#${id})`} opacity={opacity} />
    </g>
  );
};

// ======================================================================== 01 procedural noise
/** Texture layers pinned to the surface (kit TexOver). At k = 0 the shape stays a flat fill. */
export const textured = (shape: React.ReactElement<React.SVGProps<SVGElement>>, layers: TexLayer[], tf: string | undefined, k: number, key: string): React.ReactNode =>
  k <= 0.003 ? React.cloneElement(shape, { key }) : <TexOver key={key} shape={shape} layers={layers} tf={tf} opacity={k} paper={false} line={false} />;

/**
 * True procedural noise: an feTurbulence tile as a pattern. Pin it to a surface with `patternTransform` (the
 * engine's `texTf`), so it is noise in plane units, not on the screen. `tone` is the dark colour of the mottling.
 */
export const NoiseDefs: React.FC<{ id: string; tone: string; light: string; freq?: number; size?: number }> = ({ id, tone, light, freq = 0.035, size = 256 }) => (
  <>
    <filter id={`${id}-f`} x={0} y={0} width={size} height={size} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={4} seed={7} stitchTiles="stitch" result="n" />
      {/* dark mottling: alpha from the noise red channel, pushed to a hard-ish threshold */}
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.4 0 0 0 -1.1" result="a" />
      <feFlood floodColor={tone} result="c" />
      <feComposite in="c" in2="a" operator="in" result="dark" />
      {/* light specks from the green channel */}
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 3 0 0 -1.8" result="b" />
      <feFlood floodColor={light} result="l" />
      <feComposite in="l" in2="b" operator="in" result="lite" />
      <feMerge>
        <feMergeNode in="dark" />
        <feMergeNode in="lite" />
      </feMerge>
    </filter>
    <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
      <rect width={size} height={size} filter={`url(#${id}-f)`} />
    </pattern>
  </>
);
/** A copy of `points` filled with a NoiseDefs pattern, pinned by `tf`. */
export const noiseFill = (points: string, noiseId: string, tf: string | undefined, k: number, key: string): React.ReactNode => {
  if (k <= 0.003 || !tf) return null;
  const pid = `${noiseId}-${key}`;
  return (
    <g key={key}>
      <defs>
        <pattern id={pid} href={`#${noiseId}`} patternTransform={tf} />
      </defs>
      <polygon points={points} fill={`url(#${pid})`} opacity={k} />
    </g>
  );
};

// ======================================================================== 02 bump (recessed joints)
/**
 * A joint between two stones on the surface with normal `n`: a dark line in the groove and a light line on the
 * edge that faces the key light, so the groove reads as deep. a-b is the joint in world space, `wM` its width.
 */
export const bumpJoint = (cs: CamSpace, a: V3, b: V3, n: V3, light: V3, k: number, dark: string, lite: string, key: string, wM = 0.022): React.ReactNode => {
  if (k <= 0.003) return null;
  const pa = project(cs, a);
  const pb = project(cs, b);
  if (!pa || !pb) return null;
  // the direction inside the surface, across the joint, that leans away from the light: that edge catches it
  const side0 = norm(cross(sub(b, a), n));
  const side = dot(side0, light) > 0 ? scale(side0, -1) : side0;
  const qa = project(cs, add(a, scale(side, wM)));
  const qb = project(cs, add(b, scale(side, wM)));
  const w = Math.max(0.9, (cs.cam.f * wM) / ((pa.z + pb.z) / 2));
  // the lit edge is strongest when the light rakes across the joint
  const rake = 0.35 + 0.65 * Math.abs(dot(side0, light));
  return (
    <g key={key} opacity={k} strokeLinecap="round">
      <line x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y} stroke={dark} strokeWidth={w} />
      {qa && qb && <line x1={qa.x} y1={qa.y} x2={qb.x} y2={qb.y} stroke={lite} strokeWidth={Math.max(0.7, w * 0.7)} opacity={rake} />}
    </g>
  );
};

// ======================================================================== 03 roughness: wet and dry ground
export interface Puddle {
  /** Centre on the ground. */
  c: V3;
  /** Direction of the long axis, in radians in the x-z plane. */
  a: number;
  /** Half length and half width in metres. */
  rl: number;
  rw: number;
  seed: number;
}
/** The irregular outline of a puddle (world points on the ground). `grow` > 1 gives the damp ring around it. */
export const puddlePoly = (p: Puddle, grow = 1, n = 30): V3[] =>
  Array.from({ length: n }, (_, i) => {
    const t = (i / n) * TAU;
    const r = grow * (1 + 0.16 * Math.sin(3 * t + p.seed) + 0.1 * Math.sin(5 * t + p.seed * 2.3) + 0.05 * Math.sin(9 * t + p.seed * 4.1));
    const l = Math.cos(t) * p.rl * r;
    const w = Math.sin(t) * p.rw * r;
    return v(p.c.x + Math.cos(p.a) * l - Math.sin(p.a) * w, p.c.y + 0.004, p.c.z + Math.sin(p.a) * l + Math.cos(p.a) * w);
  });
/** The puddle that mirrors a point at height `h` above the ground, seen from the camera: where its reflection lands. */
export const mirrorSpot = (cam: V3, p: V3, gy = 0): V3 => {
  const k = (cam.y - gy) / (cam.y - gy + (p.y - gy));
  return v(cam.x + (p.x - cam.x) * k, gy, cam.z + (p.z - cam.z) * k);
};
/** One clipPath with every puddle, and the screen box around them. */
export const puddleClip = (cs: CamSpace, puddles: Puddle[], id: string): { def: React.ReactNode; box: Box2 | null } => {
  const polys = puddles.map((p) => polyPts(cs, puddlePoly(p)));
  return {
    def: (
      <clipPath key={id} id={id}>
        {polys.map((pp, i) => pp && <polygon key={i} points={pp} />)}
      </clipPath>
    ),
    box: boxOf(cs, puddles.flatMap((p) => puddlePoly(p, 1, 12)), 12),
  };
};
/** Wet ground: a damp ring, then the darker standing water. Dry ground around it stays as it is (matte). */
export const wetBase = (cs: CamSpace, puddles: Puddle[], k: number, damp: string, water: string, key: string): React.ReactNode => {
  if (k <= 0.003) return null;
  return (
    <g key={key}>
      {puddles.map((p, i) => {
        const outer = polyPts(cs, puddlePoly(p, 1.32));
        const inner = polyPts(cs, puddlePoly(p));
        return (
          <g key={i}>
            {outer && <polygon points={outer} fill={damp} opacity={0.3 * k} />}
            {inner && <polygon points={inner} fill={water} opacity={0.9 * k} />}
          </g>
        );
      })}
    </g>
  );
};
/**
 * The gloss of standing water. Two parts, both clipped to the puddles: a faint lift on the far half (water turns
 * mirror-like at a grazing angle) and a narrow streak of the key light. The streak runs along the view line,
 * like the path of the moon on water, and sits on the side of the puddle that is toward the light.
 */
export const wetSheen = (cs: CamSpace, puddles: Puddle[], k: number, light: V3, col: string, clipId: string, ns: string): React.ReactNode => {
  if (k <= 0.003) return null;
  const toL = norm(v(light.x, 0, light.z));
  return (
    <g key={`${ns}sheen`}>
      {puddles.map((p, i) => {
        const view = norm(v(p.c.x - cs.cam.pos.x, 0, p.c.z - cs.cam.pos.z));
        const across = v(-view.z, 0, view.x);
        const side = dot(across, toL) >= 0 ? 1 : -1;
        const c = v(p.c.x, p.c.y + 0.006, p.c.z);
        const R = Math.max(p.rl, p.rw);
        return (
          <g key={i}>
            {radialOn(cs, add(c, scale(view, R * 0.55)), scale(view, R * 1.1), scale(across, R * 1.2), `${ns}gloss${i}`, [[0, col, 0.3], [0.6, col, 0.1], [1, col, 0]], k, clipId)}
            {radialOn(cs, add(c, add(scale(across, side * Math.min(p.rl, p.rw) * 0.35), scale(view, R * 0.1))), scale(view, R * 1.05), scale(across, 0.05), `${ns}streak${i}`, [[0, col, 0.85], [0.5, col, 0.4], [1, col, 0]], k, clipId)}
          </g>
        );
      })}
    </g>
  );
};

// ======================================================================== 04 ambient occlusion
/** Soft dark contact patch under a round object standing on a plane. */
export const aoContact = (cs: CamSpace, c: V3, r: number, id: string, col: string, k: number, reach = 1.9): React.ReactNode =>
  radialOn(cs, v(c.x, c.y + 0.012, c.z), v(r * reach, 0, 0), v(0, 0, r * reach), id, [[0, col, 0.95], [1 / reach, col, 0.8], [0.5 + 0.5 / reach, col, 0.28], [1, col, 0]], k);
/** Darkening on both sides of a crease: the edge a-b where two surfaces meet, fading along `outA` and `outB`. */
export const aoCrease = (cs: CamSpace, a: V3, b: V3, outA: V3, outB: V3 | null, id: string, col: string, k: number): React.ReactNode => (
  <g key={id}>
    {fadeStrip(cs, a, b, outA, `${id}a`, col, k)}
    {outB && fadeStrip(cs, a, b, outB, `${id}b`, col, k)}
  </g>
);

// ======================================================================== 06 subsurface (translucent leaves)
/** How much the camera looks through point `p` toward the light: 1 when the light is right behind it, 0 from the side or front. */
export const backlit = (cs: CamSpace, p: V3, light: V3, from = 0.55, to = 0.93) => smooth((dot(norm(sub(p, cs.cam.pos)), norm(light)) - from) / (to - from));
export interface Blade {
  bx: number;
  by: number;
  tx: number;
  ty: number;
  cx: number;
  cy: number;
  /** Half width at the control point. */
  nx: number;
  ny: number;
}
const bez = (a: number, c: number, b: number, s: number) => (1 - s) * (1 - s) * a + 2 * (1 - s) * s * c + s * s * b;
/**
 * One leaf blade in sprite units. `t` is the transmitted light (0 = opaque `base`): the blade fills with `glow`
 * except for a dark edge, the midrib lights up and the side veins show as darker lines.
 */
export const sssLeaf = (g: Blade, base: string, glow: string, rib: string, vein: string, t: number, key: string | number, ink?: { color: string; w: number }): React.ReactNode => {
  const d = (k: number) => `M${g.bx} ${g.by} Q${g.cx + g.nx * k} ${g.cy + g.ny * k} ${g.tx} ${g.ty} Q${g.cx - g.nx * k} ${g.cy - g.ny * k} ${g.bx} ${g.by} Z`;
  const veins: string[] = [];
  if (t > 0.003)
    for (let i = 1; i <= 12; i++) {
      const s = 0.08 + i * 0.068;
      const mx = bez(g.bx, g.cx, g.tx, s);
      const my = bez(g.by, g.cy, g.ty, s);
      const s2 = Math.min(0.98, s + 0.07);
      for (const side of [1, -1]) {
        const ex = bez(g.bx, g.cx + g.nx * side, g.tx, s2);
        const ey = bez(g.by, g.cy + g.ny * side, g.ty, s2);
        veins.push(`M${mx.toFixed(1)} ${my.toFixed(1)} L${(mx + (ex - mx) * 0.86).toFixed(1)} ${(my + (ey - my) * 0.86).toFixed(1)}`);
      }
    }
  return (
    <g key={key}>
      <path d={d(1)} fill={base} stroke={ink?.color} strokeWidth={ink?.w} strokeLinejoin="round" />
      {t > 0.003 && (
        <g opacity={t}>
          <path d={d(0.8)} fill={glow} />
          <path d={veins.join(" ")} stroke={vein} strokeWidth={0.28} fill="none" opacity={0.8} />
          <path d={`M${g.bx} ${g.by} Q${g.cx} ${g.cy} ${g.tx} ${g.ty}`} stroke={rib} strokeWidth={0.55} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

// ======================================================================== 07 planar reflection
/** The camera mirrored in the ground plane y = gy. Build the world a second time with it. */
export const mirrorCam = (cam: Cam, gy = 0): Cam => ({
  ...cam,
  pos: v(cam.pos.x, 2 * gy - cam.pos.y, cam.pos.z),
  target: v(cam.target.x, 2 * gy - cam.target.y, cam.target.z),
  roll: -(cam.roll ?? 0),
  up: undefined,
});
/**
 * The mirrored world, shown only inside the puddles. `children` is the world drawn with `camSpace(mirrorCam(cam))`;
 * flipping that picture top to bottom puts every reflection under its object, touching it at the ground.
 * The clip sits outside, the ripple filter inside it, and the filter only works on the box around the puddles.
 */
export const Reflection: React.FC<{ ns: string; clipId: string; box: Box2 | null; k: number; ripple: number; f: number; children: React.ReactNode }> = ({ ns, clipId, box, k, ripple, f, children }) => {
  if (k <= 0.003 || !box) return null;
  const fid = `${ns}ripple`;
  const amp = ripple * (1 + 0.3 * Math.sin(f / 13));
  return (
    <g clipPath={`url(#${clipId})`} opacity={k}>
      <defs>
        <filter id={fid} filterUnits="userSpaceOnUse" x={box.x} y={box.y} width={box.w} height={box.h} colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.011 0.085" numOctaves={2} seed={4} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={amp} xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="1.1 0.5" />
        </filter>
      </defs>
      <g filter={`url(#${fid})`}>
        <g transform={`translate(0 ${H}) scale(1 -1)`}>{children}</g>
      </g>
    </g>
  );
};

// ======================================================================== 08 fresnel rim
/**
 * A light edge on the side of a shape that faces the light. `shape(fill)` draws the object's silhouette in one
 * colour; `dir` is the screen direction toward the light; `w` the rim width in px. Two crescents (a wide faint
 * one, a thin bright one) make the edge brightest at the very rim, where the surface turns away from the eye.
 * `back` adds a fainter rim on the opposite edge (the other grazing side of a round object).
 */
export const rimEdge = (o: { id: string; shape: (fill: string) => React.ReactNode; dir: P2; w: number; color: string; k: number; box: Box2 | null; back?: number }): React.ReactNode => {
  if (o.k <= 0.003 || !o.box) return null;
  const l = Math.hypot(o.dir.x, o.dir.y) || 1;
  const dx = o.dir.x / l;
  const dy = o.dir.y / l;
  const crescent = (id: string, sx: number, sy: number, op: number) => (
    <g key={id}>
      <mask id={id} maskUnits="userSpaceOnUse" x={o.box!.x} y={o.box!.y} width={o.box!.w} height={o.box!.h}>
        {o.shape("#fff")}
        <g transform={`translate(${sx.toFixed(2)} ${sy.toFixed(2)})`}>{o.shape("#000")}</g>
      </mask>
      <g mask={`url(#${id})`} opacity={op}>
        {o.shape(o.color)}
      </g>
    </g>
  );
  return (
    <g key={o.id} opacity={o.k}>
      {crescent(`${o.id}w`, -dx * o.w, -dy * o.w, 0.45)}
      {crescent(`${o.id}t`, -dx * o.w * 0.4, -dy * o.w * 0.4, 0.95)}
      {o.back ? crescent(`${o.id}b`, dx * o.w * 0.45, dy * o.w * 0.45, o.back) : null}
    </g>
  );
};
/**
 * The same rim for art that cannot be drawn in one colour (a cast billboard): a filter on the figure's group.
 * It keeps the part of the silhouette that an offset copy does not cover, and paints it in the rim colour.
 */
export const RimFilter: React.FC<{ id: string; dir: P2; w: number; color: string; k: number }> = ({ id, dir, w, color, k }) => {
  const l = Math.hypot(dir.x, dir.y) || 1;
  return (
    <filter id={id} x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB">
      <feOffset in="SourceAlpha" dx={(-dir.x / l) * w} dy={(-dir.y / l) * w} result="off" />
      <feComposite in="SourceAlpha" in2="off" operator="out" result="edge" />
      <feFlood floodColor={color} floodOpacity={k} result="col" />
      <feComposite in="col" in2="edge" operator="in" result="rim" />
      <feMerge>
        <feMergeNode in="SourceGraphic" />
        <feMergeNode in="rim" />
      </feMerge>
    </filter>
  );
};
/** Screen direction from a world point toward a far light in direction `light`. */
export const lightDir2 = (cs: CamSpace, p: V3, light: V3): P2 => {
  const a = project(cs, p);
  const b = project(cs, add(p, scale(norm(light), 0.5)));
  if (!a || !b) return { x: 0, y: -1 };
  return { x: b.x - a.x, y: b.y - a.y };
};

// ======================================================================== 09 ground mist
/** A low bank of mist as a billboard ellipse. Share one radial gradient (`gradId`) between the banks of a set. */
export const mistBank = (cs: CamSpace, c: V3, wM: number, hM: number, gradId: string, opacity: number, key: string): { d: number; el: React.ReactNode } | null => {
  const p = project(cs, c);
  if (!p || p.z < 0.6 || opacity <= 0.003) return null;
  return { d: p.z, el: <ellipse key={key} cx={p.x} cy={p.y} rx={(cs.cam.f * wM) / 2 / p.z} ry={(cs.cam.f * hM) / 2 / p.z} fill={`url(#${gradId})`} opacity={opacity * Math.min(1, (p.z - 0.6) / 2)} /> };
};

// ======================================================================== 10 emissive bloom
/**
 * Bloom: the bright shapes again, blurred at two radii and added on top of the frame (screen blend). `children`
 * are plain copies of the emissive shapes in their own colour, without ids. The blur only works inside `box`.
 */
export const BloomLayer: React.FC<{ ns: string; k: number; box: Box2 | null; width: number; height: number; wide?: number; tight?: number; children: React.ReactNode }> = ({ ns, k, box, width, height, wide = 38, tight = 9, children }) => {
  if (k <= 0.003 || !box) return null;
  const region = { filterUnits: "userSpaceOnUse" as const, x: box.x, y: box.y, width: box.w, height: box.h, colorInterpolationFilters: "sRGB" as const };
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", mixBlendMode: "screen", opacity: k }}>
      <defs>
        <filter id={`${ns}bloomw`} {...region}>
          <feGaussianBlur stdDeviation={wide} />
        </filter>
        <filter id={`${ns}bloomt`} {...region}>
          <feGaussianBlur stdDeviation={tight} />
        </filter>
      </defs>
      <g filter={`url(#${ns}bloomw)`}>{children}</g>
      <g filter={`url(#${ns}bloomw)`} opacity={0.7}>
        {children}
      </g>
      <g filter={`url(#${ns}bloomt)`}>{children}</g>
    </svg>
  );
};

// ======================================================================== 11 tone mapping
const toLin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toSrgb = (c: number) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);
/** Narkowicz's fit of the ACES filmic curve, on linear light. */
const aces = (x: number) => Math.min(1, Math.max(0, (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14)));
/** `tableValues` for feFunc*: identity at k = 0, the ACES curve at k = 1 (sRGB in, sRGB out). */
export const acesTable = (k: number, exposure = 1, n = 33) =>
  Array.from({ length: n }, (_, i) => {
    const x = i / (n - 1);
    const y = toSrgb(aces(toLin(x) * exposure));
    return (x + (y - x) * k).toFixed(4);
  }).join(" ");
/** A filter for `filter: url(#id)` on the frame: the filmic curve on every channel. */
export const ToneFilter: React.FC<{ id: string; k: number; exposure?: number }> = ({ id, k, exposure = 1 }) => {
  const t = acesTable(k, exposure);
  return (
    <svg width={0} height={0} style={{ position: "absolute" }} aria-hidden>
      <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feComponentTransfer>
          <feFuncR type="table" tableValues={t} />
          <feFuncG type="table" tableValues={t} />
          <feFuncB type="table" tableValues={t} />
        </feComponentTransfer>
      </filter>
    </svg>
  );
};
