// Film "How did this boulder get here?" - Science 8, topic 5.4 Climate and ice ages (s8-5-4).
import { THREE, V, clamp, lerp, seg, lin, smooth, rng, mesh, sphere, cyl, std, real, LOOKS, bench, studio, dots } from "./core.js";
import { SKYNOISE, makeEarth, makeStars } from "./eclipse.js";
import { conifer } from "./watercycle.js";

const END = `\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n`, M4 = new THREE.Matrix4(), QQ = new THREE.Quaternion(), EE = new THREE.Euler();
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return lerp(lerp(hash(i, j), hash(i + 1, j), u), lerp(hash(i, j + 1), hash(i + 1, j + 1), u), v); };
const fbm = (x, y, n = 4) => { let a = 0.5, s = 0; for (let k = 0; k < n; k++) { s += a * noise(x, y); x = x * 2.03 + 3.1; y = y * 2.03 + 1.7; a *= 0.5; } return s; };
const ridge = (x, y) => { let a = 0.55, s = 0, w = 1; for (let k = 0; k < 6; k++) { let n = 1 - Math.abs(2 * noise(x, y) - 1); n *= n; s += a * n * w; w = clamp(n * 1.6); x = x * 2.05 + 5.3; y = y * 2.05 + 2.9; a *= 0.45; } return s; };

// ------------------------------------------------------------------ a valley shaped like a U
const mid = (z) => 1.3 * Math.sin(z * 0.17 - 0.2) * smooth(2, -6, z), floorY = (z) => 0.045 * Math.pow(Math.max(0, 3 - z), 1.22);
function valleyY(x, z) {
  const w = Math.abs(x - mid(z)), e = smooth(1.7, 9.5, w + 0.5 * (fbm(z * 0.35 + 5, x > 0 ? 3 : 9) - 0.45)), back = smooth(-19, -31, z);
  return floorY(z) + 0.10 * (fbm(x * 0.9 + 4, z * 0.9) - 0.45) + e * (4.2 + 5.2 * ridge(x * 0.17 + 1.3, z * 0.17 + 4.1)) + 0.35 * e * (1 - e) * 4 * (fbm(x * 1.3, z * 1.3 + 8) - 0.45) + back * (3.0 + 6.5 * ridge(x * 0.16 + 7, z * 0.16));
}
LOOKS.s854_land = "float n = fbm(q * 2.2), f = vn(q * 24.), g = vn(q * 70.); hgt = .035 * n + .010 * f + .003 * g; tint = vec3(.74 + .42 * n) * (.86 + .22 * f) * (.93 + .14 * g);";
LOOKS.s854_rock = "float n = fbm(q * 3.), s = vn(q * 46.), g = vn(q * 90. + 5.), m = fbm(q * 5. + 9.); hgt = .05 * n + .012 * s; tint = vec3(.70 + .55 * n) * (.78 + .36 * s); tint = mix(tint, vec3(.25), smoothstep(.72, .86, g) * .55); tint = mix(tint, vec3(.80, .84, .42), smoothstep(.56, .68, m) * .45);";
LOOKS.s854_ice = "vec3 p = q; float bow = .10 * p.x * p.x, c = p.z + bow, n = fbm(vec3(p.x * .8, 0., c * .8)); float cr = abs(vn(vec3(p.x * .55 + 3., 0., c * 3.4)) - .5) * 2.; float gap = smoothstep(.17, .02, cr) * smoothstep(.35, .55, n + .06), f = vn(p * vec3(20., 20., 26.)); hgt = -.09 * gap + .02 * f + .05 * n; float str = .5 + .5 * sin(c * 9. + 2. * n); tint = mix(vec3(.80, .92, 1.0), vec3(1.05, 1.06, 1.06), n * 1.5) * (.92 + .12 * f) * (.95 + .07 * str); tint = mix(tint, vec3(.10, .42, .62), gap * .85); float mo = smoothstep(.26, .10, abs(p.x + 1.15 + .3 * sin(p.z * .4))) + smoothstep(.20, .06, abs(p.x - 1.5 - .25 * sin(p.z * .33))); tint = mix(tint, vec3(.34, .32, .30), clamp(mo, 0., 1.) * smoothstep(.35, .6, vn(p * 9.)) * .8);";
LOOKS.s854_peb = "float n = fbm(q * 5.), s = vn(q * 60.), g = vn(q * 90. + 5.), v = abs(vn(q * 5. + 3.) - .5); hgt = .006 * n + .002 * s; tint = vec3(.78 + .4 * n) * (.86 + .24 * s) * mix(1., .55, smoothstep(.72, .86, g)); tint = mix(tint, vec3(1.5), smoothstep(.035, .012, v) * .6);";
const BIG = [[0.35, 0.92, 0.2, 0.74], [-0.9, 0.3, 0.35, 0.86], [0.95, 0.15, 0.3, 0.92], [0.1, 0.25, 0.97, 0.8], [-0.3, -0.05, -0.95, 0.9], [0.62, 0.7, -0.35, 0.86], [-0.55, 0.8, -0.2, 0.84], [0, -1, 0, 0.7], [-0.6, -0.4, 0.7, 0.95], [0.66, -0.3, 0.68, 0.93], [-0.35, 0.62, 0.72, 0.87]];
/** an angular rock: a ball cut by planes, then roughened */
function rock(r, seed, cut = true) {
  const G = sphere(1, 80, 56), p = G.attributes.position; for (let i = 0; i < p.count; i++) { const d = V(p.getX(i), p.getY(i), p.getZ(i)).normalize(); let s = 0; if (cut) for (const [a, b, c, h] of BIG) { const L = Math.hypot(a, b, c), k = (d.x * a + d.y * b + d.z * c) / L; if (k > 0) s += Math.pow(k / h, 14); } s = cut ? Math.pow(s + 0.25, -1 / 14) : 1;
    s *= 1 + (cut ? 0.10 : 0.34) * (fbm(d.x * (cut ? 2.5 : 0.9) + seed + 7, d.y * (cut ? 2.5 : 0.9) + d.z * (cut ? 1.9 : 0.9) + 7, cut ? 4 : 2) - 0.45) + (cut ? 0.05 : 0) * (noise(d.x * 9 + seed + 20, d.y * 9 + d.z * 8 + 20) - 0.5); d.multiplyScalar(s * r); p.setXYZ(i, d.x * 1.15, d.y * 0.92, d.z); } G.computeVertexNormals(); return G;
}
function valley(S, scene) {
  const g = new THREE.Group(), hq = S.hq, NX = hq ? 230 : 150, NZ = hq ? 190 : 120, P = [], C = [], D = [], I = [], cc = (h) => new THREE.Color(h), GR = cc("#5d7a33"), GD = cc("#48642a"), RO = cc("#7d766d"), RD = cc("#57524d"), SN = cc("#f3f7fb"), SH = cc("#dfe9f2"), a = cc("#fff"), b = cc("#fff"); scene.add(g);
  for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) { const s = i / NX * 2 - 1, x = 9 * s + 13 * s * s * s, z = 9.5 - 43.5 * Math.pow(j / NZ, 1.35), h = valleyY(x, z), e = 0.05, sl = Math.hypot(valleyY(x + e, z) - valleyY(x - e, z), valleyY(x, z + e) - valleyY(x, z - e)) / (2 * e), n = fbm(x * 1.4 + 3, z * 1.4); P.push(x, h, z);
    a.copy(GR).lerp(GD, clamp(n * 2.2 - 0.5)).lerp(n > 0.47 ? RO : RD, smooth(0.75, 1.3, sl + 0.9 * (n - 0.45) + 0.6 * smooth(2.2, 4.5, h))).lerp(SN, smooth(5.2, 6.2, h + 1.6 * (n - 0.45) - 0.3 * sl)); C.push(a.r, a.g, a.b); b.copy(SN).lerp(SH, clamp(n * 2 - 0.5)).lerp(n > 0.47 ? RO : RD, smooth(1.35, 1.9, sl + 1.4 * (n - 0.45))); D.push(b.r, b.g, b.b); }
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const q = j * (NX + 1) + i; I.push(q, q + 1, q + NX + 2, q, q + NX + 2, q + NX + 1); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); G.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); G.setAttribute("aCold", new THREE.Float32BufferAttribute(D, 3)); G.setIndex(I); G.computeVertexNormals();
  const cold = { value: 0 }, m = real("s854_land", "#ffffff", { vertexColors: true, roughness: 0.95 }), ob = m.onBeforeCompile; m.onBeforeCompile = (s) => { ob(s); s.uniforms.uCold = cold; s.vertexShader = "attribute vec3 aCold; uniform float uCold;\n" + s.vertexShader.replace("#include <color_vertex>", "#include <color_vertex>\n vColor.rgb = mix(vColor.rgb, aCold, uCold);"); }; m.customProgramCacheKey = () => "s854-land"; mesh(G, m, g);
  // the glacier: its surface is worked out again for every moment
  const GX = 64, GZ = hq ? 150 : 100, ice = new THREE.PlaneGeometry(1, 1, GX, GZ), im = real("s854_ice", "#eef6fb", { roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4 }), mv = { value: 0 }, oi = im.onBeforeCompile; im.onBeforeCompile = (s) => { oi(s); s.uniforms.uMv = mv; s.fragmentShader = "uniform float uMv;\n" + s.fragmentShader.replace("vec3 q = vRest,", "vec3 q = vRest - vec3(0., 0., uMv),"); }; im.customProgramCacheKey = () => "s854-ice"; const im1 = mesh(ice, im, g); im1.frustumCulled = false;
  const top = (x, z, end, thick) => { const u = x - mid(z), e = end - 0.10 * u * u - 0.35 * Math.sin(x * 1.3 + 1), L = clamp((e - z) / 3.4); return floorY(z) - 0.12 + thick * Math.pow(L, 0.42) * (1 - 0.022 * u * u); };
  const setIce = (end, move, thick = 1.7) => { im1.visible = end > -26; if (!im1.visible) return; mv.value = move; const p = ice.attributes.position; let n = 0; for (let j = 0; j <= GZ; j++) { const v = j / GZ, z = lerp(-33, end + 0.5, 1 - Math.pow(1 - v, 1.8)); for (let i = 0; i <= GX; i++) { const s = i / GX * 2 - 1, x = mid(z) + 6.2 * s, zz = z - move, c = zz + 0.1 * x * x, cr = Math.max(0, 1 - Math.abs(noise(x * 0.55 + 13, c * 1.7 + 100) - 0.5) * 9); let y = top(x, z, end, thick); y += (0.13 * (fbm(x * 1.6 + 9, zz * 1.6 + 90) - 0.45) - 0.12 * cr) * clamp((end - z) / 1.2); p.setXYZ(n++, x, y, z); } } p.needsUpdate = true; ice.computeVertexNormals(); };
  // trees that only grow when it is warm
  const q = rng(17), T = []; for (let k = 0; k < 9000 && T.length < (hq ? 520 : 280); k++) { const x = -9 + 18 * q(), z = 4.4 - 24 * q(), w = Math.abs(x - mid(z)); if (w < 1.9 || (z > 1 && w < 2.5) || noise(x * 0.7 + 4, z * 0.7) < 0.36) continue; const h = valleyY(x, z); if (h - floorY(z) > 3.1) continue; T.push([V(x, h - 0.03, z), 0.62 + 0.5 * q(), q() * 6.28]); }
  const tr = new THREE.InstancedMesh(conifer(), real("watercycle_leaf", "#ffffff", { vertexColors: true, roughness: 0.85 }), T.length); tr.castShadow = tr.receiveShadow = true; tr.frustumCulled = false; g.add(tr); const setTrees = (p) => { tr.visible = p > 0.01; if (!tr.visible) return; T.forEach(([v, s, a], k) => { const f = s * smooth(0, 1, clamp(p * 2 - k / T.length)); QQ.setFromEuler(EE.set(0, a, 0)); M4.compose(v, QQ, V(f, f, f)); tr.setMatrixAt(k, M4); }); tr.instanceMatrix.needsUpdate = true; };
  // rocks: the big boulder and smaller ones that travel with it
  const rm = real("s854_rock", "#a9a39a", { roughness: 0.92 }), R = [[0.35, 1.7, 0.78, 1], [-1.05, 0.6, 0.27, 2], [1.35, 0.7, 0.2, 3], [-0.75, 2.7, 0.17, 4], [1.5, 2.2, 0.3, 5], [-1.75, 1.9, 0.2, 6]].map(([x, z, r, s]) => { const o = mesh(rock(r, s), rm, g); o.rotation.y = s * 1.1; return { o, x, z, r }; });
  const setRocks = (back, end, thick = 1.7) => R.forEach((k) => { const z = k.z - back, gr = valleyY(k.x, z), t = top(k.x, z, end, thick); k.o.position.set(k.x + mid(z) - mid(k.z), Math.max(gr + k.r * 0.55, t > gr ? t + k.r * 0.42 : -9), z); });
  return { g, cold, setIce, setTrees, setRocks, R };
}

// ------------------------------------------------------------------ an ice block with stones in it, on a plate
function kitchen(scene) {
  const g = new THREE.Group(); scene.add(g); g.add(bench(16, 9, "#8a6340")); const pl = new THREE.LatheGeometry([[0.001, 0.02], [0.9, 0.02], [0.95, 0], [1.05, 0.02], [1.45, 0.14], [1.72, 0.2], [1.75, 0.235], [1.7, 0.245], [1.42, 0.19], [1.08, 0.075], [0.001, 0.065]].map((p) => new THREE.Vector2(...p)), 96); mesh(pl, new THREE.MeshPhysicalMaterial({ color: "#f4f2ec", roughness: 0.22, clearcoat: 0.8, side: THREE.DoubleSide }), g);
  const rim = mesh(new THREE.TorusGeometry(1.6, 0.012, 8, 120), std("#2f5f9a", { roughness: 0.3 }), g, 0, 0.222, 0); rim.rotation.x = Math.PI / 2;
  const G = new THREE.BoxGeometry(2, 2, 2, 22, 22, 22), src = G.attributes.position.clone(), im = new THREE.MeshPhysicalMaterial({ color: "#a9d8f0", roughness: 0.07, clearcoat: 1, clearcoatRoughness: 0.04, transparent: true, opacity: 0.5, depthWrite: false, envMapIntensity: 2.2 }), ice = mesh(G, im, g); ice.renderOrder = 5;
  const q = rng(9), bub = dots(70, 0.016, new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.6, depthWrite: false })); g.add(bub.mesh); bub.mesh.castShadow = false; const B = Array.from({ length: 70 }, () => [(q() - 0.5) * 1.0, q(), (q() - 0.5) * 1.0, 0.4 + q()]);
  const cols = ["#8d8a86", "#a5745a", "#6d7680"], st = [[-0.03, 0.62, 0.1, 0.27], [-0.42, 0.9, -0.16, 0.17], [0.4, 0.42, 0.22, 0.17]].map(([x, y, z, r], k) => { const o = mesh(rock(r, k + 11, false), real("s854_peb", cols[k], { roughness: 0.6, clearcoat: 0.3 }), g); o.rotation.set(k, k * 2, 0.3); return { o, x, y, z, r }; });
  const pg = new THREE.CircleGeometry(1, 90), pp = pg.attributes.position; for (let i = 1; i < pp.count; i++) { const a = Math.atan2(pp.getY(i), pp.getX(i)), r = 1 + 0.07 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 5); pp.setXY(i, Math.cos(a) * r, Math.sin(a) * r); } const pud = mesh(pg, new THREE.MeshPhysicalMaterial({ color: "#b9d9e6", roughness: 0.02, clearcoat: 1, transparent: true, opacity: 0.42, depthWrite: false, envMapIntensity: 2 }), g, 0, 0.082, 0); pud.rotation.x = -Math.PI / 2; pud.renderOrder = 3; pud.castShadow = false;
  return { g, set(m) { // m: melted 0..1
    const p = G.attributes.position, k = Math.max(0.0001, 1 - m), n = lerp(9, 2.6, clamp(m * 1.5)), W = 0.72 * Math.pow(k, 0.55), H = 1.15 * Math.pow(k, 0.8); ice.visible = m < 0.985; bub.mesh.visible = m < 0.9;
    if (ice.visible) { for (let i = 0; i < p.count; i++) { let x = src.getX(i), y = src.getY(i), z = src.getZ(i); const L = Math.pow(Math.pow(Math.abs(x), n) + Math.pow(Math.abs(y), n) + Math.pow(Math.abs(z), n), 1 / n), w = 1 + m * 0.10 * Math.sin(x * 3 + 1) * Math.cos(z * 2.6 + y * 2); x /= L; y /= L; z /= L; p.setXYZ(i, x * W * w * (1 - 0.10 * m * y), 0.075 + (y + 1) / 2 * H * w, z * W * 0.9 * w); } p.needsUpdate = true; G.computeVertexNormals(); }
    B.forEach((b, i) => bub.set(i, V(b[0] * W * 1.4, 0.12 + b[1] * H * 0.9, b[2] * W * 1.3), b[3] * k)); bub.done();
    st.forEach((s) => { s.o.position.set(s.x * lerp(1, 1.12, m), Math.max(0.07 + s.r * 0.75, Math.min(s.y, 0.02 + H * (s.y / 1.15) * 1.0)), s.z); }); const r = 1.12 * Math.sqrt(m); pud.visible = m > 0.01; pud.scale.set(r, r, 1);
  } };
}

export default {
  id: "s8-5-4", book: "s8", sec: "5.4", title: { en: "How did this boulder get here?", vi: "Tảng đá này đến đây bằng cách nào?" },
  scenes: [
    { name: "Question", dur: 9, vi: "Một tảng đá khổng lồ nằm trơ trọi giữa thung lũng, khác hẳn đá xung quanh. Ai đã mang nó tới?", caps: [[0.8, 9, "How did this huge <b>boulder</b> get here?"]],
      cam: [[0, [2.6, 2.6, 11.4], [0.2, 1.35, 0]], [9, [1.5, 1.7, 8.0], [0.25, 0.95, 0.8]]] },
    { name: "Glacial period", dur: 12, stack: true, vi: "Trong thời kì băng hà, Trái Đất lạnh hơn nhiều và băng lan từ hai cực ra rất xa. (Vùng băng được vẽ đơn giản.)", caps: [[0.8, 12, "Once, Earth was much colder."], [4.6, 12, "Ice spread: a <b class='lo'>glacial period</b>."]],
      cam: [[0, [0.6, 3.6, 7.6], [0, -0.15, 0]], [12, [-0.3, 4.2, 6.6], [0, -0.15, 0]]] },
    { name: "River of ice", dur: 13, stack: true, vi: "Sông băng là dòng sông bằng băng, trôi rất chậm xuống dốc và mang đá theo. Trong phim nó được tua nhanh rất nhiều.", caps: [[0.8, 13, "A <b>glacier</b>: a river of ice."], [5.4, 13, "It carries rocks downhill."]],
      cam: [[0, [2.6, 5.0, 11.0], [0.2, 1.9, -4]], [6, [1.8, 4.3, 9.4], [0.2, 1.9, -2]], [13, [1.7, 3.9, 9.0], [0.3, 1.45, 0]]] },
    { name: "The ice melts", dur: 13, stack: true, vi: "Khí hậu ấm lên, băng tan và lùi dần. Đó là thời kì gian băng. Tảng đá nằm lại.", caps: [[0.8, 13, "It gets warmer: an <b class='hi'>interglacial period</b>."], [6.4, 13, "The boulder stays."]],
      cam: [[0, [1.7, 3.9, 9.0], [0.3, 1.45, 0]], [4.5, [1.9, 3.3, 9.9], [0.2, 0.7, 0]], [13, [1.4, 2.1, 8.8], [0.25, 0.4, 0.8]]] },
    { name: "Try it", dur: 11, vi: "Em thử ở nhà: làm đông vài viên sỏi trong nước. Khi đá tan, sỏi nằm lại, giống tảng đá kia.", caps: [[0.8, 5.2, "Freeze some stones in <b>ice</b>."], [5.6, 11, "The ice melts. The stones <b>stay</b>."]], flow: true,
      cam: [[0, [1.8, 2.3, 5.4], [0, 0.5, 0]], [11, [0.5, 2.3, 4.6], [0, 0.36, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, vi: "Trên quả cầu này, băng chỉ có ở gần hai cực. Đây là thời kì băng hà hay gian băng?", caps: [[0.6, 10, "Ice only near the poles."], [2.4, 10, "<b>Glacial</b> or <b>interglacial</b> period?"], [10.5, 14, "<b class='big'>Interglacial!</b>"]],
      cam: [[0, [-0.4, 3.7, 7.4], [0, -0.18, 0]], [14, [0.5, 3.6, 6.9], [0, -0.18, 0]]] }
  ],
  async build(S) {
    const { scene } = S; scene.fog = new THREE.Fog("#c3d6e4", 14, 52);
    // the Earth, with ice that can spread over land and sea (uIce 0..1)
    const sp = new THREE.Group(); scene.add(sp); sp.add(makeStars(S.hq ? 1000 : 500)); const E = makeEarth(1.6); sp.add(E.g); const u = E.u, m = E.ball.material; u.uIce = { value: 0 }; u.uSun.value.set(14, 15, 24); u.uSpec.value = 0.12; E.g.rotation.x = 0.12;
    m.fragmentShader = "uniform float uIce;\n" + m.fragmentShader.replace("float cl = cloud(ca, o)", `float la = asin(o.y) * 57.2958, lo2 = atan(-o.z, o.x) * 57.2958, am = smoothstep(62., 34., abs(lo2 + 92.)), eu = smoothstep(46., 22., abs(lo2 - 22.)); float lim = 74. - 33. * am - 21. * eu + 9. * (n - .48) + 5. * (n2 - .48); float ic = smoothstep(-1., 1., la - mix(90., lim, uIce)) * step(.01, uIce), so = smoothstep(-1., 1., -la - mix(80., 59., uIce) - 8. * (n - .48)) * step(.01, uIce);
      col = mix(col, white * (.86 + .22 * smoothstep(0., 9., la - mix(90., lim, uIce))), max(ic, so)); float cl = cloud(ca, o)`);
    const W = valley(S, scene), K = kitchen(scene), kb = studio("#6d7f86", "#3a4a52", "#182228");
    const sky = mesh(sphere(70, 40, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, vertexShader: "varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }", fragmentShader: "varying vec3 vP;" + SKYNOISE + `void main() { vec3 d = normalize(vP); float h = max(0., d.y); vec3 s = mix(vec3(.60, .76, .90), vec3(.06, .22, .60), pow(h, .5)); vec2 p = d.xz / (h + .2); float c = smoothstep(.48, .78, fbm(vec3(p * .8 + 2., 3.))) * smoothstep(.02, .2, h); gl_FragColor = vec4(mix(s, vec3(.95), c * .75), 1.);` + END + "}" }), W.g); sky.castShadow = sky.receiveShadow = false; sky.renderOrder = -4;
    const q = rng(31), nS = S.hq ? 420 : 220, sn = dots(nS, 0.014, new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.9 })), fl = Array.from({ length: nS }, () => [(q() - 0.5) * 11, q(), -4 + 11 * q(), q() * 6.28, 0.6 + q()]); W.g.add(sn.mesh); sn.mesh.castShadow = false;
    const key0 = S.key.position.clone(), BL = new THREE.Color("#010207");
    return function frame(k, t, time) {
      const space = k === 1 || k === 5, kit = k === 4, val = !space && !kit; sp.visible = space; K.g.visible = kit; W.g.visible = val; scene.background = kit ? kb : BL; S.key.position.copy(key0); S.key.intensity = 2.6; S.hemi.intensity = 0.45; S.rim.intensity = kit ? 2.2 : 0.6; S.fill.intensity = 0.6; scene.environmentIntensity = kit ? 0.7 : 0.45; S.key.color.set("#fff3e2");
      if (space) { E.lon(90 - 50 + (k === 5 ? -0.5 : 1.2) * t); u.uCloud.value = k === 5 ? 0.22 : 0.5; u.uT.value = time; u.uIce.value = k === 1 ? 0.999 * seg(t, 3.4, 9.0) : 0; return; }
      if (kit) { K.set(seg(t, 2.2, 9.4)); return; }
      const cold = k === 2 ? 1 : k === 3 ? 1 - seg(t, 1.2, 8.0) : 0; W.cold.value = cold; S.key.position.set(-6, 8.5, 6); S.key.intensity = 3.1; S.hemi.intensity = 0.65; const end = k === 2 ? 5.2 : k === 3 ? lerp(5.2, -27, Math.pow(seg(t, 1.0, 10.5), 1.25)) : -30, mv = k === 2 ? 0.62 * t : 8.06, back = k === 2 ? 8.06 - mv : 0;
      const th = k === 3 ? lerp(1.7, 1.2, seg(t, 1, 6)) : 1.7; W.setIce(end, mv, th); W.setRocks(back, end, th); W.setTrees(k === 0 ? 1 : k === 3 ? seg(t, 6.0, 11.5) : 0);
      const sw = k === 2 ? 1 : k === 3 ? 1 - seg(t, 0, 2) : 0; sn.mesh.visible = sw > 0.01; if (sw > 0.01) { fl.forEach((f, i) => { const y = 1 - ((f[1] + time * 0.10 * f[4]) % 1); sn.set(i, V(f[0] + 0.3 * Math.sin(time * 0.8 + f[3]) - y, y * 7, f[2]), sw * f[4]); }); sn.done(); }
    };
  }
};
