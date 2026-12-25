// Film "What happens to an old tomato?" - Science 7, topic 7.3 Microorganisms and decay: mould feeds on a tomato and breaks it down.
import { THREE, V, clamp, lerp, seg, smooth, rng, real, mesh, sphere, cyl, std, UP, backdrop, label, bench, LOOKS } from "./core.js";
import { cc, grid, loft, wet } from "./s8-4-4.js";
import { liveCard } from "./s8-3-1.js";
import { tag } from "./s8-1-1.js";

const SP = [[0.30, 0.52, 0.80], [-0.70, 0.18, 0.69], [0.86, -0.12, 0.50]].map((p) => V(...p).normalize()), glv = (v) => `vec3(${v.x.toFixed(3)}, ${v.y.toFixed(3)}, ${v.z.toFixed(3)})`;
LOOKS.s773Tomato = `vec3 dq = normalize(q); float n = fbm(q * 3.3), f = vn(q * 34.), D = min(distance(dq, ${glv(SP[0])}), min(distance(dq, ${glv(SP[1])}) + .22, distance(dq, ${glv(SP[2])}) + .34));
  float b = smoothstep(0., .30, uG * 2.3 - .05 - D + 1.1 * (n - .5)), w = smoothstep(0., .16, uG * 1.05 - .12 - D + .8 * (n - .5)); vec3 c = mix(vec3(.62, .022, .010), vec3(.72, .13, .012), smoothstep(.45, 1.0, q.y) * .8); c *= .92 + .16 * f * f; c = mix(c, vec3(.17, .045, .014) * (.6 + 1.1 * n), b * .92); c = mix(c, vec3(.50, .47, .40) * (.55 + .7 * f), w * .9); diffuseColor.rgb = c; hgt = .012 * b * n + .010 * w * f; tint = vec3(1.);`;
LOOKS.s773Rot = `float n = fbm(q * 1.7), f = vn(q * 17.); hgt = .10 * n + .02 * f; tint = mix(vec3(.45, .30, .22), vec3(1.5, 1.35, 1.15), smoothstep(.35, .7, n) * .6 + .25 * f);`;
LOOKS.s773Head = `float f = vn(q * 42.); hgt = .010 * f; tint = vec3(.7 + .7 * f);`;
LOOKS.s773Peel = `float n = fbm(q * vec3(2., 9., 2.)); hgt = .02 * n; tint = vec3(.7 + .55 * n);`;
LOOKS.s773Soil = `float n = fbm(q * 2.3), g = vn(q * 23.), k = vn(q * 61.); hgt = .10 * n + .05 * g + .010 * k; tint = mix(vec3(.45, .38, .33), vec3(1.25, 1.12, .98), n * .6 + g * .45);`;
LOOKS.s773Leaf = `float az = abs(q.z), wd = max(.001, .78 * pow(max(0., 1. - pow(abs(q.x + .1) / 1.72, 2.2)), .8)), n = fbm(q * vec3(2.6, 0., 2.6) + 3.); vec2 cl = cells(vec3(q.x, .2, q.z) * 11.); float mid = 1. - smoothstep(.012, .026, az - .010 * (1.7 - q.x)); float sv = abs(fract((q.x - az * .95) * 3.1) - .5) * 2.; float side = 1. - smoothstep(.05, .11, sv); float net = 1. - smoothstep(.07, .13, cl.y - cl.x); float edge = smoothstep(.93, .97, az / wd);
  float h = uL * 1.45 - .18 - n, hole = step(0., h), keep = max(max(mid, side), max(edge, net * step(h, .9))); if (hole * (1. - keep) > .5) discard; vec3 c = mix(vec3(.30, .125, .035), vec3(.50, .25, .075), n * 1.2); c = mix(c, vec3(.60, .40, .20), max(mid, side) * .6); c *= 1. - .45 * smoothstep(-.16, 0., h) * (1. - hole); c = mix(c, vec3(.50, .36, .21), hole); diffuseColor.rgb = c; hgt = .010 * side + .018 * mid + .004 * net; tint = vec3(.86 + .28 * vn(q * 30.));`;

const M4 = new THREE.Matrix4(), QT = new THREE.Quaternion(), QI = new THREE.Quaternion(), E = new THREE.Euler(), P3 = V(0, 0, 0), S3 = V(0, 0, 0);
const lat = (P, m, parent, n = 72) => mesh(new THREE.LatheGeometry(new THREE.SplineCurve(P.map((p) => new THREE.Vector2(...p))).getPoints(80), n), m, parent);
/** real() with its own uniforms */
export function live(look, color, u, o) { const m = real(look, color, o), f = m.onBeforeCompile, names = Object.keys(u); m.onBeforeCompile = (s) => { f(s); Object.assign(s.uniforms, u); s.fragmentShader = names.map((n) => `uniform float ${n};\n`).join("") + s.fragmentShader; s.vertexShader = "attribute vec3 aRest;\n" + s.vertexShader.replace("vRest = position;", "vRest = aRest;"); }; m.customProgramCacheKey = () => "live-" + look; return m; }

const wL = (x) => 0.78 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(x + 0.1) / 1.72, 2.2)), 0.8);
/** a dead leaf 3.4 long, lying near y = 0.1; k = how much it curls */
export const leafG = (nu, nv, k) => grid(nu, nv, (u, v) => { const x = lerp(-1.8, 1.6, u), z = (v * 2 - 1) * wL(x) * (1 + 0.02 * Math.sin(x * 34)); return [x, 0.10 + k * (0.16 * z * z + 0.05 * Math.sin(x * 2.4 + 1) + 0.03 * Math.sin(z * 7 + x * 3)), z]; });
/** one leaf that decays to a skeleton: uL.uL.value 0 .. 1 */
export function decayLeaf(parent) {
  const uL = { uL: { value: 0 } }, LG = leafG(110, 60, 1); LG.setAttribute("aRest", LG.attributes.position.clone()); const leaf = mesh(LG, live("s773Leaf", "#ffffff", uL, { roughness: 0.7, side: THREE.DoubleSide }), parent);
  loft([[-2.45, 0.02, 0.1, 0.03, 0.03], [-2.1, 0.1, 0.03, 0.022, 0.022], [-1.78, 0.13, 0, 0.018, 0.018]], std("#8a6238"), leaf, { n: 14, m: 8 }); return { leaf, uL };
}

const YB = -0.80;
/** a point of the tomato: th from the top, a around, d = 0 fresh, 1 rotten */
function tom(th, a, d) {
  const s = Math.sin(th), c = Math.cos(th), l = Math.cos(5 * a + 0.4); let r = 1 + 0.022 * l * s * s + 0.055 * l * Math.exp(-(((th - 0.5) / 0.38) ** 2)), x = s * Math.cos(a), y = c, z = s * Math.sin(a), k = 0;
  if (d) { SP.forEach((p, i) => { k += [1, 0.8, 0.6][i] * Math.exp(-((x - p.x) ** 2 + (y - p.y) ** 2 + (z - p.z) ** 2) / 0.2); }); r *= 1 - 0.17 * d * k; r += d * s * s * (0.028 * Math.sin(13 * a + 3 * Math.sin(3 * th)) + 0.022 * Math.sin(th * 17 + 2.2 * Math.cos(3 * a))); }
  x *= 1.1 * r; z *= 1.1 * r; y = 0.93 * r * y - 0.24 * Math.exp(-((th / 0.3) ** 2)); y = y < YB + 0.12 ? YB + 0.12 * Math.exp((y - YB - 0.12) / 0.12) : y;
  if (d) { const low = 1 - smooth(-0.75, 0.6, y); y = YB + (y - YB) * (1 - 0.40 * d) - 0.05 * d * x * smooth(-0.6, 0.6, y); x *= 1 + 0.17 * d * low - 0.03 * d; z *= 1 + 0.17 * d * low - 0.03 * d; } return [x, y, z];
}
const NTH = 100, NA = 130;
/** a tomato that can rot; threads = number of mould threads */
function tomato(parent, threads) {
  const g = new THREE.Group(); parent.add(g); const G0 = grid(NTH, NA, (u, v) => tom(u * Math.PI, v * 6.28319, 0)), G1 = grid(NTH, NA, (u, v) => tom(u * Math.PI, v * 6.28319, 1)), A = G0.attributes.position.array.slice(), B = G1.attributes.position.array, NAr = G0.attributes.normal.array.slice(), NB = G1.attributes.normal.array; G0.setAttribute("aRest", new THREE.BufferAttribute(A.slice(), 3));
  const flip = NAr[(NTH / 2 * (NA + 1)) * 3] * A[(NTH / 2 * (NA + 1)) * 3] < 0 ? -1 : 1; if (flip < 0) { const ix = G0.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } }
  const u = { uG: { value: 0 } }, mat = live("s773Tomato", "#ffffff", u, { roughness: 0.2, clearcoat: 0.8, clearcoatRoughness: 0.12 }), o = mesh(G0, mat, g); o.frustumCulled = false;
  const gm = std("#3f7d2a", { roughness: 0.7, side: THREE.DoubleSide }), top = new THREE.Group(); g.add(top); const sep = grid(20, 6, (a, b) => { const x = b * 2 - 1, w = 0.085 * Math.pow(Math.sin(Math.PI * clamp(0.12 + 0.86 * a)), 0.8); return [0.06 + a * 0.62, 0.05 + 0.16 * Math.sin(a * 2.6) - 0.16 * a * a + 0.25 * x * x * w, x * w]; });
  const seps = [0, 1, 2, 3, 4, 5].map((i) => { const q = mesh(sep, gm, top); q.rotation.y = i * 1.047 + 0.15 * Math.sin(i * 7); return q; }); loft([[0, 0, 0, 0.06, 0.06], [0.01, 0.16, 0, 0.042, 0.042], [0.05, 0.34, 0.02, 0.04, 0.04], [0.07, 0.4, 0.02, 0.05, 0.05]], gm, top, { n: 20, m: 14 });
  let I, H, F = [], nH = 0; if (threads) {
    const R = rng(77), tg = new THREE.CylinderGeometry(0.35, 1, 1, 3, 4, true).translate(0, 0.5, 0), p = tg.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setX(i, p.getX(i) * 0.0045 + 0.03 * y * y); p.setZ(i, p.getZ(i) * 0.0045); } tg.computeVertexNormals();
    I = new THREE.InstancedMesh(tg, std("#ffffff", { roughness: 0.8, emissive: "#8c887c", emissiveIntensity: 0.12 }), threads); H = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.0115, 1), std("#ffffff", { roughness: 0.8 }), Math.ceil(threads * 0.24)); I.frustumCulled = H.frustumCulled = false; I.castShadow = I.receiveShadow = H.receiveShadow = true; g.add(I, H);
    for (let k = 0; k < threads; k++) {
      const s = R(), i = s < 0.55 ? 0 : s < 0.83 ? 1 : 2, rr = Math.sqrt(R()), aa = R() * 6.283, n = SP[i], e1 = V(0, 1, 0).cross(n).normalize(), e2 = n.clone().cross(e1), wob = 1 + 0.25 * Math.sin(aa * 3 + i) + 0.12 * Math.sin(aa * 7), rad = rr * [0.68, 0.5, 0.36][i] * wob, d = n.clone().addScaledVector(e1, rad * Math.cos(aa)).addScaledVector(e2, rad * Math.sin(aa)).normalize(), th = Math.acos(clamp((d.y + 1) / 2) * 2 - 1), a = Math.atan2(d.z, d.x), long = R() < 0.2;
      const N = d.clone().add(V((R() - 0.5) * 0.9, (R() - 0.5) * 0.9 + 0.12, (R() - 0.5) * 0.9)).normalize(); F.push({ a: V(...tom(th, a, 0)), b: V(...tom(th, a, 1)), q: new THREE.Quaternion().setFromUnitVectors(UP, N).multiply(new THREE.Quaternion().setFromAxisAngle(UP, R() * 6.28)), N, l: (long ? 0.13 + 0.12 * R() : 0.05 + 0.06 * R()) * (1.1 - 0.5 * rr), long, r: rr, s: [0, 0.12, 0.2][i] });
      I.setColorAt(k, cc(long ? "#d8d6cc" : ["#f4f3ee", "#dfe0d8", "#b9c2b0"][k % 3])); if (long && nH < H.count) { F[k].h = nH; H.setColorAt(nH++, cc(["#1d211e", "#2c322b", "#3a4038"][nH % 3])); }
    }
  }
  const c0 = cc("#3f7d2a"), c1 = cc("#5b4526"); let last = null;
  return { g, set(d, m = d) { // d: how soft and flat, m: how much mould
    u.uG.value = m; mat.roughness = lerp(0.2, 0.6, d); mat.clearcoat = lerp(0.8, 0.25, d); gm.color.copy(c0).lerp(c1, clamp(d * 1.8)); const key = d.toFixed(4) + m.toFixed(4); if (key === last) return; last = key;
    const P = G0.attributes.position, N = G0.attributes.normal, e = d; for (let i = 0; i < A.length; i++) { P.array[i] = lerp(A[i], B[i], e); N.array[i] = flip * lerp(NAr[i], NB[i], e); } P.needsUpdate = N.needsUpdate = true; top.position.y = lerp(tom(0, 0, 0)[1], tom(0, 0, 1)[1], e) - 0.02; top.position.x = 0; seps.forEach((q, i) => { q.rotation.z = -0.35 * d * (1 + 0.5 * Math.sin(i * 3)); q.scale.set(1 - 0.25 * d, 1, 1 - 0.5 * d); });
    if (I) { I.visible = H.visible = m > 0.05; F.forEach((f, k) => { const w = smooth(0, 1, (m * 1.55 - 0.18 - f.s - f.r * 0.95) / 0.35), l = Math.max(1e-4, f.l * w); P3.copy(f.a).lerp(f.b, e); const fw = Math.max(1e-4, Math.min(1, w * 3)); M4.compose(P3, f.q, S3.set(fw, l, fw)); I.setMatrixAt(k, M4); if (f.h == null) return; const hs = w * smooth(0.5, 0.9, w); P3.addScaledVector(f.N, l); S3.set(0.03, 0, 0).applyQuaternion(f.q); P3.add(S3); M4.compose(P3, QI, S3.setScalar(Math.max(0.0001, hs))); H.setMatrixAt(f.h, M4); }); H.count = nH; I.instanceMatrix.needsUpdate = H.instanceMatrix.needsUpdate = true; }
  } };
}
/** a mould thread with its dark head, base at 0, height about 1 */
function stalks(parent, list, R) {
  const wm = new THREE.MeshPhysicalMaterial({ color: "#f3f1e8", roughness: 0.35, clearcoat: 0.3, transparent: true, opacity: 0.86, emissive: "#b8b2a0", emissiveIntensity: 0.12 }), hm = real("s773Head", "#33372f", { roughness: 0.75 }), out = [];
  for (let v = 0; v < 5; v++) {
    const cv = new THREE.CatmullRomCurve3([0, 1, 2, 3, 4].map((i) => V(0.05 * i * Math.sin(v * 2 + i * 0.7), i / 4, 0.05 * i * Math.cos(v * 3 + i * 0.9)))), mine = list.filter((_, i) => i % 5 === v), I = new THREE.InstancedMesh(new THREE.TubeGeometry(cv, 12, 0.013, 6), wm, mine.length), H = new THREE.InstancedMesh(sphere(0.075, 16, 11), hm, mine.length), tip = cv.getPoint(1); I.castShadow = H.castShadow = H.receiveShadow = true; I.frustumCulled = H.frustumCulled = false; parent.add(I, H); out.push({ I, H, mine, tip });
    mine.forEach((s) => { s.ry = R() * 6.28; s.t = R(); s.hs = 0.7 + R() * 0.7; });
  }
  return (p) => out.forEach(({ I, H, mine, tip }) => { mine.forEach((s, i) => { const w = Math.max(0.001, seg(p, s.t * 0.5, s.t * 0.5 + 0.5)); QT.setFromEuler(E.set(s.tx || 0, s.ry, s.tz || 0)); M4.compose(P3.set(s.x, s.y, s.z), QT, S3.set(s.h, s.h * w, s.h)); I.setMatrixAt(i, M4); S3.copy(tip).multiplyScalar(s.h); S3.y *= w; S3.applyQuaternion(QT); P3.add(S3); const k = s.hs * Math.max(0.001, smooth(0.6, 1, w)) * Math.min(1, s.h * 1.2); M4.compose(P3, QT, S3.setScalar(k)); H.setMatrixAt(i, M4); }); I.instanceMatrix.needsUpdate = H.instanceMatrix.needsUpdate = true; });
}

export default {
  id: "s7-7-3", book: "s7", sec: "7.3", poster: 1, title: { en: "What happens to an old tomato?", vi: "Quả cà chua để lâu sẽ ra sao?" },
  scenes: [
    { name: "Question", dur: 8, vi: "Quả cà chua tươi để trên bàn bếp. Ba tuần sau nó sẽ thế nào?", caps: [[0.8, 8, "Fresh tomato. What happens in <b>three weeks</b>?"]], cam: [[0, [-1.9, 2.5, 6.6], [0, 0.85, 0]], [8, [0.4, 2.0, 6.0], [0, 0.85, 0]]] },
    { name: "Decay", dur: 15, stack: true, vi: "Tua nhanh ba tuần (số ngày là ví dụ). Mốc (mould) mọc lên, quả cà chua bị phân hủy (decay): nâu, mềm và xẹp xuống.", caps: [[4.6, 15, "<b class='lo'>Mould</b> grows."], [7.0, 15, "The tomato <b class='hi'>decays</b>: brown and soft."]], cam: [[0, [0.4, 2.0, 6.0], [0, 0.85, 0]], [6, [0.7, 2.2, 5.4], [0, 0.8, 0]], [15, [1.1, 2.1, 4.7], [0.05, 0.7, 0]]] },
    { name: "Threads", dur: 12, stack: true, vi: "Phóng to mốc: rất nhiều sợi nhỏ. Các đầu đen chứa bào tử (spores). Mốc là nấm cực nhỏ (microscopic fungi).", caps: [[0.8, 12, "Zoom in: tiny <b>threads</b>."], [5.0, 12, "Mould is a microscopic <b>fungus</b>."]], cam: [[0, [0.6, 2.4, 6.4], [0, 0.7, 0]], [7, [-0.4, 1.15, 4.3], [0, 0.85, 0]], [12, [-0.8, 1.0, 3.9], [0, 0.85, 0]]] },
    { name: "Feeding", dur: 16, stack: true, flow: true, vi: "Bên dưới vỏ: sợi nấm len giữa các tế bào và ăn chúng. Tế bào bị phá vỡ nên quả mềm và nâu. Nấm mốc là sinh vật phân giải (decomposer).", caps: [[0.8, 7.6, "Under the skin: threads <b>feed</b>."], [8.0, 16, "Cells break down."], [10.6, 16, "Mould is a <b class='lo'>decomposer</b>."]], cam: [[0, [-0.8, 1.1, 9.2], [0, 0.25, 0]], [6, [0.3, 0.3, 7.7], [0, 0.0, 0]], [16, [0.9, 0.1, 7.2], [0.1, -0.05, 0]]] },
    { name: "Leaf", dur: 10, vi: "Lá rụng do cây tạo ra nên là chất hữu cơ (organic matter): nó cũng bị phân hủy, chỉ còn lại gân lá.", caps: [[0.8, 10, "Dead leaves are <b>organic matter</b>: they decay too."]], cam: [[0, [-1.0, 5.0, 3.6], [0, 0, 0.15]], [10, [0.5, 4.3, 3.0], [0, 0, 0.15]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, vi: "Hai “quả cà chua” sau ba tuần. Một quả bằng nhựa. Quả nào?", caps: [[0.6, 10, "Three weeks later."], [2.6, 10, "Which one is <b>plastic</b>?"], [10.5, 14, "<b class='big'>B!</b>"], [11.2, 14, "Decomposers can't feed on it."]], cam: [[0, [-0.6, 2.8, 8.2], [0, 0.75, 0]], [10, [0.6, 2.6, 7.7], [0, 0.75, 0]], [12.6, [1.9, 2.0, 5.6], [1.15, 0.8, 0]]] }
  ],
  async build(S) {
    const { scene } = S, R = rng(12), hq = S.hq !== false;
    // kitchen: table, plates, tomatoes
    const kt = new THREE.Group(); scene.add(kt); kt.add(bench(15, 7, "#a87a50")); const pw = new THREE.MeshPhysicalMaterial({ color: "#f4f5f3", roughness: 0.18, clearcoat: 0.7 });
    const plate = () => { const g = new THREE.Group(); kt.add(g); lat([[0.001, 0.07], [0.75, 0.07], [1.0, 0.1], [1.75, 0.24], [1.78, 0.27], [1.72, 0.28], [1.05, 0.155], [0.8, 0.125], [0.001, 0.125]], pw, g).material.side = THREE.DoubleSide; const r = mesh(new THREE.TorusGeometry(1.64, 0.012, 8, 90), std("#3f6fa8"), g, 0, 0.262, 0); r.rotation.x = Math.PI / 2; r.scale.z = 0.5; r.castShadow = false; return g; }, pl = [plate(), plate()];
    const T = [tomato(kt, hq ? 4400 : 2200), tomato(kt, 0)]; const pud = grid(60, 6, (u, v) => { const a = -u * 6.2832, r = v * (1.05 + 0.16 * Math.sin(a * 3 + 1) + 0.09 * Math.sin(a * 5)); return [Math.cos(a) * r, 0.02 * (1 - v * v * v), Math.sin(a) * r]; }), juice = mesh(pud, wet("#8e3d14", { transparent: true, opacity: 0.72, side: THREE.DoubleSide }), kt); juice.castShadow = false;
    // the wood of threads
    const wood = new THREE.Group(); scene.add(wood); const gh = (x, z) => 0.10 * Math.sin(x * 1.3 + 0.5) + 0.09 * Math.cos(z * 1.7 + x * 0.6) + 0.05 * Math.sin(x * 3.1 + z * 2.3); const wg = mesh(grid(80, 70, (u, v) => { const x = lerp(-7, 7, v), z = lerp(-8, 4, u); return [x, gh(x, z), z]; }), real("s773Rot", "#8e4a2e", { roughness: 0.75, clearcoat: 0.25, side: THREE.DoubleSide }), wood); wg.castShadow = false;
    const list = []; for (let i = 0; i < (hq ? 420 : 230); i++) { const z = 2.0 - Math.pow(R(), 0.8) * 8.5, x = (R() - 0.5) * (6.5 - z * 0.9); if (z > 0.9 && Math.abs(x) < 1.1) continue; list.push({ x, z, y: gh(x, z) - 0.02, h: 0.7 + R() * 1.0, tx: (R() - 0.5) * 0.4, tz: (R() - 0.5) * 0.4 }); } const growWood = stalks(wood, list, rng(3));
    const wm = new THREE.MeshPhysicalMaterial({ color: "#f1ede0", roughness: 0.4, transparent: true, opacity: 0.8, emissive: "#a8a08c", emissiveIntensity: 0.1 }); for (let i = 0; i < 80; i++) { let x = (R() - 0.5) * 8, z = 2.2 - R() * 6, a = R() * 6.28; const P = []; for (let j = 0; j < 7; j++) { P.push(V(x, gh(x, z) + 0.02 + 0.09 * R(), z)); x += Math.cos(a) * 0.35; z += Math.sin(a) * 0.35; a += (R() - 0.5) * 1.3; } const o = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 30, 0.009 + 0.008 * R(), 6), wm, wood); o.castShadow = false; }
    // under the skin: cells and threads between them
    const cut = new THREE.Group(); scene.add(cut); const cellsL = []; for (let l = 0; l < 3; l++) for (let j = 0; j < 5; j++) for (let i = 0; i < 9; i++) cellsL.push({ p: V((i - 4) * 1.02 + (j % 2) * 0.5 - 0.25 + (R() - 0.5) * 0.16, 1.0 - j * 0.86 + (R() - 0.5) * 0.14, -l * 0.86 - 0.1 + (R() - 0.5) * 0.15), s: V(0.50 + R() * 0.07, 0.42 + R() * 0.07, 0.46), r: R() * 0.5 - 0.25, l });
    const cg = sphere(1, 26, 18), cp = cg.attributes.position; for (let i = 0; i < cp.count; i++) { const x = cp.getX(i), y = cp.getY(i), z = cp.getZ(i), m = 1 / Math.pow(Math.abs(x) ** 3.2 + Math.abs(y) ** 3.2 + Math.abs(z) ** 3.2, 1 / 3.2); cp.setXYZ(i, x * m, y * m, z * m); } cg.computeVertexNormals();
    const front = cellsL.filter((c) => c.l === 0), back = cellsL.filter((c) => c.l > 0), mkC = (L, op) => { const I = new THREE.InstancedMesh(cg, new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.34, clearcoat: 0.35, transparent: op < 1, opacity: op, depthWrite: op >= 1 }), L.length), N = new THREE.InstancedMesh(sphere(0.095, 16, 12), std("#7c2a18"), L.length); I.renderOrder = op < 1 ? 5 : 0; N.renderOrder = 1; I.receiveShadow = true; I.frustumCulled = N.frustumCulled = false; cut.add(I, N); return { I, N, L }; }, CL = [mkC(back, 1), mkC(front, 0.62)];
    const skin = mesh(grid(70, 10, (u, v) => { const x = lerp(-6, 6, u), a = v * 6.2832; return [x, 1.62 + 0.05 * Math.sin(x * 1.4) + 0.14 * Math.sin(a), -0.9 + 1.35 * Math.cos(a)]; }), real("s773Peel", "#a02a16", { roughness: 0.3, clearcoat: 0.6, side: THREE.DoubleSide }), cut); skin.receiveShadow = true;
    const sl = []; for (let i = 0; i < 46; i++) sl.push({ x: (R() - 0.5) * 9, y: 1.72, z: -1.5 + R() * 1.5, h: 0.55 + R() * 0.45, tx: (R() - 0.5) * 0.4, tz: (R() - 0.5) * 0.4 }); const growCut = stalks(cut, sl, rng(6)); growCut(1);
    const hm = new THREE.MeshPhysicalMaterial({ color: "#fbf7ea", roughness: 0.35, clearcoat: 0.4, emissive: "#d8cfb4", emissiveIntensity: 0.28 }), hy = []; const path = (P, r, t0, t1) => { const cv = new THREE.CatmullRomCurve3(P.map((p) => V(...p))), o = mesh(new THREE.TubeGeometry(cv, 90, r, 9), hm, cut), tip = mesh(sphere(r, 12, 10), hm, cut); hy.push({ cv, o, tip, t0, t1, n: o.geometry.index.count }); };
    const mains = []; for (let i = 0; i < 7; i++) { // main threads wander down through the gaps, then branch
      const P = [[-3.9 + i * 1.28 + (R() - 0.5) * 0.5, 1.75, 0.15]]; let y = 1.42, X = P[0][0], dx = (R() - 0.5) * 0.3; for (let j = 0; j < 9; j++) { P.push([X, y, 0.36 + 0.10 * Math.sin(j * 1.7 + i * 2)]); y -= 0.30 + 0.24 * R(); dx = 0.45 * dx + (R() - 0.5) * 0.55; X += dx; } const t0 = 0.05 + 0.16 * R(); mains.push(hy.length); path(P, 0.036, t0, t0 + 0.72);
      for (let q = 0; q < 5; q++) { const j = 1 + q + (R() < 0.5 ? 1 : 0), b = P[j + 1], d = R() < 0.5 ? 1 : -1, sl = -0.75 + R(), Q = [b], m1 = 3 + Math.floor(R() * 3); for (let m = 1; m <= m1; m++) Q.push([b[0] + d * m * 0.27, b[1] + sl * m * 0.24 + (R() - 0.5) * 0.14, b[2] + 0.05 * Math.sin(m * 3 + q)]); path(Q, 0.018 + 0.009 * R(), t0 + 0.72 * j / 9 + 0.06, t0 + 0.72 * j / 9 + 0.2 + 0.06 * m1); }
    }
    cellsL.forEach((c) => { c.t = 9; hy.forEach((h) => { for (let m = 0; m <= 10; m++) { const d = h.cv.getPoint(m / 10).distanceTo(c.p); c.t = Math.min(c.t, lerp(h.t0, h.t1, m / 10) + 0.14 * d); } }); });
    const cr = [cc("#e2502c"), cc("#d9402a"), cc("#ea6a34")], cb = [cc("#6b3f22"), cc("#7a4a2a"), cc("#5a341e")], ct = new THREE.Color(), poseCut = (p) => {
      CL.forEach(({ I, N, L }) => { L.forEach((c, i) => { const w = smooth(0, 0.34, p - c.t - 0.02), k = 1 - 0.3 * w; QT.setFromEuler(E.set(0.35 * w * Math.sin(i), 0, c.r * (0.4 + 2 * w))); P3.copy(c.p); P3.y -= 0.12 * w; M4.compose(P3, QT, S3.set(c.s.x * k * (1 + 0.06 * w), c.s.y * k * (1 - 0.22 * w), c.s.z * k)); I.setMatrixAt(i, M4); I.setColorAt(i, ct.copy(cr[i % 3]).lerp(cb[i % 3], w).multiplyScalar(c.l ? 0.62 : 1)); M4.compose(P3.set(c.p.x + 0.14, c.p.y - 0.08 - 0.12 * w, c.p.z + 0.06), QT, S3.setScalar(Math.max(0.001, 1 - w))); N.setMatrixAt(i, M4); }); I.instanceMatrix.needsUpdate = I.instanceColor.needsUpdate = N.instanceMatrix.needsUpdate = true; });
      hy.forEach((h) => { const q = clamp((p - h.t0) / (h.t1 - h.t0)); h.o.visible = h.tip.visible = q > 0.005; h.o.geometry.setDrawRange(0, Math.floor(90 * q) * h.n / 90); h.tip.position.copy(h.cv.getPointAt(Math.max(0, Math.floor(90 * q) / 90))); });
    };
    // forest floor with a leaf
    const fl = new THREE.Group(); scene.add(fl); const so = mesh(grid(90, 120, (u, v) => { const x = lerp(-9, 9, v), z = lerp(-7, 5, u); return [x, -0.10 + 0.05 * Math.sin(x * 1.7 + z) + 0.04 * Math.sin(z * 2.6 - x), z]; }), real("s773Soil", "#4e382a", { roughness: 1, side: THREE.DoubleSide }), fl); so.castShadow = false;
    const { leaf, uL } = decayLeaf(fl); leaf.rotation.y = 0.35;
    const n = 70, LI = new THREE.InstancedMesh(leafG(24, 8, 2.4), std("#ffffff", { roughness: 0.8, side: THREE.DoubleSide }), n); LI.castShadow = LI.receiveShadow = true; LI.frustumCulled = false; for (let i = 0; i < n; i++) { let x, z; do { x = (R() - 0.5) * 13; z = -5.5 + R() * 8.5; } while (Math.hypot(x / 2.3, z / 1.45) < 1.05); M4.compose(P3.set(x, -0.06 + R() * 0.07, z), QT.setFromEuler(E.set((R() - 0.5) * 0.4, R() * 6.28, (R() - 0.5) * 0.4)), S3.setScalar(0.45 + R() * 0.3)); LI.setMatrixAt(i, M4); LI.setColorAt(i, cc(["#8a5327", "#6d4022", "#a8703a", "#5c3a22", "#94602f"][i % 5])); } fl.add(LI);
    // light, words, backgrounds
    const day = liveCard(S, 1.35, 0.46), cA = label("A", { w: 0.62, h: 0.56 }), cB = label("B", { w: 0.62, h: 0.56 }); kt.add(cA, cB); cA.position.set(-1.75, 0.3, 2.1); cB.position.set(1.75, 0.3, 2.1); cA.rotation.x = cB.rotation.x = -0.35; const tT = tag("thread", scene, { h: 0.07 }), tC = tag("cell", scene, { h: 0.07 });
    const room = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#d9cdb8"); l.addColorStop(1, "#a68c6c"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(16px)"; c.fillStyle = "#fbfdff"; c.fillRect(80, -30, 330, 300); c.fillStyle = "#a9c79a"; c.fillRect(100, 150, 290, 100); c.fillStyle = "#e9e1d2"; c.fillRect(236, -30, 16, 300); c.fillStyle = "#7c5c40"; c.fillRect(560, 70, 340, 22); ["#b8503c", "#4f7d86", "#d9a83c", "#5f7f4a"].forEach((q, i) => { c.fillStyle = q; c.fillRect(585 + i * 75, 5 + (i % 2) * 14, 50, 66); }); });
    const dark = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#37444a"); l.addColorStop(0.55, "#5a4a40"); l.addColorStop(1, "#3a2018"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(10px)"; const q = rng(9); for (let i = 0; i < 60; i++) { c.fillStyle = i % 3 ? "rgba(230,225,210,.10)" : "rgba(20,20,20,.25)"; c.beginPath(); c.arc(q() * 960, q() * 330, 8 + q() * 16, 0, 7); c.fill(); } });
    return function frame(k, t) {
      const kit = k < 2 || k === 5; kt.visible = kit; wood.visible = k === 2; cut.visible = k === 3; fl.visible = k === 4; scene.background = kit ? room : dark; day.hide(); tT.g.visible = tC.g.visible = false; cA.visible = cB.visible = k === 5 && t < 10.3;
      S.key.position.set(k === 2 ? 4 : k === 3 ? 3 : k === 4 ? -5 : -5, k === 2 ? 7 : 8, k === 2 ? -2 : k === 3 ? 9 : 5); S.key.intensity = k === 3 ? 2.2 : 2.7; S.hemi.intensity = k === 2 ? 0.7 : k === 3 ? 0.8 : 0.6; S.rim.intensity = k === 2 ? 2.4 : 1.0; S.fill.intensity = k === 2 ? 1.0 : 0.7; scene.environmentIntensity = 0.6;
      if (kit) {
        const two = k === 5, D = k === 0 ? 0 : two ? 21 : 21 * smooth(0, 1, (t - 1.4) / 11), d = smooth(5, 21, D), m = clamp((D - 3.5) / 17.5); T[1].g.visible = pl[1].visible = two; const s = two ? 0.95 : 1.08; pl.forEach((p, i) => { p.position.set(two ? (i ? 1.95 : -1.95) : 0, 0, 0); p.scale.setScalar(two ? 0.95 : 1); }); T.forEach((q, i) => { q.g.scale.setScalar(s); q.g.position.set(two ? (i ? 1.95 : -1.95) : 0, (two ? 0.115 : 0.12) - YB * s, 0); q.g.rotation.y = two && i ? 0.5 : 0; });
        T[0].set(d, m); if (two) T[1].set(0, 0); juice.visible = d > 0.05; juice.scale.set(s * (0.7 + 0.42 * d), 1, s * (0.7 + 0.42 * d)); juice.position.set(two ? -1.95 : 0, two ? 0.12 : 0.128, 0.08);
        if (k === 1 && t > 1.2 && t < 13) { const c = Math.cos(D * 6.2832), w = 1 - Math.abs(2 * clamp((t - 1.2) / 11.8) - 1); void w; const night = 0.22 * (0.5 - 0.5 * c); S.key.intensity *= 1 - night; S.key.position.x = -5 + 1.5 * Math.sin(D * 6.2832); }
        S.camera.updateMatrixWorld(); if (!two) day.at(V(0.72, 0.76, 0.5).unproject(S.camera).sub(S.camera.position).normalize().multiplyScalar(6).add(S.camera.position), "Day " + Math.round(D), k ? 1 : seg(t, 1.4, 2.2));
      } else if (k === 2) growWood(clamp((t + 1.5) / 6.5));
      else if (k === 3) { poseCut(clamp((t - 1.2) / 12.6) * 1.35); const a = seg(t, 2.6, 3.4) * (1 - seg(t, 7.2, 7.8)); tT.show(S.camera, a, hy[mains[2]].cv.getPoint(0.13), V(-2.35, 1.28, 0.6)); tC.show(S.camera, a, front[15].p.clone().setZ(0.4), V(2.75, 1.28, 0.6)); }
      else uL.uL.value = smooth(0, 1, (t - 1.4) / 7);
    };
  }
};
