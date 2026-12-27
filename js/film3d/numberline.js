// Film "Adding and subtracting integers" - Mathematics 7, section 1.1 (numberline).
import { THREE, V, clamp, lerp, seg, lin, rng, real, mesh, sphere, cyl, std, studio, backdrop, dots, glass, LOOKS } from "./core.js";

LOOKS.nlSand = `float n = fbm(q * 1.4), r = .5 + .5 * sin(q.x * 5. + 3. * fbm(q * .9) + q.z * 2.); hgt = .05 * r + .02 * n + .004 * vn(q * 60.); tint = mix(vec3(.62, .66, .7), vec3(1.1, 1.05, .95), .5 * r + .5 * n);`;
LOOKS.nlSnow = `hgt = .05 * fbm(q * 3.) + .004 * vn(q * 60.); tint = vec3(.94 + .1 * fbm(q * 5.));`;
const ST = 0.5, X = (v) => v * ST, BLUE = "#3f9ee8", ORANGE = "#ff8a34";
function label(text, h, { color = "#1b1b1b", bg, font = "700 150px 'Segoe UI', Arial, sans-serif" } = {}) {
  const c = document.createElement("canvas"), g = c.getContext("2d"); g.font = font; const w = Math.ceil(g.measureText(text).width) + 56; c.width = w; c.height = 200;
  if (bg) { g.fillStyle = bg; g.beginPath(); g.roundRect(2, 2, w - 4, 196, 34); g.fill(); } g.font = font; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = color; g.fillText(text, w / 2, 108);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(h * w / 200, h), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.receiveShadow = true; return m;
}
function plate(w, h, d, r, bev = 0.03) { // rounded plate, front face at z = d
  const s = new THREE.Shape(), a = w / 2 - bev, b = h / 2 - bev; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * bev, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelSegments: 4, curveSegments: 12 }); g.translate(0, 0, bev); return g;
}

// ------------------------------------------------------------------ the thermometer: long side = x, value v at x = v / 2
function buildThermo() {
  const g = new THREE.Group(), T = { g, nums: [] }, brass = real("brass", "#c9973f", { metalness: 1, roughness: 0.3 });
  mesh(plate(9.0, 2.05, 0.2, 0.3, 0.05), real("wood", "#8d5a34", { roughness: 0.42, clearcoat: 0.4, clearcoatRoughness: 0.3 }), g);
  mesh(plate(8.35, 1.62, 0.05, 0.14, 0.015), new THREE.MeshPhysicalMaterial({ color: "#f4f1e6", roughness: 0.3, clearcoat: 0.6 }), g, 0, 0, 0.19);
  for (const x of [-4.32, 4.32]) { mesh(sphere(0.075, 20, 12), brass, g, x, 0, 0.21).scale.z = 0.5; }
  const ink = std("#23211f", { roughness: 0.6 }), N = 7, tick = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 0.012), ink, 2 * N + 1), M = new THREE.Matrix4(), Q = new THREE.Quaternion();
  for (let v = -N; v <= N; v++) {
    const L = v === 0 ? 0.3 : 0.22; M.compose(V(X(v), -0.02 - L / 2, 0.246), Q, V(v === 0 ? 0.04 : 0.024, L, 1)); tick.setMatrixAt(v + N, M);
    const n = label(String(v).replace("-", "−"), 0.42, { color: v < 0 ? "#1762ab" : v > 0 ? "#b0480c" : "#1b1b1b" }); n.position.set(X(v), -0.53, 0.246); g.add(n); T.nums.push(n);
  }
  g.add(tick);
  T.unit = label("°C", 0.42, { color: "#33302c" }); T.unit.position.set(3.82, 0.5, 0.246); g.add(T.unit);
  const red = new THREE.MeshPhysicalMaterial({ color: "#d3140f", roughness: 0.15, clearcoat: 1, emissive: "#5a0400", emissiveIntensity: 0.6 }), tg = cyl(0.036, 0.036, 1, 20); tg.rotateZ(Math.PI / 2); tg.translate(0.5, 0, 0);
  T.col = mesh(tg, red, g, -3.78, 0.1, 0.33); mesh(sphere(0.125, 28, 20), red, g, -3.84, 0.1, 0.33);
  const tube = cyl(0.085, 0.085, 7.6, 28); tube.rotateZ(Math.PI / 2); let q = mesh(tube, glass("#f3fbff", 1.1), g, 0, 0.1, 0.33); q.castShadow = false; q.renderOrder = 6; q = mesh(sphere(0.165, 28, 20), glass("#f3fbff", 1.1), g, -3.84, 0.1, 0.33); q.castShadow = false; q.renderOrder = 6;
  for (const x of [-3.25, 3.72]) { const c = mesh(new THREE.TorusGeometry(0.1, 0.022, 10, 28), brass, g, x, 0.1, 0.33); c.rotation.y = Math.PI / 2; c.scale.x = 1; }
  // brass pointer that jumps from number to number
  const gold = new THREE.MeshPhysicalMaterial({ color: "#f0b52c", metalness: 0.35, roughness: 0.28, clearcoat: 0.8 }), s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.17, 0.2, 0.17, 0.36); s.absarc(0, 0.36, 0.17, 0, Math.PI, false); s.quadraticCurveTo(-0.17, 0.2, 0, 0);
  T.ptr = new THREE.Group(); g.add(T.ptr); mesh(new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 4, curveSegments: 24 }), gold, T.ptr, 0, 0, -0.03); mesh(sphere(0.085, 20, 14), new THREE.MeshPhysicalMaterial({ color: "#c21a14", roughness: 0.15, clearcoat: 1 }), T.ptr, 0, 0.36, 0.05).scale.z = 0.5;
  // half rings: one for each step of 1
  T.arc = []; for (let k = 0; k < 6; k++) { const a = mesh(new THREE.TorusGeometry(ST / 2, 0.034, 10, 36, Math.PI), std("#fff", { emissive: "#fff", emissiveIntensity: 0.5, roughness: 0.4 }), g); a.castShadow = false; T.arc.push(a); }
  T.spin = (r) => { g.rotation.z = r; T.nums.concat(T.unit).forEach((n) => { n.rotation.z = -r; }); T.nums.forEach((n) => { n.position.y = -0.53 + 0.03 * Math.sin(r); }); };
  T.level = (v) => { T.col.scale.x = X(v) + 3.78; };
  /** jump from v0 by n steps (n < 0 goes left); p = 0..1 */
  T.jump = (v0, n, p) => {
    const N = Math.abs(n), s = Math.sign(n), q = p * N, i = Math.min(N - 1, Math.floor(q)), f = q - i, col = n < 0 ? ORANGE : BLUE;
    T.arc.forEach((a, k) => { a.visible = k < N && q > k + 0.45; a.material.color.set(col); a.material.emissive.set(col); a.position.set(X(v0 + s * (k + 0.5)), 0.3, 0.36); });
    T.ptr.position.set(X(v0 + s * (i + f)), 0.3 + (N ? Math.sin(Math.PI * f) * ST / 2 : 0), 0.42); return v0 + s * q;
  };
  return T;
}

// ------------------------------------------------------------------ winter: wall of logs, snow, icicles
function buildWinter(scene, hq) {
  const W = { g: new THREE.Group() }, R = rng(11); scene.add(W.g); const lg = cyl(0.86, 0.86, 24, 48); lg.rotateZ(Math.PI / 2);
  for (let k = 0; k < 9; k++) { const m = mesh(lg, real("wood", ["#6e4a30", "#7b5436", "#664329"][k % 3], { roughness: 0.85 }), W.g, (k % 2) * 1.3, -6 + k * 1.55, -1.0); m.scale.z = 0.8; m.rotation.x = k * 1.7; }
  const snow = real("nlSnow", "#f4f8ff", { roughness: 0.9 }), eave = mesh(new THREE.BoxGeometry(24, 0.24, 2.2), real("wood", "#5c3d28"), W.g, 0, 5.05, 0.2); eave.rotation.x = 0.12;
  for (let k = 0; k < 22; k++) { const m = mesh(sphere(0.62, 26, 16), snow, W.g, -11 + k + R() * 0.4, 5.3 + R() * 0.12, 0.7 + R() * 0.2); m.scale.set(1.35, 0.55 + 0.25 * R(), 1); }
  const ice = glass("#cfeaff", 1.7); for (let k = 0; k < 34; k++) { const L = 0.35 + R() * 1.1, m = mesh(new THREE.LatheGeometry([[0.001, -L], [0.02, -L * 0.8], [0.032, -L * 0.6], [0.055, -L * 0.35], [0.06, -L * 0.25], [0.1, 0]].map((p) => new THREE.Vector2(...p)), 14), ice, W.g, -7.5 + k * 0.45 + R() * 0.2, 4.9, 1.15 + R() * 0.12); m.castShadow = false; }
  for (let k = 0; k < 9; k++) for (let j = 0; j < 3; j++) { const m = mesh(sphere(0.3, 20, 12), snow, W.g, -7 + R() * 14, -6 + k * 1.55 + 0.74, -0.52); m.scale.set(1.5 + 2 * R(), 0.22, 0.45); }
  // snowy rail under the thermometer
  W.rail = new THREE.Group(); W.g.add(W.rail); const rb = mesh(plate(15, 0.5, 1.5, 0.08), real("wood", "#7a5235", { roughness: 0.7 }), W.rail, 0, -2.0, -0.4); rb.receiveShadow = true;
  for (let k = 0; k < 30; k++) { const m = mesh(sphere(0.5, 24, 14), snow, W.rail, -7.2 + k * 0.5 + R() * 0.2, -1.74, 0.35 + R() * 0.3); m.scale.set(1.3, 0.4 + 0.22 * R(), 1.25); }
  W.n = hq ? 170 : 80; W.f = dots(W.n, 0.026, new THREE.MeshBasicMaterial({ color: "#fff", transparent: true, opacity: 0.9 })); W.g.add(W.f.mesh);
  W.p = []; for (let k = 0; k < W.n; k++) W.p.push([R() * 14 - 7, R() * 11, 0.7 + R() * 3, 0.5 + R() * 0.6, R() * 6, 0.6 + R() * 0.8]);
  W.pose = (t, flat) => { W.p.forEach((a, k) => { const y = 5.5 - ((a[1] + t * a[3]) % 11); W.f.set(k, V(a[0] + 0.3 * Math.sin(t * 0.8 + a[4]), y, a[2]), flat && Math.abs(y) < 1.5 ? 0.001 : a[5]); }); W.f.done(); }; return W;
}

// ------------------------------------------------------------------ the sea: 10 metres = 0.62, surface at y = 2.3
const SEA = 2.3, D = (m) => SEA + m * 0.062;
function buildSea(scene) {
  const W = { g: new THREE.Group() }, R = rng(5), g = W.g; scene.add(g);
  const c = document.createElement("canvas"); c.width = 1024; c.height = 1024; const x = c.getContext("2d"), H = 26, yy = (y) => 1024 * (0.5 - (y - 0) / H), gr = x.createLinearGradient(0, 0, 0, 1024);
  [[0, "#6fb4e6"], [yy(SEA + 0.3) / 1024, "#dcefff"], [yy(SEA) / 1024, "#bfe6f2"], [yy(SEA) / 1024 + 0.002, "#3fb0cc"], [yy(0) / 1024, "#14789f"], [yy(-2.5) / 1024, "#0a4a70"], [1, "#04263f"]].forEach(([p, q]) => gr.addColorStop(p, q)); x.fillStyle = gr; x.fillRect(0, 0, 1024, 1024);
  x.filter = "blur(7px)"; for (let k = 0; k < 9; k++) { const a = 60 + k * 110 + R() * 40, w = 14 + R() * 34, l = x.createLinearGradient(0, yy(SEA), 0, yy(-4)); l.addColorStop(0, "rgba(190,240,255,.30)"); l.addColorStop(1, "rgba(190,240,255,0)"); x.fillStyle = l; x.beginPath(); x.moveTo(a, yy(SEA)); x.lineTo(a + w, yy(SEA)); x.lineTo(a + w * 2.6 - 90, yy(-4)); x.lineTo(a - 90, yy(-4)); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const bg = new THREE.Mesh(new THREE.PlaneGeometry(46, H), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); bg.position.z = -11; g.add(bg);
  const sg = new THREE.PlaneGeometry(40, 10, 200, 60); sg.rotateX(-Math.PI / 2); W.top = mesh(sg, new THREE.MeshPhysicalMaterial({ color: "#6fd0e4", emissive: "#3aa9c6", emissiveIntensity: 0.55, roughness: 0.12, transparent: true, opacity: 0.75, side: THREE.DoubleSide, clearcoat: 1, depthWrite: false }), g, 0, SEA, -5.8); W.top.castShadow = W.top.receiveShadow = false; W.top.renderOrder = 4; W.base = sg.attributes.position.array.slice();
  const bed = new THREE.PlaneGeometry(44, 18, 160, 60); bed.rotateX(-Math.PI / 2); const bp = bed.attributes.position; for (let i = 0; i < bp.count; i++) { const a = bp.getX(i), b = bp.getZ(i); bp.setY(i, 0.35 * Math.sin(a * 0.7 + 1) * Math.cos(b * 0.5) + 0.12 * Math.sin(a * 2.1 + b)); } bed.computeVertexNormals(); mesh(bed, real("nlSand", "#8fa79a", { roughness: 1 }), g, 0, -3.1, -4);
  const rock = real("clay", "#50656c", { roughness: 1 }); for (let k = 0; k < 13; k++) { const G = new THREE.IcosahedronGeometry(1, 4), p = G.attributes.position, a = R() * 9; for (let i = 0; i < p.count; i++) { const v = V(p.getX(i), p.getY(i), p.getZ(i)), s = 1 + 0.22 * Math.sin(v.x * 3 + a) * Math.cos(v.y * 4 + a) + 0.12 * Math.sin(v.z * 7 + a * 2); p.setXYZ(i, v.x * s * 1.3, v.y * s * 0.8, v.z * s); } G.computeVertexNormals(); const s = 0.25 + R() * 0.6; mesh(G, rock, g, (k % 2 ? 1 : -1) * (2.2 + R() * 6), -2.95, -2 - R() * 4).scale.setScalar(s); }
  W.kelp = []; const kg = new THREE.PlaneGeometry(0.17, 2.4, 2, 26); kg.translate(0, 1.2, 0); const km = std("#4f7a35", { side: THREE.DoubleSide, roughness: 0.6 });
  for (let k = 0; k < 16; k++) { const G = kg.clone(), m = mesh(G, km, g, (k % 2 ? 1 : -1) * (3.3 + R() * 2.6), -3.0, -1.2 - R() * 2.6); m.scale.set(1, 0.6 + R() * 0.6, 1); W.kelp.push([m, G.attributes.position.array.slice(), R() * 6]); }
  // depth line: rope from a buoy, a plate at every 10 m
  mesh(cyl(0.022, 0.022, 5.2, 10), std("#d8c9a0"), g, 1.75, SEA - 2.55, 0); const red = new THREE.MeshPhysicalMaterial({ color: "#d32f1e", roughness: 0.3, clearcoat: 0.7 }), white = new THREE.MeshPhysicalMaterial({ color: "#f3f3ee", roughness: 0.35, clearcoat: 0.5 });
  W.buoy = new THREE.Group(); W.buoy.position.set(1.75, SEA, 0); g.add(W.buoy); mesh(new THREE.SphereGeometry(0.36, 36, 16, 0, 7, 0, Math.PI / 2), red, W.buoy, 0, 0.02, 0); mesh(new THREE.SphereGeometry(0.36, 36, 16, 0, 7, Math.PI / 2, Math.PI / 2), white, W.buoy, 0, 0.02, 0); const ring = mesh(new THREE.TorusGeometry(0.09, 0.025, 10, 24), std("#8a8f94", { metalness: 1, roughness: 0.35 }), W.buoy, 0, 0.44, 0); ring.castShadow = true;
  for (let m = 0; m >= -60; m -= 10) { const n = label((m ? "−" + -m : "0") + " m", 0.4, { bg: m ? "#f6f3e4" : "#ffd43b", color: "#14324a" }); n.position.set(2.45, D(m), 0.06); n.renderOrder = 5; g.add(n); if (m) { const k = mesh(cyl(0.07, 0.07, 0.1, 20), red, g, 1.75, D(m), 0); k.castShadow = false; } }
  // yellow research submarine, nose to the right
  const S = W.sub = new THREE.Group(), yel = new THREE.MeshPhysicalMaterial({ color: "#f0ac12", roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.2 }), dark = std("#2b3238", { metalness: 0.6, roughness: 0.45 }), steel = std("#aab3b9", { metalness: 1, roughness: 0.3 }); g.add(S);
  const hull = new THREE.LatheGeometry(new THREE.SplineCurve([[0.001, -1.45], [0.1, -1.4], [0.24, -1.05], [0.38, -0.55], [0.42, 0], [0.42, 0.65], [0.36, 1.0], [0.22, 1.2], [0.001, 1.28]].map((p) => new THREE.Vector2(...p))).getPoints(60), 56); hull.rotateZ(-Math.PI / 2); mesh(hull, yel, S);
  const tow = new THREE.CapsuleGeometry(0.17, 0.42, 8, 30); tow.rotateZ(Math.PI / 2); const tw = mesh(tow, yel, S, 0.18, 0.5, 0); tw.scale.set(1, 1.5, 0.85); mesh(cyl(0.025, 0.03, 0.55, 14), steel, S, 0.05, 0.98, 0); const pe = mesh(cyl(0.035, 0.035, 0.13, 14), steel, S, 0.09, 1.24, 0); pe.rotation.z = Math.PI / 2; mesh(cyl(0.016, 0.016, 0.42, 10), steel, S, 0.3, 0.9, 0.05);
  const fin = new THREE.Shape(); fin.moveTo(-0.2, 0); fin.lineTo(0.24, 0); fin.quadraticCurveTo(0.02, 0.42, -0.1, 0.5); fin.lineTo(-0.27, 0.5); const fg = new THREE.ExtrudeGeometry(fin, { depth: 0.03, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }); for (let k = 0; k < 4; k++) { const f = mesh(fg, yel, S, -1.12, 0, 0); f.rotation.x = k * Math.PI / 2; }
  const duct = mesh(new THREE.TorusGeometry(0.27, 0.035, 12, 40), dark, S, -1.52, 0, 0); duct.rotation.y = Math.PI / 2; duct.scale.z = 2; W.prop = new THREE.Group(); W.prop.position.set(-1.52, 0, 0); S.add(W.prop); mesh(sphere(0.055, 16, 12), steel, W.prop); for (let k = 0; k < 5; k++) { const h = new THREE.Group(); h.rotation.x = k * 1.2566; W.prop.add(h); const b = mesh(sphere(0.1, 14, 10), steel, h, 0, 0.14, 0); b.scale.set(0.14, 1.15, 0.55); b.rotation.y = 0.6; }
  const lamp = new THREE.MeshPhysicalMaterial({ color: "#fff2c4", emissive: "#ffdf8a", emissiveIntensity: 0.85, roughness: 0.1, clearcoat: 1 }); for (const px of [-0.35, 0.12, 0.6]) { const r = mesh(new THREE.TorusGeometry(0.115, 0.026, 12, 36), real("brass", "#c9973f", { metalness: 1, roughness: 0.3 }), S, px, 0.06, 0.41); r.castShadow = false; const b = mesh(sphere(0.11, 24, 14), lamp, S, px, 0.06, 0.4); b.scale.z = 0.25; }
  const skid = cyl(0.03, 0.03, 1.5, 12); skid.rotateZ(Math.PI / 2); for (const z of [-0.24, 0.24]) { mesh(skid, dark, S, 0, -0.56, z); for (const a of [-0.45, 0.5]) mesh(cyl(0.022, 0.022, 0.3, 10), dark, S, a, -0.45, z); }
  W.b = dots(46, 0.045, glass("#e8fbff", 2.2)); W.b.mesh.renderOrder = 5; g.add(W.b.mesh); W.bp = []; for (let k = 0; k < 46; k++) W.bp.push([R(), R() - 0.5, R() - 0.5, 0.4 + R()]);
  W.pose = (t, m) => {
    const y = D(m), p = W.top.geometry.attributes.position, B = W.base; S.position.set(-0.55, y, 0.25); S.rotation.z = 0.03 * Math.sin(t * 0.9); W.prop.rotation.x = t * 5; W.buoy.rotation.z = 0.08 * Math.sin(t * 1.1);
    for (let i = 0; i < p.count; i++) { const a = B[i * 3], b = B[i * 3 + 2]; p.array[i * 3 + 1] = 0.05 * Math.sin(a * 1.3 + t * 1.1) + 0.035 * Math.sin(b * 2.3 - t * 1.4 + a * 0.6); } p.needsUpdate = true; W.top.geometry.computeVertexNormals();
    W.kelp.forEach(([k, q, f]) => { const a = k.geometry.attributes.position; for (let i = 0; i < a.count; i++) { const h = q[i * 3 + 1]; a.array[i * 3] = q[i * 3] * (1 - 0.3 * h) + 0.16 * h * Math.sin(t * 0.8 + f + h * 1.6); a.array[i * 3 + 2] = 0.1 * h * Math.cos(t * 0.6 + f + h); } a.needsUpdate = true; k.geometry.computeVertexNormals(); });
    W.bp.forEach((a, k) => { const q = (t * 0.22 * a[3] + a[0]) % 1, h = q * 2.6; W.b.set(k, V(-2.15 + a[1] * (0.15 + q * 0.5), Math.min(SEA - 0.05, y + 0.05 + h), 0.25 + a[2] * (0.15 + q * 0.5)), y + h > SEA - 0.1 ? 0.001 : (0.35 + 0.7 * a[3]) * Math.min(1, q * 8)); }); W.b.done();
  };
  return W;
}

export default {
  id: "numberline", poster: 4, title: { en: "Adding and subtracting integers", vi: "Cộng và trừ số nguyên" },
  scenes: [
    { name: "Question", dur: 11, stack: true, en: "It is 2 degrees Celsius, and then it gets 5 degrees colder. What is the new temperature?", vi: "Trời đang 2 °C rồi lạnh thêm 5 độ. Nhiệt độ mới là số nào?", caps: [[0.8, 11, "2 °C, then 5 degrees colder"], [5.6, 11, "<b>2 + −5</b>"]],
      cam: [[0, [3.6, 0.2, 18.4], [0, 0.25, 0]], [4.6, [1.8, 0.1, 9.8], [0.25, -0.35, 0]], [11, [1.2, -0.1, 9.4], [0.25, -0.4, 0]]] },
    { name: "Number line", dur: 11, stack: true, en: "Turn the thermometer sideways to make a number line. Negative numbers are left of zero, and positive numbers are right.", vi: "Xoay ngang nhiệt kế, em có một trục số. Bên trái số 0 là số âm, bên phải là số dương.", caps: [[0.8, 11, "Turn it: a <b>number line</b>."], [5.4, 11, "<b class='lo'>negative integers</b>  0  <b class='hi'>positive integers</b>"]],
      cam: [[0, [0.4, 0.2, 15.6], [0, -0.1, 0]], [4.6, [0, 0.4, 12], [0, -0.7, 0]], [11, [0, 0.8, 9.6], [0, -0.65, 0]]] },
    { name: "Add a negative", dur: 13, stack: true, en: "To add a negative number, move left. Start at 2 and take 5 steps to the left.", vi: "Cộng số âm thì đi sang trái. Từ 2 đi 5 bước sang trái.", caps: [[0.8, 13, "Add <b>−5</b>: move 5 to the <b>left</b>."], [8.6, 13, "2 + −5 = <b>−3</b>"]],
      cam: [[0, [0.9, 1.0, 9.6], [0.2, -0.55, 0]], [3, [0.5, 0.9, 8.0], [-0.2, -0.5, 0]], [8, [-0.8, 0.8, 7.6], [-0.3, -0.5, 0]], [13, [-1.0, 0.8, 7.2], [-0.4, -0.5, 0]]] },
    { name: "Subtract a negative", dur: 14, stack: true, en: "To subtract an integer, add its inverse. The inverse of −4 is 4, so you move right.", vi: "Trừ một số nguyên là cộng số đối (inverse) của nó. Số đối của −4 là 4, nên đi sang phải.", caps: [[0.8, 14, "Subtract: <b>add the inverse</b>."], [3.2, 14, "−3 − −4 = −3 + 4 "], [9.8, 14, "= <b>1</b>"]],
      cam: [[0, [-1.2, 0.8, 8.4], [-0.7, -0.6, 0]], [4.4, [-0.9, 0.8, 7.8], [-0.6, -0.6, 0]], [10, [0.2, 0.8, 7.8], [-0.4, -0.6, 0]], [14, [0.4, 0.8, 7.6], [-0.4, -0.6, 0]]] },
    { name: "Submarine", dur: 12, stack: true, en: "The submarine is at −40 metres. It rises 30 metres, so add 30.", vi: "Tàu ngầm ở độ cao −40 m, nổi lên 30 m: cộng 30.", caps: [[0.8, 12, "Submarine: −40 m, rises 30 m"], [7.8, 12, "−40 + 30 = <b>−10</b>"]],
      cam: [[0, [0.6, 2.0, 11.4], [0.3, 0.0, 0]], [2.6, [0.6, 2.0, 10.2], [0.4, -0.05, 0]], [7.6, [0.2, 2.1, 10.2], [0.4, 0.7, 0]], [12, [0.0, 2.1, 9.8], [0.4, 0.75, 0]]] },
    { name: "Quiz", dur: 14, stack: true, cutAtAnswer: false, quiz: [4, 10], en: "Do you move left or right? Which number do you stop at?", ans: "Move right 6 steps. You stop at 4!", vi: "Đi sang trái hay sang phải? Dừng ở số nào?", caps: [[0.6, 10, "Start at −2."], [1.8, 10, "<b>−2 − −6 = ?</b>"], [10.5, 14, "−2 + 6 = <b class='big'>4</b>"]],
      cam: [[0, [-0.8, 0.8, 9.2], [0, -0.55, 0]], [10, [0.5, 0.8, 8.8], [0.2, -0.55, 0]], [14, [0.9, 0.8, 8.4], [0.4, -0.55, 0]]] }
  ],
  async build(S) {
    const { scene } = S, T = buildThermo(), W = buildWinter(scene, S.hq), U = buildSea(scene), bg = studio("#45677a", "#203846", "#0c1820"); scene.add(T.g);
    return function frame(k, t, time) {
      const cold = k === 0, sea = k === 4; W.g.visible = !sea; W.rail.visible = k > 1; U.g.visible = sea; T.g.visible = !sea; scene.background = bg;
      S.key.color.set(!sea ? "#ffe2c0" : sea ? "#d8f6ff" : "#fff3e2"); S.key.position.set(sea ? 2 : 5, sea ? 11 : 8, 8); S.key.intensity = sea ? 3.2 : 2.5; S.rim.intensity = sea ? 1.6 : 0.8; S.hemi.intensity = sea ? 1.0 : 0.75; S.fill.intensity = sea ? 0.3 : 0.7; S.fill.color.set(!sea ? "#bcd6ff" : "#ffd8c4");
      if (sea) { U.pose(time, lerp(-40, -10, seg(t, 2.8, 7.2))); return; }
      T.ptr.visible = true; W.pose(time, k > 1 || (k === 1 && t > 3));
      if (cold) { T.spin(Math.PI / 2); T.jump(0, 0, 0); T.ptr.visible = false; T.level(lerp(2, 0.4, seg(t, 5.4, 9.6))); }
      else if (k === 1) { T.spin(lerp(Math.PI / 2, 0, seg(t, 1.0, 4.2))); T.jump(0, 0, 0); T.ptr.visible = false; T.level(lerp(0.4, 2, seg(t, 4.6, 6.4))); const p = seg(t, 5.0, 6.0); T.nums.forEach((n, i) => { n.scale.setScalar(1 + 0.32 * p * Math.sin(Math.PI * lin(t, 5.2 + Math.abs(i - 7) * 0.12, 6.6 + Math.abs(i - 7) * 0.12))); }); return; }
      else { T.spin(0); const [v0, n, a, b] = k === 2 ? [2, -5, 3.0, 8.0] : k === 3 ? [-3, 4, 5.0, 9.4] : [-2, 6, 10.4, 12.9]; T.level(T.jump(v0, n, lin(t, a, b))); }
      T.nums.forEach((n) => n.scale.setScalar(1));
    };
  }
};
