// Film "How do you measure current?" - Science 7, topic 9.3 Measuring the flow of current (ammeter).
// Also exports the ammeters, the lamp and the electron flow that the circuit and conductors films use.
import { THREE, V, clamp, lerp, smooth, seg, lin, real, mesh, sphere, cyl, std, dots, bench, glass, LOOKS } from "./core.js";
import { rbox, lathe, brassM, steelM, blackM, plastic, picture, terminal, cellBox, knifeSwitch, wire, room, electronM } from "./lab-emag.js";

LOOKS.ammCase = `float f = vn(q * 90.); hgt = .0012 * f; tint = vec3(.92 + .14 * f);`;

// ------------------------------------------------------------------ lamp in a holder: set(0..1) brightness
let haloTex = null;
export function lamp(parent, x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g); const br = brassM();
  mesh(lathe([[0, 0], [0.5, 0], [0.52, 0.02], [0.52, 0.09], [0.47, 0.13], [0.3, 0.15], [0.27, 0.19], [0.27, 0.32], [0.24, 0.34], [0, 0.34]], 56), blackM(), g);
  mesh(lathe([[0.225, 0.33], [0.235, 0.33], [0.235, 0.42], [0.225, 0.42]], 40), br, g);
  const th = [[0.0, 0.3], [0.17, 0.3]]; for (let k = 0; k <= 20; k++) th.push([0.186 + 0.016 * Math.sin(k * 1.257), 0.34 + k * 0.0135]); th.push([0.175, 0.63], [0.16, 0.65]); mesh(lathe(th, 40), br, g);
  const gp = new THREE.SplineCurve([[0.155, 0.63], [0.165, 0.72], [0.24, 0.86], [0.325, 1.02], [0.33, 1.16], [0.27, 1.31], [0.15, 1.4], [0.0001, 1.43]].map((p) => new THREE.Vector2(...p))).getPoints(44);
  const bulb = mesh(new THREE.LatheGeometry(gp, 56), glass("#f3f7f5", 1.15), g); bulb.castShadow = false; bulb.renderOrder = 6;
  mesh(lathe([[0, 0.62], [0.07, 0.62], [0.055, 0.74], [0.035, 0.8], [0, 0.81]], 24), new THREE.MeshPhysicalMaterial({ color: "#dfeef0", transparent: true, opacity: 0.5, roughness: 0.1 }), g);
  for (const s of [-1, 1]) mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(s * 0.03, 0.66, 0), V(s * 0.05, 0.84, 0), V(s * 0.15, 1.03, 0)]), 16, 0.008, 6), steelM(), g);
  const fp = []; for (let k = 0; k <= 160; k++) { const u = k / 160, a = u * Math.PI * 2 * 18; fp.push(V(lerp(-0.15, 0.15, u), 1.03 + 0.05 * Math.sin(u * Math.PI) + 0.016 * Math.cos(a), 0.016 * Math.sin(a))); }
  const fil = new THREE.MeshStandardMaterial({ color: "#77706a", emissive: "#ffb14a", emissiveIntensity: 0, roughness: 0.6 }); mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(fp), 340, 0.0055, 5), fil, g).castShadow = false;
  haloTex = haloTex || picture(256, 256, (c) => { const l = c.createRadialGradient(128, 128, 0, 128, 128, 128); [[0, "rgba(255,246,214,1)"], [0.12, "rgba(255,222,140,.75)"], [0.35, "rgba(255,186,80,.22)"], [1, "rgba(255,160,50,0)"]].forEach(([p, k]) => l.addColorStop(p, k)); c.fillStyle = l; c.fillRect(0, 0, 256, 256); });
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); halo.position.y = 1.05; halo.renderOrder = 8; g.add(halo);
  const light = new THREE.PointLight("#ffc774", 0, 7, 1.8); light.position.y = 1.1; g.add(light); terminal(g, -0.4, 0.1, 0, 0.8); terminal(g, 0.4, 0.1, 0, 0.8);
  return { g, a: V(x - 0.4, 0.21, z), b: V(x + 0.4, 0.21, z), set(p) { fil.emissiveIntensity = Math.min(3, 25 * p) + 7 * p; fil.color.set(p > 0.02 ? "#ffcf8a" : "#77706a"); halo.material.opacity = clamp(p * 1.25); halo.scale.setScalar(0.5 + 2.1 * Math.sqrt(p)); halo.visible = p > 0.01; light.intensity = 7 * p; } };
}

// ------------------------------------------------------------------ ammeters. face: 1.62 x 1.04 units
const FW = 1.62, FH = 1.04, ARC = 0.72, PIV = -0.42, A0 = 2.53, A1 = 0.61;
const ang = (v, max) => lerp(A0, A1, v / max);
function scalePic(max, big, small, dec) {
  return picture(1296, 832, (c, w, h) => {
    const u = w / FW, X = (x) => w / 2 + x * u, Y = (y) => h / 2 - y * u; const l = c.createLinearGradient(0, 0, 0, h); l.addColorStop(0, "#fffef8"); l.addColorStop(1, "#ece9dc"); c.fillStyle = l; c.fillRect(0, 0, w, h);
    c.strokeStyle = c.fillStyle = "#15181c"; c.lineCap = "butt"; c.lineWidth = 6; c.beginPath(); c.arc(X(0), Y(PIV), ARC * u, -A0, -A1); c.stroke(); const n = Math.round(max / big) * small;
    c.textAlign = "center"; c.textBaseline = "middle"; c.font = "600 92px Arial, sans-serif";
    for (let k = 0; k <= n; k++) { const v = max * k / n, a = ang(v, max), M = k % small === 0, r1 = ARC + (M ? 0.085 : 0.05); c.lineWidth = M ? 9 : 5; c.beginPath(); c.moveTo(X(Math.cos(a) * ARC), Y(PIV + Math.sin(a) * ARC)); c.lineTo(X(Math.cos(a) * r1), Y(PIV + Math.sin(a) * r1)); c.stroke(); if (M) c.fillText(v.toFixed(v ? dec : 0), X(Math.cos(a) * (ARC + 0.15)), Y(PIV + Math.sin(a) * (ARC + 0.155))); }
    c.font = "700 150px Arial, sans-serif"; c.fillText("A", X(0.5), Y(-0.33));
  });
}
const SEGS = { 0: "abcdef", 1: "bc", 2: "abged", 3: "abgcd", 4: "fgbc", 5: "afgcd", 6: "afgedc", 7: "abc", 8: "abcdefg", 9: "abcdfg" };
/** seven-segment number drawn into a canvas */
export function lcd(c, x, y, w, text, on = "#14231c", off = "rgba(20,35,28,.07)") {
  const h = w * 1.85, T = w * 0.17; for (const ch of text) { if (ch === ".") { c.fillStyle = on; c.fillRect(x - w * 0.08, y + h - T, T, T); x += w * 0.24; continue; }
    const S = { a: [T, 0, w - 2 * T, T], g: [T, h / 2 - T / 2, w - 2 * T, T], d: [T, h - T, w - 2 * T, T], f: [0, T, T, h / 2 - 1.4 * T], b: [w - T, T, T, h / 2 - 1.4 * T], e: [0, h / 2 + 0.4 * T, T, h / 2 - 1.4 * T], c: [w - T, h / 2 + 0.4 * T, T, h / 2 - 1.4 * T] };
    for (const k in S) { c.fillStyle = SEGS[ch].includes(k) ? on : off; c.fillRect(x + S[k][0], y + S[k][1], S[k][2], S[k][3]); } x += w * 1.28; }
}
/** o: { max, big (numbered step), small (divisions per step), dec } or { digital: true }. set(amps) */
export function meter(parent, x, z, o) {
  const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g); const m = real("ammCase", "#25292e", { roughness: 0.4, clearcoat: 0.4, clearcoatRoughness: 0.3 }), s = new THREE.Shape();
  [[-0.72, 0.02], [0.62, 0.02], [0.66, 0.06], [0.66, 0.4], [0.62, 0.45], [0.3, 0.48], [-0.36, 1.72], [-0.42, 1.76], [-0.68, 1.76], [-0.74, 1.7], [-0.74, 0.06]].forEach((p, i) => (i ? s.lineTo(...p) : s.moveTo(...p))); // side view: x = towards the viewer
  const cg = new THREE.ExtrudeGeometry(s, { depth: 1.94, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.04, bevelSegments: 4 }); cg.translate(0, 0, -0.97); mesh(cg, m, g).rotation.y = -Math.PI / 2;
  const f = new THREE.Group(); f.position.set(0, 1.115, 0); f.rotation.x = -Math.atan2(0.66, 1.24); g.add(f);
  for (const [w, h, X, Y] of [[FW + 0.16, 0.08, 0, FH / 2 + 0.035], [FW + 0.16, 0.08, 0, -FH / 2 - 0.035], [0.08, FH + 0.1, FW / 2 + 0.035, 0], [0.08, FH + 0.1, -FW / 2 - 0.035, 0]]) mesh(rbox(w, h, 0.12, 0.03, 0.025), blackM("#121417"), f, X, Y, 0.05);
  let set; const face = new THREE.PlaneGeometry(FW, FH);
  if (o.digital) {
    const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 657; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; mesh(face, new THREE.MeshStandardMaterial({ map: t, roughness: 0.55, emissive: "#ffffff", emissiveMap: t, emissiveIntensity: 0.25 }), f, 0, 0, 0.04); let old = "";
    set = (v) => { const tx = v.toFixed(2).padStart(5, "0"); if (tx === old) return; old = tx; const c = cv.getContext("2d"), l = c.createLinearGradient(0, 0, 1024, 657); l.addColorStop(0, "#c4d3bd"); l.addColorStop(1, "#a9baa5"); c.fillStyle = l; c.fillRect(0, 0, 1024, 657); lcd(c, 90, 165, 152, tx); c.fillStyle = "#14231c"; c.font = "700 130px Arial, sans-serif"; c.fillText("A", 890, 440); t.needsUpdate = true; };
  } else {
    mesh(face, new THREE.MeshStandardMaterial({ map: scalePic(o.max, o.big, o.small, o.dec || 0), roughness: 0.75 }), f, 0, 0, 0.03).castShadow = false; const nd = new THREE.Group(); nd.position.set(0, PIV, 0.075); f.add(nd);
    const red = std("#cf2a20", { roughness: 0.4 }), sh = new THREE.Shape(); sh.moveTo(-0.017, -0.05); sh.lineTo(0.017, -0.05); sh.lineTo(0.004, 0.755); sh.lineTo(-0.004, 0.755); mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.008, bevelEnabled: false }), red, nd);
    const cap = mesh(lathe([[0, 0], [0.2, 0], [0.2, 0.05], [0.17, 0.075], [0, 0.08]], 40), blackM("#121417"), f, 0, PIV - 0.03, 0.045); cap.rotation.x = Math.PI / 2; const sc = mesh(lathe([[0, 0], [0.05, 0], [0.045, 0.02], [0, 0.025]], 20), steelM(), f, 0, PIV - 0.03, 0.125); sc.rotation.x = Math.PI / 2;
    set = (v) => { nd.rotation.z = ang(clamp(v / o.max) * o.max, o.max) - Math.PI / 2; };
  }
  const w = mesh(new THREE.PlaneGeometry(FW, FH), new THREE.MeshPhysicalMaterial({ color: "#ffffff", transparent: true, opacity: 0.06, roughness: 0.05, clearcoat: 1, depthWrite: false }), f, 0, 0, 0.1); w.castShadow = false; w.renderOrder = 6;
  terminal(g, -0.5, 0.45, 0.46, 1.05, "#17191c"); terminal(g, 0.5, 0.45, 0.46, 1.05, "#d02b22");
  const marks = new THREE.Group(); f.add(marks); return { g, set, black: V(x - 0.5, 0.6, z + 0.46), red: V(x + 0.5, 0.6, z + 0.46), /** glowing marker on the scale at value v */
    mark(v, color = "#ff8a1f") { const a = ang(v, o.max), b = mesh(rbox(0.024, 0.075, 0.012, 0.01, 0.003), new THREE.MeshBasicMaterial({ color, toneMapped: false }), marks, Math.cos(a) * (ARC + 0.03), PIV + Math.sin(a) * (ARC + 0.03), 0.05); b.rotation.z = a - Math.PI / 2; b.castShadow = false; return b; } };
}

// ------------------------------------------------------------------ electrons (a model): balls that run along wires, one after another
/** parts: [{ wire, back }] in the order the electrons go; show(phase, size) puts them `gap` apart, moved on by `phase` (units of length) */
export function flow(parent, parts, gap = 0.3, r = 0.055) {
  const len = parts.map((p) => p.wire.curve.getLength()), n = len.map((l) => Math.max(1, Math.round(l / gap))), d = dots(n.reduce((a, b) => a + b, 0), r, electronM()); parent.add(d.mesh);
  return { mesh: d.mesh, show(phase, size = 1) { d.mesh.visible = size > 0.01; if (!d.mesh.visible) return; let k = 0; parts.forEach((p, i) => { for (let j = 0; j < n[i]; j++) { let u = (j / n[i] + phase / len[i]) % 1; if (u < 0) u += 1; d.set(k++, p.wire.curve.getPointAt(p.back ? 1 - u : u), size * smooth(0, 0.05, u) * (1 - smooth(0.95, 1, u))); } }); d.done(); } };
}
/** distance gone at time t when the speed is v0 and changes to v1 between a and b (seconds) */
export const gone = (t, v0, v1, a, b) => { const N = 40; let s = 0; for (let i = 0; i < N; i++) s += lerp(v0, v1, seg(t * (i + 0.5) / N, a, b)) * t / N; return s; };

// ------------------------------------------------------------------ this film's sets
const loop = {}, two = {}, read = {}, phone = {};
function buildLoop(scene) {
  const g = loop.g = new THREE.Group(); scene.add(g); loop.box = cellBox(g, 0, 1.25); loop.sw = knifeSwitch(g, 2.35, 0.1); loop.lamp = lamp(g, -2.25, 0.1); loop.m = meter(g, 0, -1.15, { max: 2, big: 0.5, small: 5, dec: 1 });
  const { box: b, sw, lamp: l, m } = loop, R = "#c8322b", K = "#24282d";
  const w1 = wire(g, R).path([b.plus, V(1.5, 0.16, 1.35), V(2.6, 0.05, 1.25), V(3.45, 0.12, 0.7), V(3.35, 0.3, 0.15), sw.b]), w2 = wire(g, R).path([sw.a, V(1.4, 0.4, 0.05), V(1.0, 0.3, -0.15), V(0.75, 0.55, -0.45), m.red]);
  const w3 = wire(g, K).path([m.black, V(-0.75, 0.55, -0.45), V(-1.05, 0.3, -0.15), V(-1.45, 0.3, 0.05), l.b]), w4 = wire(g, K).path([l.a, V(-3.0, 0.3, 0.15), V(-3.25, 0.1, 0.65), V(-2.4, 0.05, 1.25), V(-1.5, 0.12, 1.35), b.minus]);
  loop.e = flow(g, [{ wire: w4, back: true }, { wire: w3, back: true }, { wire: w2, back: true }, { wire: w1, back: true }], 0.34);
}
function buildTwo(scene) { // two wires, each with its own ammeter: slow and fast electrons. The plastic is see-through here
  const g = two.g = new THREE.Group(); scene.add(g); two.rows = [-1.45, 1.45].map((x) => {
    const m = meter(g, x, -1.0, { max: 2, big: 0.5, small: 5, dec: 1 }), clear = new THREE.MeshPhysicalMaterial({ color: "#e08a4a", transparent: true, opacity: 0.32, roughness: 0.15, clearcoat: 1, depthWrite: false });
    const run = (q, a) => { const w = wire(g, "#c8322b", 0.13, 90).path([a, V(x + q * 0.6, 0.98, -0.2), V(x + q * 0.72, 0.62, 0.3), V(x + q * 0.74, 0.17, 0.95), V(x + q * 0.76, 0.14, 2.2), V(x + q * 0.78, 0.14, 6)]); w.mesh.material.dispose(); w.mesh.material = clear; w.mesh.renderOrder = 4; w.mesh.castShadow = false; return w; };
    const wa = run(-1, m.black), wb = run(1, m.red);
    return { m, e: flow(g, [{ wire: wa, back: true }, { wire: wb }], 0.32, 0.078) }; });
}
function buildRead(scene) { read.g = new THREE.Group(); scene.add(read.g); read.m = meter(read.g, 0, 0, { max: 2, big: 0.5, small: 5, dec: 1 }); read.q = meter(read.g, 0, 0, { max: 5, big: 1, small: 5 }); read.marks = [1.5, 1.6, 1.7].map((v) => read.m.mark(v)); read.d = meter(read.g, 2.35, -0.1, { digital: true }); read.ans = [2.2, 2.4, 2.6].map((v) => read.q.mark(v)); }
function buildPhone(scene) {
  const g = phone.g = new THREE.Group(); scene.add(g); const white = plastic("#eef0f2");
  // phone, lying on the desk
  const p = new THREE.Group(); p.position.set(-1.75, 0.1, 0.1); p.rotation.y = 0.0; g.add(p); const body = mesh(rbox(3.1, 1.52, 0.17, 0.24, 0.04), std("#2b3a4a", { metalness: 0.85, roughness: 0.28 }), p); body.rotation.x = -Math.PI / 2;
  const scr = picture(1400, 660, (c, w, h) => { const l = c.createLinearGradient(0, 0, w, h); l.addColorStop(0, "#0d1b33"); l.addColorStop(0.6, "#183a5e"); l.addColorStop(1, "#0d5a5e"); c.fillStyle = l; c.fillRect(0, 0, w, h); c.strokeStyle = "#f2f6f8"; c.lineWidth = 16; c.beginPath(); c.roundRect(430, 210, 500, 240, 46); c.stroke(); c.fillStyle = "#f2f6f8"; c.beginPath(); c.roundRect(950, 285, 28, 90, 12); c.fill(); c.fillStyle = "#4fd66b"; c.beginPath(); c.roundRect(456, 236, 300, 188, 26); c.fill(); c.fillStyle = "#ffffff"; c.beginPath(); [[720, 225], [620, 345], [675, 345], [640, 435], [745, 312], [688, 312]].forEach((q, i) => (i ? c.lineTo(...q) : c.moveTo(...q))); c.fill(); });
  const sg = new THREE.ShapeGeometry((() => { const s = new THREE.Shape(), x = 1.48, y = 0.69, r = 0.19; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, 1.5 * Math.PI); return s; })(), 16); { const P = sg.attributes.position, U = sg.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, P.getX(i) / 2.96 + 0.5, P.getY(i) / 1.38 + 0.5); }
  const sm = mesh(sg, new THREE.MeshPhysicalMaterial({ map: scr, emissive: "#ffffff", emissiveMap: scr, emissiveIntensity: 0.75, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.03 }), p, 0, 0.087, 0); sm.rotation.x = -Math.PI / 2; sm.castShadow = false;
  const lens = mesh(cyl(0.035, 0.035, 0.004, 24), blackM("#05070a"), p, -1.36, 0.09, 0); lens.castShadow = false;
  // small in-line USB ammeter with a lit display
  const M = phone.meter = new THREE.Group(); M.position.set(1.15, 0.16, 0.1); g.add(M); mesh(rbox(1.05, 0.62, 0.24, 0.09, 0.04), blackM("#1b1e22"), M).rotation.x = -Math.PI / 2;
  const cv = phone.cv = document.createElement("canvas"); cv.width = 640; cv.height = 340; phone.tex = new THREE.CanvasTexture(cv); phone.tex.colorSpace = THREE.SRGBColorSpace; phone.tex.anisotropy = 8; const d = mesh(new THREE.PlaneGeometry(0.82, 0.435), new THREE.MeshPhysicalMaterial({ color: "#000", emissive: "#fff", emissiveMap: phone.tex, emissiveIntensity: 1, roughness: 0.1, clearcoat: 1 }), M, 0, 0.122, 0); d.rotation.x = -Math.PI / 2; d.castShadow = false;
  const plug = (x, s) => { const a = mesh(rbox(0.16, 0.2, 0.07, 0.034, 0.015), steelM(), g, x, 0.12, 0.1); a.rotation.x = -Math.PI / 2; const b = mesh(rbox(0.34, 0.27, 0.15, 0.05, 0.03), white, g, x + s * 0.22, 0.12, 0.1); b.rotation.x = -Math.PI / 2; const c = mesh(lathe([[0.075, 0], [0.06, 0.1], [0.05, 0.2]], 20), white, g, x + s * 0.38, 0.12, 0.1); c.rotation.z = -s * Math.PI / 2; };
  plug(-0.17, 1); plug(1.72, 1); mesh(rbox(0.12, 0.2, 0.07, 0.034, 0.015), steelM(), g, 0.6, 0.13, 0.1).rotation.x = -Math.PI / 2;
  // charger with its cable
  wire(g, "#eef0f2", 0.05).path([V(0.22, 0.12, 0.1), V(0.4, 0.12, 0.1), V(0.58, 0.13, 0.1)]); wire(g, "#eef0f2", 0.05, 120).path([V(2.1, 0.12, 0.1), V(2.6, 0.06, 0.25), V(3.1, 0.05, 0.0), V(3.1, 0.05, -0.9), V(2.3, 0.05, -1.35), V(1.3, 0.14, -1.35), V(0.77, 0.42, -1.45)]);
  const ch = mesh(rbox(0.95, 0.95, 0.8, 0.16, 0.07), white, g, 0.31, 0.48, -1.55); ch.rotation.y = 0.0; for (const s of [-1, 1]) { const q = mesh(cyl(0.05, 0.05, 0.42, 20), steelM("#d9c79a"), g, -0.1, 0.48 + s * 0.2, -1.55); q.rotation.z = Math.PI / 2; }
  mesh(rbox(1.25, 0.86, 1.0, 0.1, 0.05), white, g, -0.82, 0.44, -1.55); const rk = mesh(rbox(0.3, 0.42, 0.06, 0.03, 0.02), new THREE.MeshPhysicalMaterial({ color: "#d8342b", emissive: "#ff3a2a", emissiveIntensity: 0.35, roughness: 0.3, clearcoat: 1 }), g, -0.9, 0.875, -1.55); rk.rotation.x = -Math.PI / 2; wire(g, "#eef0f2", 0.075).path([V(-1.42, 0.4, -1.55), V(-1.8, 0.2, -1.55), V(-2.6, 0.08, -1.7), V(-6, 0.08, -2.4)]);
  let old = ""; phone.set = (v) => { const tx = v.toFixed(2); if (tx === old) return; old = tx; const c = cv.getContext("2d"); c.fillStyle = "#071016"; c.fillRect(0, 0, 640, 340); lcd(c, 60, 75, 104, tx, "#62f0b4", "rgba(98,240,180,.08)"); c.fillStyle = "#62f0b4"; c.font = "700 120px Arial, sans-serif"; c.fillText("A", 505, 265); phone.tex.needsUpdate = true; };
}

const CL = [0, 0.75, 0], FACE = [0, 1.0, 0];
export default {
  id: "ammeter", title: { en: "How do you measure current?", vi: "Đo dòng điện bằng cách nào?" },
  scenes: [
    { name: "Question", dur: 8, en: "The lamp is on. How can we tell how large the current is?", vi: "Đèn sáng vì có dòng điện. Làm sao biết dòng điện lớn hay nhỏ?", caps: [[0.8, 8, "How do you measure electric <b>current</b>?"]],
      cam: [[0, [-3.6, 2.6, 5.4], [-1.6, 0.8, 0]], [8, [-0.6, 2.7, 6.4], [-0.4, 0.8, -0.4]]] },
    { name: "In series", dur: 15, en: "In series, the parts join end to end in one loop. The red terminal goes towards the positive side. The blue dots are model electrons.", vi: "Ampe kế mắc nối tiếp: các linh kiện nối đầu – cuối thành một vòng, không có nhánh rẽ. Chốt đỏ nối về phía cực dương. Chấm xanh là mô hình electron.", caps: [[0.8, 8.4, "Connect the <b>ammeter</b> in <b>series</b>."], [4.2, 8.4, "One loop, no branches."], [8.8, 15, "<b class='hi'>Red</b> terminal towards the <b class='hi'>positive (+)</b> side."]],
      cam: [[0, [0.4, 4.6, 7.6], [0, 0.35, 0]], [4.5, [-1.6, 4.6, 7.4], [0, 0.35, 0]], [8.2, [0.4, 4.4, 7.4], [0, 0.4, 0]], [11.0, [2.4, 3.2, 5.0], [1.0, 0.5, 0.2]], [15, [2.0, 3.1, 5.2], [0.9, 0.55, 0.1]]] },
    { name: "Electrons", dur: 11.5, en: "When electrons move faster, the current is greater. This is only a model, not to scale, with see-through wires.", vi: "Vỏ dây được vẽ trong suốt để thấy electron (mô hình, không đúng tỉ lệ). Electron chạy càng nhanh thì dòng điện càng lớn.", caps: [[0.8, 5.4, "Left: electrons move <b class='lo'>slowly</b>."], [5.8, 11.5, "Right: they move <b class='hi'>faster</b>, so more current."]],
      cam: [[0, [-2.2, 2.4, 4.9], [-1.35, 0.72, 0]], [4.6, [-1.6, 2.4, 5.0], [-1.2, 0.72, 0]], [7.4, [0.0, 2.7, 6.9], [0, 0.72, 0]], [11.5, [0.3, 2.7, 6.7], [0, 0.72, 0]]] },
    { name: "Read it", dur: 14, en: "Five small spaces make half an amp, so each mark is 0.1 amps. The pointer is two marks after 1.5.", vi: "Từ 1.5 đến 2.0 có 5 khoảng nhỏ, nên mỗi vạch là 0.1 A. Kim ở vạch thứ hai sau 1.5. Đơn vị là ampe (A).", caps: [[0.8, 9.2, "Each small mark: <b>0.1 A</b>"], [4.6, 9.2, "1.5, 1.6, 1.7"], [9.6, 14, "Both ammeters read <b>1.7 A</b>."]],
      cam: [[0, [0, 2.3, 4.6], FACE], [3.2, [0.35, 1.9, 2.75], [0.22, 1.12, 0]], [8.2, [0.4, 1.9, 2.75], [0.24, 1.12, 0]], [10.6, [1.5, 2.6, 5.9], [1.17, 0.9, 0]], [14, [1.1, 2.6, 5.7], [1.17, 0.9, 0]]] },
    { name: "Phone", dur: 11, en: "The small meter sits between the charger and the phone, so it measures the charging current. This number is an example.", vi: "Ampe kế nhỏ này nằm giữa bộ sạc và điện thoại, tức là mắc nối tiếp, nên đo được dòng điện đang sạc (số ví dụ).", caps: [[0.8, 11, "A phone charging: about <b>2 A</b>."], [5.2, 11, "Meter in series again!"]],
      cam: [[0, [-2.6, 3.4, 4.8], [-0.8, 0.1, -0.1]], [5, [0.2, 4.0, 5.2], [0.0, 0.05, -0.2]], [11, [1.4, 2.9, 3.5], [0.75, 0.1, -0.1]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], en: "What does this ammeter read? First work out how much each small mark is worth.", ans: "The current is 2.6 amps.", vi: "Hãy tìm mỗi vạch nhỏ là bao nhiêu ampe trước, rồi mới đọc kim.", caps: [[0.6, 10, "What is the <b>current</b>?"], [2.4, 10, "Remember the unit!"], [10.5, 14, "<b class='big'>2.6 A</b> Each mark is 0.2 A."]],
      cam: [[0, [-0.7, 2.4, 4.0], [0, 0.98, 0]], [10, [0.5, 2.3, 3.7], [0, 0.98, 0]], [10.01, [0.0, 2.0, 3.0], [0, 1.02, 0]], [14, [0.0, 2.0, 2.8], [0, 1.02, 0]]] }
  ],
  async build(S) {
    const { scene } = S; scene.background = room(); scene.add(bench(18, 8)); buildLoop(scene); buildTwo(scene); buildRead(scene); buildPhone(scene);
    return function frame(k, t, time) {
      loop.g.visible = k < 2; two.g.visible = k === 2; read.g.visible = k === 3 || k === 5; phone.g.visible = k === 4; S.key.intensity = k < 2 ? 2.1 : 2.5; S.hemi.intensity = 0.5; S.rim.intensity = 2; S.fill.intensity = 0.7;
      loop.lamp.g.visible = k < 2;
      if (k < 2) { const c = k === 0 ? seg(t, 1.4, 2.0) : 1, on = k === 0 ? seg(t, 2.0, 2.5) : 1, a = k === 0 ? 1.4 * seg(t, 2.0, 3.2) + 0.05 * Math.exp(-3 * Math.max(0, t - 3.1)) * Math.sin(9 * Math.max(0, t - 3.1)) : 1.4; loop.sw.set(c); loop.lamp.set(0.62 * on); loop.m.set(a); loop.e.show(time * 0.55, k === 0 ? on : 1); }
      else if (k === 2) { two.rows[0].m.set(0.5); two.rows[1].m.set(1.5); two.rows[0].e.show(t * 0.32); two.rows[1].e.show(t * 0.96); }
      else if (k === 3) { read.m.g.visible = read.d.g.visible = true; read.q.g.visible = false; read.m.set(1.7 * seg(t, 1.0, 2.6)); read.d.set(1.7); read.marks.forEach((m, i) => { const p = seg(t, 4.6 + i * 1.0, 5.1 + i * 1.0); m.visible = p > 0.01 && t < 9.6; m.scale.setScalar(1 + 0.5 * p * (1 - lin(t, 5.1 + i, 5.7 + i))); }); }
      else if (k === 4) phone.set(1.98 + 0.03 * Math.floor(t / 1.7 % 2));
      else { read.m.g.visible = read.d.g.visible = false; read.q.g.visible = true; read.q.set(2.6); read.ans.forEach((m) => { m.visible = t > 10; }); }
    };
  }
};
