// Film "How can a cabbage find acids?" - Science 7, topic 5.6 Making an indicator (lab-cabbage).
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, sphere, cyl, std, backdrop, glass, liquidMat, testTube, vessel, bench } from "./core.js";

// cut face of a red cabbage: white core, thin folded leaves with purple skins
LOOKS.cabFace = `vec2 p = q.xy; vec2 d = p - vec2(0., -.28); float a = atan(d.x, d.y), r = length(d * vec2(1., .92)); r += .05 * sin(a * 5. + r * 9.) * smoothstep(.1, .5, r) + .20 * (fbm(vec3(p * 2.6, 2.)) - .47) + .05 * (fbm(vec3(p * 9., 5.)) - .47);
  float t = abs(fract(r * 11.) - .5) * 2., e = smoothstep(.40, .62, t) * (1. - .55 * smoothstep(.55, .95, fbm(vec3(p * 5., 9.)) + .25)); vec3 pur = mix(vec3(.085, .012, .10), vec3(.23, .035, .21), fbm(vec3(p * 8., 1.)) * 1.5);
  float core = smoothstep(.02, -.05, abs(p.x) - .17 * smoothstep(.28, -1., p.y) - .02 * vn(vec3(p * 9., 3.))) * smoothstep(.25, .0, p.y); float ribs = smoothstep(.035, .0, abs(abs(p.x) - (.10 + .5 * (p.y + .9)) * (.7 + .3 * p.y))) * smoothstep(.1, -.3, p.y) * smoothstep(-1., -.7, p.y);
  tint = mix(pur, vec3(.93, .86, .90), clamp(max(e * .92, max(core, ribs * .8)), 0., 1.)); hgt = .012 * e + .012 * core;`;
// outside leaf: waxy bloom and pale branching veins
LOOKS.cabLeaf = `float a = atan(q.x, q.y + 1.4); float mid = smoothstep(.045, .0, abs(a)); float v = smoothstep(.10, .0, abs(fract(a * 3.2 + .5 * length(q.xy) + .16 * fbm(q * 3.)) - .5)); float n = fbm(q * 3.2); tint = mix(vec3(.30, .07, .27), vec3(.55, .30, .55), smoothstep(.35, .75, n)); tint = mix(tint, vec3(.80, .58, .74), max(mid, v * .6)); hgt = .02 * max(mid, v) + .02 * n;`;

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
const XS = [-1.35, 0, 1.35], SH = 0.3, TIP = 2.65, LV = 1.05, IND = "#5a3cb8", RED = "#e0244e", YEL = "#e3cf1e", KEEP = "#5340bf";
/** half a red cabbage, the cut face towards +z, radius about 1 */
function cabbage() {
  const g = new THREE.Group(), edge = (a) => 1 + 0.025 * Math.sin(3 * a + 1) + 0.015 * Math.sin(7 * a), F = new THREE.CircleGeometry(1, 160), p = F.attributes.position;
  for (let i = 1; i < p.count; i++) { const a = Math.atan2(p.getY(i), p.getX(i)); p.setXY(i, p.getX(i) * edge(a), p.getY(i) * edge(a)); } mesh(F, real("cabFace", "#fff", { roughness: 0.42, clearcoat: 0.35 }), g);
  const shell = (k, a0, a1, lift) => { const G = new THREE.SphereGeometry(1, 96, 64, Math.PI, Math.PI), P = G.attributes.position; for (let i = 0; i < P.count; i++) { const v = V(P.getX(i), P.getY(i), P.getZ(i)), a = Math.atan2(v.y, v.x), m = edge(a) * (1 + 0.02 * Math.sin(v.x * 5 + v.z * 4)); P.setXYZ(i, v.x * m, v.y * m, v.z * 0.93); } G.computeVertexNormals(); return G; };
  const leaf = real("cabLeaf", "#fff", { roughness: 0.5, clearcoat: 0.25, side: THREE.DoubleSide }); mesh(shell(), leaf, g);
  for (const s of [-1, 1]) { // two loose outer leaves with wavy rims
    const G = new THREE.SphereGeometry(1.045, 60, 40, s < 0 ? Math.PI * 1.02 : Math.PI * 1.38, Math.PI * 0.6, 0.35 + 0.1 * s, 2.3), P = G.attributes.position, U = G.attributes.uv; for (let i = 0; i < P.count; i++) { const u = U.getX(i), v = U.getY(i), e = Math.pow(Math.max(Math.abs(u - 0.5) * 2, Math.abs(v - 0.5) * 2), 6), m = 1 + 0.07 * e * (0.6 + 0.6 * Math.sin(u * 17 + v * 13)); P.setXYZ(i, P.getX(i) * m, P.getY(i) * m, P.getZ(i) * m * 0.95); } G.computeVertexNormals(); mesh(G, leaf, g);
  }
  const st = mesh(cyl(0.15, 0.19, 0.16, 24), std("#d9c7cf", { roughness: 0.8 }), g, 0, -1.03, -0.12); st.scale.z = 0.8; return g;
}
/** many shreds of leaf in three bent shapes; set(k, position, rotation, size, colour) */
function shreds(n, parent) {
  const m = new THREE.MeshPhysicalMaterial({ roughness: 0.42, clearcoat: 0.3 }), geo = [0, 1, 2].map((k) => { const C = new THREE.CatmullRomCurve3([V(-0.24, 0, 0), V(-0.09, 0.07 + 0.03 * k, 0.04), V(0.07, 0.02, 0.06 * (k - 1)), V(0.24, 0.09 * (k - 0.5), 0)]), G = new THREE.TubeGeometry(C, 14, 0.032, 7), P = G.attributes.position, c = V(0, 0, 0); for (let i = 0; i < P.count; i++) { const f = Math.floor(i / 8) / 14, w = 0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, f * 1.1 + 0.05)); C.getPointAt(f, c); P.setY(i, c.y + (P.getY(i) - c.y) * 0.34); P.setZ(i, c.z + (P.getZ(i) - c.z) * 1.7 * w); } G.computeVertexNormals(); return G; });
  const M = geo.map((g) => { const o = new THREE.InstancedMesh(g, m, Math.ceil(n / 3)); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; parent.add(o); return o; }), T = new THREE.Matrix4(), Q = new THREE.Quaternion(), s3 = V(1, 1, 1), c = new THREE.Color();
  return { n, set(k, p, r, s, col) { Q.setFromEuler(r); T.compose(p, Q, s3.set(s, s, s)); M[k % 3].setMatrixAt(Math.floor(k / 3), T); M[k % 3].setColorAt(Math.floor(k / 3), c.copy(col)); }, done() { M.forEach((o) => { o.instanceMatrix.needsUpdate = true; o.instanceColor.needsUpdate = true; }); } };
}
function knife() {
  const g = new THREE.Group(), s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(1.75, 0); s.quadraticCurveTo(1.4, 0.36, 0.7, 0.4); s.lineTo(0, 0.4); s.closePath();
  mesh(new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.01, bevelSegments: 2 }), std("#e3e8ea", { metalness: 0.55, roughness: 0.28 }), g);
  const h = new THREE.Shape(); h.moveTo(0.05, 0.12); h.lineTo(-1.0, 0.06); h.quadraticCurveTo(-1.16, 0.2, -1.02, 0.36); h.quadraticCurveTo(-0.5, 0.3, 0.05, 0.4); h.closePath(); mesh(new THREE.ExtrudeGeometry(h, { depth: 0.07, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4 }), real("wood", "#4a2f22", { roughness: 0.45, clearcoat: 0.3 }), g, 0, 0, -0.035);
  for (const x of [-0.2, -0.5, -0.8]) { const r = mesh(cyl(0.032, 0.032, 0.15, 16), std("#d9dde0", { metalness: 0.9, roughness: 0.3 }), g, x, 0.23, 0); r.rotation.x = Math.PI / 2; } return g;
}
const FLOOR = (r) => 0.2 + 0.62 * Math.pow(Math.max(0, r) / 0.86, 2.6);   // inside of the mortar
const POUR = seg;

export default {
  id: "lab-cabbage", poster: 0, title: { en: "How can a cabbage find acids?", vi: "Bắp cải tím nhận ra acid bằng cách nào?" },
  scenes: [
    { name: "Question", dur: 8, en: "Red cabbage can help us to find acids. How does it work?", vi: "Bắp cải tím có thể giúp em nhận ra acid. Bằng cách nào?", caps: [[0.8, 8, "How can a cabbage find <b>acids</b>?"]],
      cam: [[0, [3.2, 2.7, 6.2], [0.1, 0.95, 0]], [8, [-0.8, 2.3, 5.2], [0, 0.95, 0]]] },
    { name: "Make the indicator", dur: 15, stack: true, en: "Crush the leaves with a little ethanol, and the purple colour comes out. Ethanol burns easily, so keep it away from flames and wear safety glasses.", vi: "Nghiền lá bắp cải tím với một ít ethanol, màu tím sẽ tiết ra. Ethanol dễ cháy: tránh xa ngọn lửa và đeo kính bảo hộ.", caps: [[0.8, 15, "Crush the leaves with a little <b>ethanol</b>."], [9.6, 15, "Colour comes out."]],
      cam: [[0, [-1.6, 3.9, 4.6], [0, 0.95, 0]], [5, [0, 3.7, 4.2], [0, 0.9, 0]], [15, [1.2, 3.8, 3.5], [0, 0.6, 0]]] },
    { name: "Indicator", dur: 9, en: "An indicator has one colour in an acid and a different colour in an alkali.", vi: "Chất lỏng này là chất chỉ thị: nó có một màu trong acid và màu khác trong kiềm.", caps: [[0.8, 9, "This is an <b>indicator</b>: it changes colour."]],
      cam: [[0, [-2.6, 2.5, 7.0], [0, 1.75, 0]], [9, [0.4, 2.3, 6.4], [0, 1.65, 0]]] },
    { name: "Test", dur: 17, en: "Vinegar is an acid, and it gives red. Water is neutral, so the colour stays blue-purple. Sodium hydroxide is a strong alkali and gives yellow. A weak alkali, like soap, gives green.", vi: "Thêm giấm (acid): đỏ. Thêm nước (trung tính): vẫn xanh tím. Thêm sodium hydroxide (kiềm mạnh): vàng. Kiềm yếu như xà phòng thì cho màu xanh lá.", caps: [[0.8, 17, "<b class='hi'>Acid</b>: red."], [5.8, 17, "<b>Water</b>: stays blue."], [10.8, 17, "<b class='lo'>Alkali</b>: yellow."]],
      cam: [[0, [-2.6, 2.4, 6.4], [-0.6, 1.75, 0]], [5, [-0.8, 2.3, 6.3], [-0.2, 1.75, 0]], [11, [1.8, 2.3, 6.4], [0.4, 1.75, 0]], [15, [0, 2.1, 6.2], [0, 1.6, 0]]] },
    { name: "Kitchen", dur: 11, en: "It works in the kitchen too. Vinegar is an acid, so the red cabbage changes colour.", vi: "Trong bếp cũng vậy: giấm là acid nên làm món bắp cải tím chuyển sang đỏ tươi.", caps: [[0.8, 11, "Vinegar turns cabbage salad <b class='hi'>bright red</b>."]],
      cam: [[0, [-2.6, 3.2, 5.6], [0.1, 1.05, 0]], [6, [0, 3.4, 5.2], [0.1, 1.0, 0]], [11, [1.0, 3.0, 4.3], [0, 0.75, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], en: "The indicator turns yellow. Did we add an acid or an alkali? Remember the three test tubes.", ans: "An alkali! Strong alkalis turn it yellow.", vi: "Nhớ lại ba ống nghiệm: màu vàng xuất hiện khi thêm chất nào?", caps: [[0.6, 10, "The indicator turns <b>yellow</b>."], [2.6, 10, "Acid or alkali?"], [10.5, 14, "<b class='big'>Alkali!</b>"]],
      cam: [[0, [-1.4, 2.2, 6.4], [0, 1.2, 0]], [10, [1.2, 2.0, 6.0], [0, 1.15, 0]], [10.01, [1.6, 2.2, 6.6], [0, 1.6, 0]], [14, [-0.6, 2.1, 6.0], [0, 1.6, 0]]] }
  ],
  async build(S) {
    const { scene } = S, G = (n) => { const g = new THREE.Group(); scene.add(g); return g; }, R = rng(77), lab = labRoom(), kit = labRoom(1); S.rim.intensity = 1.6; S.hemi.intensity = 0.7; scene.environmentIntensity = 0.8; scene.add(bench(26, 9, "#7b5236"));
    const COL = ["#6d2468", "#7f2f80", "#5a1d5c", "#93508f", "#c9a3c4"].map((c) => new THREE.Color(c));
    // 1: board, half cabbage, knife, shreds
    const A = G(), bs = new THREE.Shape(); bs.absarc(-1.9, 0.75, 0.3, Math.PI / 2, Math.PI); bs.absarc(-1.9, -0.75, 0.3, Math.PI, Math.PI * 1.5); bs.absarc(1.9, -0.75, 0.3, Math.PI * 1.5, Math.PI * 2); bs.absarc(1.9, 0.75, 0.3, 0, Math.PI / 2);
    const bd = mesh(new THREE.ExtrudeGeometry(bs, { depth: 0.14, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4 }), real("wood", "#d3a873", { roughness: 0.55 }), A, 0, 0.03, 0.3); bd.rotation.x = -Math.PI / 2;
    const cb = cabbage(); cb.scale.setScalar(0.95); cb.position.set(-0.45, 1.18, 0); cb.rotation.set(-0.12, 0.12, 0.1); A.add(cb);
    const kn = knife(); kn.rotation.set(-Math.PI / 2, 0, 0.32); kn.position.set(0.35, 0.24, 1.35); A.add(kn);
    const s1 = shreds(60, A), E = () => new THREE.Euler(R() * 6.28, R() * 6.28, R() * 6.28); for (let k = 0; k < 60; k++) { const a = R() * 6.28, q = Math.sqrt(R()) * 0.55; s1.set(k, V(1.35 + Math.cos(a) * q, 0.24 + 0.30 * (1 - q / 0.55) * R(), 0.45 + Math.sin(a) * q * 0.75), new THREE.Euler((R() - 0.5) * 0.9, R() * 6.28, (R() - 0.5) * 0.7), 0.85 + R() * 0.4, COL[Math.floor(R() * 5)]); } s1.done();
    // 2: mortar and pestle
    const B = G(), china = new THREE.MeshPhysicalMaterial({ color: "#f3f1ea", roughness: 0.22, clearcoat: 0.7, clearcoatRoughness: 0.15, side: THREE.DoubleSide }), prof = [[0.0001, 0.02], [0.52, 0.02], [0.56, 0.08], [0.5, 0.14], [0.62, 0.24], [0.85, 0.55], [0.97, 0.92], [1.0, 1.0], [0.96, 1.03], [0.9, 0.99]];
    for (let k = 10; k >= 0; k--) prof.push([Math.max(0.0001, 0.87 * k / 10), FLOOR(0.87 * k / 10)]); mesh(lathe(prof, 90), china, B, 0, 0.02, 0);
    const pes = new THREE.Group(); B.add(pes); mesh(curve([[0.0001, 0], [0.12, 0.015], [0.2, 0.09], [0.21, 0.2], [0.14, 0.36], [0.085, 0.55], [0.08, 1.2], [0.1, 1.55], [0.12, 1.68], [0.08, 1.8], [0.0001, 1.82]], 60), china, pes);
    const juiceM = liquidMat("#5a2a9c", 0.9), juice = mesh(new THREE.CircleGeometry(1, 64), juiceM, B); juice.rotation.x = -Math.PI / 2; juice.castShadow = false; juice.renderOrder = 3;
    const s2 = shreds(72, B), M2 = []; for (let k = 0; k < 72; k++) { const a = R() * 6.28, q = Math.sqrt(R()); M2.push({ a, q, h: R(), r: E(), s: 0.75 + R() * 0.4, c: COL[Math.floor(R() * 5)], d: R() }); }
    // 3, 4, 6: three tubes
    const C = G(), T = XS.map((x) => { const v = dyed(testTube(0.3, 2.1, { liquid: IND, opacity: 0.93 })); v.g.position.set(x, SH, 0); v.liquid.material.color.copy(deep(IND)); C.add(v.g); return v; }), C1 = G(); C.add(rack(XS, 0.3, SH, 1.75));
    const q1 = dyed(testTube(0.42, 2.5, { liquid: IND, opacity: 0.93 })); q1.g.position.set(0, SH, 0); q1.liquid.material.color.copy(deep(IND)); q1.fill(1.3); C1.add(q1.g, rack([0], 0.42, SH, 1.75));
    const pip = dropper(), fall = drops(scene, 3); scene.add(pip.g);
    // 5: salad bowl and vinegar jug
    const D = G(), bowlM = new THREE.MeshPhysicalMaterial({ color: "#e9e4d6", roughness: 0.25, clearcoat: 0.8, side: THREE.DoubleSide }); mesh(curve([[0.0001, 0.03], [0.5, 0.03], [0.55, 0.08], [0.6, 0.12], [1.0, 0.36], [1.32, 0.85], [1.35, 0.9], [1.3, 0.89], [0.95, 0.42], [0.5, 0.2], [0.0001, 0.17]], 80), bowlM, D);
    const N = S.hq === false ? 210 : 360, s3 = shreds(N, D), M3 = []; for (let k = 0; k < N; k++) { const a = R() * 6.28, q = Math.sqrt(R()) * 1.03, top = 0.78 + 0.38 * (1 - q * q / 1.0); M3.push({ p: V(Math.cos(a) * q, top + 0.06 + 0.09 * clamp((q - 0.7) / 0.3) - 0.12 * R(), Math.sin(a) * q), r: new THREE.Euler((R() - 0.5) * 1.3, R() * 6.28, (R() - 0.5) * 1.1), s: 0.9 + R() * 0.5, c: Math.floor(R() * 5), d: R() }); }
    const mound = mesh(sphere(1, 48, 24), std("#4c2157", { roughness: 0.7 }), D, 0, 0.62, 0); mound.scale.set(0.98, 0.36, 0.98);
    const jug = new THREE.Group(); D.add(jug); const jm = new THREE.MeshPhysicalMaterial({ color: "#3f6f86", roughness: 0.28, clearcoat: 0.7, side: THREE.DoubleSide }), JG = curve([[0.0001, 0], [0.34, 0], [0.42, 0.12], [0.46, 0.35], [0.36, 0.72], [0.28, 0.92], [0.33, 1.1], [0.3, 1.1], [0.25, 0.92], [0.32, 0.7], [0.4, 0.35], [0.0001, 0.08]], 80);
    { const P = JG.attributes.position; for (let i = 0; i < P.count; i++) { const y = P.getY(i), x = P.getX(i), z = P.getZ(i), a = Math.atan2(z, -x), w = Math.exp(-a * a / 0.12) * clamp((y - 0.85) / 0.25); P.setX(i, x - 0.2 * w); P.setY(i, y + 0.05 * w); } JG.computeVertexNormals(); }
    mesh(JG, jm, jug); mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0.28, 1.0, 0), V(0.6, 1.02, 0), V(0.72, 0.7, 0), V(0.62, 0.35, 0), V(0.42, 0.28, 0)]), 40, 0.05, 12), jm, jug);
    const LIP = V(-0.52, 1.12, 0), SP = V(0.15, 2.1, 0.1), path = []; for (let i = 0; i <= 30; i++) { const f = i / 30; path.push(V(SP.x - 0.16 * f, SP.y - 1.0 * f * f - 0.03 * f, SP.z)); }
    const stream = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path), 60, 0.028, 10), new THREE.MeshPhysicalMaterial({ color: "#e8cf86", roughness: 0.05, transparent: true, opacity: 0.8 }), D), IDX = stream.geometry.index.count;
    const B0 = ["#4a2a80", "#5a378f", "#3a1f6a", "#7f63a8", "#c3b2d6"].map((c) => new THREE.Color(c)), B1 = ["#b3123f", "#c92350", "#980f38", "#d9527a", "#efb0c4"].map((c) => new THREE.Color(c)), cc = new THREE.Color(), ca = V(0, 0, 0);
    return function frame(k, t, time) {
      scene.background = k === 4 || k === 0 ? kit : lab; A.visible = k === 0; B.visible = k === 1; C.visible = k === 2 || k === 3 || (k === 5 && t > 10); C1.visible = k === 5 && t <= 10; D.visible = k === 4; fall.hide(); pip.g.visible = false;
      if (k === 1) {
        const eth = seg(t, 2.6, 4.4), up = seg(t, 1.0, 1.7) * 0 + 1, work = seg(t, 5.2, 6.2) * (1 - seg(t, 12.0, 13.2)), g = lin(t, 5.6, 12.4), a = 2.1 * (t - 5.2) * (t > 5.2 ? 1 : 0), rr = 0.32;
        pip.g.visible = t < 5.4; pip.juice("#cfe3ea", 1 - 0.8 * eth, 0.4); const px = lerp(-2.0, -0.05, seg(t, 1.0, 2.4)) - 2.4 * seg(t, 4.4, 5.4); pip.g.position.set(px, 1.65 + 0.9 * Math.pow(clamp(-px / 2), 2), 0.05); fall.show(t, 2.5, 0.55, V(-0.05, 1.65, 0.05), 0.62, "#cfe3ea", 0.6);
        const dn = seg(t, 4.8, 6.0), tip = V(Math.cos(a) * rr, FLOOR(rr) + 0.03 + 0.05 * Math.abs(Math.sin(a * 2)) * work, Math.sin(a) * rr), hi = V(Math.cos(a) * 0.62 + 0.25, 2.0, Math.sin(a) * 0.5 - 0.2).sub(V(Math.cos(a) * rr, 0.4, Math.sin(a) * rr)).normalize();
        pes.position.lerpVectors(V(1.3, 2.6, -0.4), tip, dn); pes.quaternion.setFromUnitVectors(V(0, 1, 0), hi); pes.visible = dn > 0.01;
        M2.forEach((m, i) => { const s = m.s * lerp(1, 0.42, clamp(g * 1.4 - 0.4 * m.d)), an = m.a + g * 5 * (0.5 + m.d), q = m.q * lerp(0.62, 0.6, g), h = lerp(0.42 * m.h * (1.1 - m.q), 0.1 * m.h, g); s2.set(i, V(Math.cos(an) * q, FLOOR(q) + 0.2 * (1 - 0.5 * g) + h, Math.sin(an) * q), new THREE.Euler(m.r.x + g * 3 * m.d, m.r.y + an, m.r.z), s, cc.copy(m.c).lerp(COL[2], 0.5 * g)); }); s2.done();
        const lv = lerp(0.2, 0.36, Math.max(0.35 * eth, seg(t, 5.8, 12))), rad = 0.86 * Math.pow((lv - 0.2) / 0.62, 1 / 2.6) * 0.99; juice.visible = lv > 0.21; juice.position.y = lv + 0.02; juice.scale.setScalar(Math.max(0.01, rad)); juiceM.color.set("#cfe0e6").lerp(cc.set("#4b1f96"), seg(t, 5.8, 10)); juiceM.opacity = lerp(0.4, 0.93, seg(t, 5.8, 10));
      }
      if (k === 2) { // a clean pipette carries the same amount into each tube
        const i = Math.min(2, Math.max(0, Math.floor((t - 0.6) / 2.3))), q = t - 0.6 - i * 2.3, x = lerp(i ? XS[i - 1] : -3, XS[i], seg(q, 0, 0.8)), up = seg(t, 7.3, 8.4); pip.g.visible = true; pip.g.position.set(x, TIP + 0.25 * Math.sin(Math.PI * clamp(q / 0.8)) + 3 * up, 0); pip.juice(IND, 1 - 0.3 * (i + clamp((q - 0.8) / 1.2)));
        T.forEach((v, j) => { v.fill(LV * seg(t, 0.6 + j * 2.3 + 0.95, 0.6 + j * 2.3 + 2.2)); v.dye(IND, 99); }); fall.show(q, 0.75, 0.32, V(XS[i], TIP, 0), SH + 0.3 + 0.6 * clamp((q - 0.9) / 1.3), IND);
      }
      if (k === 3 || (k === 5 && t > 10)) {
        T.forEach((v, j) => { const p = k === 3 ? seg(t, 2.6 + j * 5, 4.8 + j * 5) : 1; v.fill(LV + 0.08 * p); v.dye([RED, KEEP, YEL][j], p >= 1 ? -9 : p <= 0 ? 99 : lerp(LV + 0.5, -0.45, p), 0.93, time * 0.7); });
      }
      if (k === 3) { const i = Math.min(2, Math.floor(t / 5)), q = t - i * 5, c = ["#f0dca0", "#e4f1f5", "#e9eef0"][i]; pip.g.visible = t < 14.8; pip.g.position.set(XS[i], TIP + 2.6 * (1 - seg(q, 0.3, 1.6)) + 2.6 * seg(q, 3.6, 4.7), 0); pip.juice(c, 1 - 0.7 * clamp((q - 1.8) / 1.4), 0.45); fall.show(q, 1.7, 0.5, V(XS[i], TIP, 0), SH + LV, c, 0.6); }
      if (k === 4) {
        const tilt = seg(t, 1.2, 2.8) * (1 - seg(t, 6.0, 7.4)); jug.rotation.z = 1.25 * tilt; ca.copy(LIP).applyAxisAngle(V(0, 0, 1), jug.rotation.z); jug.position.copy(SP).sub(ca).add(V(1.6 * (1 - tilt), 0.25 * (1 - tilt), 0));
        const on = lin(t, 2.7, 3.1), off = lin(t, 5.9, 6.3); stream.visible = on > 0 && off < 1; const i0 = Math.floor(IDX * off / 6) * 6, i1 = Math.floor(IDX * on / 6) * 6; stream.geometry.setDrawRange(i0, Math.max(0, i1 - i0));
        const fr = lerp(-0.25, 1.75, lin(t, 3.2, 8.6)); M3.forEach((m, i) => { const d = Math.hypot(m.p.x, m.p.z - 0.1) + 0.35 * (m.d - 0.5), w = clamp((fr - d) / 0.3); s3.set(i, m.p, m.r, m.s, cc.copy(B0[m.c]).lerp(B1[m.c], w)); }); s3.done(); mound.material.color.set("#352a78").lerp(cc.set("#8f1440"), seg(t, 4, 8));
      }
      if (C1.visible) { const p = seg(t, 1.0, 3.2); q1.dye(YEL, p >= 1 ? -9 : lerp(1.8, -0.45, p), 0.93, time * 0.7); }
    };
  }
};
