// Film "Stop here, or run on?" - English 8, topic 1.4 (line endings in poetry: end-stopped line, enjambment, caesura).
// A woodland stream runs over stone steps. Every step carries one line of a poem; a maple leaf on the water is the reader's voice:
// a full stop holds it at the end of the line, without punctuation it slips over the edge, a comma in the middle makes it turn and wait.
import { THREE, V, seg, lerp, clamp, rng, smooth, real, LOOKS, mesh, cyl, std, dots, backdrop, bench, NOISE } from "./core.js";
import { rbox, picture } from "./lab-emag.js";
import { lump } from "./s7-1-3.js";
import { pencil } from "./m7-14-1.js";
import "./m7-1-3.js";   // the look of the bark

const L = 4.4, H = 0.75, N = 9, PI = Math.PI, SERIF = "Georgia, 'Times New Roman', serif", CH = [-1.62, -0.06];   // step length, drop, number of steps, channel from z to z
const top = (i) => -i * H;

LOOKS.e814_slab = `float n = fbm(q * 2.4), g = vn(q * 34.); hgt = .010 * n + .003 * g; float ly = vn(vec3(q.x * .6, q.y * 9., 3.)); hgt += .006 * ly; tint = vec3(.92, .96, 1.) * (.50 + .60 * n + .10 * g + .22 * ly); tint = mix(tint, vec3(.34, .46, .16) * (.7 + .8 * g), smoothstep(.22, .36, q.y + .30 * (n - .42)) * smoothstep(.40, .58, n));`;
LOOKS.e814_rock = `float n = fbm(q * 2.1), g = vn(q * 26.), k = smoothstep(.05, .42, q.y + 1.1 * (n - .45)); hgt = .06 * n + mix(.004, .022, k) * g; tint = mix(vec3(.70, .68, .64) * (.45 + .95 * n), vec3(.40, .56, .14) * (.45 + .75 * g + .4 * n), k);`;
LOOKS.e814_ground = `float n = fbm(q * .9), g = vn(q * 11.), f = vn(q * 31.); hgt = .05 * g + .02 * f; tint = mix(vec3(.50, .36, .21), vec3(.34, .42, .13), smoothstep(.40, .56, n)) * (.45 + .55 * g + .35 * f);`;
LOOKS.e814_paper = `float n = fbm(q * 5.), g = vn(q * 90.); hgt = .0012 * g; tint = vec3(.95 + .07 * n);`;

// ------------------------------------------------------------------ the water: one sheet for each step, first level, then falling over the edge
const PX = 0.62;   // how far the falling water flies forward
/** height of the water at x (the whole stream) */
const surf = (x) => { const i = clamp(Math.floor((x + 0.12) / L) / N) * N, a = x - i * L + 0.12, lv = top(i) - 0.05; if (i > 0 && a < PX) return lv + H * (1 - (a / PX) ** 2); return lv; };
function sheetGeo(i) {
  const pos = [], aS = [], idx = [], P = [], x0 = i * L; let s = i * 5.1;
  for (let k = 0; k <= 26; k++) P.push([x0 + 0.02 + (L - 0.14) * k / 26, top(i) - 0.05, 0]); for (let k = 1; k <= 16; k++) { const u = k / 16; P.push([x0 + L - 0.12 + PX * u, top(i) - 0.05 - H * u * u, u]); }
  P.forEach((p, k) => { if (k) s += Math.hypot(p[0] - P[k - 1][0], p[1] - P[k - 1][1]) * lerp(1, 0.42, clamp(p[2] * 2)); for (let j = 0; j <= 8; j++) { const v = j / 8, w = p[2] ? 0.10 * smooth(0, 0.3, p[2]) : 0; pos.push(p[0], p[1], lerp(CH[0] + w, CH[1] - w, v)); aS.push(s, v * 1.56, p[2], i ? Math.exp(-Math.max(0, p[0] - x0 - 0.35) * 2.6) * (p[2] ? 0 : 1) : 0); } });
  const m = 9; for (let k = 0; k < P.length - 1; k++) for (let j = 0; j < 8; j++) { const a = k * m + j; idx.push(a, a + 1, a + m, a + 1, a + m + 1, a + m); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("aS", new THREE.Float32BufferAttribute(aS, 4)); G.setIndex(idx); G.computeVertexNormals(); return G;
}
/** running water; uniforms: uT time, uR rough 0 (mirror) .. 1 (quick), uW how much water falls 0..1; a, b, c = linear colours of the trees and of the dark between them in the mirror, far = how soon the waves become flat far away. The geometry needs aS = (way along the stream, across, fall, foam) */
export function streamMat(uT, { a = [0.42, 0.17, 0.03], b = [0.62, 0.42, 0.08], c = [0.05, 0.07, 0.03], sky = "#ffd89a", far = 0 } = {}) {
  const m = new THREE.MeshPhysicalMaterial({ color: "#24352c", roughness: 0.07, transparent: true, side: THREE.DoubleSide }), u = m.userData.u = { uT, uR: { value: 1 }, uW: { value: 1 }, uSky: { value: new THREE.Color(sky) }, uCa: { value: V(...a) }, uCb: { value: V(...b) }, uCc: { value: V(...c) }, uFar: { value: far } };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u); s.vertexShader = "attribute vec4 aS; varying vec4 vA; varying vec3 vWp;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vA = aS; vWp = (modelMatrix * vec4(position, 1.)).xyz;");
    s.fragmentShader = "varying vec4 vA; varying vec3 vWp; uniform float uT, uR, uW, uFar; uniform vec3 uSky, uCa, uCb, uCc;\n" + NOISE + s.fragmentShader
      .replace("#include <color_fragment>", `#include <color_fragment>
        float fall = smoothstep(0., .35, vA.z), hw = 0., amp = 1.; vec3 qw = vec3((vA.x - uT) * mix(1.7, 1.5, fall), vA.y * mix(3.2, 13., fall), uT * .35);
        for (int i = 0; i < 3; i++) { hw += amp * vn(qw); qw = qw * vec3(2.1, 1.8, 1.4) + 3.7; amp *= .5; } hw /= 1.75;
        float foam = clamp(fall * smoothstep(.36, .70, hw) * 1.1 + vA.w * smoothstep(.70 - .45 * vA.w, .92, hw + .25 * vA.w) * uR, 0., 1.) * smoothstep(0., .35, uW + .1);
        float hgtw = hw * mix(.055 * (.10 + .90 * uR), .05, fall) / (1. + uFar * dot(vViewPosition, vViewPosition)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.93, .96, .95), foam);
        float gone = fall * smoothstep(uW * .75, uW * .75 + .12, abs(vA.y / 1.56 - .56) * 1.5 + .22 * (hw - .5)); diffuseColor.a = mix(.94, .30 + .62 * foam, fall) * (1. - gone);`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        { vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 R1 = cross(sy, normal), R2 = cross(normal, sx); float det = dot(sx, R1); vec3 g = sign(det) * (dFdx(hgtw) * R1 + dFdy(hgtw) * R2); normal = normalize(abs(det) * normal - g); }`)
      .replace("#include <opaque_fragment>", `{ vec3 vd = normalize(vWp - cameraPosition), nw = inverseTransformDirection(normal, viewMatrix), rd = reflect(vd, nw); float fr = .10 + .90 * pow(1. - abs(dot(nw, vd)), 3.); vec2 c = vec2(atan(rd.x, -rd.z) * 5., rd.y * 3.4); float t1 = vn(vec3(c.x * 2.2, c.y * .5, 2.)), t2 = vn(vec3(c * 1.7, 9.));
          vec3 wood = mix(uCc, mix(uCa, uCb, t2), smoothstep(.30, .72, t1)); wood = mix(wood, uSky, smoothstep(.50, .95, rd.y + .25 * t2)); outgoingLight += wood * fr * (1. - foam) * .95; }\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => "e814-water"; return m;
}

// ------------------------------------------------------------------ a line of a poem cut into the stone; light(x) fills the letters with gold up to x
let pen; const wide = (s, px) => { pen = pen || document.createElement("canvas").getContext("2d"); pen.font = "700 " + px + "px " + SERIF; return pen.measureText(s).width; };
/** text on the front of step i; at = "l" (from the left end) or "r" (up to the edge). Returns { o, w, marks: x of each punctuation mark, light(x), glow(k) } */
function carved(parent, text, i, em, at) {
  const W = L - 0.3, HT = 0.6, P = 300; em = Math.min(em, (W - 0.3) / (wide(text, 100) / 100)); const tw = wide(text, 100) / 100 * em, x0 = at === "r" ? W - tw - 0.06 : 0.12;
  const draw = (lit) => (c, w, h) => { c.font = `700 ${em * P}px ` + SERIF; c.textBaseline = "alphabetic"; if (lit) { c.fillStyle = "#000"; c.fillRect(0, 0, w, h); } let x = x0 * P; const y = h / 2 + em * P * 0.27;
    for (const part of text.split(/([.,])/)) { if (!part) continue; const mk = /[.,]/.test(part); if (!lit) { c.fillStyle = "rgba(255,255,255,.35)"; c.fillText(part, x + 3, y + 4); c.fillStyle = "rgba(10,14,12,.9)"; c.fillText(part, x - 3, y - 4); } c.fillStyle = mk ? (lit ? "#ff7a12" : "#ff9a3c") : lit ? "#ffb91f" : "#f3ead2"; c.fillText(part, x, y); if (mk) { c.strokeStyle = c.fillStyle; c.lineWidth = em * P * 0.09; c.lineJoin = "round"; c.strokeText(part, x, y); } x += c.measureText(part).width; } };
  const u = { uX: { value: 0 }, uG: { value: 1 } }, m = new THREE.MeshStandardMaterial({ map: picture(Math.round(W * P), HT * P, draw(false)), emissiveMap: picture(Math.round(W * P), HT * P, draw(true)), emissive: "#ffffff", transparent: true, roughness: 0.8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.fragmentShader = "uniform float uX, uG;\n" + s.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n float on = smoothstep(uX + .012, uX - .012, vEmissiveMapUv.x); totalEmissiveRadiance *= uG * on; diffuseColor.rgb *= 1. - .75 * on;"); }; m.customProgramCacheKey = () => "e814-carved";
  const o = mesh(new THREE.PlaneGeometry(W, HT), m, parent, i * L + L / 2, top(i) - 0.32, 0.345); o.castShadow = false; o.renderOrder = 2; const xw = i * L + 0.15 + x0, marks = [...text].map((c, k) => /[.,]/.test(c) ? xw + wide(text.slice(0, k), 100) / 100 * em + 0.04 : null).filter((x) => x !== null);
  return { o, w: tw, marks, light(x) { u.uX.value = (x - i * L - 0.15) / W; }, glow(g) { u.uG.value = g; } };
}

// ------------------------------------------------------------------ leaves, ferns, trees
const MAPLE = [[0, 1], [7, 0.76], [12, 0.82], [17, 0.6], [27, 0.36], [36, 0.68], [41, 0.8], [48, 0.96], [55, 0.77], [61, 0.76], [67, 0.55], [78, 0.35], [88, 0.52], [96, 0.63], [104, 0.72], [113, 0.5], [127, 0.44], [142, 0.3], [162, 0.24], [180, 0.12]];
const mr = (d) => { d = Math.abs(d); let i = 0; while (i < MAPLE.length - 2 && d > MAPLE[i + 1][0]) i++; return lerp(MAPLE[i][1], MAPLE[i + 1][1], clamp((d - MAPLE[i][0]) / (MAPLE[i + 1][0] - MAPLE[i][0]))); };
/** maple leaf, tip towards +x, flat in xz, about 1.5 long for r = 1; uv for maplePicture() */
export function mapleGeo(r = 1, rings = 5, n = 80, curl = 0.13) {
  const p = [0, 0, 0], uv = [0.42, 0.5], idx = []; for (let k = 1; k <= rings; k++) for (let i = 0; i < n; i++) { const d = i / n * 360 - 180, a = d * PI / 180, q = mr(d) * k / rings, x = q * Math.cos(a), z = q * Math.sin(a); p.push(x * r, (curl * q * q * (0.7 + 0.5 * Math.sin(a * 5)) + 0.03 * Math.cos(a * 5) * q) * r, z * r); uv.push(0.42 + x * 0.5, 0.5 + z * 0.5); }
  const at = (k, i) => 1 + (k - 1) * n + (i % n); for (let i = 0; i < n; i++) { idx.push(0, at(1, i + 1), at(1, i)); for (let k = 1; k < rings; k++) idx.push(at(k, i), at(k, i + 1), at(k + 1, i), at(k, i + 1), at(k + 1, i + 1), at(k + 1, i)); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); G.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(idx); G.computeVertexNormals(); return G;
}
export const maplePicture = () => picture(256, 256, (c) => { const g = c.createRadialGradient(108, 128, 8, 108, 128, 130); g.addColorStop(0, "#f7a81f"); g.addColorStop(0.45, "#ee5a14"); g.addColorStop(1, "#c41d10"); c.fillStyle = g; c.fillRect(0, 0, 256, 256); c.strokeStyle = "rgba(255,214,120,.85)"; for (const [d, l] of [[0, 124], [48, 116], [-48, 116], [102, 84], [-102, 84]]) { const a = d * PI / 180, x = Math.cos(a), y = Math.sin(a); c.lineWidth = 3.4; c.beginPath(); c.moveTo(108, 128); c.lineTo(108 + x * l, 128 - y * l); c.stroke(); c.lineWidth = 1.5; for (let k = 1; k < 5; k++) for (const s of [-1, 1]) { const b = a + s * 0.75, q = l * k / 5; c.beginPath(); c.moveTo(108 + x * q, 128 - y * q); c.lineTo(108 + x * q + Math.cos(b) * l * 0.24, 128 - y * q - Math.sin(b) * l * 0.24); c.stroke(); } } });
/** ferns: list of [x, y, z, size] */
export function ferns(parent, list, seed = 4) {
  const p = [], idx = [], n = 13; let v = 0; const spine = (u) => [0.95 * u, 0.62 * Math.sin(u * 1.9) - 0.12 * u * u]; for (let k = 1; k <= n; k++) { const u = k / (n + 0.4), [x, y] = spine(u), l = 0.27 * Math.sin(PI * Math.pow(u, 0.72)) + 0.015; for (const s of [-1, 1]) { p.push(x - 0.028, y, 0, x + 0.034, y, 0, x + 0.07, y - 0.05, s * l); idx.push(v, v + 1, v + 2); v += 3; } } { const a = spine(0), b = spine(0.5), c = spine(1); p.push(a[0], a[1], 0.008, b[0], b[1], 0.006, c[0], c[1], 0, a[0], a[1], -0.008, b[0], b[1], -0.006); idx.push(v, v + 1, v + 3, v + 1, v + 4, v + 3, v + 1, v + 2, v + 4); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); G.setAttribute("normal", new THREE.Float32BufferAttribute(p.map((_, i) => i % 3 === 1 ? 1 : 0.15), 3)); G.setIndex(idx);
  const R = rng(seed), I = new THREE.InstancedMesh(G, std("#ffffff", { side: THREE.DoubleSide, roughness: 0.75 }), list.length * 9), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, "YXZ"), C = new THREE.Color(); let i = 0;
  for (const [x, y, z, s] of list) for (let k = 0; k < 9; k++) { const q = s * (0.75 + 0.4 * R()); M.compose(V(x, y, z), Q.setFromEuler(E.set((R() - 0.5) * 0.5, k * 0.7 + R() * 0.5, 0.1 + 0.45 * R())), V(q, q, q)); I.setMatrixAt(i, M); I.setColorAt(i++, C.set(["#5d8a2c", "#779a35", "#4a7327", "#a79a3a"][k % 4]).multiplyScalar(0.75 + 0.4 * R())); } I.castShadow = I.receiveShadow = true; I.frustumCulled = false; parent.add(I); return I;
}
const autumn = () => backdrop((g) => {
  const R = rng(77), l = g.createLinearGradient(0, 0, 0, 540); [[0, "#f3c56c"], [0.42, "#d9973c"], [0.62, "#7d5a24"], [1, "#33301a"]].forEach(([a, c]) => l.addColorStop(a, c)); g.fillStyle = l; g.fillRect(0, 0, 960, 540);
  g.filter = "blur(16px)"; for (let k = 0; k < 150; k++) { g.fillStyle = ["rgba(224,120,28,.55)", "rgba(196,64,22,.42)", "rgba(240,190,70,.5)", "rgba(110,120,40,.45)", "rgba(255,236,170,.5)"][k % 5]; g.beginPath(); g.ellipse(R() * 960, R() * 320, 24 + R() * 46, 18 + R() * 26, 0, 0, 7); g.fill(); }
  g.filter = "none"; g.fillStyle = "rgba(178,130,66,.55)"; g.fillRect(0, 0, 960, 540); g.filter = "blur(7px)"; for (let k = 0; k < 24; k++) { const x = k * 42 + R() * 30, w = 5 + R() * 17; g.fillStyle = `rgba(${44 + R() * 26},${32 + R() * 14},20,.45)`; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + w, 0); g.lineTo(x + w * 1.3, 420); g.lineTo(x - w * 0.3, 420); g.fill(); }
});

// ------------------------------------------------------------------ the notebook with a small poem (scene "Your turn")
const POEM = ["Rain stops.  A bird", "tries one note.", "I listen."], PW = 2.9, PH = 2.05, PP = 420, PEM = 0.24, PY = [0.52, 1.02, 1.52], PX0 = 0.32;
const HAND = "italic 700 " + PEM * PP + "px Georgia, 'Times New Roman', serif";
function notebook(parent) {
  const g = new THREE.Group(); parent.add(g); mesh(rbox(PW * 2 + 0.22, PH + 0.2, 0.07, 0.05, 0.02), real("leather", "#6b2f24", { roughness: 0.6 }), g, 0, -0.03, 0).rotation.x = -PI / 2;
  const page = (s) => { const G = new THREE.PlaneGeometry(PW, PH, 24, 1).rotateX(-PI / 2).translate(s * PW / 2, 0, 0), p = G.attributes.position; for (let i = 0; i < p.count; i++) { const u = Math.abs(p.getX(i)) / PW; p.setY(i, 0.02 + 0.13 * Math.sin(PI * Math.pow(u, 0.42)) * (1 - 0.6 * u)); } G.computeVertexNormals(); return G; };
  const lines = (c, w, h) => { c.fillStyle = "#f6efdc"; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(96,128,160,.35)"; c.lineWidth = 2; for (const y of [0.2, 0.62, 1.12, 1.62, 1.95]) { c.beginPath(); c.moveTo(0, y * PP); c.lineTo(w, y * PP); c.stroke(); } };
  const tx = picture(PW * PP, PH * PP, (c, w, h) => { lines(c, w, h); c.font = HAND; c.fillStyle = "#22304a"; c.textBaseline = "alphabetic"; POEM.forEach((s, i) => c.fillText(s, PX0 * PP, PY[i] * PP)); }), bl = picture(PW * PP / 2, PH * PP / 2, (c, w, h) => { c.scale(0.5, 0.5); lines(c, w * 2, h * 2); });
  mesh(page(1), std("#ffffff", { map: tx, roughness: 0.92 }), g); mesh(page(-1), std("#ffffff", { map: bl, roughness: 0.92 }), g);
  // pencil marks that draw themselves: each one is a picture that opens from left to right
  const c = document.createElement("canvas").getContext("2d"); c.font = HAND; const X = (i, s) => PX0 + c.measureText(POEM[i].slice(0, s)).width / PP;
  const line = (ctx, pts) => { ctx.lineWidth = 13; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); pts.forEach(([x, y], i) => ctx[i ? "lineTo" : "moveTo"](x * PP, y * PP)); ctx.stroke(); }, ring = (ctx, x, y, r = 0.1) => { ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(x * PP, y * PP, r * PP, 0, 7); ctx.stroke(); };
  const draw = [(k) => { k.strokeStyle = "#d9480f"; const x = X(0, 11) + 0.035; line(k, [[x, 0.24], [x, 0.60]]); line(k, [[x + 0.05, 0.24], [x + 0.05, 0.60]]); },
    (k) => { k.strokeStyle = "#1864ab"; const x = X(0, 19) + 0.06; k.lineWidth = 13; k.lineCap = k.lineJoin = "round"; k.beginPath(); k.moveTo(x * PP, 0.44 * PP); k.bezierCurveTo((x + 0.27) * PP, 0.46 * PP, (x + 0.27) * PP, 0.7 * PP, (x - 0.2) * PP, 0.7 * PP); k.lineTo(0.42 * PP, 0.7 * PP); k.stroke(); line(k, [[0.52, 0.64], [0.41, 0.70], [0.52, 0.77]]); },
    (k) => { k.strokeStyle = "#2b8a3e"; ring(k, X(1, 14) + 0.045, 1.0); ring(k, X(2, 8) + 0.045, 1.5); }];
  const M = draw.map((d, i) => { const m = new THREE.MeshBasicMaterial({ map: picture(PW * PP, PH * PP, (k) => d(k)), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 - i }), u = { uX: { value: 0 } }; m.onBeforeCompile = (s) => { s.uniforms.uX = u.uX; s.fragmentShader = "uniform float uX;\n" + s.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n diffuseColor.a *= step(" + (i === 1 ? "1. - vMapUv.y + .4 * (1. - vMapUv.x)" : "vMapUv.x * .4 + .6 * (1. - vMapUv.y)") + ", uX);"); }; m.customProgramCacheKey = () => "e814-mark" + (i === 1); const o = mesh(page(1).translate(0, 0.004, 0), m, g); o.castShadow = o.receiveShadow = false; o.renderOrder = 3; return u.uX; });
  return { g, mark(i, k) { M[i].value = k * 1.05; } };
}

// ------------------------------------------------------------------ scenes
const T = (i, em, at, s) => ({ i, em, at, s });
const LINES = { a1: T(2, 0.46, "r", "The pool is still."), a2: T(3, 0.50, "l", "A leaf waits."), b1: T(4, 0.48, "r", "The stream slips"), b2: T(5, 0.42, "l", "over the stone edge."), c: T(7, 0.345, "r", "One leaf turns, then goes."), q1: T(2, 0.50, "r", "Gold light runs"), q2: T(3, 0.48, "l", "down the stones.") };
/** camera that looks at step edges: x along the stream, distance, turn, pitch, height of the target over the water */
const eye = (x, d, az = 24, pi = 12, up = 0) => { const y = -x / L * H + 0.25 + up, a = az * PI / 180, p = pi * PI / 180; return [[x + d * Math.sin(a) * Math.cos(p), y + d * Math.sin(p), d * Math.cos(a) * Math.cos(p)], [x, y, -0.2]]; };
const A = eye(3 * L + 0.05, 11.6), B = eye(5 * L + 0.05, 11.6), C = eye(7.5 * L + 0.1, 8.4, 20, 15, 0), Q = eye(3 * L + 0.05, 11.8, 24, 12), BX = 6.35 * L, BY = -5.3, BZ = 3.7;

export default {
  id: "e8-1-4", book: "e8", sec: "1.4", poster: 2, title: { en: "Stop here, or run on?", vi: "Dừng ở cuối dòng hay đọc tiếp?" },
  scenes: [
    { name: "Question", dur: 8, flow: true, en: "This leaf moves like a reader’s voice. When does it stop or flow on?", vi: "Chiếc lá trôi theo dòng suối như giọng người đọc đi theo dòng thơ. Khi nào lá dừng, khi nào lá trôi tiếp?", caps: [[2.4, 8, "Where does a line of <b>poetry</b> pause?"]],
      cam: [[0, ...eye(1.4 * L, 15, 38, 13, 0.7)], [8, ...eye(2.2 * L, 9.8, 30, 12, 0.3)]] },
    { name: "End-stopped", dur: 15, flow: true, en: "Each stone step is a line of poetry. The full stop at the end holds the leaf, so the line is end-stopped. The reader stops, and everything is still.", vi: "Mỗi bậc đá là một dòng thơ. Dấu câu ở cuối dòng (ở đây là dấu chấm) giữ chiếc lá lại: đó là dòng end-stopped. Người đọc dừng, cảnh trở nên tĩnh lặng.", caps: [[10.9, 15, "<b>end-stopped</b> = <b class='hi'>end punctuation</b>"]],
      cam: [[0, ...eye(2.9 * L, 11.9)], [15, ...A]] },
    { name: "Enjambment", dur: 13.5, flow: true, en: "There is no punctuation at the end of this line, so the leaf flows straight on. This is enjambment, and it creates a feeling of movement.", vi: "Cuối dòng trên không có dấu câu. Câu chưa hết nên lá trôi thẳng qua mép đá xuống dòng dưới, không nghỉ: enjambment (câu vắt dòng), tạo cảm giác chuyển động.", caps: [[9.0, 13.5, "<b>enjambment</b> = no stop"]],
      cam: [[0, ...eye(4.9 * L, 11.9)], [13.5, ...B]] },
    { name: "Caesura", dur: 13, flow: true, en: "This comma is inside the line. The leaf turns, rests for a moment and moves on. This pause is called a caesura.", vi: "Dấu phẩy nằm giữa dòng. Lá xoay một vòng trước hòn đá, nghỉ một nhịp rồi đi tiếp: caesura là chỗ ngắt ở bên trong dòng thơ.", caps: [[8.6, 13, "<b>caesura</b> = <b class='hi'>pause</b> inside the line"]],
      cam: [[0, ...eye(7.4 * L, 8.9, 22, 15)], [13, ...C]] },
    { name: "Read aloud", dur: 16, flow: true, en: "Mark a poem before you read it aloud. Draw two lines for a pause inside, an arrow for reading on, and a circle round a full stop at the end.", vi: "Trước khi đọc to một bài thơ, hãy đánh dấu: gạch đôi ở chỗ nghỉ giữa dòng, mũi tên ở chỗ đọc liền, vòng tròn ở dấu chấm cuối dòng.", caps: [[4.6, 8.0, "<b class='hi'>caesura</b>"], [8.4, 12.2, "<b class='lo'>enjambment</b>"], [12.4, 16, "<b>end-stopped</b>"]],
      cam: [[0, [BX + 1.3, BY + 5.6, BZ + 5.6], [BX + 1.0, BY + 0.2, BZ - 0.3]], [3.6, [BX + 1.45, BY + 4.9, BZ + 2.7], [BX + 1.45, BY + 0.1, BZ + 0.06]], [16, [BX + 1.45, BY + 4.7, BZ + 2.5], [BX + 1.45, BY + 0.1, BZ + 0.06]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], cutAtAnswer: false, en: "Look at the end of the first line. Does your voice stop there, or go on?", ans: "Right! It’s enjambment: there is no pause.", vi: "Đọc hai dòng thơ. Nhìn kỹ cuối dòng đầu: giọng đọc dừng lại hay đi tiếp?", caps: [[0.8, 10, "“runs”: <b>end-stopped</b> or <b>enjambment</b>?"], [10.6, 14, "<b class='big'>enjambment</b>: no pause"]],
      cam: [[0, ...eye(2.95 * L, 12.2, 24, 12)], [4, ...Q], [14, ...Q]] },
  ],
  async build(S) {
    const { scene, key, hemi, rim, fill, hq } = S, R = rng(414), uT = { value: 0 }; scene.background = autumn(); scene.fog = new THREE.Fog("#c08a42", 16, 52); scene.add(key.target); key.shadow.camera.left = -8.5; key.shadow.camera.right = 8.5; key.shadow.camera.top = 7; key.shadow.camera.bottom = -7; key.shadow.camera.far = 34; key.shadow.camera.updateProjectionMatrix();
    // ground: behind the channel a bank that rises, in front a slope that falls
    const gy = (x, z) => { const b = -x / L * H, w = 0.10 * Math.sin(x * 1.7 + z) + 0.08 * Math.sin(z * 2.3 - x * 0.7); return z < -1.5 ? b + 0.12 + 0.07 * (-1.5 - z) + w : z > 0.2 ? b - 1.75 - 0.05 * z + w : b - 1.9; };
    { const G = new THREE.PlaneGeometry(72, 38, 144, 76).rotateX(-PI / 2).translate(L * 4.5, 0, -9), p = G.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, gy(p.getX(i), p.getZ(i))); G.computeVertexNormals(); mesh(G, real("e814_ground", "#8a7048", { roughness: 1 }), scene).castShadow = false; }
    // stone steps and water
    const slabM = real("e814_slab", "#5f696c", { roughness: 0.55 }), wall = real("e814_rock", "#7f7b72", { roughness: 0.85 }), wet = real("e814_rock", "#4b4a44", { roughness: 0.3 }), water = {};
    for (let i = -1; i < N; i++) {
      const x = i * L + L / 2, y = top(i); mesh(rbox(L - 0.03, 0.66, 0.36, 0.05, 0.03), slabM, scene, x, y - 0.33, 0.16); mesh(rbox(L - 0.06, 0.6, 0.4, 0.08, 0.04), wet, scene, x, y - 0.98, 0.08); mesh(new THREE.BoxGeometry(L, 1.7, 1.75), wet, scene, x - 0.02, y - 1.12, -0.85);
      const s = R() * 0.6; for (const [a, w] of [[-1.75, 0.62], [-0.6, 0.78], [0.72, 0.62], [1.75, 0.55]]) { const r = mesh(lump(31 + i * 7 + Math.round(a * 3), 3), wall, scene, x + a, y - 0.02 - 0.06 * R(), -1.86 - 0.12 * R()); r.scale.set(w, 0.36 + 0.22 * R(), 0.42); r.rotation.y = R() * 0.7 + s; }
      for (const a of [-1.5, -0.2, 1.3]) { const r = mesh(lump(131 + i * 5 + Math.round(a * 4), 3), wall, scene, x + a + R() * 0.4, y - 1.62, 0.55 + 0.35 * R()); r.scale.set(0.5 + 0.35 * R(), 0.3 + 0.16 * R(), 0.42); r.rotation.y = R() * 3; }
      { const m = mesh(sheetGeo(i), streamMat(uT), scene); m.castShadow = false; m.renderOrder = 1; m.frustumCulled = false; water[i] = m.material.userData.u; }
    }
    // the wood: trunks, ferns, fallen leaves
    { const bark = real("m713Bark", "#6d5a47", { roughness: 1 }); for (let k = 0; k < 44; k++) { const x = -10 + k * 1.3 + R() * 1.4, z = -4.6 - (k * 7 % 20) - R() * 2, r = 0.24 + 0.3 * R(), t = mesh(new THREE.CylinderGeometry(r * 0.72, r * 1.25, 15, 18, 14), bark, scene, x, gy(x, z) + 7.2, z), p = t.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), a = Math.atan2(p.getZ(i), p.getX(i)), q = 1 + 0.06 * Math.sin(a * 5 + y) + 0.9 * Math.exp(-(y + 7.5) * 2.2) * (0.5 + 0.5 * Math.sin(a * 4 + k)); p.setX(i, p.getX(i) * q + 0.10 * Math.sin(y * 0.4 + k)); p.setZ(i, p.getZ(i) * q); } t.geometry.computeVertexNormals(); t.rotation.z = (R() - 0.5) * 0.07; } }
    const fl = []; for (let k = 0; k < (hq ? 54 : 36); k++) { const x = -3 + k * 46 / (hq ? 54 : 36) + R(), f = k % 4 === 0, z = f ? 1.0 + 0.9 * R() : -2.5 - 3.6 * R(); fl.push([x, gy(x, z) + 0.02, z, f ? 0.7 : 0.85 + 0.6 * R()]); } ferns(scene, fl);
    const mp = maplePicture(); { const n = hq ? 1500 : 800, I = new THREE.InstancedMesh(mapleGeo(0.2, 2, 40, 0.3), std("#ffffff", { side: THREE.DoubleSide, roughness: 0.8 }), n), M = new THREE.Matrix4(), E = new THREE.Euler(), q = new THREE.Quaternion(), c = new THREE.Color(); for (let i = 0; i < n; i++) { const x = -6 + R() * 50, f = i % 3 === 0, z = f ? 0.5 + R() * 3.4 : -2.2 - R() * R() * 9; M.compose(V(x, gy(x, z) + 0.05, z), q.setFromEuler(E.set((R() - 0.5) * 0.7, R() * 6.3, (R() - 0.5) * 0.7)), V(1, 1, 1).multiplyScalar(0.6 + 0.7 * R())); I.setMatrixAt(i, M); I.setColorAt(i, c.set(["#d2691c", "#e09a2a", "#a9371a", "#8a5a26", "#c9a23a"][i % 5]).multiplyScalar(0.7 + 0.45 * R())); } I.receiveShadow = true; I.castShadow = false; I.frustumCulled = false; scene.add(I); }
    // the leaf that is the reader's voice, the stones of the marks, spray
    const leaf = new THREE.Group(); scene.add(leaf); { const m = new THREE.MeshPhysicalMaterial({ map: mp, side: THREE.DoubleSide, roughness: 0.5, clearcoat: 0.3, emissive: "#ff5a10", emissiveIntensity: 0.12 }); mesh(mapleGeo(0.44, 6, 120), m, leaf, -0.02, 0.02, 0); const st = mesh(cyl(0.008, 0.012, 0.3, 8), std("#a3341a"), leaf, -0.18, 0.03, 0); st.rotation.z = PI / 2 - 0.12; }
    const peb = real("e814_slab", "#e9e4d6", { roughness: 0.5 }), P = [0, 1, 2, 3].map((k) => { const m = mesh(lump(9 + k, 4), peb, scene); m.scale.set(0.25, 0.23, 0.24); return m; }), spray = dots(90, 0.014, new THREE.MeshBasicMaterial({ color: "#f3f6f2", transparent: true, opacity: 0.75 })); scene.add(spray.mesh); spray.mesh.frustumCulled = false;
    const W = {}; for (const k in LINES) { const l = LINES[k]; W[k] = carved(scene, l.s, l.i, l.em, l.at); }
    // the rock with the notebook
    const rock = new THREE.Group(); rock.position.set(BX + 0.9, BY, BZ); scene.add(rock); bench(12, 4.8, "#8d7a62").children.forEach((b) => { b.position.x -= 0.3; b.position.z += 0.55; rock.add(b.clone()); });
    const nb = notebook(rock); nb.g.position.set(-0.9, 0.02, 0); const pc = pencil(rock, 1.7, 0.05); pc.rotation.set(PI / 2, 0, 0.0); pc.rotation.order = "YXZ"; pc.rotation.set(PI / 2, -0.16, 0); pc.position.set(2.35, 0.1, -0.95); for (const [x, z, a] of [[-0.2, 1.3, 1], [2.55, 1.28, 4]]) { const o = mesh(mapleGeo(0.26, 4, 80, 0.3), std("#ffffff", { map: mp, side: THREE.DoubleSide, roughness: 0.7 }), rock, x, 0.06, z); o.rotation.y = a; }

    const RIGHT = 0.3;   // the camera stands to the right: the leaf in the channel is seen a little to the left of the letters under it
    const E = new THREE.Euler(0, 0, 0, "YZX");
    /** put the leaf on the water at x */
    const sail = (x, z, yaw, time) => { const d = 0.12, sl = Math.atan2(surf(x + d) - surf(x - d), 2 * d); leaf.position.set(x, Math.max(surf(x), (surf(x + 0.18) + surf(x - 0.18)) / 2) + 0.035 + 0.008 * Math.sin(time * 2.1), z); leaf.quaternion.setFromEuler(E.set(0.05 * Math.sin(time * 1.3), yaw, 0)).premultiply(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), sl * 0.85)); };
    const path = (t, K) => { let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const p = clamp((t - K[i][0]) / (K[i + 1][0] - K[i][0])), e = K[i][2] || "l"; return lerp(K[i][1], K[i + 1][1], e === "l" ? p : e === "out" ? 1 - (1 - p) ** 2 : e === "in" ? p * p : p * p * (3 - 2 * p)); };

    return function frame(k, t, time) {
      const show = [[], ["a1", "a2"], ["b1", "b2"], ["c"], [], ["q1", "q2"]][k]; for (const n in W) { W[n].o.visible = show.includes(n); W[n].light(-99); W[n].glow(0.95); }
      uT.value = time * 0.9; const still = k === 1, x0 = [1.7, 3, 5, 7.5, 6.5, 3][k] * L, y0 = -x0 / L * H;
      Object.entries(water).forEach(([j, u]) => { const i = +j; u.uR.value = still ? 0.12 : k === 3 && i === 7 ? 0.45 : k === 2 ? 1 : 0.8; u.uW.value = still ? 0.34 : 1; });
      key.target.position.set(x0, y0, 0); key.position.set(x0 - 6, y0 + 10, 9.5); key.intensity = 2.7; key.color.set(k === 5 ? "#ffc27a" : "#ffe3b8"); hemi.intensity = 0.75; hemi.color.set("#ffe9c4"); hemi.groundColor.set("#54452a"); rim.intensity = 1.5; rim.color.set("#ffc676"); fill.intensity = 0.9; fill.color.set("#ffe7cc");
      if (k === 4) { key.position.set(BX - 4, BY + 11, BZ + 3); key.target.position.set(BX + 1, BY, BZ); key.intensity = 2.3; rim.intensity = 0.6; }
      rock.visible = k === 4; P.forEach((p) => { p.visible = false; }); leaf.visible = k !== 4;
      const stone = (i, n, z = -0.42, j = 0) => { const m = W[n].marks[j]; P[i].visible = true; P[i].position.set(m + 0.12, top(LINES[n].i) - 0.02, z); P[i].rotation.y = i * 1.7; return m; };
      if (k === 0) { const x = 1.05 * L + t * 0.72; sail(x, -0.75, 0.3 + 0.5 * Math.sin(t * 0.7), time); }
      if (k === 1) { const m1 = stone(0, "a1"), m2 = stone(1, "a2"), s1 = m1 - 0.42, s2 = m2 - 0.42, a = 2 * L + 0.7, b = 3 * L + 0.55, x = path(t, [[0, 2 * L - 0.6], [1.3, a, "s"], [4.6, s1], [6.6, s1, "in"], [7.8, b, "out"], [10.6, s2], [99, s2]]); sail(x, lerp(-0.55, -0.42, seg(t, 2, 4.6)) - 0.45 * seg(t, 6.0, 6.8) * (1 - seg(t, 8, 10.4)), 0.25 * Math.sin(t * 0.5), time);
        W.a1.light(t > 4.5 ? 99 : x + RIGHT); W.a2.light(t > 10.5 ? 99 : x + RIGHT); }
      if (k === 2) { const m2 = stone(1, "b2"), s2 = m2 - 0.42, a = 4 * L + 0.55, x = path(t, [[0, 4 * L - 0.6], [1.0, a], [1.8, a + 0.5], [5.0, 5 * L - 0.2], [5.55, 5 * L + 0.6], [8.4, s2 - 0.4, "out"], [9.0, s2], [99, s2]]); sail(x, -0.6 + 0.12 * Math.sin(x * 1.5), 0.3 * Math.sin(t * 1.4), time); W.b1.light(x + RIGHT + 0.12); W.b2.light(t > 8.9 ? 99 : x + RIGHT); }
      if (k === 3) { const m = stone(2, "c", -0.62), e = stone(3, "c", -0.5, 1) - 0.46, a = 7 * L + 0.55, s = m - 0.36, x = path(t, [[0, 7 * L - 0.6], [1.1, a, "s"], [3.8, s], [6.0, s, "in"], [7.2, m + 0.6, "out"], [9.6, e], [99, e]]); const z = -0.62 - 0.42 * seg(t, 5.7, 6.5) * (1 - seg(t, 7.0, 8.0)); sail(x, z, -2 * PI * smooth(3.4, 6.2, t), time); W.c.light(t > 9.5 ? 99 : t > 3.7 && t < 6.1 ? m + 0.14 : x + RIGHT - 0.05); }
      if (k === 4) { nb.mark(0, seg(t, 4.4, 5.6)); nb.mark(1, seg(t, 8.2, 10.2)); nb.mark(2, seg(t, 12.4, 14)); }
      if (k === 5) { const m2 = stone(1, "q2"), s2 = m2 - 0.42, x = path(t, [[0, 1.5 * L], [10.1, 1.5 * L], [11.1, 2 * L + 0.6], [12.2, 3 * L - 0.2], [12.5, 3 * L + 0.6], [13.6, s2], [99, s2]]); sail(x, -0.6, 0.25 * Math.sin(t * 0.8), time); leaf.visible = t > 10.1; W.q1.light(t < 10.2 ? -99 : x + RIGHT); W.q2.light(t < 10.2 ? -99 : t > 13.5 ? 99 : x + RIGHT); }
      const i0 = [2, 3, 5, 8, 6, 3][k]; spray.mesh.visible = !still && k !== 4; for (let i = 0; i < 90; i++) { const q = i * 0.618 % 1, u = (time * 1.6 + i * 0.377) % 1, z = lerp(CH[0] + 0.15, CH[1] - 0.15, q), st = i0 + (i % 2 ? 0 : -1), v = 0.4 + 0.9 * (i * 0.271 % 1); spray.set(i, V(st * L + 0.42 + (i * 0.733 % 1 - 0.3) * 0.7 * u, top(st) - 0.05 + v * u - 1.5 * u * u, z), u > 0.86 ? 0.01 : 1); } spray.done();
    };
  }
};
