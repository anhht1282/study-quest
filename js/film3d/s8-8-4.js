// Film "Can a metal react with water?" - Science 8, topic 8.4 Reactions of metals with water (s8-8-4).
import { THREE, V, clamp, lerp, seg, lin, smooth, rng, mesh, sphere, cyl, std, real, LOOKS, glass, vessel, bench, studio, dots, testTube, beaker, liquidMat } from "./core.js";
import { flame, glow, smoke, tongs, tag, strip, bunsen, lathe, tube, steel } from "./lab-metalacid.js";
import { pointer } from "./s8-5-1.js";
import { SKYNOISE } from "./eclipse.js";

const END = `\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n`, LV = 0.72, NP = 26;
LOOKS.s884_metal = "float n = fbm(q * 8.), s = vn(q * vec3(90., 14., 90.)); hgt = .012 * n + .002 * s; tint = vec3(.72 + .4 * n + .06 * s);";
// where the floating metal is at time s: a restless path that stays inside the bowl (radius about 1.5)
const at = (s, sp = 1) => { const a = s * sp; return V(0.95 * Math.sin(a * 1.05 + 0.4) + 0.52 * Math.sin(a * 2.3 + 1.1), LV, 0.85 * Math.cos(a * 0.83 + 0.2) + 0.45 * Math.sin(a * 1.9)); };

/** a wide glass bowl of water in which a metal can react. set(o): t time, s seconds since the metal touched the water (<0: not yet), kind "na" | "k" | "none", ind indicator 0..1 */
function bowl(parent, S, sc = 1) {
  const g = new THREE.Group(); parent.add(g); g.scale.setScalar(sc); const v = vessel([[1.98, 0.05], [2.1, 0.1], [2.16, 0.25], [2.18, 1.12]], { wall: 0.06, liquid: "#bfe0ea", opacity: 0.34 }); g.add(v.g); v.fill(LV);
  const U = { uT: { value: 0 }, uInd: { value: 0 }, uP: { value: Array.from({ length: NP }, () => new THREE.Vector3(9, 9, 0)) }, uL: { value: new THREE.Vector3(0, 0, 0) }, uSun: { value: V(0.5, 0.75, 0.45).normalize() } };
  const top = mesh(new THREE.CircleGeometry(2.13, 96), new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, vertexShader: "varying vec2 vP; varying vec3 vW; void main() { vP = vec2(position.x, -position.y); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }", fragmentShader: `varying vec2 vP; varying vec3 vW; uniform float uT, uInd; uniform vec3 uP[${NP}]; uniform vec3 uL, uSun;` + SKYNOISE + `
    float hf(vec2 p) { float d = length(p - uL.xy); return .012 * vn(vec3(p * 2.2, uT * .5)) + uL.z * (.020 * sin(d * 26. - uT * 15.) * exp(-d * 1.7) + .010 * vn(vec3(p * 9., uT * 4.)) * exp(-d * 1.2)); }
    void main() { float tr = 0.; vec2 w = (vec2(vn(vec3(vP * 3.2, uT * .22)), vn(vec3(vP * 3.2 + 7., uT * .22))) - .5) * .55; for (int i = 0; i < ${NP}; i++) { vec2 d = vP + w * smoothstep(0., .5, uP[i].z) - uP[i].xy; float s = .035 + uP[i].z * .16; tr += exp(-dot(d, d) / s) * .34 * smoothstep(0., .1, uP[i].z); }
      float e = .01, h = hf(vP); vec3 n = normalize(vec3(-(hf(vP + vec2(e, 0.)) - h) / e, 1., -(hf(vP + vec2(0., e)) - h) / e)), vv = normalize(cameraPosition - vW), r = reflect(-vv, n);
      float fr = .03 + .9 * pow(1. - max(0., dot(vv, n)), 4.), sp = pow(max(0., dot(r, uSun)), 120.) * 1.6 + .30 * smoothstep(.90, .97, dot(r, normalize(vec3(-.55, .8, -.35)))); float k = clamp(tr, 0., 1.);
      vec3 base = mix(vec3(.16, .34, .40), vec3(.10, .33, .09), uInd), dye = mix(vec3(.72, .82, .86), mix(vec3(.045, .10, .30), vec3(.13, .03, .25) * (.8 + .45 * vn(vec3(vP * 5., uT * .3))), smoothstep(.2, .7, k)), uInd); vec3 c = mix(base, dye, k * mix(.45, 1., uInd)); c += vec3(.8, .9, 1.) * (fr * .35 + sp);
      gl_FragColor = vec4(c, mix(.20 + .42 * k, .62 + .30 * k, uInd) + fr * .3 + sp); }`.replace("sp); }", "sp);" + END + "}") }), g, 0, LV + 0.004, 0); top.rotation.x = -Math.PI / 2; top.castShadow = top.receiveShadow = false; top.renderOrder = 4;
  const met = new THREE.Group(); g.add(met); const mm = real("s884_metal", "#eef0f1", { metalness: 0.6, roughness: 0.3, clearcoat: 0.4, emissive: "#8e959a", emissiveIntensity: 0.22 }), ball = mesh(sphere(1, 36, 26), mm, met), cube = mesh(lumpG(), mm, met);
  const nb = S.hq ? 150 : 90, B = dots(nb, 1, glass("#f6fcff", 2.6)), q = rng(17), pb = Array.from({ length: nb }, () => [q() * 6.283, Math.sqrt(q()), q(), 0.6 + q()]); g.add(B.mesh); B.mesh.castShadow = false; B.mesh.renderOrder = 5;
  const sm = smoke(g, 22, "#e2e8ec"), G1 = glow(g, "#b56bff"), G2 = glow(g, "#e9c4ff"), F = [0, 1].map((k) => { const f = flame(g, 0.3, 0.9, 2, 3 + k * 5); f.material.fragmentShader = f.material.fragmentShader.replace("vec3(1., .36, .03), vec3(1., .80, .30)", "vec3(.50, .16, .95), vec3(.86, .52, 1.)").replace("vec3(1., .96, .78)", "vec3(1., .88, 1.)").replace("vec3(.16, .34, 1.)", "vec3(.45, .25, 1.)"); return f; }), li = new THREE.PointLight("#c48cff", 0, 7, 1.6); g.add(li);
  const sq = Array.from({ length: 16 }, () => [q() * 6.28, q(), 0.6 + q(), 0.6 + 0.8 * q()]), SP = dots(16, 0.022, new THREE.MeshBasicMaterial({ color: "#ffe3ff", toneMapped: false })); g.add(SP.mesh); SP.mesh.castShadow = false;
  return { g, met, set({ t, s = -1, kind = "none", ind = 0, life = 12, hold = null }) {
    U.uT.value = t; U.uInd.value = ind; const on = kind !== "none" && s > 0, K = kind === "k", sp = K ? 2.1 : 1.35, left = on ? Math.max(0, 1 - s / life) : 1, act = on ? smooth(0, 0.7, s) * smooth(0, 0.07, left) : 0, p = on ? at(s, sp).lerp(at(0, sp), 1 - smooth(0, 0.8, s)) : at(0, sp); const r = 0.17 * Math.pow(left, 0.4);
    met.visible = kind !== "none" && (on ? left > 0.01 : !!hold); if (hold && !on) met.position.copy(hold); else met.position.set(p.x, LV + r * 0.35 + 0.012 * Math.sin(t * 17), p.z); const melt = on ? smooth(0.2, 1.6, s) : 0; cube.visible = melt < 0.5; ball.visible = !cube.visible; ball.scale.set(r * 1.12, r * 0.86, r * 1.12); cube.scale.setScalar(on ? lerp(1, 0.86, melt * 2) : 1); cube.rotation.set(0.3 * melt, on ? s * 2 : 0.4, 0);
    U.uL.value.set(p.x, p.z, act); for (let i = 0; i < NP; i++) { const age = (i + 0.5) / NP * Math.min(Math.max(s, 0), 11), was = s - age; if (on && was > 0.05) { const a = at(was, sp).lerp(at(0, sp), 1 - smooth(0, 0.8, was)); U.uP.value[i].set(a.x, a.z, age * 0.32 * (was < life ? 1 : 0) + 0.02); } else U.uP.value[i].set(9, 9, 0); }
    B.mesh.visible = act > 0.01; if (B.mesh.visible) { pb.forEach((b, i) => { const f = (t * 1.5 * b[3] + b[2]) % 1, d = r * 0.75 + b[1] * (0.12 + 0.30 * f), back = at(Math.max(0, s - 0.16 * b[1]), sp).lerp(at(0, sp), 1 - smooth(0, 0.8, s)); B.set(i, V(back.x + Math.cos(b[0]) * d, LV + 0.012 + (i % 5 === 0 ? 0.16 * f : 0), back.z + Math.sin(b[0]) * d), act * 0.034 * b[3] * Math.sin(Math.PI * f)); }); B.done(); }
    sm.set(t, V(p.x, LV + 0.12, p.z), act * (K ? 0.8 : 0.55), 1.15, 0.28, 0.7); const fl = K ? act * (0.85 + 0.15 * Math.sin(t * 13)) * smooth(0.5, 1.1, s) : 0; F.forEach((f, i) => { f.position.set(p.x + (i ? 0.07 : -0.05), LV + 0.08, p.z + (i ? -0.04 : 0.05)); f.set(t + i * 3, fl, (i ? 0.24 : 0.32) * sc, (i ? 0.62 : 0.95) * sc); }); G1.position.set(p.x, LV + 0.35, p.z); G2.position.set(p.x, LV + 0.2, p.z); G1.set(2.6, 0.5 * fl); G2.set(0.9, 0.7 * fl); li.position.set(p.x, LV + 0.5, p.z); li.intensity = 9 * fl * sc * sc;
    SP.mesh.visible = fl > 0.05; if (SP.mesh.visible) { sq.forEach((b, i) => { const f = (t * b[2] + b[1]) % 1, d = 0.1 + 0.75 * f * b[3]; SP.set(i, V(p.x + Math.cos(b[0]) * d, LV + 0.15 + 1.5 * f * b[3] - 1.7 * f * f, p.z + Math.sin(b[0]) * d), fl * (1 - f)); }); SP.done(); }
  } };
}
/** a small piece cut from a soft metal */
function lumpG() { const G = new THREE.BoxGeometry(1, 1, 1, 12, 12, 12), p = G.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i) * 2, y = p.getY(i) * 2, z = p.getZ(i) * 2; const L = Math.pow(x ** 8 + y ** 8 + z ** 8, 1 / 8), k = 1 + 0.05 * Math.sin(x * 3 + 1) * Math.cos(z * 2.4) + 0.04 * Math.sin(y * 4 + z * 2); x = x / L * k; y = y / L * k; z = z / L * k; p.setXYZ(i, x * 0.19 + 0.02 * y, y * 0.13, z * 0.15); } G.computeVertexNormals(); return G; }

// ------------------------------------------------------------------ a gold ring in a glass of water
function ringScene(scene) {
  const g = new THREE.Group(); scene.add(g); g.add(bench(16, 9, "#7d5234")); const T = vessel([[0.80, 0.12], [0.84, 0.2], [0.92, 1.0], [0.98, 1.95]], { wall: 0.055, liquid: "#a9d6e6", opacity: 0.30 }); g.add(T.g); T.fill(1.45); mesh(cyl(0.86, 0.83, 0.12, 64), new THREE.MeshPhysicalMaterial({ color: "#dff0f5", roughness: 0.05, transparent: true, opacity: 0.35, clearcoat: 1 }), g, 0, 0.06, 0).castShadow = false;
  const gold = new THREE.MeshPhysicalMaterial({ color: "#ffbe35", metalness: 0.72, roughness: 0.2, clearcoat: 0.7, envMapIntensity: 2, emissive: "#a86400", emissiveIntensity: 0.35 }), mk = () => { const r = new THREE.Group(), L = new THREE.LatheGeometry([[0.40, -0.10], [0.43, -0.105], [0.47, -0.08], [0.485, 0], [0.47, 0.08], [0.43, 0.105], [0.40, 0.10], [0.392, 0], [0.40, -0.10]].map((p) => new THREE.Vector2(...p)), 96); mesh(L, gold, r); return r; };
  const a = mk(); g.add(a); return { g, ring: a };
}

// ------------------------------------------------------------------ calcium in water, magnesium in steam
/** clamp on an iron stand: grips a tube of radius r at P; the rod stands at (x, z); lie = the tube lies along x */
function holder(parent, P, r, x, z, H, lie) {
  const g = new THREE.Group(), dark = std("#39424a", { metalness: 0.5, roughness: 0.5 }), st = steel(), cork = std("#b98a55", { roughness: 0.9 }); parent.add(g); mesh(new THREE.BoxGeometry(1.2, 0.1, 1.3), dark, g, x, 0.05, z + 0.25); mesh(cyl(0.05, 0.05, H, 24), st, g, x, H / 2, z); mesh(new THREE.BoxGeometry(0.22, 0.28, 0.24), dark, g, x, P.y, z);
  const b = lie ? V(P.x, P.y, P.z - r - 0.2) : V(P.x - r - 0.2, P.y, P.z), a = V(x, P.y, z), dd = b.clone().sub(a), bar = mesh(cyl(0.04, 0.04, dd.length(), 16), st, g); bar.position.copy(a).add(b).multiplyScalar(0.5); bar.quaternion.setFromUnitVectors(V(0, 1, 0), dd.normalize());
  const J = new THREE.Group(); g.add(J); J.position.copy(P); if (lie) { J.rotation.y = -Math.PI / 2; } mesh(new THREE.BoxGeometry(0.1, lie ? 2 * r + 0.2 : 0.14, lie ? 0.2 : 2 * r + 0.2), dark, J, -r - 0.16, 0, 0);
  for (const q of [-1, 1]) { const y = lie ? q * (r + 0.07) : 0, w = lie ? 0 : q * (r + 0.07); mesh(new THREE.BoxGeometry(2 * r + 0.1, lie ? 0.05 : 0.14, lie ? 0.2 : 0.05), dark, J, -0.06, y, w); mesh(new THREE.BoxGeometry(r + 0.06, lie ? 0.045 : 0.12, lie ? 0.18 : 0.045), cork, J, 0.02, y - (lie ? q * 0.04 : 0), w - (lie ? 0 : q * 0.04)); } return g;
}
/** calcium under an upside-down funnel; the gas pushes the water out of the test tube */
function calcium(scene, hq) {
  const g = new THREE.Group(), LW = 1.35, top = 3.2, gl = glass("#e6f5fa", 1.5), q = rng(41); scene.add(g); const b = beaker(1.15, 1.9, { liquid: "#cfe6ee", opacity: 0.3, wall: 0.045 }); b.g.position.y = 0.05; g.add(b.g); b.fill(LW); g.add(new THREE.PointLight("#ffffff", 0)); /* as many lamps as the bowl scene: no new shaders to compile */
  const f = mesh(new THREE.LatheGeometry([[0.80, 0.10], [0.79, 0.13], [0.14, 0.74], [0.10, 0.84], [0.10, 1.62]].map((v) => new THREE.Vector2(...v)), 72), gl, g); f.castShadow = false; f.renderOrder = 5; const T = testTube(0.21, 2.2, { wall: 0.03 }); T.g.rotation.x = Math.PI; T.g.position.y = top; g.add(T.g); const wm = liquidMat("#bfe0ec", 0.42), W = mesh(cyl(0.203, 0.203, 1, 40).translate(0, 0.5, 0), wm, g, 0, 1.0, 0); W.castShadow = false; W.renderOrder = 3;
  holder(g, V(0, 2.55, 0), 0.24, -1.75, -0.55, 4.0, false); const ca = real("s884_metal", "#8a877f", { metalness: 0.35, roughness: 0.55 }), L = [[0, 0.17, 0, 1], [0.26, 0.14, 0.12, 0.6], [-0.22, 0.14, 0.16, 0.7], [0.05, 0.14, -0.26, 0.6]].map(([x, y, z, k], i) => { const o = mesh(lumpG(), ca, g, x, y, z); o.scale.setScalar(k); o.rotation.set(0.2 * i, i * 1.7, 0.1 * i); return o; });
  const n = hq ? 130 : 80, B = dots(n, 1, glass("#f6fcff", 2.4)), pb = Array.from({ length: n }, () => [q() * 6.283, Math.sqrt(q()), q(), 0.7 + 0.6 * q(), Math.floor(q() * 4)]); g.add(B.mesh); B.mesh.castShadow = false; B.mesh.renderOrder = 4; const sm = smoke(g, 16, "#f3f6f6");
  return { g, set(t, time) { const yL = lerp(3.0, 2.05, lin(t, 0, 7.5)); W.scale.set(1, yL - 1.0, 1); b.liquid.material.opacity = 0.30 + 0.10 * lin(t, 0, 7.5); sm.set(time, V(0, 0.18, 0), 0.5, 0.55, 0.5, 0.25);
    pb.forEach((p, i) => { const u = (time * 0.42 * p[3] + p[2]) % 1, y = lerp(0.2, yL, u), k = L[p[4]].position, w = y < 0.8 ? lerp(0.30, 0.06, seg(y, 0.25, 0.8)) : y < 1.62 ? 0.06 : 0.15, s = seg(y, 0.2, 0.7); B.set(i, V(lerp(k.x, 0, s) + Math.cos(p[0]) * p[1] * w, y, lerp(k.z, 0, s) + Math.sin(p[0]) * p[1] * w), (0.016 + 0.012 * p[3]) * Math.min(1, u * 10)); }); B.done(); } };
}
const fr = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); }, fuzz = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = smooth(0, 1, x - i), b = smooth(0, 1, y - j); return lerp(lerp(fr(i, j), fr(i + 1, j), a), lerp(fr(i, j + 1), fr(i + 1, j + 1), a), b); };
/** magnesium ribbon heated in steam; the hydrogen burns at the end of the glass tube */
function steamTube(scene, camera) {
  const g = new THREE.Group(), Y = 2.72; scene.add(g); const T = testTube(0.32, 3.4, { wall: 0.035 }); T.g.rotation.z = -Math.PI / 2; T.g.position.set(-1.7, Y, 0); g.add(T.g); const q = rng(8);
  const wg = sphere(0.3, 60, 44), wp = wg.attributes.position; for (let i = 0; i < wp.count; i++) { const v = V(wp.getX(i), wp.getY(i), wp.getZ(i)), k = 0.98 + 0.12 * (fuzz(v.x * 9, v.y * 9 + v.z * 7) - 0.5) + 0.10 * (fuzz(v.x * 34 + 5, v.y * 26 + v.z * 30) - 0.5); wp.setXYZ(i, v.x * k * 1.15, v.y * k * 0.98, v.z * k * 0.98); } wg.computeVertexNormals(); mesh(wg, real("s884_metal", "#f6f8f7", { roughness: 1, clearcoat: 0.02, emissive: "#8e959a", emissiveIntensity: 0.1 }), g, -1.28, Y, 0);
  const mm = std("#e3e6e8", { metalness: 0.6, roughness: 0.35, emissive: "#ffffff", emissiveIntensity: 0 }), mg = strip((s) => V(0.1 + 0.62 * s, Y - 0.17 + 0.11 * Math.sin(s * 31.4), 0.11 * Math.cos(s * 31.4)), 0.075, mm, g, 160, V(1, 0, 0));
  const rub = std("#a5492b", { roughness: 0.75 }), bg = lathe([[0.001, -0.34], [0.29, -0.34], [0.315, 0], [0.37, 0.12], [0.36, 0.2], [0.001, 0.2]], rub, g); bg.rotation.z = -Math.PI / 2; bg.position.set(1.72, Y, 0); const pi = mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.35, 24, 1, true).rotateZ(Math.PI / 2), glass("#e8f6fb", 1.8), g, 2.05, Y, 0); pi.castShadow = false; pi.renderOrder = 6;
  holder(g, V(1.12, Y, 0), 0.355, 1.12, -1.3, 4.0, true); const bu = new THREE.Group(); g.add(bu); bu.position.set(0.4, 0, 0); const B = bunsen(bu), F = flame(g, 0.2, 0.7, 0, 6), H1 = glow(g, "#ffb45e"), H2 = glow(g, "#ffffff"), H3 = glow(g, "#dfeaff"), li = new THREE.PointLight("#f2f6ff", 0, 6, 1.6); F.position.set(2.72, Y - 0.03, 0); H1.position.set(2.72, Y + 0.3, 0); H2.position.set(0.41, Y - 0.12, 0.05); H3.position.copy(H2.position); li.position.set(0.41, Y + 0.1, 0.9); g.add(li);
  const P = Array.from({ length: 26 }, (_, i) => { const o = glow(g, "#e6eef2", false); o.renderOrder = 4; return { o, d: i / 26, y: q() - 0.5, z: q() - 0.5, s: 0.7 + 0.6 * q() }; }), lb = pointer(scene, "wet wool", 1.15, 0.34);
  return { g, hide() { lb(camera, H1.position, null, 0); }, set(t, time) { const on = seg(t, 1.6, 3.2), fl = 1 + 0.08 * Math.sin(time * 17) + 0.06 * Math.sin(time * 27); B.set(time, 0.62); mm.emissiveIntensity = 1.6 * on * fl; H2.set(0.95 * fl, 0.9 * on); H3.set(2.6, 0.34 * on * fl); li.intensity = 7 * on * fl; F.set(time, seg(t, 2.6, 3.8)); H1.set(1.5, 0.3 * seg(t, 2.6, 3.8) * fl);
    P.forEach((p) => { const u = (time * 0.22 * p.s + p.d) % 1; p.o.position.set(lerp(-1.1, 1.3, u), Y + 0.06 + 0.26 * p.y, 0.26 * p.z); p.o.set(0.42 * p.s, 0.34 * Math.sin(Math.PI * u)); }); lb(camera, V(-1.8, Y + 0.8, 0.2), V(-1.28, Y + 0.2, 0.2), seg(t, 0.3, 1.0)); } };
}

export default {
  id: "s8-8-4", book: "s8", sec: "8.4", title: { en: "Can a metal react with water?", vi: "Kim loại có phản ứng với nước không?" },
  scenes: [
    { name: "Question", dur: 8, vi: "Miếng kim loại mềm, sáng bạc này là sodium. Điều gì xảy ra khi nó chạm vào nước?", caps: [[0.8, 8, "<b>Sodium</b> is a metal. Can it react with water?"]],
      cam: [[0, [2.0, 3.6, 7.4], [0.2, 1.05, 0]], [8, [0.9, 2.9, 5.6], [0.3, 1.0, 0.4]]] },
    { name: "Sodium", dur: 11, stack: true, vi: "Sodium nổi, nóng chảy thành giọt tròn, chạy trên mặt nước và sủi bọt mạnh. Chỉ giáo viên mới làm thí nghiệm này; em không bao giờ tự thử.", caps: [[0.8, 11, "Sodium floats and <b>fizzes</b>."], [5.4, 11, "It reacts <b class='hi'>vigorously</b>."]],
      cam: [[0, [0.9, 3.4, 5.8], [0.2, 0.75, 0.2]], [11, [-0.7, 3.6, 5.4], [0, 0.55, 0.1]]] },
    { name: "New substances", dur: 12, stack: true, vi: "Bọt khí là hydrogen. Chất còn lại, metal hydroxide, tan trong nước và là một kiềm: chất chỉ thị trong nước đổi từ xanh lá sang tím.", caps: [[0.8, 12, "metal + water <i>→</i> <b class='lo'>metal hydroxide</b> + <b class='hi'>hydrogen</b>"], [6.0, 12, "Purple shows an <b>alkali</b>."]],
      cam: [[0, [0.6, 4.4, 5.8], [0, 0.55, 0.1]], [12, [0.1, 4.8, 5.0], [0, 0.5, 0.15]]] },
    { name: "Potassium", dur: 11, stack: true, vi: "Potassium phản ứng còn mạnh hơn. Nhiệt tỏa ra nhiều đến mức hydrogen bốc cháy với ngọn lửa màu tím nhạt.", caps: [[0.8, 11, "Potassium: the hydrogen <b class='hi'>catches fire</b>!"], [5.6, 11, "Only a teacher shows this."]],
      cam: [[0, [1.0, 3.2, 6.2], [0, 0.8, 0]], [11, [-0.8, 2.9, 5.5], [0, 0.72, 0.1]]] },
    { name: "Less reactive", dur: 24, stack: true, flow: true, vi: "Calcium phản ứng nhẹ hơn; khí sinh ra đẩy nước ra khỏi ống nghiệm. Hơi nước rất nóng (steam) từ bông gốm ướt làm magnesium phản ứng nhanh, tạo magnesium oxide và hydrogen (đang cháy ở đầu ống). Còn vàng không phản ứng.", caps: [[0.7, 7.3, "Calcium: <b class='lo'>less vigorous</b>."], [3.2, 7.3, "The gas collects in the tube."], [7.8, 15.8, "Magnesium reacts faster with <b class='hi'>steam</b> than with water."], [16.4, 24, "<b>Gold</b> does not react with water."], [19.6, 24, "It stays shiny."]],
      cam: [[0, [1.7, 2.7, 8.8], [-0.1, 1.2, 0]], [7.5, [0.6, 2.6, 8.0], [-0.05, 1.12, 0]], [7.51, [-0.9, 3.4, 8.0], [0.3, 1.95, 0]], [16, [0.9, 3.3, 7.4], [0.35, 2.12, 0]], [16.01, [1.8, 2.3, 5.6], [0, 0.72, 0]], [24, [0.5, 1.9, 4.4], [0, 0.66, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], vi: "Ba kim loại, cùng thả vào nước: kim loại nào hoạt động mạnh nhất?", caps: [[0.6, 10, "Potassium, sodium, gold."], [2.4, 10, "Which is the most <b>reactive</b>?"], [10.5, 14, "<b class='big'>Potassium!</b>"]],
      cam: [[0, [-0.4, 3.7, 7.5], [0, 0.42, 0.3]], [10, [0.3, 3.6, 7.2], [0, 0.40, 0.3]], [10.01, [-0.3, 3.2, 7.2], [0, 0.5, 0]], [14, [-0.4, 3.0, 6.9], [0, 0.5, 0]]] }
  ],
  async build(S) {
    const { scene } = S, bgA = studio("#4a6b7c", "#223a4a", "#0c1820"), bgD = studio("#2a3f4d", "#142430", "#060d13"), bgK = studio("#71858a", "#3c4d53", "#182327"), tab = bench(18, 8, "#7d5638"); scene.add(tab);
    const A = bowl(scene, S), tg = tongs(scene), R = ringScene(scene), CA = calcium(scene, S.hq), ST = steamTube(scene, S.camera), TRI = new THREE.Group(); scene.add(TRI); const X = [-2.35, 0, 2.35], three = X.map((x, k) => { const b = bowl(TRI, S, 0.48); b.g.position.x = x; tag(["potassium", "sodium", "gold"][k], 1.25, 0.34, TRI, x, 0.17, 1.2, { size: 0.72 }).rotation.x = -0.12; return b; });
    const gold = new THREE.MeshPhysicalMaterial({ color: "#ffbe35", metalness: 0.7, roughness: 0.24, envMapIntensity: 1.8, emissive: "#a86400", emissiveIntensity: 0.35 }), nug = mesh(lumpG(), gold, TRI); nug.scale.setScalar(0.62);
    return function frame(k, t, time) {
      const big = k < 4, q = k === 5; A.g.visible = big; TRI.visible = q; const ca = k === 4 && t < 7.505, st = k === 4 && !ca && t < 16.005; CA.g.visible = ca; ST.g.visible = st; if (!st) ST.hide(); R.g.visible = k === 4 && !ca && !st; tab.visible = !R.g.visible; scene.background = R.g.visible ? bgK : k === 3 || st ? bgD : bgA; const d = k === 3 || st ? 0.5 : q ? 0.8 : 1; S.key.position.set(4.5, 8.5, 5.5); S.key.intensity = 2.6 * d; S.hemi.intensity = 0.45 * d; S.rim.intensity = 2.2 * d; S.fill.intensity = 0.6 * d; scene.environmentIntensity = 0.6 * lerp(1, d, 0.6);
      const P0 = at(0, k === 3 ? 2.1 : 1.35), drop = 1.5; tg.visible = k === 0 || ((k === 1 || k === 3) && t < 5); if (big) {
        const y = k === 0 ? lerp(2.05, 1.32, seg(t, 1, 6.5)) : lerp(1.32, LV + 0.14, seg(t, 0.2, drop - 0.1)), hold = V(P0.x, y, P0.z), up = k === 0 ? 0 : seg(t, drop, drop + 1.6); tg.position.set(P0.x + 0.14 + 1.5 * up, y + 0.03 + 3.2 * up, P0.z); tg.rotation.set(0, 0, 0.62); tg.scale.set(1.35, 1.35 * (1 + 0.6 * Math.min(1, up * 8)), 1.35);
        A.set({ t: time, s: k === 0 ? -1 : k === 2 ? t + 0.6 : t - drop, kind: k === 3 ? "k" : "na", ind: k === 2 ? 1 : 0, life: k === 1 ? 14 : k === 2 ? 15.5 : 12, hold }); return;
      }
      if (ca) { CA.set(t, time); return; } if (st) { S.camera.updateMatrixWorld(); ST.set(t - 7.5, time); return; }
      if (k === 4) { S.key.position.set(4, 8, 6); R.ring.position.set(0.05, 0.585, 0.12); R.ring.rotation.set(1.22, 0.0, 0.25); return; }
      const ans = t >= 10; three.forEach((b, i) => { const s = ans ? t - 9.6 : -1; b.set({ t: time + i * 2, s, kind: ["k", "na", "none"][i], life: 13, hold: V(0, 0.4, 3.6) }); if (!ans && i < 2) b.met.position.set(0, 0.13, 3.6); }); nug.position.set(X[2], ans ? 0.10 : 0.07, ans ? 0.1 : 1.73); nug.rotation.y = 0.5;
    };
  }
};
