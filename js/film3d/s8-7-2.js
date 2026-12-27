// Film "Is one food enough?" - Science 8, topic 7.2 A balanced diet: a plate that is filled step by step.
import { THREE, V, clamp, lerp, seg, lin, smooth, rng, real, mesh, sphere, cyl, std, backdrop, radial, vessel, bench, LOOKS } from "./core.js";
import { apple } from "./s8-7-4.js";

LOOKS.dietPlate = `hgt = .0006 * vn(q * 30.); tint = vec3(.98 + .03 * fbm(q * 2.));`;
LOOKS.dietRice = `tint = vec3(.90 + .14 * vn(q * 9.)); hgt = 0.;`;
LOOKS.dietEgg = `hgt = .003 * fbm(q * 9.); tint = vec3(.96 + .06 * vn(q * 6.));`;
LOOKS.dietYolk = `float n = fbm(q * 16.), s = vn(q * 60.); hgt = .008 * n + .003 * s; tint = mix(vec3(.90, .80, .62), vec3(1.08, 1.04, 1.), n * 1.5);`;
LOOKS.dietBroc = `float n = vn(q * 34.), s = vn(q * 75.); hgt = .030 * n + .016 * s; tint = mix(vec3(.42, .55, .35), vec3(1.25, 1.3, 1.05), .55 * n + .45 * s);`;
LOOKS.dietStalk = `float n = fbm(q * vec3(16., 4., 16.)); hgt = .006 * n; tint = vec3(.78 + .4 * n);`;
LOOKS.dietCarrot = `float r = length(q.xz), a = atan(q.z, q.x), s = vn(vec3(a * 14., r * 7., 2.)); float core = smoothstep(.115, .10, r + .012 * sin(a * 7.)), ring = smoothstep(.014, 0., abs(r - .112 + .012 * sin(a * 7.))); hgt = .004 * s + .003 * core; tint = mix(vec3(.92, .86, .8) + .2 * s, vec3(1.08, 1.32, 1.3), .55 * core) * (1. - .16 * ring);`;
LOOKS.dietTomato = `float n = fbm(q * 5.); hgt = .001 * n; tint = mix(vec3(.9), vec3(1.1, 1.2, 1.1), n * 1.2);`;
LOOKS.dietBall = `vec3 n = normalize(q), a = abs(n); const float F = 1.618034; vec3 P1 = vec3(0., 1., F) / 1.902113, P2 = vec3(F, 0., 1.) / 1.902113, P3 = vec3(1., F, 0.) / 1.902113;
  float p = max(dot(a, P1), max(dot(a, P2), dot(a, P3))) / 2.327438; vec3 H = vec3(1. / F, 0., F) / 1.7320508; float h[7]; h[0] = dot(a, vec3(.57735)); h[1] = dot(a, H); h[2] = dot(a, H.zxy); h[3] = dot(a, H.yzx); h[4] = dot(a, H * vec3(-1., 1., 1.)); h[5] = dot(a, H.zxy * vec3(1., -1., 1.)); h[6] = dot(a, H.yzx * vec3(1., 1., -1.));
  float b = p, c = -9.; for (int i = 0; i < 7; i++) { float v = h[i] / 2.267284; if (v > b) { c = b; b = v; } else c = max(c, v); } float seam = smoothstep(0., .0075, b - c); hgt = .03 * seam + .0015 * vn(q * 40.); tint = (p >= b ? vec3(.045) : vec3(1.)) * mix(.45, 1., seam) * (.94 + .08 * fbm(q * 3.));`;

LOOKS.dietTooth = `float n = fbm(q * 4.), d = length((q - vec3(.10, .40, .16)) * vec3(1., .8, 1.)) + .16 * (fbm(q * 8.) - .45); float k = smoothstep(uDec, uDec - .09, d) * step(.001, uDec); hgt = .003 * n - .05 * k; tint = mix(vec3(.95 + .08 * n), vec3(.16, .085, .035) * (.6 + .9 * n), k) * mix(vec3(1., .90, .70), vec3(1.), smoothstep(-.25, .12, q.y));`;
LOOKS.dietGum = `float n = fbm(q * 5.), s = vn(q * 38.); hgt = .008 * n + .002 * s; tint = mix(vec3(.86, .72, .72), vec3(1.1, 1.02, 1.), n * 1.4);`;
LOOKS.dietCube = `float n = vn(q * 46.), m = vn(q * 90.); hgt = .016 * n + .008 * m; tint = vec3(.86 + .2 * n);`;

const v2 = (a) => a.map((p) => new THREE.Vector2(...p)), M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), UPV = V(0, 1, 0);
const TOP = 0.13; // height of the plate's flat part

function plate(g) { mesh(new THREE.LatheGeometry(v2([[0.001, 0.03], [1.2, 0.03], [1.25, 0], [1.32, 0], [1.36, 0.05], [1.95, 0.27], [2.05, 0.315], [2.06, 0.335], [2.03, 0.345], [1.95, 0.325], [1.5, 0.165], [1.4, TOP], [0.001, TOP]]), 110), real("dietPlate", "#3f7288", { roughness: 0.16, clearcoat: 0.9, clearcoatRoughness: 0.06 }), g); }
/** a heap of boiled rice made of single grains */
function rice(g, R, H, n, seed) {
  const o = new THREE.Group(); g.add(o); const mat = real("dietRice", "#f3eee0", { roughness: 0.42, clearcoat: 0.25, clearcoatRoughness: 0.4 }), dome = (r) => H * Math.pow(Math.max(0, 1 - (r / R) ** 2.4), 0.8);
  mesh(new THREE.LatheGeometry(v2(Array.from({ length: 25 }, (_, i) => { const r = R * i / 24; return [Math.max(0.0001, r), dome(r) - 0.035]; })).reverse(), 48), real("dietRice", "#cfc6ae", { roughness: 0.9 }), o);
  const G = new THREE.SphereGeometry(0.03, 8, 6); G.scale(1, 2.25, 0.9); const m = new THREE.InstancedMesh(G, mat, n); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; const q = rng(seed), N = V(0, 0, 0), T = V(0, 0, 0);
  for (let k = 0; k < n; k++) { const r = R * 1.03 * Math.pow((k + 0.5) / n, 0.56), a = k * 2.399963 + q() * 0.6, e = 0.01, s = (dome(Math.min(R, r + e)) - dome(Math.max(0, r - e))) / (2 * e); N.set(-s * Math.cos(a), 1, -s * Math.sin(a)).normalize(); const f = q() * 6.283; T.set(Math.cos(f), (q() - 0.5) * 0.5, Math.sin(f)); T.addScaledVector(N, -T.dot(N) * 0.8).normalize(); M4.compose(V(Math.cos(a) * r, dome(r) + (q() - 0.3) * 0.035 + 0.012, Math.sin(a) * r), Q.setFromUnitVectors(UPV, T), V(1, 0.85 + 0.35 * q(), 1)); m.setMatrixAt(k, M4); }
  o.add(m); return o;
}
/** half a boiled egg, cut side up */
function egg(g) {
  const o = new THREE.Group(); g.add(o); const N = 40, w = (t) => { const c = Math.cos(t); return [0.43 * c, 0.31 * Math.sin(t) * (1 - 0.14 * c)]; }, white = real("dietEgg", "#fbf8f0", { roughness: 0.3, clearcoat: 0.5, clearcoatRoughness: 0.25 });
  const prof = Array.from({ length: N + 1 }, (_, i) => { const [x, r] = w(Math.PI * (1 - i / N)); return [Math.max(0.0001, r), x]; }), shell = mesh(new THREE.LatheGeometry(v2(prof), 40, Math.PI / 2, Math.PI), white, o); shell.rotation.set(Math.PI / 2, 0, Math.PI / 2, "XYZ"); shell.material.side = THREE.DoubleSide;
  // the shell above is turned below so that the flat side looks up
  shell.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, 0, 1), V(1, 0, 0), V(0, 1, 0)));
  const sh = new THREE.Shape(); for (let i = 0; i <= 80; i++) { const t = i / 80 * Math.PI * 2, [x, r] = w(t <= Math.PI ? t : 2 * Math.PI - t), y = t <= Math.PI ? r : -r; i ? sh.lineTo(x * 0.985, y * 0.985) : sh.moveTo(x * 0.985, y * 0.985); }
  const face = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.004, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.008, bevelSegments: 3 }), white, o); face.rotation.x = -Math.PI / 2; face.position.y = -0.008;
  const y = mesh(sphere(0.185, 40, 20), real("dietYolk", "#f0a51e", { roughness: 0.6 }), o, -0.05, 0.0, 0); y.scale.set(1.05, 0.13, 1); return o;
}
/** a piece of broccoli standing on its stalk */
function broccoli(g, seed, s = 1) {
  const o = new THREE.Group(); g.add(o); o.scale.setScalar(s); const R = rng(seed), st = real("dietStalk", "#a9c57a", { roughness: 0.5, clearcoat: 0.2 }), T = (p, r) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 14, r, 12), st, o); mesh(new THREE.LatheGeometry(v2([[0.001, 0], [0.105, 0], [0.115, 0.03], [0.1, 0.2], [0.13, 0.34], [0.001, 0.36]]), 20), st, o);
  const lobes = [[0, 0.62, 0, 0.23]]; for (let k = 0; k < 6; k++) { const a = k * 1.047 + 0.3 * R(); lobes.push([Math.cos(a) * 0.25, 0.47 + 0.05 * R(), Math.sin(a) * 0.25, 0.18 + 0.03 * R()]); } lobes.forEach((l) => T([V(0, 0.2, 0), V(l[0] * 0.45, 0.32, l[2] * 0.45), V(l[0], l[1], l[2])], 0.05));
  const per = 34, m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), real("dietBroc", "#4a7f2c", { roughness: 0.75 }), lobes.length * per); m.castShadow = m.receiveShadow = true; let n = 0;
  lobes.forEach((l) => { for (let k = 0; k < per; k++) { const y = 1 - 1.55 * (k + 0.5) / per, a = k * 2.399963 + R(), r = Math.sqrt(Math.max(0, 1 - y * y)), z = 0.052 + 0.02 * R(); M4.compose(V(l[0] + Math.cos(a) * r * l[3], l[1] + y * l[3] * 0.85, l[2] + Math.sin(a) * r * l[3]), Q.identity(), V(z, z * 0.95, z)); m.setMatrixAt(n++, M4); } }); o.add(m); return o;
}
const carrotGeo = () => new THREE.LatheGeometry(v2([[0.001, -0.045], [0.2, -0.045], [0.222, -0.03], [0.225, 0.03], [0.2, 0.045], [0.001, 0.045]]), 40);
function tomato(g) {
  const o = new THREE.Group(); g.add(o); mesh(new THREE.LatheGeometry(new THREE.SplineCurve(v2([[0.001, -0.185], [0.1, -0.17], [0.2, -0.03], [0.18, 0.1], [0.09, 0.17], [0.001, 0.15]])).getPoints(40), 48), real("dietTomato", "#d3230f", { roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.06 }), o); const gm = std("#4d7a2a", { roughness: 0.7, side: THREE.DoubleSide });
  for (let k = 0; k < 5; k++) { const a = k * 1.2566, L = mesh(new THREE.ConeGeometry(0.028, 0.17, 5), gm, o, Math.cos(a) * 0.075, 0.172, Math.sin(a) * 0.075); L.quaternion.setFromUnitVectors(UPV, V(Math.cos(a), -0.12 + 0.2 * (k % 2), Math.sin(a)).normalize()); L.scale.z = 0.35; } mesh(cyl(0.012, 0.016, 0.1, 8), gm, o, 0, 0.2, 0); return o;
}

/** a plate with its foods; the parts can be raised one by one */
function meal(scene, { R = 0.98, H = 0.62, n = 1150, seed = 3 } = {}) {
  const g = new THREE.Group(); scene.add(g); plate(g); const M = { g, items: [] }, put = (o, x, y, z, kind) => { o.position.set(x, y, z); M.items.push({ o, y, kind, k: M.items.filter((i) => i.kind === kind).length }); return o; };
  put(rice(g, R, H, n, seed), -0.62, TOP, -0.32, "rice");
  [[-0.98, 0.92, 0.5], [-0.1, 1.12, -0.1], [0.62, 0.72, 0.75]].forEach(([x, z, r]) => { const e = put(egg(g), x, TOP + 0.285, z, "egg"); e.rotation.y = r; });
  [[0.5, -0.92, 11, 1.02], [1.12, -0.42, 12, 1.0], [0.62, -0.18, 13, 0.86]].forEach(([x, z, s, k]) => { const b = put(broccoli(g, s, k), x, TOP, z, "veg"); b.rotation.set(0.1 * (s - 12), s, -0.12); });
  const cm = real("dietCarrot", "#ee7414", { roughness: 0.4, clearcoat: 0.35, clearcoatRoughness: 0.3 }), cg = carrotGeo(); [[1.32, 0.18, 0.05, 0.1, 0], [1.3, 0.5, 0.11, 0.24, -0.2], [1.12, 0.78, 0.13, 0.3, -0.25], [0.86, 0.28, 0.08, 0.2, 0.3], [1.02, 0.42, 0.2, 0.12, 0.35]].forEach(([x, z, y, a, b]) => { const c = put(mesh(cg, cm, g), x, TOP + y, z, "veg"); c.rotation.set(a, x * 5, b); });
  [[-0.12, -1.28], [0.12, 0.42]].forEach(([x, z], k) => { const t = put(tomato(g), x, TOP + 0.185, z, "veg"); t.rotation.set(0.25, k * 2, 0.3 - 0.6 * k); });
  M.show = (kind, t) => M.items.forEach((i) => { if (i.kind !== kind) return; const q = t - i.k * 0.28, f = lin(q, 0, 0.6), b = Math.max(0, q - 0.6); i.o.visible = q > 0; i.o.position.y = i.y + 6 * (1 - f * f) + (q > 0.6 ? 0.1 * Math.abs(Math.sin(b * 9)) * Math.exp(-5 * b) : 0); });
  return M;
}
function laptop(scene) {
  const g = new THREE.Group(); scene.add(g); const al = std("#b9bfc6", { metalness: 0.75, roughness: 0.35 }), dk = std("#1c2126", { roughness: 0.6 }), box = (w, h, d) => { const s = new THREE.Shape(), r = 0.16; s.moveTo(-w / 2 + r, -d / 2); s.lineTo(w / 2 - r, -d / 2); s.quadraticCurveTo(w / 2, -d / 2, w / 2, -d / 2 + r); s.lineTo(w / 2, d / 2 - r); s.quadraticCurveTo(w / 2, d / 2, w / 2 - r, d / 2); s.lineTo(-w / 2 + r, d / 2); s.quadraticCurveTo(-w / 2, d / 2, -w / 2, d / 2 - r); s.lineTo(-w / 2, -d / 2 + r); s.quadraticCurveTo(-w / 2, -d / 2, -w / 2 + r, -d / 2); return new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 }); };
  const b = mesh(box(4.6, 0.12, 3.1), al, g, 0, 0.02, 0); b.rotation.x = -Math.PI / 2; const keys = new THREE.InstancedMesh(new THREE.BoxGeometry(0.27, 0.03, 0.24), dk, 65); let n = 0; for (let r = 0; r < 5; r++) for (let c = 0; c < 13; c++) { M4.makeTranslation(-1.92 + c * 0.32, 0.17, -1.05 + r * 0.3); keys.setMatrixAt(n++, M4); } g.add(keys); mesh(new THREE.BoxGeometry(1.4, 0.012, 0.75), std("#a7adb4", { metalness: 0.6, roughness: 0.3 }), g, 0, 0.162, 0.95);
  const lid = new THREE.Group(); lid.position.set(0, 0.14, -1.55); lid.rotation.x = -0.32; g.add(lid); mesh(box(4.6, 0.07, 2.95), al, lid, 0, 1.5, -0.08); const c = document.createElement("canvas"); c.width = 512; c.height = 320; const x = c.getContext("2d"), l = x.createLinearGradient(0, 0, 512, 320); l.addColorStop(0, "#2f6fa8"); l.addColorStop(1, "#8cc4d8"); x.fillStyle = l; x.fillRect(0, 0, 512, 320); x.fillStyle = "#f6f8fa"; x.fillRect(50, 34, 412, 252); x.fillStyle = "#c9d3dc"; for (let k = 0; k < 8; k++) x.fillRect(74, 92 + k * 22, 220 - (k * 37) % 70, 9); x.fillStyle = "#3f86c0"; x.fillRect(74, 56, 190, 18); x.fillStyle = "#f0b35a"; x.fillRect(320, 92, 118, 150); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
  mesh(new THREE.PlaneGeometry(4.45, 2.8), dk, lid, 0, 1.5, 0.012); const s = mesh(new THREE.PlaneGeometry(4.2, 2.55), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false }), lid, 0, 1.52, 0.02); s.castShadow = false; return g;
}

/** sugar cubes, a glass of cola and a large model of three back teeth. decay(0..1) on the middle tooth */
function sugarAndTeeth(scene) {
  const g = new THREE.Group(); scene.add(g); const pw = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e), block = (rx, ry, rz, e, f, n = 88) => { const G = new THREE.SphereGeometry(1, n, Math.round(n * 0.7)), P = G.attributes.position, q = V(0, 0, 0); for (let i = 0; i < P.count; i++) { q.set(pw(P.getX(i), e) * rx, pw(P.getY(i), e) * ry, pw(P.getZ(i), e) * rz); if (f) f(q); P.setXYZ(i, q.x, q.y, q.z); } G.computeVertexNormals(); return G; };
  const T = new THREE.Group(); g.add(T); T.position.set(1.05, 0, 0); mesh(block(2.0, 0.55, 0.86, 0.55, (q) => { q.y += 0.55 + 0.07 * Math.cos(q.x * 5.2) * smooth(0.2, 0.5, q.y); q.z *= 1 - 0.12 * smooth(-0.3, 0.55, q.y - 0.55); }, 120), real("dietGum", "#d8737c", { roughness: 0.28, clearcoat: 0.9, clearcoatRoughness: 0.12 }), T);
  const crown = block(0.57, 0.52, 0.55, 0.62, (q) => { const ax = Math.abs(q.x), az = Math.abs(q.z); if (q.y > 0) q.y += (0.13 * Math.exp(-((ax - 0.27) ** 2 + (az - 0.25) ** 2) / 0.022) - 0.13 * Math.exp(-(q.x * q.x + q.z * q.z) / 0.03) - 0.05 * Math.exp(-(ax * ax) / 0.004) - 0.05 * Math.exp(-(az * az) / 0.004)) * smooth(0.25, 0.46, q.y); else { const k = 1 + 0.28 * q.y; q.x *= k; q.z *= k; } }, 128);
  const U = [-1.18, 0, 1.18].map((x, i) => { const u = { value: 0 }, m = real("dietTooth", "#f6f1e6", { roughness: 0.16, clearcoat: 0.9, clearcoatRoughness: 0.07 }), f = m.onBeforeCompile; m.onBeforeCompile = (s) => { f(s); s.uniforms.uDec = u; s.fragmentShader = "uniform float uDec;\n" + s.fragmentShader; }; const o = mesh(crown, m, T, x, 1.36, 0); o.rotation.y = i === 1 ? 0 : Math.PI * i / 2; return u; });
  const cube = block(0.23, 0.23, 0.23, 0.16, null, 36), cm = real("dietCube", "#fbfaf6", { roughness: 0.7 }), R = rng(5); [[-2.7, 0, 0.5], [-2.2, 0, 0.62], [-1.72, 0, 0.42], [-2.5, 0, 0.0], [-2.0, 0, 0.05], [-2.45, 1, 0.34], [-1.98, 1, 0.36], [-2.2, 2, 0.35], [-1.45, 0, 1.05], [-2.85, 0, 1.15]].forEach(([x, y, z]) => { mesh(cube, cm, g, x, 0.232 + y * 0.464, z).rotation.y = (R() - 0.5) * 0.7; });
  const c = vessel([[0.42, 0.09], [0.44, 0.14], [0.55, 1.95]], { wall: 0.03, liquid: "#2b0d05", opacity: 0.94 }); c.fill(1.55); c.g.position.set(-2.55, 0, -1.15); g.add(c.g); return { g, decay(k) { U[1].value = 0.42 * k; } };
}

const A0 = [0, 0.15, 0.1];
export default {
  id: "s8-7-2", book: "s8", poster: 2, sec: "7.2", title: { en: "Is one food enough?", vi: "Ăn một món đã đủ chưa?" },
  scenes: [
    { name: "Question", dur: 8, en: "Today’s lunch is only rice. Is that enough for you?", vi: "Trưa nay chỉ có cơm. Ăn như vậy đã đủ chưa?", caps: [[0.8, 8, "Only rice for lunch. Is that <b>enough</b>?"]],
      cam: [[0, [0.8, 6.2, 8.6], A0], [8, [0.2, 4.6, 6.2], [0, 0.1, 0.15]]] },
    { name: "Rice and eggs", dur: 22, flow: true, en: "Rice gives you carbohydrate for energy, but your body needs other nutrients too. Eggs add protein, which helps to make new cells. You are growing, so you need plenty of protein.", vi: "Cơm cho em carbohydrate để có năng lượng. Nhưng cơ thể còn cần những chất dinh dưỡng khác. Trứng thêm protein, dùng để tạo tế bào mới; em đang lớn nên cần nhiều protein.", caps: [[0.8, 6.0, "Rice gives <b>carbohydrate</b>, for energy."], [6.6, 11, "Your body needs other <b>nutrients</b> too."], [11.8, 22, "Eggs add <b>protein</b>, to make new cells."]],
      cam: [[0, [-1.2, 2.2, 3.6], [-0.6, 0.25, -0.2]], [5.4, [-0.9, 1.9, 3.1], [-0.6, 0.25, -0.2]], [8.6, [0.2, 4.6, 6.2], [0, 0.1, 0.15]], [11, [0.2, 4.5, 6.2], [0, 0.15, 0.15]], [14.4, [0.1, 3.9, 5.8], [0, 0.15, 0.3]], [18.4, [-0.5, 2.5, 4.2], [-0.2, 0.15, 0.6]], [22, [-0.7, 2.4, 4.1], [-0.2, 0.15, 0.6]]] },
    { name: "Vegetables", dur: 15, flow: true, en: "Fruit and vegetables add vitamins, minerals and fibre. A meal with every kind of nutrient and the right amount of energy is balanced.", vi: "Rau củ và trái cây thêm vitamin, chất khoáng và chất xơ. Bữa ăn có đủ các loại chất và năng lượng vừa phải gọi là cân bằng.", caps: [[0.8, 8.4, "Fruit and vegetables: <b>vitamins</b>, <b>minerals</b> and <b>fibre</b>."], [9.0, 15, "Every kind of nutrient: a <b>balanced diet</b>."]],
      cam: [[0, [0.2, 4.4, 6.4], [0.1, 0.2, 0.1]], [4.4, [0.8, 3.6, 5.6], [0.3, 0.2, 0.1]], [8, [1.9, 2.4, 3.9], [0.8, 0.25, 0.05]], [11.4, [0.4, 5.0, 7.6], [0.35, 0.3, -0.1]], [15, [0.2, 4.9, 7.5], [0.35, 0.3, -0.1]]] },
    { name: "Energy", dur: 13, flow: true, en: "People who do a lot of sport need more energy than people who sit all day. Carbohydrate is the main source.", vi: "Người chơi thể thao nhiều cần nhiều năng lượng hơn người ngồi cả ngày. Carbohydrate (có nhiều trong cơm) là nguồn cung cấp năng lượng chính.", caps: [[0.8, 6.0, "Sport uses more <b class='hi'>energy</b>. Carbohydrate supplies it."], [6.6, 13, "Sitting still uses <b class='lo'>less</b> energy."]],
      cam: [[0, [3.6, 5.6, 10.4], [2.9, 0.9, -0.8]], [5.6, [3.2, 5.3, 9.8], [2.8, 0.9, -0.8]], [8.8, [-2.6, 5.6, 10.4], [-2.9, 0.9, -0.8]], [10.2, [-2.2, 5.8, 10.8], [-2.7, 0.9, -0.8]], [13, [0, 7.6, 14.2], [0, 0.6, -0.9]]] },
    { name: "Sugar", dur: 8, flow: true, en: "Too much sugar can make teeth decay. This is a speeded-up model.", vi: "Đường cũng là một loại carbohydrate. Quá nhiều đường có thể làm sâu răng. (Răng là mô hình phóng to, cảnh sâu răng được tua nhanh.)", caps: [[0.5, 3.0, "Sugar is a kind of <b>carbohydrate</b>."], [3.4, 8, "Too much <b>sugar</b> can make your teeth <b class='hi'>decay</b>."]],
      cam: [[0, [-1.6, 3.4, 7.6], [-0.7, 0.65, 0]], [3, [-0.4, 3.2, 6.8], [0.0, 0.75, 0]], [8, [0.7, 3.0, 4.9], [0.85, 0.95, 0.1]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], stack: true, en: "Look at the rice, the eggs and the vegetables. Which gives you the most protein?", ans: "The eggs! They give the most protein.", vi: "Trong ba món này, món nào cho nhiều protein nhất?", caps: [[0.6, 10, "Rice, eggs and vegetables."], [2.4, 10, "Which gives the most <b>protein</b>?"], [10.5, 14, "<b class='big'>The eggs!</b>"]],
      cam: [[0, [0.6, 5.0, 6.8], [0, -0.1, 0.25]], [10, [-0.4, 4.7, 6.4], [0, -0.1, 0.25]], [10.01, [-0.6, 2.2, 3.7], [-0.25, 0.1, 0.75]], [14, [-0.2, 2.1, 3.5], [-0.2, 0.1, 0.75]]] }
  ],
  async build(S) {
    const { scene, camera } = S, hq = S.hq !== false; const table = bench(34, 16, "#a0744c"); scene.add(table);
    const A = meal(scene, { n: hq ? 1500 : 900 }), P = new THREE.Group(); scene.add(P); const more = meal(P, { R: 1.12, H: 0.86, n: hq ? 1400 : 900, seed: 8 }), less = meal(P, { R: 0.7, H: 0.36, n: hq ? 520 : 420, seed: 5 }); more.g.position.set(2.9, 0, 1.0); less.g.position.set(-2.9, 0, 1.0);
    const ball = mesh(sphere(1.65, 72, 48), real("dietBall", "#f4f4f0", { roughness: 0.35, clearcoat: 0.5, clearcoatRoughness: 0.25 }), P, 3.3, 1.65, -3.0); ball.rotation.set(0.5, 0.4, 0.2); const lap = laptop(P); lap.position.set(-3.0, 0, -3.0); lap.rotation.y = 0.18;
    // a glass of water, chopsticks and an apple beside the plate
    const side = new THREE.Group(); scene.add(side); const w = vessel([[0.42, 0.09], [0.44, 0.14], [0.53, 1.75]], { wall: 0.03, liquid: "#a9d3e2", opacity: 0.62 }); w.fill(1.35); w.g.position.set(2.75, 0, -1.25); side.add(w.g); const ap = apple(side); ap.scale.setScalar(1.55); ap.position.set(2.75, 0.47, 0.35); ap.rotation.y = 1;
    [0, 1].forEach((k) => { const c = mesh(cyl(0.028, 0.058, 3.7, 14), real("wood", "#6b3a22", { roughness: 0.35, clearcoat: 0.5 }), scene, -2.55 - k * 0.2, 0.05, 0.1); c.rotation.set(-Math.PI / 2, 0, 0.03 + 0.05 * k); c.userData.side = 1; side.add(c); });
    scene.background = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#cdd8d2"); l.addColorStop(1, "#93a49b"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); radial(c, 640, 120, 460, [[0, "rgba(255,248,226,.8)"], [1, "rgba(255,248,226,0)"]]); });
    S.key.position.set(-6, 9, 4); S.key.intensity = 2.3; S.key.color.set("#fff1dc"); S.hemi.intensity = 0.6; S.rim.intensity = 0.8; S.fill.intensity = 0.5; const C = S.key.shadow.camera; C.left = -8; C.right = 8; C.top = 7; C.bottom = -7; C.updateProjectionMatrix();
    const sw = sugarAndTeeth(scene);
    return function frame(k, t) { // scene 1 = rice (2 = eggs from 11 s), then vegetables 3, energy 4, quiz 5, sugar 6
      if (k === 1 && t >= 11) { k = 2; t -= 11; } else if (k > 1) k = [0, 0, 3, 4, 6, 5][k]; sw.g.visible = k === 6; if (k === 6) { P.visible = A.g.visible = side.visible = false; sw.decay(seg(t, 2.8, 6.8)); return; }
      const two = k === 4; P.visible = two; A.g.visible = side.visible = !two; if (two) return; A.show("rice", 99); A.show("egg", k < 2 ? -1 : k === 2 ? t - 1.0 : 99); A.show("veg", k < 3 ? -1 : k === 3 ? t - 1.0 : 99); ap.visible = k === 5 || (k === 3 && t > 4.2); ap.position.y = 0.47 + (k === 3 ? 6 * (1 - lin(t, 4.2, 4.8) ** 2) + (t > 4.8 ? 0.1 * Math.abs(Math.sin((t - 4.8) * 9)) * Math.exp(-5 * (t - 4.8)) : 0) : 0);
    };
  }
};
