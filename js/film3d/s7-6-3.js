// Film "What is under your feet?" - Science 7, topic 6.3 Structure of the Earth.
import { THREE, V, clamp, lerp, seg, lin, smooth, rng, mesh, sphere, cyl, std, real, bench, backdrop, radial, LOOKS } from "./core.js";
import { SKYNOISE, makeEarth, makeStars } from "./eclipse.js";
import { conifer } from "./watercycle.js";
import { tag } from "./s8-1-1.js";
import { tagText } from "./s8-6-1.js";

LOOKS.s763_grass = `float n = fbm(q * 1.1), f = fbm(q * 9.), s = vn(q * 40.); hgt = .05 * f + .012 * s; tint = mix(vec3(.70, .82, .50), vec3(1.15, 1.05, .82), n * 1.3) * (.55 + .7 * f + .15 * s);`;
LOOKS.s763_shell = `float n = fbm(q * 3.), s = vn(q * 34.), d = smoothstep(.70, .80, vn(q * 13.)); hgt = .0016 * s; tint = vec3(.90 + .18 * n) * (1. - .16 * d) * (.97 + .05 * s);`;
LOOKS.s763_white = `float n = fbm(q * 3.); hgt = .004 * n; tint = mix(vec3(.94, .92, .87), vec3(1.02, 1.01, .98), n * 1.4);`;
LOOKS.s763_yolk = `float n = fbm(q * 4.), f = fbm(q * 22.); hgt = .018 * f; tint = mix(vec3(.92, .80, .62), vec3(1.08, 1.05, 1.), n * 1.3) * (.72 + .5 * f);`;

const VERT = `varying vec3 vO, vW, vN; void main() { vO = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`;
const END = `\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n`, WEDGE = `uniform float uOpen; const float DIR = 0.6; bool cutAway(vec3 w) { return abs(atan(w.x, w.z) - DIR) < uOpen; }\n`;
const flat = (o) => { o.castShadow = o.receiveShadow = false; return o; };
const DIR = 0.6, OP = 0.80, R = 2.2, R1 = 0.546 * R, R2 = 0.192 * R, KM = 8 / 35;   // true proportions: core 3480 km and inner core 1220 km of 6371 km; KM: units for one kilometre in the cut ground

// ------------------------------------------------------------------ the hot inside of the Earth
/** kind 0: cut faces, 1: the ball of the molten outer core, 2: the inner core */
function hot(uT, uOpen, kind) {
  return new THREE.ShaderMaterial({ uniforms: { uT, uOpen, uKind: { value: kind }, uSide: { value: 1 } }, side: kind ? THREE.FrontSide : THREE.DoubleSide, vertexShader: VERT, fragmentShader: `varying vec3 vO, vW, vN; uniform float uT, uKind, uSide;` + WEDGE + SKYNOISE + `
    void main() { if (uKind > .5 && uKind < 1.5 && cutAway(vW)) discard; float r = length(vO) / ${R.toFixed(2)}, a = 0., b = 0., c = 0.; bool metal = r < .5465;
      vec3 q = vO * (uKind > 1.5 ? 5. : metal ? 2.6 : 1.9); for (int j = 0; j < 3; j++) { float v = fbm(j == 0 ? q + vec3(0., uT * (metal ? .10 : .035), uT * .03) : j == 1 ? q * 1.3 + 2.6 * a + vec3(uT * (metal ? .07 : .02), 0., 4.) : q * 6. + 9.); if (j == 0) a = v; else if (j == 1) b = v; else c = v; }
      vec3 col; if (uKind > 1.5) { float f = smoothstep(.42, .58, a); col = mix(vec3(1.05, .78, .36), vec3(1.55, 1.30, .80), f) * (.55 + .75 * c); }
      else if (metal) { float s = smoothstep(.30, .68, b); col = mix(vec3(.62, .13, .012), vec3(1.30, .56, .07), s) * (.70 + .5 * c); }
      else { float h = clamp((r - .546) / .446, 0., 1.), s = smoothstep(.32, .66, b + .10 * (1. - h)); col = mix(mix(vec3(.30, .055, .018), vec3(.62, .15, .025), s), mix(vec3(.085, .022, .014), vec3(.25, .050, .018), s), pow(h, .75)) * (.70 + .62 * c); col = mix(col, vec3(.05, .025, .02), .35 * smoothstep(.955, .99, r)); if (r > .9915) col = vec3(.50, .38, .25) * (.75 + .5 * c); }
      float f = max(0., dot(normalize(vN), normalize(cameraPosition - vW))); if (uKind > .5) col *= .50 + .62 * pow(f, .8); else col *= uSide; gl_FragColor = vec4(col, 1.);` + END + `}` });
}

// ------------------------------------------------------------------ the ground, cut open: 1 km = KM units
const WALL = `varying vec3 vO, vW, vN; uniform float uT;` + SKYNOISE + `
  float hs(float x) { return fract(sin(x * 91.7) * 4375.5); }
  void main() { vec2 p = vW.xy; float d = -p.y, w = 0., n = 0., g = 0., e = 0., m = 0.;
    for (int j = 0; j < 5; j++) { float v = fbm(j == 0 ? vec3(p.x * .30, p.y * .42, 1.) : j == 1 ? vec3(p.x * 1.1, (p.y + 1.1 * w) * 6., 2.) : j == 2 ? vec3(p * 7., 3.) : j == 3 ? vec3(p.x * .55, p.y * .75 - uT * .05, 4. + uT * .03) : vec3(p * 1.1 + 2.6 * e + vec2(uT * .03, 0.), 5.)); if (j == 0) w = v; else if (j == 1) n = v; else if (j == 2) g = v; else if (j == 3) e = v; else m = v; }
    float y = d + 1.5 * (w - .5) + .10 * p.x, k = floor(y * 2.6), f = fract(y * 2.6), hh = hs(k), b = 8. + .5 * (w - .5);   // b: bottom of the crust, 35 km
    vec3 s = mix(mix(vec3(.42, .29, .17), vec3(.55, .45, .32), hh), mix(vec3(.30, .27, .25), vec3(.45, .22, .13), hs(k + 7.)), step(.55, hs(k + 3.))); s *= .62 + .75 * n; s *= 1. - .45 * smoothstep(.12, .0, min(f, 1. - f));
    float deep = smoothstep(2.6, 4.2, y); vec3 gr = mix(vec3(.17, .16, .165), vec3(.34, .30, .285), smoothstep(.36, .62, g)) * (.7 + .6 * n); gr = mix(gr, vec3(.42, .38, .35), .5 * smoothstep(.62, .72, g)); vec3 c = mix(s, gr, deep); float hgt = mix(.05 * n + .05 * smoothstep(0., .1, f), .02 * n, deep) + .045 * g;
    c = mix(vec3(.105, .066, .038) * (.6 + .9 * g), c, smoothstep(.10, .16, d + .10 * (g - .5)));
    vec3 N = normalize(vN), sx = dFdx(vW), sy = dFdy(vW), A = cross(sy, N), B = cross(N, sx); float det = dot(sx, A); N = normalize(abs(det) * N - sign(det) * (dFdx(hgt) * A + dFdy(hgt) * B)); float l = .30 + 1.15 * max(0., dot(N, normalize(vec3(-.55, .62, .60)))); c *= l * .82;
    float heat = smoothstep(4.6, 8., d); c = mix(c, c * vec3(.62, .34, .27), heat); c += vec3(.36, .050, .008) * pow(heat, 3.) * (.25 + 1.2 * smoothstep(.42, .66, m));
    float in1 = smoothstep(b - .05, b + .05, d + .16 * (g - .5)), q = smoothstep(.36, .72, m + .012 * (d - 8.)); vec3 hotc = mix(vec3(.13, .020, .009), vec3(1.05, .27, .035), q * q) * (.45 + .95 * g + .35 * n) * (.6 + .8 * smoothstep(.3, .7, e)); c = mix(c, hotc, in1);
    gl_FragColor = vec4(c, 1.);` + END + `}`;
const H = (x, z) => (0.16 * Math.sin(x * 0.5 + 1) * Math.cos(z * 0.35) + 0.07 * Math.sin(x * 1.3 - z)) * smooth(-0.6, -4, z) + 0.028 * Math.max(0, -z - 4);
function drillRig(parent) {
  const g = new THREE.Group(), red = std("#b8392b", { roughness: 0.5, metalness: 0.3 }), wh = std("#e6e3dc", { roughness: 0.5, metalness: 0.2 }), st = std("#6d757c", { roughness: 0.4, metalness: 0.7 }), dk = std("#3a3f45", { roughness: 0.6, metalness: 0.4 }); parent.add(g);
  const bar = (a, b, r, m) => { const o = mesh(cyl(r, r, a.distanceTo(b), 8), m, g); o.position.copy(a).lerp(b, 0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); };
  const Y0 = 0.34, Y1 = 3.35, W = (y) => lerp(0.46, 0.12, (y - Y0) / (Y1 - Y0)), P = (i, y) => V([1, 1, -1, -1][i % 4] * W(y), y, [1, -1, -1, 1][i % 4] * W(y)), n = 8;
  for (let k = 0; k < n; k++) { const a = lerp(Y0, Y1, 1 - Math.pow(1 - k / n, 1.15)), b = lerp(Y0, Y1, 1 - Math.pow(1 - (k + 1) / n, 1.15)), m = k % 2 ? wh : red; for (let i = 0; i < 4; i++) { bar(P(i, a), P(i, b), 0.022, m); bar(P(i, b), P(i + 1, b), 0.012, m); bar(P(i, a), P(i + 1, b), 0.009, m); bar(P(i + 1, a), P(i, b), 0.009, m); } }
  mesh(new THREE.BoxGeometry(1.5, 0.07, 1.25), dk, g, 0, 0.32, 0); for (const x of [-0.68, 0.68]) for (const z of [-0.55, 0, 0.55]) mesh(new THREE.BoxGeometry(0.07, 0.34, 0.07), st, g, x, 0.16, z); mesh(new THREE.BoxGeometry(0.34, 0.12, 0.34), st, g, 0, 3.42, 0); mesh(cyl(0.09, 0.09, 0.07, 20), dk, g, 0, 3.54, 0).rotation.x = Math.PI / 2;
  for (const z of [-0.6, 0.6]) { bar(V(-0.75, 0.62, z), V(0.75, 0.62, z), 0.010, wh); for (let i = 0; i < 6; i++) bar(V(-0.75 + i * 0.3, 0.35, z), V(-0.75 + i * 0.3, 0.62, z), 0.008, wh); }
  const hut = new THREE.Shape(); { const w = 1.15; hut.moveTo(-w / 2, 0); for (let i = 0; i <= 60; i++) hut.lineTo(-w / 2 + w * i / 60, 0); hut.lineTo(w / 2, 0.62); hut.lineTo(0, 0.80); hut.lineTo(-w / 2, 0.62); } const h = mesh(new THREE.ExtrudeGeometry(hut, { depth: 0.8, bevelEnabled: false }), std("#d9d4c6", { roughness: 0.7 }), g, 1.75, 0, -0.7); mesh(new THREE.BoxGeometry(0.24, 0.44, 0.02), std("#4a6a7c"), h, -0.3, 0.23, 0.81); mesh(new THREE.BoxGeometry(0.34, 0.22, 0.02), std("#9fc0d0", { roughness: 0.15 }), h, 0.22, 0.38, 0.81); for (const s of [-1, 1]) { const r = mesh(new THREE.BoxGeometry(0.68, 0.03, 0.92), std("#8c3f33", { roughness: 0.6 }), h, s * 0.30, 0.725, 0.4); r.rotation.z = -s * 0.303; }
  for (let i = 0; i < 9; i++) { const row = i < 5 ? 0 : 1, k = row ? i - 5 : i; const o = mesh(cyl(0.045, 0.045, 1.5, 14), st, g, -1.75, 0.05 + row * 0.08, -0.5 + k * 0.095 + row * 0.047); o.rotation.z = Math.PI / 2; }
  const spin = mesh(new THREE.CylinderGeometry(0.03, 0.03, 3.0, 6), st, g, 0, 1.75, 0); mesh(cyl(0.10, 0.07, 0.24, 16), std("#d8a62a", { roughness: 0.4 }), g, 0, 2.6, 0); mesh(cyl(0.15, 0.15, 0.06, 24), dk, g, 0, 0.40, 0); return { g, spin };
}

// ------------------------------------------------------------------ a boiled egg cut lengthways, still in its shell
const EA = 1.42, EB = 1.06, eggR = (u) => EB * Math.sqrt(Math.max(0, 1 - u * u)) * (1 - 0.17 * u);   // u = -1 (round end) ... 1 (pointed end)
function eggHalf(parent) {
  const g = new THREE.Group(); parent.add(g); const prof = (k) => { const L = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI, u = -Math.cos(a); L.push(new THREE.Vector2(Math.max(0.0001, eggR(u) * k), u * (EA - (1 - k) * EB))); } return L; };
  const body = mesh(new THREE.LatheGeometry(prof(1), 72, 0, Math.PI), real("s763_shell", "#c98a5c", { roughness: 0.62, side: THREE.DoubleSide }), g); body.rotation.set(0, 0, -Math.PI / 2);
  const shape = (k) => new THREE.Shape(prof(k).map((p) => new THREE.Vector2(p.y, p.x)).concat(prof(k).reverse().map((p) => new THREE.Vector2(p.y, -p.x))));
  const ringS = shape(1); ringS.holes.push(new THREE.Path(shape(0.972).getPoints())); const lay = (s, d, m, y) => { const o = mesh(new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 2, curveSegments: 24 }).rotateX(-Math.PI / 2), m, g, 0, y, 0); return o; };
  lay(ringS, 0.03, real("s763_shell", "#d9a883", { roughness: 0.75 }), -0.02);
  // the white: a gently rounded sheet; the yolk: a low dome of crumbly yellow, a little off the middle
  const dome = (fx, fz, hgt, rough) => { const n = 40, m = 120, P = [], I = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const a = j / m * 6.2832, k = i / n, x = fx(a) * k, z = fz(a) * k; P.push(x, hgt * (1 - Math.pow(k, 6)) + rough * Math.sin(x * 21 + z * 9) * Math.sin(z * 19 - x * 5) * (1 - k), z); } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const q = i * (m + 1) + j; I.push(q, q + m + 1, q + 1, q + 1, q + m + 1, q + m + 2); } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); G.setIndex(I); G.computeVertexNormals(); return G; };
  const ed = (a) => { const u = Math.cos(a); return [u * EA * 0.970, eggR(u) * 0.970 * Math.sign(Math.sin(a) || 1)]; };
  mesh(dome((a) => ed(a)[0], (a) => ed(a)[1], 0.022, 0.0016), real("s763_white", "#fffdf6", { emissive: "#fff6e6", emissiveIntensity: 0.34, roughness: 0.22, clearcoat: 0.6, clearcoatRoughness: 0.25, side: THREE.DoubleSide }), g, 0, 0.0, 0);
  const wob = (a) => 1 + 0.018 * Math.sin(3 * a + 1) + 0.012 * Math.sin(5 * a); mesh(dome((a) => 0.60 * wob(a) * Math.cos(a), (a) => 0.575 * wob(a) * Math.sin(a), 0.032, 0.004), real("s763_yolk", "#f7a81c", { emissive: "#f08a10", emissiveIntensity: 0.16, roughness: 0.85, side: THREE.DoubleSide }), g, -0.14, 0.018, 0); return g;
}

export default {
  id: "s7-6-3", book: "s7", sec: "6.3", poster: 2, title: { en: "What is under your feet?", vi: "Dưới chân ta có gì?" },
  scenes: [
    { name: "Question", dur: 10, en: "The deepest hole in the world is only about 12 km deep. What is below it?", vi: "Lỗ khoan sâu nhất thế giới ở Nga chỉ sâu khoảng 12 km. Từ mặt đất tới tâm Trái Đất còn hơn 6000 km nữa! (Giàn khoan vẽ to hơn thật.)", caps: [[0.8, 10, "The deepest hole is only 12 km. What is <b>below</b>?"]],
      cam: [[0, [1.3, 2.1, 9.6], [0.3, 1.55, 0]], [2.4, [1.1, 2.0, 9.3], [0.3, 1.45, 0]], [8.6, [0.7, -1.9, 7.2], [0.1, -2.1, 0]], [10, [0.7, -1.9, 7.2], [0.1, -2.1, 0]]] },
    { name: "Crust and mantle", dur: 12, flow: true, en: "The crust is solid rock. Below it is the mantle. It is mostly solid too, but very hot, and it flows extremely slowly.", vi: "Vỏ dưới các lục địa dày trung bình khoảng 35 km. Đá của lớp manti rất nóng, chảy cực chậm; phần lớn vẫn là đá rắn.", caps: [[0.6, 4.4, "The <b>crust</b> is solid rock."], [5.4, 12, "The <b class='hi'>mantle</b>: hot rock that can flow."]],
      cam: [[0, [0.7, -1.9, 7.2], [0.1, -2.1, 0]], [1.2, [0.7, -1.9, 7.2], [0.1, -2.1, 0]], [7.6, [-0.3, -8.4, 7.4], [0, -8.7, 0]], [12, [-0.5, -9.2, 7.6], [0, -9.5, 0]]] },
    { name: "Layers", dur: 12, en: "The Earth opens like an orange. The crust is only a very thin line around a thick mantle.", vi: "Trái Đất được mở ra như một quả cam. Các lớp vẽ đúng tỉ lệ thật: vỏ chỉ là một đường rất mỏng ở mép ngoài.", caps: [[0.8, 12, "A very thin <b>crust</b>, a thick <b class='hi'>mantle</b>."]],
      cam: [[0, [-1.6, 1.7, 11.4], [0, -0.22, 0]], [6, [1.4, 3.1, 10.6], [0.35, -0.22, 0]], [12, [1.9, 3.0, 10.3], [0.45, -0.22, 0]]] },
    { name: "Core", dur: 13, flow: true, en: "The outer core is molten metal. The inner core is even hotter, but strong pressure from all sides keeps it solid.", vi: "Lõi là kim loại. Lõi ngoài nóng chảy; lõi trong rắn, dù còn nóng hơn, vì bị ép rất mạnh từ mọi phía.", caps: [[0.8, 5.6, "Outer <b class='hi'>core</b>: molten metal."], [7.2, 13, "Inner <b>core</b>: solid metal."]],
      cam: [[0, [1.9, 3.0, 10.3], [0.45, -0.22, 0]], [4.0, [1.6, 1.9, 6.0], [0.55, -0.2, 0.1]], [13, [2.1, 1.8, 5.6], [0.6, -0.2, 0.1]]] },
    { name: "Egg", dur: 11, en: "A boiled egg is a simple model. Shell means crust, white means mantle, and yolk means core.", vi: "Quả trứng luộc là một mô hình đơn giản: vỏ trứng là vỏ Trái Đất, lòng trắng là lớp manti, lòng đỏ là lõi. (Lõi trong và lõi ngoài không thấy được ở đây.)", caps: [[0.8, 11, "A boiled egg is a simple <b>model</b>."]],
      cam: [[0, [1.2, 4.6, 5.2], [0.45, 0.62, 0.0]], [11, [-0.1, 4.9, 4.7], [0.4, 0.62, -0.05]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "Look inside the Earth again. Which part is made of molten metal?", ans: "It is B, the outer core!", vi: "Nhớ lại: phần nào là kim loại, nhưng ở thể lỏng?", caps: [[0.6, 10, "Inside the Earth again."], [2.6, 10, "<b>Molten metal</b>: <b class='lo'>A</b>, <b class='lo'>B</b> or <b class='lo'>C</b>?"], [10.5, 14, "<b class='big'>B!</b> The <b>outer core</b>."]],
      cam: [[0, [2.7, 2.7, 11.0], [0.35, -0.52, 0]], [14, [1.7, 2.5, 10.8], [0.35, -0.52, 0]]] }
  ],
  async build(S) {
    const { scene, camera } = S, G = () => { const g = new THREE.Group(); scene.add(g); return g; }, space = new THREE.Color("#010207"), stars = makeStars(S.hq ? 1000 : 500); scene.add(stars); const uT = { value: 0 };
    // ---- the cut ground with the drilling rig on top
    const gd = G(); const wall = flat(mesh(new THREE.PlaneGeometry(40, 17).translate(0, -8.5, 0), new THREE.ShaderMaterial({ uniforms: { uT }, vertexShader: VERT, fragmentShader: WALL }), gd));
    const tg = new THREE.PlaneGeometry(60, 34, 180, 110).rotateX(-Math.PI / 2).translate(0, 0, -17), tp = tg.attributes.position; for (let i = 0; i < tp.count; i++) tp.setY(i, H(tp.getX(i), tp.getZ(i))); tg.computeVertexNormals(); mesh(tg, real("s763_grass", "#7f9a45", { roughness: 0.95 }), gd).castShadow = false;
    { const n = S.hq ? 9000 : 4000, b = new THREE.ConeGeometry(0.011, 0.15, 3, 1, true).translate(0, 0.07, 0), I = new THREE.InstancedMesh(b, new THREE.MeshStandardMaterial({ roughness: 0.9, side: THREE.DoubleSide }), n), r = rng(4), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), C = new THREE.Color(); for (let i = 0; i < n; i++) { const x = (r() - 0.5) * 17, z = -5.5 * Math.pow(r(), 1.7), s = 0.5 + 0.8 * r(); E.set((r() - 0.5) * 0.9, r() * 6, (r() - 0.5) * 0.9); M.compose(V(x, H(x, z), z), Q.setFromEuler(E), V(s, s, s)); I.setMatrixAt(i, M); I.setColorAt(i, C.setHSL(0.20 + 0.06 * r(), 0.42, 0.20 + 0.18 * r())); } I.receiveShadow = true; gd.add(I); }
    { const T = new THREE.InstancedMesh(conifer(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide }), 60), r = rng(15), M = new THREE.Matrix4(), Q = new THREE.Quaternion(); for (let i = 0; i < 60; i++) { const x = -20 + 40 * r(), z = -11 - 15 * r(), s = 1.7 + 1.4 * r(); M.compose(V(x, H(x, z) - 0.05, z), Q.setFromAxisAngle(V(0, 1, 0), r() * 6), V(s, s, s)); T.setMatrixAt(i, M); } T.castShadow = true; gd.add(T); }
    const rig = drillRig(gd); rig.g.position.set(0, 0, -0.85); const HOLE = 12 * KM, steel = std("#aab2b9", { metalness: 0.75, roughness: 0.3 }); const hole = flat(mesh(new THREE.PlaneGeometry(0.17, HOLE).translate(0, -HOLE / 2, 0), new THREE.MeshBasicMaterial({ color: "#120c08" }), gd, 0, 0, 0.006)); const pipe = mesh(cyl(0.036, 0.036, HOLE - 0.1, 16), steel, gd, 0, -(HOLE - 0.1) / 2, 0.02); const bit = mesh(new THREE.ConeGeometry(0.075, 0.17, 12), std("#5b5148", { metalness: 0.6, roughness: 0.5 }), gd, 0, -HOLE + 0.08, 0.03); bit.rotation.x = Math.PI;
    const sky = backdrop((g) => { const l = g.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#5f9fd4"); l.addColorStop(0.7, "#d3e6ef"); l.addColorStop(1, "#e8eee9"); g.fillStyle = l; g.fillRect(0, 0, 960, 540); g.filter = "blur(16px)"; g.fillStyle = "rgba(255,255,255,.75)"; [[180, 120, 130, 22], [270, 105, 80, 24], [700, 170, 170, 20], [620, 155, 70, 22]].forEach(([x, y, a, b]) => { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); }); });
    // ---- the Earth that opens like an orange
    const er = G(), E = makeEarth(R), uO = { value: 0 }, uO2 = { value: 0 }; er.add(E.g); E.g.rotation.z = -0.22; E.u.uOpen = uO; E.u.uSpec.value = 0.3; E.u.uAmb.value = 0.06; const em = E.ball.material; em.fragmentShader = em.fragmentShader.replace("void main() {", WEDGE + "void main() { if (cutAway(vW)) discard;"); em.needsUpdate = true;
    const faces = (r0, r1, u) => [-1, 1].map((s) => { const m = hot(uT, u, 0), f = flat(mesh(new THREE.RingGeometry(r0, r1, 128, 1, -Math.PI / 2, Math.PI), m, er)); m.uniforms.uSide.value = s > 0 ? 1 : 0.86; return { f, s }; }), F1 = faces(R1, R * 0.9995, uO), F2 = faces(R2, R1, uO2), core1 = flat(mesh(sphere(R1, 96, 64), hot(uT, uO2, 1), er)), core2 = flat(mesh(sphere(R2, 64, 44), hot(uT, uO2, 2), er));
    const pose = (L, o) => L.forEach(({ f, s }) => { f.visible = o > 0.004; f.rotation.y = DIR + s * o - Math.PI / 2; });
    // ---- the egg on a wooden board
    const eg = G(); eg.add(bench(16, 11, "#5f7f8c")); const bs = new THREE.Shape(); { const w = 2.6, h = 1.65, r = 0.35; bs.moveTo(-w + r, -h); bs.lineTo(w - r, -h); bs.quadraticCurveTo(w, -h, w, -h + r); bs.lineTo(w, h - r); bs.quadraticCurveTo(w, h, w - r, h); bs.lineTo(-w + r, h); bs.quadraticCurveTo(-w, h, -w, h - r); bs.lineTo(-w, -h + r); bs.quadraticCurveTo(-w, -h, -w + r, -h); } mesh(new THREE.ExtrudeGeometry(bs, { depth: 0.12, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3 }).rotateX(-Math.PI / 2), real("wood", "#d2a06a", { roughness: 0.6 }), eg, 0.35, 0.03, 0.05);
    const half = eggHalf(eg); half.scale.setScalar(0.78); half.position.set(-0.15, 0.98, 0.2); half.rotation.set(0.10, 0.25, 0.0);
    { const L = []; for (let i = 0; i <= 60; i++) { const u = -Math.cos(i / 60 * Math.PI); L.push(new THREE.Vector2(Math.max(0.0001, eggR(u)), u * EA)); } const w = mesh(new THREE.LatheGeometry(L, 72), real("s763_shell", "#c98a5c", { roughness: 0.62 }), eg, 2.05, 0.97, -0.75); w.scale.setScalar(0.78); w.rotation.set(0.2, 0.5, 1.45); }
    const room = backdrop((g) => radial(g, 480, 180, 640, [[0, "#c9d6da"], [0.6, "#8ba0a8"], [1, "#4d626b"]]));
    // ---- labels
    const T = Object.fromEntries(["12 km", "35 km", "crust", "mantle", "outer core", "inner core"].map((t) => [t, tag(t, scene, { h: 0.075 })])), ABC = ["A", "B", "C"].map((t) => { const o = tagText(t, { h: 0.44, bg: "#1f5f8c" }); scene.add(o.m); return o; }), coreT = tag("core", scene, { h: 0.075 }), key0 = S.key.position.clone(), face = (r, o, s, y = 0) => V(Math.sin(DIR + s * o) * Math.sqrt(r * r - y * y), y, Math.cos(DIR + s * o) * Math.sqrt(r * r - y * y));

    return function frame(k, t, time) {
      const ground = k < 2, egg = k === 4, earth = !ground && !egg; gd.visible = ground; er.visible = stars.visible = earth; eg.visible = egg; scene.background = ground ? sky : egg ? room : space; uT.value = time; Object.values(T).forEach((x) => x.show(camera, 0)); ABC.forEach((o) => { o.m.visible = false; });
      S.key.position.copy(key0); S.key.color.set("#fff3e2"); S.key.intensity = 2.6; S.rim.intensity = 1; S.fill.intensity = 0.5; S.hemi.intensity = 0.5; scene.environmentIntensity = 0.5;
      if (ground) {
        S.key.position.set(-5, 8, 6); S.key.intensity = 3.4; S.hemi.intensity = 0.9; rig.spin.rotation.y = pipe.rotation.y = bit.rotation.y = time * 3;
        if (k === 0) T["12 km"].show(camera, seg(t, 7.4, 8.4), V(0.09, -HOLE, 0.03), V(1.5, -HOLE - 0.25, 0.03)); else { T["12 km"].show(camera, 1 - seg(t, 2.4, 3.2), V(0.09, -HOLE, 0.03), V(1.5, -HOLE - 0.25, 0.03)); T["35 km"].show(camera, seg(t, 6.0, 7.0), V(1.0, -8.0, 0.02), V(2.2, -8.5, 0.02)); }
      }
      if (earth) {
        E.lon(222); E.u.uT.value = time; E.u.uSun.value.set(-6, 14, 26); const o = k === 2 ? OP * seg(t, 1.0, 4.6) : OP, o2 = k === 2 ? 0 : k === 3 ? OP * seg(t, 5.8, 8.2) : OP; uO.value = o; uO2.value = o2; pose(F1, o); pose(F2, o2);
        if (k === 2) { T.crust.show(camera, seg(t, 5.2, 6.0), face(R * 0.997, o, 1, 0.75), V(3.3, 1.35, 0.6)); T.mantle.show(camera, seg(t, 6.6, 7.4), face(1.78, o, 1, -0.45), V(3.4, -0.75, 0.9)); }
        if (k === 3) { T["outer core"].show(camera, seg(t, 3.0, 3.8), face(0.88, Math.max(o2, 0.02), 1, -0.42), V(2.25, -0.30, 1.3)); T["inner core"].show(camera, seg(t, 8.4, 9.2), V(0.22, 0.20, 0.31), V(1.9, 0.95, 1.1)); }
        if (k === 5) { const p = [face(1.72, o, 1, 0), face(0.86, o2, 1, 0), V(0.20, 0, 0.42)]; ABC.forEach((x, i) => { x.m.position.copy(p[i]).add(V(0, 0, 0.1)); x.face(camera, seg(t, 2.6 + i * 0.3, 3.2 + i * 0.3) * (i === 1 ? 1 : 1 - 0.75 * seg(t, 10, 10.6))); x.m.scale.setScalar(i === 1 ? 1 + 0.35 * seg(t, 10.3, 11) : 1); }); }
      }
      if (egg) { S.key.position.set(-4, 7, 3.5); S.key.intensity = 4.2; S.hemi.intensity = 0.9; half.updateMatrixWorld(); const at = (x, z, y = 0.03) => half.localToWorld(V(x, y, z)); T.crust.show(camera, seg(t, 2.2, 3.0), at(0.62, -0.77), V(0.35, 1.45, -1.25)); T.mantle.show(camera, seg(t, 4.0, 4.8), at(0.80, 0.18), V(1.75, 1.15, 0.75)); T["outer core"].show(camera, 0); ABC.forEach((o) => { o.m.visible = false; }); coreT.show(camera, seg(t, 5.8, 6.6), at(-0.30, 0.12, 0.06), V(-1.75, 1.35, -0.55)); } else coreT.show(camera, 0);
    };
  }
};
