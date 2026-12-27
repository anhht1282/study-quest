// Film "Rounding" - Mathematics 7, section 3.2 (roundzoom): a key on a steel ruler, a magnifying glass, a combination lock.
import { THREE, V, clamp, lerp, seg, lin, rng, real, mesh, sphere, cyl, std, studio, bench, LOOKS } from "./core.js";

LOOKS.rzOrange = `vec2 c = cells(q * 26.); float p = smoothstep(.0, .5, c.x), n = fbm(q * 4.); hgt = .010 * p + .01 * n; tint = mix(vec3(.86, .74, .6), vec3(1.05, 1.02, 1.), p) * (.82 + .36 * n);`;
LOOKS.rzSteel = `float s = vn(vec3(q.x * 2., q.y * 160., q.z * 160.)); hgt = .0012 * s; tint = vec3(.86 + .22 * s);`;
const FONT = "'Segoe UI', Arial, sans-serif", LP = (a) => a.map((p) => new THREE.Vector2(...p)), LEN = 6.274;
const canvasTex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
function plate(w, h, d, r, bev = 0.03) {
  const s = new THREE.Shape(), a = w / 2 - bev, b = h / 2 - bev; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * bev, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelSegments: 5, curveSegments: 14 }); g.translate(0, 0, bev); return g;
}
const brass = (c = "#d8a53e") => new THREE.MeshPhysicalMaterial({ color: c, metalness: 0.7, roughness: 0.27, clearcoat: 0.4 });

// ------------------------------------------------------------------ key and ruler: 1 cm = 1, the key goes from x = 0 to x = 6.274
function buildDesk(scene, R) {
  const K = { g: new THREE.Group() }, g = K.g; scene.add(g);
  // ruler 0 ... 10 cm with a margin
  const rt = canvasTex(4096, 512, (c, W, H) => {
    const l = c.createLinearGradient(0, 0, 0, H); l.addColorStop(0, "#d5dadd"); l.addColorStop(0.5, "#eff2f3"); l.addColorStop(1, "#c4cbcf"); c.fillStyle = l; c.fillRect(0, 0, W, H); for (let k = 0; k < 500; k++) { c.fillStyle = k % 2 ? "rgba(255,255,255,.2)" : "rgba(0,0,0,.05)"; c.fillRect(0, R() * H, W, 1); }
    const X = (v) => (v + 0.5) * W / 11; c.fillStyle = "#14181b"; c.textAlign = "center"; c.font = "700 150px " + FONT; for (let k = 0; k <= 100; k++) { const L = k % 10 === 0 ? 180 : k % 5 === 0 ? 135 : 95, w = k % 10 ? 7 : 10; c.fillRect(X(k / 10) - w / 2, 0, w, L); if (k % 10 === 0) c.fillText(String(k / 10), X(k / 10), 330); } c.font = "700 90px " + FONT; c.fillText("cm", X(0.5), 460);
  });
  const sm = std("#c9d0d4", { metalness: 0.8, roughness: 0.35 }), face = std("#fff", { map: rt, metalness: 0.2, roughness: 0.42 }), ru = mesh(new THREE.BoxGeometry(11, 0.05, 1.375), [sm, sm, face, sm, sm, sm], g, 5, 0.025, 0.69); ru.receiveShadow = true;
  // key: ring bow, collar, shaft, bit with teeth; its flat end is the end of the length
  const k = new THREE.Group(), m = new THREE.MeshPhysicalMaterial({ color: "#d9a344", metalness: 0.45, roughness: 0.3, clearcoat: 0.5 }); k.position.set(0, 0.17, -0.62); g.add(k);
  const bow = mesh(new THREE.TorusGeometry(0.62, 0.13, 20, 72), m, k, 0.75, 0, 0); bow.rotation.x = Math.PI / 2; bow.scale.set(1, 0.86, 1);
  for (const s of [-1, 1]) { const t = mesh(new THREE.TorusGeometry(0.2, 0.07, 14, 40), m, k, 0.98, 0, s * 0.2); t.rotation.x = Math.PI / 2; }
  const pr = [[0.0, 1.32], [0.17, 1.34], [0.2, 1.42], [0.14, 1.5], [0.12, 1.56], [0.2, 1.64], [0.2, 1.74], [0.13, 1.8], [0.125, 2.0], [0.12, 5.9], [0.12, 6.22], [0.1, LEN], [0.0, LEN]], lg = new THREE.LatheGeometry(LP(pr), 40); lg.rotateZ(-Math.PI / 2); mesh(lg, m, k);
  const bit = new THREE.Shape(); [[4.75, 0], [4.75, 0.88], [5.0, 0.88], [5.0, 0.62], [5.14, 0.62], [5.14, 0.88], [5.42, 0.88], [5.42, 0.42], [5.54, 0.42], [5.54, 0.88], [5.8, 0.88], [5.8, 0]].forEach((p, i) => bit[i ? "lineTo" : "moveTo"](...p)); const bg = new THREE.ExtrudeGeometry(bit, { depth: 0.09, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3 }); bg.rotateX(-Math.PI / 2); bg.translate(0, -0.045, 0); mesh(bg, m, k);
  const line = mesh(new THREE.BoxGeometry(0.03, 0.012, 1.05), new THREE.MeshBasicMaterial({ color: "#e0251b" }), g, LEN, 0.06, 0.02); line.castShadow = false; K.line = line;
  // magnifying glass; what it shows is drawn to scale: `span` cm of the ruler across the glass
  const L = K.lens = new THREE.Group(); g.add(L); const RAD = 1.62, br = brass(); mesh(new THREE.TorusGeometry(RAD + 0.06, 0.13, 20, 90), br, L); const cv = document.createElement("canvas"); cv.width = cv.height = 1024; const cx = cv.getContext("2d"), ct = new THREE.CanvasTexture(cv); ct.colorSpace = THREE.SRGBColorSpace; ct.anisotropy = 8;
  const disc = new THREE.Mesh(new THREE.CircleGeometry(RAD + 0.02, 90), new THREE.MeshBasicMaterial({ map: ct, toneMapped: false })); L.add(disc);
  const dome = mesh(new THREE.SphereGeometry(RAD * 2.6, 60, 20, 0, 7, 0, Math.asin(1 / 2.6)), new THREE.MeshPhysicalMaterial({ color: "#fff", transparent: true, opacity: 0.07, roughness: 0.03, clearcoat: 1, depthWrite: false }), L, 0, 0, 0); dome.rotation.x = Math.PI / 2; dome.position.z = -RAD * 2.6 * Math.cos(Math.asin(1 / 2.6)) + 0.02; dome.castShadow = false; dome.renderOrder = 6;
  const h = new THREE.Group(); h.rotation.z = -Math.PI / 2 - 0.62; L.add(h); mesh(cyl(0.09, 0.09, 0.45, 24), br, h, 0, RAD + 0.34, 0); mesh(new THREE.LatheGeometry(new THREE.SplineCurve(LP([[0.001, 0], [0.17, 0.02], [0.2, 0.14], [0.15, 0.32], [0.19, 0.9], [0.24, 1.6], [0.2, 2.1], [0.001, 2.24]])).getPoints(50), 40), real("wood", "#5b2f1a", { roughness: 0.3, clearcoat: 0.7 }), h, 0, RAD + 0.52, 0);
  let last = "";
  K.view = (mid, span, hair, mark) => {
    const key = [mid.toFixed(6), span.toFixed(6), hair.toFixed(2), mark.toFixed(2)].join(); if (key === last) return; last = key; const c = cx, W = 1024, X = (v) => W / 2 + (v - mid) / span * W, Y = 430;
    c.fillStyle = "#6a4226"; c.fillRect(0, 0, W, Y); for (let k = 0; k < 40; k++) { c.fillStyle = k % 2 ? "rgba(30,12,0,.16)" : "rgba(255,190,120,.08)"; c.fillRect(0, (k * 53) % Y, W, 5 + (k * 7) % 9); }
    const e = X(LEN), l = c.createLinearGradient(0, 95, 0, Y - 30); l.addColorStop(0, "#7e541b"); l.addColorStop(0.3, "#ffe39a"); l.addColorStop(0.55, "#d79f3c"); l.addColorStop(1, "#6b4413"); c.fillStyle = "rgba(0,0,0,.35)"; c.fillRect(0, 120, e + 14, Y - 130); c.fillStyle = l; c.fillRect(0, 95, e, Y - 125);
    const s = c.createLinearGradient(0, Y, 0, W); s.addColorStop(0, "#dfe4e6"); s.addColorStop(0.4, "#f4f6f7"); s.addColorStop(1, "#c3cacd"); c.fillStyle = s; c.fillRect(0, Y, W, W - Y); c.fillStyle = "rgba(0,0,0,.3)"; c.fillRect(0, Y - 5, W, 5);
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#14181b";
    for (const [st, dp] of [[0.1, 1], [0.01, 2], [0.001, 3]]) { const px = st / span * W, a = clamp((px - 26) / 30); if (a <= 0) continue; const big = px > 420; for (let n = Math.ceil((mid - span) / st); n * st <= mid + span; n++) { if (dp > 1 && n % 10 === 0) continue; const x = X(n * st), five = n % 5 === 0; c.globalAlpha = a; const H = big ? 215 : px > 180 ? 180 : five ? 160 : 100, w = big ? 13 : five ? 9 : 6; c.fillRect(x - w / 2, Y, w, H); if (px > 180) { c.font = "800 " + (big ? 108 : 74) + "px " + FONT; c.fillText((n * st).toFixed(dp), x, Y + H + 74); } } } c.globalAlpha = 1;
    if (mark > 0) { const st = span > 0.1 ? 0.1 : 0.01, n = Math.floor(LEN / st) + 0.5, x = X(n * st); c.globalAlpha = mark; c.fillStyle = "#1666b0"; c.fillRect(x - 6, Y, 12, 185); c.font = "700 58px " + FONT; c.fillText("halfway", x, Y + 222); c.globalAlpha = 1; }
    if (hair > 0) { c.globalAlpha = hair; c.fillStyle = "#e0251b"; c.fillRect(e - 5, 60, 10, Y + 90); c.beginPath(); c.moveTo(e, Y + 190); c.lineTo(e - 24, Y + 140); c.lineTo(e + 24, Y + 140); c.fill(); c.globalAlpha = 1; } ct.needsUpdate = true;
  };
  return K;
}

// ------------------------------------------------------------------ brass combination lock with four number wheels
function buildLock(scene) {
  const K = { g: new THREE.Group(), w: [] }, g = K.g; scene.add(g); g.position.set(0, 1.35, 0); const br = brass("#cf9a38"), st = new THREE.MeshPhysicalMaterial({ color: "#dfe5e8", metalness: 0.9, roughness: 0.2 });
  for (const [y, h] of [[1.0, 0.7], [-0.98, 0.7]]) mesh(plate(5.7, h, 1.7, 0.22, 0.08), br, g, 0, y, -0.85); for (const x of [-2.6, 2.6]) mesh(plate(0.5, 2.5, 1.7, 0.12, 0.05), br, g, x, 0, -0.85); mesh(new THREE.BoxGeometry(5.2, 1.6, 0.3), std("#1c1712"), g, 0, 0, -0.7);
  const path = new THREE.CurvePath(), C = new THREE.CatmullRomCurve3([V(-1.7, 1.2, 0), V(-1.7, 2.0, 0), V(-1.45, 2.65, 0), V(-0.75, 3.05, 0), V(0, 3.13, 0), V(0.75, 3.05, 0), V(1.45, 2.65, 0), V(1.7, 2.0, 0), V(1.7, 1.2, 0)]); path.add(C); mesh(new THREE.TubeGeometry(C, 90, 0.23, 24), st, g);
  const rr = 0.8, w = 0.98, tex = canvasTex(256, 2560, (c, W, H) => { const l = c.createLinearGradient(0, 0, W, 0); l.addColorStop(0, "#b9b1a0"); l.addColorStop(0.12, "#f7f2e6"); l.addColorStop(0.88, "#f7f2e6"); l.addColorStop(1, "#b9b1a0"); c.fillStyle = l; c.fillRect(0, 0, W, H); c.fillStyle = "#1a2530"; c.font = "800 215px " + FONT; c.textAlign = "center"; c.textBaseline = "middle"; for (let d = 0; d < 10; d++) { const y = (0.5 + d / 10) * H; for (const o of [0, -H]) c.fillText(String(d), W / 2, y + o + 10); c.fillRect(0, ((0.55 + d / 10) % 1) * H - 3, W, 6); } });
  const wg = new THREE.PlaneGeometry(w, 2 * Math.PI, 1, 100), p = wg.attributes.position; for (let i = 0; i < p.count; i++) { const f = p.getY(i); p.setXYZ(i, p.getX(i), rr * Math.sin(f), rr * Math.cos(f)); } wg.computeVertexNormals(); const cap = new THREE.CircleGeometry(rr, 60); cap.rotateY(Math.PI / 2);
  K.x = [-1.72, -0.58, 0.58, 1.72]; const wm = new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.35, clearcoat: 0.6 });
  K.x.forEach((x) => { const o = new THREE.Group(); o.position.set(x, 0, 0.18); g.add(o); mesh(wg, wm, o); for (const s of [-1, 1]) { mesh(cap, std("#a79c86", { side: THREE.DoubleSide }), o, s * w / 2, 0, 0); const t = mesh(new THREE.TorusGeometry(rr, 0.035, 10, 70), br, o, s * w / 2, 0, 0); t.rotation.y = Math.PI / 2; } K.w.push(o); });
  const dt = mesh(sphere(0.12, 28, 20), new THREE.MeshPhysicalMaterial({ color: "#20272c", roughness: 0.25, clearcoat: 1 }), g, -1.15, -0.25, 1.0); dt.castShadow = false;
  const ring = (c) => { const m = mesh(new THREE.TorusGeometry(0.72, 0.055, 14, 60), std(c, { emissive: c, emissiveIntensity: 0.6 }), g, 0, 0, 1.12); m.castShadow = false; return m; }; K.ring = ring("#ff8a34");
  K.shut = mesh(plate(2.32, 1.5, 0.1, 0.1, 0.03), br, g, 0, 0, 1.03); const grip = new THREE.Group(); K.shut.add(grip); for (let k = -2; k <= 2; k++) mesh(new THREE.CapsuleGeometry(0.03, 0.7, 6, 12), brass("#a87525"), grip, k * 0.14, 0, 0.11);
  K.set = (d, closed, ringAt, ringP) => { d.forEach((v, i) => { K.w[i].rotation.x = -v * Math.PI / 5; }); K.shut.visible = closed > 0.001; K.shut.position.x = lerp(5.2, 1.15, closed); K.shut.position.z = 1.03; K.ring.visible = ringP > 0.02; K.ring.position.x = K.x[ringAt]; K.ring.scale.setScalar(lerp(1.5, 1, ringP)); };
  return K;
}

// ------------------------------------------------------------------ shop scales with oranges; the display is a real 7-segment one
function buildScales(scene, R) {
  const K = { g: new THREE.Group() }, g = K.g; scene.add(g); const steel = real("rzSteel", "#d3d9dc", { metalness: 0.7, roughness: 0.3 }), body = new THREE.MeshPhysicalMaterial({ color: "#e9ecee", roughness: 0.4, clearcoat: 0.4 }), dark = std("#23292e", { roughness: 0.5 });
  const side = new THREE.Shape(); [[-1.5, 0.12], [1.75, 0.12], [1.8, 0.3], [1.15, 1.0], [-1.45, 1.0], [-1.55, 0.9]].forEach((p, i) => side[i ? "lineTo" : "moveTo"](...p)); const bg = new THREE.ExtrudeGeometry(side, { depth: 4.2, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 4 }); bg.translate(0, 0, -2.1); bg.rotateY(-Math.PI / 2); mesh(bg, body, g);
  for (const x of [-1.8, 1.8]) for (const z of [-1.2, 1.4]) mesh(cyl(0.16, 0.18, 0.14, 20), dark, g, x, 0.07, z);
  const ang = Math.atan2(0.7, 0.65), F = new THREE.Group(); F.position.set(0, 0.67, 1.535); F.rotation.x = -(Math.PI / 2 - ang); g.add(F); const seg7 = { 0: "abcdef", 1: "bc", 2: "abged", 3: "abgcd", 6: "afgedc", 8: "abcdefg" };
  const lcd = canvasTex(1024, 320, (c) => { const l = c.createLinearGradient(0, 0, 0, 320); l.addColorStop(0, "#a9bd92"); l.addColorStop(1, "#c2d2a8"); c.fillStyle = l; c.fillRect(0, 0, 1024, 320); const S = { a: [20, 0, 90, 20], g: [20, 100, 90, 20], d: [20, 200, 90, 20], f: [0, 16, 20, 88], b: [110, 16, 20, 88], e: [0, 116, 20, 88], c: [110, 116, 20, 88] }; const dg = (x, n) => Object.entries(S).forEach(([k, r]) => { c.fillStyle = seg7[n].includes(k) ? "#141c12" : "rgba(20,28,18,.06)"; c.fillRect(x + r[0], 48 + r[1], r[2], r[3]); }); [90, 290, 460, 630].forEach((x, i) => dg(x, [1, 2, 8, 6][i])); c.fillStyle = "#141c12"; c.fillRect(244, 244, 26, 26); c.font = "800 110px " + FONT; c.textAlign = "left"; c.fillText("kg", 805, 262); });
  mesh(plate(2.5, 0.8, 0.06, 0.08, 0.02), dark, F, -0.45, 0, 0.03); const sc = mesh(new THREE.PlaneGeometry(2.28, 0.68), new THREE.MeshStandardMaterial({ map: lcd, roughness: 0.25, emissive: "#ffffff", emissiveMap: lcd, emissiveIntensity: 0.35 }), F, -0.45, 0, 0.1); sc.castShadow = false;
  for (let k = 0; k < 6; k++) { const b = mesh(plate(0.24, 0.2, 0.08, 0.05, 0.02), k === 5 ? std("#cf3b2b") : dark, F, 1.12 + (k % 3) * 0.32, 0.16 - Math.floor(k / 3) * 0.32, 0.04); b.castShadow = false; }
  mesh(cyl(0.5, 0.6, 0.2, 40), dark, g, 0, 1.1, -0.2); mesh(new THREE.LatheGeometry(new THREE.SplineCurve(LP([[0.01, 1.2], [1.2, 1.2], [1.65, 1.3], [1.95, 1.62], [2.05, 1.66], [2.04, 1.6], [1.72, 1.2], [1.2, 1.12], [0.01, 1.12]])).getPoints(60), 80), std("#cfd6da", { metalness: 0.75, roughness: 0.28, side: THREE.DoubleSide }), g, 0, 0, -0.2);
  const om = real("rzOrange", "#f08a17", { roughness: 0.42, clearcoat: 0.35 }), og = sphere(0.6, 56, 40), p = og.attributes.position; for (let i = 0; i < p.count; i++) { const v = V(p.getX(i), p.getY(i), p.getZ(i)), r = Math.hypot(v.x, v.z), k = 1 - 0.09 * Math.exp(-r * r * 40) - 0.05 * Math.abs(v.y / 0.6); p.setXYZ(i, v.x, v.y * k, v.z); } og.computeVertexNormals();
  const leaf = new THREE.Shape(); leaf.moveTo(0, 0); leaf.quadraticCurveTo(0.17, 0.2, 0, 0.62); leaf.quadraticCurveTo(-0.17, 0.2, 0, 0); const lg = new THREE.ShapeGeometry(leaf, 14), lp = lg.attributes.position; for (let i = 0; i < lp.count; i++) lp.setZ(i, 0.35 * lp.getX(i) * lp.getX(i) * 8 - 0.3 * lp.getY(i) * lp.getY(i)); lg.computeVertexNormals();
  [[-0.78, 1.8, 0.35, 0.3], [0.52, 1.8, 0.62, -0.5], [0.95, 1.8, -0.62, 0.7], [-0.35, 1.8, -0.98, 0.2], [0.12, 2.62, -0.1, -0.25]].forEach(([x, y, z, t], i) => { const o = new THREE.Group(); o.position.set(x, y, z - 0.2); o.rotation.set(0.45 * t + 0.35, i * 1.3, t); g.add(o); mesh(og, om, o); mesh(cyl(0.05, 0.075, 0.06, 5), std("#6e7f35", { roughness: 0.9 }), o, 0, 0.525, 0); if (i === 4 || i === 1) { const m = mesh(lg, std("#3c7a2c", { side: THREE.DoubleSide, roughness: 0.45 }), o, 0.03, 0.53, 0); m.rotation.set(0.9, 0.4, -0.7); } });
  return K;
}

const T1 = [6.0, 0.75, 0.0];
export default {
  id: "roundzoom", title: { en: "Rounding", vi: "Làm tròn số" },
  scenes: [
    { name: "Question", dur: 9, stack: true, en: "This key is 6.274 centimetres long. Round it to 1 decimal place.", vi: "Chìa khoá dài 6.274 cm. Làm tròn đến 1 chữ số thập phân thì được số nào?", caps: [[0.8, 9, "The key: 6.274 cm"], [4.4, 9, "Round to <b>1 decimal place</b>."]],
      cam: [[0, [1.6, 5.2, 7.4], [3.0, 0, 0.1]], [4.4, [3.2, 5.8, 6.6], [3.4, 0, 0.25]], [9, [4.4, 4.9, 5.3], [4.2, 0, 0.25]]] },
    { name: "Zoom in", dur: 14, stack: true, en: "Zoom in. Our number is between 6.2 and 6.3. Look at the halfway mark: which one is nearer?", vi: "Phóng to: 6.274 nằm giữa 6.2 và 6.3. Nó gần số nào hơn? Hãy nhìn vạch chính giữa.", caps: [[0.8, 7.6, "6.2 or 6.3?"], [7.6, 14, "It is past <b>halfway</b>."], [10.0, 14, "6.274 = <b>6.3</b> (1 d.p.)"]],
      cam: [[0, [4.6, 4.9, 5.2], [4.6, 0, 0.3]], [3.4, [5.5, 6.1, 6.3], T1], [14, [6.3, 6.0, 6.1], T1]] },
    { name: "Digit rule", dur: 13, stack: true, en: "Look at the digit just to the right. If it is 5 or more, the rounded digit goes up by 1.", vi: "Quy tắc: nhìn chữ số ngay bên phải. Từ 5 trở lên thì tăng chữ số cần làm tròn thêm 1.", caps: [[0.8, 13, "Digit on the <b>right</b>: 7"], [5.6, 13, "5 or more: 2 → <b>3</b>"]],
      cam: [[0, [-3.4, 2.6, 9.0], [0, 1.95, 0]], [4, [0.4, 2.2, 7.6], [0.1, 1.55, 0]], [13, [1.4, 2.2, 7.8], [0.1, 1.55, 0]]] },
    { name: "Two places", dur: 13, stack: true, en: "For 2 decimal places, the next digit is 4. That is less than 5, so keep 6.27.", vi: "Làm tròn đến 2 chữ số thập phân: chữ số bên phải là 4, nhỏ hơn 5, nên giữ nguyên 6.27.", caps: [[0.8, 13, "2 d.p.: next digit is <b>4</b>"], [8.6, 13, "Less than 5: <b>6.27</b>"]],
      cam: [[0, [6.3, 6.1, 6.4], T1], [13, [5.6, 6.0, 6.1], T1]] },
    { name: "At the shop", dur: 12, stack: true, en: "The scales show 1.286 kilograms. When we talk, we usually round it and say about 1.3 kilograms.", vi: "Cân chỉ 1.286 kg. Khi nói chuyện, ta thường làm tròn: khoảng 1.3 kg.", caps: [[0.8, 12, "The scales show 1.286 kg."], [5.6, 12, "That is about <b>1.3 kg</b>."]],
      cam: [[0, [-3.4, 4.0, 9.4], [0, 1.35, 0.3]], [5, [-1.2, 3.8, 8.4], [0, 1.4, 0.3]], [12, [0.8, 3.7, 8.1], [0, 1.4, 0.3]]] },
    { name: "Quiz", dur: 14, stack: true, cutAtAnswer: false, quiz: [4, 10], en: "Look only at the digit to the right of the tenths. Does the tenths digit change?", ans: "Right! It rounds to 7.3.", vi: "Chỉ nhìn chữ số ngay bên phải của chữ số cần làm tròn.", caps: [[0.6, 10, "Round <b>7.348</b> to 1 decimal place."], [10.5, 14, "4 is less than 5: <b class='big'>7.3</b>"]],
      cam: [[0, [-1.2, 2.2, 8.2], [0, 1.6, 0]], [14, [1.0, 2.2, 7.8], [0, 1.6, 0]]] }
  ],
  async build(S) {
    const { scene } = S, R = rng(17), D = buildDesk(scene, R), K = buildLock(scene), G = buildScales(scene, R), bg = studio("#5b6f78", "#2b3a43", "#11191e"); scene.add(bench(26, 11, "#7d5031")); scene.background = bg;
    return function frame(k, t) {
      const key = k === 0 || k === 1 || k === 3, lock = k === 2 || k === 5; D.g.visible = key; K.g.visible = lock; G.g.visible = k === 4; D.g.position.x = 0;
      S.key.position.set(key ? 3 : 4, 9, key ? 5 : 8); S.key.target.position.set(key ? 4 : 0, 0, 0); S.key.target.updateMatrixWorld(); S.key.intensity = 2.5; S.rim.intensity = 1.0; S.hemi.intensity = 0.55; S.fill.intensity = 0.7;
      if (key) {
        D.lens.visible = k !== 0; const q = k === 1 ? seg(t, 0.8, 3.2) : 1; D.lens.position.set(lerp(9.6, 6.05, q), lerp(2.6, 1.5, q), lerp(1.8, 0.35, q)); D.lens.rotation.set(-0.86, 0, 0); D.line.visible = true;
        if (k === 1) D.view(lerp(6.274, 6.25, seg(t, 3, 5)), Math.exp(lerp(Math.log(1.6), Math.log(0.178), seg(t, 2.6, 5.4))), 1, seg(t, 6.0, 7.0));
        else D.view(6.25 + 0.025 * seg(t, 1.6, 3.4), Math.exp(lerp(Math.log(0.178), Math.log(0.0178), seg(t, 2.0, 5.4))), 1, seg(t, 6.0, 7.0));
        return;
      }
      if (k === 2) K.set([6, 2 + seg(t, 6.4, 8.0), 7, 4], seg(t, 8.8, 10.6), 2, seg(t, 2.2, 3.4) * (1 - seg(t, 8.4, 9.0)));
      else if (k === 5) K.set([7, 3, 4, 8], seg(t, 11.2, 12.8), 2, seg(t, 10.2, 10.8) * (1 - seg(t, 10.9, 11.4)));
    };
  }
};
