// Film "Can seeds make heat?" - Science 8, topic 1.4 Respiration (lab-peas): live, germinating peas and dead peas.
import { THREE, V, clamp, lerp, seg, lin, rng, real, mesh, sphere, cyl, std, studio, dots, glass, vessel, flask, bench, LOOKS } from "./core.js";
import { B, buildBody, poseBody } from "./body.js";

LOOKS.peasLive = `float n = fbm(q * 9.); hgt = .006 * n; tint = mix(vec3(.72, .80, .55), vec3(1.15, 1.08, 1.), n * 1.3);`;
LOOKS.peasDead = `float n = fbm(q * 13.), w = fbm(q * 24.); hgt = .007 * n + .006 * w; tint = mix(vec3(.66, .60, .50), vec3(1.1), n * 1.4);`;
LOOKS.peasRoot = `tint = vec3(.92 + .14 * vn(q * 20.)); hgt = .002 * vn(q * 60.);`;
LOOKS.peasCotton = `float n = fbm(q * 9.), f = vn(q * 60.); hgt = .035 * n + .008 * f; tint = vec3(.84 + .26 * n);`;
LOOKS.peasFelt = `float a = vn(q * 45.), b = fbm(q * 11.), d = vn(vec3(q.x * 12., q.y * 95., q.z * 12.)); hgt = .009 * a + .007 * d; tint = vec3(.72 + .2 * a + .22 * b);`;
LOOKS.peasMito = `float n = fbm(q * 7.); hgt = .012 * n + .004 * vn(q * 40.); tint = vec3(.80 + .36 * n);`;
const v2 = (a) => a.map((p) => new THREE.Vector2(...p)), M4 = new THREE.Matrix4(), QX = new THREE.Quaternion(), E3 = new THREE.Euler(), COL = new THREE.Color();
const noBase = (v) => { const G = v.glass.geometry, p = G.attributes.position, a = G.index.array, k = []; for (let i = 0; i < a.length; i += 3) if (Math.max(p.getY(a[i]), p.getY(a[i + 1]), p.getY(a[i + 2])) > 0.01) k.push(a[i], a[i + 1], a[i + 2]); G.setIndex(k); return v; };

const PR = 0.125;
/** the young root of a pea: a bent, tapering tube that starts at the pea's surface */
function rootGeo() {
  const c = new THREE.CatmullRomCurve3([V(0, 0.09, 0), V(0.03, 0.17, 0), V(0.1, 0.24, 0.01), V(0.2, 0.25, 0.03), V(0.3, 0.2, 0.04)]), n = 16, g = new THREE.TubeGeometry(c, n, 0.027, 8), p = g.attributes.position, q = V(0, 0, 0);
  for (let i = 0; i <= n; i++) { const o = c.getPointAt(i / n), k = 1.15 - 1.05 * Math.pow(i / n, 1.7); for (let j = 0; j <= 8; j++) { const a = i * 9 + j; q.fromBufferAttribute(p, a).sub(o).multiplyScalar(k).add(o); p.setXYZ(a, q.x, q.y, q.z); } } g.computeVertexNormals(); return g;
}
function peaGeo() { // almost round, with the small dent where it joined the pod
  const g = sphere(PR, 20, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const d = Math.hypot(p.getX(i), p.getZ(i)) / PR, up = p.getY(i) > 0 ? 1 : 0; p.setY(i, p.getY(i) * (0.93 - 0.16 * up * Math.exp(-d * d * 14))); } g.computeVertexNormals(); return g;
}
/** peas: list of [position, size, seed]; live ones have a root whose length is set with pose(0..1) */
function peas(parent, list, live) {
  const g = new THREE.Group(); parent.add(g); const m = new THREE.InstancedMesh(peaGeo(), live ? real("peasLive", "#9fb04a", { roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.3 }) : real("peasDead", "#b3a262", { roughness: 0.7 }), list.length); m.castShadow = m.receiveShadow = true; g.add(m);
  const r = live ? new THREE.InstancedMesh(rootGeo(), real("peasRoot", "#f3ead0", { roughness: 0.5 }), list.length) : null; if (r) { r.castShadow = r.receiveShadow = true; g.add(r); } let last = -1;
  const R = rng(97), rot = list.map(() => [R() * 1.5 - 0.75, R() * 6.28, R() * 1.5 - 0.75, 0.6 + R() * 0.5]);
  const put = (s) => { if (s === last) return; last = s; list.forEach(([p, k], i) => { QX.setFromEuler(E3.set(rot[i][0], rot[i][1], rot[i][2])); M4.compose(p, QX, V(k, k, k)); m.setMatrixAt(i, M4); if (r) { const z = Math.max(0.001, s * rot[i][3] * k); M4.compose(p, QX, V(z * 0.4 + 0.6 * k * Math.min(1, s * 4), 0.6 * k * Math.min(1, s * 4) + 0.4 * z, z)); r.setMatrixAt(i, M4); } }); m.instanceMatrix.needsUpdate = true; if (r) r.instanceMatrix.needsUpdate = true; };
  put(live ? 1 : 0); return { g, put };
}
function thermometer(parent) {
  const g = new THREE.Group(); parent.add(g); const c = document.createElement("canvas"); c.width = 128; c.height = 1024; const q = c.getContext("2d"); q.fillStyle = "#fbfaf4"; q.fillRect(0, 0, 128, 1024); q.fillStyle = "#1b1f24"; q.font = "bold 40px Arial"; q.textBaseline = "middle"; q.textAlign = "right";
  const yy = (T) => 984 - (T - 18) / 8 * 900; for (let T = 18; T <= 26.01; T += 0.5) { const w = T % 2 === 0 ? 34 : T % 1 === 0 ? 24 : 14; q.fillRect(74, yy(T) - 2, w, 4); if (T % 2 === 0) q.fillText(T, 60, yy(T)); } q.font = "bold 30px Arial"; q.fillText("°C", 56, 30);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; const H = 1.72, Y = 2.62; mesh(new THREE.PlaneGeometry(0.25, H), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.6, side: THREE.DoubleSide }), g, 0.0, Y + H / 2, -0.012).castShadow = false;
  const gl = glass("#e9f7fb", 1.5), rod = mesh(new THREE.LatheGeometry(v2([[0.001, 0.52], [0.05, 0.55], [0.062, 0.62], [0.062, 0.8], [0.062, 2.45], [0.15, 2.58], [0.15, 4.38], [0.1, 4.47], [0.001, 4.5]]), 32), gl, g); rod.castShadow = false; rod.renderOrder = 6;
  const red = new THREE.MeshPhysicalMaterial({ color: "#d3141a", roughness: 0.3, clearcoat: 0.6, emissive: "#d3141a", emissiveIntensity: 0.25 }); mesh(sphere(0.055), red, g, 0, 0.62, 0).scale.y = 1.6; const col = mesh(cyl(0.02, 0.02, 1, 14), red, g, 0.035, 0, 0.012); mesh(cyl(0.02, 0.02, 2.0, 14), red, g, 0, 1.6, 0);
  const T0 = Y + H * 40 / 1024; return { g, set(T) { const top = T0 + (T - 18) / 8 * H * 900 / 1024; col.position.y = (2.55 + top) / 2; col.scale.y = top - 2.55; } };
}
function wrap(parent) { // felt jacket with a window at the front
  const A = [[0.99, 0.0], [1.02, 0.09], [0.955, 0.5], [0.36, 1.63], [0.33, 1.8]], th = 0.13, P = v2([...A, ...A.map(([r, y]) => [r + th, y + 0.05]).reverse(), A[0]]), a0 = 1.02, a1 = Math.PI * 2 - 1.02, m = real("peasFelt", "#6f86a6", { roughness: 0.95, side: THREE.DoubleSide, sheen: 0.6, sheenColor: "#b8c8e0" });
  const s = mesh(new THREE.LatheGeometry(P, 90, a0, a1 - a0), m, parent); const sh = new THREE.Shape(P.map((p) => p.clone())); for (const a of [a0, a1]) { const c = mesh(new THREE.ShapeGeometry(sh), m, parent); c.rotation.y = a - Math.PI / 2; } return s;
}
function peaFlask(parent, x, live) {
  const g = new THREE.Group(); g.position.set(x, 0.02, 0); parent.add(g); const F = noBase(flask(0.95, 2.3)); g.add(F.g); F.fill(-1); const R = rng(live ? 41 : 43), L = [];
  for (let k = 0; k < 5; k++) { const y = PR + 0.01 + k * 0.195, rad = F.radius(y - 0.04) - PR - 0.02; for (let i = -9; i <= 9; i++) for (let j = -9; j <= 9; j++) { const px = (i + (j & 1) * 0.5 + (k & 1) * 0.5) * 0.245 + (R() - 0.5) * 0.04, pz = j * 0.213 + (k & 1) * 0.12 + (R() - 0.5) * 0.04, d = Math.hypot(px, pz); if (d < rad && (k === 4 || d > rad - 0.42)) L.push([V(px, y + (R() - 0.5) * 0.05, pz), 0.92 + R() * 0.16]); } }
  peas(g, L, live).put(live ? 0.72 : 0); const cg = new THREE.IcosahedronGeometry(1, 14), p = cg.attributes.position; for (let i = 0; i < p.count; i++) { const a = V(p.getX(i), p.getY(i), p.getZ(i)), top = clamp(a.y * 3 + 0.8), b = 1 + 0.13 * Math.sin(a.x * 4 + 1) * Math.cos(a.z * 5) + 0.09 * Math.sin(a.y * 7 + a.x * 5); p.setXYZ(i, a.x * lerp(0.26, 0.37 * b, top), a.y < 0 ? a.y * 0.42 : a.y * 0.27 * b, a.z * lerp(0.26, 0.37 * b, top)); } cg.computeVertexNormals();
  mesh(cg, real("peasCotton", "#ffffff", { roughness: 1, sheen: 1, sheenColor: "#ffffff" }), g, 0, 2.31, 0); wrap(g); const T = thermometer(g); return { g, T };
}
function clock(parent) {
  const g = new THREE.Group(); parent.add(g); const red = new THREE.MeshPhysicalMaterial({ color: "#c8a24a", metalness: 1, roughness: 0.28 }), c = document.createElement("canvas"); c.width = c.height = 512; const q = c.getContext("2d"); q.fillStyle = "#fffdf4"; q.fillRect(0, 0, 512, 512); q.fillStyle = "#20242a"; q.textAlign = "center"; q.textBaseline = "middle"; q.font = "bold 62px Georgia";
  for (let h = 1; h <= 12; h++) { const a = h * Math.PI / 6; q.fillText(h, 256 + Math.sin(a) * 178, 258 - Math.cos(a) * 178); } for (let m = 0; m < 60; m++) { const a = m * Math.PI / 30; q.save(); q.translate(256, 256); q.rotate(a); q.fillRect(-2, -236, m % 5 ? 3 : 7, m % 5 ? 10 : 18); q.restore(); }
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; const b = new THREE.Group(); b.position.y = 0.78; g.add(b); const body = mesh(new THREE.LatheGeometry(v2([[0.001, -0.3], [0.42, -0.3], [0.56, -0.2], [0.6, 0], [0.6, 0.1], [0.56, 0.12], [0.545, 0.03], [0.001, 0.03]]), 64), red, b); body.rotation.x = Math.PI / 2;
  mesh(new THREE.CircleGeometry(0.545, 64), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.6 }), b, 0, 0, 0.04); const dk = std("#1d2126", { roughness: 0.4 }), hand = (L, w, z) => { const h = new THREE.Group(); h.position.z = z; b.add(h); mesh(new THREE.BoxGeometry(w, L, 0.012), dk, h, 0, L / 2 - 0.05, 0); return h; };
  const hh = hand(0.33, 0.045, 0.06), mm = hand(0.46, 0.03, 0.08); mesh(cyl(0.03, 0.03, 0.04), red, b, 0, 0, 0.09).rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) { const l = mesh(cyl(0.035, 0.05, 0.36, 14), red, g, s * 0.36, 0.16, 0); l.rotation.z = s * 0.45; const d = mesh(new THREE.SphereGeometry(0.2, 28, 14, 0, 6.3, 0, 1.4), red, b, s * 0.36, 0.55, -0.08); d.rotation.z = -s * 0.55; } const h = mesh(new THREE.TorusGeometry(0.2, 0.025, 10, 30, Math.PI), red, b, 0, 0.62, -0.08); h.castShadow = true;
  return { g, set(h) { hh.rotation.z = -h * Math.PI / 6; mm.rotation.z = -h * Math.PI * 2; } };
}
/** a mitochondrion cut open: outer membrane, folded inner membrane */
function mito(parent) {
  const g = new THREE.Group(); parent.add(g); const RX = 2.5, RY = 1.25, RZ = 1.2, out = real("peasMito", "#d9764a", { roughness: 0.45, clearcoat: 0.4, clearcoatRoughness: 0.3, side: THREE.DoubleSide }), inn = real("peasMito", "#f0b25a", { roughness: 0.45, clearcoat: 0.4, side: THREE.DoubleSide, emissive: "#ff5a14", emissiveIntensity: 0 });
  const sup = (a, e = 0.8) => [Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), e), Math.sign(Math.sin(a)) * Math.pow(Math.abs(Math.sin(a)), e)];
  const shell = (k, m, r) => { const N = 96, M = 28, pos = [], idx = []; for (let i = 0; i <= M; i++) for (let j = 0; j <= N; j++) { const t = i / M * Math.PI / 2, [x, y] = sup(j / N * Math.PI * 2), c = Math.cos(t); pos.push(x * RX * k * c, y * RY * k * c, 0.25 - (RZ + 0.25) * k * Math.sin(t)); } for (let i = 0; i < M; i++) for (let j = 0; j < N; j++) { const a = i * (N + 1) + j; idx.push(a, a + 1, a + N + 1, a + 1, a + N + 2, a + N + 1); }
    const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); mesh(G, m, g); const pts = []; for (let j = 0; j < 90; j++) { const [x, y] = sup(j / 90 * Math.PI * 2); pts.push(V(x * RX * k, y * RY * k, 0.25)); } mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 180, r, 10, true), m, g); };
  shell(1, out, 0.055); shell(0.91, inn, 0.045);
  for (let k = 0; k < 11; k++) { const x = -1.95 + k * 0.39, up = k % 2 ? 1 : -1, hy = RY * 0.91 * Math.pow(1 - Math.pow(Math.abs(x) / (RX * 0.91), 2.5), 0.4), L = hy * 1.45, G = new THREE.CapsuleGeometry(0.09, L, 8, 20), o = mesh(G, inn, g, x, up * (hy - L / 2 - 0.02), -0.18); o.scale.z = 5.2; o.rotation.z = 0.1 * Math.sin(k * 2.4); const p = G.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) + 0.05 * Math.sin(p.getY(i) * 4 + k)); G.computeVertexNormals(); }
  return { g, inn };
}
const THERMAL = { vertexShader: "varying vec3 vP, vN, vE; void main() { vP = position; vec4 e = modelViewMatrix * vec4(position, 1.); vE = -e.xyz; vN = normalMatrix * normal; gl_Position = projectionMatrix * e; }",
  fragmentShader: `uniform float uX; varying vec3 vP, vN, vE;
    float h3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
    float vn(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
    vec3 pal(float t) { vec3 a = vec3(.10, .03, .35), b = vec3(.55, .05, .55), c = vec3(.93, .22, .16), d = vec3(1., .62, .08), e = vec3(1., .96, .62); return t < .25 ? mix(a, b, t * 4.) : t < .5 ? mix(b, c, t * 4. - 1.) : t < .75 ? mix(c, d, t * 4. - 2.) : mix(d, e, min(1., t * 4. - 3.)); }
    void main() { if (vP.x > uX) discard; float f = abs(dot(normalize(vN), normalize(vE)));
      float T = .62 - .20 * smoothstep(.7, 2.0, abs(vP.x)) + .24 * smoothstep(1.7, 2.6, vP.y) * (1. - smoothstep(3.6, 4.4, vP.y)) + .10 * exp(-4. * vP.x * vP.x) - .22 * exp(-26. * dot(vP - vec3(0., 3.32, 1.2), vP - vec3(0., 3.32, 1.2)));
      T += .20 * (vn(vP * 2.1) - .5) + .07 * (vn(vP * 7.) - .5) + .34 * (pow(f, .7) - .85); gl_FragColor = vec4(pal(clamp(T, 0., 1.)), smoothstep(-1.45, -.9, vP.y)); }` };

export default {
  id: "lab-peas", title: { en: "Can seeds make heat?", vi: "Hạt giống có tỏa nhiệt không?" }, credit: "Anatomy: BodyParts3D © 2008 DBCLS, CC BY-SA 2.1 JP",
  scenes: [
    { name: "Question", dur: 9, en: "These peas are starting to grow on damp cotton wool. Do they give out heat?", vi: "Đậu đang nảy mầm trên bông ẩm. Chúng có tỏa nhiệt không?", caps: [[0.8, 9, "Can <b>seeds</b> make heat?"]], cam: [[0, [0.9, 3.0, 4.4], [0, 0.2, 0]], [9, [-0.9, 2.1, 3.5], [0, 0.2, 0]]] },
    { name: "Set up", dur: 12, stack: true, en: "Only the peas are different: live or dead. The cover keeps the heat in, and cotton wool closes each flask.", vi: "Hai bình giống hệt nhau, chỉ khác đậu sống và đậu chết. Lớp bọc giữ nhiệt, bông gòn nút miệng bình.", caps: [[0.8, 12, "Left: <b class='hi'>live</b>, germinating peas."], [3.4, 12, "Right: <b class='lo'>dead</b> peas."]],
      cam: [[0, [-1.3, 1.7, 4.7], [-1.3, 0.55, 0]], [3.0, [-1.2, 1.7, 4.7], [-1.3, 0.55, 0]], [5.4, [1.2, 1.7, 4.7], [1.3, 0.55, 0]], [7.4, [1.2, 1.7, 4.7], [1.3, 0.55, 0]], [10.6, [0.4, 2.7, 11.4], [0, 1.95, 0]], [12, [0.3, 2.7, 11.4], [0, 1.95, 0]]] },
    { name: "Measure", dur: 14, stack: true, en: "Measure the temperature every hour. These numbers are only an example, not the results of your own experiment.", vi: "Đo nhiệt độ mỗi giờ. Số đo ở đây là ví dụ, không phải kết quả thí nghiệm của em.", caps: [[0.8, 6.6, "Six hours pass..."], [7.6, 14, "Live peas: <b class='hi'>warmer</b>."], [9.6, 14, "Dead peas: <b class='lo'>no change</b>."]],
      cam: [[0, [0.3, 2.7, 11.4], [0, 1.95, 0]], [5.6, [-0.3, 2.7, 11.2], [0, 1.95, 0]], [8.8, [-0.2, 3.1, 5.9], [0, 3.25, 0]], [14, [0.2, 3.1, 5.7], [0, 3.25, 0]]] },
    { name: "Why", dur: 18, stack: true, flow: true, en: "In the mitochondria, glucose reacts with oxygen and releases energy. In this model, white is glucose, red is oxygen, grey is carbon dioxide and blue is water.", vi: "Trong ti thể (mitochondria), glucose phản ứng với oxygen, tạo ra carbon dioxide và nước, và giải phóng năng lượng. Hạt là mô hình: trắng = glucose, đỏ = oxygen, xám = carbon dioxide, xanh = nước.", caps: [[0.8, 5.2, "<b>Mitochondria</b> release energy from glucose."], [5.7, 11.8, "This is <b>aerobic respiration</b>:"], [6.5, 11.8, "<b style='color:#fff'>glucose</b> + <b style='color:#ff7b72'>oxygen</b> <i>→</i> <b style='color:#b9c1cd'>carbon dioxide</b> + <b style='color:#6fc0ff'>water</b>"], [12.3, 18, "Some of the energy becomes <b class='hi'>heat</b>."]],
      cam: [[0, [2.4, 1.6, 8.6], [0, -0.3, 0]], [5.5, [-0.6, 0.9, 7.9], [0, -0.35, 0]], [11.5, [-1.4, 1.1, 7.9], [0, -0.35, 0]], [18, [-2.4, 1.3, 7.8], [0, -0.35, 0]]] },
    { name: "Your body", dur: 11, en: "Your cells respire too, so your body stays warm. These colours imitate a thermal camera.", vi: "Tế bào của em cũng hô hấp nên cơ thể luôn ấm. Đây là hình như qua máy ảnh nhiệt (màu mô phỏng).", caps: [[0.8, 11, "Your cells respire too:"], [5.0, 11, "you stay <b class='hi'>warm</b>."]], cam: [[0, [2.2, 3.0, 10.4], [0, 2.1, 0]], [11, [-1.6, 3.0, 10.2], [0, 2.1, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "These peas were boiled, then left to cool. Will the temperature in the flask go up?", ans: "No! Dead cells do not respire.", vi: "Đậu đã luộc chín rồi để nguội. Nhiệt độ trong bình có tăng không?", caps: [[0.6, 10, "These peas were boiled, then cooled."], [2.6, 10, "Will they <b>warm up</b>?"], [10.5, 14, "<b class='big'>No!</b>"], [11.6, 14, "Dead cells do not respire."]],
      cam: [[0, [3.4, 2.8, 11.2], [1.3, 1.95, 0]], [10, [1.0, 2.8, 10.8], [1.3, 1.95, 0]], [12.6, [1.2, 1.7, 5.4], [1.3, 0.5, 0]], [14, [1.2, 1.7, 5.3], [1.3, 0.5, 0]]] }
  ],
  async build(S) {
    const { scene, renderer } = S; renderer.localClippingEnabled = true; await buildBody(scene); const bgA = studio("#5a7480", "#31474f", "#152026"), bgC = studio("#4a2a3a", "#2a1626", "#100812"), bgT = studio("#24104e", "#160a34", "#080418");
    const top = bench(18, 7, "#87603f"); scene.add(top); const lab = new THREE.Group(); scene.add(lab); const FL = [peaFlask(lab, -1.3, true), peaFlask(lab, 1.3, false)], CK = clock(lab); CK.g.position.set(0, 0, -1.5);
    // dish of germinating peas on wet cotton
    const dish = new THREE.Group(); scene.add(dish); const D = noBase(vessel([[1.5, 0], [1.56, 0.06], [1.58, 0.42]], { wall: 0.04 })); D.g.position.y = 0.02; dish.add(D.g); D.fill(-1); const R = rng(7), cg = new THREE.CircleGeometry(1.5, 72, 0, Math.PI * 2), pad = new THREE.LatheGeometry(v2([[0.001, 0.16], [0.3, 0.17], [0.7, 0.155], [1.1, 0.17], [1.4, 0.15], [1.5, 0.08], [1.5, 0.0]].reverse()), 90); cg.dispose();
    mesh(pad, real("peasCotton", "#f4f6f4", { roughness: 0.95, side: THREE.DoubleSide }), dish, 0, 0.03, 0); const L = []; for (let n = 0; n < 4000 && L.length < 44; n++) { const a = R() * 6.28, d = Math.sqrt(R()) * 1.32, p = V(Math.cos(a) * d, 0.29, Math.sin(a) * d); if (L.every((q) => q[0].distanceTo(p) > 0.33)) L.push([p, 1 + R() * 0.15]); } const DP = peas(dish, L, true);
    const cell = new THREE.Group(); scene.add(cell); const MI = mito(cell), bits = dots(120, 0.07, new THREE.MeshPhysicalMaterial({ color: "#fff", roughness: 0.4, clearcoat: 0.5 })); cell.add(bits.mesh); const hot = dots(60, 0.05); hot.mesh.material.transparent = true; hot.mesh.material.opacity = 0.75; cell.add(hot.mesh); const heat = new THREE.PointLight("#ff6a22", 0, 12, 1.4); heat.position.set(0, 0, 1.4); cell.add(heat);
    const BT = Array.from({ length: 120 }, (_, i) => [i % 4, R(), R() - 0.5, R() - 0.5, R(), (R() - 0.5) * 3.4]), HT = Array.from({ length: 60 }, () => [R(), R() * 6.28, R()]), CB = ["#f4f1e6", "#e5403a", "#8f97a3", "#4aa3f0"].map((c) => new THREE.Color(c)), FIRE = new THREE.Color("#ff9a3c"); // glucose, oxygen, carbon dioxide, water
    const th = mesh(B.skin.geometry, new THREE.ShaderMaterial({ ...THERMAL, transparent: true, uniforms: { uX: { value: 0 } } }), scene); th.castShadow = th.receiveShadow = false; th.frustumCulled = false; th.renderOrder = 9; const cut = new THREE.Plane(V(1, 0, 0), 0); B.skin.material.clippingPlanes = [cut];
    return function frame(k, t, time) {
      const body = k === 4; dish.visible = k === 0; lab.visible = k === 1 || k === 2 || k === 5; top.visible = k !== 3 && !body; cell.visible = k === 3; B.g.visible = th.visible = body; scene.background = k === 3 ? bgC : body ? bgT : bgA; S.key.intensity = k === 3 ? 2.1 : 2.6;
      if (k === 0) DP.put(0.25 + 0.75 * seg(t, 0.5, 8));
      else if (lab.visible) { const h = k === 1 ? 0 : k === 2 ? 6 * seg(t, 1.2, 6.6) : 0; CK.set(9 + h); FL[0].g.visible = k !== 5; CK.g.visible = k !== 5; FL[0].T.set(20 + 3.5 * h / 6); FL[1].T.set(20); }
      else if (k === 3) { const e = seg(t, 12.0, 14.6); MI.inn.emissiveIntensity = 0.42 * e * (0.9 + 0.1 * Math.sin(t * 3)); heat.intensity = 14 * e;
        BT.forEach((b, i) => { const inn = b[0] < 2, q = (t * 0.17 + b[1]) % 1, s = b[0] % 2 ? 1 : -1, born = inn ? t * 0.17 + b[1] : (t - 4) * 0.17 + b[1] - 1 + 0.9, far = V(s * (3.9 + b[4]), (inn ? 1 : -1) * (1.2 + b[4] * 0.9) + b[2], 1.2 + b[3]), core = V(b[5], b[2] * 1.1, 0.55 + b[3] * 0.3), f = inn ? q : 1 - q; const p = far.lerp(core, f * f * (3 - 2 * f)); bits.set(i, p, born < 0 ? 0 : Math.min(1, q * 6, (1 - q) * 6) * (b[0] === 0 ? 1.6 : 1), CB[b[0]]); }); bits.done();
        HT.forEach((a, i) => { const q = (t * 0.3 + a[0]) % 1, d = 0.6 + 2.3 * q; hot.set(i, V(Math.cos(a[1]) * d * 1.4, Math.sin(a[1]) * d * 0.9, 0.7 + a[2] * 0.8), e * (1 - q) * 0.75, FIRE); }); hot.done();
      } else if (body) { const x = lerp(-2.7, 2.7, seg(t, 1.6, 5.2)); poseBody({ r: 0.3 + 0.3 * Math.sin(time * 1.3), d: 0, skin: 1 }); th.material.uniforms.uX.value = x; cut.constant = -x; }
    };
  }
};
