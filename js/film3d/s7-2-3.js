// Film "Why does a solid melt?" - Science 7, topic 2.3 Explaining changes of state: heat energy goes to or from the particles,
// attractive forces hold them. Own examples: tin in an iron ladle, a star casting, a cold bottle, an ice lolly.
import { THREE, V, clamp, lerp, smooth, seg, lin, rng, real, fade, LOOKS, mesh, sphere, cyl, std, UP, studio, backdrop, radial, bench, glass, liquidMat } from "./core.js";
import { lathe, tube, steel, glow } from "./lab-metalacid.js";
import { burner, tripod, TOP, bubbles, surface, steam } from "./heating.js";
import { rbox, labBeaker } from "./lab-dissolve.js";
import { canvasTex } from "./s8-5-1.js";

LOOKS.s723Iron = "float n = fbm(q * 9.); hgt = .010 * n; tint = vec3(.72 + .55 * n);";
LOOKS.s723Tin = "float n = vn(q * vec3(5., 16., 5.)); hgt = .006 * n; tint = vec3(.9 + .16 * n);";
LOOKS.s723Ice = "float n = fbm(q * 5.); hgt = .006 * n; tint = mix(vec3(.96), vec3(1.12, 1.16, 1.2), smoothstep(.45, .75, n));";
const M4 = new THREE.Matrix4(), QI = new THREE.Quaternion(), QA = new THREE.Quaternion(), A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3();
const COLD = new THREE.Color("#1f6fd0"), WARM = new THREE.Color("#ffb13d"), HOT = new THREE.Color("#ff6426"), CT = new THREE.Color();
const heat = (e) => (e < 0.5 ? CT.copy(COLD).lerp(WARM, e * 2) : CT.copy(WARM).lerp(HOT, e * 2 - 1));

// ------------------------------------------------------------------ particles: a small simulation, worked out once
// Distances are in particle widths. Particles attract each other, touch, and get pushed about more when they are hotter.
const WX = 4.2, WZ = 1.55, FPS = 30;
/** start: list of points; temp(t): temperature; returns get(k, seconds, out) */
export function particleSim(start, secs, temp, seed = 7, rate = 1.5) {
  const N = start.length, n3 = N * 3, x = new Float64Array(n3), v = new Float64Array(n3), f = new Float64Array(n3), R = rng(seed), dt = 0.01, per = Math.round(rate / FPS / dt), F = Math.ceil(secs * FPS) + 2, rec = new Float32Array(F * n3), pairs = [];
  start.forEach((p, k) => { x[k * 3] = p.x; x[k * 3 + 1] = p.y; x[k * 3 + 2] = p.z; }); const c = Math.exp(-1.2 * dt); let step = 0;
  for (let fr = 0; fr < F; fr++) {
    rec.set(x, fr * n3); const T = temp(fr / FPS), s = Math.sqrt(T * (1 - c * c));
    for (let q = 0; q < per; q++, step++) {
      if (step % 10 === 0) { pairs.length = 0; for (let i = 0; i < n3; i += 3) for (let j = i + 3; j < n3; j += 3) { const a = x[i] - x[j], b = x[i + 1] - x[j + 1], d = x[i + 2] - x[j + 2]; if (a * a + b * b + d * d < 4.8) pairs.push(i, j); } }
      f.fill(0);
      for (let k = 0; k < pairs.length; k += 2) { const i = pairs[k], j = pairs[k + 1], a = x[i] - x[j], b = x[i + 1] - x[j + 1], d = x[i + 2] - x[j + 2], r2 = Math.max(0.7, a * a + b * b + d * d); if (r2 > 3.6) continue; const u = 1 / (r2 * r2 * r2), g = 12 * u * (u - 1) / r2; f[i] += g * a; f[i + 1] += g * b; f[i + 2] += g * d; f[j] -= g * a; f[j + 1] -= g * b; f[j + 2] -= g * d; }
      for (let i = 0; i < n3; i += 3) {
        f[i + 1] -= 0.8; if (x[i + 1] < 0.5) f[i + 1] += 90 * (0.5 - x[i + 1]); if (x[i + 1] > 7) f[i + 1] -= 40 * (x[i + 1] - 7); if (Math.abs(x[i]) > WX) f[i] -= 60 * (x[i] - Math.sign(x[i]) * WX); if (Math.abs(x[i + 2]) > WZ) f[i + 2] -= 60 * (x[i + 2] - Math.sign(x[i + 2]) * WZ);
        for (let m = i; m < i + 3; m++) { const gs = Math.sqrt(-2 * Math.log(R() + 1e-9)) * Math.cos(6.2832 * R()); v[m] = (v[m] + f[m] * dt) * c + s * gs; x[m] += v[m] * dt; }
      }
    }
  }
  return { N, get(k, t, out) { const q = clamp(t / secs) * (F - 2), a = Math.floor(q), w = q - a, i = a * n3 + k * 3, j = i + n3; return out.set(lerp(rec[i], rec[j], w), lerp(rec[i + 1], rec[j + 1], w), lerp(rec[i + 2], rec[j + 2], w)); } };
}
const block = (nx, ny, nz) => { const P = []; for (let l = 0; l < nz; l++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) P.push(V(i - (nx - 1) / 2 + (j % 2 ? 0.25 : -0.25) + (l % 2 ? 0 : 0), 0.5 + j * 0.866 + (l % 2 ? 0.577 : 0), (l - (nz - 1) / 2) * 0.816)); return P; };

// ------------------------------------------------------------------ round window that shows the particles
const FLAT = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), -Math.PI / 2), TILT = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), 0.16), LR = 1.5, D = 0.25, FLOOR = -0.86;
/** round window with two lines to a small ring: { g, place(x, y, z, size, camera, point or null, ring radius, 0..1) }; put things inside g (radius 1.5, z -0.5..0.5) */
export function zoomWindow(scene) {
  const g = new THREE.Group(); scene.add(g); const tex = canvasTex(512, 512, (c) => { const l = c.createRadialGradient(256, 230, 20, 256, 256, 256); l.addColorStop(0, "#27506c"); l.addColorStop(0.65, "#12293b"); l.addColorStop(1, "#091722"); c.fillStyle = l; c.fillRect(0, 0, 512, 512); });
  const disc = mesh(new THREE.CircleGeometry(LR, 96), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), g, 0, 0, -0.62); disc.castShadow = false;
  const white = new THREE.MeshStandardMaterial({ color: "#eef4f7", metalness: 0.4, roughness: 0.3, emissive: "#9fb4c0", emissiveIntensity: 0.25 }); mesh(new THREE.TorusGeometry(LR, 0.045, 16, 128), white, g, 0, 0, -0.6).castShadow = false;
  const lm = new THREE.MeshBasicMaterial({ color: "#eef4f7", transparent: true, opacity: 0.85 }), small = mesh(new THREE.TorusGeometry(1, 0.09, 10, 48), lm, scene), l1 = mesh(cyl(0.012, 0.012, 1, 8), lm, scene), l2 = mesh(cyl(0.012, 0.012, 1, 8), lm, scene); [small, l1, l2].forEach((o) => { o.castShadow = o.receiveShadow = false; });
  return { g, place(x, y, z, s, cam, at, r = 0.13, p = 1) { g.visible = p > 0.01; g.position.set(x, y, z); g.scale.setScalar(s * Math.max(0.01, p)); g.quaternion.copy(cam.quaternion).multiply(TILT); const on = !!at && p > 0.01; small.visible = l1.visible = l2.visible = on; if (!on) return; small.position.copy(at); small.scale.setScalar(r); small.quaternion.copy(g.quaternion);
      C.set(0, 0, 1).applyQuaternion(g.quaternion); const c = A.set(x, y, z).addScaledVector(C, -0.6 * s).clone(), u = c.clone().sub(at), w = C.clone().cross(u).normalize(); const d0 = u.length(), cs = (LR * s * p - r) / d0, sn = Math.sqrt(Math.max(0, 1 - cs * cs)); u.divideScalar(d0); w.copy(C).cross(u).normalize();
      [l1, l2].forEach((l, i) => { const n = w.clone().multiplyScalar(i ? -sn : sn).addScaledVector(u, -cs), a = at.clone().addScaledVector(n, r), b = c.clone().addScaledVector(n, LR * s * p), d = b.sub(a), L = d.length(); l.position.copy(a).addScaledVector(d, 0.5); l.scale.set(1, L, 1); l.quaternion.setFromUnitVectors(UP, d.normalize()); }); } };
}
function lens(scene, S) {
  const W = zoomWindow(scene), g = W.g;
  const segm = (mat, y) => { const a = Math.asin(y / LR), s = new THREE.Shape(); s.absarc(0, 0, LR - 0.03, Math.PI - a, Math.PI * 2 + a, false); s.closePath(); const m = mesh(new THREE.ExtrudeGeometry(s, { depth: 1.12, bevelEnabled: false, curveSegments: 60 }), mat, g, 0, 0, -0.61); m.castShadow = false; return m; };
  const iron = segm(real("s723Iron", "#4b4f54", { metalness: 0.5, roughness: 0.6 }), FLOOR), cold = segm(new THREE.MeshPhysicalMaterial({ color: "#a9d8cf", roughness: 0.12, clearcoat: 1 }), -0.95); cold.rotation.z = -Math.PI / 2;
  const NB = 144, ball = new THREE.InstancedMesh(sphere(1, S.hq ? 28 : 18, S.hq ? 20 : 12), new THREE.MeshPhysicalMaterial({ color: "#fff", roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.2 }), NB); ball.frustumCulled = false; ball.receiveShadow = true; /* castShadow must not change while playing: three.js then draws one frame with the old places */ g.add(ball);
  const NN = 760, neck = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 10, 1, true), new THREE.MeshStandardMaterial({ color: "#ffc62e", emissive: "#ffb000", emissiveIntensity: 0.75, roughness: 0.4 }), NN); neck.frustumCulled = false; g.add(neck);
  const NS = 34, spark = new THREE.InstancedMesh(sphere(1, 12, 8), new THREE.MeshBasicMaterial({ color: "#ff9a2e", toneMapped: false }), NS), R = rng(5), SP = []; spark.frustumCulled = false; g.add(spark); for (let k = 0; k < NS; k++) SP.push([R(), R() * 2 - 1, R() - 0.5, 0.7 + R() * 0.6]);
  const P = []; for (let k = 0; k < NB; k++) P.push(V(0, 0, 0)); const rim = (p) => 1 - smooth(LR * 0.94, LR, Math.hypot(p.x, p.y));
  return { g, place: W.place, iron, cold, ball, P,
    /** particles from a simulation. e = energy colour 0..1, up = how far the heat has climbed 0..1, links 0..1 */
    show(sim, t, e, links, e0 = e, grow = 1) { for (let k = 0; k < NB; k++) { sim.get(k, t, P[k]); P[k].x *= grow; P[k].z *= grow; P[k].y = 0.5 + (P[k].y - 0.5) * (2.2 * grow - 1.2); A.copy(P[k]).multiplyScalar(D); A.y += FLOOR; const r = 0.445 * D * rim(A); M4.compose(A, QI, B.set(r, r, r)); ball.setMatrixAt(k, M4); ball.setColorAt(k, heat(clamp(lerp(e, e0, clamp(P[k].y / 5))))); }
      this.links(NB, links); ball.instanceMatrix.needsUpdate = ball.instanceColor.needsUpdate = true; },
    /** draws the attractive forces between the first m particles */
    links(m, a) { let n = 0; if (a > 0.01) for (let i = 0; i < m && n < NN; i++) for (let j = i + 1; j < m && n < NN; j++) { const d = C.subVectors(P[j], P[i]).length(); if (d > 1.32) continue; A.copy(P[i]).addScaledVector(C, 0.5).multiplyScalar(D); A.y += FLOOR; const r = a * 0.095 * D * (1 - smooth(1.06, 1.32, d)) * rim(A); if (r < 0.002) continue; QA.setFromUnitVectors(UP, C.multiplyScalar(1 / d)); M4.compose(A, QA, B.set(r, d * 0.5 * D, r)); neck.setMatrixAt(n++, M4); }
      neck.count = n; neck.visible = n > 0; neck.instanceMatrix.needsUpdate = true; },
    set(k, p, r, e) { A.copy(p); const q = r * (1 - smooth(LR * 0.8, LR * 0.9, Math.hypot(A.x, A.y))); M4.compose(A, QI, B.set(q, q, q)); ball.setMatrixAt(k, M4); ball.setColorAt(k, heat(e)); },
    done() { ball.instanceMatrix.needsUpdate = ball.instanceColor.needsUpdate = true; },
    /** heat energy: dir 1 climbs out of the floor into the particles, -1 leaves them upwards */
    sparks(t, a, dir) { spark.visible = a > 0.01; if (!spark.visible) return; SP.forEach((s, k) => { const u = (t * 0.42 * s[3] + s[0]) % 1, y = dir > 0 ? lerp(-1.32, -0.35, u) : lerp(-0.3, 1.25, u); A.set(s[1] * (dir > 0 ? 0.62 : 1), y, 0.53 + 0.1 * s[2]); const r = 0.02 * a * Math.min(1, u * 6) * (1 - smooth(0.75, 1, u)) * rim(A); M4.compose(A, QI, B.set(r, r * 4, r)); spark.setMatrixAt(k, M4); }); spark.instanceMatrix.needsUpdate = true; },
    hideSparks() { spark.visible = false; }
  };
}

// ------------------------------------------------------------------ iron ladle with tin
const IN = [[0.001, 0], [0.3, 0.012], [0.46, 0.07], [0.58, 0.19], [0.66, 0.36], [0.7, 0.55]], radIn = (y) => { for (let i = 1; i < IN.length; i++) if (y <= IN[i][1]) return lerp(IN[i - 1][0], IN[i][0], (y - IN[i - 1][1]) / (IN[i][1] - IN[i - 1][1])); return 0.7; };
export const liquidTin = () => new THREE.MeshPhysicalMaterial({ color: "#eef1f3", metalness: 0.72, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.9, emissive: "#8d979e", emissiveIntensity: 0.28 });
export function ladle() {
  const g = new THREE.Group(), iron = real("s723Iron", "#5a5e63", { metalness: 0.6, roughness: 0.55, side: THREE.DoubleSide }); lathe([...IN, [0.735, 0.57], [0.765, 0.55], [0.725, 0.34], [0.64, 0.14], [0.5, -0.02], [0.3, -0.07], [0.001, -0.075]], iron, g, 80);
  const lip = mesh(new THREE.CylinderGeometry(0.1, 0.05, 0.2, 24, 1, true, -Math.PI / 2, Math.PI), iron, g, 0.72, 0.5, 0); lip.rotation.y = Math.PI / 2; lip.rotation.z = -0.5;
  tube([[-0.7, 0.45, 0], [-0.95, 0.52, 0], [-1.6, 0.78, 0], [-2.6, 1.15, 0]], 0.055, iron, g, 50); lathe([[0.001, 0], [0.09, 0.01], [0.12, 0.2], [0.1, 0.9], [0.13, 1.6], [0.13, 3]], real("wood", "#9a6233", { roughness: 0.5 }), g, 32).position.set(-2.3, 1.04, 0); const h = g.children[g.children.length - 1]; h.rotation.z = 1.216;
  const pool = mesh(new THREE.CircleGeometry(1, 72), liquidTin(), g); pool.rotation.x = -Math.PI / 2; pool.castShadow = false;
  const bg = rbox(0.86, 0.3, 0.4, 0.05, 6), base = bg.attributes.position.array.slice(), bar = mesh(bg, new THREE.MeshPhysicalMaterial({ color: "#cfd4d8", metalness: 0.95, roughness: 0.3 }), g); bar.rotation.y = 0.35;
  const mark = mesh(new THREE.PlaneGeometry(0.5, 0.25), new THREE.MeshStandardMaterial({ map: canvasTex(512, 256, (c) => { c.font = "700 210px Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "rgba(255,255,255,.9)"; c.fillText("TIN", 259, 139); c.fillStyle = "rgba(40,48,56,.95)"; c.fillText("TIN", 254, 133); }), transparent: true, roughness: 0.5 }), bar, 0, 0.152, 0); mark.rotation.x = -Math.PI / 2; mark.castShadow = false;
  return { g, pool, /** m = part melted 0..1 */ set(t, m) {
    const y = 0.02 + 0.2 * Math.pow(m, 0.75); pool.visible = m > 0.01; pool.position.y = y; pool.scale.setScalar(radIn(y) * 0.995); bar.visible = m < 0.97; mark.material.opacity = 1 - smooth(0.05, 0.3, m); const p = bg.attributes.position, k = 1 - 0.55 * m, sag = smooth(0, 0.7, m);
    for (let i = 0; i < p.count; i++) { const x = base[i * 3], yy = base[i * 3 + 1], z = base[i * 3 + 2], u = clamp(1 - Math.pow(Math.abs(x) / 0.44, 2.4) * 0.75 * sag) * clamp(1 - Math.pow(Math.abs(z) / 0.21, 2.4) * 0.6 * sag); p.setXYZ(i, x * (1 - 0.25 * m) * (1 + 0.03 * sag * Math.sin(z * 14)), (yy + 0.15) * u * k * (1 - 0.8 * smooth(0.6, 1, m)) - 0.15 * (1 - sag * 0.7), z * (1 + 0.25 * sag - 0.4 * m)); }
    p.needsUpdate = true; bg.computeVertexNormals(); bar.position.y = 0.17 - 0.1 * smooth(0.45, 1, m); bar.material.roughness = lerp(0.3, 0.16, sag); bar.material.metalness = lerp(0.95, 0.72, sag); bar.material.emissive.set("#8d979e"); bar.material.emissiveIntensity = 0.28 * sag;
  } };
}
// ------------------------------------------------------------------ star mould
function starShape(r) { const s = new THREE.Shape(), P = []; for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r * 0.52 : r; P.push([Math.cos(a) * q, Math.sin(a) * q]); } for (let k = 0; k < 10; k++) { const a = P[k], b = P[(k + 1) % 10], c = 0.16, p = [lerp(a[0], b[0], c), lerp(a[1], b[1], c)], q = [lerp(a[0], b[0], 1 - c), lerp(a[1], b[1], 1 - c)]; if (!k) s.moveTo(...p); else s.quadraticCurveTo(a[0], a[1], ...p); s.lineTo(...q); } s.quadraticCurveTo(P[0][0], P[0][1], lerp(P[0][0], P[1][0], 0.16), lerp(P[0][1], P[1][1], 0.16)); return s; }
function mould() {
  const g = new THREE.Group(), gr = real("s723Iron", "#3a3f45", { roughness: 0.75, metalness: 0.15 }), s = new THREE.Shape(); s.moveTo(-0.95, -0.85); s.lineTo(0.95, -0.85); s.lineTo(0.95, 0.85); s.lineTo(-0.95, 0.85); s.closePath(); const hole = starShape(0.7); s.holes.push(new THREE.Path(hole.getPoints(8)));
  const top = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3 }), gr, g, 0, 0.18, 0); top.rotation.x = -Math.PI / 2; mesh(rbox(1.94, 0.16, 1.74, 0.03), gr, g, 0, 0.09, 0);
  const G = new THREE.ExtrudeGeometry(starShape(0.715), { depth: 0.2, bevelEnabled: false, curveSegments: 10 }), liq = mesh(G, liquidTin(), g, 0, 0.17, 0), sol = mesh(G, real("s723Tin", "#d3d8dc", { metalness: 0.92, roughness: 0.34 }), g, 0, 0.1705, 0); liq.rotation.x = sol.rotation.x = -Math.PI / 2; sol.userData.dw = true; sol.renderOrder = 1; return { g, set(fill, hard) { liq.visible = fill > 0.01; liq.scale.z = Math.max(0.02, fill); sol.scale.z = Math.max(0.02, fill); fade(sol, fill > 0.99 ? hard : 0); } };
}
// ------------------------------------------------------------------ cold bottle
const BP = [[0.001, 0.02], [0.4, 0.0], [0.47, 0.05], [0.48, 0.16], [0.48, 1.45], [0.45, 1.68], [0.34, 1.92], [0.21, 2.12], [0.165, 2.32], [0.16, 2.62]], radB = (y) => { for (let i = 4; i < BP.length; i++) if (y <= BP[i][1]) return lerp(BP[i - 1][0], BP[i][0], clamp((y - BP[i - 1][1]) / (BP[i][1] - BP[i - 1][1]))); return 0.16; };
function bottle() {
  const g = new THREE.Group(), w = lathe(BP.filter((p) => p[1] < 2.2).map(([r, y]) => [Math.max(0.001, r * 0.93), y + 0.04]).concat([[0.001, 2.16]]), new THREE.MeshPhysicalMaterial({ color: "#3f8f6d", roughness: 0.1, clearcoat: 1, emissive: "#1c5a40", emissiveIntensity: 0.35, transparent: true, opacity: 0.88 }), g, 72); w.renderOrder = 2;
  const gl = lathe(BP, glass("#d6ffe9", 1.3), g, 96, 60); gl.castShadow = false; gl.renderOrder = 6; const cap = lathe([[0.001, 0.36], [0.16, 0.35], [0.185, 0.32], [0.19, 0.03], [0.2, 0], [0.17, 0]], std("#c9a53d", { metalness: 0.9, roughness: 0.32 }), g, 60); cap.position.y = 2.4;
  const n = 620, R = rng(23), dm = new THREE.InstancedMesh(sphere(1, 12, 8), new THREE.MeshPhysicalMaterial({ color: "#a9d9c8", roughness: 0.02, clearcoat: 1, transparent: true, opacity: 0.42, envMapIntensity: 2.6 }), n), W = []; dm.frustumCulled = false; dm.castShadow = false; dm.renderOrder = 8; g.add(dm);
  for (let k = 0; k < n; k++) W.push([R() * 6.283, 0.12 + R() * 2.0, 0.011 + 0.024 * Math.pow(R(), 3), R(), k < 16]);
  return { g, set(t) { W.forEach((d, k) => { let y = d[1], s = d[2] * smooth(0.5 + 4 * d[3], 5 + 5 * d[3], t); if (d[4]) { s = 0.036 * smooth(1 + 3 * d[3], 6 + 2 * d[3], t); y = Math.max(0.04, 0.7 + 0.8 * d[3] - 0.09 * Math.pow(Math.max(0, t - 6 - 2 * d[3]), 1.8)); } const r = radB(y) + 0.004; A.set(Math.cos(d[0]) * r, y, Math.sin(d[0]) * r); QA.setFromAxisAngle(UP, -d[0]); M4.compose(A, QA, B.set(s * 0.5, s * (d[4] ? 1.35 : 1), s)); dm.setMatrixAt(k, M4); }); dm.instanceMatrix.needsUpdate = true; } };
}
// ------------------------------------------------------------------ ice lolly
function lolly(h, r, mat) { // rounded top at +y, two long grooves
  const b = 0.1, q = r - b, y0 = -h / 2 + b, y1 = h / 2 - r, s = new THREE.Shape(); s.moveTo(-q * 0.96, y0); s.lineTo(q * 0.96, y0); s.lineTo(q, y1); s.absellipse(0, y1, q, r - b, 0, Math.PI, false); s.closePath();
  const G = new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 8, curveSegments: 32 }); G.translate(0, 0, -0.08); return mesh(G, mat);
}
function lollyTray(scene) {
  const g = new THREE.Group(); scene.add(g); const juice = new THREE.MeshPhysicalMaterial({ color: "#ff7a1f", roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.85, emissive: "#c84a00", emissiveIntensity: 0.22 }), pl = glass("#f2fbff", 1.5), wood = real("wood", "#dcb881", { roughness: 0.7 }), shelf = real("s723Ice", "#dfeaf2", { roughness: 0.55 });
  mesh(new THREE.BoxGeometry(12, 0.2, 5), shelf, g, 0, -0.1, 0); mesh(rbox(4.5, 0.12, 1.25, 0.05), std("#f3f7f9", { roughness: 0.35 }), g, 0, 1.9, 0);
  for (const x of [-1.4, 0, 1.4]) { const j = lolly(1.5, 0.44, juice); j.rotation.z = Math.PI; j.position.set(x, 0.9, 0); j.renderOrder = 2; j.scale.set(0.94, 0.94, 0.94); g.add(j); const m = lolly(1.72, 0.47, pl); m.rotation.z = Math.PI; m.position.set(x, 0.96, 0); m.scale.set(1.02, 1, 1.12); m.castShadow = false; m.renderOrder = 6; g.add(m); mesh(rbox(1.5, 0.2, 0.05, 0.024), wood, g, x, 1.85, 0).rotation.z = Math.PI / 2; }
  return g;
}
function bigLolly(scene) {
  const g = new THREE.Group(); scene.add(g); const m = lolly(2.0, 0.6, real("s723Ice", "#ff8427", { roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.4, emissive: "#b84300", emissiveIntensity: 0.25 })); g.add(m); m.position.y = 1.0; for (const x of [-0.22, 0.22]) { const c = mesh(new THREE.CapsuleGeometry(0.075, 1.0, 8, 20), real("s723Ice", "#d9610f", { roughness: 0.5 }), g, x, 0.95, 0.165); c.scale.z = 0.4; c.castShadow = false; }
  mesh(rbox(2.6, 0.26, 0.07, 0.03), real("wood", "#dcb881", { roughness: 0.7 }), g, 0, -1.0, 0).rotation.z = Math.PI / 2; return g;
}

const LX = -1.3, BOIL = 8.6, WB = TOP + 0.036, sc = (cam, k, at = 0) => cam.map(([t, a, b]) => [at + t / k, a, b]); // two scenes share one now (boiling, condensing); others run a little faster
export default {
  id: "s7-2-3", book: "s7", sec: "2.3", poster: 2, title: { en: "Why does a solid melt?", vi: "Vì sao chất rắn nóng chảy?" },
  scenes: [
    { name: "Question", dur: 6.5, en: "This solid tin is over a flame. Why does it melt?", vi: "Thỏi thiếc cứng nằm trong muôi sắt trên ngọn lửa. Vì sao nó hóa lỏng?", caps: [[0.8, 6.5, "Why does solid <b>tin</b> melt?"]],
      cam: [[0, [LX + 1.4, 4.4, 5.2], [LX, 1.3, 0]], [6.5, [LX + 0.5, 4.1, 3.3], [LX, 1.6, 0]]] },
    { name: "Heating", dur: 14, flow: true, en: "The yellow lines show attractive forces. Hot particles vibrate more and need more space, so the solid expands. This model exaggerates the change.", vi: "Mỗi quả bóng là một hạt; vạch vàng vẽ lực hút. Khung trắng là kích thước lúc nguội: khi nóng, hạt cần nhiều chỗ hơn nên chất rắn nở ra (mô hình vẽ quá lên).", caps: [[0.8, 6.2, "<b>Attractive forces</b> hold the particles."], [6.8, 10, "<b class='hi'>Heat energy</b> makes them vibrate more."], [10.4, 14, "They take up more space: solids <b class='big'>expand</b>"]],
      cam: [[0, [0.5, 2.6, 7.0], [0, 1.7, 0]], [6, [0.3, 2.3, 6.4], [0, 1.7, 0]], [14, [-0.5, 2.3, 6.4], [0, 1.7, 0]]] },
    { name: "Melting", dur: 12, flow: true, en: "Tin melts at about 232 °C. The forces cannot hold the fixed pattern, but the particles still touch.", vi: "Thiếc nóng chảy ở khoảng 232 °C. Các hạt dao động mạnh đến mức lực hút không giữ nổi trật tự cố định, nhưng chúng vẫn chạm nhau.", caps: [[0.8, 5.8, "The forces cannot hold the <b>fixed pattern</b>."], [6.4, 12, "Particles slide past each other: <b class='hi'>liquid</b>!"]],
      cam: [[0, [0.35, 4.5, 4.9], [-0.02, 1.62, 0]], [12, [0.0, 4.6, 4.6], [-0.02, 1.64, 0]]] },
    { name: "Freezing", dur: 12, flow: true, en: "We pour the tin into a star mould. Heat energy leaves, and the particles slow down until they only vibrate in place.", vi: "Rót thiếc vào khuôn hình sao. Năng lượng nhiệt truyền ra xung quanh, các hạt chậm lại rồi chỉ còn dao động tại chỗ.", caps: [[0.8, 4.8, "Pour it. Heat energy <b>leaves</b>."], [5.4, 12, "Slower particles, fixed pattern: <b class='lo'>solid</b> again."]],
      cam: [[0, [0.2, 3.9, 5.3], [0, 0.95, 0]], [12, [0.0, 4.1, 5.0], [0, 0.95, 0]]] },
    { name: "Gas", dur: 18.6, flow: true, en: "In boiling water, some particles have enough energy to escape as gas. When they meet a cold bottle, they lose energy, slow down and gather into drops of liquid.", vi: "Nước sôi: một số hạt có đủ năng lượng để thoát khỏi lực hút, thành khí. Gặp mặt chai lạnh, hạt hơi nước mất năng lượng, chậm lại và tụ thành giọt.", caps: [[0.8, 8.2, "<b class='hi'>Boiling</b>: some particles escape as <b>gas</b>."], [9.4, 13.4, "A cold bottle in warm air."], [13.9, 18.6, "Gas particles lose energy <i>→</i> <b class='lo'>liquid</b> drops."]],
      cam: [[0, [0.5, 3.0, 7.0], [0.1, 1.6, 0]], [BOIL - 0.01, [0.1, 2.9, 6.5], [0.1, 1.65, 0]], ...sc([[0, [0.4, 2.2, 6.9], [0, 1.2, 0]], [12, [-0.1, 2.0, 6.0], [0, 1.25, 0]]], 1.2, BOIL)] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], en: "Orange juice freezes into an ice lolly. Do its particles gain energy or lose energy?", ans: "Right! The particles lose energy as they freeze.", vi: "Nước cam trong ngăn đá đông lại thành kem que. Các hạt nhận thêm hay mất năng lượng?", caps: [[0.6, 10, "Orange juice <b>freezes</b>."], [2.4, 10, "Do particles <b>gain</b> or <b>lose</b> energy?"], [10.5, 14, "They <b class='big'>lose</b> energy!"]],
      cam: [[0, [1.6, 2.6, 6.4], [0, 1.2, 0]], [10, [-0.8, 2.4, 6.0], [0, 1.2, 0]], [10.01, [0.2, 1.9, 6.4], [0, 1.45, 0]], [14, [-0.1, 1.9, 6.1], [0, 1.45, 0]]] }
  ],
  async build(S) {
    const { scene } = S, dark = studio("#48606f", "#22343f", "#0c151c"), warm = backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#b98f63"); l.addColorStop(0.55, "#8f6a48"); l.addColorStop(1, "#4e3826"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(16px)"; const q = rng(12); c.fillStyle = "rgba(255,240,205,.75)"; c.fillRect(120, 30, 190, 230); c.fillStyle = "rgba(90,60,38,.6)"; c.fillRect(210, 30, 10, 230); c.fillStyle = "rgba(70,46,30,.7)"; c.fillRect(440, 120, 520, 16); for (let k = 0; k < 9; k++) { c.fillStyle = ["#c55a3a", "#e4c06a", "#6f9a72", "#d9d2c2"][k % 4]; c.fillRect(470 + k * 52, 62 + q() * 20, 32, 58); } });
    const ice = studio("#cfe2ee", "#93b3c8", "#5b7c94"), room = studio("#5b6f78", "#33454e", "#141f26");
    const simA = particleSim(block(6, 6, 4), 28, (t) => 0.025 + 0.2 * smooth(5.5, 11, t) + 0.5 * smooth(15, 20.5, t) - 0.14 * smooth(22, 26, t), 7), simB = particleSim(block(9, 4, 4), 14, (t) => 0.03 + 0.12 * smooth(2.5, 6, t) + 0.5 * smooth(5.2, 9, t), 11);
    const L = lens(scene, S), frameW = new THREE.Group(); L.g.add(frameW); { const m = new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false }), x0 = -0.82, x1 = 0.86, y0 = FLOOR + 0.01, y1 = FLOOR + 1.36; for (const [x, y, w, h] of [[x0, (y0 + y1) / 2, 0.022, y1 - y0], [x1, (y0 + y1) / 2, 0.022, y1 - y0], [(x0 + x1) / 2, y1, x1 - x0 + 0.022, 0.022]]) mesh(new THREE.BoxGeometry(w, h, 0.022), m, frameW, x, y, 0.54).castShadow = false; }
    const pot = new THREE.Group(); scene.add(pot); pot.add(bench(18, 8, "#7d5637")); const wb = labBeaker(0.66, 1.45, [["50", 0.42], ["100", 0.74], ["150", 1.06]]), ws = surface(0.645), bb = bubbles(0.6), stm = steam(); wb.g.position.set(LX, WB, 0); ws.mesh.position.x = LX; bb.mesh.position.set(LX, WB, 0); stm.g.position.set(LX, WB + 1.2, 0); pot.add(wb.g, ws.mesh, bb.mesh, stm.g); const pb = burner(), pt = tripod(); pb.g.position.x = pt.position.x = LX; pot.add(pb.g, pt);
    const lab = new THREE.Group(), kit = new THREE.Group(); scene.add(lab, kit); const bn = bench(18, 8, "#7d5637"); lab.add(bn);
    const br = burner(), tp = tripod(false), ld = ladle(), md = mould(); lab.add(br.g, tp, ld.g, md.g); br.g.position.x = tp.position.x = LX; tp.scale.y = 1.12; const RY = (TOP - 0.06) * 1.12, tile = mesh(rbox(2.6, 0.08, 2.4, 0.03), std("#cfc8ba", { roughness: 0.9 }), lab, LX, 0.04, 0.1), stream = mesh(cyl(0.05, 0.035, 1, 20), liquidTin(), lab), gl = glow(lab, "#ff8a3a");
    kit.add(bench(18, 8, "#a5713f")); const bt = bottle(); kit.add(bt.g); bt.g.position.set(LX, 0, 0); const tray = lollyTray(scene), big = bigLolly(scene); big.position.set(-1.35, 0.72, 0); big.rotation.set(-0.05, 0.25, 0.12);
    // gas particles near the cold bottle: the first ones land and stay, the others fly past
    const R = rng(31), GAS = []; const slots = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 7 - i * 2; j++) for (let l = 0; l < 2; l++) slots.push(V(-0.95 + 0.135 + i * 0.225 + R() * 0.06, (j - (6 - i * 2) / 2) * 0.262 + (i % 2) * 0.03 + R() * 0.07, -0.12 + l * 0.25)); slots.sort((a, b) => a.x - b.x + 0.25 * (Math.abs(a.y) - Math.abs(b.y)));
    slots.forEach((s, k) => { const a = (R() - 0.5) * 1.7; GAS.push({ s, at: 0.6 + k * 0.32, d: V(Math.cos(a), Math.sin(a), 0), v: 0.95 + R() * 0.4, j: R() * 6 }); }); const FLY = []; for (let k = 0; k < 9; k++) FLY.push([R() * 4, R() * 4, 0.5 + R() * 0.4, 0.4 + R() * 0.5, R() - 0.5]); const T0 = V(0, 0, 0), ESC = []; for (let k = 0; k < 17; k++) ESC.push([Math.floor((k + R()) * 8.4), (k * 0.618) % 1, -0.95 + 1.9 * ((k * 7) % 17) / 16, 0.45 * (R() - 0.5), 0.7 * (R() - 0.5), 0.24 + 0.1 * R()]);
    return function frame(k, T, time) {
      const boil = k === 4 && T < BOIL, t = k === 4 ? (boil ? T : (T - BOIL) * 1.2) : k === 2 || k === 3 ? T * 14 / 12 : T; pot.visible = boil; // t: the time of the older scenes
      const q = k === 5, ans = q && t >= 10, isLab = k === 0 || k === 2 || k === 3; lab.visible = isLab; kit.visible = k === 4 && !boil; frameW.visible = k === 1; frameW.scale.setScalar(1); tray.visible = q && !ans; big.visible = ans; scene.background = boil ? room : k === 4 ? warm : q ? ice : isLab ? room : dark;
      S.key.intensity = q ? 2.2 : 2.6; S.hemi.intensity = k === 1 ? 0.8 : 0.6; scene.environmentIntensity = k === 1 ? 0.6 : 0.85; S.fill.intensity = 0.8; L.iron.visible = k < 4 || q || boil; L.cold.visible = k === 4 && !boil; L.hideSparks(); br.g.visible = tp.visible = k !== 3; md.g.visible = tile.visible = k === 3; stream.visible = false; gl.visible = false; L.place(0, 0, 0, 1, S.camera, null, 0, 0);
      if (k === 0) { br.set(t, 0.72); ld.g.position.set(LX, RY - 0.17, 0); ld.g.rotation.set(0, 0, 0); ld.set(t, 0); }
      else if (k === 1) { L.place(0, 1.72, 0, 1.0, S.camera, null); const e = seg(t, 6, 11); L.show(simA, t, 0.06 + 0.55 * e, smooth(1.2, 2.6, t), 0.06 + 0.5 * seg(t, 7.5, 13), 1 + 0.09 * seg(t, 6.4, 11.5)); L.sparks(t, seg(t, 5.6, 7), 1); }
      else if (k === 2) { const m = seg(t, 2.6, 11.5); br.set(t, 0.72); ld.g.position.set(LX, RY - 0.17, 0); ld.g.rotation.set(0, 0, 0); ld.set(t, m); T0.set(LX + 0.2, RY + 0.17, 0.12); L.place(1.2, 1.72, 0.1, 0.8, S.camera, T0, 0.12); L.show(simA, 14 + t, 0.6 + 0.4 * seg(t, 1, 5), 1, 0.56 + 0.44 * seg(t, 1.5, 6)); L.sparks(t, 1, 1); }
      else if (k === 3) {
        md.g.position.set(LX, 0.08, 0.1); const tilt = seg(t, 0.4, 2.0) * (1 - seg(t, 4.4, 5.6)), away = seg(t, 5.0, 7.0), fill = seg(t, 1.7, 4.8); ld.set(t, 1); ld.g.position.set(LX - 0.72 - 2.6 * away, 1.02 + 0.8 * away, 0.1); ld.g.rotation.set(0, 0, -0.85 * tilt); ld.pool.position.set(0.3 * tilt, 0.2 + 0.05 * tilt, 0); ld.pool.quaternion.setFromAxisAngle(V(0, 0, 1), 0.85 * tilt).multiply(FLAT); ld.pool.scale.setScalar(lerp(0.57, 0.4, tilt)); ld.pool.visible = t < 4.6; md.set(fill, seg(t, 6.4, 11.5));
        const on = t > 1.6 && t < 4.7; stream.visible = on; if (on) { A.set(0.8, 0.5, 0).applyAxisAngle(V(0, 0, 1), ld.g.rotation.z).add(ld.g.position); const y0 = 0.27 + 0.19 * fill, w = Math.min(1, (t - 1.6) * 5, (4.7 - t) * 5); stream.position.set(A.x + 0.01, (A.y + y0) / 2, A.z); stream.scale.set(w, A.y - y0, w); }
        T0.set(LX + 0.15, 0.46, 0.2); const e = 1 - seg(t, 2.5, 9.5); L.place(1.25, 1.12, 0.1, 0.8, S.camera, T0, 0.12, seg(t, 0.2, 1.4)); L.show(simB, 14 - t, 0.06 + 0.86 * e, 1); L.sparks(t, hold(t, 2.4, 3.6, 9, 11), -1);
      } else if (boil) { // water boils: every sixth particle breaks free and leaves at the top
        const lv = 0.98 - 0.05 * lin(t, 0, BOIL); wb.fill(lv); ws.set(time, 0.95, WB + lv + 0.004); bb.set(time, 1, 1, 0.02, lv); stm.set(time, 0.92); pb.set(time, 0.95); T0.set(LX + 0.35, WB + 0.62, 0.5); L.place(1.25, 1.75, 0.1, 0.88, S.camera, T0, 0.12); L.show(simA, 17 + t, 0.9, 0, 0.8);
        ESC.forEach(([i, h, x, z, d, v]) => { const u = (t * v + h) % 1; C.set(x + d * u, lerp(-0.2, 1.6, u), z); L.set(i, C, 0.112 * Math.min(1, u * 9), 1); L.P[i].set(50 + i * 9, 0, 0); });
        L.links(144, 0.6); L.done(); L.sparks(t, 1, 1);
      } else if (k === 4) {
        bt.set(t); T0.set(LX + 0.46, 1.2, 0.15); L.place(1.45, 1.38, 0.1, 0.9, S.camera, T0, 0.1);
        for (let i = 0; i < 144; i++) { if (i < GAS.length) { const a = GAS[i], w = t - a.at, land = clamp(w * 4); if (w < 0) { A.copy(a.s).addScaledVector(a.d, -w * a.v); C.copy(A); } else { C.copy(a.s); C.x += 0.012 * Math.sin(t * 9 + a.j); C.y += 0.014 * Math.sin(t * 7.3 + a.j * 2); } L.set(i, C, 0.112, lerp(0.95, 0.06, land)); L.P[i].copy(C); L.P[i].y -= FLOOR; L.P[i].multiplyScalar(land > 0.99 ? 1 / D : 90); L.P[i].x += land > 0.99 ? 0 : i * 9; }
          else if (i < GAS.length + FLY.length) { const f = FLY[i - GAS.length], tri = (z) => Math.abs(((z % 2) + 2) % 2 - 1) * 2 - 1; C.set(0.4 + 0.78 * tri(f[0] + t * f[2]), 1.1 * tri(f[1] + t * f[3]), f[4] * 0.6); L.set(i, C, 0.112, 0.95); } else L.set(i, C, 0, 0); } L.links(GAS.length, 1); L.done();
      } else if (ans) { const e = 1 - seg(t, 10.4, 13); T0.set(-1.12, 1.75, 0.2); L.place(1.45, 1.6, 0.1, 0.9, S.camera, T0, 0.12); L.show(simB, 1.5 + 3.5 * e, 0.06 + 0.4 * e, 1); L.sparks(t, 1, -1); }
    };
  }
};
const hold = (t, a, b, c, d) => seg(t, a, b) * (1 - seg(t, c, d));
