// Film "Has a chemical reaction happened?" - Science 7, topic 8.4 Detecting chemical reactions: the six clues of the lesson, and boiling water, which is only a physical change.
import { THREE, V, clamp, lerp, smooth, seg, lin, rng, real, mesh, sphere, cyl, std, UP, bench, vessel, LOOKS } from "./core.js";
import { room, rbox, labBeaker, LIFT } from "./lab-dissolve.js";
import { rack, fizz, strip, tag, bunsen, pourer } from "./lab-metalacid.js";
import { surface, steam } from "./heating.js";
import { digi, kettle } from "./s7-states-2-2.js";

const NZ = "float hq(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); } float nq(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(hq(i), hq(i + vec3(1,0,0)), f.x), mix(hq(i + vec3(0,1,0)), hq(i + vec3(1,1,0)), f.x), f.y), mix(mix(hq(i + vec3(0,0,1)), hq(i + vec3(1,0,1)), f.x), mix(hq(i + vec3(0,1,1)), hq(i + vec3(1,1,1)), f.x), f.y), f.z); } float fq(vec3 p) { float s = 0., a = .5; for (int k = 0; k < 4; k++) { s += a * nq(p); p *= 2.07; a *= .5; } return s; }\n";
LOOKS.sgnRibbon = "float n = fbm(q * 9.), l = vn(vec3(q.x * 120., q.y * 8., q.z * 120.)); hgt = .003 * n + .001 * l; tint = vec3(.72 + .36 * n + .1 * l);";
LOOKS.sgnPan = "float r = length(q.xz), s = vn(vec3(r * 60., 1., 1.)), f = vn(q * 90.); hgt = .0012 * f; tint = vec3(.85 + .22 * s + .1 * f);";
LOOKS.sgnYolk = "float n = fbm(q * 3.); hgt = 0.; tint = mix(vec3(1.), vec3(1.05, 1.12, 1.1), n);";
const lathe = (p, n = 56) => new THREE.LatheGeometry(p.map((q) => new THREE.Vector2(...q)), n), M4 = new THREE.Matrix4(), QI = new THREE.Quaternion(), PV = V(0, 0, 0), SV = V(1, 1, 1);
const steel = (o) => new THREE.MeshStandardMaterial(Object.assign({ color: "#c6ccd1", metalness: 0.9, roughness: 0.27 }, o));

/** test tube with a really round bottom */
const roundTube = (r, h, o) => { const p = [[0.001, 0]], w = o.wall; for (let k = 0; k <= 14; k++) { const y = 0.0005 + r * (1 - Math.cos(k / 14 * Math.PI / 2)); p.push([Math.sqrt((r + w) ** 2 - Math.max(0, r - y) ** 2) - w, y]); } return vessel([...p, [r, h]], o); };
/** no flat glass base: seen through the liquid it would look like a white solid */
const clearBase = (v) => { const G = v.glass.geometry, p = G.attributes.position, I = G.index.array, k = []; for (let i = 0; i < I.length; i += 3) if (Math.max(p.getY(I[i]), p.getY(I[i + 1]), p.getY(I[i + 2])) > 0.006) k.push(I[i], I[i + 1], I[i + 2]); G.setIndex(k); return v; };
/** a white solid that forms in a clear liquid: grows from the point src, then sinks. set(time, grown 0..1, settled 0..1) */
export function precipitate(m, src, size, floor, layer) {
  const u = { uT: { value: 0 }, uP: { value: 0 }, uS: { value: 0 } }, f3 = (x) => x.toFixed(3);
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = "varying vec3 vL;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vL = position;"); s.fragmentShader = "varying vec3 vL; uniform float uT, uP, uS;\n" + NZ + s.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
    vec3 w = vL / ${f3(size)}; float a = fq(w * 2.6 + vec3(0., uT * .16, 0.)), b = fq(w * vec3(5., 3.4, 5.) + 3. * a + vec3(0., uT * .1, 0.)); float d = length((vL - vec3(${f3(src.x)}, ${f3(src.y)}, ${f3(src.z)})) * vec3(1., .72, 1.)) / ${f3(size)};
    float g = uP * 3.1, k = (1. - smoothstep(g - .7, g + .05, d + 1.5 * (a - .45))) * step(.004, uP) * mix(smoothstep(.22, .62, b + .25 * uP), 1., smoothstep(.55, 1., uP) * .75);
    float y = vL.y - ${f3(floor)}, bed = 1. - smoothstep(${f3(layer)} - .05, ${f3(layer)} + .05, y + .16 * (b - .5)); k = mix(k, max(bed, .20 * (.6 + .8 * a)), uS); diffuseColor = mix(diffuseColor, vec4(vec3(.93, .95, .96) * (.74 + .42 * b), .97), k);`)
    .replace("#include <emissivemap_fragment>", "totalEmissiveRadiance += diffuseColor.rgb * .10 * diffuseColor.a;"); };
  m.customProgramCacheKey = () => ["sgn-prec", src.x, src.y, size, layer].join(); return (t, p, s) => { u.uT.value = t; u.uP.value = p; u.uS.value = s; };
}
/** powder that changes colour while it is heated from below. set(0..1) */
function powder(c0, c1, r, h, seed) {
  const G = lathe([[0.001, 0.02], [r * 0.5, r * 0.15], [r * 0.86, r * 0.52], [r * 0.96, r], [r * 0.96, h], [r * 0.7, h + 0.03], [0.001, h + 0.05]], 44), p = G.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > h - 0.01) p.setY(i, p.getY(i) + 0.05 * Math.sin(p.getX(i) * 21 + seed) * Math.cos(p.getZ(i) * 17) + p.getX(i) * 0.55); G.computeVertexNormals();
  const m = std("#fff", { roughness: 0.97 }), u = { uK: { value: 0 }, uA: { value: new THREE.Color(c0) }, uB: { value: new THREE.Color(c1) } }; m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = "varying vec3 vL;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vL = position;"); s.fragmentShader = "varying vec3 vL; uniform float uK; uniform vec3 uA, uB;\n" + NZ + s.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>\n float n = fq(vL * 9.), g = nq(vL * 75.); float k = 1. - smoothstep(uK * 1.9 - .45, uK * 1.9 - .15, vL.y / ${h.toFixed(3)} + .9 * (n - .47)); diffuseColor.rgb = mix(uA, uB, k * step(.002, uK)) * (.72 + .5 * g);`); }; m.customProgramCacheKey = () => "sgn-powder";
  return { mesh: mesh(G, m), set(k) { u.uK.value = k; } };
}

// ------------------------------------------------------------------ rack of test tubes: magnesium and acid, green powder, white solid, coloured indicator
const TX = [-1.35, -0.45, 0.45, 1.35], TB = 0.32 + LIFT, TR = 0.235, AC = 1.05;
function tubes(scene) {
  const g = new THREE.Group(); scene.add(g); g.add(bench(24, 7, "#8d6440")); rack(TX, g); const T = TX.map((x) => { const v = roundTube(TR, 2.25, { wall: 0.026, liquid: "#cfe9f3", opacity: 0.4 }); v.g.position.set(x, TB, 0); g.add(v.g); return v; });
  const mat = real("sgnRibbon", "#f1f4f6", { metalness: 0.75, roughness: 0.34 }), rb = strip((s) => V(0.105 * Math.sin(s * 8.5), (s - 0.5) * 0.62, 0.105 * Math.cos(s * 8.5)), 0.12, mat, T[0].g, 70, V(0, 1, 0)); rb.castShadow = true; const fz = fizz(T[0].g, 210, TR * 0.95, 3), wt = surface(TR * 0.95); T[0].g.add(wt.mesh); const pw = powder("#4fae8c", "#1d1b1c", TR * 0.985, 0.5, 2); T[1].g.add(pw.mesh); pw.set(0);
  const pr = precipitate(T[2].liquid.material, V(0, AC, 0), 0.5, 0, 0.4);
  return { g, set(t, m) { // m = share of the magnesium used up; m < 0: still falling in
    const fall = m < 0 ? -m : 0, k = Math.max(0, m), s = Math.pow(1 - k, 0.45), act = m < 0 ? 0 : smooth(0, 0.06, k) * (1 - smooth(0.93, 1, k)); T[0].fill(AC, "#cfe9f3", 0.4 - 0.1 * act); rb.visible = s > 0.03; const y = m < 0 ? lerp(0.42, 2.9, fall) : 0.42 + (0.05 * Math.sin(t * 2.1) + 0.05 * k) * act; rb.position.set(0, y, 0); rb.rotation.set(0.12 * Math.sin(t * 1.3) * act, t * 0.4 * act, 0.1 * Math.sin(t * 1.9) * act); rb.scale.set(0.45 + 0.55 * s, s, 0.45 + 0.55 * s);
    fz.set(t, 0.1, AC, act * (0.35 + 0.65 * s), { src: 0.75, size: 0.02, speed: 0.62, foam: 0.9 }); wt.set(t, 0.12 + 0.35 * act, AC + 0.004); T[2].fill(1.2, "#cfe9f3", 0.4); pr(t, 1, 0.55); T[3].fill(1.15, "#7a3fb0", 0.82);
  } };
}
// ------------------------------------------------------------------ green copper carbonate heated in a test tube
function heatTube(scene) {
  const g = new THREE.Group(); scene.add(g); g.add(bench(24, 7, "#8d6440")); mesh(rbox(3.2, 0.07, 2.6, 0.02), std("#9aa19c", { roughness: 0.95 }), g, 0, 0.035, 0); const b = bunsen(g); b.position.y = 0.07; const T = new THREE.Group(); g.add(T); T.position.set(-0.28, 2.86, 0); T.rotation.z = -0.98; const v = roundTube(0.36, 3.2, { wall: 0.035 }); T.add(v.g); v.fill(0); const p = powder("#4fae8c", "#1d1b1c", 0.355, 0.62, 4); T.add(p.mesh); p.mesh.rotation.y = 0;
  const wd = real("wood", "#d8b27c", { roughness: 0.6 }); for (const s of [-1, 1]) { const o = mesh(rbox(5.2, 0.24, 0.12, 0.03), wd, T, 2.35, 2.62, s * 0.47); o.rotation.z = 0.98; o.position.set(2.45 * 0.557, 1.9 + 2.45 * 0.83, s * 0.45); } const ring = mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.26, 40, 1, true), new THREE.MeshStandardMaterial({ color: "#d8b27c", side: THREE.DoubleSide, roughness: 0.7 }), T, 0, 1.9, 0); ring.castShadow = true;
  return { g, set(t, k, f) { p.set(k); b.set(t, f); } };
}
// ------------------------------------------------------------------ two clear liquids, one white solid; and acid added to an alkali
const PB = 0.95, HB = 1.9;
function mixing(scene, S, solid) {
  const g = new THREE.Group(); scene.add(g); g.add(bench(24, 7, solid ? "#6f4f38" : "#8d6440")); const v = clearBase(labBeaker(PB, HB, solid ? [] : [["50", 0.31], ["100", 0.62], ["150", 0.93], ["200", 1.24]], { liquid: "#cfe9f3", opacity: 0.4 })); v.g.position.y = LIFT; g.add(v.g); const po = pourer(g, S, { r: 0.42, h: 1.05, color: "#cfe8f2", opacity: 0.42, full: 0.72 }), wt = surface(PB * 0.97); v.g.add(wt.mesh); const src = V(-0.35, 0.9, 0.62), pr = solid ? precipitate(v.liquid.material, src, 0.95, 0, 0.42) : null;
  const fl = 170, q = rng(9), D = [], fm = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), std("#ffffff", { roughness: 0.9 }), fl); fm.frustumCulled = false; fm.visible = !!solid; v.g.add(fm); for (let k = 0; k < fl; k++) D.push([q() * 6.283, 0.45 + 0.5 * Math.sqrt(q()), q(), 0.010 + 0.016 * q(), 0.3 + 0.5 * q()]);
  const tl = solid ? null : [tag("acid", 0.5, 0.2, po.g, -0.47, -0.55, 0.455, { bg: "#fbf4e2" }), tag("alkali", 0.62, 0.22, g, -0.42, 0.2, PB + 0.03, { bg: "#fbf4e2" })]; if (tl) { tl[1].rotation.y = -0.42; tl[1].position.set(-0.42, 0.33, 0.92); }
  let th = null, ph = null; if (!solid) { th = digi(g, [-2.35, 0, 0.35], 0.36, [[-2.1, 0.14, 0.1], [-1.8, 0.08, -0.6], [-1.45, 1.6, -1.05], [-0.5, 2.6, -0.85], [-0.25, 0.5, -0.3]]); ph = digi(g, [2.35, 0, 0.35], -0.36, [[2.1, 0.14, 0.1], [1.8, 0.08, -0.6], [1.45, 1.6, -0.9], [0.95, 2.55, -0.5], [0.4, 0.5, -0.15]], "pH"); }
  return { g, th, ph, set(t, a, poured, grown, sett) { // a: pourer 0 away .. 1 pouring; poured 0..1
    const lv = lerp(0.62, solid ? 1.02 : 1.24, poured); v.fill(lv); wt.set(t, 0.05 + 0.5 * clamp(a * 2 - 1), lv + 0.004); if (pr) { pr(t, grown, sett); D.forEach((d, k) => { const u = (t * 0.16 * d[4] + d[2]) % 1, s = d[3] * smooth(0.25, 0.7, grown) * (1 - 0.8 * smooth(0.3, 1, sett)) * smooth(0, 0.1, u); M4.compose(PV.set(Math.cos(d[0]) * d[1] * PB, lerp(lv - 0.05, 0.06, u), Math.sin(d[0]) * d[1] * PB), QI, SV.set(s, s, s)); fm.setMatrixAt(k, M4); }); fm.instanceMatrix.needsUpdate = true; }
    const tilt = seg(a, 0.45, 0.85), on = poured > 0.002 && poured < 0.998; po.set(lerp(-2.3, -0.62, seg(a, 0, 0.5)), lerp(3.4, 2.2, seg(a, 0, 0.5)), solid ? 0 : 0.15, tilt, on ? LIFT + lv : null, a > 0.01); } };
}
// ------------------------------------------------------------------ fried egg; set(time, cooked 0..1)
function egg(scene) {
  const g = new THREE.Group(); scene.add(g); mesh(new THREE.BoxGeometry(24, 0.2, 9), std("#cfc8bb", { roughness: 0.55 }), g, 0, -0.1, 0); mesh(rbox(8, 0.1, 5.4, 0.04), new THREE.MeshPhysicalMaterial({ color: "#121417", roughness: 0.4, clearcoat: 0.3 }), g, 0, 0.05, 0); const hot = mesh(new THREE.RingGeometry(1.3, 2.2, 64), new THREE.MeshBasicMaterial({ color: "#ff3a12", transparent: true, opacity: 0.8, toneMapped: false }), g, 0, 0.104, 0); hot.rotation.x = -Math.PI / 2; hot.castShadow = false;
  const pn = real("sgnPan", "#2b2d30", { roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35, side: THREE.DoubleSide }); mesh(lathe([[0.001, 0], [1.75, 0], [1.9, 0.05], [2.3, 0.52], [2.36, 0.53], [2.36, 0.56], [2.27, 0.55], [1.86, 0.1], [1.75, 0.07], [0.001, 0.07]], 96), pn, g, 0, 0.11, 0); const st = steel(); const nk = mesh(rbox(0.9, 0.12, 0.34, 0.05), st, g, 2.62, 0.66, 0); nk.rotation.z = 0.16; const hd = mesh(new THREE.CapsuleGeometry(0.17, 4, 10, 24), new THREE.MeshPhysicalMaterial({ color: "#1b1c1f", roughness: 0.5, clearcoat: 0.3 }), g, 5.0, 1.02, 0); hd.rotation.z = -Math.PI / 2 + 0.16; hd.scale.z = 1.35;
  const A = 120, N = 46, pos = [], uv = [], idx = [], out = (a) => 1.28 + 0.13 * Math.sin(a * 2 + 0.7) + 0.09 * Math.sin(a * 3 + 2) + 0.05 * Math.sin(a * 7 + 1) + 0.025 * Math.sin(a * 13); for (let i = 0; i <= N; i++) for (let k = 0; k <= A; k++) { const u = i / N, a = k / A * 6.2832, r = u * out(a), y = 0.13 * Math.pow(1 - u * u, 0.35) * (0.62 + 0.5 * Math.exp(-(((r - 0.45) / 0.35) ** 2))) + 0.012 * Math.sin(r * 9 + a * 4) * (1 - u); pos.push(r * Math.cos(a), y, r * Math.sin(a)); uv.push(u, a / 6.2832); } for (let i = 0; i < N; i++) for (let k = 0; k < A; k++) { const q = i * (A + 1) + k; idx.push(q, q + 1, q + A + 1, q + 1, q + A + 2, q + A + 1); } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(idx); G.computeVertexNormals();
  const uK = { value: 0 }, m = new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.08, transparent: true }); m.onBeforeCompile = (s) => { s.uniforms.uK = uK; s.vertexShader = "varying vec3 vL; varying vec2 vE;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vL = position; vE = uv;"); s.fragmentShader = "varying vec3 vL; varying vec2 vE; uniform float uK;\nfloat ck;\n" + NZ + s.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>\n float n = fq(vL * 3.4), f = nq(vL * 16.); ck = smoothstep(0., .34, uK * 1.75 - .30 - (1. - vE.x) * .72 - .55 * (n - .47)); vec3 raw = vec3(.86, .85, .66), done = mix(vec3(.97, .965, .94), vec3(.90, .89, .85), .5 * f); float br = smoothstep(.90, 1.0, vE.x + .10 * (n - .4)) * smoothstep(.55, 1., uK); done = mix(done, vec3(.70, .42, .17), .75 * br); diffuseColor = vec4(mix(raw, done, ck), mix(.20, .985, ck));`).replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n roughnessFactor = mix(.05, .38, ck);"); };
  const w = mesh(G, m, g, -0.15, 0.182, 0.1); w.renderOrder = 3; w.castShadow = false; const yk = mesh(new THREE.SphereGeometry(0.46, 56, 32), new THREE.MeshPhysicalMaterial({ color: "#f39a12", roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.05 }), g, -0.22, 0.29, 0.02); yk.scale.y = 0.62; yk.renderOrder = 4;
  const q = rng(14), n = 90, B = new THREE.InstancedMesh(sphere(1, 12, 8), new THREE.MeshPhysicalMaterial({ color: "#fffdf2", roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.5, depthWrite: false }), n), P = []; B.frustumCulled = false; B.renderOrder = 5; g.add(B); for (let k = 0; k < n; k++) { const a = q() * 6.283; P.push([a, out(a) * (0.93 + 0.11 * q()), q(), 0.02 + 0.03 * q(), 1.2 + 1.8 * q()]); } const sm = steam(16, 0.7, 1.9, 1.0); g.add(sm.g); sm.g.position.set(-0.15, 0.4, 0);
  return { g, set(t, k) { uK.value = k; sm.set(t, 0.10 * smooth(0.1, 0.6, k)); P.forEach((p, i) => { const u = (t * p[4] * 0.7 + p[2]) % 1, s = p[3] * Math.sin(Math.PI * u) * smooth(0.02, 0.2, k); M4.compose(PV.set(-0.15 + Math.cos(p[0]) * p[1], 0.2, 0.1 + Math.sin(p[0]) * p[1]), QI, SV.set(s, s * 0.8, s)); B.setMatrixAt(i, M4); }); B.instanceMatrix.needsUpdate = true; } };
}

// example: 100 cm³ of alkali and the same acid, both 1 mol/dm³: pH and temperature worked out from the acid added
const phOf = (x) => x > 0.9995 ? 7 : Math.max(7, 14 + Math.log10((1 - x) / (1 + x))), tempOf = (x) => 21 + 13.7 * x / (1 + x);
export default {
  id: "s7-signs-8-4", book: "s7", sec: "8.4", first: true, poster: 0, title: { en: "Has a chemical reaction happened?", vi: "Phản ứng hóa học đã xảy ra chưa?" },
  scenes: [
    { name: "Question", dur: 7, en: "Has a chemical reaction happened? Let’s look for the clues.", vi: "Làm sao biết một phản ứng hóa học đã xảy ra? Hãy tìm các dấu hiệu.", caps: [[0.6, 7, "Has a <b>chemical reaction</b> happened?"], [2.8, 7, "Look for <b>clues</b>."]],
      cam: [[0, [-1.8, 2.6, 6.8], [0, 1.2, 0]], [7, [0.9, 2.3, 6.0], [0, 1.2, 0]]] },
    { name: "Gas, reactant disappears", dur: 15, flow: true, en: "Magnesium reacts with acid, and hydrogen gas is given off. The magnesium gets smaller and disappears, because it has become a new substance in the solution.", vi: "Magie gặp axit: có khí thoát ra (hiđro). Dải magie nhỏ dần rồi «biến mất»: nó đã phản ứng hết và tạo thành chất mới tan trong dung dịch (thời gian được rút ngắn).", caps: [[0.6, 7.4, "Clue 1: a <b>gas</b> is given off."], [8.0, 15, "Clue 2: a <b>reactant</b> disappears."]],
      cam: [[0, [-0.7, 1.9, 3.5], [-1.0, 1.12, 0]], [4, [-1.0, 1.35, 2.5], [-1.2, 0.93, 0]], [11, [-1.5, 1.3, 2.3], [-1.24, 0.9, 0]], [15, [-1.6, 1.3, 2.3], [-1.24, 0.9, 0]]] },
    { name: "Colour change, precipitate", dur: 18, flow: true, en: "Heat green copper carbonate, and it turns black. That is a colour change. Now mix two clear solutions. A white solid appears, and we call it a precipitate.", vi: "Đun bột đồng cacbonat màu xanh lục: nó đổi thành bột đen. Trộn hai dung dịch trong suốt (natri cacbonat và canxi clorua): một chất rắn màu trắng xuất hiện, gọi là chất kết tủa.", caps: [[0.6, 7.6, "Clue 3: a <b class='hi'>colour change</b>."], [8.6, 13, "Two clear liquids turn <b>cloudy</b>."], [13.4, 18, "Clue 4: a solid, the <b>precipitate</b>."]],
      cam: [[0, [-1.2, 3.6, 6.6], [0.45, 2.5, 0]], [4.5, [-0.4, 3.6, 5.2], [0.35, 2.75, 0]], [8, [-0.3, 3.6, 5.0], [0.35, 2.76, 0]], [8.01, [-0.6, 2.4, 6.4], [-0.2, 1.45, 0]], [13, [0.2, 2.0, 5.0], [0, 1.02, 0]], [18, [0.6, 1.9, 4.5], [0, 0.85, 0]]] },
    { name: "Temperature, pH", dur: 15, flow: true, en: "Add acid to an alkali. The reaction gives out heat, so the temperature rises. The pH changes too. Here it falls to seven. These numbers are examples.", vi: "Thêm axit vào kiềm: phản ứng tỏa nhiệt nên nhiệt độ tăng, và độ pH giảm về 7 (số liệu ví dụ).", caps: [[0.6, 7.6, "Clue 5: the <b class='hi'>temperature</b> changes."], [8.2, 15, "Clue 6: the <b class='lo'>pH</b> changes."]],
      cam: [[0, [-0.9, 2.9, 7.6], [-0.1, 1.35, 0]], [4, [-0.5, 2.6, 7.0], [0, 1.3, 0]], [11, [0.3, 2.5, 6.9], [0, 1.28, 0]], [15, [0.7, 2.3, 5.9], [0, 1.05, 0]]] },
    { name: "Only a physical change", dur: 10, en: "Boiling water bubbles too, but steam is still water. There is no new substance. This is a physical change.", vi: "Nước sôi cũng có bọt, nhưng bọt đó là hơi nước: vẫn là nước, không có chất mới. Đây chỉ là biến đổi vật lí.", caps: [[0.6, 10, "Boiling water bubbles too!"], [4.2, 10, "No new substance: <b class='lo'>physical change</b>."]],
      cam: [[0, [1.6, 2.5, 6.4], [0.1, 1.3, 0]], [10, [-0.5, 2.0, 5.7], [0.05, 0.98, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "Frying an egg is a chemical reaction. Which clue can you see here?", ans: "The clue is a colour change!", vi: "Trứng đang được chiên: đã có phản ứng hóa học. Em thấy dấu hiệu nào?", caps: [[0.6, 10, "Frying an egg is a chemical reaction."], [2.6, 10, "Which <b>clue</b>?"], [10.5, 14, "<b class='big'>Colour change!</b>"]],
      cam: [[0, [0.6, 4.4, 5.4], [0.05, 0.1, 0]], [10, [-0.5, 4.0, 4.4], [-0.1, 0.12, 0.05]], [14, [-0.8, 3.7, 4.0], [-0.12, 0.14, 0.05]]] }
  ],
  async build(S) {
    const { scene } = S, bg = room(false, 7), bgW = room(true, 8), bgD = room(false, 12), rk = tubes(scene), ht = heatTube(scene), so = mixing(scene, S, true), nt = mixing(scene, S, false), kg = new THREE.Group(); scene.add(kg); kg.add(bench(24, 7, "#a06d42")); const kt = kettle(kg), eg = egg(scene);
    return function frame(k, t, time) {
      const sol = k === 2 && t >= 8; rk.g.visible = k < 2; ht.g.visible = k === 2 && !sol; so.g.visible = sol; nt.g.visible = k === 3; kg.visible = k === 4; eg.g.visible = k === 5; scene.background = k > 3 ? bgW : sol ? bgD : bg; S.hemi.intensity = k === 5 ? 0.7 : 0.5; S.key.intensity = k === 5 ? 2.2 : 2.6; S.rim.intensity = 2.0;
      if (k === 0) rk.set(time, 0.25); else if (k === 1) rk.set(time, t < 1.6 ? -(1 - Math.pow(lin(t, 0.7, 1.6), 2)) : 0.001 + 0.999 * lin(t, 1.7, 13.2));
      else if (k === 2) { if (!sol) ht.set(time, smooth(1.4, 6.8, t), 1); else { const q = t - 8; so.set(time, lin(q, 0, 1.6) * (1 - lin(q, 4.2, 5.6)), lin(q, 1.3, 4.2), smooth(1.4, 5.2, q), smooth(6, 9.8, q)); } }
      else if (k === 3) { const x = lin(t, 2.4, 12.2); nt.set(time, lin(t, 0.4, 2.7) * (1 - lin(t, 12.1, 13.6)), x, 0, 0); nt.th.set(String(Math.round(tempOf(x)))); nt.ph.set(String(Math.round(phOf(x)))); }
      else if (k === 4) { kt.sm.rotation.set(0, 0, 0); kt.set(time, 1, 100, 0.85); } else eg.set(time, 0.98 * lin(t, 1.2, 12.5));
    };
  }
};
