// 3D Cel Tinta (staging "cel-3d"): a 3D world drawn as flat cel tones with a thin ink line, in three.js for Remotion.
// The look: every surface is its own colour where the key light reaches it, x mid where it is turned away, x shadow in a
// cast shadow (hard edges). A painting lamp (PointLight with a distance) adds hard warm bands. One post pass draws a
// thin ink line on every near edge, with a little wander, paper grain and a vignette. Glows are added, never inked.
// A video writes src/cel/film.js (start from film.example.js) and mounts it with CelFilm.tsx.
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
let RAMP = null;   // the two-tone ramp of the stage in use (set by createStage)
// a painting light: full inside half its reach x 1.25, full to its reach, nothing past it (hard bands, as raea paints a lamp)
THREE.ShaderChunk.lights_pars_begin = THREE.ShaderChunk.lights_pars_begin.replace(/float getDistanceAttenuation\([^)]*\)\s*\{[\s\S]*?return distanceFalloff;\s*\}/, "float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) { if ( cutoffDistance <= 0.0 ) return 1.0; return lightDistance < cutoffDistance * 0.5 ? 1.25 : ( lightDistance < cutoffDistance ? 1.0 : 0.0 ); }");
if (!THREE.ShaderChunk.lights_pars_begin.includes("cutoffDistance * 0.5")) throw new Error("light patch did not apply");
THREE.ShaderChunk.gradientmap_pars_fragment = THREE.ShaderChunk.gradientmap_pars_fragment.replace("vec3( texture2D( gradientMap, coord ).r )", "texture2D( gradientMap, coord ).rgb");
const MAT = new Map();
export const mat = (pass, c) => { const k = pass + c; if (!MAT.has(k)) MAT.set(k, pass === "flat" ? new THREE.MeshBasicMaterial({ color: c }) : new THREE.MeshToonMaterial({ color: c, gradientMap: RAMP })); return MAT.get(k); };
export const glowMat = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
const MASK_VS = `varying float vD; void main(){ vec4 p = vec4(position, 1.0);
#ifdef USE_INSTANCING
  p = instanceMatrix * p;
#endif
  vec4 mv = modelViewMatrix * p; vD = -mv.z; gl_Position = projectionMatrix * mv; }`;
const maskMat = (hero, flat) => new THREE.ShaderMaterial({ vertexShader: MASK_VS, fragmentShader: `varying float vD; void main(){ gl_FragColor = vec4(${hero ? "1.0" : "0.0"}, vD, ${flat ? "1.0" : "0.0"}, 1.0); }`, side: THREE.DoubleSide });
const MASKS = { scene: maskMat(false, false), hero: maskMat(true, false), flat: maskMat(false, true) };
const POST = `
uniform sampler2D tColor, tMask; uniform vec2 res; uniform float near, seed, eps, vig; uniform vec3 skyTop, skyBot; varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), u.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), u.x), u.y); }
float dep(vec4 m){ return m.g > 0.0 ? m.g : 1e20; }
float wd(float d){ return clamp(near / max(d, 0.0001), 0.4, 1.0); }
void main(){
  vec2 px = 1.0 / res; float k = res.y / 1080.0, ink = 1.7 * k;
  vec2 uv = vUv + (vec2(n(vUv*res/7.0 + seed), n(vUv*res/7.0 + 40.0 + seed)) - 0.5) * 1.6 * px;   // only the line wanders
  vec4 m = texture2D(tMask, uv); float d0 = dep(m), dIn = 99.0;
  if (d0 < 150.0) for (int a = 0; a < 12; a++) { vec2 dir = vec2(cos(float(a)*0.5235988), sin(float(a)*0.5235988));
    for (int s = 1; s <= 4; s++) { float r = float(s) / 4.0 * (ink + 1.0) / wd(d0); vec4 q = texture2D(tMask, uv + dir * r * px); float dq = dep(q);
      if (dq > d0 * 1.035 + eps || (q.r != m.r && dq > d0 * 1.004 + eps * 0.3)) dIn = min(dIn, r * wd(d0)); } }
  vec3 col = texture2D(tColor, vUv).rgb;
  if (texture2D(tMask, vUv).g <= 0.0) col = mix(skyBot, skyTop, smoothstep(0.35, 0.95, vUv.y)) + col;
  col = mix(col, vec3(0.008, 0.012, 0.035), 1.0 - smoothstep(ink - 0.5, ink + 0.5, dIn));
  col = mix(vec3(dot(col, vec3(0.2126, 0.7152, 0.0722))), col, 1.14);
  float v = distance(vUv, vec2(0.5, 0.52)); col *= 1.0 - vig * smoothstep(0.4, 1.0, v);
  col *= 1.0 - 0.05 * (h(vUv * res + seed) - 0.5);
  gl_FragColor = vec4(max(col, 0.0), 1.0);
  #include <colorspace_fragment>
}`;
export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (r, h, r2 = r) => new THREE.CylinderGeometry(r2, r, h, 36), ball = (r) => new THREE.SphereGeometry(r, 36, 24), rbox = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 5, r);
export function add(parent, geo, c, p = [0, 0, 0], o = {}) { const pass = o.pass ?? "scene", m = new THREE.Mesh(geo, o.mat ?? mat(pass, c)); m.position.set(...p); if (o.r) m.rotation.set(...o.r); if (o.s) m.scale.set(...o.s);
  m.userData.pass = pass; m.castShadow = pass !== "flat" && pass !== "fx" && o.shadow !== false; m.receiveShadow = pass === "scene"; parent.add(m); return m; }
export const group = (parent, p = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set(...p); parent.add(g); return g; };
export const HERO = { pass: "hero" }, FLAT = { pass: "flat" }, FX = (m) => ({ pass: "fx", mat: m });
export function disc(size, stops) { const c = document.createElement("canvas"); c.width = c.height = size; const x = c.getContext("2d"), g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2); stops.forEach(([o, col]) => g.addColorStop(o, col)); x.fillStyle = g; x.fillRect(0, 0, size, size); return new THREE.CanvasTexture(c); }
export function star(size) { const c = document.createElement("canvas"); c.width = c.height = size; const x = c.getContext("2d"), m = size / 2; x.fillStyle = "#fff"; x.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, r = i % 2 ? m * 0.09 : m; x.lineTo(m + Math.cos(a) * r, m + Math.sin(a) * r); } x.fill(); return new THREE.CanvasTexture(c); }
export const sprite = (tex, c, o) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: c, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); s.userData.pass = "fx"; return s; };

/**
 * The stage: renderer, scene, camera, the key light and the page over the picture. render({ near, eps, seed, vig, page })
 * draws one frame: near is the distance (m) at which the ink line has its full width, eps the smallest depth step that
 * counts as an edge (0.02 for rooms, 0.0015 for a macro shot), page the labels (see page.js).
 */
export function createStage(root, fontUrl, mood = MOODS.night) {
  const S = lin(mood.shadow), M = lin(mood.mid), Lt = lin(mood.lit), keyC = Lt.map((v, i) => (v - S[i]) / (1 - S[i])), lampC = mood.lamp.map((v, i) => Math.max(0, (v - S[i]) / (1 - S[i])) / 1.25);
  RAMP = new THREE.DataTexture(new Float32Array([...M.map((v, i) => (v - S[i]) / keyC[i]), 1, ...S.map((v) => 1 - v), 1]), 2, 1, THREE.RGBAFormat, THREE.FloatType); RAMP.needsUpdate = true;
  root.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px;overflow:hidden`;
  const canvas = document.createElement("canvas"); canvas.width = W; canvas.height = H; canvas.style.cssText = "position:absolute;left:0;top:0"; root.append(canvas);
  const r = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(W, H, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.BasicShadowMap;
  const gl = r.getContext(), scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 400), page = buildPage(root, fontUrl);
  scene.add(new THREE.AmbientLight(new THREE.Color(...S), Math.PI));
  const key = new THREE.DirectionalLight(new THREE.Color().setRGB(...keyC), Math.PI); key.position.set(-3.2, 5.5, -3.4); key.target.position.set(0.2, 1, 0.3); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0015; key.shadow.normalBias = 0.02; Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.5, far: 20 }); scene.add(key, key.target);
  const color = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 }), mask = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  const U = { tColor: { value: color.texture }, tMask: { value: mask.texture }, res: { value: new THREE.Vector2(W, H) }, near: { value: 4 }, seed: { value: 0 }, eps: { value: 0.03 }, vig: { value: 0.5 }, skyTop: { value: new THREE.Color(mood.skyTop) }, skyBot: { value: new THREE.Color(mood.skyBot) } };
  const post = new THREE.Scene(); post.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: U, vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }", fragmentShader: POST })));
  const ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), keep = new Map(), hidden = [], ready = document.fonts.load('900 40px "Nunito"');
  function render(o = {}) {
    for (const k of ["near", "eps", "seed", "vig"]) if (o[k] !== undefined) U[k].value = o[k];
    page(o.page ?? []);
    r.setRenderTarget(color); r.setClearColor(0, 1); r.render(scene, cam);
    keep.clear(); hidden.length = 0; scene.traverse((m) => { if (m.isSprite || m.userData.pass === "fx") { if (m.visible) { hidden.push(m); m.visible = false; } } else if (m.isMesh) { keep.set(m, m.material); m.material = MASKS[m.userData.pass ?? "scene"]; } });
    const sh = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; r.setRenderTarget(mask); r.render(scene, cam); r.shadowMap.autoUpdate = sh; keep.forEach((mt, m) => { m.material = mt; }); hidden.forEach((m) => { m.visible = true; });
    r.setRenderTarget(null); r.render(post, ortho); gl.finish();
  }
  return { renderer: r, scene, cam, key, lampColor: new THREE.Color().setRGB(...lampC), render, ready };
}
