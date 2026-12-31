// Example film for the cel-3d staging: a 10-second scene from the Animation Video repo (25 Dec 2026). The badge, title
// and chips are placeholders.
// A night kitchen: a swaying pendant lamp that paints the wall, moonlight, a blinking skyline, a pull-back, a snap
// zoom, a whip to the spoon and a macro push into it. Copy it to src/cel/film.js and replace the set, the cast, the
// camera keys and the page. create() returns { draw(frame), ready, frames }; draw must be pure: same frame, same picture.
import * as THREE from "three";
import { FPS, HERO, FLAT, FX, MOODS, add, ball, box, c01, createStage, cyl, disc, glowMat, group, hash, lerp, mat, outExpo, pop, ramp, rbox, smooth, span, spring, sprite, star, v3 } from "./cel.js";
import WORDS from "../../public/audio/narration-words.json";
import RFX from "../../.motion/render-fx.json";   // the channel's render effects. Write it: node motion-video-plugin/scripts/render-fx.mjs <channel> cel-3d --write <project>

export const END = 300;
const SPOON = [0.5, 1.022, 0.14];   // the liquid's centre, in the room
// camera keys: [frame, eye, look, ease]
const K = [[0, [0.74, 1.22, 0.78], [0.5, 1.01, 0.14]], [46, [0.04, 1.52, 3.55], [0, 1.43, -0.3], "out"], [88, [0, 1.52, 3.35], [0, 1.43, -0.3]], [93, [-0.14, 1.62, 2.15], [-0.16, 1.62, -0.55], "snap"], [118, [-0.14, 1.62, 2.02], [-0.16, 1.62, -0.55]],
  [128, [0.82, 1.32, 0.98], [0.47, 1.02, 0.14], "snap"], [210, [0.74, 1.27, 0.86], [0.47, 1.02, 0.14]], [250, [SPOON[0] + 0.03, SPOON[1] + 0.2, SPOON[2] + 0.17], SPOON, "inout"], [299, [SPOON[0] - 0.025, SPOON[1] + 0.16, SPOON[2] + 0.13], SPOON]];
function camAt(f) { let i = 0; for (let k = 0; k < K.length; k++) if (f >= K[k][0]) i = k; const a = K[i], b = K[i + 1]; if (!b) return { p: a[1], l: a[2], t: 1, seg: i };
  const u = (f - a[0]) / (b[0] - a[0]), t = b[3] === "snap" ? outExpo(u) : b[3] === "out" ? 1 - (1 - u) ** 3 : smooth(u); return { p: v3(a[1], b[1], t), l: v3(a[2], b[2], t), u, seg: i, ease: b[3] }; }
const CAPS = (() => { const out = [], w = WORDS.map((o) => ({ t: o.text.replace(/[".,!?]/g, ""), a: Math.round(o.start * FPS) })); for (let i = 0; i < w.length; i++) { let t = w[i].t; const a = w[i].a; if (t.length <= 3 && w[i + 1]) { t += " " + w[i + 1].t; i += 1; } out.push({ t, a }); } return out; })();

export function create(root, fontUrl) {
  const stage = createStage(root, fontUrl, MOODS.night, { fx: RFX }), { scene, cam } = stage;

  // ---- the room
  const WALL = "#e6d8be", wallZ = -1.6;
  add(scene, box(1.5, 3.6, 0.1), WALL, [-2.0, 1.8, wallZ]); add(scene, box(3.4, 3.6, 0.1), WALL, [1.5, 1.8, wallZ]); add(scene, box(1.0, 1.55, 0.1), WALL, [-0.75, 0.775, wallZ]); add(scene, box(1.0, 1.0, 0.1), WALL, [-0.75, 3.1, wallZ]);
  add(scene, box(8, 0.1, 6), "#9a8468", [0, -0.05, 0.5]); add(scene, box(8, 0.1, 6), "#d9ccb4", [0, 3.62, 0.5], { shadow: false });
  const tiles = new THREE.InstancedMesh(box(0.235, 0.235, 0.02), mat("scene", "#ffffff"), 16 * 4), o = new THREE.Object3D(), tc = new THREE.Color(); let n = 0;
  for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) { o.position.set(-1.9 + i * 0.25, 1.06 + j * 0.25, wallZ + 0.06); o.updateMatrix(); tiles.setMatrixAt(n, o.matrix); tiles.setColorAt(n++, tc.set(["#9fd8c4", "#8fcdb8", "#aee0cf"][Math.floor(hash(i, j) * 3)])); }
  tiles.userData.pass = "scene"; tiles.receiveShadow = true; scene.add(tiles);
  [[-1.27, 2.05, 0.06, 1.1], [-0.23, 2.05, 0.06, 1.1], [-0.75, 2.6, 1.1, 0.06], [-0.75, 1.55, 1.2, 0.08], [-0.75, 2.05, 0.035, 1.0], [-0.75, 2.08, 1.0, 0.035]].forEach(([x, y, w, h]) => add(scene, box(w, h, 0.14), "#8a5f3a", [x, y, wallZ + 0.03], HERO));
  const curtain = add(scene, box(0.3, 1.2, 0.06), "#e0b23a", [-1.42, 2.02, wallZ + 0.12], HERO); add(scene, box(0.3, 1.2, 0.06), "#e0b23a", [-0.08, 2.02, wallZ + 0.12], HERO);
  add(scene, box(1.15, 0.05, 0.24), "#8a5f3a", [0.85, 1.98, wallZ + 0.17], HERO);
  ["#e8823a", "#f5b82e", "#4f9a58", "#c9573d"].forEach((c, i) => { add(scene, cyl(0.085, 0.24), c, [0.45 + i * 0.27, 2.125, wallZ + 0.17], HERO); add(scene, cyl(0.07, 0.04), "#5b4630", [0.45 + i * 0.27, 2.265, wallZ + 0.17], HERO); });
  add(scene, box(3.0, 0.07, 0.84), "#b98a55", [0, 0.95, 0], { pass: "scene" }); add(scene, box(2.9, 0.92, 0.76), "#6f9c96", [0, 0.46, 0]); [-0.72, 0, 0.72].forEach((x) => add(scene, box(0.012, 0.7, 0.01), "#4f7a75", [x, 0.47, 0.385])); [-0.36, 0.36, 1.08, -1.08].forEach((x) => add(scene, ball(0.022), "#f5b82e", [x, 0.62, 0.39], HERO));
  // outside the window: the moon and a skyline that blinks
  const sky = group(scene); add(sky, new THREE.CircleGeometry(2.4, 40), "#f6f2dc", [-9, 20, -70], FLAT); const halo = sprite(disc(128, [[0, "rgba(190,210,255,0.55)"], [1, "rgba(190,210,255,0)"]]), "#ffffff", 0.6); halo.position.set(-9, 20, -69); halo.scale.setScalar(16); sky.add(halo);
  const towers = []; for (let i = 0; i < 16; i++) { const w = 3 + hash(i, 1) * 4, h = 7 + hash(i, 2) * 16, x = -34 + i * 4.6, z = -60 + hash(i, 3) * 8; add(sky, box(w, h, 3), "#1b2444", [x, h / 2 + 2, z], FLAT); towers.push({ x, w, h, z }); }
  add(sky, box(3.2, 30, 3.2), "#232d52", [-14, 17, -52], FLAT); add(sky, new THREE.ConeGeometry(2.6, 5, 4), "#2b3760", [-14, 34.5, -52], { pass: "flat", r: [0, Math.PI / 4, 0] }); add(sky, new THREE.CircleGeometry(1.25, 32), "#fff0c0", [-14, 28, -50.3], FLAT);
  const hand = group(sky, [-14, 28, -50.2]); add(hand, box(0.14, 1.0, 0.02), "#232d52", [0, 0.45, 0], FLAT);
  const wins = new THREE.InstancedMesh(box(0.5, 0.7, 0.02), new THREE.MeshBasicMaterial({ color: "#ffd27a" }), 90); wins.userData.pass = "flat"; wins.frustumCulled = false; sky.add(wins);
  const WIN = Array.from({ length: 90 }, (_, i) => { const t = towers[i % 16]; return [t.x + (hash(i, 5) - 0.5) * (t.w - 1), 3 + hash(i, 6) * (t.h - 2), t.z + 1.6]; });
  // the pendant lamp: sways, flickers, a hard warm pool, a visible cone with dust in it
  const lamp = group(scene, [0.22, 3.6, -0.22]); add(lamp, cyl(0.012, 1.15), "#2a2320", [0, -0.575, 0], { pass: "hero", shadow: false }); const shade = add(lamp, cyl(0.3, 0.24, 0.07), "#3f8f7a", [0, -1.25, 0], { pass: "hero", shadow: false }); add(lamp, ball(0.065), "#fff6d6", [0, -1.36, 0], FLAT);
  const glow = sprite(disc(128, [[0, "rgba(255,225,160,0.9)"], [0.35, "rgba(255,190,110,0.35)"], [1, "rgba(255,170,90,0)"]]), "#ffffff", 0.9); glow.position.set(0, -1.36, 0); glow.scale.setScalar(0.7); lamp.add(glow);
  const coneMat = glowMat("#ffc98a", 0.05), cone = add(lamp, new THREE.CylinderGeometry(0.2, 1.25, 1.36, 40, 1, true), null, [0, -2.02, 0], FX(coneMat));
  const spot = new THREE.PointLight(stage.lampColor, Math.PI, 3.1, 0); spot.position.set(0, -1.46, 0); spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.bias = -0.004; spot.shadow.camera.near = 0.1; spot.shadow.camera.far = 8; lamp.add(spot);
  const dust = new THREE.InstancedMesh(ball(0.0042), glowMat("#ffe2b0", 0.45), 70); dust.userData.pass = "fx"; dust.frustumCulled = false; scene.add(dust);
  // moonlight through the window, as two soft shafts
  const rayMat = glowMat("#9fc0ff", 0.07); [[-0.98, 0.34], [-0.5, 0.34]].forEach(([x, w]) => { const g = group(scene, [x, 2.05, wallZ + 0.1]); g.rotation.set(-0.72, 0.38, 0); add(g, new THREE.PlaneGeometry(w, 3.4), null, [0.0, -1.7, 0], FX(rayMat)); });
  // on the counter: the spoon on its saucer, a fruit bowl and a dish rack in the foreground
    const spoon = group(scene, [SPOON[0], 1.012, SPOON[2]]); spoon.rotation.y = 0.55; spoon.scale.setScalar(2.2); add(spoon, rbox(0.17, 0.008, 0.016, 0.003), "#d5dde6", [-0.115, 0.004, 0], HERO); add(spoon, ball(1), "#d5dde6", [0, -0.004, 0], { pass: "hero", s: [0.04, 0.009, 0.028] });
  const liquid = add(scene, ball(1), "#ecd49a", [SPOON[0], 1.021, SPOON[2]], { pass: "flat", s: [0.001, 0.001, 0.001] }), drop = add(scene, ball(0.014), "#f7edcf", [SPOON[0], 1.4, SPOON[2]], HERO);
  const glint = sprite(star(128), "#ffffff", 1); glint.position.set(SPOON[0] + 0.02, 1.05, SPOON[2] + 0.01); scene.add(glint);
  const bowl = group(scene, [-0.6, 0.985, 0.2]); bowl.scale.setScalar(0.8); add(bowl, ball(0.2), "#c9d0d8", [0, 0.06, 0], { pass: "hero", s: [1, 0.5, 1] }); [["#d9482b", -0.07, 0.03], ["#f08a3c", 0.07, 0.0], ["#d9482b", 0.0, -0.07], ["#f5b82e", 0.01, 0.08]].forEach(([c, x, z]) => add(bowl, ball(0.075), c, [x, 0.17, z], HERO));
  const rack = group(scene, [-0.05, 0.99, 0.24]); rack.scale.setScalar(0.001); add(rack, box(0.42, 0.03, 0.3), "#8fa3a3", [0, 0.015, 0], HERO); [-0.12, 0, 0.12].forEach((x) => add(rack, cyl(0.13, 0.012), "#f6f2e8", [x, 0.16, 0], { pass: "hero", r: [0, 0, Math.PI / 2 - 0.25] }));
  // the near counter edge with a plant and fruit: depth in the wide shot
  add(scene, box(3.2, 0.06, 0.5), "#b98a55", [0, 0.78, 1.75]); add(scene, box(3.2, 0.8, 0.44), "#5f8f89", [0, 0.38, 1.75]);
  const pot = group(scene, [0.78, 0.81, 1.7]); add(pot, cyl(0.1, 0.16, 0.13), "#c9573d", [0, 0.08, 0], HERO); [[0, 0.3, 0, 0.17], [-0.12, 0.24, 0.02, 0.12], [0.12, 0.25, -0.02, 0.13], [0.03, 0.43, 0, 0.11]].forEach(([x, y, z, rr]) => add(pot, ball(rr), "#3f9a45", [x, y, z], HERO));
  const bowl2 = group(scene, [-0.82, 0.81, 1.72]); add(bowl2, ball(0.17), "#c9d0d8", [0, 0.05, 0], { pass: "hero", s: [1, 0.5, 1] }); [["#d9482b", -0.06], ["#f5b82e", 0.06]].forEach(([c, x]) => add(bowl2, ball(0.07), c, [x, 0.14, 0], HERO));
  // KAMU: faceless, teal tee, behind the counter
  const kamu = group(scene, [-0.16, 0, -0.55]), body = group(kamu); add(body, rbox(0.52, 0.66, 0.3, 0.13), "#2f9c95", [0, 1.2, 0], HERO); add(body, cyl(0.07, 0.1), "#e9b78a", [0, 1.56, 0], HERO); const head = add(body, ball(0.21), "#e9b78a", [0, 1.78, 0], HERO);
  const arms = [-1, 1].map((s) => { const sh = group(body, [s * 0.3, 1.46, 0]); add(sh, cyl(0.062, 0.3), "#2f9c95", [0, -0.15, 0], HERO); const el = group(sh, [0, -0.3, 0]); add(el, cyl(0.055, 0.28), "#e9b78a", [0, -0.14, 0], HERO); add(el, ball(0.07), "#e9b78a", [0, -0.3, 0], HERO); return { sh, el, s }; });
  // inside the spoon: the swimmers, seen only in the macro
  const NS = 110, sHead = new THREE.InstancedMesh(ball(0.0019), mat("flat", "#fffef6"), NS), sTail = new THREE.InstancedMesh(box(0.0062, 0.0006, 0.0008), mat("flat", "#fffef6"), NS); [sHead, sTail].forEach((m) => { m.userData.pass = "flat"; m.frustumCulled = false; scene.add(m); });


  function draw(f) {
    const c = camAt(f), macro = smooth(ramp(f, 214, 250)), t = f / FPS;
    // light beats: the lamp sways and flickers on the jump
    const flick = f >= 89 && f < 99 ? 0.45 + 0.55 * hash(f, 3) : 1 - 0.04 * hash(Math.floor(f / 2), 9);
    lamp.rotation.z = Math.sin(t * 1.9) * 0.07 + (f >= 89 ? Math.exp(-(f - 89) / 22) * Math.sin((f - 89) * 0.42) * 0.16 : 0); lamp.rotation.x = Math.cos(t * 1.3) * 0.025;
    spot.intensity = Math.PI * flick; coneMat.opacity = 0.03 * flick * (1 - macro); glow.material.opacity = 0.9 * flick; 
    for (let i = 0; i < 70; i++) { const a = hash(i, 1) * 6.283 + t * (0.15 + 0.2 * hash(i, 2)), y = 1.0 + ((hash(i, 3) * 1.25 + t * (0.02 + 0.03 * hash(i, 4))) % 1.25), rr = (0.1 + 0.62 * ((2.25 - y) / 1.25)) * Math.sqrt(hash(i, 5)), tw = 0.5 + 0.5 * Math.sin(t * 2 + i);
      o.position.set(0.22 + lamp.rotation.z * -(3.6 - y) + Math.cos(a) * rr, y, -0.22 + Math.sin(a) * rr); o.rotation.set(0, 0, 0); o.scale.setScalar((0.5 + tw) * flick); o.updateMatrix(); dust.setMatrixAt(i, o.matrix); } dust.instanceMatrix.needsUpdate = true;
    WIN.forEach((w, i) => { const on = hash(i, Math.floor((f + i * 7) / 34)) > 0.42; o.position.set(...w); o.scale.setScalar(on ? 1 : 0.0001); o.updateMatrix(); wins.setMatrixAt(i, o.matrix); }); wins.instanceMatrix.needsUpdate = true;
    hand.rotation.z = -t * 0.35; curtain.scale.x = 1 + Math.sin(t * 1.1) * 0.06; rayMat.opacity = 0.07 + 0.015 * Math.sin(t * 0.9);
    // KAMU: breathes, then jumps on "Iya, kamu", a hand to the chest
    const j = f - 89, hop = j >= 0 && j < 16 ? Math.sin((j / 16) * Math.PI) * 0.17 : 0, land = j >= 16 ? Math.exp(-(j - 16) / 5) * Math.cos((j - 16) * 0.9) * 0.03 : 0, up = j >= 0 ? spring(j, 9, 200, 0.6) : 0;
    kamu.position.y = hop - land; body.scale.set(1 + land * 1.5, 1 - land * 2 + Math.sin(t * 1.6) * 0.006, 1); body.rotation.z = Math.sin(t * 0.8) * 0.015 - up * 0.04; head.position.set(up * 0.015, 1.78 + up * 0.02, 0); head.rotation.z = -up * 0.12;
    arms.forEach(({ sh, el, s }) => { const idle = s * 0.1 + Math.sin(t * 1.6 + s) * 0.015; const sway = s * 0.3 + Math.sin(t * 1.6 + s) * 0.02; if (s > 0) { sh.rotation.set(0, 0, sway + up * 0.35); el.rotation.set(0, 0, -s * (0.55 + up * 1.75)); } else { sh.rotation.set(0, 0, sway + s * up * 0.75); el.rotation.set(0, 0, -s * (0.55 - up * 0.2)); } });
    // the spoon: a drop falls in, it fills, it glints
    const fallT = ramp(f, 158, 172), fall = fallT; drop.visible = f >= 158 && f < 172; drop.position.y = lerp(1.5, 1.03, fall * fall); const fillS = spring(f - 171, 10, 160, 0.7);
    liquid.scale.set(Math.max(0.001, 0.076 * fillS), Math.max(0.0005, 0.008 * fillS), Math.max(0.001, 0.051 * fillS)); liquid.rotation.y = 0.55;
    const gs = f >= 175 && f < 212 ? Math.sin(ramp(f, 175, 212) * Math.PI) : 0; glint.visible = gs > 0.01; glint.scale.setScalar(0.22 * gs); glint.material.rotation = f * 0.09;
    for (let i = 0; i < NS; i++) { const rr = 0.008 + 0.044 * Math.sqrt(hash(i, 21)), sp = (0.6 + hash(i, 22)) * (i % 2 ? 1 : -1), a = hash(i, 23) * 6.283 + t * sp * 1.4, x = Math.cos(a) * rr * 1.25, z = Math.sin(a) * rr * 0.82, hd = a + (sp > 0 ? Math.PI / 2 : -Math.PI / 2), wig = Math.sin(t * 16 + i) * 0.5, show = macro > 0.05 ? 1 : 0.0001;
      const cs = Math.cos(0.55), sn = Math.sin(0.55), wx = SPOON[0] + x * cs + z * sn, wz = SPOON[2] - x * sn + z * cs;
      o.position.set(wx, 1.0296, wz); o.rotation.set(0, -hd + 0.55, 0); o.scale.set(1.5 * show, 0.7 * show, show); o.updateMatrix(); sHead.setMatrixAt(i, o.matrix);
      o.position.set(wx - Math.cos(hd - 0.55) * 0.0042, 1.0296, wz - Math.sin(hd - 0.55) * 0.0042); o.rotation.set(0, -hd + 0.55 + wig, 0); o.scale.setScalar(show); o.updateMatrix(); sTail.setMatrixAt(i, o.matrix); }
    sHead.instanceMatrix.needsUpdate = sTail.instanceMatrix.needsUpdate = true;
    // camera: pull back, snap zoom with a kick, whip with a roll, macro
    const shake = j >= 0 && j < 12 ? (12 - j) / 12 : 0, whip = c.ease === "snap" && c.seg === 4 ? Math.sin(c01(c.u) * Math.PI) : 0;
    cam.near = lerp(0.1, 0.01, macro); cam.fov = 40 - (j >= 0 && j < 30 ? 5 * Math.exp(-j / 9) : 0) + whip * 9; cam.updateProjectionMatrix();
    cam.position.set(c.p[0] + Math.sin(f * 3.1) * 0.02 * shake, c.p[1] + Math.cos(f * 4.3) * 0.02 * shake, c.p[2]); cam.up.set(Math.sin(whip * 0.22), Math.cos(whip * 0.22), 0); cam.lookAt(...c.l);
    const lookNow = { near: lerp(c.p[2] < 1.2 ? 1.4 : 4.5, 0.4, macro), eps: lerp(0.02, 0.0015, macro), seed: Math.floor(f / 3) * 17, vig: 0.3 };
    // the page
    const P = [{ id: "badge", t: "badge", text: "THE ARCHITALES", x: 540, y: f < 88 ? 262 : 236, size: f < 88 ? 34 : 24, sc: 1 }];
    if (f < 88) P.push({ id: "title", t: "title", text: "Judul Sampul|Dua Baris", x: 540, y: 420, size: 78, sc: 1 });
    const chip = (id, text, x, y, s, size, fg = "#f5b82e", bg = "#22303c") => { if (s > 0.01) P.push({ id, t: "chip", text, x, y, size, sc: s, fg, bg }); };
    chip("kamu", "KAMU", 430, 560, span(f, 44, 86), 44); chip("seru", "!", 720, 520, span(f, 101, 119), 150, "#ffffff", "#c9352a"); chip("sdt", "±1 SENDOK TEH", 540, 520, span(f, 173, 214), 56);
    chip("juta", f < 285 ? "PULUHAN JUTA" : "RATUSAN JUTA", 540, 500, f < 285 ? pop(f, 259) : 1 + 0.12 * Math.exp(-(f - 285) / 6), f < 285 ? 60 : 58);
    const cap = CAPS.filter((q) => f >= q.a).pop(); if (cap) P.push({ id: "cap", t: "cap", text: cap.t, x: 540, y: 1344, size: 68, sc: 1 });
    stage.render({ ...lookNow, page: P });
  }
  return { draw, ready: stage.ready, frames: END };
}
