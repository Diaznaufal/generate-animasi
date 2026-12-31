// 3D Cel Tinta (staging "cel-3d"): a 3D world drawn as flat cel tones with a thin ink line, in three.js for Remotion.
// The look: every surface is its own colour where the key light reaches it, x mid where it is turned away, x shadow in a
// cast shadow (hard edges). A painting lamp (PointLight with a distance) adds hard warm bands. One post pass draws a
// thin ink line on every near edge, with a little wander, paper grain and a vignette. Glows are added, never inked.
// A video writes src/cel/film.js (start from film.example.js) and mounts it with CelFilm.tsx.
//
// Eleven render effects, each with a strength (the list: style-library/render-fx.json). A channel switches them in
// channel-defaults.json (renderFx); the film gives the generated .motion/render-fx.json to createStage({ fx }).
//   in the materials: noise, bump, wet, refl (kind "paving"), noise (kind "stone"), sss (kind "leaf"), rim (hero pass)
//   in the stage:     shadow (key light), bloom (emissive scale + blur passes)
//   in POST:          ao, fog, bloom, tone
// With no fx the picture is the picture of the kit before the effects (FX_OFF).
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { buildPage } from "./page.js";

export const W = 1080, H = 1920, FPS = 30;
export const c01 = (v) => Math.min(1, Math.max(0, v)), lerp = (a, b, t) => a + (b - a) * t, smooth = (t) => { t = c01(t); return t * t * (3 - 2 * t); }, ramp = (f, a, b) => c01((f - a) / (b - a));
export const outExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -9 * c01(t))), v3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
export const hash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
export function spring(f, damping = 11, stiffness = 150, mass = 0.7) { if (f <= 0) return 0; const t = f / FPS, w = Math.sqrt(stiffness / mass), z = damping / (2 * Math.sqrt(stiffness * mass)), wd = w * Math.sqrt(Math.max(1e-6, 1 - z * z)); return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + ((z * w) / wd) * Math.sin(wd * t)); }
export const pop = (f, a) => spring(f - a), span = (f, a, b) => (f >= b ? Math.max(0, 1 - (f - b) / 6) : pop(f, a));
export const lin = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };

/** Moods: the cast-shadow tint, the turned-away tint, the lit tint, the lamp colour and the sky. Add one per light state. */
export const MOODS = {
  night: { shadow: "#5a6aa0", mid: "#8898cc", lit: "#c8d2f0", lamp: [1.0, 0.86, 0.6], skyTop: "#0c1433", skyBot: "#2a3a6e" },
  day: { shadow: "#9bb7da", mid: "#cddbef", lit: "#ffffff", lamp: [1.0, 0.92, 0.75], skyTop: "#3896d4", skyBot: "#72bfe9" },
};
/** The effect strengths of a stage that gets no fx: nothing added, the key light's shadow on (`today` in render-fx.json). */
export const FX_OFF = { noise: 0, bump: 0, wet: 0, ao: 0, shadow: 1, sss: 0, refl: 0, rim: 0, fog: 0, bloom: 0, tone: 0 };
/** The highest strength that still changes the picture (`max` in render-fx.json). Above it the stage uses this value. */
export const FX_MAX = { noise: 2, bump: 2, wet: 1, ao: 1, shadow: 1, sss: 1, refl: 1, rim: 1, fog: 2, bloom: 2, tone: 1 };
/** Tuning of the effects: the defaults. A set changes its own values with createStage({ tune }). Lengths in metres. */
export const FX_TUNE = {
  paver: [0.6, 0.3], joint: 0.12,   // kind "paving": one stone, laid in a running bond, and how dark its flat joint line is
  puddle: [0, 0, 1, 0],          // a sure wet patch: centre x, centre z, spread (m2), boost of the wet noise (0 = none)
  aoRadius: 0.4, aoTint: "#6a5f9e", aoFrom: 0.085, aoTo: 0.115,   // a near step: the blurred AO becomes one hard-edged tone
  fogStart: 7, fogDensity: 0.05, fogSky: 0.3,   // fogSky: where between skyBot (0) and skyTop (1) the fog colour sits
  rimColor: [0.95, 0.76, 0.5], emissiveBoost: 1.7, bloomMix: [0.55, 0.75, 0.95],
};
let RAMP = null;   // the two-tone ramp of the stage in use (set by createStage)
// a painting light: full inside half its reach x 1.25, full to its reach, nothing past it (hard bands, as raea paints a lamp)
THREE.ShaderChunk.lights_pars_begin = THREE.ShaderChunk.lights_pars_begin.replace(/float getDistanceAttenuation\([^)]*\)\s*\{[\s\S]*?return distanceFalloff;\s*\}/, "float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) { if ( cutoffDistance <= 0.0 ) return 1.0; return lightDistance < cutoffDistance * 0.5 ? 1.25 : ( lightDistance < cutoffDistance ? 1.0 : 0.0 ); }");
if (!THREE.ShaderChunk.lights_pars_begin.includes("cutoffDistance * 0.5")) throw new Error("light patch did not apply");
THREE.ShaderChunk.gradientmap_pars_fragment = THREE.ShaderChunk.gradientmap_pars_fragment.replace("vec3( texture2D( gradientMap, coord ).r )", "texture2D( gradientMap, coord ).rgb");

// ---- the effects that live in the materials. Every patched material shares these uniform objects; the stage sets them each frame.
export const FXU = {
  uNoise: { value: 0 }, uBump: { value: 0 }, uWet: { value: 0 }, uRefl: { value: 0 }, uSss: { value: 0 }, uRim: { value: 0 },
  uFlip: { value: 1 }, uHorizon: { value: 0.5 }, tRefl: { value: null }, uRes: { value: new THREE.Vector2(W, H) }, uKeyW: { value: new THREE.Vector3(0, 1, 0) },
  uSkyTop: { value: new THREE.Color() }, uSkyBot: { value: new THREE.Color() }, uRimCol: { value: new THREE.Vector3(...FX_TUNE.rimColor) }, uPuddle: { value: new THREE.Vector4(...FX_TUNE.puddle) },
  uPaver: { value: new THREE.Vector2(...FX_TUNE.paver) }, uJoint: { value: FX_TUNE.joint },
};
const NOISE = `
float fh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float fn(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*(3.0-2.0*f); return mix(mix(fh(i), fh(i+vec2(1,0)), u.x), mix(fh(i+vec2(0,1)), fh(i+vec2(1,1)), u.x), u.y); }
float fbm(vec2 p){ return 0.5*fn(p) + 0.3*fn(p*2.13+7.1) + 0.2*fn(p*4.31+13.7); }`;
const HEAD = `varying vec3 vWp; uniform float uNoise, uBump, uWet, uRefl, uSss, uRim, uHorizon; uniform sampler2D tRefl; uniform vec2 uRes; uniform vec3 uKeyW, uSkyTop, uSkyBot, uRimCol; uniform vec4 uPuddle; uniform vec2 uPaver; uniform float uJoint;${NOISE}\n`;
const VIEW = `
#if NUM_DIR_LIGHTS > 0
  vec3 Lk = directionalLights[0].direction;
#else
  vec3 Lk = vec3(0.0, 1.0, 0.0);
#endif
  vec3 Vv = normalize(vViewPosition);`;
/** What each kind of surface adds: `color` after the base colour, `normal` after the normal, `light` after the lighting. */
const KINDS = {
  // 08 rim: a hard band of a third, brighter tone where the surface turns away from the camera on the key light's side.
  // It is a back light: it is there only when the key light comes from behind the scene (Lk.z < 0 in view space). With
  // the key light on the camera's side the band would cover the whole body, so it fades out.
  hero: { light: `{${VIEW}
    float band = step(0.3, 1.0 - saturate(dot(normal, Vv))) * step(-0.3, dot(normal, Lk)) * smoothstep(0.2, 0.5, -Lk.z);   // -0.3: the low sun is behind the scene, so the band wraps a little onto the side the camera sees
    outgoingLight = mix(outgoingLight, diffuseColor.rgb * 0.45 + uRimCol, band * uRim); }` },
  // 06 translucency: the unlit side near the terminator (the thin part of a leaf ball) takes a warm transmitted tone
  leaf: { light: `{${VIEW}
    float back = -dot(normal, Lk), into = saturate(dot(Vv, -Lk));
    float thin = step(0.0, back) * step(back, 0.5 + 0.3 * into);
    outgoingLight = mix(outgoingLight, diffuseColor.rgb * vec3(1.9, 1.42, 0.4) + vec3(0.14, 0.08, 0.0), thin * uSss); }` },
  // 01 noise on a wall: blotches, runs and specks in world space
  stone: { color: `
    vec2 sq = vec2(vWp.x + vWp.z, vWp.y); float sw = max(fwidth(sq.x), fwidth(sq.y));
    float sBlot = smoothstep(0.54, 0.55 + sw, fbm(sq * 2.3 + 5.0)), sRun = smoothstep(0.57, 0.59 + sw, fbm(sq * vec2(2.6, 0.7) + 9.0));
    float sSpeck = step(0.82, fn(sq * 46.0)) * (1.0 - smoothstep(0.006, 0.03, sw));
    diffuseColor.rgb *= mix(1.0, mix(1.0, 0.95, sBlot) * mix(1.0, 0.92, sRun) * mix(1.0, 0.84, sSpeck), uNoise);` },
  // the paving: 01 noise, 02 bump (joints), 03 wet and dry, 07 the mirror in the wet parts
  paving: {
    color: `
    vec2 gp = vWp.xz; float gw = max(fwidth(gp.x), fwidth(gp.y)), gNear = 1.0 - smoothstep(0.006, 0.03, gw), gMid = 1.0 - smoothstep(0.02, 0.09, gw);
    vec2 gs = uPaver, gq = gp / gs; gq.x += 0.5 * mod(floor(gq.y), 2.0);
    vec2 gid = floor(gq), gf = fract(gq), gE = min(gf, 1.0 - gf) * gs; float gD = min(gE.x, gE.y);
    vec2 gOut = gE.x < gE.y ? vec2(gf.x < 0.5 ? -1.0 : 1.0, 0.0) : vec2(0.0, gf.y < 0.5 ? -1.0 : 1.0);   // from the stone's centre to its nearest edge
    vec2 gpd = gp - uPuddle.xy; float gWn = fbm(gp * 0.55 + 11.3) + 0.07 * fn(gp * 3.1) + uPuddle.w * exp(-dot(gpd, gpd) / uPuddle.z);
    float wetM = smoothstep(0.6, 0.615 + gw, gWn) * uWet, wetEdge = smoothstep(0.575, 0.59, gWn) * (1.0 - smoothstep(0.6, 0.615, gWn)) * uWet;
    diffuseColor.rgb *= 1.0 - uJoint * (1.0 - smoothstep(0.004, 0.005 + gw, gD)) * gNear;   // the flat joint line of the paving, there with every effect off
    float gTone = floor(fh(gid + 3.7) * 3.0) * 0.5, gBlot = smoothstep(0.52, 0.53 + gw, fbm(gp * 0.8 + 2.0));
    float gSpeck = step(0.8, fn(gp * 42.0)) * gNear, gFleck = step(0.86, fn(gp * 33.0 + 9.0)) * gNear;
    diffuseColor.rgb *= mix(1.0, mix(0.89, 1.07, gTone) * mix(1.0, 0.93, gBlot) * mix(1.0, 0.8, gSpeck) * mix(1.0, 1.1, gFleck), uNoise * mix(0.3, 1.0, gMid));
    float gBz = gNear * uBump * (1.0 - 0.8 * wetM), gBev = 1.0 - smoothstep(0.022, 0.026 + gw, gD), gPit = 1.0 - smoothstep(0.008, 0.01 + gw, gD), gSide = dot(gOut, normalize(uKeyW.xz));
    diffuseColor.rgb *= mix(1.0, 0.58, gPit * gBz) * mix(1.0, 0.72, gBev * (1.0 - gPit) * step(gSide, -0.15) * gBz) * mix(1.0, 1.24, gBev * (1.0 - gPit) * step(0.15, gSide) * gBz);
    diffuseColor.rgb *= mix(vec3(1.0), vec3(0.42, 0.45, 0.6), wetM) * (1.0 - 0.34 * wetEdge);`,
    normal: `normal = normalize(normal + mat3(viewMatrix) * vec3(gOut.x, 0.0, gOut.y) * gBev * gBz * 0.9);`,
    light: `{${VIEW}
    float sheen = pow(saturate(dot(normal, normalize(Vv + Lk))), 26.0) + (fn(gp * 7.0) - 0.5) * 0.3;
    outgoingLight += vec3(1.0, 0.84, 0.62) * 0.5 * step(0.4, sheen) * wetM * step(0.02, dot(reflectedLight.directDiffuse, vec3(1.0)));
    outgoingLight += mix(uSkyBot, vec3(1.0), 0.35) * 0.2 * step(0.74 + (fn(gp * 5.0) - 0.5) * 0.14, 1.0 - saturate(dot(normal, Vv))) * wetM;   // seen flat, a wet stone shines with the low sky
    if (uRefl > 0.001) { vec2 suv = gl_FragCoord.xy / uRes, wob = (vec2(fn(gp * 4.0 + 3.0), fn(gp * 4.0 + 31.0)) - 0.5) * vec2(0.008, 0.02);
      vec4 rf = texture2D(tRefl, suv + wob);
      vec3 rc = rf.rgb + mix(uSkyBot, uSkyTop, smoothstep(0.35, 0.95, 2.0 * uHorizon - suv.y)) * (1.0 - min(rf.a, 1.0));
      outgoingLight = mix(outgoingLight, rc * vec3(0.8, 0.82, 0.92), wetM * uRefl * mix(0.5, 0.92, pow(1.0 - saturate(dot(normal, Vv)), 2.0))); } }`,
  },
};
/** Adds one kind's effects to a toon shader. brain.js calls it for the hair, which has its own onBeforeCompile. */
export function fxPatch(sh, kind) {
  const k = KINDS[kind]; if (!k) throw new Error(`Unknown surface kind "${kind}". Use one of: ${Object.keys(KINDS).join(", ")}`);
  Object.assign(sh.uniforms, FXU);
  sh.vertexShader = "varying vec3 vWp; uniform float uFlip;\n" + sh.vertexShader.replace("#include <project_vertex>", `#include <project_vertex>
  { vec4 wp = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    wp = instanceMatrix * wp;
  #endif
    vWp = (modelMatrix * wp).xyz; vWp.y *= uFlip; }`);
  let fs = HEAD + sh.fragmentShader;
  const after = (chunk, code) => { if (!code) return; const tag = `#include <${chunk}>`; if (!fs.includes(tag)) throw new Error(`fx patch: no ${tag} in the shader`); fs = fs.replace(tag, `${tag}\n${code}`); };
  after("color_fragment", k.color); after("normal_fragment_maps", k.normal);
  if (k.light) fs = fs.replace("#include <opaque_fragment>", `${k.light}\n#include <opaque_fragment>`);
  sh.fragmentShader = fs;
}
const MAT = new Map(), EMIS = [];
/** kind: what the surface is, for the effects: "paving", "stone", "leaf" or "hero" (the default of the hero pass). See KINDS. */
export const mat = (pass, c, kind = pass === "hero" ? "hero" : "") => { const k = pass + c + kind; if (!MAT.has(k)) { const m = pass === "flat" ? new THREE.MeshBasicMaterial({ color: c }) : new THREE.MeshToonMaterial({ color: c, gradientMap: RAMP });
  if (kind && pass !== "flat") { m.onBeforeCompile = (sh) => fxPatch(sh, kind); m.customProgramCacheKey = () => `fx-${kind}`; } MAT.set(k, m); } return MAT.get(k); };
/** A surface that gives light (a bulb, a lit window). Its colour is scaled up with the bloom strength, and only these bloom. */
export const emissive = (c) => { const m = new THREE.MeshBasicMaterial({ color: c }); m.userData.base = new THREE.Color(c); EMIS.push(m); return m; };
export const glowMat = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
const MASK_VS = `varying float vD; void main(){ vec4 p = vec4(position, 1.0);
#ifdef USE_INSTANCING
  p = instanceMatrix * p;
#endif
  vec4 mv = modelViewMatrix * p; vD = -mv.z; gl_Position = projectionMatrix * mv; }`;
// the mask target: r = hero, g = view depth, b = 1 flat, 2 emissive
const maskMat = (hero, b) => new THREE.ShaderMaterial({ vertexShader: MASK_VS, fragmentShader: `varying float vD; void main(){ gl_FragColor = vec4(${hero ? "1.0" : "0.0"}, vD, ${b.toFixed(1)}, 1.0); }`, side: THREE.DoubleSide });
const MASKS = { scene: maskMat(false, 0), hero: maskMat(true, 0), flat: maskMat(false, 1), glow: maskMat(false, 2) };
const QUAD_VS = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";
// 10 bloom, step 1: keep only the emissive surfaces, at a quarter of the size (each pixel = the mean of 4 x 4)
const BRIGHT = `uniform sampler2D tColor, tMask; uniform vec2 px; varying vec2 vUv;
void main(){ vec3 s = vec3(0.0); for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) { vec2 u = vUv + (vec2(float(i), float(j)) - 1.5) * px; s += texture2D(tColor, u).rgb * step(1.5, texture2D(tMask, u).b); } gl_FragColor = vec4(s / 16.0, 1.0); }`;
// 10 bloom, step 2: a 9-tap blur along dir
const BLUR = `uniform sampler2D tSrc; uniform vec2 dir; varying vec2 vUv;
void main(){ vec3 s = texture2D(tSrc, vUv).rgb * 0.227027; s += (texture2D(tSrc, vUv + dir).rgb + texture2D(tSrc, vUv - dir).rgb) * 0.1945946; s += (texture2D(tSrc, vUv + dir * 2.0).rgb + texture2D(tSrc, vUv - dir * 2.0).rgb) * 0.1216216;
  s += (texture2D(tSrc, vUv + dir * 3.0).rgb + texture2D(tSrc, vUv - dir * 3.0).rgb) * 0.054054; s += (texture2D(tSrc, vUv + dir * 4.0).rgb + texture2D(tSrc, vUv - dir * 4.0).rgb) * 0.016216; gl_FragColor = vec4(s, 1.0); }`;
// 04 ambient occlusion from the depth alone, at half the size: the view position of a pixel, its normal from the nearer
// neighbours, 16 taps on a spiral that is turned per pixel. The stage blurs the result, so the turn leaves no grain.
const AO = `uniform sampler2D tMask; uniform vec2 res, uProj; uniform float uAoR; varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec3 vp(vec2 uv){ float d = texture2D(tMask, uv).g; d = d > 0.0 ? d : 1e4; return vec3((uv * 2.0 - 1.0) * uProj * d, -d); }
void main(){
  vec3 P = vp(vUv); if (P.z < -60.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; } vec2 px = 1.0 / res;
  vec3 x1 = vp(vUv + vec2(px.x, 0.0)) - P, x2 = P - vp(vUv - vec2(px.x, 0.0)), y1 = vp(vUv + vec2(0.0, px.y)) - P, y2 = P - vp(vUv - vec2(0.0, px.y));
  vec3 N = normalize(cross(abs(x1.z) < abs(x2.z) ? x1 : x2, abs(y1.z) < abs(y2.z) ? y1 : y2));
  float rUv = min(uAoR / (-P.z * uProj.y * 2.0), 0.08), occ = 0.0, turn = h(gl_FragCoord.xy) * 6.2831853;
  for (int i = 0; i < 16; i++) { float a = float(i) * 2.399963 + turn, rr = sqrt((float(i) + 0.5) / 16.0); vec2 o = vec2(cos(a) * res.y / res.x, sin(a)) * rr * rUv;
    vec3 v = vp(vUv + o) - P; float l = length(v); occ += max(0.0, dot(v, N) / (l + 1e-4) - 0.14) * (1.0 - smoothstep(uAoR * 0.8, uAoR * 1.8, l)); }
  gl_FragColor = vec4(vec3(occ / 16.0), 1.0);
}`;
const POST = `
uniform sampler2D tColor, tMask, tAo, tB1, tB2, tB3; uniform vec2 res; uniform float near, seed, eps, vig, uOpen, uAo, uFog, uBloom, uTone, uExposure, uAoFrom, uAoTo, uFogStart, uFogDen;
uniform vec3 skyTop, skyBot, uAoTint, uFogCol, uBloomMix; varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), u.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), u.x), u.y); }
float dep(vec4 m){ return m.g > 0.0 ? m.g : 1e20; }
float wd(float d){ return clamp(near / max(d, 0.0001), 0.4, 1.0); }
// 11 ACES filmic (the fit by Stephen Hill that three.js uses)
vec3 rrt(vec3 v){ vec3 a = v * (v + 0.0245786) - 0.000090537, b = v * (0.983729 * v + 0.4329510) + 0.238081; return a / b; }
vec3 aces(vec3 c){ c *= uExposure / 0.6; c = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777) * c; c = rrt(c); return clamp(mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602) * c, 0.0, 1.0); }
void main(){
  vec2 px = 1.0 / res; float k = res.y / 1080.0, ink = 1.7 * k;
  vec2 uv = vUv + (vec2(n(vUv*res/7.0 + seed), n(vUv*res/7.0 + 40.0 + seed)) - 0.5) * 1.6 * px;   // only the line wanders
  vec4 m = texture2D(tMask, uv); float d0 = dep(m), dIn = 99.0;
  if (d0 < 150.0) for (int a = 0; a < 12; a++) { vec2 dir = vec2(cos(float(a)*0.5235988), sin(float(a)*0.5235988));
    for (int s = 1; s <= 4; s++) { float r = float(s) / 4.0 * (ink + 1.0) / wd(d0); vec4 q = texture2D(tMask, uv + dir * r * px); float dq = dep(q);
      // an open set: where the surface goes on flat through this pixel (1/depth is a straight line on a plane), the far side is no edge. Without it a long ground inks itself from 12 m on.
      float dn = d0; if (uOpen > 0.5) { float dp = 1.0 / max(2.0 / d0 - 1.0 / dep(texture2D(tMask, uv - dir * r * px)), 1e-6); dn = max(d0, min(dp, d0 * 4.0)); }
      if (dq > dn * 1.035 + eps || (q.r != m.r && dq > dn * 1.004 + eps * 0.3)) dIn = min(dIn, r * wd(d0)); } }
  vec3 col = texture2D(tColor, vUv).rgb; float dC = texture2D(tMask, vUv).g;
  if (dC > 0.0 && uAo > 0.001 && texture2D(tMask, vUv).r < 0.5) col *= mix(vec3(1.0), uAoTint, smoothstep(uAoFrom, uAoTo, texture2D(tAo, vUv).r) * uAo);   // not on the hero pass: there it smears the cel tones
  if (dC <= 0.0) col = mix(skyBot, skyTop, smoothstep(0.35, 0.95, vUv.y)) + col;
  col = mix(col, vec3(0.008, 0.012, 0.035), 1.0 - smoothstep(ink - 0.5, ink + 0.5, dIn));
  float mB = texture2D(tMask, vUv).b;
  if (dC > 0.0 && uFog > 0.001 && (mB < 0.5 || mB > 1.5)) col = mix(col, uFogCol, min(1.0, uFog * (1.0 - exp(-max(dC - uFogStart, 0.0) * uFogDen))));          // 09 fog, the line fades with it. Not on the flat pass: a moon or a skyline behind a window is sky
  if (uBloom > 0.001) col += (texture2D(tB1, vUv).rgb * uBloomMix.x + texture2D(tB2, vUv).rgb * uBloomMix.y + texture2D(tB3, vUv).rgb * uBloomMix.z) * uBloom;   // 10 bloom, never inked
  if (uTone > 0.001) col = mix(col, aces(col), uTone);
  col = mix(vec3(dot(col, vec3(0.2126, 0.7152, 0.0722))), col, 1.14);
  float v = distance(vUv, vec2(0.5, 0.52)); col *= 1.0 - vig * smoothstep(0.4, 1.0, v);
  col *= 1.0 - 0.05 * (h(vUv * res + seed) - 0.5);
  gl_FragColor = vec4(max(col, 0.0), 1.0);
  #include <colorspace_fragment>
}`;
export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (r, h, r2 = r) => new THREE.CylinderGeometry(r2, r, h, 36), ball = (r) => new THREE.SphereGeometry(r, 36, 24), rbox = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 5, r);
/** o: pass ("scene", "hero", "flat", "glow", "fx"), kind (see mat), mat, r, s, shadow. */
export function add(parent, geo, c, p = [0, 0, 0], o = {}) { const pass = o.pass ?? "scene", m = new THREE.Mesh(geo, o.mat ?? mat(pass, c, o.kind)); m.position.set(...p); if (o.r) m.rotation.set(...o.r); if (o.s) m.scale.set(...o.s);
  m.userData.pass = pass; m.castShadow = pass !== "flat" && pass !== "fx" && pass !== "glow" && o.shadow !== false; m.receiveShadow = pass === "scene"; parent.add(m); return m; }
export const group = (parent, p = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set(...p); parent.add(g); return g; };
export const HERO = { pass: "hero" }, FLAT = { pass: "flat" }, FX = (m) => ({ pass: "fx", mat: m }), GLOW = (c) => ({ pass: "glow", mat: emissive(c) });
export function disc(size, stops) { const c = document.createElement("canvas"); c.width = c.height = size; const x = c.getContext("2d"), g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2); stops.forEach(([o, col]) => g.addColorStop(o, col)); x.fillStyle = g; x.fillRect(0, 0, size, size); return new THREE.CanvasTexture(c); }
export function star(size) { const c = document.createElement("canvas"); c.width = c.height = size; const x = c.getContext("2d"), m = size / 2; x.fillStyle = "#fff"; x.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, r = i % 2 ? m * 0.09 : m; x.lineTo(m + Math.cos(a) * r, m + Math.sin(a) * r); } x.fill(); return new THREE.CanvasTexture(c); }
export const sprite = (tex, c, o) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: c, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); s.userData.pass = "fx"; return s; };

/**
 * The stage: renderer, scene, camera, the key light and the page over the picture. render({ near, eps, seed, vig, page, fx })
 * draws one frame: near is the distance (m) at which the ink line has its full width, eps the smallest depth step that
 * counts as an edge (0.02 for rooms, 0.0015 for a macro shot), page the labels (see page.js).
 * o.fx   the channel's render effects: the content of .motion/render-fx.json (`strengths` and `params.tone.exposure`).
 *        Without it the stage uses FX_OFF. render({ fx: { id: 0..1 } }) scales single effects for one frame (a fade).
 * o.tune values of FX_TUNE that this set changes (its puddle, its fog distance).
 * o.open true for a set with a long ground to the horizon: the far side of a flat surface is then no ink edge.
 * A mesh with userData.noMirror = true (the ground) is left out of the mirror picture.
 */
export function createStage(root, fontUrl, mood = MOODS.night, o = {}) {
  for (const k of Object.keys(o)) if (!["fx", "tune", "open"].includes(k)) throw new Error(`createStage: unknown option "${k}". Use: fx, tune, open`);
  for (const k of Object.keys(o.tune ?? {})) if (!(k in FX_TUNE)) throw new Error(`createStage: unknown tune value "${k}". Use: ${Object.keys(FX_TUNE).join(", ")}`);
  const WRITE = "Write .motion/render-fx.json again: node motion-video-plugin/scripts/render-fx.mjs <channel> cel-3d --write <project>";
  if (o.fx) for (const id of Object.keys(FX_OFF)) if (typeof o.fx.strengths?.[id] !== "number") throw new Error(`createStage: fx has no strength for "${id}". ${WRITE}`);
  if (o.fx && typeof o.fx.params?.tone?.exposure !== "number") throw new Error(`createStage: fx has no params.tone.exposure. ${WRITE}`);
  const BASE = { ...FX_OFF, ...o.fx?.strengths }, T = { ...FX_TUNE, ...o.tune }, exposure = o.fx ? o.fx.params.tone.exposure : 1;
  const S = lin(mood.shadow), M = lin(mood.mid), Lt = lin(mood.lit), keyC = Lt.map((v, i) => (v - S[i]) / (1 - S[i])), lampC = mood.lamp.map((v, i) => Math.max(0, (v - S[i]) / (1 - S[i])) / 1.25);
  RAMP = new THREE.DataTexture(new Float32Array([...M.map((v, i) => (v - S[i]) / keyC[i]), 1, ...S.map((v) => 1 - v), 1]), 2, 1, THREE.RGBAFormat, THREE.FloatType); RAMP.needsUpdate = true;
  root.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px;overflow:hidden`;
  const canvas = document.createElement("canvas"); canvas.width = W; canvas.height = H; canvas.style.cssText = "position:absolute;left:0;top:0"; root.append(canvas);
  const r = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(W, H, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.BasicShadowMap;
  const gl = r.getContext(), scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 400), page = buildPage(root, fontUrl);
  scene.add(new THREE.AmbientLight(new THREE.Color(...S), Math.PI));
  const key = new THREE.DirectionalLight(new THREE.Color().setRGB(...keyC), Math.PI); key.position.set(-3.2, 5.5, -3.4); key.target.position.set(0.2, 1, 0.3); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0015; key.shadow.normalBias = 0.02; Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.5, far: 20 }); scene.add(key, key.target);
  const half = { type: THREE.HalfFloatType }, color = new THREE.WebGLRenderTarget(W, H, { ...half, samples: 4 }), mirror = new THREE.WebGLRenderTarget(W, H, { ...half, samples: 4 }), mask = new THREE.WebGLRenderTarget(W, H, { type: BASE.ao > 0 || o.open ? THREE.FloatType : THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });   // full floats for AO and a long ground: half floats step the depth by 8 mm at 8 m, and the AO shows it as stripes
  const aos = [0, 1].map(() => new THREE.WebGLRenderTarget(W / 2, H / 2, { ...half, depthBuffer: false }));
  const blooms = [4, 8, 16].map((d) => [0, 1].map(() => new THREE.WebGLRenderTarget(Math.round(W / d), Math.round(H / d), { ...half, depthBuffer: false })));
  const skyTop = new THREE.Color(mood.skyTop), skyBot = new THREE.Color(mood.skyBot);
  FXU.tRefl.value = mirror.texture; FXU.uSkyTop.value.copy(skyTop); FXU.uSkyBot.value.copy(skyBot); FXU.uRimCol.value.set(...T.rimColor); FXU.uPuddle.value.set(...T.puddle); FXU.uPaver.value.set(...T.paver); FXU.uJoint.value = T.joint;
  const U = { tColor: { value: color.texture }, tMask: { value: mask.texture }, res: { value: new THREE.Vector2(W, H) }, near: { value: 4 }, seed: { value: 0 }, eps: { value: 0.03 }, vig: { value: 0.5 }, skyTop: { value: skyTop }, skyBot: { value: skyBot },
    tAo: { value: aos[0].texture }, tB1: { value: blooms[0][0].texture }, tB2: { value: blooms[1][0].texture }, tB3: { value: blooms[2][0].texture }, uProj: { value: new THREE.Vector2(1, 1) }, uOpen: { value: o.open ? 1 : 0 }, uAo: { value: 0 }, uFog: { value: 0 }, uBloom: { value: 0 }, uTone: { value: 0 },
    uExposure: { value: exposure }, uAoR: { value: T.aoRadius }, uAoFrom: { value: T.aoFrom }, uAoTo: { value: T.aoTo }, uAoTint: { value: new THREE.Color(T.aoTint) }, uFogStart: { value: T.fogStart }, uFogDen: { value: T.fogDensity },
    uFogCol: { value: skyBot.clone().lerp(skyTop, T.fogSky) }, uBloomMix: { value: new THREE.Vector3(...T.bloomMix) } };
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), post = new THREE.Scene(); post.add(quad);
  const shader = (fragmentShader, uniforms) => new THREE.ShaderMaterial({ uniforms, vertexShader: QUAD_VS, fragmentShader, depthTest: false, depthWrite: false });
  const postMat = shader(POST, U), brightMat = shader(BRIGHT, { tColor: U.tColor, tMask: U.tMask, px: { value: new THREE.Vector2(1 / W, 1 / H) } }), aoMat = shader(AO, { tMask: U.tMask, res: U.res, uProj: U.uProj, uAoR: U.uAoR }), blurMat = shader(BLUR, { tSrc: { value: null }, dir: { value: new THREE.Vector2() } });
  const ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), keep = new Map(), hidden = [], ready = document.fonts.load('900 40px "Nunito"'), far = new THREE.Vector3(), aim = new THREE.Vector3();
  const fill = (material, target) => { quad.material = material; r.setRenderTarget(target); r.render(post, ortho); };
  const blur = (src, [a, b]) => {   // along x from src into b, then along y from b into a
    blurMat.uniforms.tSrc.value = src.texture; blurMat.uniforms.dir.value.set(1 / a.width, 0); fill(blurMat, b); blurMat.uniforms.tSrc.value = b.texture; blurMat.uniforms.dir.value.set(0, 1 / a.height); fill(blurMat, a); };
  function render(o = {}) {
    const fx = {}; for (const id of Object.keys(FX_OFF)) fx[id] = Math.min(FX_MAX[id], Math.max(0, BASE[id] * (o.fx?.[id] ?? 1)));
    for (const k of ["near", "eps", "seed", "vig"]) if (o[k] !== undefined) U[k].value = o[k];
    page(o.page ?? []);
    // the strengths, all of them on every frame, so a frame never depends on the one drawn before it
    FXU.uNoise.value = fx.noise; FXU.uBump.value = fx.bump; FXU.uWet.value = fx.wet; FXU.uRefl.value = fx.refl; FXU.uSss.value = fx.sss; FXU.uRim.value = fx.rim;
    U.uAo.value = fx.ao; U.uFog.value = fx.fog; U.uBloom.value = fx.bloom; U.uTone.value = fx.tone; key.shadow.intensity = fx.shadow;
    for (const m of EMIS) m.color.copy(m.userData.base).multiplyScalar(1 + T.emissiveBoost * fx.bloom);
    cam.updateMatrixWorld(); const t = Math.tan((cam.fov * Math.PI) / 360); U.uProj.value.set(t * cam.aspect, t);
    cam.getWorldDirection(aim); aim.y = 0; aim.normalize(); FXU.uHorizon.value = far.copy(cam.position).addScaledVector(aim, 1e5).project(cam).y * 0.5 + 0.5;
    FXU.uKeyW.value.copy(key.position).sub(key.target.position).normalize();
    // 07 the mirror picture: the same camera looks at the world turned upside down through the ground (y = 0), without the ground
    if (fx.refl > 0.001 && fx.wet > 0.001) { r.setClearColor(0, 0); r.setRenderTarget(mirror); hidden.length = 0; scene.traverse((m) => { if (m.userData.noMirror && m.visible) { hidden.push(m); m.visible = false; } });
      scene.scale.y = -1; FXU.uFlip.value = -1; r.render(scene, cam); scene.scale.y = 1; FXU.uFlip.value = 1; hidden.forEach((m) => { m.visible = true; }); }
    r.setRenderTarget(color); r.setClearColor(0, 1); r.render(scene, cam);
    keep.clear(); hidden.length = 0; scene.traverse((m) => { if (m.isSprite || m.userData.pass === "fx") { if (m.visible) { hidden.push(m); m.visible = false; } } else if (m.isMesh) { keep.set(m, m.material); m.material = MASKS[m.userData.pass ?? "scene"]; } });
    const sh = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; r.setRenderTarget(mask); r.render(scene, cam); r.shadowMap.autoUpdate = sh; keep.forEach((mt, m) => { m.material = mt; }); hidden.forEach((m) => { m.visible = true; });
    if (fx.ao > 0.001) { fill(aoMat, aos[0]); blur(aos[0], aos); }
    // 10 bloom: the emissive surfaces only, blurred at a quarter, an eighth and a sixteenth of the size
    if (fx.bloom > 0.001) { fill(brightMat, blooms[0][0]); blur(blooms[0][0], blooms[0]); blur(blooms[0][0], blooms[1]); blur(blooms[1][0], blooms[2]); }
    fill(postMat, null); gl.finish();
  }
  return { renderer: r, scene, cam, key, lampColor: new THREE.Color().setRGB(...lampC), render, ready };
}
