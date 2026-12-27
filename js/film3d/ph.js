// Film "How strong is this acid?" - Science 7, topic 5.6 Indicators and the pH scale (ph).
import { THREE, V, clamp, lerp, smooth, seg, lin, rng, real, mesh, sphere, cyl, std, backdrop, glass, liquidMat, testTube, vessel, bench } from "./core.js";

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
const W = 0.42, XS = [1, 4, 7, 10, 13].map((n) => (n - 7) * W), PH = [1, 4, 7, 10, 13], SH = 0.95, TIP = 3.3, LV = 1.15;   // the tubes stand above their numbers
/** steel forceps, tips at the origin, pointing down */
function forceps() {
  const g = new THREE.Group(), steel = std("#c9d1d6", { metalness: 0.95, roughness: 0.28 });
  for (const s of [-1, 1]) { const c = new THREE.CatmullRomCurve3([V(0.012 * s, 0, 0), V(0.035 * s, 0.35, 0), V(0.075 * s, 0.9, 0), V(0.075 * s, 1.5, 0), V(0.015 * s, 1.95, 0)]), m = mesh(new THREE.TubeGeometry(c, 40, 0.028, 10), steel, g); m.scale.z = 1.9; } return g;
}
const paper = (w, h, parent, color) => { const m = std(color, { roughness: 0.9 }), G = new THREE.BoxGeometry(w, h, 0.012); G.translate(0, h / 2, 0); const o = mesh(G, m, parent); o.dye = dye(m, -1, 0.03, 0.08, 0.05); return o; };
const chartTex = () => print(1800, 330, (c, w, h) => { c.fillStyle = "#fbfaf5"; c.fillRect(0, 0, w, h); for (let n = 0; n < 15; n++) { c.fillStyle = PHC[n]; c.fillRect(n * 120 + 3, 16, 114, 170); c.fillStyle = "#1d2a33"; c.font = "bold 92px Arial"; c.textAlign = "center"; c.fillText(n, n * 120 + 60, 292); } });
const DROP0 = 1.5, GAP = 2.3;   // scene 3: when the first tube gets its drops, seconds per tube
const CAMF = [0, 2.2, 8.4], TARF = [0, 1.85, 0];

export default {
  id: "ph", title: { en: "How strong is this acid?", vi: "Acid này mạnh hay yếu?" },
  scenes: [
    { name: "Question", dur: 8, en: "Five liquids look the same. Which are acids, and how strong are they?", vi: "Năm chất lỏng trông giống hệt nhau. Làm sao biết chất nào là acid, và mạnh hay yếu?", caps: [[0.8, 8, "All look the same."], [3.0, 8, "Which is a <b>strong acid</b>?"]],
      cam: [[0, [-4.6, 2.7, 7.4], [-0.5, 1.9, 0]], [8, [1.6, 2.2, 8.2], [0, 1.85, 0]]] },
    { name: "Litmus", dur: 14, stack: true, en: "Litmus is red in acid, blue in alkali and purple when neutral. It does not show how strong an acid is.", vi: "Giấy quỳ đỏ trong acid, xanh lam trong kiềm và tím trong chất trung tính. Nó không cho biết mạnh hay yếu.", caps: [[0.8, 14, "Litmus: <b class='hi'>red</b> in acid, <b class='lo'>blue</b> in alkali."], [6.6, 9.6, "<b>Purple</b>: neutral."], [9.8, 14, "Not how strong."]],
      cam: [[0, [-2.4, 2.7, 8.4], [0, 1.15, 0]], [6, [0, 2.2, 7.9], [0, 0.95, 0]], [14, [1.4, 2.2, 7.6], [0, 0.95, 0]]] },
    { name: "Universal indicator", dur: 16, stack: true, en: "Universal indicator changes to many different colours. So it shows you how strong an acid or alkali is.", vi: "Chất chỉ thị vạn năng đổi sang nhiều màu, nên cho biết acid hay kiềm mạnh đến mức nào.", caps: [[0.6, 16, "<b>Universal indicator</b> has many colours."], [13.2, 16, "It shows how strong."]],
      cam: [[0, [-3.4, 3.1, 8.4], [-0.9, 2.35, 0]], [2.6, [-2.8, 3.0, 8.2], [-0.8, 2.35, 0]], [10.6, [2.4, 2.9, 8.2], [0.8, 2.35, 0]], [13.8, CAMF, [0, 2.0, 0]]] },
    { name: "pH scale", dur: 14, stack: true, en: "Match the colour to the pH scale. A lower pH is more acidic, a higher pH is more alkaline, and pH 7 is neutral.", vi: "So màu với thang pH từ 0 đến 14: pH càng thấp càng acid, pH càng cao càng kiềm, pH 7 là trung tính.", caps: [[0.8, 4.9, "The <b>pH scale</b> goes from 0 to 14."], [5.1, 14, "<b class='hi'>Low pH</b>: acidic. <b class='lo'>High pH</b>: alkaline."], [9.8, 14, "<b>pH 7</b>: neutral."]],
      cam: [[0, CAMF, [0, 2.0, 0]], [3, [0, 2.0, 8.4], [0, 0.85, 0]], [5.4, [-2.0, 1.9, 7.4], [-0.9, 0.98, 0]], [8.4, [2.0, 1.9, 7.4], [0.9, 0.98, 0]], [10.8, [0, 1.8, 7.2], [0, 0.95, 0]], [14, [0, 1.8, 6.8], [0, 0.95, 0]]] },
    { name: "Everyday", dur: 12, en: "In vinegar, indicator paper turns orange, about pH 3. In washing soda solution, it turns dark blue, about pH 11.", vi: "Giấy chỉ thị vạn năng nhúng vào giấm có màu cam (khoảng pH 3), nhúng vào dung dịch soda giặt có màu xanh lam đậm (khoảng pH 11).", caps: [[1.0, 12, "Vinegar: <b class='hi'>pH 3</b>."], [6.0, 12, "Washing soda: <b class='lo'>pH 11</b>."]],
      cam: [[0, [-2.4, 2.9, 6.6], [-0.9, 1.25, 0]], [5.2, [-1.4, 2.6, 6.0], [-0.9, 1.25, 0]], [7.6, [1.6, 2.6, 6.4], [0.9, 1.25, 0]], [12, [0.3, 2.6, 7.4], [0, 1.2, 0]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], en: "Think about the pH scale. Which liquid is more acidic?", ans: "Right! pH 2 is more acidic.", vi: "Nhớ lại thang pH: số nhỏ nghĩa là gì?", caps: [[0.8, 10, "Which is <b>more acidic</b>?"], [10.5, 14, "<b class='big'>pH 2!</b>"]],
      cam: [[0, [-1.6, 2.2, 6.2], [0, 0.85, 0]], [10, [1.4, 1.9, 5.7], [0, 0.85, 0]], [10.01, [0.8, 2.3, 5.8], [0, 0.85, 0]], [14, [-0.8, 2.1, 5.6], [0, 0.85, 0]]] }
  ],
  async build(S) {
    const { scene } = S, G = (n) => { const g = new THREE.Group(); scene.add(g); return g; }; scene.background = labRoom(); S.rim.intensity = 1.6; S.hemi.intensity = 0.7; scene.environmentIntensity = 0.8;
    const top = bench(26, 9, "#7b5236"); scene.add(top);
    // five tubes in a rack, with the chart card
    const A = G(), T = XS.map((x) => { const v = dyed(testTube(0.27, 2.5, { liquid: WATER, opacity: 0.42 })); v.g.position.set(x, SH, 0); A.add(v.g); return v; }); A.add(rack(XS, 0.27, SH, 2.55));
    const drip = dropper(), fall = drops(scene, 3); scene.add(drip.g);
    const card = mesh(new THREE.BoxGeometry(15 * W + 0.1, 1.2, 0.03), [0, 1, 2, 3, 4, 5].map((k) => std(k === 4 ? "#fff" : "#eceae2", k === 4 ? { map: chartTex(), roughness: 0.7 } : {})), A); card.rotation.x = -0.2;
    // three beakers with litmus paper
    const Bk = G(), BX = [-1.55, 0, 1.55], LC = ["#d6283a", "#7d3fa0", "#2456c4"], B3 = BX.map((x) => { const v = mug(0.55, 1.2, { liquid: WATER, opacity: 0.42 }); v.g.position.set(x, 0.035, 0); Bk.add(v.g); v.fill(0.72); return v; });
    const lit = BX.map((x) => { const g = new THREE.Group(); Bk.add(g); const s = paper(0.2, 1.15, g, "#8c5aa8"), f = forceps(); f.position.y = 1.1; f.rotation.z = 0.12; g.add(f); g.position.x = x; g.s = s; return g; });
    // vinegar and washing soda, each in a small glass bowl, tested with indicator paper
    const E = G(), bowl = (x, c, o) => { const v = clear(vessel([[0.03, 0], [0.15, 0], [0.3, 0.005], [0.42, 0.05], [0.62, 0.3], [0.7, 0.62]], { liquid: c, opacity: o })); v.g.position.set(x, 0.035, 0.75); E.add(v.g); v.fill(0.42); return v; };
    bowl(-0.95, "#ead9a8", 0.5); bowl(0.95, "#dcecf2", 0.45);
    const vin = clear(vessel([[0.03, 0], [0.2, 0], [0.4, 0], [0.46, 0.08], [0.46, 1.35], [0.4, 1.62], [0.17, 2.0], [0.15, 2.55]], { wall: 0.03, liquid: "#d9b66a", opacity: 0.62 })); vin.g.position.set(-2.1, 0.035, -0.25); vin.fill(1.45); E.add(vin.g);
    mesh(lathe([[0.0001, 0], [0.12, 0], [0.14, 0.24], [0.17, 0.25], [0.17, 0.42], [0.0001, 0.43]]), real("wood", "#c79a66"), E, -2.1, 2.42, -0.25);
    sticker(0.5, 0.62, 1.9, textTex(["VINEGAR"], { band: "#8b1e2d", size: 92 }), vin.g, 0.78);
    const jar = vessel([[0.03, 0], [0.3, 0], [0.5, 0], [0.56, 0.07], [0.56, 1.25], [0.48, 1.38], [0.48, 1.5]], { wall: 0.035, liquid: "#fff", opacity: 0.02 }); jar.g.position.set(2.15, 0.035, -0.25); E.add(jar.g); const R = rng(5);
    const cr = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.085, 0), new THREE.MeshPhysicalMaterial({ color: "#f4f8fa", roughness: 0.25, clearcoat: 0.6, flatShading: true }), 420), M = new THREE.Matrix4(), Q = new THREE.Quaternion();
    for (let k = 0; k < 420; k++) { const a = R() * 6.283, q = Math.sqrt(R()) * 0.46; Q.setFromEuler(new THREE.Euler(R() * 6, R() * 6, R() * 6)); M.compose(V(Math.cos(a) * q, 0.09 + R() * (0.92 + 0.1 * (1 - q)), Math.sin(a) * q), Q, V(0.7 + R() * 0.6, 0.6 + R() * 0.7, 0.7 + R() * 0.6)); cr.setMatrixAt(k, M); } cr.castShadow = cr.receiveShadow = true; jar.g.add(cr);
    mesh(lathe([[0.0001, 0.3], [0.56, 0.3], [0.6, 0.26], [0.6, 0.02], [0.55, 0], [0.0001, 0]]), std("#3b6f8c", { metalness: 0.5, roughness: 0.35 }), jar.g, 0, 1.42, 0);
    sticker(0.605, 0.62, 1.9, textTex(["WASHING", "SODA"], { band: "#2a6a8c", size: 84 }), jar.g, 0.62);
    const uip = [-0.95, 0.95].map((x) => { const g = new THREE.Group(); E.add(g); g.s = paper(0.2, 1.15, g, "#e3a83c"); const f = forceps(); f.position.y = 1.1; f.rotation.z = -0.12 * Math.sign(x); g.add(f); g.position.set(x, 0, 0.75); return g; });
    // quiz beakers
    const QZ = G(), qb = [-1.0, 1.0].map((x, k) => { const v = dyed(mug(0.72, 1.55, { liquid: WATER, opacity: 0.42 })); v.g.position.set(x, 0.035, 0); QZ.add(v.g); v.fill(1.0); sticker(0.765, 0.42, 0.95, textTex([k ? "pH 5" : "pH 2"], { size: 150 }), v.g, 0.42); return v; });
    const GREEN = "#2c7a3f";
    return function frame(k, t, time) {
      A.visible = k === 0 || k === 2 || k === 3; Bk.visible = k === 1; E.visible = k === 4; QZ.visible = k === 5; fall.hide(); drip.g.visible = k === 2 || (k === 5 && t > 10);
      if (A.visible) {
        T.forEach((v, i) => {
          const t0 = DROP0 + i * GAP + 0.75, p = k === 3 ? 1 : k === 2 ? seg(t, t0, t0 + 1.9) : 0;
          v.fill(LV); v.dye(PHC[PH[i]], p >= 1 ? -9 : lerp(LV + 0.42, -0.42, p), 0.94, time * 0.7);
        });
        const c = k === 3 ? seg(t, 0.4, 2.4) : 0; card.visible = c > 0.01; card.position.set(0, lerp(-1.4, 0.6, c), 0.85);
      }
      if (k === 1) lit.forEach((g, i) => { const t0 = 1.4 + i * 1.5, d = seg(t, t0, t0 + 1.5), u = seg(t, t0 + 2.6, t0 + 4.2); g.position.y = lerp(1.75, 0.3, d) + 1.05 * u; g.s.dye(LC[i], d < 0.5 ? -9 : lerp(0.1, 0.62, seg(t, t0 + 1.0, t0 + 2.4)), 1, 0); });
      if (k === 2) {
        const i = Math.min(4, Math.max(0, Math.floor((t - DROP0 + 0.7) / GAP))), q = t - DROP0 - i * GAP, x = lerp(i ? XS[i - 1] : XS[0] - 1.4, XS[i], seg(q, -0.7, 0.1)), up = seg(t, 12.9, 14.6);
        drip.g.position.set(x, TIP + 0.18 * Math.sin(Math.PI * clamp((q + 0.7) / 0.8)) + 3 * up, 0); drip.juice(GREEN, 1 - 0.16 * (i + clamp(q / 1.4))); fall.show(q, 0.1, 0.3, V(XS[i], TIP, 0), SH + LV, GREEN);
      }
      if (k === 4) uip.forEach((g, i) => { const t0 = 1.6 + i * 5.0; g.visible = t > t0 - 0.8; const d = seg(t, t0, t0 + 1.4), u = seg(t, t0 + 2.2, t0 + 3.6); g.position.y = lerp(1.7, 0.12, d) + 0.95 * u + 1.8 * (1 - seg(t, t0 - 0.8, t0 + 0.4)); g.s.dye(PHC[i ? 11 : 2], d < 0.5 ? -9 : lerp(0.1, 0.5, seg(t, t0 + 0.9, t0 + 2.0)), 1, 0); });
      if (k === 5) {
        const q = t - 10; qb.forEach((v, i) => { const p = t > 10 ? seg(q, 0.7 + i * 0.5, 2.6 + i * 0.5) : 0; v.dye(PHC[i ? 5 : 2], p >= 1 ? -9 : lerp(1.4, -0.4, p), 0.94, time * 0.7); }); drip.g.visible = false;
      }
    };
  }
};
