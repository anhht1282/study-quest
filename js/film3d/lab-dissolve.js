// Film "Where does the sugar go?" - Science 8, topic 2.1 Dissolving (lab-dissolve). Also a small kit for the other particle films.
import { THREE, V, clamp, lerp, smooth, seg, lin, rng, real, mesh, sphere, cyl, std, backdrop, vessel, bench, glass, LOOKS } from "./core.js";

const M4 = new THREE.Matrix4(), QI = new THREE.Quaternion(), E3 = new THREE.Euler(), S3 = new THREE.Vector3(), P3 = new THREE.Vector3();
LOOKS.disSugar = "float n = vn(q * 46.), m = vn(q * 90.); hgt = .016 * n + .008 * m; tint = vec3(.86 + .2 * n);";
LOOKS.disLemon = "vec2 c = cells(q * 17.); hgt = -.012 * (1. - smoothstep(0., .5, c.x)); tint = mix(vec3(.93, .86, .7), vec3(1.05), fbm(q * 4.) * 1.3);";
LOOKS.disPaper = "float n = fbm(vec3(q.x * 40., q.y * 9., q.z * 40.)); hgt = .0015 * n; tint = vec3(.95 + .08 * n);";
LOOKS.disSteel = "float n = vn(vec3(length(q.xz) * 170., 1., 1.)); hgt = .0004 * n; tint = vec3(.9 + .16 * n);";

// ------------------------------------------------------------------ kit
/** out-of-focus room behind the bench */
export const room = (warm = false, seed = 5) => backdrop((c) => {
  const l = c.createLinearGradient(0, 0, 0, 540); (warm ? ["#5a4a40", "#4a3a31", "#1f1713"] : ["#4d6b78", "#34505e", "#131f27"]).forEach((x, i) => l.addColorStop([0, 0.5, 1][i], x)); c.fillStyle = l; c.fillRect(0, 0, 960, 540);
  const q = rng(seed), soft = (x, y, r, col, a) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(" + col + "," + a + ")"); g.addColorStop(0.55, "rgba(" + col + "," + a * 0.55 + ")"); g.addColorStop(1, "rgba(" + col + ",0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
  soft(190, 120, 270, warm ? "255,214,160" : "205,232,245", 0.5); soft(300, 150, 200, warm ? "255,224,180" : "215,238,248", 0.35);
  for (let k = 0; k < 13; k++) soft(420 + q() * 540, 60 + q() * 200, 26 + q() * 50, warm ? ["255,190,110", "220,120,80", "150,170,120"][k % 3] : ["120,200,220", "240,200,140", "150,190,160"][k % 3], 0.16);
});
/** box with rounded edges */
export function rbox(w, h, d, r, n = 5) {
  const g = new THREE.BoxGeometry(w, h, d, 2 * n + 2, 2 * n + 2, 2 * n + 2), p = g.attributes.position, m = [w / 2, h / 2, d / 2], N = g.attributes.normal;
  const at = (v, a) => { const s = v / m[a], k = Math.round((s + 1) / 2 * (2 * n + 2)), i = Math.min(k, 2 * n + 2 - k), sg = Math.sign(s); return i > n ? 0 : sg * (m[a] - r + r * Math.sin((1 - i / (n + 1)) * Math.PI / 2)); };
  for (let i = 0; i < p.count; i++) { const v = [at(p.getX(i), 0), at(p.getY(i), 1), at(p.getZ(i), 2)], c = v.map((x, a) => clamp((x + m[a] - r) / (2 * (m[a] - r))) * 2 * (m[a] - r) - (m[a] - r)), e = new THREE.Vector3(v[0] - c[0], v[1] - c[1], v[2] - c[2]).normalize(); if (e.lengthSq() < 0.5) e.set(N.getX(i), N.getY(i), N.getZ(i)); p.setXYZ(i, c[0] + e.x * r, c[1] + e.y * r, c[2] + e.z * r); N.setXYZ(i, e.x, e.y, e.z); }
  return g;
}
/** vessels have their outer bottom below 0: stand them at this height */
export const LIFT = 0.036;
/** flat bottoms for core.js vessels (their smoothed normals draw a star on the bottom) */
export function flat(v) {
  const fix = (g, y0) => { const p = g.attributes.position, n = g.attributes.normal; if (!p) return; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < y0 + 0.01) n.setXYZ(i, 0, Math.sign(n.getY(i)) || 1, 0); } n.needsUpdate = true; }, y0 = 0, f = v.fill; let last;
  fix(v.glass.geometry, y0); v.fill = (l, c, o) => { f(l, c, o); if (v.liquid.geometry !== last) { last = v.liquid.geometry; const p = last.attributes.position, n = last.attributes.normal; if (p) { fix(last, y0); for (let i = 0; i < p.count; i++) if (Math.abs(p.getY(i) - l) < 1e-4) n.setXYZ(i, 0, 1, 0); } } }; return v;
}
/** laboratory beaker with a spout and a printed scale; marks = [[text, height], ...] */
export function labBeaker(r = 0.7, h = 1.7, marks = [["50", 0.55], ["100", 0.95], ["150", 1.35]], o = {}) {
  const v = vessel([[r * 0.93, 0], [r, 0.07], [r, h * 0.8], [r, h * 0.88], [r, h * 0.94], [r, h]], Object.assign({ wall: 0.03, liquid: "#a9d8ee", opacity: 0.36 }, o)), dir = o.spout == null ? Math.PI : o.spout;
  const bend = (p, ya, za) => { for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = ya ? p.getY(i) : p.getZ(i), z = za ? p.getZ(i) : p.getY(i), a = Math.atan2(Math.sin(Math.atan2(z, x) - dir), Math.cos(Math.atan2(z, x) - dir)), k = 1 + 0.22 * Math.exp(-a * a / 0.05) * (ya ? smooth(h * 0.78, h, y) : 1); p.setX(i, x * k); za ? p.setZ(i, z * k) : p.setY(i, z * k); } p.needsUpdate = true; };
  bend(v.glass.geometry.attributes.position, true, true); const lip = v.g.children.find((c) => c.geometry.type === "TorusGeometry"); if (lip) bend(lip.geometry.attributes.position, false, false);
  if (marks.length) {
    const c = document.createElement("canvas"); c.width = 256; c.height = 512; const x = c.getContext("2d"), Y = (y) => 512 - y / h * 512; x.fillStyle = x.strokeStyle = "rgba(255,255,255,.9)"; x.lineWidth = 5; x.font = "bold 38px Arial"; x.textBaseline = "middle";
    marks.forEach(([s, y], i) => { x.fillRect(30, Y(y) - 2.5, 74, 5); x.fillText(s, 116, Y(y)); const y2 = i ? (y + marks[i - 1][1]) / 2 : y / 2 + 0.05; x.fillRect(30, Y(y2) - 2, 44, 4); }); x.font = "bold 32px Arial"; x.fillText("cm³", 116, Y(marks[marks.length - 1][1]) - 44);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const s = mesh(new THREE.CylinderGeometry(r + 0.036, r + 0.036, h, 24, 1, true, -0.62, 1.05), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, opacity: 0.8 }), v.g, 0, h / 2, 0); s.castShadow = s.receiveShadow = false; s.renderOrder = 7;
  }
  return flat(v);
}
/** electronic top pan balance; the pan's top is at y = PAN. show("22.40") */
export const PAN = 0.74;
export function balance() {
  const g = new THREE.Group(), sh = new THREE.Shape([[-1.25, 0], [1.5, 0], [1.5, 0.12], [1.12, 0.52], [1.02, 0.56], [-1.25, 0.56]].map((p) => new THREE.Vector2(...p)));
  const body = mesh(new THREE.ExtrudeGeometry(sh, { depth: 2.3, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 5 }), new THREE.MeshPhysicalMaterial({ color: "#d9dee0", roughness: 0.42, clearcoat: 0.35 }), g, 1.15, 0.06, 0); body.rotation.y = -Math.PI / 2;
  for (const x of [-1, 1]) for (const z of [-1.05, 1.25]) mesh(cyl(0.1, 0.12, 0.08, 20), std("#22262a"), g, x, 0.03, z);
  const pan = mesh(new THREE.LatheGeometry([[0.001, 0], [0.9, 0], [0.97, 0.012], [0.985, 0.03], [0.97, 0.045], [0.9, 0.04], [0.001, 0.04]].map((p) => new THREE.Vector2(...p)), 80), real("disSteel", "#dfe3e6", { metalness: 0.55, roughness: 0.34 }), g, 0, PAN - 0.04, -0.15); mesh(cyl(0.3, 0.36, 0.1), std("#3a4046"), g, 0, 0.66, -0.15);
  const f = new THREE.Group(); f.position.set(0, 0.42, 1.365); f.rotation.x = -Math.atan2(0.38, 0.4); g.add(f);
  mesh(rbox(1.42, 0.44, 0.04, 0.018), std("#2b3138", { roughness: 0.35 }), f, -0.3, 0, 0.02);
  const c = document.createElement("canvas"); c.width = 640; c.height = 170; const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  mesh(new THREE.PlaneGeometry(1.32, 0.35), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false }), f, -0.3, 0, 0.043).castShadow = false;
  [["#3f8f5a", 0.62], ["#c94f43", 0.93]].forEach(([k, x]) => { const b = mesh(cyl(0.09, 0.1, 0.05, 28), std(k, { roughness: 0.4 }), f, x, 0, 0.02); b.rotation.x = Math.PI / 2; });
  let last = ""; const SEG = { 0: "abcdef", 1: "bc", 2: "abged", 3: "abgcd", 4: "fgbc", 5: "afgcd", 6: "afgedc", 7: "abc", 8: "abcdefg", 9: "abcdfg" };
  return { g, pan, show(s) {
    if (s === last) return; last = s; const x = c.getContext("2d"); x.fillStyle = "#b9ccb0"; x.fillRect(0, 0, 640, 170); const W = 58, H = 106; let px = 500;
    const bar = (a, b, w, h, on) => { x.fillStyle = on ? "#152019" : "rgba(30,50,35,.05)"; x.beginPath(); x.roundRect ? x.roundRect(a, b, w, h, 5) : x.rect(a, b, w, h); x.fill(); };
    for (const ch of [...s].reverse()) { if (ch === ".") { bar(px - 20, 125, 14, 14, true); continue; } px -= W + 26; const o = SEG[ch] || "", y = 32, q = 13; bar(px + q, y, W - 2 * q, q, o.includes("a")); bar(px + q, y + H / 2 - q / 2, W - 2 * q, q, o.includes("g")); bar(px + q, y + H - q, W - 2 * q, q, o.includes("d")); bar(px, y + q, q, H / 2 - q - 3, o.includes("f")); bar(px + W - q, y + q, q, H / 2 - q - 3, o.includes("b")); bar(px, y + H / 2 + 3, q, H / 2 - q - 3, o.includes("e")); bar(px + W - q, y + H / 2 + 3, q, H / 2 - q - 3, o.includes("c")); px -= 0; }
    x.fillStyle = "#152019"; x.font = "bold 84px Arial"; x.fillText("g", 540, 134); tx.needsUpdate = true;
  } };
}
/** white crystals: small cubes. set(k, position, size), done() */
export function crystals(n, size, color = "#ffffff", o = {}) {
  const m = new THREE.InstancedMesh(new THREE.BoxGeometry(size, size, size), new THREE.MeshPhysicalMaterial(Object.assign({ color, roughness: 0.25, clearcoat: 0.6, emissive: color, emissiveIntensity: 0.1 }, o)), n), q = [], R = rng(77); m.frustumCulled = false; m.castShadow = m.receiveShadow = true;
  for (let k = 0; k < n; k++) q.push(new THREE.Quaternion().setFromEuler(E3.set(R() * 6, R() * 6, R() * 6)));
  return { mesh: m, set(k, p, s = 1) { M4.compose(p, q[k], S3.set(s, s, s)); m.setMatrixAt(k, M4); }, done() { m.instanceMatrix.needsUpdate = true; } };
}
/** particle motion worked out once at the start and then only read, so the film can jump to any time.
 *  a: [{x,y,z,r}], step(p, i, t) changes p.vx.. (before contacts), box(p) keeps p inside. at(i, t, out) */
export function bake(a, secs, { fps = 20, iters = 3, step, box, push = 0.5 }) {
  const n = a.length, F = Math.ceil(secs * fps) + 1, D = new Float32Array(F * n * 3), dt = 1 / fps, C = 2 * a.reduce((m, p) => Math.max(m, p.r), 0), H = new Map(), key = (x, y, z) => (x + 500) * 1048576 + (y + 500) * 1024 + z + 500;
  a.forEach((p) => { p.vx = p.vx || 0; p.vy = p.vy || 0; p.vz = p.vz || 0; });
  for (let f = 0; f < F; f++) {
    a.forEach((p, i) => { D.set([p.x, p.y, p.z], (f * n + i) * 3); p.ox = p.x; p.oy = p.y; p.oz = p.z; step(p, i, f * dt); p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; });
    for (let it = 0; it < iters; it++) {
      H.clear(); a.forEach((p, i) => { const k = key(Math.floor(p.x / C), Math.floor(p.y / C), Math.floor(p.z / C)), h = H.get(k); h ? h.push(i) : H.set(k, [i]); });
      a.forEach((p, i) => { const X = Math.floor(p.x / C), Y = Math.floor(p.y / C), Z = Math.floor(p.z / C);
        for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) for (let w = -1; w <= 1; w++) { const h = H.get(key(X + u, Y + v, Z + w)); if (h) for (const j of h) if (j > i) { const q = a[j], dx = q.x - p.x, dy = q.y - p.y, dz = q.z - p.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-4, o = p.r + q.r - d; if (o > 0) { const wp = p.fix ? 0 : q.fix ? 1 : 0.5, k = o / d * 2 * push; p.x -= dx * k * wp; p.y -= dy * k * wp; p.z -= dz * k * wp; q.x += dx * k * (1 - wp) * (q.fix ? 0 : 1); q.y += dy * k * (1 - wp) * (q.fix ? 0 : 1); q.z += dz * k * (1 - wp) * (q.fix ? 0 : 1); } } } box(p, i, f * dt); });
    }
  }
  return { n, at(i, t, out) { const x = clamp(t / secs) * (F - 1), f = Math.min(F - 2, Math.floor(x)), k = x - f, u = (f * n + i) * 3, v = u + n * 3; return out.set(lerp(D[u], D[v], k), lerp(D[u + 1], D[v + 1], k), lerp(D[u + 2], D[v + 2], k)); } };
}
/** shiny model particles */
export function balls(n, r, color, o = {}) {
  const m = new THREE.InstancedMesh(sphere(r, 16, 10), new THREE.MeshPhysicalMaterial(Object.assign({ color, roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.15 }, o)), n); m.frustumCulled = false; m.castShadow = m.receiveShadow = true;
  return { mesh: m, set(k, p, s = 1) { M4.compose(p, QI, S3.set(s, s, s)); m.setMatrixAt(k, M4); }, done() { m.instanceMatrix.needsUpdate = true; } };
}
/** steel spoon lying along +x, bowl at the origin */
export function spoon(len = 2.2, w = 0.24) {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: "#cdd3d8", metalness: 1, roughness: 0.2, side: THREE.DoubleSide, envMapIntensity: 1.6 }), b = sphere(1, 40, 20), p = b.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), top = y > -0.03; p.setXYZ(i, x * w * 1.45, (top ? -0.45 * (1 - x * x - z * z) * 0.92 : y * 0.45) * w, z * w * (1 - 0.18 * x)); } b.computeVertexNormals(); mesh(b, m, g);
  const pts = []; for (let k = 0; k <= 20; k++) { const u = k / 20; pts.push(V(w * 1.35 + u * len, 0.12 * Math.sin(u * 2.4), 0)); } const c = new THREE.CatmullRomCurve3(pts), t = new THREE.TubeGeometry(c, 50, 0.035, 10), q = t.attributes.position;
  for (let i = 0; i < q.count; i++) q.setZ(i, q.getZ(i) * (1 + 2.2 * smooth(0.45, 1, (q.getX(i) - w) / len))); t.computeVertexNormals(); mesh(t, m, g); return g;
}

// ------------------------------------------------------------------ this film's things
const N = 1000, RP = 0.8, BR = 0.7, BH = 1.75, LV = 1.05;
const A = {};
function buildSalt() {
  const R = rng(31), pg = new THREE.CircleGeometry(RP, 72, 0, Math.PI * 2), ring = new THREE.RingGeometry(0.0001, RP, 72, 14), p = ring.attributes.position; pg.dispose();
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getY(i); p.setXYZ(i, x, 0.13 * z * z + 0.01, z); } const ix = ring.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } ring.computeVertexNormals();
  A.paper = new THREE.Group(); mesh(ring, real("disPaper", "#e4decb", { side: THREE.DoubleSide, roughness: 0.95 }), A.paper);
  const md = new THREE.LatheGeometry([[0.44, 0], [0.33, 0.09], [0.22, 0.17], [0.1, 0.262], [0.03, 0.31], [0.001, 0.315]].map((p) => new THREE.Vector2(...p)), 48); A.mound = mesh(md, real("disSugar", "#ffffff", { roughness: 0.6 }), A.paper, 0, 0.0, 0);
  A.salt = crystals(N, 0.03); A.sp = [];
  for (let k = 0; k < N; k++) { const a = R() * 6.283, q = Math.sqrt(R()) * 0.5, b = R() * 6.283, s = Math.sqrt(R()) * 0.6, y = 0.34 * Math.pow(Math.max(0, 1 - q / 0.44), 0.85); A.sp.push({ h: V(Math.cos(a) * q, Math.max(y, 0.012 + 0.13 * Math.pow(Math.sin(a) * q, 2)) + 0.012, Math.sin(a) * q), b: V(Math.cos(b) * s, 0.02 + 0.13 * (1 - s / 0.6) * R() + 0.012, Math.sin(b) * s), u: clamp(0.5 - Math.cos(a) * q * 0.75 + (R() - 0.5) * 0.25), j: R() - 0.5, l: R() - 0.5, d: R(), w: R() }); }
}
/** salt on its paper: rest = where the paper lies, o = beaker origin, tip 0..1, stir 0..1, off 0..1 = the empty paper leaves */
function poseSalt(rest, o, lift, tip, stir, off, on, time) {
  const g = A.paper; g.visible = on && off < 0.999; A.salt.mesh.visible = on && stir < 1; if (!on) return;
  const a = -0.95 * seg(tip, 0, 0.45) * (1 - 0.3 * off), lip = V(o.x - 0.32, o.y + BH + 0.26, o.z), L = V(RP * 0.96, 0, 0).applyAxisAngle(V(0, 0, 1), a), up = V(lip.x - RP * 0.96, lip.y + 0.35, lip.z), e = lift;
  P3.copy(rest).lerp(up, e); P3.y += Math.sin(Math.PI * e) * 0.35; const pour = lip.clone().sub(L); P3.lerp(pour, seg(tip, 0, 0.45)); g.position.copy(P3); g.position.x -= 2.6 * off; g.position.y += 2.2 * off; g.rotation.z = a; g.updateMatrixWorld();
  const m = 1 - seg(tip, 0.25, 0.82); A.mound.visible = m > 0.02; A.mound.scale.set(Math.max(0.02, Math.sqrt(m)), Math.max(0.02, m), Math.max(0.02, Math.sqrt(m)));
  A.sp.forEach((s, k) => {
    const st = 0.28 + 0.52 * s.u, q = (tip - st) / 0.2, w = V(0, 0, 0); let z = 1;
    if (q <= 0) { w.copy(s.h); w.x += 0.25 * smooth(st - 0.18, st, tip) * (RP - s.h.x); w.y = lerp(w.y, 0.03, smooth(st - 0.18, st, tip)); w.applyMatrix4(g.matrixWorld); }
    else { const e0 = V(RP * 0.98, 0.02, s.j * 0.22).applyMatrix4(g.matrixWorld.clone()); const y0 = lip.y, ys = o.y + LV; if (q < 0.45) { const f = q / 0.45; w.set(lip.x + 0.02 + 0.3 * f + s.l * 0.08 * f, lerp(y0, ys, f * f), lip.z + s.j * (0.22 + 0.1 * f)); if (f < 0.1) w.lerp(e0, 1 - f / 0.1); } else { const f = clamp((q - 0.45) / 0.55), sx = o.x + s.b.x, sz = o.z + s.b.z; w.set(lerp(lip.x + 0.32 + s.l * 0.08, sx, f), lerp(ys, o.y + s.b.y, f), lerp(lip.z + s.j * 0.32, sz, f)); } }
    if (stir > 0) { const lf = smooth(0, 0.18, stir) * (1 - 0.35 * stir), an = Math.atan2(s.b.z, s.b.x) + time * (3.2 + 1.2 * s.d) * smooth(0, 0.1, stir), rr = Math.hypot(s.b.x, s.b.z); w.set(o.x + Math.cos(an) * rr, o.y + lerp(s.b.y, 0.08 + s.w * (LV - 0.2), lf), o.z + Math.sin(an) * rr); z = 1 - smooth(0.15 + 0.5 * s.d, 0.4 + 0.58 * s.d, stir); }
    A.salt.set(k, w, z);
  }); A.salt.done();
}
function poseRod(o, on, stir, time) { // glass rod: comes down, goes round, lifts out
  const r = A.rod; r.visible = on > 0.01; const a = time * 3.6, c = 0.36 * smooth(0, 0.08, stir) * (1 - smooth(0.92, 1, stir)); r.position.set(o.x + Math.cos(a) * c - 0.05, o.y + 0.1 + (1 - on) * 3.4, o.z + Math.sin(a) * c); r.rotation.set(0.12 * Math.sin(a), 0, -0.16 + 0.08 * Math.cos(a));
}
function buildMicro(hq) { // the crystal in the water, very much enlarged
  const R = rng(9), r = 0.185, a = [], X = 4.1, Y0 = -1.25, Y1 = 2.35, Z0 = -1.35, Z1 = 0.55, nx = 7, ny = 5, nz = 3; A.nc = nx * ny * nz;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) { const x = (i - (nx - 1) / 2) * 2 * r, y = Y0 + r + j * 2 * r, z = Z1 - r - k * 2 * r, far = (ny - 1 - j) * 0.55 + (3 - Math.abs(i - 3)) * 0.42 + k * 0.15; a.push({ x, y, z, r, hx: x, hy: y, hz: z, out: 2.2 + 1.75 * far + R() * 1.3, tx: (R() * 2 - 1) * 3.4, ty: Y0 + 0.4 + R() * 2.9, tz: 0.35 - R() * 1.1, salt: true, c: [R() * 6, R() * 6, R() * 6] }); }
  const n = hq ? 640 : 480; for (let k = 0; k < n;) { const p = { x: (R() * 2 - 1) * X, y: Y0 + r + R() * (Y1 - Y0 - r), z: Z0 + R() * (Z1 - Z0), r, vx: 0, vy: 0, vz: 0, c: [R() * 6, R() * 6, R() * 6] }; if (Math.abs(p.x) < nx * r + 0.1 && p.y < Y0 + ny * 2 * r + 0.1 && p.z > Z1 - nz * 2 * r - 0.1) continue; a.push(p); k++; }
  const box = (p) => { if (p.fix) return; p.x = Math.min(X, Math.max(-X, p.x)); p.y = Math.min(Y1, Math.max(Y0 + r, p.y)); p.z = Math.min(Z1 - r + (p.salt ? 0.1 : 0), Math.max(Z0, p.z)); }, Q = rng(4);
  const step = (p, i, t) => { t -= 1; if (p.salt && t < p.out) { p.fix = true; p.vx = p.vy = p.vz = 0; p.x = p.hx + 0.022 * Math.sin(t * 17 + p.c[0]); p.y = p.hy + 0.022 * Math.sin(t * 19 + p.c[1]); p.z = p.hz + 0.02 * Math.sin(t * 16 + p.c[2]); return; }
    p.fix = false; const s = 2.6; p.vx = 0.8 * p.vx + s * 0.3 * (Q() - 0.5) * 2; p.vy = 0.8 * p.vy + s * 0.3 * (Q() - 0.5) * 2; p.vz = 0.8 * p.vz + s * 0.3 * (Q() - 0.5) * 2; if (p.salt) { p.vx += 0.3 * clamp((p.tx - p.x) / 1.2 * 0.5 + 0.5) - 0.15; p.vy += 0.3 * clamp((p.ty - p.y) / 1.2 * 0.5 + 0.5) - 0.13; p.vz += 0.3 * clamp((p.tz - p.z) / 1 * 0.5 + 0.5) - 0.15; } };
  A.run = bake(a, 15, { step, box }); A.solute = balls(A.nc, r, "#f08a3c"); A.water = balls(n, r, "#3b8fd6");
}
function lemon() {
  const pts = []; for (let k = 0; k <= 40; k++) { const u = k / 40, a = u * Math.PI; pts.push(new THREE.Vector2(Math.max(0.001, 0.42 * Math.pow(Math.sin(a), 0.85) + 0.05 * (Math.exp(-Math.pow((u - 0.03) / 0.05, 2)) + Math.exp(-Math.pow((u - 0.97) / 0.05, 2))) * (u > 0 && u < 1 ? 1 : 0)), -0.58 * Math.cos(a))); }
  return mesh(new THREE.LatheGeometry(pts, 48), real("disLemon", "#f4c81e", { roughness: 0.42, clearcoat: 0.3 }));
}
const O0 = V(0.55, LIFT, 0), REST = V(-1.55, 0.01, 0.35), OB = V(0, PAN + LIFT, -0.15), RB = V(-2.35, 0.01, 0.35);

export default {
  id: "lab-dissolve", title: { en: "Where does the sugar go?", vi: "Đường tan đi đâu?" },
  scenes: [
    { name: "Question", dur: 9, en: "The sugar cube gets smaller, and then you cannot see it. Where has it gone?", vi: "Viên đường nhỏ dần rồi không thấy nữa. Nó đi đâu?", caps: [[0.8, 9, "Where does the <b>sugar</b> go?"]],
      cam: [[0, [1.4, 2.5, 6.4], [0.1, 1.0, 0]], [3.2, [0.5, 1.8, 5.4], [0, 0.9, 0]], [9, [-0.5, 1.7, 5.1], [0, 0.85, 0]]] },
    { name: "Solution", dur: 14, en: "The solute is the substance that dissolves. The solvent is the liquid. Stir until all the salt dissolves, and you have a solution.", vi: "Muối là chất tan, nước là dung môi. Khuấy đến khi tan hết, ta được một dung dịch.", caps: [[0.8, 14, "Salt: the <b class='hi'>solute</b>."], [2.2, 14, "Water: the <b class='lo'>solvent</b>."], [11.2, 14, "Mixed: a <b>solution</b>."]],
      cam: [[0, [-0.7, 2.7, 6.6], [-0.45, 0.85, 0]], [3.4, [-0.3, 2.5, 6.3], [-0.35, 1.05, 0]], [4.8, [0, 2.4, 6.6], [0, 1.25, 0]], [7.0, [0.1, 2.3, 6.4], [0.1, 1.2, 0]], [10.6, [0.6, 1.5, 4.6], [0.5, 0.95, 0]], [14, [0.8, 1.4, 4.5], [0.52, 0.95, 0]]] },
    { name: "Particles", dur: 14, en: "Water particles move and hit the vibrating salt particles, so the salt particles separate. This is only a model, magnified many times.", vi: "Hạt nước chuyển động, va vào các hạt muối đang dao động và tách chúng ra. Hình phóng to rất nhiều lần, chỉ là mô hình.", caps: [[0.8, 14, "<b class='lo'>Water particles</b> bump the <b class='hi'>salt particles</b>."], [9.6, 14, "They <b>spread out</b>."]],
      cam: [[0, [0.3, 0.6, 5.0], [0, -0.05, 0]], [5.5, [0.9, 0.9, 5.6], [0, 0.1, 0]], [10, [0, 0.8, 7.0], [0, 0.32, 0]], [14, [-0.5, 0.8, 7.0], [0, 0.32, 0]]] },
    { name: "Mass", dur: 15, stack: true, en: "Weigh the salt, then the beaker of water, then the solution. The total mass stays the same: it is conserved. These numbers are examples.", vi: "Cân muối, cân cốc nước, rồi cân dung dịch (số liệu ví dụ). Khối lượng được bảo toàn.", caps: [[0.8, 9.2, "Salt: <b class='hi'>22.40 g</b>"], [4.4, 9.2, "Beaker and water: <b class='lo'>168.50 g</b>"], [11.4, 15, "Solution: <b>190.90 g</b>. No mass is lost."]],
      cam: [[0, [0.5, 2.7, 6.0], [-0.1, 0.32, 0.3]], [3.6, [0.3, 2.6, 5.6], [-0.1, 0.32, 0.3]], [3.61, [0.7, 2.9, 8.2], [-0.35, 0.72, 0]], [8.6, [0.2, 2.7, 8.1], [-0.35, 0.74, 0]], [11.6, [0.4, 2.7, 7.5], [-0.05, 0.98, 0.2]], [15, [0.6, 2.7, 7.3], [-0.05, 0.98, 0.2]]] },
    { name: "Tea and milk", dur: 11, en: "You can see through sweet tea, so it is a solution. You cannot see through milk.", vi: "Nhìn xuyên qua trà pha đường được: đó là dung dịch. Sữa đục, không nhìn xuyên qua được.", caps: [[0.8, 11, "Sweet tea: <b>transparent</b>. A solution."], [5.0, 11, "Milk: <b class='hi'>opaque</b>. Not a solution."]], stack: true,
      cam: [[0, [-1.3, 1.6, 5.4], [-0.75, 0.85, 0]], [4.4, [-0.7, 1.5, 5.3], [-0.6, 0.85, 0]], [7.4, [0.9, 1.5, 5.6], [0.25, 0.85, 0]], [11, [0.2, 1.6, 6.0], [0, 0.85, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], en: "All the sugar dissolves in the water. What is the mass of the solution?", ans: "The mass is 105 grams.", vi: "Đường tan hết trong nước. Khối lượng dung dịch là bao nhiêu?", caps: [[0.6, 10, "<b class='hi'>5 g</b> sugar + <b class='lo'>100 g</b> water."], [2.4, 10, "Mass of solution?"], [10.5, 14, "<b class='big'>105 g</b>"]],
      cam: [[0, [-0.4, 2.8, 7.9], [-0.45, 0.82, 0.1]], [10, [0.4, 2.7, 7.6], [-0.4, 0.82, 0.1]], [10.01, [0.5, 2.6, 7.6], [0, 1.0, 0.2]], [14, [0.2, 2.5, 7.3], [0, 1.0, 0.2]]] }
  ],
  async build(S) {
    const { scene } = S, bgC = room(), bgW = room(true), bgM = backdrop((c) => { const l = c.createRadialGradient(480, 250, 0, 480, 250, 620); l.addColorStop(0, "#1f5478"); l.addColorStop(1, "#061521"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); });
    const table = bench(16, 7, "#8f6240"); scene.add(table);
    // tumbler and sugar
    const tum = vessel([[0.62, 0], [0.66, 0.05], [0.78, 1.95]], { wall: 0.05, liquid: "#a9d8ee", opacity: 0.34 }); flat(tum); tum.g.position.y = 0.055; scene.add(tum.g); tum.fill(1.45);
    const cubeG = rbox(0.4, 0.4, 0.4, 0.05), sugar = () => real("disSugar", "#fbfaf6", { roughness: 0.55 }); const cube = mesh(cubeG, sugar(), scene);
    const dish = new THREE.Group(); scene.add(dish); mesh(new THREE.LatheGeometry([[0.001, 0], [0.5, 0], [0.8, 0.095], [0.835, 0.112], [0.845, 0.13], [0.83, 0.145], [0.8, 0.142], [0.45, 0.04], [0.001, 0.04]].map((p) => new THREE.Vector2(...p)), 64), new THREE.MeshPhysicalMaterial({ color: "#f1efe9", roughness: 0.2, clearcoat: 1, side: THREE.DoubleSide }), dish);
    [[-0.22, 0.24, 0.1, 0.3], [0.24, 0.24, -0.06, 0.9], [0.0, 0.64, 0.02, 0.6], [0.05, 0.24, 0.36, 0.1]].forEach(([x, y, z, r]) => { mesh(cubeG, cube.material, dish, x, y, z).rotation.y = r; });
    const bits = crystals(90, 0.02), R = rng(5), bp = []; for (let k = 0; k < 90; k++) bp.push([R() * 6.28, R(), R(), R()]); scene.add(bits.mesh);
    // laboratory things
    const bk = labBeaker(BR, BH); scene.add(bk.g); buildSalt(); scene.add(A.paper, A.salt.mesh); A.rod = new THREE.Group(); const rod = mesh(cyl(0.04, 0.04, 2.5, 20), glass("#e9f7fb", 2.2), A.rod, 0, 1.25, 0); rod.renderOrder = 4; rod.castShadow = false; mesh(sphere(0.04, 16, 12), rod.material, A.rod).renderOrder = 4; scene.add(A.rod);
    const bal = balance(); scene.add(bal.g); buildMicro(S.hq); scene.add(A.solute.mesh, A.water.mesh); const base = mesh(rbox(12, 0.22, 3.2, 0.05), glass("#dff2f7", 1.4), scene, 0, -1.37, -0.4); base.castShadow = false;
    // tea and milk
    const tea = new THREE.Group(); scene.add(tea); const cups = [["#7d3b03", 0.8, -0.95], ["#fdf9ee", 1, 0.95]].map(([c, o, x]) => { const v = vessel([[0.56, 0], [0.6, 0.05], [0.68, 1.7]], { wall: 0.045, liquid: c, opacity: o }); flat(v); v.g.position.set(x, 0.05, 0); tea.add(v.g); v.fill(1.35, c, o); if (o === 1) { v.liquid.material.transparent = false; v.liquid.material.depthWrite = true; v.liquid.material.roughness = 0.35; } const s = spoon(1.9, 0.2); s.position.set(x - 0.3, 0.14, 0.12); s.rotation.set(0, 0.15, 1.13); tea.add(s); return v; });
    [[-1.75, 0.4], [-0.62, 1.9], [0.55, 0.9], [1.75, 2.4]].forEach(([x, r]) => { const l = lemon(); l.position.set(x, 0.42, -1.25); l.rotation.set(Math.PI / 2, 0, r); tea.add(l); });
    const heap = new THREE.Group(); scene.add(heap); mesh(A.paper.children[0].geometry, A.paper.children[0].material, heap, 0, 0, 0); const h1 = mesh(cubeG, cube.material, heap, 0, 0.215, 0); h1.rotation.y = 0.5;
    const NAMES = [tum.g, cube, dish, bits.mesh, bk.g, A.paper, A.salt.mesh, A.rod, bal.g, A.solute.mesh, A.water.mesh, base, tea, heap], P = V(0, 0, 0);
    return function frame(k, t, time) {
      NAMES.forEach((o) => { o.visible = false; }); table.visible = k !== 2; scene.background = k === 2 ? bgM : k === 0 || k === 4 ? bgW : bgC;
      S.key.intensity = k === 2 ? 2.4 : 2.7; S.hemi.intensity = k === 2 ? 0.7 : 0.55; bal.show("0.00");
      if (k === 0) {
        tum.g.visible = dish.visible = true; dish.position.set(-1.75, 0, -0.35); cube.visible = t < 8.2;
        const f = lin(t, 1.7, 2.25), sk = seg(t, 2.25, 3.1), z = 1 - smooth(3.0, 8.2, t); cube.position.set(0.05, lerp(lerp(2.9, 1.45, f * f), 0.07 + 0.2 * Math.max(z, 0.01), sk), 0.05); cube.rotation.set(0.5 * (1 - sk), 0.55 + 0.4 * sk, 0.35 * (1 - sk)); cube.scale.set(Math.max(0.01, Math.pow(z, 0.8)), Math.max(0.01, z), Math.max(0.01, Math.pow(z, 0.8)));
        bits.mesh.visible = t > 2.9; bp.forEach((b, i) => { const st = 2.9 + 4.2 * b[1], q = clamp((t - st) / 1.5), h = 0.2 * Math.max(z, 0.05); P.set(0.05 + Math.cos(b[0]) * (h + 0.32 * q * (0.4 + b[2])), 0.08 + h * 1.6 * b[3] * (1 - q) + 0.1 * Math.sin(q * 3.1) * b[2], 0.05 + Math.sin(b[0]) * (h + 0.32 * q * (0.4 + b[2]))); bits.set(i, P, q > 0 ? 1 - q : 0); }); bits.done(); return;
      }
      if (k === 1) { bk.g.visible = true; bk.g.position.copy(O0); bk.fill(LV + 0.05 * seg(t, 5.4, 6.8)); const stir = lin(t, 7.6, 11.2); poseSalt(REST, O0, seg(t, 3, 4.4), lin(t, 4.4, 7.2), stir, seg(t, 7.2, 8.4), true, t); poseRod(O0, seg(t, 6.9, 7.7) * (1 - seg(t, 11, 12)), stir, t); return; }
      if (k === 2) { [A.solute, A.water].forEach((b, j) => { b.mesh.visible = true; const o = j ? A.nc : 0, n = j ? A.run.n - A.nc : A.nc; for (let i = 0; i < n; i++) b.set(i, A.run.at(o + i, t + 1, P)); b.done(); }); base.visible = true; return; }
      if (k === 3) {
        bal.g.visible = true;
        if (t < 3.6) { poseSalt(V(0, PAN, -0.15), OB, 0, 0, 0, 0, true, 0); bal.show("22.40"); return; }
        bk.g.visible = true; bk.g.position.copy(OB); const tip = lin(t, 6.4, 8.8), stir = lin(t, 9.2, 11.2), m = smooth(0.4, 0.98, tip); bk.fill(LV + 0.05 * m); poseSalt(RB, OB, seg(t, 5.0, 6.4), tip, stir, seg(t, 8.8, 9.8), true, t); poseRod(OB, seg(t, 8.6, 9.3) * (1 - seg(t, 11, 11.6)), stir, t); bal.show((168.5 + 22.4 * m).toFixed(2)); return;
      }
      if (k === 4) { tea.visible = true; return; }
      bal.g.visible = bk.g.visible = true; bk.g.position.copy(OB); const end = t >= 10; bk.fill(end ? 0.97 : 0.95); heap.visible = !end; heap.position.set(-2.3, 0.01, 0.55); bal.show(end ? "105.00" : "100.00");
    };
  }
};
