// Film "Why does a sharp knife cut?" - Science 8, topic 3.5 Pressure between solids.
import { THREE, V, clamp, lerp, smooth, seg, rng, real, mesh, cyl, std, arrow, showArrow, label, bench, LOOKS } from "./core.js";
import { room, rbox } from "./lab-dissolve.js";

LOOKS.s835Sand = "float n = fbm(q * 5.), g = vn(q * 75.), g2 = vn(q * 140.); hgt = .010 * n + .007 * g + .004 * g2; tint = vec3(.78 + .26 * n) * (.78 + .36 * g) * mix(vec3(1.), vec3(.72, .62, .55), smoothstep(.78, .9, g2));";
LOOKS.s835Brick = "float n = fbm(q * 7.), g = vn(q * 55.), pit = smoothstep(.70, .82, vn(q * 21.)); hgt = .012 * n + .006 * g - .022 * pit; tint = mix(vec3(.72, .62, .60), vec3(1.14, 1.05, 1.), n * 1.25) * (.86 + .22 * g) * (1. - .28 * pit);";
LOOKS.s835Rope = "float s = .5 + .5 * sin(q.y * 130. + 40. * (q.x + q.z)); hgt = .008 * s; tint = vec3(.7 + .4 * s);";
LOOKS.s835Tomato = "float n = fbm(q * 3.), s = vn(q * 55.); hgt = .0012 * vn(q * 9.); tint = mix(vec3(.9, .8, .75), vec3(1.08), n * 1.3) + vec3(.05, .05, .02) * step(.84, s); tint = mix(tint, vec3(1.02, 2.6, 1.3), .55 * smoothstep(.53, .78, q.z) * (.4 + n));";
LOOKS.s835Leaf = "float n = vn(q * 30.); hgt = .004 * n; tint = vec3(.75 + .45 * n);";

const T0 = 0.3;                                                         // level of the sand
const L = 2, W = 1, H = 0.6, DEEP = 0.44;                                // brick 20 x 10 x 6 cm, 0.1 = 1 cm; depth of the print = DEEP * pressure in N/cm2
const pop = (o, p) => { o.visible = p > 0.01; o.scale.setScalar(Math.max(0.01, p)); };

// ------------------------------------------------------------------ tray of damp sand; prints = [{ x, z, w, d, k }], k = depth
function sandTray(scene) {
  const g = new THREE.Group(); scene.add(g); const TW = 5.8, TD = 2.9, nx = 220, nz = 110, wood = real("wood", "#b98a57", { roughness: 0.6 });
  for (const s of [-1, 1]) { mesh(rbox(TW + 0.3, 0.5, 0.13, 0.03), wood, g, 0, 0.25, s * (TD / 2 + 0.065)); mesh(rbox(0.13, 0.5, TD, 0.03), wood, g, s * (TW / 2 + 0.065), 0.25, 0); }
  const G = new THREE.PlaneGeometry(TW, TD, nx, nz); G.rotateX(-Math.PI / 2); const P = G.attributes.position, N = G.attributes.normal, base = new Float32Array(P.count); let last = "";
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i); base[i] = T0 + 0.012 * Math.sin(x * 2.3 + z * 1.4) + 0.009 * Math.sin(z * 4.1 - x * 1.7) + 0.006 * Math.sin(x * 7 + z * 5); }
  const m = mesh(G, real("s835Sand", "#d9b27c", { roughness: 0.95 }), g); m.castShadow = false;
  return { g, press(prints) {
    const key = prints.map((p) => [p.x, p.z, p.w, p.d, p.k.toFixed(4)].join()).join("|"); if (key === last) return; last = key;
    for (let i = 0; i < P.count; i++) {
      const x = P.getX(i), z = P.getZ(i); let y = base[i];
      for (const p of prints) { if (p.k < 0.0005) continue; const dx = Math.abs(x - p.x) - p.w / 2, dz = Math.abs(z - p.z) - p.d / 2, out = Math.hypot(Math.max(dx, 0), Math.max(dz, 0)), inn = 1 - smooth(-0.005, 0.035, Math.max(dx, dz)); y = lerp(y + p.k * 0.42 * Math.exp(-out * out / 0.022) * (1 + 0.12 * Math.sin(x * 31 + z * 37)), T0 - p.k, inn); }
      P.setY(i, y);
    }
    const Y = (i, j) => P.getY(Math.min(nz, Math.max(0, j)) * (nx + 1) + Math.min(nx, Math.max(0, i))), sx = TW / nx, sz = TD / nz;
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const a = (Y(i - 1, j) - Y(i + 1, j)) / (2 * sx), b = (Y(i, j - 1) - Y(i, j + 1)) / (2 * sz), l = Math.hypot(a, 1, b); N.setXYZ(j * (nx + 1) + i, a / l, 1 / l, b / l); }
    P.needsUpdate = N.needsUpdate = true;
  } };
}
// ------------------------------------------------------------------ a brick on a cord. w, h, d = its size as it stands; bottom at y = 0
function brick(scene, w, h, d, seed) {
  const g = new THREE.Group(); scene.add(g); const G = rbox(w, h, d, 0.035, 7), p = G.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) + seed, y = p.getY(i), z = p.getZ(i); p.setXYZ(i, x - seed + 0.008 * Math.sin(y * 9 + z * 7 + seed), y + 0.004 * Math.sin(x * 8 + z * 5), z + 0.008 * Math.sin(x * 6 + y * 8)); }
  mesh(G, real("s835Brick", "#b2563a", { roughness: 0.93 }), g, 0, h / 2, 0);
  const jute = real("s835Rope", "#d8bd84", { roughness: 0.95 }), r = 0.022, a = d / 2 + r * 0.8, b = h + r * 0.7, pts = []; // loop across the brick, in the y-z plane
  for (const [y, z] of [[b, 0], [b, a * 0.55], [b - 0.01, a - 0.02], [b - 0.05, a], [h * 0.5, a], [0.04, a], [0.012, a - 0.04], [0.012, 0], [0.012, 0.04 - a], [0.04, -a], [h * 0.5, -a], [b - 0.05, -a], [b - 0.01, 0.02 - a], [b, -a * 0.55]]) pts.push(V(0, y, z));
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true, "centripetal"), 160, r, 8, true), jute, g); const knot = mesh(new THREE.TorusKnotGeometry(0.035, 0.02, 40, 8), jute, g, 0, b + 0.03, 0); knot.rotation.x = 1.4;
  const cord = mesh(new THREE.BufferGeometry(), jute, g); let last = -1;
  return { g, set(y, slack) { g.position.y = y; if (slack === last) return; last = slack; const c = new THREE.CatmullRomCurve3([V(0, b + 0.03, 0), V(0.16 * slack, b + 0.32, 0.05 * slack), V(0.34 * slack, b + 0.7, 0), V(0.2 * slack, b + 1.4, 0), V(0, b + 5, 0)]); cord.geometry.dispose(); cord.geometry = new THREE.TubeGeometry(c, 60, r, 8); } };
}
/** squares of 1 cm x 1 cm on the bottom of a print */
function grid(scene, w, d) {
  const S = 48, nx = Math.round(w * 10), nz = Math.round(d * 10), c = document.createElement("canvas"); c.width = nx * S; c.height = nz * S; const x = c.getContext("2d"); x.fillStyle = "rgba(255,138,40,.62)"; x.fillRect(0, 0, c.width, c.height); x.strokeStyle = "#fff6e2"; x.lineWidth = 5;
  for (let i = 0; i <= nx; i++) { x.beginPath(); x.moveTo(i * S, 0); x.lineTo(i * S, c.height); x.stroke(); } for (let i = 0; i <= nz; i++) { x.beginPath(); x.moveTo(0, i * S); x.lineTo(c.width, i * S); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const o = mesh(new THREE.PlaneGeometry(w * 0.985, d * 0.985), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false }), scene); o.rotation.x = -Math.PI / 2; o.castShadow = o.receiveShadow = false; return o;
}
// ------------------------------------------------------------------ kitchen: tomato (its stem points to +z), knife, board
const R = 0.8, VC = 1.12, SEGA = 96;                                     // VC: where the slice is cut
const tom = (v, a) => { const s = Math.sin(v), dim = 0.17 * Math.exp(-v * v / 0.10) + 0.05 * Math.exp(-Math.pow(Math.PI - v, 2) / 0.03), r = R * Math.pow(s, 0.86) * (1 + 0.02 * Math.cos(5 * a + 1.9) * (0.35 + 0.65 * Math.max(0, Math.cos(v))) + 0.012 * Math.cos(2 * a)); return V(Math.cos(a) * r, Math.sin(a) * r * 0.985, R * (0.86 * Math.cos(v) - dim * Math.cos(v))); };
const ZC = tom(VC, 0).z;
function skinGeo(v0, v1, nv) {
  const pos = [], nor = [], idx = [], e = 1e-3;
  for (let i = 0; i <= nv; i++) for (let j = 0; j <= SEGA; j++) { const v = Math.min(Math.PI - 0.004, Math.max(0.004, lerp(v0, v1, i / nv))), a = j / SEGA * Math.PI * 2, p = tom(v, a), n = tom(v + e, a).sub(p).cross(tom(v, a + e).sub(p)).normalize(); pos.push(p.x, p.y, p.z); nor.push(n.x, n.y, n.z); }
  for (let i = 0; i < nv; i++) for (let j = 0; j < SEGA; j++) { const q = i * (SEGA + 1) + j; idx.push(q, q + SEGA + 1, q + 1, q + 1, q + SEGA + 1, q + SEGA + 2); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); G.setIndex(idx); return G;
}
function faceTexture() {                                                 // a cut tomato: flesh, chambers with jelly and seeds, pale core
  const c = document.createElement("canvas"); c.width = c.height = 1024; const x = c.getContext("2d"), q = rng(23), rad = (r, stops) => { const g = x.createRadialGradient(512, 512, 0, 512, 512, r); stops.forEach(([p, k]) => g.addColorStop(p, k)); return g; };
  x.fillStyle = rad(512, [[0, "#f3b79a"], [0.16, "#ee8d70"], [0.4, "#dd4c37"], [0.86, "#d63a28"], [0.95, "#c32a1c"], [1, "#a81a12"]]); x.fillRect(0, 0, 1024, 1024);
  x.lineCap = "round"; for (let k = 0; k < 150; k++) { const a = q() * 6.283, r = 60 + q() * 380; x.strokeStyle = `rgba(255,205,180,${0.05 + 0.09 * q()})`; x.lineWidth = 2 + q() * 5; x.beginPath(); x.moveTo(512 + Math.cos(a) * r, 512 + Math.sin(a) * r); x.lineTo(512 + Math.cos(a) * (r + 50), 512 + Math.sin(a) * (r + 50)); x.stroke(); }
  for (let k = 0; k < 5; k++) {
    const a = (k + 0.5) / 5 * 6.283 + 0.1 * (q() - 0.5), w = 0.47 + 0.05 * q(), pt = (r, b) => [512 + Math.cos(a + b) * r, 512 + Math.sin(a + b) * r]; x.beginPath();
    x.moveTo(...pt(150, 0)); x.bezierCurveTo(...pt(175, -w * 0.9), ...pt(270, -w * 1.02), ...pt(345, -w * 0.86)); x.bezierCurveTo(...pt(425, -w * 0.72), ...pt(425, w * 0.72), ...pt(345, w * 0.86)); x.bezierCurveTo(...pt(270, w * 1.02), ...pt(175, w * 0.9), ...pt(150, 0));
    x.fillStyle = "#b3301b"; x.fill(); x.save(); x.clip(); const [gx, gy] = pt(280, 0), g = x.createRadialGradient(gx, gy, 10, gx, gy, 170); g.addColorStop(0, "#cf5a26"); g.addColorStop(0.7, "#c1431f"); g.addColorStop(1, "#8d1f12"); x.fillStyle = g; x.fillRect(0, 0, 1024, 1024);
    for (let s = 0; s < 13; s++) { const b = (q() - 0.5) * w * 1.5, r = 205 + q() * 165, [sx, sy] = pt(r, b), t = a + b + (q() - 0.5) * 0.9; x.fillStyle = "rgba(222,150,60,.55)"; x.beginPath(); x.ellipse(sx, sy, 30, 19, t, 0, 7); x.fill(); x.fillStyle = "#f0d596"; x.beginPath(); x.ellipse(sx, sy, 19, 10.5, t, 0, 7); x.fill(); x.strokeStyle = "rgba(150,100,40,.5)"; x.lineWidth = 2; x.stroke(); }
    x.restore(); x.strokeStyle = "rgba(242,150,120,.75)"; x.lineWidth = 7; x.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function faceGeo(sign) { const pos = [0, 0, ZC], uv = [0.5, 0.5], idx = []; for (let j = 0; j <= SEGA; j++) { const p = tom(VC, j / SEGA * Math.PI * 2); pos.push(p.x, p.y, ZC); uv.push(0.5 + p.x / R * 0.53, 0.5 + p.y / R * 0.53); if (j) sign > 0 ? idx.push(0, j, j + 1) : idx.push(0, j + 1, j); } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(idx); G.computeVertexNormals(); return G; }
function calyx(parent) {                                                 // green star and stem on the stem end, in the tomato's own axes
  const leaf = real("s835Leaf", "#557f31", { side: THREE.DoubleSide, roughness: 0.75 }), z0 = tom(0.01, 0).z;
  for (let k = 0; k < 5; k++) { const pos = [], idx = [], n = 14, a = k / 5 * 6.283 + 0.25, len = 0.5 + 0.06 * Math.sin(k * 2.1); for (let i = 0; i <= n; i++) { const u = i / n, w = 0.085 * Math.pow(1 - u, 0.7) * (0.55 + 1.2 * u) + 0.002, v = Math.asin(Math.min(1, u * len / R)), zz = tom(Math.max(0.02, v), a).z + 0.022 + 0.13 * u * u * (0.7 + 0.5 * Math.sin(k * 1.7)); for (const s of [-1, 0, 1]) pos.push(u * len, s * w, zz - (s ? 0.0 : 0.02)); } for (let i = 0; i < n; i++) for (let s = 0; s < 2; s++) { const q = i * 3 + s; idx.push(q, q + 3, q + 4, q, q + 4, q + 1); } const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); mesh(G, leaf, parent).rotation.z = a; }
  const c = new THREE.CatmullRomCurve3([V(0, 0, z0 - 0.02), V(0.005, 0.005, z0 + 0.05), V(0.015, 0.01, z0 + 0.11)]); mesh(new THREE.TubeGeometry(c, 16, 0.036, 10), leaf, parent); mesh(new THREE.SphereGeometry(0.042, 14, 10), leaf, parent, 0.015, 0.01, z0 + 0.11);
}
function knife(scene) {                                                  // tip to the left, handle to the right, sharp edge down at y = 0
  const g = new THREE.Group(), inner = new THREE.Group(); scene.add(g); g.add(inner); const HB = 0.62, LB = 4.1, n = 90, pos = [], idx = [];
  const edge = (u) => (HB - 0.07) * Math.pow(1 - clamp(u / 0.42), 2.3), back = (u) => HB - 0.07 * Math.pow(1 - clamp(u / 0.35), 2), nor = [];
  for (const sd of [1, -1]) for (const [f0, f1, t0, t1, ny] of [[0, 0.13, 0, 0.45, -0.5], [0.13, 1, 0.45, 1, -0.06]]) { const o = pos.length / 3; for (let i = 0; i <= n; i++) { const u = i / n, x = (u - 0.5) * LB, a = edge(u), b = Math.max(a + 0.001, back(u)), th = 0.03 * (0.3 + 0.7 * smooth(0, 0.4, u)); for (const [f, k] of [[f0, t0], [f1, t1]]) { pos.push(x, lerp(a, b, f), sd * th * k); nor.push(0, ny, sd * Math.sqrt(1 - ny * ny)); } } for (let i = 0; i < n; i++) { const q = o + i * 2; sd > 0 ? idx.push(q, q + 2, q + 3, q, q + 3, q + 1) : idx.push(q, q + 3, q + 2, q, q + 1, q + 3); } }
  { const o = pos.length / 3; for (let i = 0; i <= n; i++) { const u = i / n, th = 0.03 * (0.3 + 0.7 * smooth(0, 0.4, u)); for (const sd of [1, -1]) { pos.push((u - 0.5) * LB, Math.max(edge(u) + 0.001, back(u)), sd * th); nor.push(0, 1, 0); } } for (let i = 0; i < n; i++) { const q = o + i * 2; idx.push(q, q + 2, q + 3, q, q + 3, q + 1); } }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); G.setIndex(idx);
  mesh(G, new THREE.MeshPhysicalMaterial({ color: "#c6ced4", metalness: 0.7, roughness: 0.27, clearcoat: 0.6, envMapIntensity: 1.6, side: THREE.DoubleSide }), inner);
  const x0 = LB / 2; mesh(rbox(0.16, 0.42, 0.13, 0.03), std("#c3c9ce", { metalness: 1, roughness: 0.25 }), inner, x0 + 0.05, HB - 0.21, 0); mesh(rbox(1.9, 0.36, 0.19, 0.08), std("#23211f", { roughness: 0.45 }), inner, x0 + 1.05, HB - 0.19, 0);
  for (const x of [0.45, 1.0, 1.55]) { const r = mesh(cyl(0.05, 0.05, 0.2, 20), std("#d5d9dc", { metalness: 1, roughness: 0.3 }), inner, x0 + x, HB - 0.19, 0); r.rotation.x = Math.PI / 2; }
  return { g, set(x, y, z, flip) { g.position.set(x, y, z); inner.rotation.x = Math.PI * flip; inner.position.y = HB * (1 - Math.cos(Math.PI * flip)) / 2; } };   // y = height of the lowest edge
}

export default {
  id: "s8-3-5", book: "s8", sec: "3.5", title: { en: "Why does a sharp knife cut?", vi: "Vì sao dao sắc thì cắt được?" },
  scenes: [
    { name: "Question", dur: 8, en: "The blunt side only makes a dent in the tomato. Why doesn’t it cut?", vi: "Ấn sống dao xuống quả cà chua: chỉ lõm, không đứt. Vì sao?", caps: [[0.8, 8, "Blunt side down."], [4.2, 8, "It will <b>not cut</b>. Why?"]],
      cam: [[0, [1.9, 3.0, 6.6], [-0.2, 1.15, -0.2]], [3.6, [1.0, 2.6, 6.2], [-0.15, 1.3, -0.3]], [8, [0.6, 2.4, 5.9], [-0.1, 1.35, -0.4]]] },
    { name: "Same force", dur: 12, en: "These two bricks are the same, and each weighs 30 newtons. One lies flat on damp sand. The other stands on its end.", vi: "Hai viên gạch giống hệt nhau, cùng trọng lượng 30 N, đặt nằm và đặt đứng trên cát ẩm.", stack: true, caps: [[0.8, 12, "Same brick. Same <b class='lo'>force</b>: 30 N."], [7.0, 12, "One sinks <b class='hi'>more</b>."]],
      cam: [[0, [0.6, 3.0, 8.2], [0, 1.2, 0]], [5.6, [0.2, 2.5, 7.4], [0, 1.1, 0]], [9.4, [1.3, 1.9, 6.6], [0.15, 1.0, 0]], [12, [1.5, 1.9, 6.4], [0.15, 1.0, 0]]] },
    { name: "Pressure", dur: 18, en: "Each square in the mark is one square centimetre, so count the squares to find the area. Pressure is the force divided by the area. A smaller area gives a higher pressure.", vi: "Đếm ô vuông 1 cm² ở vết lún để biết diện tích. Áp suất = lực : diện tích.", flow: true, caps: [[3.6, 7.0, "Count squares: each is 1 cm²."], [7.2, 9.8, "<b>pressure</b> = <b class='lo'>force</b> ÷ <b class='hi'>area</b>"], [10.0, 12.6, "<b class='lo'>30 N</b> ÷ <b class='hi'>200 cm²</b> = <b>0.15 N/cm²</b>"], [12.8, 15.4, "<b class='lo'>30 N</b> ÷ <b class='hi'>60 cm²</b> = <b>0.5 N/cm²</b>"], [15.6, 18, "Smaller area, <b>higher pressure</b>."]],
      cam: [[0, [1.5, 1.9, 6.4], [0.15, 1.0, 0]], [3.4, [0.2, 6.3, 3.3], [0, 0.3, 0.1]], [18, [0, 6.2, 3.0], [0, 0.3, 0.1]]] },
    { name: "More force", dur: 10, en: "With two bricks, the area is the same but the force is doubled. So the pressure is doubled too.", vi: "Cùng diện tích, hai viên gạch: lực gấp đôi nên áp suất gấp đôi.", caps: [[0.8, 10, "Same area, <b class='lo'>more force</b>:"], [5.6, 10, "more <b>pressure</b>."]],
      cam: [[0, [0.3, 2.6, 7.6], [0, 0.95, 0]], [5.0, [0, 2.2, 6.8], [0, 0.8, 0]], [10, [-0.3, 2.1, 6.5], [0, 0.8, 0]]] },
    { name: "Knife", dur: 13, en: "Turn the knife over and press with the same force. The sharp edge touches only a tiny area, so the pressure is very high.", vi: "Lật dao lại, ấn với cùng một lực. Lưỡi sắc có diện tích tiếp xúc rất nhỏ nên áp suất rất lớn.", flow: true, caps: [[0.6, 4.0, "Turn the knife. Same force."], [4.2, 8.4, "<b>Sharp</b> edge: tiny <b class='hi'>surface area</b>."], [8.6, 13, "High <b>pressure</b>. It cuts!"]],
      cam: [[0, [0.9, 2.5, 6.2], [-0.1, 1.4, -0.3]], [4.6, [0.9, 2.2, 5.9], [-0.1, 1.3, -0.3]], [8.4, [0.7, 2.6, 6.0], [-0.1, 1.05, -0.1]], [11.4, [0.3, 3.3, 5.7], [-0.2, 0.75, 0.05]], [13, [0.1, 3.3, 5.5], [-0.2, 0.75, 0.05]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "This 30 newton brick lies on its long side. What is the pressure on the sand?", ans: "0.25 newtons per square centimetre!", vi: "Viên gạch 30 N đặt trên cạnh dài. Áp suất lên cát là bao nhiêu?", caps: [[0.6, 10, "<b class='lo'>30 N</b> on <b class='hi'>120 cm²</b>."], [2.2, 10, "What is the pressure?"], [10.5, 14, "<b class='big'>0.25 N/cm²</b>"]],
      cam: [[0, [1.2, 2.5, 5.9], [0, 0.72, 0]], [10, [-0.6, 2.4, 5.6], [0, 0.72, 0]], [14, [-0.9, 2.4, 5.4], [0, 0.72, 0]]] }
  ],
  async build(S) {
    const { scene } = S, cool = room(), warm = room(true, 9), table = bench(16, 7, "#7d5638"); scene.add(table);
    // sand and bricks: "flat" 200 cm2 -> 0.15 N/cm2, "end" 60 cm2 -> 0.5, two bricks 0.30, on its side 120 cm2 -> 0.25
    const tray = sandTray(scene), flat = brick(scene, L, H, W, 0.3), end = brick(scene, W, L, H, 1.7), second = brick(scene, L, H, W, 2.9), side = brick(scene, L, W, H, 4.2);
    const XF = -1.3, XE = 1.35, gF = grid(scene, L, W), gE = grid(scene, W, H), D = (p) => DEEP * p;
    const wt = (x, y, z, len) => { const a = arrow(V(x, y, z), V(x, y - len, z), "#4aa8ff"); a.traverse((o) => { if (o.isMesh) o.scale.x = o.scale.z = 1.3; }); scene.add(a); return a; };
    const card = (s, w, h, bg, color) => { const o = label(s, { w, h, bg, color, size: 0.66 }); scene.add(o); return o; }, BL = "#dff0ff", OR = "#ffe9d2", INK = "#17324a";
    const aF = wt(XF - 0.6, 1.05, 0.72, 0.7), aE = wt(XE - 0.27, 1.55, 0.5, 0.7), n30a = card("30 N", 0.8, 0.32, BL, INK), n30b = card("30 N", 0.8, 0.32, BL, INK), n60 = card("60 N", 0.95, 0.38, BL, INK), a2 = wt(-0.5, 1.5, 0.72, 1.2), a1 = wt(-0.5, 0.95, 0.72, 0.6), aS = wt(-0.5, 1.25, 0.55, 0.8), n30c = card("30 N", 0.8, 0.32, BL, INK);
    const arF = card("200 cm²", 1.15, 0.34, OR, "#7a3a05"), arE = card("60 cm²", 1.0, 0.34, OR, "#7a3a05"), pF = card("0.15 N/cm²", 1.5, 0.38, "#fffdf5", INK), pE = card("0.5 N/cm²", 1.35, 0.38, "#fffdf5", INK), p1 = card("0.3 N/cm²", 1.5, 0.38, "#fffdf5", INK), p0 = card("0.15 N/cm²", 1.5, 0.38, "#fffdf5", INK);
    const cards = [n30a, n30b, n30c, n60, arF, arE, pF, pE, p0, p1], arrows = [aF, aE, a1, a2, aS];
    // kitchen
    const kit = new THREE.Group(); scene.add(kit); const BT = 0.2, boardM = real("wood", "#c89560", { roughness: 0.5 }); mesh(rbox(5.0, 0.2, 2.9, 0.05), boardM, kit, 0.2, 0.1, 0.1);
    const tm = real("s835Tomato", "#cf2517", { roughness: 0.2, clearcoat: 0.8, clearcoatRoughness: 0.12 }), ft = faceTexture(), fm = new THREE.MeshPhysicalMaterial({ map: ft, roughness: 0.28, clearcoat: 0.7, clearcoatRoughness: 0.25 });
    const TY = BT + R * 0.97, tg = new THREE.Group(), body = new THREE.Group(), slice = new THREE.Group(), sl = new THREE.Group(); kit.add(tg); tg.position.z = -0.7; tg.add(body, sl); sl.add(slice);
    const back = mesh(skinGeo(VC, Math.PI, 60), tm, body), front = mesh(skinGeo(0, VC, 40), tm, slice); mesh(faceGeo(1), fm, body); mesh(faceGeo(-1), fm, slice); const leaves = new THREE.Group(); slice.add(leaves); calyx(leaves); const rest = [back, front].map((m) => m.geometry.attributes.position.array.slice());
    const whole = new THREE.Group(); mesh(skinGeo(0, Math.PI, 60), tm, whole); calyx(whole); whole.rotation.set(-Math.PI / 2 + 0.12, 0, 0.6); whole.position.set(-1.78, BT + R * 0.72, 0.42); whole.scale.setScalar(0.93); kit.add(whole);
    const kn = knife(tg), push = arrow(V(0, 0.95, 0), V(0, 0, 0), "#4aa8ff"); push.traverse((o) => { if (o.isMesh) o.scale.x = o.scale.z = 1.35; }); tg.add(push);
    const top = TY + tom(VC, Math.PI / 2).y; let lastDent = -1;
    const dent = (k) => { if (k === lastDent) return; lastDent = k; [back, front].forEach((m, n) => { const p = m.geometry.attributes.position, r = rest[n]; for (let i = 0; i < p.count; i++) { const x = r[i * 3], y = r[i * 3 + 1], z = r[i * 3 + 2], dz = Math.abs(z - ZC) - 0.03, u = clamp((y + R) / (2 * R)); const lim = R * 0.97 - k, soft = Math.exp(-Math.max(0, dz) * Math.max(0, dz) / 0.010); let Y = y; if (y > 0) Y = lerp(y, Math.min(y, lim * 0.955), soft); p.setXYZ(i, x * (1 + 0.10 * k * 2 * (1 - u * u)), Y, z * (1 + 0.1 * k)); } p.needsUpdate = true; m.geometry.computeVertexNormals(); }); };
    return function frame(k, t) {
      const kitchen = k === 0 || k === 4; kit.visible = kitchen; tray.g.visible = !kitchen; scene.background = kitchen ? warm : cool; S.key.color.set(kitchen ? "#ffeeda" : "#fff3e2"); S.rim.intensity = kitchen ? 1.4 : 2.2;
      cards.forEach((c) => { c.visible = false; }); arrows.forEach((a) => showArrow(a, 0)); showArrow(push, 0); [flat, end, second, side].forEach((b) => { b.g.visible = false; }); gF.visible = gE.visible = false;
      const put = (c, x, y, z, p) => { c.position.set(x, y, z); c.quaternion.copy(S.camera.quaternion); pop(c, p); };
      // brick b hangs, comes down between a and a + 2.4, then sinks: returns the depth of its print
      const down = (b, x, a, deep, floor = T0) => { b.g.visible = true; b.g.position.x = x; const f = seg(t, a, a + 2.4), s = seg(t, a + 2.1, a + 3.8); b.set(floor + 0.9 * (1 - f) - deep * s, Math.round(20 * seg(t, a + 3.6, a + 4.8)) / 20); return deep * s; };
      if (kitchen) {
        const cut = k === 4;
        if (!cut) { const d = seg(t, 1.2, 3.0), pr = seg(t, 3.0, 4.6) * (1 - 0.08 * Math.sin(Math.max(0, t - 4.6) * 2.2)), kk = 0.13 * pr; dent(Math.round(kk * 500) / 500); body.position.set(0, TY, 0); sl.position.set(0, TY, 0); sl.rotation.x = 0; leaves.visible = true; slice.position.set(0, 0, 0); kn.set(0.35, lerp(top + 1.1, top, d) - (kk + 0.035) * clamp(pr * 3), ZC, 1); push.position.set(0.0, lerp(top + 1.1, top, d) + 0.62 - kk + 0.98, ZC); showArrow(push, seg(t, 2.6, 3.4)); }
        else {
          dent(0); const turn = seg(t, 0.8, 2.8), d = seg(t, 2.8, 4.4), c = seg(t, 5.2, 8.4), up = seg(t, 8.6, 10.2), fall = seg(t, 9.6, 11.6), y0 = top - 0.01, y = lerp(lerp(top + 0.35, y0, d), BT + 0.005, c) + up * 3.2;
          body.position.set(0, TY, -0.02 * c); const w = 0.05 * c; // the slice tips over its lower edge until it lies on the board
          sl.position.set(0, BT, ZC + 0.02 + w * 0.6 + 0.28 * fall); sl.rotation.x = Math.PI / 2 * fall; slice.position.set(0, TY - BT, -ZC); sl.position.y = BT + 0.31 * fall; leaves.visible = fall < 0.75;
          kn.set(0.35 + 0.45 * Math.sin(c * Math.PI * 3) * (1 - up) * (c > 0 && c < 1 ? 1 : 0), y, ZC + 0.012, 1 - turn); push.position.set(0, y + 0.62 + 0.98, ZC); showArrow(push, seg(t, 3.6, 4.4) * (1 - seg(t, 8.0, 8.6)));
        }
        return;
      }
      if (k === 1) {
        const f = down(flat, XF, 1.2, D(0.15)), e = down(end, XE, 1.2, D(0.5)); tray.press([{ x: XF, z: 0, w: L, d: W, k: f }, { x: XE, z: 0, w: W, d: H, k: e }]);
        const p = seg(t, 2.2, 3.2); showArrow(aF, p); showArrow(aE, p); put(n30a, XF - 0.02, 0.82, 0.62, p); put(n30b, XE + 0.25, 1.3, 0.42, p);
      } else if (k === 2) {
        const up = seg(t, 0.4, 3.2); flat.g.visible = end.g.visible = up < 0.99; flat.g.position.x = XF; end.g.position.x = XE; flat.set(T0 - D(0.15) + 5 * up, Math.round(20 * (1 - seg(t, 0, 0.6))) / 20); end.set(T0 - D(0.5) + 5 * up, Math.round(20 * (1 - seg(t, 0, 0.6))) / 20);
        tray.press([{ x: XF, z: 0, w: L, d: W, k: D(0.15) }, { x: XE, z: 0, w: W, d: H, k: D(0.5) }]);
        const g = seg(t, 3.4, 4.6); gF.visible = gE.visible = g > 0; gF.material.opacity = gE.material.opacity = g; gF.position.set(XF, T0 - D(0.15) + 0.012, 0); gE.position.set(XE, T0 - D(0.5) + 0.012, 0);
        put(arF, XF, 0.5, -0.85, seg(t, 5.0, 5.8)); put(arE, XE, 0.5, -0.65, seg(t, 5.8, 6.6)); put(pF, XF, 0.5, 0.88, seg(t, 11.0, 11.8)); put(pE, XE, 0.5, 0.88, seg(t, 13.8, 14.6));
      } else if (k === 3) {
        flat.g.visible = true; flat.g.position.x = 0; const s2 = seg(t, 3.7, 5.4), dep = lerp(D(0.15), D(0.3), s2); flat.set(T0 - dep, 0); second.g.visible = true; second.g.position.x = 0; const f = seg(t, 1.4, 3.9); second.set(T0 - dep + H + 0.03 + 2.6 * (1 - f), Math.round(20 * seg(t, 5.2, 6.4)) / 20);
        tray.press([{ x: 0, z: 0, w: L, d: W, k: dep }]); const old = 1 - seg(t, 3.0, 3.6), nw = seg(t, 4.0, 4.9);
        showArrow(a1, old); put(n30c, 0.1, 0.7, 0.7, old); put(p0, 0, 0.27, 1.75, old); showArrow(a2, nw); put(n60, 0.22, 0.95, 0.66, nw); put(p1, 0, 0.27, 1.75, seg(t, 5.6, 6.4));
      } else {
        side.g.visible = true; side.g.position.x = 0; side.set(T0 - D(0.25), 1); tray.press([{ x: 0, z: 0, w: L, d: H, k: D(0.25) }]); const p = seg(t, 0.8, 1.6); showArrow(aS, p); put(n30c, 0.02, 1.0, 0.5, p);
      }
    };
  }
};
