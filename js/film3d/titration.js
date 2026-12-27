// Film "How do you make an alkali neutral?" - Science 7, topic 8.2 Neutralisation (titration).
import { THREE, V, clamp, lerp, seg, lin, rng, real, mesh, sphere, cyl, std, backdrop, glass, liquidMat, testTube, vessel, bench, dots } from "./core.js";

// ------------------------------------------------------------------ small laboratory kit (glass, dyes, droppers)
const PHC = ["#c92a2a", "#e03131", "#f76707", "#fd9a2b", "#fcc419", "#d8e030", "#94d82d", "#40c057", "#20c997", "#22b8cf", "#339af0", "#4c6ef5", "#5a41d9", "#7048e8", "#5f3dc4"];
const N3 = `float h1(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float n3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h1(i), h1(i + vec3(1,0,0)), f.x), mix(h1(i + vec3(0,1,0)), h1(i + vec3(1,1,0)), f.x), f.y), mix(mix(h1(i + vec3(0,0,1)), h1(i + vec3(1,0,1)), f.x), mix(h1(i + vec3(0,1,1)), h1(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;
/** a second colour that spreads through a material: above the height f (dir 1) or below it (dir -1), with a wavy edge */
function dye(m, dir = 1, soft = 0.16, wave = 0.5, glow = 0.18) {
  const u = { c: { value: new THREE.Color() }, f: { value: 99 * dir }, a: { value: 0.85 }, w: { value: 0 } };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uC: u.c, uF: u.f, uA: u.a, uW: u.w });
    s.vertexShader = "varying vec3 vL;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vL = position;");
    s.fragmentShader = "varying vec3 vL; uniform vec3 uC; uniform float uF, uA, uW;\n" + N3 + s.fragmentShader
      .replace("#include <color_fragment>", `#include <color_fragment>\n { float k = smoothstep(-${soft.toFixed(3)}, ${soft.toFixed(3)}, ${dir.toFixed(1)} * (vL.y - uF) + ${wave.toFixed(3)} * (n3(vL * vec3(7., 3.5, 7.) + vec3(0., uW, 0.)) - .5)); diffuseColor = mix(diffuseColor, vec4(uC, uA), k); }`)
      .replace("#include <emissivemap_fragment>", `totalEmissiveRadiance += diffuseColor.rgb * ${glow.toFixed(3)} * diffuseColor.a;`);
  };
  m.customProgramCacheKey = () => ["dye", dir, soft, wave, glow].join(); m.userData.d = u;
  return (color, f, a = 0.93, w = 0) => { u.c.value.copy(deep(color)); u.f.value = f; u.a.value = a; u.w.value = w; };
}
const DEEP = new THREE.Color(), HS = {}, deep = (c) => { DEEP.set(c).getHSL(HS); return DEEP.setHSL(HS.h, Math.min(1, HS.s * 1.25 + 0.05), HS.l * 0.8); };   // pigment seen through a thickness of liquid
const WATER = "#d9eef4";
/** vessel whose liquid can take a dye: v.dye(colour, front height, opacity, time) */
const dyed = (v) => { v.dye = dye(v.liquid.material); v.liquid.material.envMapIntensity = 0.45; v.liquid.receiveShadow = false; return v; };
/** takes the flat glass base away: seen through the liquid it would look like a white plate */
const clear = (v) => { const g = v.glass.geometry, p = g.attributes.position, I = g.index.array, k = []; for (let i = 0; i < I.length; i += 3) if (Math.max(p.getY(I[i]), p.getY(I[i + 1]), p.getY(I[i + 2])) > 0.006) k.push(I[i], I[i + 1], I[i + 2]); g.setIndex(k); return v; };
const mug = (r, h, o) => clear(vessel([[0.03, 0], [r * 0.5, 0], [r * 0.9, 0], [r * 0.98, 0.03], [r, 0.09], [r, h]], o));   // beaker with a flat, clear base
const pts = (a) => a.map((p) => new THREE.Vector2(p[0], p[1]));
const lathe = (a, n = 48) => new THREE.LatheGeometry(pts(a), n);
const curve = (a, n = 40) => new THREE.LatheGeometry(new THREE.SplineCurve(pts(a)).getPoints(n), 40);
/** dropping pipette, tip at the origin. .g .juice(colour, 0..1) */
function dropper(rubber = "#a32418") {
  const g = new THREE.Group(), G = mesh(lathe([[0.016, 0], [0.026, 0.02], [0.034, 0.26], [0.075, 0.42], [0.078, 1.2]]), glass("#eefaff", 1.5), g); G.castShadow = false; G.renderOrder = 6;
  mesh(curve([[0.0001, 1.72], [0.07, 1.7], [0.125, 1.58], [0.13, 1.44], [0.1, 1.3], [0.088, 1.24], [0.1, 1.2], [0.098, 1.1], [0.08, 1.09]]), std(rubber, { roughness: 0.42 }), g);
  const m = liquidMat("#fff", 0.92), L = mesh(lathe([[0.0001, 0.01], [0.012, 0.01], [0.03, 0.26], [0.068, 0.42], [0.068, 0.95], [0.0001, 0.95]]), m, g); L.renderOrder = 3; L.castShadow = false;
  return { g, juice(c, a = 1, op = 0.92) { L.visible = a > 0.02; m.color.set(c); m.opacity = op; L.scale.y = 0.45 + 0.55 * a; } };
}
const dropGeo = () => curve([[0.0001, -0.045], [0.03, -0.036], [0.045, -0.005], [0.034, 0.035], [0.012, 0.075], [0.0001, 0.095]], 24);
/** n falling drops: show(t, first drop, gap, tip point, surface height, colour) */
function drops(parent, n = 4) {
  const G = dropGeo(), M = new THREE.MeshPhysicalMaterial({ roughness: 0.05, clearcoat: 1, transparent: true }), a = []; for (let k = 0; k < n; k++) a.push(mesh(G, M, parent));
  return { hide() { a.forEach((o) => { o.visible = false; }); }, show(t, t0, gap, p, floor, color, op = 0.95) { M.color.set(color); M.opacity = op; a.forEach((o, k) => { const q = t - t0 - k * gap, h = p.y - floor, grow = clamp(q / 0.3), f = Math.max(0, q - 0.3), y = 3.2 * f * f; o.visible = q > 0 && y < h; o.scale.setScalar(0.25 + 0.75 * grow); o.position.set(p.x, p.y - 0.06 - y, p.z); }); } };
}
/** wooden test-tube rack: holes at xs, shelf (where the tubes stand) and top plank heights */
function rack(xs, r, shelf, top, color = "#b98a58") {
  const g = new THREE.Group(), w = xs[xs.length - 1] - xs[0] + 1.3, cx = (xs[0] + xs[xs.length - 1]) / 2, d = 0.84;
  const plank = (y, h, holes) => { const s = new THREE.Shape(); s.moveTo(-w / 2, -d / 2); s.lineTo(w / 2, -d / 2); s.lineTo(w / 2, d / 2); s.lineTo(-w / 2, d / 2); if (holes) xs.forEach((x) => { const p = new THREE.Path(); p.absarc(x - cx, 0, r + 0.055, 0, Math.PI * 2, true); s.holes.push(p); }); const m = mesh(new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2, curveSegments: 40 }), real("wood", color), g, cx, y, 0); m.rotation.x = -Math.PI / 2; };
  plank(top, 0.09, true); plank(shelf - 0.13, 0.09, false);
  for (const s of [-1, 1]) { const e = mesh(new THREE.BoxGeometry(top + 0.09, 0.09, d + 0.06), real("wood", color), g, cx + s * (w / 2 + 0.03), (top + 0.09) / 2, 0); e.rotation.z = Math.PI / 2; }
  return g;
}
/** picture drawn on a canvas as a texture */
function print(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
/** paper label round a vessel, facing the viewer */
function sticker(r, h, angle, tex, parent, y) { const m = mesh(new THREE.CylinderGeometry(r, r, h, 40, 1, true, -angle / 2, angle), std("#fff", { map: tex, roughness: 0.75 }), parent, 0, y, 0); m.castShadow = false; m.renderOrder = 8; return m; }
const textTex = (lines, o = {}) => print(o.w || 512, o.h || 256, (c, w, h) => { c.fillStyle = o.bg || "#f7f3e8"; c.fillRect(0, 0, w, h); if (o.band) { c.fillStyle = o.band; c.fillRect(0, 0, w, h * 0.12); c.fillRect(0, h * 0.88, w, h * 0.12); } c.fillStyle = o.ink || "#22303a"; c.textAlign = "center"; c.textBaseline = "middle"; lines.forEach((l, i) => { c.font = "bold " + (o.size || 120) + "px " + (o.font || "Arial"); c.fillText(l, w / 2, h * (i + 0.5 + (o.band ? 0.1 : 0)) / (lines.length + (o.band ? 0.2 : 0)) + 6); }); });
/** soft, out-of-focus laboratory */
const labRoom = (warm = 0) => backdrop((c) => {
  const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, warm ? "#8d8f86" : "#7f98a4"); l.addColorStop(0.62, warm ? "#5d5a50" : "#4a6370"); l.addColorStop(1, "#2a363d"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(14px)"; const q = rng(31);
  c.fillStyle = "rgba(232,244,250,.55)"; c.fillRect(90, 20, 170, 220); c.fillStyle = "rgba(80,100,110,.6)"; c.fillRect(170, 20, 9, 220);
  for (const y of [120, 235]) { c.fillStyle = "rgba(60,48,38,.55)"; c.fillRect(470, y, 460, 13); for (let k = 0; k < 13; k++) { c.fillStyle = ["rgba(150,90,50,.6)", "rgba(210,225,230,.5)", "rgba(70,120,130,.6)", "rgba(200,170,90,.5)"][Math.floor(q() * 4)]; const h = 36 + q() * 45; c.fillRect(480 + k * 34, y - h, 22, h); } }
  c.filter = "none"; const v = c.createRadialGradient(480, 230, 200, 480, 230, 640); v.addColorStop(0, "rgba(10,20,26,0)"); v.addColorStop(1, "rgba(10,20,26,.72)"); c.fillStyle = v; c.fillRect(0, 0, 960, 540);
});

// ------------------------------------------------------------------ the film's own things
const BB = 2.95, BL = 4.0, BR = 0.2, yOf = (v) => BB + 0.35 + (BL - 0.55) * (1 - v / 50), TIPY = 2.08, TILE = 0.09;   // burette: bottom of the tube, length, radius, height of a reading
/** pH after v cm3 of acid: 13 at 0, 7 at 25, about 6 at 28 (Learner's Book); the curve between is a model */
const phOf = (v) => v <= 24 ? 13 - v / 24 : v <= 25 ? 12 - (v - 24) * 5 : Math.max(5.6, 7 - (v - 25) / 3);
const CA = new THREE.Color(), CB = new THREE.Color(), phColor = (p) => { const i = Math.min(13, Math.floor(p)); return CA.set(PHC[i]).lerp(CB.set(PHC[i + 1]), p - i); };
const FP = [[0.03, 0], [0.5, 0], [0.82, 0], [0.9, 0.03], [0.92, 0.1], [0.86, 0.36], [0.33, 1.3], [0.29, 1.42], [0.285, 1.72]];
const metal = (c = "#aeb6bb", r = 0.35) => std(c, { metalness: 0.8, roughness: r });
function stand(parent) {
  const g = new THREE.Group(); parent.add(g); const iron = std("#2d3438", { metalness: 0.35, roughness: 0.6 }), s = new THREE.Shape(); s.absarc(-1.1, -0.65, 0.16, Math.PI, Math.PI * 1.5); s.absarc(1.1, -0.65, 0.16, Math.PI * 1.5, Math.PI * 2); s.absarc(1.1, 0.65, 0.16, 0, Math.PI / 2); s.absarc(-1.1, 0.65, 0.16, Math.PI / 2, Math.PI);
  const b = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 4 }), iron, g, 0.2, 0.04, -0.62); b.rotation.x = -Math.PI / 2; const z = -0.95; mesh(cyl(0.055, 0.055, 7.1, 24), metal("#c3cacd", 0.25), g, 0, 3.62, z); mesh(cyl(0.11, 0.13, 0.12, 24), iron, g, 0, 0.2, z);
  for (const y of [3.75, 5.6]) {
    mesh(new THREE.BoxGeometry(0.3, 0.26, 0.26), metal("#6f787d", 0.5), g, 0, y, z); const sc = mesh(cyl(0.03, 0.03, 0.4, 12), metal(), g, -0.28, y, z); sc.rotation.z = Math.PI / 2; const wing = mesh(sphere(0.09, 16, 12), metal(), g, -0.5, y, z); wing.scale.set(0.3, 1.3, 0.8);
    const rod = mesh(cyl(0.045, 0.045, 0.62, 16), metal(), g, 0, y, z + 0.42); rod.rotation.x = Math.PI / 2;
    for (const q of [-1, 1]) { const c = new THREE.CatmullRomCurve3([V(0.03 * q, y, -0.48), V(0.21 * q, y, -0.36), V(0.285 * q, y, -0.08), V(0.26 * q, y, 0.13), V(0.14 * q, y, 0.27)]), j = mesh(new THREE.TubeGeometry(c, 30, 0.036, 10), metal("#8d979c", 0.45), g); j.scale.y = 1; const p = c.getPointAt(0.68), k = mesh(new THREE.CapsuleGeometry(0.032, 0.09, 4, 10), std("#b5382c", { roughness: 0.8 }), g, p.x * 0.88, y, p.z); k.rotation.x = 0.2; }
  } return g;
}
/** 50 cm3 burette with printed scale. .read(v) sets the acid level, .tap(0..1) opens the tap */
function burette(parent) {
  const g = new THREE.Group(); parent.add(g); const G = mesh(lathe([[0.03, TIPY], [0.045, TIPY + 0.02], [0.075, TIPY + 0.42], [0.075, BB - 0.12], [BR, BB + 0.06], [BR, BB + BL], [BR + 0.03, BB + BL + 0.03], [BR + 0.03, BB + BL + 0.01], [BR - 0.025, BB + BL], [BR - 0.025, BB + 0.08], [0.04, BB - 0.12], [0.02, TIPY]]), glass("#eefaff", 1.4), g); G.castShadow = false; G.renderOrder = 6;
  const H = BL - 0.3, tex = print(512, 4096, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = c.fillStyle = "#f6fbff"; const Y = (v) => h * (1 - (yOf(v) - (BB + 0.2)) / H); c.font = "bold 118px Arial"; c.textAlign = "right"; c.textBaseline = "middle"; for (let v = 0; v <= 50; v++) { const big = v % 10 === 0, mid = v % 5 === 0; c.lineWidth = big ? 13 : 8; c.beginPath(); c.moveTo(big ? 210 : mid ? 250 : 300, Y(v)); c.lineTo(430, Y(v)); c.stroke(); if (big) c.fillText(v, 190, Y(v)); } });
  const sc = mesh(new THREE.CylinderGeometry(BR + 0.006, BR + 0.006, H, 40, 1, true, -1.0, 2.0), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false }), g, 0, BB + 0.2 + H / 2, 0); sc.castShadow = sc.receiveShadow = false; sc.renderOrder = 8;
  const back = mesh(new THREE.CylinderGeometry(BR + 0.004, BR + 0.004, H, 40, 1, true, Math.PI - 0.5, 1.0), std("#2a5f86", { side: THREE.DoubleSide, roughness: 0.5 }), g, 0, BB + 0.2 + H / 2, 0); back.castShadow = false;
  const am = liquidMat("#7fbfe6", 0.72); am.emissive.set("#8fc4e0"); am.emissiveIntensity = 0.12; const top = mesh(new THREE.LatheGeometry(pts([[0.0001, 0], [BR - 0.028, 0], [BR - 0.028, 1], [0.0001, 1]]), 32), am, g, 0, BB + 0.08, 0), men = mesh(lathe([[0.0001, -0.03], [0.07, -0.022], [BR - 0.026, 0.015], [BR - 0.026, -0.03]], 32), std("#e6f5fb", { roughness: 0.2, transparent: true, opacity: 0.9 }), g), low = mesh(lathe([[0.0001, TIPY + 0.01], [0.02, TIPY + 0.01], [0.05, TIPY + 0.42], [0.04, BB - 0.1], [BR - 0.03, BB + 0.08], [0.0001, BB + 0.08]]), am, g); [top, men, low].forEach((o) => { o.castShadow = false; o.renderOrder = 3; });
  const body = mesh(cyl(0.12, 0.12, 0.34, 28), std("#f1f3f2", { roughness: 0.35 }), g, 0, BB - 0.26, 0); body.rotation.z = Math.PI / 2; const col = mesh(cyl(0.1, 0.1, 0.2, 24), std("#f1f3f2", { roughness: 0.35 }), g, 0, BB - 0.26, 0); col.scale.y = 1.4;
  const tap = new THREE.Group(); tap.position.set(0, BB - 0.26, 0); g.add(tap); const blue = std("#2f7fb8", { roughness: 0.35 }), ax = mesh(cyl(0.062, 0.075, 0.5, 24), blue, tap, 0.16, 0, 0); ax.rotation.z = Math.PI / 2; const h = mesh(new THREE.CapsuleGeometry(0.06, 0.34, 6, 16), blue, tap, 0.42, 0, 0); h.scale.x = 0.7; const nut = mesh(cyl(0.09, 0.09, 0.08, 6), std("#c0392b", { roughness: 0.5 }), tap, -0.24, 0, 0); nut.rotation.z = Math.PI / 2;
  return { g, read(v) { const y = yOf(v); top.scale.y = y - BB - 0.08; men.position.y = y; }, tap(o) { tap.rotation.x = Math.PI / 2 * (1 - o); } };
}

export default {
  id: "titration", title: { en: "How do you make an alkali neutral?", vi: "Làm sao để kiềm trở thành trung tính?" },
  scenes: [
    { name: "Question", dur: 8, en: "There is an alkali in this flask. How can you make it neutral?", vi: "Trong bình là một chất kiềm. Làm sao để nó trở thành trung tính?", caps: [[0.8, 8, "How do you make an <b>alkali</b> neutral?"]],
      cam: [[0, [3.4, 3.9, 14.6], [0, 3.35, 0]], [8, [-1.4, 3.3, 11.8], [0, 2.75, 0]]] },
    { name: "Set up", dur: 12, en: "The burette measures the acid exactly. The flask holds an alkali and some universal indicator.", vi: "Buret chứa acid, có vạch chia chính xác. Bình tam giác chứa kiềm và chất chỉ thị vạn năng.", caps: [[0.8, 12, "<b>Burette</b>: acid."], [6.2, 12, "Flask: alkali, <b class='lo'>pH 13</b>."]],
      cam: [[0, [-1.3, 6.3, 3.6], [0, 6.1, 0]], [4.6, [-0.4, 4.9, 3.7], [0, 4.9, 0]], [8.2, [1.4, 2.2, 5.8], [0, 1.0, 0]], [12, [0.6, 2.1, 5.5], [0, 1.0, 0]]] },
    { name: "Neutralise", dur: 18, stack: true, en: "Add the acid slowly and swirl the flask. The pH falls little by little. After 25 cubic centimetres of acid, it reaches pH 7. The solution is neutral.", vi: "Thêm acid từ từ và lắc bình: pH giảm dần. Khi đã thêm 25 cm³ acid, dung dịch có pH 7: trung tính.", caps: [[0.8, 18, "Add acid <b>slowly</b>: pH falls."], [12.4, 18, "25 cm³: <b>pH 7</b>, neutral."]],
      cam: [[0, [0.6, 2.4, 6.6], [0, 1.25, 0]], [4, [0.6, 2.3, 6.2], [0, 1.15, 0]], [8.6, [-0.8, 2.3, 5.8], [0, 1.0, 0]], [13.6, [0.4, 2.3, 5.6], [0, 0.95, 0]], [15.8, [0.2, 5.0, 3.5], [0, 4.78, 0]], [18, [0.1, 5.0, 3.3], [0, 4.78, 0]]] },
    { name: "Too much", dur: 10, stack: true, en: "A little too much acid! Now the pH is below 7, so the solution is weakly acidic.", vi: "Thêm quá một chút acid: pH xuống dưới 7, dung dịch có tính acid yếu.", caps: [[0.8, 10, "A little <b>too much acid</b>:"], [4.6, 10, "<b class='hi'>pH 6</b>, weakly acidic."]],
      cam: [[0, [1.0, 2.4, 6.0], [0, 1.1, 0]], [10, [-0.8, 2.2, 5.3], [0, 0.95, 0]]] },
    { name: "Antacid", dur: 12, stack: true, en: "Too much stomach acid gives you indigestion. An antacid is an alkali, so it neutralises some acid. This beaker is a model.", vi: "Khi dạ dày có quá nhiều acid, em bị khó tiêu. Thuốc kháng acid (antacid) là kiềm nên trung hoà bớt acid. Cốc acid ở đây là mô hình.", caps: [[0.8, 12, "Too much <b class='hi'>stomach acid</b>?"], [4.4, 12, "An antacid <b>neutralises</b> it."]],
      cam: [[0, [-2.2, 2.7, 6.2], [0.45, 0.8, 0]], [5, [-0.4, 2.5, 6.0], [0.45, 0.78, 0]], [12, [1.0, 2.3, 5.8], [0.4, 0.75, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], en: "What colour is universal indicator in a neutral solution? Is this flask neutral yet?", ans: "Not yet! Purple is alkaline, so add acid.", vi: "Chất chỉ thị vạn năng có màu gì khi dung dịch trung tính?", caps: [[0.6, 10, "The flask is <b class='lo'>purple</b>."], [2.6, 10, "Is it neutral yet?"], [10.5, 14, "<b class='big'>No, add more acid!</b>"]],
      cam: [[0, [-1.2, 2.5, 6.4], [0, 1.15, 0]], [10, [1.2, 2.3, 5.8], [0, 1.05, 0]], [10.01, [0.8, 2.5, 6.4], [0, 1.2, 0]], [14, [-0.8, 2.3, 5.8], [0, 1.05, 0]]] }
  ],
  async build(S) {
    const { scene } = S, lab = labRoom(), kit = labRoom(1), R = rng(9); scene.background = lab; S.rim.intensity = 1.6; S.hemi.intensity = 0.7; scene.environmentIntensity = 0.8; S.key.shadow.camera.top = 7.5; S.key.shadow.camera.updateProjectionMatrix(); scene.add(bench(26, 9, "#7b5236"));
    const A = new THREE.Group(), E = new THREE.Group(); scene.add(A, E); stand(A); const bu = burette(A), tile = new THREE.Shape(); tile.moveTo(-1.1, -1.0); tile.lineTo(1.1, -1.0); tile.lineTo(1.1, 1.0); tile.lineTo(-1.1, 1.0);
    const tl = mesh(new THREE.ExtrudeGeometry(tile, { depth: 0.03, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.02, bevelSegments: 3 }), new THREE.MeshPhysicalMaterial({ color: "#eef0ee", roughness: 0.25, clearcoat: 0.6 }), A, 0, 0.03 + 0.15, 0.35); tl.rotation.x = -Math.PI / 2; tl.position.y = 0.2; 
    const FY = 0.27, fl = dyed(clear(vessel(FP, { liquid: "#7048e8", opacity: 0.93 }))); A.add(fl.g); const drip = drops(scene, 3), flow = mesh(cyl(0.02, 0.016, 1, 12), liquidMat("#d9eef4", 0.7), A); flow.castShadow = false;
    // antacid: beaker of acid with indicator, tablet, medicine bottle
    const cup = dyed(mug(0.85, 1.55, { liquid: PHC[1], opacity: 0.78 })); cup.g.position.y = 0.035; E.add(cup.g);
    const chalk = new THREE.MeshPhysicalMaterial({ color: "#f6e9ee", roughness: 0.85 }), TG = curve([[0.0001, 0], [0.2, 0], [0.235, 0.02], [0.25, 0.05], [0.25, 0.1], [0.235, 0.13], [0.19, 0.145], [0.16, 0.135], [0.0001, 0.13]], 60), tab = mesh(TG, chalk, E); tab.renderOrder = 1; for (const [x, z, r, y] of [[1.35, 1.15, 0.1, 0.01], [1.85, 1.3, 0.5, 0.01], [1.6, 1.22, 1.35, 0.145]]) { const o = mesh(TG, chalk, E, x, y, z); if (y > 0.1) o.rotation.z = 0.32; o.rotation.y = r; }
    const bot = new THREE.Group(); bot.position.set(2.05, 0, -0.1); E.add(bot); const pl = new THREE.MeshPhysicalMaterial({ color: "#f4f5f3", roughness: 0.38, clearcoat: 0.3 }); mesh(lathe([[0.0001, 0], [0.5, 0], [0.56, 0.05], [0.57, 0.1], [0.57, 1.3], [0.54, 1.42], [0.4, 1.52], [0.4, 1.6]], 64), pl, bot);
    { const cg = new THREE.CylinderGeometry(0.46, 0.46, 0.36, 144, 1), P = cg.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), r = Math.hypot(x, z); if (r > 0.4) { const k = 1 + 0.022 * Math.sign(Math.sin(Math.atan2(z, x) * 36)); P.setX(i, x * k); P.setZ(i, z * k); } } cg.computeVertexNormals(); mesh(cg, std("#2f8f83", { roughness: 0.45 }), bot, 0, 1.76, 0); }
    const lb = sticker(0.577, 0.95, 4.2, print(1400, 512, (c, w, h) => { c.fillStyle = "#fdfdfb"; c.fillRect(0, 0, w, h); c.fillStyle = "#2f8f83"; c.fillRect(0, 0, w, 90); c.fillRect(0, h - 70, w, 70); c.fillStyle = "#17424a"; c.font = "bold 150px Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("ANTACID", w / 2, h * 0.52); }), bot, 0.76); lb.renderOrder = 1; lb.rotation.y = -0.42;
    const fizz = dots(70, 0.036, new THREE.MeshPhysicalMaterial({ color: "#fff", roughness: 0.1, transparent: true, opacity: 0.75 })), FZ = []; for (let i = 0; i < 70; i++) FZ.push([R() * 6.28, Math.sqrt(R()), R(), 0.5 + R()]); E.add(fizz.mesh); const P0 = V(0, 0, 0);
    return function frame(k, t, time) {
      const ant = k === 4; A.visible = !ant; E.visible = ant; scene.background = ant ? kit : lab; drip.hide(); flow.visible = false;
      if (!ant) {
        let v = 0, run = 0, dropsOn = 0; // v: cm3 of acid added
        if (k === 2) { v = 24 * lin(t, 1.8, 8.0) + 1.0 * lin(t, 9.0, 13.0); run = t > 1.7 && t < 8.0 ? 1 : 0; dropsOn = t > 8.6 && t < 13.0 ? t - 8.6 : 0; }
        else if (k === 3) { v = 25 + 3 * lin(t, 1.6, 5.2); dropsOn = t > 1.2 && t < 5.2 ? t - 1.2 : 0; }
        else if (k === 5) { v = t < 10 ? 12 : 12 + 12 * lin(t, 10.6, 12.2) + 1 * lin(t, 12.2, 13.0); run = t > 10.5 && t < 12.6 ? 1 : 0; }
        bu.read(v); bu.tap(run ? 1 : dropsOn ? 0.45 : 0); const sw = run || dropsOn || (k === 2 && t > 8 && t < 14) ? 1 : 0, sx = 0.035 * sw * Math.sin(time * 7), sz = 0.035 * sw * Math.cos(time * 7); fl.g.position.set(sx, FY, sz);
        const lv = 0.42 + 0.0095 * v, p = phOf(v); fl.fill(lv); CB.copy(phColor(p)); fl.liquid.material.color.copy(deep("#" + phColor(p).getHexString())); fl.liquid.material.opacity = 0.93;
        const pl = Math.max(k === 3 ? 5.6 : 6.2, p - (v > 23.5 ? 2.2 : 1.6)); fl.dye("#" + phColor(run || dropsOn ? pl : p).getHexString(), run || dropsOn ? lv - 0.02 - 0.1 * Math.sin(time * 5) * Math.sin(time * 3.1) : 99, 0.93, time * 2.2);
        if (run) { const a = TIPY, b = FY + lv; flow.visible = true; flow.scale.y = a - b; flow.position.set(0, (a + b) / 2, 0); }
        if (dropsOn) drip.show(dropsOn % 0.9, 0, 9, V(0, TIPY, 0), FY + lv, "#d9eef4", 0.7);
      } else {
        cup.fill(1.0); const q = lin(t, 3.6, 10.5), p = lerp(1, 6.9, q * q * (3 - 2 * q)), hit = lin(t, 2.2, 2.75), sink = lin(t, 2.75, 3.6); cup.liquid.material.color.copy(deep("#" + phColor(p).getHexString()));
        cup.dye("#" + phColor(Math.min(7, p + 1.6)).getHexString(), t > 3.4 && q < 1 ? 1.02 - 0.15 * Math.sin(Math.PI * q) : 99, 0.78, time * 1.6);
        const s = lerp(1, 0.45, q); tab.scale.setScalar(s); tab.position.set(0.05, t < 2.75 ? lerp(3.4, 1.0, hit * hit) : lerp(1.0, 0.07, sink), 0.45 * sink); tab.rotation.set(0.5 * (1 - sink), 0, 0.35 * (1 - sink)); tab.visible = t > 2.0;
        const on = clamp((t - 3.2) / 0.8) * (1 - 0.75 * q); FZ.forEach((f, i) => { const u = (time * 0.42 * f[3] + f[2]) % 1, y = 0.2 + 0.82 * u, r = 0.1 + 0.55 * f[1] * u, z0 = 0.42 * (1 - u); P0.set(0.05 + Math.cos(f[0]) * r, y, z0 + Math.sin(f[0]) * r * 0.8); fizz.set(i, P0, t > 3.2 ? on * (0.5 + 0.8 * u) : 0); }); fizz.done();
      }
    };
  }
};
