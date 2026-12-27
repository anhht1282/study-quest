// Film "Multiplying and dividing by powers of 10" - Mathematics 7, section 3.1 (placevalue).
import { THREE, V, lerp, seg, lin, rng, real, mesh, sphere, cyl, std, studio, bench, LOOKS } from "./core.js";

LOOKS.pvPaper = `float s = vn(vec3(q.x * 1.5, q.y * 420., q.z * 1.5)); hgt = .0015 * s; tint = vec3(.80 + .26 * s);`;
LOOKS.pvIvory = `float n = fbm(vec3(q.x * 14., q.y * 1.5, q.z * 9.)); hgt = .002 * n; tint = mix(vec3(.93, .89, .80), vec3(1.05, 1.03, 1.), n * 1.4);`;
const FONT = "'Segoe UI', Arial, sans-serif";
const canvasTex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
function label(text, h, color = "#1b1b1b", bg) {
  const m0 = document.createElement("canvas").getContext("2d"); m0.font = "700 150px " + FONT; const w = Math.ceil(m0.measureText(text).width) + 64, t = canvasTex(w, 200, (g) => { if (bg) { g.fillStyle = bg; g.beginPath(); g.roundRect(2, 2, w - 4, 196, 30); g.fill(); } g.font = "700 150px " + FONT; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = color; g.fillText(text, w / 2, 108); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(h * w / 200, h), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.receiveShadow = true; return m;
}
function plate(w, h, d, r, bev = 0.03) {
  const s = new THREE.Shape(), a = w / 2 - bev, b = h / 2 - bev; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * bev, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelSegments: 4, curveSegments: 10 }); g.translate(0, 0, bev); return g;
}

// ------------------------------------------------------------------ wooden place value rack: columns 1000 ... 0.0001, brass decimal point
const COL = (c) => (c - 3.5) * 1.04, TY = 1.02;
function buildRack(scene) {
  const K = { g: new THREE.Group(), tiles: {} }, g = K.g; scene.add(g); g.position.set(0, 0, 0); const R = new THREE.Group(); R.rotation.x = -0.14; g.add(R);
  const walnut = real("wood", "#7a4a2c", { roughness: 0.72 }), brass = new THREE.MeshPhysicalMaterial({ color: "#d9a53c", metalness: 0.75, roughness: 0.28, clearcoat: 0.5 });
  mesh(plate(8.9, 2.75, 0.22, 0.2, 0.05), walnut, R, 0, 1.45, -0.32);
  for (const [y, h] of [[0.3, 0.34], [1.78, 0.16]]) mesh(plate(8.7, h, 0.42, 0.05, 0.03), walnut, R, 0, y, -0.12);
  const foot = mesh(plate(9.1, 1.5, 0.2, 0.1, 0.04), walnut, g, 0, 0, -0.35); foot.rotation.x = -Math.PI / 2; foot.position.set(0, 0, 0.1);
  ["1000", "100", "10", "1", "0.1", "0.01", "0.001", "0.0001"].forEach((s, c) => {
    const col = c < 4 ? "#235f8f" : "#9c4a17"; mesh(plate(0.98, 0.5, 0.05, 0.06, 0.012), new THREE.MeshPhysicalMaterial({ color: "#f3eddc", roughness: 0.35, clearcoat: 0.5 }), R, COL(c), 2.26, -0.1); const l = label(s, s.length > 5 ? 0.24 : 0.31, col); l.position.set(COL(c), 2.255, -0.045); R.add(l);
    if (c) mesh(new THREE.BoxGeometry(0.02, 1.35, 0.04), std("#3c2415"), R, COL(c - 0.5), 1.1, -0.1);
  });
  const dot = mesh(sphere(0.115, 32, 24), brass, R, 0, 0.42, 0.4); dot.scale.z = 0.7; mesh(cyl(0.1, 0.1, 0.35, 24), brass, R, 0, 0.42, 0.22).rotation.x = Math.PI / 2;
  const tg = plate(0.88, 1.12, 0.2, 0.12, 0.045);
  [["4", "4"], ["6", "6"], ["2", "2"], ["3", "3"], ["6b", "6"], ["0a", "0"], ["0b", "0"], ["0c", "0"]].forEach(([id, d]) => { const o = new THREE.Group(); R.add(o); mesh(tg, real("pvIvory", "#f2e8cf", { roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.2 }), o, 0, 0, 0); const l = label(d, 1.12, d === "0" ? "#c4481a" : "#1d2f42"); l.position.set(0, -0.0, 0.203); o.add(l); K.tiles[id] = o; });
  K.hide = () => Object.values(K.tiles).forEach((o) => { o.visible = false; });
  K.put = (id, c, up = 0) => { const o = K.tiles[id]; o.visible = up < 3.4; o.position.set(COL(c), TY + up, -0.08 + Math.min(0.5, up)); o.rotation.z = 0.05 * Math.min(1, up); };
  // chalk-blue hop arcs over the plates: one for every factor of 10
  K.arcs = []; for (let k = 0; k < 3; k++) { const a = mesh(new THREE.TorusGeometry(0.52, 0.04, 12, 40, Math.PI), std("#ffd43b", { emissive: "#ffc21a", emissiveIntensity: 0.55 }), R); a.scale.y = 0.62; a.castShadow = false; const n = label(k < 3 ? "×10" : "", 0.36, "#ffd43b"), n2 = label("÷10", 0.36, "#ffd43b"); R.add(n, n2); K.arcs.push([a, n, n2]); }
  K.arc = (c0, dir, p) => K.arcs.forEach(([a, n, n2], k) => { const on = p > k + 0.5; a.visible = on; n.visible = on && dir < 0; n2.visible = on && dir > 0; const x = COL(c0 + dir * (k + 0.5)); a.position.set(x, 2.86, -0.1); n.position.set(x, 3.4, -0.1); n2.position.copy(n.position); });
  return K;
}
/** p counts whole steps with a rest after each one */
const steps = (t, a, each, n) => { let s = 0; for (let k = 0; k < n; k++) s += seg(t, a + k * each, a + k * each + each * 0.72); return s; };

// ------------------------------------------------------------------ paper, A6 (105 mm x 148 mm); 1 mm = 0.025, so 1000 sheets = 100 mm = 2.5
function buildPaper(scene) {
  const K = { g: new THREE.Group(), st: [] }, g = K.g, R = rng(9), pap = real("pvPaper", "#fbfaf6", { roughness: 0.85 }); scene.add(g);
  const stack = (n, slabs, x) => { const o = new THREE.Group(), H = n * 0.0025, h = H / slabs; g.add(o); o.position.set(x, 0, 0); for (let k = 0; k < slabs; k++) { const m = mesh(new THREE.BoxGeometry(2.62, h, 1.9), pap, o, (R() - 0.5) * 0.035, h * (k + 0.5), (R() - 0.5) * 0.035); m.rotation.y = (R() - 0.5) * 0.012; } const s = curl(); s.position.set(0, H, 0); o.add(s); K.st.push(o); return o; };
  const curl = () => { const G = new THREE.PlaneGeometry(2.62, 1.9, 40, 24); G.rotateX(-Math.PI / 2); const p = G.attributes.position; for (let i = 0; i < p.count; i++) { const d = Math.max(0, (p.getX(i) / 1.31 + p.getZ(i) / 0.95) - 1.05); p.setY(i, 0.006 + 0.15 * d * d); } G.computeVertexNormals(); return mesh(G, std("#fbfaf6", { side: THREE.DoubleSide, roughness: 0.9 })); };
  K.one = curl(); g.add(K.one); stack(10, 1, -3.35); stack(100, 4, 0); stack(1000, 24, 3.35); K.big = stack(1000, 24, 0);
  // pencil
  const P = K.pencil = new THREE.Group(); g.add(P); const hex = cyl(0.09, 0.09, 3.6, 6); hex.rotateZ(Math.PI / 2); mesh(hex, new THREE.MeshPhysicalMaterial({ color: "#e4a11b", roughness: 0.35, clearcoat: 0.7, flatShading: true }), P); const con = new THREE.ConeGeometry(0.088, 0.36, 24); con.rotateZ(Math.PI / 2); mesh(con, real("wood", "#e3bd8a"), P, -1.98, 0, 0); const tip = new THREE.ConeGeometry(0.03, 0.122, 16); tip.rotateZ(Math.PI / 2); mesh(tip, std("#2b2b2e", { roughness: 0.4 }), P, -2.1, 0, 0); const f = cyl(0.095, 0.095, 0.26, 24); f.rotateZ(Math.PI / 2); mesh(f, std("#b9bfc4", { metalness: 0.9, roughness: 0.3 }), P, 1.9, 0, 0); const e = new THREE.CapsuleGeometry(0.085, 0.12, 8, 24); e.rotateZ(Math.PI / 2); mesh(e, std("#d98a8a", { roughness: 0.9 }), P, 2.06, 0, 0);
  // steel ruler, zero at the bench, standing in a wooden foot
  const rt = canvasTex(256, 2048, (c) => { const l = c.createLinearGradient(0, 0, 256, 0); l.addColorStop(0, "#c3c9cd"); l.addColorStop(0.5, "#e9edef"); l.addColorStop(1, "#bcc3c8"); c.fillStyle = l; c.fillRect(0, 0, 256, 2048); for (let k = 0; k < 900; k++) { c.fillStyle = k % 2 ? "rgba(255,255,255,.16)" : "rgba(0,0,0,.05)"; c.fillRect(R() * 256, 0, 1, 2048); } const mm = 2048 / 110; c.fillStyle = "#15191c"; c.font = "700 74px " + FONT; c.textAlign = "center"; c.textBaseline = "middle"; for (let k = 0; k <= 110; k++) { const y = 2048 - k * mm, L = k % 10 === 0 ? 96 : k % 5 === 0 ? 68 : 44; c.fillRect(0, y - (k % 10 ? 2 : 3), L, k % 10 ? 4 : 6); if (k % 10 === 0 && k && k < 110) c.fillText(String(k), 176, y); } });
  const ru = K.ruler = new THREE.Group(); g.add(ru); ru.position.set(1.82, 0, 0.7); const sm = std("#c9d0d4", { metalness: 0.8, roughness: 0.35 }), face = std("#fff", { map: rt, metalness: 0.25, roughness: 0.4 }); mesh(new THREE.BoxGeometry(0.62, 2.75, 0.035), [sm, sm, sm, sm, face, sm], ru, 0, 1.375, 0); mesh(plate(1.0, 0.5, 0.22, 0.06, 0.03), real("wood", "#8d5a34", { roughness: 0.5 }), ru, 0.1, 0.25, -0.26);
  const mmL = label("mm", 0.17, "#15191c"); mmL.position.set(0.12, 2.655, 0.02); ru.add(mmL);
  K.tag = [["10¹ = 10", -3.35], ["10² = 100", 0], ["10³ = 1000", 3.35]].map(([s, x]) => { const o = label(s, 0.52, "#1d2f42", "#f3eddc"); o.position.set(x, 0.12, 1.65); o.rotation.x = -0.95; g.add(o); return o; }); return K;
}

export default {
  id: "placevalue", title: { en: "Multiplying and dividing by powers of 10", vi: "Nhân và chia với luỹ thừa của 10" },
  scenes: [
    { name: "Question", dur: 9, stack: true, en: "One sheet is about 0.1 millimetres thick. How thick are 10 cubed sheets?", vi: "Một tờ giấy dày khoảng 0.1 mm. Vậy 10³ tờ dày bao nhiêu?", caps: [[0.8, 9, "One sheet: 0.1 mm thick"], [4.0, 9, "How thick are <b>10³</b> sheets?"]],
      cam: [[0, [2.6, 3.6, 6.8], [0.1, 0, 0.2]], [9, [1.4, 1.9, 5.2], [0.2, 0, 0.15]]] },
    { name: "Powers of 10", dur: 12, stack: true, en: "The index tells you how many tens to multiply together. So 10 cubed is 10 times 10 times 10, which is 1000.", vi: "Số mũ (index) cho biết nhân mấy số 10 với nhau: 10³ = 10 × 10 × 10 = 1000.", caps: [[0.8, 12, "<b>10³</b> = 10 × 10 × 10 = 1000"], [6.4, 12, "3 is the <b>index</b>."]],
      cam: [[0, [-3.2, 2.2, 5.6], [-3.0, 0.2, 0.2]], [4, [0, 3.0, 9.0], [-0.6, 0.55, 0]], [8, [0.6, 3.0, 11.0], [0, 0.6, 0]], [12, [1.2, 2.9, 10.6], [0.1, 0.6, 0]]] },
    { name: "Multiply", dur: 14, stack: true, en: "When you multiply by 10 cubed, each digit moves 3 columns left. Put 0 in the empty place.", vi: "Nhân với 10³: mỗi chữ số dời sang trái 3 cột. Chỗ trống điền số 0.", caps: [[0.8, 14, "× 10³: digits move 3 places <b>left</b>."], [10.6, 14, "4.62 × 10³ = <b>4620</b>"]],
      cam: [[0, [1.6, 2.6, 9.4], [0.1, 1.15, 0]], [3, [0.8, 2.4, 9.6], [0, 1.2, 0]], [14, [-0.9, 2.3, 9.5], [0, 1.2, 0]]] },
    { name: "Divide", dur: 13, stack: true, en: "When you divide by 10 squared, each digit moves 2 columns right. Put 0 in the empty places.", vi: "Chia cho 10²: mỗi chữ số dời sang phải 2 cột. Chỗ trống điền số 0.", caps: [[0.8, 13, "÷ 10²: digits move 2 places <b>right</b>."], [9.6, 13, "4.62 ÷ 10² = <b>0.0462</b>"]],
      cam: [[0, [-0.9, 2.3, 9.5], [0, 1.2, 0]], [13, [1.0, 2.4, 9.5], [0, 1.2, 0]]] },
    { name: "Paper", dur: 11, stack: true, en: "Now 1000 sheets: multiply 0.1 millimetres by 10 cubed. Read the height on the ruler.", vi: "1000 tờ giấy: 0.1 mm × 10³. Đọc chiều cao trên thước.", caps: [[0.8, 11, "1000 sheets of 0.1 mm"], [5.2, 11, "0.1 × 10³ = <b>100</b> mm"]],
      cam: [[0, [1.6, 2.6, 8.6], [0.5, 1.1, 0]], [4.6, [2.3, 2.6, 6.6], [0.8, 1.25, 0.3]], [11, [2.7, 2.7, 5.9], [1.0, 1.35, 0.4]]] },
    { name: "Quiz", dur: 14, stack: true, cutAtAnswer: false, quiz: [4, 10], en: "Which way do the digits move, and how many columns?", ans: "Right! The answer is 360.", vi: "Các chữ số dời sang phía nào, mấy cột?", caps: [[0.6, 10, "<b>0.36 × 10³ = ?</b>"], [2.4, 10, "Which way do the digits move?"], [10.5, 14, "<b class='big'>360</b>"]],
      cam: [[0, [1.0, 2.4, 9.8], [0, 1.2, 0]], [14, [-0.8, 2.3, 9.5], [0, 1.2, 0]]] }
  ],
  async build(S) {
    const { scene } = S, K = buildRack(scene), P = buildPaper(scene), bg = studio("#4d6a74", "#263b45", "#0f1a20"); scene.add(bench(22, 10, "#8a5c3a")); scene.background = bg;
    return function frame(k, t) {
      const pap = k === 0 || k === 1 || k === 4; P.g.visible = pap; K.g.visible = !pap; S.key.intensity = pap ? 2.2 : 2.6; S.key.position.set(pap ? -4 : 3.5, 8, pap ? 6 : 9); S.rim.intensity = pap ? 0.7 : 1.4; S.hemi.intensity = 0.5; S.fill.intensity = 0.7;
      if (pap) {
        P.one.visible = k === 0; P.pencil.visible = k !== 1; P.pencil.position.set(k ? -0.6 : 0.1, 0.085, k ? 2.0 : 1.45); P.pencil.rotation.set(Math.PI / 6, k ? 0.12 : 0.1, 0); P.big.visible = P.ruler.visible = k === 4;
        P.st.slice(0, 3).forEach((o, i) => { const q = seg(t, 0.2 + i * 2.6, 1.8 + i * 2.6); o.visible = k === 1 && (i === 0 || q > 0.001); o.position.y = i ? 3.6 * (1 - q) : 0; P.tag[i].visible = k === 1 && t > 1.0 + i * 2.6; }); return;
      }
      K.hide(); let p = 0, dir = -1, c0 = 3;
      if (k === 2) { p = steps(t, 2.6, 1.7, 3); ["4", "6", "2"].forEach((d, i) => K.put(d, 3 + i - p)); K.put("0a", 3, 3.5 * (1 - seg(t, 8.6, 10.2))); }
      else if (k === 3) { dir = 1; p = steps(t, 2.6, 1.9, 2); ["4", "6", "2"].forEach((d, i) => K.put(d, 3 + i + p)); K.put("0b", 4, 3.5 * (1 - seg(t, 7.0, 8.4))); K.put("0a", 3, 3.5 * (1 - seg(t, 7.7, 9.1))); }
      else { p = steps(t, 10.4, 0.7, 3); K.put("0a", 3, 3.5 * seg(t, 10.05, 10.7)); K.put("3", 4 - p); K.put("6b", 5 - p); K.put("0b", 3, 3.5 * (1 - seg(t, 12.2, 12.9))); }
      K.arc(c0, dir, p);
      if (k === 5) K.arc(4, -1, p);
    };
  }
};
