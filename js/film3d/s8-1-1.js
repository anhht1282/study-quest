// Film "Where does the air go?" - Science 8, topic 1.1 The human respiratory system: the path of the air and its parts.
import { THREE, V, clamp, lerp, seg, lin, smooth, rng, chestMove, real, fade, mesh, sphere, cyl, std, studio, backdrop, radial, dots, label, bench, LOOKS } from "./core.js";
import { B, buildBody, poseBody } from "./body.js";

LOOKS.respSac = `float n = fbm(q * 5.), s = vn(q * 30.); hgt = .010 * n + .004 * s; tint = mix(vec3(.86, .66, .66), vec3(1.08, 1.02, 1.), n * 1.4) * (.92 + .14 * s);`;
LOOKS.respDuct = `float s = .5 + .5 * sin(q.y * 46. + 3. * vn(q * 4.)), n = vn(q * 26.); hgt = .012 * s + .004 * n; tint = mix(vec3(.80, .62, .60), vec3(1.08, 1., .98), .6 * s + .4 * n);`;
LOOKS.respVein = `float n = fbm(q * 9.); hgt = .004 * n; tint = vec3(.8 + .4 * n);`;
LOOKS.respPlastic = `hgt = .001 * vn(q * 50.); tint = vec3(.94 + .1 * fbm(q * 4.));`;
LOOKS.respIron = `float n = fbm(q * 8.); hgt = .006 * n + .002 * vn(q * 60.); tint = vec3(.7 + .5 * n);`;

/** a name on a card with a thin line to the part: show(camera, 0..1, anchor, card position). Always faces the camera, always the same size on screen */
export function tag(text, parent, { h = 0.07, color = "#ffffff", bg = "rgba(10,26,38,.86)" } = {}) {
  const g = new THREE.Group(), w = 0.55 + text.length * 0.27, L = label(text, { w, h: 0.62, bg, color, size: 0.66, round: 0.28 }); parent.add(g); g.add(L);
  L.material = new THREE.MeshBasicMaterial({ map: L.material.map, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }); L.renderOrder = 31; L.receiveShadow = false;
  const M = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, depthTest: false, depthWrite: false, toneMapped: false }), line = new THREE.Mesh(cyl(1, 1, 1, 8), M), dot = new THREE.Mesh(sphere(1, 14, 10), M); line.renderOrder = dot.renderOrder = 30; g.add(line, dot);
  const Y = V(0, 1, 0), D = V(0, 0, 0); g.visible = false;
  return { g, show(cam, p, a, b) {
    g.visible = p > 0.01; if (!g.visible) return; const k = cam.position.distanceTo(b) * 2 * Math.tan(cam.fov * Math.PI / 360) * h / 0.62;
    L.position.copy(b); L.quaternion.copy(cam.quaternion); L.scale.setScalar(k); D.copy(b).sub(a); const len = D.length(); line.position.copy(a).addScaledVector(D, 0.5); line.quaternion.setFromUnitVectors(Y, D.normalize()); line.scale.set(k * 0.028, len, k * 0.028); dot.position.copy(a); dot.scale.setScalar(k * 0.085); L.material.opacity = M.opacity = p;
  } };
}

// ------------------------------------------------------------------ the windpipe's rings and the path of the air
const TR = [[0, 2.62, 0.09], [0, 2.42, 0.08], [0, 2.19, 0.03], [-0.01, 1.98, -0.02], [-0.01, 1.75, -0.08], [0.02, 1.55, -0.15]].map((p) => V(...p));
function buildRings(parent) { // C-shaped rings, open at the back, as in the real windpipe
  const C = new THREE.CatmullRomCurve3(TR), g = new THREE.Group(); parent.add(g);
  const arc = new THREE.CatmullRomCurve3(Array.from({ length: 25 }, (_, i) => { const a = lerp(-0.72, 0.72, i / 24) * Math.PI; return V(Math.sin(a) * 0.128, 0, Math.cos(a) * 0.122); })), geo = new THREE.TubeGeometry(arc, 48, 0.014, 10); geo.scale(1, 1.9, 1);
  const still = real("respVein", "#dfe8e2", { roughness: 0.32, clearcoat: 0.5, emissive: "#3fb8ff", emissiveIntensity: 0 });
  for (let k = 0; k < 14; k++) { const u = 0.06 + k * 0.066, p = C.getPoint(u), t = C.getTangent(u), o = mesh(geo, still, g, p.x, p.y, p.z); o.quaternion.setFromUnitVectors(V(0, -1, 0), t); }
  return { g, mat: still };
}
/** shortest ways over the surface of the bronchi from the windpipe to far ends: the air runs along the real branches */
function airWays(geo, start, n) {
  const P = geo.attributes.position, W = geo.attributes.aW, I = geo.index.array, id = new Map(), map = new Int32Array(P.count), pts = [], wt = [], near = [];
  for (let i = 0; i < P.count; i++) { const k = P.getX(i).toFixed(3) + "," + P.getY(i).toFixed(3) + "," + P.getZ(i).toFixed(3); let j = id.get(k); if (j == null) { j = pts.length; id.set(k, j); pts.push(V(P.getX(i), P.getY(i), P.getZ(i))); wt.push(W.getX(i)); near.push([]); } map[i] = j; }
  for (let i = 0; i < I.length; i += 3) for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) { const x = map[I[i + a]], y = map[I[i + b]]; if (x !== y) { near[x].push(y); near[y].push(x); } }
  // the two lungs are separate pieces of the scan: start once in each
  const first = [-1, 1].map((sd) => { let s = -1; pts.forEach((p, i) => { if (p.x * sd > 0.03 && (s < 0 || p.distanceTo(start) < pts[s].distanceTo(start))) s = i; }); return s; });
  const d = new Float32Array(pts.length).fill(1e9), from = new Int32Array(pts.length).fill(-1), q = [...first]; first.forEach((s) => { d[s] = 0; });
  for (let h = 0; h < q.length && h < 400000; h++) { const a = q[h]; for (const b of near[a]) { const e = d[a] + pts[a].distanceTo(pts[b]); if (e < d[b] - 1e-4) { d[b] = e; from[b] = a; q.push(b); } } }
  const ends = [], R = rng(12), ok = pts.map((_, i) => i).filter((i) => d[i] < 1e8 && d[i] > 0.9);
  for (let k = 0; k < n && ok.length; k++) { let best = -1, bd = -1; for (let j = 0; j < 260; j++) { const c = ok[Math.floor(R() * ok.length)]; let m = 9; for (const e of ends) m = Math.min(m, pts[e].distanceTo(pts[c])); if (m > bd) { bd = m; best = c; } } ends.push(best); }
  return { ways: ends.map((e) => { const w = []; for (let i = e; i >= 0; i = from[i]) w.push(i); w.reverse(); let c = w.map((i) => pts[i].clone()); c[0].copy(start); for (let r = 0; r < 5; r++) c = c.map((p, i) => i && i < c.length - 1 ? p.clone().multiplyScalar(2).add(c[i - 1]).add(c[i + 1]).multiplyScalar(0.25) : p); const m = Math.max(2, Math.min(26, Math.round(c.length / 3))), pick = Array.from({ length: m }, (_, i) => Math.round(i / (m - 1) * (c.length - 1))); return { P: pick.map((i) => c[i]), W: pick.map((i) => wt[w[i]]) }; }) };
}

// ------------------------------------------------------------------ air sacs at the end of a bronchiole, with their net of blood vessels
const sac = {};
function buildSacs(scene, hq) {
  const g = sac.g = new THREE.Group(); scene.add(g); const R = rng(41), T = (pts) => new THREE.CatmullRomCurve3(pts.map((p) => V(...p)));
  const trunk = T([[-0.5, 5.4, -0.5], [-0.25, 4.2, -0.2], [0, 3.1, 0], [0, 2.4, 0]]), ends = [[[0, 2.6, 0], [-0.5, 2.0, 0.1], [-1.15, 1.45, 0.15], [-1.5, 1.05, 0.15]], [[0, 2.6, 0], [0.5, 2.05, 0.05], [1.2, 1.6, 0], [1.6, 1.25, 0]], [[0, 2.6, 0], [0.05, 1.9, 0.1], [0.05, 1.1, 0.2], [0.1, 0.3, 0.25]]].map(T);
  const skin = real("respDuct", "#d98f88", { roughness: 0.4, clearcoat: 0.5, clearcoatRoughness: 0.3 });
  mesh(new THREE.TubeGeometry(trunk, 60, 0.3, 28), skin, g); ends.forEach((c) => mesh(new THREE.TubeGeometry(c, 44, 0.21, 24), skin, g)); mesh(sphere(0.31), skin, g, 0, 2.45, 0).scale.set(1, 1.1, 1);
  const balls = []; const mid = [V(-1.75, 0.35, 0.15), V(1.85, 0.6, 0), V(0.1, -0.75, 0.3)];
  mid.forEach((c, m) => { const n = 17; for (let k = 0; k < n; k++) { const y = 1 - 2 * (k + 0.5) / n, a = k * 2.39996 + m, r = Math.sqrt(1 - y * y), s = 0.40 + 0.07 * R(); balls.push({ c: V(c.x + Math.cos(a) * r * 0.62, c.y + y * 0.72, c.z + Math.sin(a) * r * 0.62), r: s, m }); } });
  const mat = real("respSac", "#e9a29c", { roughness: 0.34, clearcoat: 0.7, clearcoatRoughness: 0.22, sheen: 0.4, sheenColor: "#ffb7a8" }); balls.forEach((b) => mesh(sphere(b.r, 40, 28), mat, g, b.c.x, b.c.y, b.c.z));
  // vessels lie in the grooves where two sacs touch: the part of their common circle that is outside every other sac
  const red = new THREE.Color("#c9201c"), blue = new THREE.Color("#3a4fae"), col = new THREE.Color(), vm = real("respVein", "#ffffff", { roughness: 0.35, clearcoat: 0.6, vertexColors: true }); sac.runs = [];
  for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
    const a = balls[i], b = balls[j], n = b.c.clone().sub(a.c), d = n.length(); if (d >= a.r + b.r || a.m !== b.m) continue; n.divideScalar(d);
    const h = (d * d + a.r * a.r - b.r * b.r) / (2 * d), rr = Math.sqrt(Math.max(0, a.r * a.r - h * h)), o = a.c.clone().addScaledVector(n, h), u = V(n.y, n.z, n.x).cross(n).normalize(), w = n.clone().cross(u), N = 40, pt = (k) => o.clone().addScaledVector(u, Math.cos(k / N * 6.2832) * (rr + 0.012)).addScaledVector(w, Math.sin(k / N * 6.2832) * (rr + 0.012)), out = (k) => { const p = pt(k); return balls.every((e, q) => q === i || q === j || p.distanceTo(e.c) > e.r - 0.02); };
    let s = 0; while (s < N && out(s)) s++; if (s === N) continue; let run = [];
    for (let k = s; k <= s + N; k++) { if (out(k % N)) run.push(pt(k % N)); else { if (run.length > 3) { const c = new THREE.CatmullRomCurve3(run), G = new THREE.TubeGeometry(c, run.length * 2, 0.04, 8), P = G.attributes.position, C = new Float32Array(P.count * 3); for (let q = 0; q < P.count; q++) { col.copy(blue).lerp(red, smooth(-0.55, 0.55, P.getX(q) - mid[a.m].x + 0.25 * Math.sin(P.getY(q) * 5))); col.toArray(C, q * 3); } G.setAttribute("color", new THREE.BufferAttribute(C, 3)); mesh(G, vm, g); sac.runs.push({ c, m: a.m }); } run = []; } }
  }
  // the two bigger vessels that bring and take the blood
  [[blue, -0.36], [red, 0.36]].forEach(([c, dx], z) => { const m = real("respVein", c, { roughness: 0.35, clearcoat: 0.6 }); mesh(new THREE.TubeGeometry(T([[-0.5 + dx * 1.3, 5.4, -0.25], [-0.25 + dx * 1.3, 4.2, 0.05], [dx * 1.2, 3.0, 0.2], [dx * 0.95, 2.5, 0.22]]), 50, 0.12, 16), m, g);
    ends.forEach((e, k) => { const E = mid[k], s = z ? 1 : -1; mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(dx * 0.95, 2.52, 0.22), e.getPoint(0.4).add(V(s * 0.17, 0.1, 0.22)), e.getPoint(0.8).add(V(s * 0.24, 0.02, 0.2)), V(E.x + s * 0.55, E.y + 0.75, E.z + 0.45), V(E.x + s * 0.5, E.y + 0.1, E.z + 0.3)]), 50, 0.07, 12), m, g); }); });
  const n = hq ? 90 : 60, D = sac.d = dots(n, 0.062); D.mesh.material = D.mesh.material.clone(); Object.assign(D.mesh.material, { transparent: true, depthTest: false, depthWrite: false }); D.mesh.renderOrder = 7; g.add(D.mesh);
  sac.p = Array.from({ length: n }, (_, k) => { const m = k % 3, own = balls.filter((b) => b.m === m), b = own[Math.floor(R() * own.length)], runs = sac.runs.filter((r) => r.m === m && r.c.getPoint(0.5).z > mid[m].z), r = runs[Math.floor(R() * runs.length)]; return { m, b, r, d: k / n, o: V(R() - 0.5, R() - 0.5, R() - 0.5), ox: k % 5 < 2 }; }); sac.trunk = trunk; sac.ends = ends; sac.n = n;
}
const WHITE = new THREE.Color("#f3fbff"), OXY = new THREE.Color("#3fd0ff");
function poseSacs(t) {
  sac.p.forEach((p, k) => {
    const q = clamp((t - 0.6 - p.d * 3.2) / 3.4), x = seg(t, 7.2 + p.d * 1.6, 9.6 + p.d * 1.6); let h; if (q < 0.45) h = sac.trunk.getPoint(q / 0.45).addScaledVector(p.o, 0.3); else if (q < 0.75) h = sac.ends[p.m].getPoint((q - 0.45) / 0.3).addScaledVector(p.o, 0.2); else h = sac.ends[p.m].getPoint(1).lerp(p.b.c.clone().addScaledVector(p.o, 0.35), (q - 0.75) / 0.25);
    if (p.ox && x > 0) h.lerp(p.r.c.getPoint(lerp(0.2, 0.8, lin(t, 9 + p.d, 13))), x); sac.d.set(k, h, q > 0.001 ? 1 : 0, p.ox ? OXY : WHITE);
  }); sac.d.done();
}

// ------------------------------------------------------------------ everyday: a hose with rings and a soft tube without rings
const hose = {};
function buildHose(scene) {
  const g = hose.g = new THREE.Group(); scene.add(g); g.add(bench(16, 9, "#8f6340")); const NZ = 150, NA = 48;
  const grid = (mat, seg = NZ) => { const idx = [], n = (seg + 1) * (NA + 1); for (let i = 0; i < seg; i++) for (let j = 0; j < NA; j++) { const a = i * (NA + 1) + j; idx.push(a, a + NA + 1, a + 1, a + 1, a + NA + 1, a + NA + 2); } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3)); G.setIndex(idx); const o = mesh(G, mat, g); o.frustumCulled = false; return o; };
  // cross-section: height squash s (1 round, 0 flat) with the same way round
  const shape = (o, x0, prof, sq) => { const P = o.geometry.attributes.position; prof.forEach(([z, r], i) => { const s = sq(z), ry = r * s, rx = Math.sqrt(Math.max(0, 2 * r * r - ry * ry)) * lerp(1.1, 1, s), base = 0.5 * s + (1 - s) * 0.02; for (let j = 0; j <= NA; j++) { const a = j / NA * 6.28319; P.setXYZ(i * (NA + 1) + j, x0 + Math.cos(a) * rx, base + Math.sin(a) * ry + 0.02, z); } }); P.needsUpdate = true; o.geometry.computeVertexNormals(); };
  const Z = Array.from({ length: NZ + 1 }, (_, i) => lerp(1.9, -3.2, i / NZ)), grey = real("respPlastic", "#59636e", { roughness: 0.42, clearcoat: 0.3, side: THREE.DoubleSide }), soft = real("respPlastic", "#d9774f", { roughness: 0.32, clearcoat: 0.5, side: THREE.DoubleSide });
  const rib = grid(grey); shape(rib, -1.35, Z.map((z) => [z, 0.44 + 0.055 * Math.sin(z * 26)]), () => 1);
  const cuff = mesh(new THREE.LatheGeometry([[0.41, 0], [0.54, 0], [0.56, 0.03], [0.56, 0.42], [0.53, 0.46], [0.47, 0.46]].map((p) => new THREE.Vector2(...p)), 56), real("respPlastic", "#23292f", { roughness: 0.35, clearcoat: 0.5, side: THREE.DoubleSide }), g, -1.35, 0.56, 2.05); cuff.rotation.x = -Math.PI / 2;
  const out = grid(soft), inn = grid(soft); hose.squash = (s) => { const sq = (z) => 1 - s * lerp(0.62, 0.93, Math.exp(-z * z * 0.9)); shape(out, 1.35, Z.map((z) => [z, 0.47]), sq); shape(inn, 1.35, Z.map((z) => [z, 0.42]), sq); };
  const iron = real("respIron", "#4b5157", { metalness: 0.8, roughness: 0.45 }), wt = new THREE.LatheGeometry([[0.001, 0], [0.5, 0], [0.55, 0.05], [0.55, 0.62], [0.5, 0.68], [0.2, 0.7], [0.1, 0.78], [0.09, 0.9], [0.001, 0.92]].map((p) => new THREE.Vector2(...p)), 56);
  hose.w = [-1.35, 1.35].map((x) => { const o = new THREE.Group(); o.position.set(x, 0, 0); g.add(o); mesh(wt, iron, o); const r = mesh(new THREE.TorusGeometry(0.13, 0.032, 12, 32), iron, o, 0, 1.0, 0); r.castShadow = true; mesh(cyl(0.018, 0.018, 8, 8), std("#d8c7a0"), o, 0, 5.1, 0); return o; });
  hose.bg = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#c9d6da"); l.addColorStop(1, "#8fa3a8"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); radial(c, 640, 150, 420, [[0, "rgba(255,250,235,.75)"], [1, "rgba(255,250,235,0)"]]); });
}
function poseHose(t) {
  const s = seg(t, 4.6, 7.6); hose.squash(s); const flat = 1 - s * 0.93, top = 0.5 * flat + (1 - flat) * 0.02 + 0.47 * flat + 0.02;
  hose.w[0].position.y = lerp(4.6, 1.0, seg(t, 1.6, 4.4)); hose.w[1].position.y = lerp(4.6, 0.99, seg(t, 1.6, 4.4)) - (0.99 - top);
}

const QS = [2.3, 2.5, 3.3], QT = [0, 2.15, 0];
export default {
  id: "s8-1-1", book: "s8", sec: "1.1", title: { en: "Where does the air go?", vi: "Không khí đi đâu trong cơ thể?" }, credit: "Anatomy: BodyParts3D © 2008 DBCLS, CC BY-SA 2.1 JP",
  scenes: [
    { name: "Question", dur: 9, en: "You breathe in through your nose or mouth. Where does the air go next?", vi: "Em hít vào qua mũi hoặc miệng. Sau đó không khí đi đâu?", caps: [[0.8, 9, "You breathe in. Where does the <b>air</b> go?"]],
      cam: [[0, [6.2, 3.3, 9.6], [0, 2.6, 0.2]], [4, [6.0, 3.1, 9.0], [0, 2.4, 0.2]], [9, [5.0, 2.8, 8.4], [0, 1.9, 0.1]]] },
    { name: "Windpipe", dur: 13, flow: true, en: "First, air passes through the larynx, or voicebox. Then it enters the windpipe. Stiff rings of cartilage keep this tube open.", vi: "Thanh quản (hộp thanh âm) ở trên cùng. Bên dưới là khí quản, có các vòng sụn cứng giữ cho ống luôn mở.", caps: [[0.8, 4.8, "First: the <b>larynx</b>, your voicebox."], [5.4, 13, "Rings of <b>cartilage</b> keep the <b>windpipe</b> open."]],
      cam: [[0, [2.4, 3.0, 3.9], [0, 2.5, 0]], [4.4, [2.0, 2.9, 3.2], [0, 2.5, 0]], [7.4, QS, QT], [13, [1.5, 2.4, 3.6], QT]] },
    { name: "Bronchi", dur: 13, flow: true, en: "The windpipe divides into two bronchi, one for each lung. Then the bronchi divide into thinner and thinner tubes, called bronchioles.", vi: "Khí quản chia thành hai phế quản, mỗi phổi một ống. Mỗi phế quản lại chia thành nhiều tiểu phế quản nhỏ dần.", caps: [[0.8, 5.6, "Two <b>bronchi</b>: one to each lung."], [6.2, 13, "They divide into thin <b>bronchioles</b>."]],
      cam: [[0, [0.8, 2.0, 6.2], [0, 1.3, 0]], [5, [0, 1.7, 6.6], [0, 1.0, 0]], [9.5, [-1.6, 1.4, 5.4], [-0.25, 0.85, 0]], [13, [-2.0, 1.1, 4.8], [-0.4, 0.75, 0]]] },
    { name: "Air sacs", dur: 13, flow: true, en: "The bronchioles end in tiny air sacs, with blood vessels all around them. Here, oxygen goes into the blood. This picture is greatly enlarged.", vi: "Tiểu phế quản kết thúc ở các túi khí rất nhỏ, có mạch máu bao quanh. Hình đã được phóng to rất nhiều.", caps: [[0.8, 6.4, "They end in tiny <b>air sacs</b>."], [7.0, 13, "Here, <b class='lo'>oxygen</b> goes into the blood."]],
      cam: [[0, [1.6, 3.6, 11], [0, 1.9, 0]], [4.6, [0.6, 1.8, 9.8], [0, 0.55, 0]], [8.4, [1.2, 1.0, 7.4], [0.2, -0.1, 0.2]], [13, [2.0, 1.0, 7.0], [0.25, -0.1, 0.2]]] },
    { name: "Hose", dur: 12, en: "A vacuum cleaner hose has stiff rings too, so it stays open. A soft tube without rings closes.", vi: "Ống máy hút bụi cũng có các vòng cứng nên không bị bẹp. Ống mềm không có vòng thì bẹp lại.", caps: [[0.8, 12, "Vacuum hose: rings keep it <b>open</b>."], [7.4, 12, "No rings: it <b class='hi'>closes</b>."]],
      cam: [[0, [0.6, 2.9, 8.4], [0, 0.95, 0.4]], [5, [0.3, 2.3, 7.4], [0, 0.85, 0.6]], [12, [0, 2.0, 7.0], [0, 0.8, 0.6]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], stack: true, en: "Look at the rings around the windpipe. What are they made of, and what do they do?", ans: "Cartilage! It keeps the windpipe open.", vi: "Những vòng này làm bằng gì? Chúng có tác dụng gì?", caps: [[0.6, 10, "These rings keep it open."], [2.4, 10, "What are they <b>made of</b>?"], [10.5, 14, "<b class='big'>Cartilage!</b>"]],
      cam: [[0, [1.8, 2.6, 3.5], [0, 2.05, 0]], [10, [0.6, 2.4, 3.4], [0, 2.05, 0]], [10.01, [-1.2, 2.6, 2.7], [0, 2.1, 0]], [14, [-1.7, 2.6, 2.6], [0, 2.1, 0]]] }
  ],
  async build(S) {
    const { scene, camera } = S; await buildBody(scene); const rings = buildRings(B.g); buildSacs(scene, S.hq !== false); buildHose(scene); const bg = scene.background = studio(), bgSac = studio("#6b2f35", "#38161c", "#14070b");
    const NW = 64, air = airWays(B.bronchi.geometry, V(0.02, 1.5, -0.16), NW), HEAD = new THREE.CatmullRomCurve3([V(0, 3.45, 2.5), V(0, 3.45, 1.8), V(0, 3.5, 1.15), V(0, 3.5, 0.75), V(0, 3.25, 0.3), V(0, 2.9, 0.14), ...TR]); air.ways.forEach((w) => { w.c = new THREE.CatmullRomCurve3(w.P); });
    const n = 220, D = dots(n, 0.024); D.mesh.material = D.mesh.material.clone(); Object.assign(D.mesh.material, { transparent: true, depthTest: false, depthWrite: false }); D.mesh.renderOrder = 7; B.g.add(D.mesh); const R = rng(5), P = Array.from({ length: n }, (_, k) => ({ w: air.ways[k % air.ways.length], d: (k * 0.618034) % 1, o: V(R() - 0.5, R() - 0.5, R() - 0.5) }));
    const flow = (t, head, r, z) => P.forEach((p, k) => { // head: seconds from the nose to the fork; the stream repeats
      const T = head + 3.6, q = (t / T + p.d) % 1 * T, i = lin(q, head, T); let h, s = 1;
      if (q < head) { const f = q / head, wide = 0.09 + 0.5 * (1 - smooth(0.02, 0.22, f)); h = HEAD.getPoint(f).addScaledVector(p.o, wide); s = Math.min(1, f * 14); } else { h = p.w.c.getPoint(i).addScaledVector(p.o, 0.09 * (1 - i)); const m = p.w.W, a = i * (m.length - 1), j = Math.floor(a); h = chestMove(h, lerp(m[j], m[Math.min(j + 1, m.length - 1)], a - j), r, r); s = Math.min(1, (1 - i) * 8) * lerp(1, 0.75, i); }
      D.set(k, h, s * z, WHITE);
    });
    const tg = {}, thin = air.ways.filter((w) => w.P[w.P.length - 1].z > 0.2 && w.P[w.P.length - 1].x < -0.7).map((w) => w.c.getPoint(0.9)).sort((a, b) => Math.abs(a.y - 0.9) - Math.abs(b.y - 0.9))[0] || V(-0.9, 0.9, 0.3); ["larynx", "trachea", "bronchus", "bronchiole", "air sacs", "blood vessels"].forEach((x) => { tg[x] = tag(x, scene); }); tg.b2 = tag("bronchus", scene);
    return function frame(k, t, time) {
      const body = k < 3 || k === 5; B.g.visible = body; sac.g.visible = k === 3; hose.g.visible = k === 4; scene.background = k === 3 ? bgSac : k === 4 ? hose.bg : bg; Object.values(tg).forEach((x) => { x.g.visible = false; });
      S.key.intensity = k === 4 ? 2.3 : 2.6; S.hemi.intensity = k === 4 ? 0.8 : 0.45; S.rim.intensity = k === 4 ? 1 : 2.4; S.fill.intensity = 0.7; S.rim.color.set(k === 3 ? "#ff9d8f" : "#8fd0ff");
      if (k === 3) { poseSacs(t); tg["air sacs"].show(camera, seg(t, 2.4, 3.2) * (1 - seg(t, 6, 6.6)), V(1.95, 0.7, 0.75), V(2.95, 1.95, 0.5)); return; } if (k === 4) { poseHose(t); return; }
      const o = { ribs: 0, lungs: 0.7, muscle: 0, airOn: true }; let g = 0; rings.g.visible = true;
      if (k === 0) { o.skin = 1 - seg(t, 3.6, 6.0); o.r = o.d = 0.3 * seg(t, 1, 4); }
      else if (k === 1) { o.lungs = 0.35; g = seg(t, 5.6, 6.8) * (1 - 0.5 * seg(t, 10, 12)); tg.larynx.show(camera, seg(t, 1.0, 1.8) * (1 - seg(t, 5.0, 5.6)), V(0.1, 2.72, 0.25), V(0.95, 2.95, 0.3)); tg.trachea.show(camera, seg(t, 6.6, 7.4), V(0.1, 2.05, 0.05), V(0.85, 2.35, 0.2)); }
      else if (k === 2) { o.lungs = 0.3; o.r = o.d = 0.25 * seg(t, 1, 5); const a = seg(t, 1.6, 2.4) * (1 - seg(t, 5.4, 6)); tg.bronchus.show(camera, a, V(-0.3, 1.28, -0.12), V(-1.15, 2.35, 0)); tg.b2.show(camera, a, V(0.32, 1.28, -0.12), V(1.15, 2.35, 0)); tg.bronchiole.show(camera, seg(t, 8.6, 9.6), thin, V(-1.55, 1.75, 0.6)); }
      else { o.lungs = 0.35; g = 0.35 + 0.35 * seg(t, 10.2, 11); }
      const head = k === 0 || k === 1 ? 3.4 : 1.6; poseBody(o); D.mesh.visible = (k !== 0 || t > 4) && k !== 5; if (k === 0) D.mesh.material.opacity = seg(t, 4.0, 5.4); else D.mesh.material.opacity = 1; flow(time, head, o.r || 0, k === 1 ? 0.62 : 1); D.done();
      B.trachea.visible = true; B.trachea.material.color.set("#d98f86"); if (k === 5 || k === 1) fade(B.trachea, 1); rings.mat.emissiveIntensity = 0.55 * g; B.heart.visible = k === 0 && t > 3.6; B.diaphragm.visible = k !== 1 && B.diaphragm.visible;
    };
  }
};
