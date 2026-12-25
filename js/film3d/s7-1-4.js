// Film "What is your heart made of?" - Science 7, topic 1.4 Cells, tissues and organs: cell, tissue, organ, organ system.
import { THREE, V, clamp, lerp, seg, lin, smooth, rng, real, fade, mesh, sphere, cyl, std, backdrop, radial, bench, move, LOOKS } from "./core.js";
import { B, buildBody, poseBody } from "./body.js";
import { tag } from "./s8-1-1.js";
import { sweep, lump } from "./s7-1-3.js";

LOOKS.s714cell = `float s = .5 + .5 * sin(q.x * 30. + .8 * vn(q * 5.)), n = vn(q * vec3(2.5, 9., 9.)); hgt = .016 * s + .008 * n; tint = mix(vec3(.62, .46, .44), vec3(1.14, 1., .96), .75 * s + .25 * n);`;
LOOKS.s714heart = `float n = fbm(q * 1.7), s = vn(vec3(q.x * 9. + q.y * 7., q.y * 9. - q.x * 7., q.z * 4.)); float f = smoothstep(.50, .62, n); hgt = .035 * n + .010 * s * (1. - f) + .02 * f; tint = mix(vec3(.72, .50, .47) + .42 * s, vec3(1.42, 2.9, 1.75) * (.85 + .25 * s), .75 * f);`;
LOOKS.s714cut = `float r = length(q.xy), a = atan(q.y, q.x), s = vn(vec3(r * 26., a * 3., 1.)), n = vn(q * 9.); hgt = .02 * s + .01 * n; tint = mix(vec3(.66, .46, .43), vec3(1.18, 1.02, .98), .65 * s + .35 * n);`;
LOOKS.s714fat = `float n = vn(q * 11.), s = vn(q * 26.); hgt = .04 * n + .012 * s; tint = vec3(.86 + .22 * n) * (.94 + .1 * s);`;
LOOKS.s714cave = `float n = vn(vec3(q.x * 9., q.y * 9., q.z * 2.5)); hgt = .06 * n; tint = vec3(.45 + .75 * n);`;
LOOKS.s714carrot = `float r = vn(vec3(q.x * 2., q.y * 15., q.z * 2.)), n = vn(q * 6.), l = smoothstep(.70, .80, vn(vec3(q.x * 3., q.y * 24., q.z * 3.) + 5.)); hgt = .02 * r - .02 * l; tint = mix(vec3(.88, .80, .72), vec3(1.08, 1.04, 1.), .5 * r + .5 * n) * (1. - .28 * l);`;
// a cut carrot: thin skin, orange ring, light line, paler core
LOOKS.s714slice = `float r = length(q.xz) * (1. + .05 * sin(atan(q.z, q.x) * 5.)), a = atan(q.z, q.x), ray = vn(vec3(cos(a) * 16., sin(a) * 16., r * 3.)), n = vn(q * 22.); float core = smoothstep(.30, .285, r), line = smoothstep(.035, .0, abs(r - .30)), skin = smoothstep(.60, .625, r);
  hgt = .006 * n - .012 * line; tint = mix(vec3(1., .92, .80) * (.90 + .20 * ray), vec3(1.05, 1.28, 1.6) * (.88 + .2 * ray), core); tint = mix(tint, vec3(1.08, 1.75, 2.6), .8 * line); tint = mix(tint, vec3(.80, .66, .55), skin);`;
LOOKS.s714earth = `float n = vn(q * 5.), s = vn(q * 28.); hgt = .05 * n + .02 * s; tint = vec3(.6 + .5 * n) * (.8 + .4 * s);`;

const M4 = new THREE.Matrix4(), QA = new THREE.Quaternion(), S3 = V(1, 1, 1), E3 = new THREE.Euler(), Z = V(0, 0, 1);
/** the squeeze of the heart: 0 relaxed, 1 squeezed */
const beat = (t) => { const p = ((t * 1.05) % 1 + 1) % 1; return smooth(0, 0.14, p) * (1 - smooth(0.2, 0.55, p)); };

// ------------------------------------------------------------------ heart muscle cells: striped, branched, joined end to end
const tis = {}, CLN = 3.3, ROW = 1.12;
function buildTissue(scene, hq) {
  const g = tis.g = new THREE.Group(); scene.add(g); const R = rng(5), arm = (pts, r0, r1, flat0, flat1) => { const c = new THREE.CatmullRomCurve3(pts); return sweep((u) => c.getPoint(u), (u) => { const x = Math.min(u, 1 - u) / 0.035, e = x < 1 ? Math.sqrt(Math.max(0.0001, 1 - (1 - x) ** 2)) : 1, w = lerp(r0, r1, u) * (x < 0.4 ? e / 0.8 * 0.86 : 0.86 + 0.14 * Math.min(1, (x - 0.4) / 0.6)) * (1 + 0.05 * Math.sin(u * 9)); return [w, w]; }, hq ? 60 : 44, hq ? 24 : 16, Z); };
  const close = (x, y, z, r) => { const d = new THREE.SphereGeometry(r, 26, 14); d.scale(0.12, 1, 1); return { d, p: V(x, y, z) }; };
  const cell = (seed) => { const H = CLN / 2 - 0.03, q = new THREE.Group(), up = seed % 2 ? 1 : -1; return { body: arm([V(-H, 0, 0), V(-H * 0.4, 0.06 * up, 0.05), V(H * 0.4, -0.05 * up, 0), V(H, 0, 0)], 0.43, 0.42, 1, 1), limb: arm([V(-0.25, 0.1 * up, 0.02), V(0.35, 0.42 * up, 0.04), V(0.95, ROW * 0.82 * up, 0.02), V(1.62, ROW * up, 0)], 0.33, 0.36, 1, 1), up }; };
  const mat = () => real("s714cell", "#d0574a", { roughness: 0.36, clearcoat: 0.5, clearcoatRoughness: 0.25, side: THREE.DoubleSide }), nm = real("s714fat", "#6b3fa3", { roughness: 0.4 }), ng = sphere(1, 26, 18);
  const forms = [cell(0), cell(1)], disc = close(0, 0, 0, 0.405), dm = std("#7c2524", { roughness: 0.5 });
  // the first cell
  const f = forms[1], one = tis.one = new THREE.Group(); g.add(one); tis.m1 = [mesh(f.body, mat(), one), mesh(f.limb, mat(), one)]; const n1 = mesh(ng, nm, one, 0.72, 0, 0.08); n1.scale.set(0.4, 0.2, 0.2); 
  // its neighbours, three layers deep
  const spots = []; for (let l = 0; l < 3; l++) for (let j = -5; j <= 5; j++) for (let i = -4; i <= 4; i++) { if (l === 0 && i === 0 && j === 0) continue; spots.push([i * CLN + (j % 2 ? 1.64 : 0) + l * 1.1, j * ROW + (l % 2) * 0.55, -l * 0.95, i, j]); }
  tis.many = [0, 1].map((w) => { const L = spots.filter((s) => Math.abs(s[4]) % 2 === w), F = forms[1 - w], ms = [F.body, F.limb].map((G) => { const m = new THREE.InstancedMesh(G, mat(), L.length); L.forEach((s, k) => { M4.makeTranslation(s[0], s[1], s[2]); m.setMatrixAt(k, M4); }); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; g.add(m); return m; }); return ms; }).flat();
  const nu = tis.nu = new THREE.InstancedMesh(ng, nm, spots.length), dd = tis.dd = new THREE.InstancedMesh(disc.d, dm, spots.length); spots.forEach((s, k) => { M4.compose(V(s[0] + 0.72, s[1], s[2] + 0.08), QA.identity(), S3.set(0.4, 0.2, 0.2)); nu.setMatrixAt(k, M4); if (s[2] === 0) M4.makeTranslation(s[0] + CLN / 2, s[1], s[2]); else M4.makeScale(0, 0, 0); dd.setMatrixAt(k, M4); }); nu.frustumCulled = dd.frustumCulled = false; g.add(nu, dd);
}
function poseTissue(t, time, all) {
  const b = beat(time); tis.g.scale.set(1 - 0.13 * b, 1 + 0.06 * b, 1 + 0.06 * b); tis.m1.forEach((m) => { fade(m, 0.74, 0.5); m.material.depthWrite = true; m.renderOrder = 5; });
  tis.many.forEach((m) => { fade(m, 0.8 * all, 0.4); m.material.depthWrite = true; m.renderOrder = 5; }); tis.nu.visible = tis.dd.visible = all > 0.3; const s = clamp((all - 0.3) / 0.5); tis.nu.material.opacity = 1; tis.dd.scale.setScalar(1); tis.nu.count = tis.dd.count = Math.floor(tis.nu.instanceMatrix.count * s);
}

// ------------------------------------------------------------------ the heart, cut open across the two pumping rooms
const hrt = {}, HS = 3.1, HC = V(0.2, 0.86, 0.2);
function buildHeart(scene, renderer) {
  renderer.localClippingEnabled = true; const G = B.heart.geometry.clone(); G.translate(-HC.x, -HC.y, -HC.z); G.scale(HS, HS, HS); G.deleteAttribute("aW"); G.computeVertexNormals(); G.computeBoundingBox();
  const g = hrt.g = new THREE.Group(); scene.add(g); hrt.N = V(-0.42, 0.78, -0.18).normalize(); hrt.P0 = V(0.25, -0.2, 0.2); hrt.pl = [new THREE.Plane(), new THREE.Plane()]; hrt.half = [];
  // coronary vessels lie on the surface: rays from outside find it
  const probe = new THREE.Mesh(G, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })), ray = new THREE.Raycaster(), on = (x, y) => { ray.set(V(x, y, 6), V(0, 0, -1)); const h = ray.intersectObject(probe)[0]; return h ? h.point.clone().add(V(0, 0, 0.015)) : null; };
  const ways = [[[-0.1, 1.0], [0.35, 0.7], [0.62, 0.2], [0.85, -0.35], [1.1, -0.9], [1.25, -1.25]], [[0.62, 0.2], [0.95, 0.05], [1.25, -0.25], [1.45, -0.6]], [[0.85, -0.35], [0.6, -0.65], [0.5, -1.0]], [[-0.45, 0.75], [-0.85, 0.3], [-1.05, -0.2], [-0.85, -0.65], [-0.3, -0.95]], [[-1.0, -0.1], [-0.6, -0.25], [-0.25, -0.5]], [[0.35, 0.7], [0.8, 0.65], [1.15, 0.45]], [[0.5, 0.45], [0.15, 0.2], [-0.05, -0.2]]];
  const tubes = []; ways.forEach((w, i) => { const pts = []; for (let k = 0; k < w.length - 1; k++) for (let j = 0; j < 4; j++) { const p = on(lerp(w[k][0], w[k + 1][0], j / 4), lerp(w[k][1], w[k + 1][1], j / 4)); if (p) pts.push(p); } if (pts.length < 3) return; const c = new THREE.CatmullRomCurve3(pts), r = i === 0 || i === 3 ? 0.055 : 0.036; tubes.push([sweep((u) => c.getPoint(u), (u) => { const x = r * (1 - 0.6 * u); return [x, x]; }, 60, 10, Z), 0]); const c2 = new THREE.CatmullRomCurve3(pts.map((p) => p.clone().add(V(0.09, 0.03, -0.005)))); if (i % 2 === 0) tubes.push([sweep((u) => c2.getPoint(u), (u) => { const x = r * 0.9 * (1 - 0.6 * u); return [x, x]; }, 60, 10, Z), 1]); });
  for (let h = 0; h < 2; h++) { const q = new THREE.Group(); g.add(q); const o = { clippingPlanes: [hrt.pl[h]], clipShadows: true }; mesh(G, real("s714heart", "#a83a31", Object.assign({ roughness: 0.36, clearcoat: 0.65, clearcoatRoughness: 0.2 }, o)), q); const cm = [new THREE.MeshPhysicalMaterial(Object.assign({ color: "#c4171b", roughness: 0.25, clearcoat: 0.7 }, o)), new THREE.MeshPhysicalMaterial(Object.assign({ color: "#4a4f86", roughness: 0.3, clearcoat: 0.6 }, o))]; tubes.forEach(([T, c]) => mesh(T, cm[c], q)); hrt.half.push(q); }
  // the outline of the cut, seen from the middle of the left room
  const QN = hrt.QN = new THREE.Quaternion().setFromUnitVectors(Z, hrt.N), U = V(1, 0, 0).applyQuaternion(QN), W = V(0, 1, 0).applyQuaternion(QN), P = G.attributes.position, I = G.index.array, segs = [], a = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0)];
  for (let i = 0; i < I.length; i += 3) { const d = a.map((v, j) => v.fromBufferAttribute(P, I[i + j]).sub(hrt.P0).dot(hrt.N)), s = []; for (let j = 0; j < 3; j++) { const k = (j + 1) % 3; if (d[j] * d[k] < 0) { const p = a[j].clone().lerp(a[k], d[j] / (d[j] - d[k])); s.push([p.dot(U), p.dot(W)]); } } if (s.length === 2) segs.push(s); }
  const mx = segs.reduce((q, s) => [q[0] + s[0][0], q[1] + s[0][1]], [0, 0]).map((q) => q / Math.max(1, segs.length)), C = [mx[0] + 0.32, mx[1] + 0.12], NA = 120, rad = [];
  for (let k = 0; k < NA; k++) { const f = k / NA * Math.PI * 2, c = Math.cos(f), s = Math.sin(f); let r = 0; segs.forEach(([p, q]) => { const ax = p[0] - C[0], ay = p[1] - C[1], bx = q[0] - C[0], by = q[1] - C[1], pa = ax * s - ay * c, pb = bx * s - by * c; if (pa * pb <= 0 && pa !== pb) { const w = pa / (pa - pb), t = lerp(ax, bx, w) * c + lerp(ay, by, w) * s; if (t > r) r = t; } }); rad.push(r || (rad[k - 1] || 1)); }
  const R = (f) => { const x = ((f / (Math.PI * 2)) % 1 + 1) % 1 * NA, i = Math.floor(x); return lerp(rad[i % NA], rad[(i + 1) % NA], x - i); };
  let ts = 0, tb = -1; for (let k = 0; k < NA; k++) if (rad[k] > tb) { tb = rad[k]; ts = k / NA * Math.PI * 2; } // the right room lies where the wall is farthest
  const cut = hrt.cut = new THREE.Group(); g.add(cut); cut.position.copy(hrt.P0).addScaledVector(U, C[0]).addScaledVector(W, C[1]); cut.quaternion.copy(QN); hrt.info = { rad: rad.filter((_, i) => i % 15 === 0).map((x) => +x.toFixed(2)), ts, C, bb: G.boundingBox };
  const rm = Math.min(...rad), rl = rm * 0.5, left = (f) => { const r = rl * (1 + 0.10 * Math.sin(3 * f + 1) + 0.07 * Math.sin(5 * f)); return [Math.cos(f) * r, Math.sin(f) * r]; }, wide = 1.05, right = (u) => { // out along the outer wall, back along the dividing wall
    const side = u < 0.5 ? 1 : 0, v = side ? u * 2 : 2 - u * 2, f = ts - wide + 2 * wide * v, e = Math.sin(Math.PI * v) ** 0.55, r0 = rm * 0.94, r1 = Math.max(r0 + 0.02, R(f) - 0.17), mid = lerp(r0, r1, 0.45), r = side ? lerp(mid, r1, e) : lerp(mid, r0, e); return [Math.cos(f) * r, Math.sin(f) * r]; };
  const sh = new THREE.Shape(); for (let k = 0; k <= NA; k++) { const f = k / NA * Math.PI * 2, r = R(f) - 0.01, p = [Math.cos(f) * r, Math.sin(f) * r]; k ? sh.lineTo(...p) : sh.moveTo(...p); }
  const hole = (fn) => { const h = new THREE.Path(); for (let k = 0; k <= 80; k++) { const p = fn(k / 80); k ? h.lineTo(...p) : h.moveTo(...p); } sh.holes.push(h); }; hole((u) => left(-u * Math.PI * 2)); hole((u) => right(1 - u));
  const flat = mesh(new THREE.ShapeGeometry(sh), real("s714cut", "#b23f37", { roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.25, side: THREE.DoubleSide }), cut), lid = flat.clone(); lid.position.copy(cut.position); lid.quaternion.copy(QN); hrt.half[1].add(lid);
  const cave = real("s714cave", "#8e2424", { roughness: 0.35, clearcoat: 0.6, side: THREE.DoubleSide }), wall = (fn, dep, c0) => { const n = 26, m = 80, pos = [], idx = []; for (let i = 0; i <= n; i++) { const u = i / n, k = Math.sqrt(Math.max(0, 1 - u ** 2.4)); for (let j = 0; j < m; j++) { const p = fn(j / m); pos.push(c0[0] + (p[0] - c0[0]) * k, c0[1] + (p[1] - c0[1]) * k, -dep * u); } } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a0 = i * m + j, b0 = i * m + (j + 1) % m; idx.push(a0, b0, b0 + m, a0, b0 + m, a0 + m); } const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); q.setIndex(idx); q.computeVertexNormals(); mesh(q, cave, cut); };
  wall((u) => left(u * Math.PI * 2), 0.95, [0, 0]); const mr = (rm * 0.94 + R(ts) - 0.17) / 2; wall(right, 0.6, [Math.cos(ts) * mr, Math.sin(ts) * mr]);
  const line = real("s714fat", "#e9b7a8", { roughness: 0.25, clearcoat: 0.8 }), ring = (fn, r, m, n = 160) => mesh(sweep((u) => { const p = fn(((u % 1) + 1) % 1); return V(p[0], p[1], 0); }, () => [r, r], n, 12, Z), m, cut); ring((u) => left(u * Math.PI * 2), 0.035, line); ring(right, 0.03, line, 200);
  const fat = real("s714fat", "#ecc25e", { roughness: 0.35, clearcoat: 0.5 }), fs = (u) => 0.045 + 0.05 * (0.5 + 0.5 * Math.sin(u * 40)) * (0.5 + 0.5 * Math.sin(u * 17 + 1)) + 0.05 * Math.exp(-((u * 6.283 - ts - wide) ** 2) * 6), fr = (u) => { const f = u * Math.PI * 2, r = R(f) - 0.02 - fs(u) * 0.8; return [Math.cos(f) * r, Math.sin(f) * r]; }; hrt.fat = mesh(sweep((u) => { const p = fr(((u % 1) + 1) % 1); return V(p[0], p[1], -0.03); }, (u) => { const x = fs(u); return [x, x]; }, 260, 14, Z), fat, cut);
  hrt.fatAt = V(...fr((ts + wide) / 6.283), 0.05); hrt.musAt = V(Math.cos(ts + Math.PI) * rm * 0.78, Math.sin(ts + Math.PI) * rm * 0.78, 0.02); hrt.linAt = V(...left(ts + 4.1), 0.03);
}
const hv = (v) => hrt.cut.localToWorld(v.clone());
/** open 0..1: the upper part is lifted off and the lower part turns its cut face to the viewer */
function poseHeart(time, open) {
  const b = beat(time), s = 1 - 0.06 * b; hrt.g.scale.set(s, 1 - 0.035 * b, s); const turn = seg(open, 0.25, 1); hrt.g.rotation.set(lerp(0, 0.95, turn), lerp(-0.1 + 0.2 * Math.sin(time * 0.3), -0.35, turn), lerp(0, -0.42, turn)); hrt.g.position.set(0, lerp(0, 0.25, turn), 0);
  const up = seg(open, 0, 0.7), top = hrt.half[1]; top.position.copy(hrt.N).multiplyScalar(4.8 * up); top.visible = up < 0.98; hrt.cut.visible = open > 0.002; hrt.fat.visible = open > 0.05; hrt.g.updateMatrixWorld(true);
  const n = hrt.N, p = hrt.P0; [0, 1].forEach((h) => { const m = hrt.half[h].matrixWorld; hrt.pl[h].setFromNormalAndCoplanarPoint(n.clone().multiplyScalar(h ? 1 : -1), p.clone().addScaledVector(n, open > 0.002 ? 0 : h ? -0.01 : 0.01)).applyMatrix4(m); });
}

// ------------------------------------------------------------------ blood vessels of the upper body
const sys = { uT: { value: 0 } };
function vesselMat(color, glow, dir) {
  const m = new THREE.MeshPhysicalMaterial({ color, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.2 });
  m.onBeforeCompile = (s) => { s.uniforms.uT = sys.uT; s.vertexShader = "attribute float aS; varying float vS;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vS = aS;"); s.fragmentShader = "uniform float uT; varying float vS;\n" + s.fragmentShader.replace("#include <opaque_fragment>", `float w = fract(vS * .8 ${dir > 0 ? "-" : "+"} uT * 1.05); outgoingLight += vec3(${glow}) * exp(-pow((w - .5) * 5., 2.));\n#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => "s714-ves" + dir; return m;
}
function buildSystem(scene) {
  const g = sys.g = new THREE.Group(); scene.add(g); const R = rng(77), mats = sys.mats = [vesselMat("#cf2a26", ".75, .28, .16", 1), vesselMat("#3a5fc0", ".16, .30, .75", -1)];
  const run = (pts, r0, r1, m, s0, kids) => { const c = new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), L = c.getLength(); mesh(sweep((u) => c.getPoint(u), (u) => { const w = lerp(r0, r1, u); return [w, w]; }, Math.ceil(L * 16), 10, Math.abs(pts[0][1] - pts[pts.length - 1][1]) > 0.6 ? Z : V(0, 0.3, 1).normalize(), (u) => s0 + u * L), mats[m], g).castShadow = false;
    for (let k = 0; k < kids; k++) { const u = 0.25 + 0.7 * (k + 0.3 * R()) / kids, p = c.getPoint(u), t = c.getTangent(u), a = V(R() - 0.5, R() - 0.5, (R() - 0.5) * 0.5).cross(t).normalize(), l = 0.35 + R() * 0.35, q = (f, w) => p.clone().addScaledVector(t, l * f).addScaledVector(a, l * w).toArray(); run([p.toArray(), q(0.3, 0.35), q(0.75, 0.55), q(1.2, 0.95)], lerp(r0, r1, u) * 0.5, 0.008, m, s0 + u * L, 0); } };
  run([[0.12, 1.15, 0.2], [0.05, 1.42, 0.17], [0.1, 1.68, 0.05], [0.27, 1.62, -0.18], [0.24, 1.2, -0.36], [0.16, 0.4, -0.42], [0.08, -0.6, -0.34], [0.05, -1.6, -0.25]], 0.13, 0.085, 0, 0, 7);
  run([[-0.2, 0.95, 0.02], [-0.22, 1.3, 0.05], [-0.21, 1.75, 0.08]], 0.11, 0.1, 1, 0, 0); run([[-0.14, 0.85, 0], [-0.13, 0.3, -0.12], [-0.12, -0.6, -0.26], [-0.12, -1.6, -0.2]], 0.1, 0.09, 1, 0, 5);
  for (const s of [-1, 1]) {
    run([[0.08 + 0.04 * s, 1.64, 0.05], [0.2 * s, 2.05, 0.02], [0.24 * s, 2.6, -0.02], [0.32 * s, 3.2, -0.06], [0.36 * s, 3.8, 0.1], [0.3 * s, 4.35, 0.2]], 0.055, 0.02, 0, 0.6, 7); run([[-0.2 + 0.05 * s, 1.74, 0.08], [0.3 * s, 2.0, 0.09], [0.33 * s, 2.6, 0.06], [0.42 * s, 3.2, 0.0], [0.46 * s, 3.8, 0]], 0.06, 0.02, 1, 0.8, 5);
    run([[0.1 + 0.08 * s, 1.63, 0.03], [0.6 * s, 1.92, -0.05], [1.15 * s, 1.88, -0.2], [1.65 * s, 1.5, -0.3], [1.86 * s, 0.7, -0.32], [2.02 * s, -0.4, -0.25], [2.2 * s, -1.5, -0.1]], 0.06, 0.03, 0, 0.6, 9); run([[-0.2 + 0.05 * s, 1.72, 0.08], [0.6 * s, 1.8, 0.04], [1.15 * s, 1.74, -0.12], [1.72 * s, 1.36, -0.22], [1.96 * s, 0.6, -0.24], [2.12 * s, -0.4, -0.17], [2.3 * s, -1.5, -0.02]], 0.06, 0.03, 1, 0.8, 7);
  }
}

// ------------------------------------------------------------------ a carrot: in the garden and on the board
const car = {}, carR = (u) => (0.08 + 0.92 * Math.min(1, Math.sqrt(u / 0.05))) * 0.62 * (1 - 0.93 * u ** 1.25) * (1 + 0.012 * Math.sin(u * 70) + 0.02 * Math.sin(u * 23));
function leafGeo() { const p = [[0, 0], [0.16, 0.12], [0.34, 0.1], [0.3, 0.26], [0.42, 0.42], [0.22, 0.46], [0.16, 0.72], [0.06, 0.62], [0, 1]], s = new THREE.Shape(); p.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); for (let i = p.length - 2; i > 0; i--) s.lineTo(-p[i][0], p[i][1]); const G = new THREE.ShapeGeometry(s), P = G.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, 0.35 * Math.abs(P.getX(i)) - 0.15 * P.getY(i) ** 2); G.computeVertexNormals(); return G; }
function carrotTop(parent, hq, seed) { // feathery leaves
  const R = rng(seed), stem = real("s714carrot", "#6f9c3c", { roughness: 0.5 }), spots = [];
  for (let k = 0; k < 10; k++) { const a = k * 2.4 + R() * 0.4, out = 0.55 + R() * 1.0, h = 2.5 + R() * 1.1, dx = Math.cos(a), dz = Math.sin(a) * 0.75, c = new THREE.CatmullRomCurve3([V(dx * 0.1, -0.1, dz * 0.1), V(dx * 0.2, h * 0.35, dz * 0.2), V(dx * out * 0.6, h * 0.75, dz * out * 0.6), V(dx * out * 1.35, h, dz * out * 1.35)]);
    mesh(sweep((u) => c.getPoint(u), (u) => { const w = lerp(0.055, 0.012, u); return [w, w]; }, 26, 8, V(-dz, 0, dx).normalize()), stem, parent);
    const n = hq ? 11 : 8; for (let i = 0; i < n; i++) { const u = 0.38 + 0.6 * i / (n - 1), p = c.getPoint(u), t = c.getTangent(u), l = 0.75 * (1 - 0.72 * (u - 0.38) / 0.62); for (const sd of [-1, 1]) { const s = V(0, 0, 0).crossVectors(t, V(-dz, 0.2, dx).normalize()).cross(t).normalize().multiplyScalar(sd).addScaledVector(t, 0.6).normalize(), e = p.clone().addScaledVector(s, l); const sc = new THREE.LineCurve3(p, e); mesh(sweep((q) => sc.getPoint(q), () => [0.009, 0.009], 2, 4, V(0.3, 0.9, 0.31).normalize()), stem, parent); const mm = hq ? 6 : 4; for (let j = 1; j <= mm; j++) for (const s2 of j === mm ? [0] : [-1, 1]) { const q = p.clone().lerp(e, j / mm); spots.push([q, s.clone().addScaledVector(t, s2 * 0.8).addScaledVector(V(0, -0.15, 0), 1).normalize(), l * (0.34 - 0.02 * j)]); } } } }
  const m = new THREE.InstancedMesh(leafGeo(), new THREE.MeshPhysicalMaterial({ color: "#5fa03a", roughness: 0.55, side: THREE.DoubleSide, sheen: 0.3, sheenColor: "#d8ff9a" }), spots.length), col = new THREE.Color(); spots.forEach(([p, d, s], k) => { QA.setFromUnitVectors(V(0, 1, 0), d); E3.set(0, R() * 1.6 - 0.8, 0); QA.multiply(new THREE.Quaternion().setFromEuler(E3)); M4.compose(p, QA, S3.set(s, s * 1.25, s)); m.setMatrixAt(k, M4); m.setColorAt(k, col.setHSL(0.26 + R() * 0.04, 0.5 + R() * 0.2, 0.55 + R() * 0.3)); }); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; parent.add(m); return m;
}
function buildCarrot(scene, hq) {
  const R = rng(31), skin = real("s714carrot", "#f07a1c", { roughness: 0.42, clearcoat: 0.25 }), LEN = 4.4;
  const g = car.garden = new THREE.Group(); scene.add(g); const root = mesh(sweep((u) => V(0.05 * Math.sin(u * 5), 0.12 - LEN * u, 0.03 * Math.sin(u * 7)), (u) => { const r = Math.max(0.004, carR(u)); return [r, r]; }, 150, 48, Z), skin, g); root.castShadow = true;
  const top = car.top = new THREE.Group(); g.add(top); carrotTop(top, hq, 13); const hm = std("#e6b884", { roughness: 0.7 }); for (let k = 0; k < 26; k++) { const u = 0.12 + k / 26 * 0.8, a = R() < 0.5 ? R() * 0.9 : Math.PI - R() * 0.9, r = carR(u), l = 0.3 + R() * 0.5, y = 0.12 - LEN * u, c = new THREE.CatmullRomCurve3([V(Math.cos(a) * r * 0.9, y, Math.sin(a) * r * 0.9), V(Math.cos(a) * (r + l * 0.5), y - 0.06, Math.sin(a) * r), V(Math.cos(a) * (r + l), y - 0.3 * l - R() * 0.2, Math.sin(a) * r + 0.1)]); mesh(sweep((q) => c.getPoint(q), (q) => [0.014 * (1 - 0.8 * q), 0.014 * (1 - 0.8 * q)], 12, 6, Z), hm, g); }
  const sm = real("s714earth", "#6a4c36", { roughness: 0.95 }), cols = ["#ffffff", "#cdbba8", "#96806e", "#7c6a5d"].map((c) => new THREE.Color(c)), all = [], N = hq ? 1700 : 900; let guard = 0;
  while (all.length < N && guard++ < 20000) { const s = 0.09 + R() ** 2 * 0.24, y = -6.4 + R() * 6.45, x = -9.5 + R() * 19, z = -1.3 + R() * 1.35, u = clamp((0.12 - y) / LEN), r = y < 0.12 - LEN ? 0 : carR(u); if (Math.hypot(x, z) < r + s * 0.95 && z > -r) continue; if (z > -0.15 && Math.abs(x) < r + s + 0.5) continue; all.push([x, y, z, s]); } for (let k = 0; k < (hq ? 420 : 220); k++) { const s = 0.08 + R() ** 2 * 0.16, x = -8 + R() * 16, z = -7 + R() * 7; if (Math.hypot(x, z) > 0.75) all.push([x, 0.02 + R() * 0.05, z, s]); }
  [4, 9].forEach((sd, j) => { const L = all.filter((p) => (p[3] > 0.17) === (j === 1)), m = new THREE.InstancedMesh(lump(sd, j + 1), sm, L.length); L.forEach((p, i) => { M4.compose(V(p[0], p[1], p[2]), QA.setFromEuler(E3.set(R() * 6, R() * 6, R() * 6)), S3.set(p[3], p[3], p[3])); m.setMatrixAt(i, M4); m.setColorAt(i, cols[Math.floor(R() * 4)]); }); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; g.add(m); }); mesh(new THREE.BoxGeometry(60, 14, 9), real("s714earth", "#4a3526", { roughness: 1 }), g, 0, -7.02, -5.4);
  // on the board
  const b = car.board = new THREE.Group(); scene.add(b); b.add(bench(20, 10, "#d9d2c6")); const bs = new THREE.Shape(), bw = 3.5, bd = 1.75, br = 0.35; bs.moveTo(-bw + br, -bd); bs.lineTo(bw - br, -bd); bs.absarc(bw - br, -bd + br, br, -Math.PI / 2, 0); bs.lineTo(bw, bd - br); bs.absarc(bw - br, bd - br, br, 0, Math.PI / 2); bs.lineTo(-bw + br, bd); bs.absarc(-bw + br, bd - br, br, Math.PI / 2, Math.PI); bs.lineTo(-bw, -bd + br); bs.absarc(-bw + br, -bd + br, br, Math.PI, Math.PI * 1.5); const bo = mesh(new THREE.ExtrudeGeometry(bs, { depth: 0.16, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 4 }), real("wood", "#b27a45", { roughness: 0.55, clearcoat: 0.15 }), b, 0, 0.04, 0.2); bo.rotation.x = -Math.PI / 2; const Y0 = 0.24;
  const slm = real("s714slice", "#f27a14", { roughness: 0.3, clearcoat: 0.55, clearcoatRoughness: 0.25 }), slice = (k) => { const q = new THREE.Group(), r = 0.64 * k, h = 0.15; mesh(new THREE.LatheGeometry([[0.001, 0], [r - 0.02, 0], [r, 0.02], [r, h - 0.02], [r - 0.02, h], [0.001, h]].map((p) => new THREE.Vector2(...p)), 72), slm, q); b.add(q); return q; };
  const put = (k, x, y, z, rx, ry, rz) => { const q = slice(k); q.position.set(x, y, z); q.rotation.set(rx, ry, rz); return q; };
  put(1, -1.05, Y0, 1.05, 0, 0.3, 0); put(0.99, -0.15, Y0 + 0.01, 1.2, 0, 1.2, 0); put(1, 0.75, Y0, 1.1, 0, 2.2, 0); put(0.97, 0.32, Y0 + 0.13, 0.62, 0.22, 2, 0.05); put(0.98, -0.62, Y0 + 0.13, 0.55, 0.2, 0.7, -0.05);
  // the rest of the carrot lies behind, its cut face to the viewer
  const rest = new THREE.Group(); b.add(rest); const RL = 3.1, rr = (u) => carR(0.12 + 0.88 * u) * 1.09; mesh(sweep((u) => V(u * RL, 0, 0), (u) => { const r = Math.max(0.004, rr(u)); return [r, r]; }, 120, 48, Z), skin, rest); const face = mesh(new THREE.CircleGeometry(rr(0), 60), new THREE.MeshBasicMaterial(), rest); face.geometry.rotateX(-Math.PI / 2); face.material = slm; face.rotation.z = Math.PI / 2; face.position.x = -0.002; rest.position.set(0.0, Y0 + rr(0), -0.55); rest.rotation.set(0, 0.42, -0.165); car.face = face;
}

const CARD = [0, 0.15, 0];
export default {
  id: "s7-1-4", book: "s7", sec: "1.4", poster: 2, title: { en: "What is your heart made of?", vi: "Trái tim được làm từ gì?" }, credit: "Anatomy: BodyParts3D © 2008 DBCLS, CC BY-SA 2.1 JP",
  scenes: [
    { name: "Question", dur: 7, vi: "Tim đập suốt ngày đêm. Tim được làm từ gì?", caps: [[0.8, 7, "What is your <b>heart</b> made of?"]],
      cam: [[0, [1.6, 2.4, 12.6], [0, 1.7, 0]], [3.0, [0.9, 2.0, 11.6], [0, 1.6, 0]], [7, [0.6, 1.2, 4.6], [0.18, 0.72, 0]]] },
    { name: "Cell to tissue", dur: 14, flow: true, vi: "Một tế bào cơ tim tự co bóp được. Nhiều tế bào giống nhau nối lại, cùng co một lúc: đó là mô.", caps: [[0.8, 6.0, "One heart muscle <b>cell</b> can beat."], [7.4, 14, "Similar cells beat together: a <b>tissue</b>."]],
      cam: [[0, [0.6, 1.1, 6.2], [0.1, 0.1, 0]], [5.6, [-0.2, 0.9, 5.6], [0.1, 0.1, 0]], [10.6, [-1.6, 2.4, 11.6], [0, -0.3, 0]], [14, [-0.8, 2.0, 11.0], [0, -0.3, 0]]] },
    { name: "Organ", dur: 15, flow: true, vi: "Tim được cắt ngang: thành cơ dày (muscle), mỡ (fat) bên ngoài, lớp lót (lining) bên trong. Nhiều mô cùng làm việc: đó là cơ quan.", caps: [[0.8, 5.4, "The heart is an <b>organ</b>."], [6.6, 15, "Different tissues work together."]],
      cam: [[0, [0.4, 0.5, 8.6], [0.1, -0.25, 0]], [4.6, [0.2, 0.6, 8.2], [0.1, -0.2, 0]], [9.0, [0.0, 0.8, 7.0], [0.15, -0.35, 0]], [15, [0.5, 0.9, 6.6], [0.15, -0.35, 0]]] },
    { name: "Organ systems", dur: 18.5, flow: true, vi: "Các cơ quan cùng làm một việc tạo thành một hệ cơ quan: tim và mạch máu (hệ tuần hoàn), phổi và khí quản (hệ hô hấp), các xương (hệ xương). Màu đỏ và xanh của mạch máu chỉ là quy ước.", caps: [[0.8, 4.8, "Organs working together: an <b>organ system</b>."], [5.4, 9.4, "Heart, blood vessels: the <b class='hi'>circulatory system</b>."], [10.2, 14, "Lungs, windpipe: the <b class='lo'>respiratory system</b>."], [14.8, 18.5, "Bones: the <b>skeletal system</b>."]],
      cam: [[0, [0.5, 1.2, 6.4], [0.1, 0.8, 0]], [5.0, [1.8, 2.2, 11.4], [0, 1.35, 0]], [9.4, [0.6, 2.0, 11.2], [0, 1.3, 0]], [11.4, [0.3, 1.8, 9.4], [0, 1.0, 0]], [14, [-0.3, 1.8, 9.2], [0, 1.0, 0]], [18.5, [-2.6, 1.9, 9.6], [0, 0.9, 0]]] },
    { name: "Plants too", dur: 11, vi: "Cây cà rốt cũng có mô và cơ quan. Chiếc lá là một cơ quan.", caps: [[0.8, 11, "Plants have organs too."], [4.4, 11, "A <b>leaf</b> is one."]],
      cam: [[0, [1.8, 1.4, 18.2], [0, -0.4, 0]], [4.0, [1.0, 1.4, 17.2], [0, -0.4, 0]], [8.6, [-0.9, 3.4, 8.6], [0.0, 1.75, 0]], [11, [-1.3, 3.4, 8.3], [0.0, 1.75, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], vi: "Củ cà rốt là một cái rễ, có nhiều mô khác nhau. Nó là tế bào, mô hay cơ quan?", caps: [[0.6, 10, "This root has several <b>tissues</b>."], [2.6, 10, "Is it an <b>organ</b>?"], [10.5, 14, "<b class='big'>Yes, an organ!</b>"]],
      cam: [[0, [-2.6, 4.6, 7.4], [0.1, 0.25, 0.3]], [10, [-1.6, 4.4, 6.6], [0.1, 0.25, 0.3]], [10.01, [-1.6, 3.8, 5.6], [0.1, 0.4, 0.3]], [14, [-1.0, 3.7, 5.3], [0.1, 0.4, 0.3]]] }
  ],
  async build(S) {
    const { scene, camera } = S, hq = S.hq !== false; await buildBody(scene); buildTissue(scene, hq); buildHeart(scene, S.renderer); buildSystem(scene); buildCarrot(scene, hq);
    const bg = [backdrop((g) => radial(g, 480, 230, 640, [[0, "#3b5a6c"], [0.5, "#1c3140"], [1, "#0a141c"]])), backdrop((g) => radial(g, 480, 230, 660, [[0, "#5a2b30"], [0.5, "#331519"], [1, "#160809"]])), backdrop((g) => { const l = g.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#9fc9ea"); l.addColorStop(0.55, "#e4f1f4"); l.addColorStop(0.6, "#7fa368"); l.addColorStop(1, "#5d7a48"); g.fillStyle = l; g.fillRect(0, 0, 960, 540); g.filter = "blur(14px)"; const R = rng(6); for (let k = 0; k < 60; k++) { g.fillStyle = ["rgba(96,140,70,.7)", "rgba(126,166,88,.6)", "rgba(70,112,58,.6)"][k % 3]; g.beginPath(); g.arc(R() * 960, 300 + R() * 60, 14 + R() * 34, 0, 7); g.fill(); } }), backdrop((g) => radial(g, 480, 160, 800, [[0, "#cfd8d6"], [1, "#7e8c8c"]]))];
    const T = { muscle: tag("muscle", scene), fat: tag("fat", scene), lining: tag("lining", scene) };
    return function frame(k, t, time) {
      const body = k === 0 || k === 3; B.g.visible = body; tis.g.visible = k === 1; hrt.g.visible = k === 2; const lu = k === 3 ? seg(t, 9.4, 10.8) * (1 - seg(t, 13.9, 15.1)) : 0, bo = k === 3 ? seg(t, 14.1, 15.4) : 0, ve = k === 3 ? 1 - seg(t, 9.0, 10.2) : 0; sys.g.visible = ve > 0.01; sys.mats.forEach((m) => { m.transparent = true; m.opacity = ve; }); car.garden.visible = k === 4; car.board.visible = k === 5; scene.background = bg[body ? 0 : k === 4 ? 2 : k === 5 ? 3 : 1]; Object.values(T).forEach((q) => { q.g.visible = false; });
      S.key.intensity = k === 4 ? 3.0 : k === 5 ? 2.3 : 2.5; S.hemi.intensity = k === 4 ? 0.9 : 0.5; S.rim.intensity = k > 3 ? 1.0 : 2.4; S.fill.intensity = 0.8; scene.environmentIntensity = 0.6; S.key.position.set(k === 5 ? -4 : 5, 8, k === 5 ? 5 : 8);
      if (body) {
        const air = 0.5 - 0.5 * Math.cos((t - 9.4) * 1.9); poseBody({ skin: k ? 0 : 1 - seg(t, 1.8, 3.8), ribs: k ? bo : 0.22, lungs: k ? (0.12 + 0.88 * lu) * (1 - bo) : 0.3, r: k ? 0.7 * air * lu : 0, d: k ? 0.7 * air * lu : 0 }); ["spine", "discs", "diaphragm", "bronchi", "larynx", "trachea"].forEach((q) => { if (k) B[q].visible = q === "spine" || q === "discs" ? bo > 0.3 : q !== "diaphragm" && lu > 0.5; else if (q === "diaphragm" || q === "bronchi") B[q].visible = false; });
        const s = 1 - 0.07 * beat(time); B.heart.visible = k === 0 || t < 14.6; B.heart.scale.setScalar(s * (k ? Math.max(0.01, 1 - seg(t, 13.9, 14.6)) : 1)); B.heart.position.set(HC.x * (1 - s), HC.y * (1 - s), HC.z * (1 - s)); sys.uT.value = time;
      } else if (k === 1) poseTissue(t, time, seg(t, 5.8, 8.6));
      else if (k === 2) { const open = seg(t, 4.6, 9.4); poseHeart(time, open); [["muscle", hrt.musAt, V(2.45, -0.75, 1), 9.8], ["lining", hrt.linAt, V(2.3, 0.72, 1), 10.5], ["fat", hrt.fatAt, V(-2.4, -1.0, 1), 11.2]].forEach(([n, a, b, t0]) => T[n].show(camera, seg(t, t0, t0 + 0.7), hv(a), b)); }
      else if (k === 4) car.top.rotation.z = 0.025 * Math.sin(time * 1.3);
    };
  }
};
