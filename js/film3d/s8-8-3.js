// Film "Why does iron rust but gold stay shiny?" - Science 8, topic 8.3 Reactions of metals with oxygen:
// sodium goes dull at once, iron rusts slowly in damp air, gold is inert; metal + oxygen -> metal oxide; paint keeps oxygen out.
import { THREE, V, clamp, lerp, seg, lin, rng, real, LOOKS, mesh, sphere, cyl, std, studio, backdrop, bench, vessel, glass, UP } from "./core.js";
import { lathe, tube } from "./lab-metalacid.js";
import { pointer, canvasTex } from "./s8-5-1.js";

LOOKS.s883Rust = "float n = fbm(q * 2.6), f = fbm(q * 9.), s = vn(q * 48.); float rM = smoothstep(-.02, .09, uRu * 1.02 - (.55 * n + .45 * f)); hgt = .0006 * s + rM * (.022 * f + .009 * s); tint = mix(vec3(.92 + .16 * n), 1.5 * mix(vec3(.085, .026, .014), vec3(.46, .135, .034), clamp(f * 2.4 - .75 + .5 * (s - .5), 0., 1.)), rM);";
LOOKS.s883Dull = "float n = fbm(q * 3.), l = vn(vec3(q.x * 20., q.y * 5., q.z * 60.)), f = vn(q * 30.); float rM = smoothstep(0., .3, uRu * 1.15 - .8 * n - .02); hgt = .0012 * l + rM * .006 * f; tint = mix(vec3(1.02 + .05 * l), vec3(.27, .265, .25) * (.8 + .4 * f), rM);";
LOOKS.s883Crust = "float n = fbm(q * 4.), f = vn(q * 26.); hgt = .03 * n + .008 * f; tint = mix(vec3(.62, .60, .56), vec3(1.25, 1.22, 1.15), smoothstep(.35, .62, n)) * (.88 + .2 * f);";
LOOKS.s883Stone = "float n = fbm(q * 1.4), f = vn(q * 40.); hgt = .012 * n + .003 * f; tint = vec3(.62 + .5 * n + .12 * f);";
const M4 = new THREE.Matrix4(), QI = new THREE.Quaternion(), A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3();
/** metal that changes: m.amount(0..1). look Rust: iron to rust; look Dull: shiny to dull oxide */
function changing(look, color, o = {}) {
  const m = real(look, color, Object.assign({ metalness: 0.95, roughness: 0.26 }, o)), ru = { value: 0 }, base = m.onBeforeCompile;
  m.onBeforeCompile = (s) => { base(s); s.uniforms.uRu = ru; s.fragmentShader = "uniform float uRu;\n" + s.fragmentShader.replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, .93, rM);").replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\n metalnessFactor = mix(metalnessFactor, .06, rM);").replace("#include <emissivemap_fragment>", look === "s883Dull" ? "#include <emissivemap_fragment>\n { float w = .5 + .5 * sin(q.y * 4.2 + q.z * 2.4 - vViewPosition.x * 1.6 + .25 * l + .6); totalEmissiveRadiance += (1. - rM) * vec3(.80, .86, .92) * (.10 + .75 * w * w * w); }" : "#include <emissivemap_fragment>"); };   // the bright bands stand for reflections of the room
  m.customProgramCacheKey = () => "s883-" + look; m.amount = (v) => { ru.value = v; }; return m;
}

// ------------------------------------------------------------------ padlocks
function padlock(parent, mat, dark) {
  const g = new THREE.Group(); parent.add(g); const sh = new THREE.Shape(), w = 0.78, h = 0.66, r = 0.2; sh.moveTo(-w + r, -h); sh.lineTo(w - r, -h); sh.quadraticCurveTo(w, -h, w, -h + r); sh.lineTo(w, h - r * 0.6); sh.quadraticCurveTo(w, h, w - r * 0.6, h); sh.lineTo(-w + r * 0.6, h); sh.quadraticCurveTo(-w, h, -w, h - r * 0.6); sh.lineTo(-w, -h + r); sh.quadraticCurveTo(-w, -h, -w + r, -h);
  mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.38, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.08, bevelSegments: 6, curveSegments: 16 }), mat, g, 0, 0, 0.08);
  tube([[-0.48, 0.5, 0.27], [-0.48, 1.0, 0.27], [-0.45, 1.28, 0.27], [-0.26, 1.52, 0.27], [0, 1.6, 0.27], [0.26, 1.52, 0.27], [0.45, 1.28, 0.27], [0.48, 1.0, 0.27], [0.48, 0.5, 0.27]], 0.125, mat, g, 90, 20); for (const s of [-1, 1]) { const c = mesh(cyl(0.18, 0.2, 0.09, 32), mat, g, s * 0.48, 0.76, 0.27); c.castShadow = false; }
  const ring = mesh(new THREE.TorusGeometry(0.2, 0.035, 12, 48), mat, g, 0, -0.12, 0.545); ring.castShadow = false; const d = mesh(new THREE.CircleGeometry(0.085, 32), dark, g, 0, -0.06, 0.549), e = mesh(new THREE.PlaneGeometry(0.07, 0.2), dark, g, 0, -0.18, 0.549); d.castShadow = e.castShadow = false;
  for (const x of [-0.58, 0.58]) for (const y of [-0.46, 0.46]) mesh(sphere(0.06, 20, 14), mat, g, x, y, 0.53).scale.z = 0.5; return g;
}
function key(parent, mat) { const g = new THREE.Group(); parent.add(g); const r = mesh(new THREE.TorusGeometry(0.24, 0.055, 14, 48), mat, g, -0.24, 0, 0); r.scale.y = 1.2; const s = mesh(cyl(0.055, 0.055, 1.0, 20), mat, g, 0.48, 0, 0); s.rotation.z = Math.PI / 2; mesh(cyl(0.085, 0.085, 0.07, 24), mat, g, 0.06, 0, 0).rotation.z = Math.PI / 2; for (const [x, h] of [[0.74, 0.24], [0.9, 0.3]]) mesh(new THREE.BoxGeometry(0.09, h, 0.05), mat, g, x, -h / 2, 0); return g; }

// ------------------------------------------------------------------ sodium cut with a knife
const SH = 1.15, SD = 1.25;
function chunk(x0, x1, cut, crust, face) {   // cut: +1 the right end is the cut face, -1 the left end
  const w = x1 - x0, G = new THREE.BoxGeometry(w, SH, SD, Math.max(4, Math.round(w * 26)), 28, 30), p = G.attributes.position, r = 0.13; for (let i = 0; i < p.count; i++) {
    A.set(p.getX(i) + (x0 + x1) / 2, p.getY(i) + SH / 2, p.getZ(i)); const lo = cut > 0 ? x0 + r : -9, hi = cut < 0 ? x1 - Math.min(r, w * 0.4) : 9; B.set(clampTo(A.x, lo, hi), clampTo(A.y, r, SH - r), clampTo(A.z, -SD / 2 + r, SD / 2 - r)); C.subVectors(A, B); const d = C.length(); if (d > 1e-5) { C.multiplyScalar(r / Math.max(d, r) * 1); C.setLength(Math.min(d, r)); A.copy(B).add(C); }
    const k = 0.035 * Math.sin(A.y * 5 + A.x * 3) + 0.03 * Math.sin(A.z * 6 - A.x * 4 + 1); A.y += A.y > 0.1 ? k * 0.7 : 0; A.z += Math.sign(A.z) * 0.6 * k * Math.min(1, Math.abs(A.z) * 2); p.setXYZ(i, A.x, A.y, A.z); }
  G.computeVertexNormals(); const m = [crust, crust, crust, crust, crust, crust]; m[cut > 0 ? 0 : 1] = face; return new THREE.Mesh(G, m);
}
const clampTo = (x, a, b) => Math.min(b, Math.max(a, x));
function sodium(parent) {
  const g = new THREE.Group(); parent.add(g); const crust = real("s883Crust", "#99968c", { roughness: 0.92 }), face = changing("s883Dull", "#f2f3f5", { roughness: 0.27, metalness: 0.9 }), dish = vessel([[1.86, 0.02], [1.92, 0.06], [1.95, 0.34]], { wall: 0.045 }); g.add(dish.g); const big = chunk(-1.25, 0, 1, crust, face), sl = new THREE.Group(), slice = chunk(0, 0.3, -1, crust, face); g.add(big, sl); sl.add(slice); for (const o of [big, slice]) o.castShadow = o.receiveShadow = true; big.position.y = 0.03; sl.position.set(0.3, 0.03, 0); slice.position.x = -0.3;
  return { g, face, big, /** f: 0 upright .. 1 lying flat */ fall(f) { sl.rotation.z = -Math.PI / 2 * f; sl.position.x = 0.3 + 0.1 * f; } };
}
function scalpel(parent) {   // edge along +z from the origin, handle goes on along +z
  const g = new THREE.Group(); parent.add(g); const st = std("#d5dadd", { metalness: 0.6, roughness: 0.25 }), sh = new THREE.Shape(); sh.moveTo(0, 0.05); sh.quadraticCurveTo(0.12, -0.02, 0.4, -0.02); sh.lineTo(1.9, 0); sh.lineTo(1.9, 0.34); sh.lineTo(0.7, 0.34); sh.quadraticCurveTo(0.25, 0.3, 0, 0.05); const b = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.006, bevelSegments: 2 }), st, g); b.rotation.y = -Math.PI / 2;
  const h = mesh(new THREE.CapsuleGeometry(0.17, 5.5, 8, 24), std("#262b30", { roughness: 0.55 }), g, 0, 0.17, 4.75); h.rotation.x = Math.PI / 2; h.scale.set(0.6, 1, 1.05); mesh(new THREE.BoxGeometry(0.1, 0.36, 0.3), st, g, 0, 0.17, 1.95); return g;
}

// ------------------------------------------------------------------ atoms: oxygen lands on a metal and joins it
function surface(scene) {
  const g = new THREE.Group(); scene.add(g); const NX = 15, NZ = 9, metal = new THREE.MeshPhysicalMaterial({ color: "#aeb6bd", metalness: 0.7, roughness: 0.32, clearcoat: 0.4 }), red = new THREE.MeshPhysicalMaterial({ color: "#d8301f", roughness: 0.28, clearcoat: 0.7 }), I = new THREE.InstancedMesh(sphere(0.5, 28, 20), metal, NX * NZ * 2); I.castShadow = I.receiveShadow = true; I.frustumCulled = false; g.add(I);
  const R = rng(21), hol = []; for (let j = 0; j < NZ - 1; j++) for (let i = 0; i < NX - 1; i++) if (i % 2 === 0) hol.push([i, j]); const pairs = hol.map(([i, j]) => ({ a: V(i - NX / 2 + 1, 0.42, (j - NZ / 2 + 1) * 1.0), b: V(i + 1 - NX / 2 + 1, 0.42, (j - NZ / 2 + 1) * 1.0), t: -0.8 + R() * 8.2, w: R() * 6.28, s: (R() - 0.5) * 3, h: R() })); const O = new THREE.InstancedMesh(sphere(0.33, 26, 18), red, pairs.length * 2); O.castShadow = true; O.frustumCulled = false; g.add(O);
  return { g, set(t, time) { let k = 0; for (let l = 0; l < 2; l++) for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { M4.makeTranslation(i - NX / 2 + 0.5, -l * 0.98, j - NZ / 2 + 0.5); I.setMatrixAt(k++, M4); } I.instanceMatrix.needsUpdate = true;
    pairs.forEach((p, n) => { const u = clamp((t - p.t) / 2.6), e = u * u * (3 - 2 * u), split = seg(u, 0.78, 1), mid = C.copy(p.a).lerp(p.b, 0.5); mid.y += (1 - e) * (4.4 + p.h); mid.x += (1 - e) * p.s + (1 - e) * 0.2 * Math.sin(time * 1.1 + p.w); const an = p.w + time * 0.6; A.set(Math.cos(an), 0.5 * Math.sin(an * 0.7), Math.sin(an)).normalize().multiplyScalar(0.25); for (const s of [0, 1]) { B.copy(mid).addScaledVector(A, s ? 1 : -1).lerp(s ? p.b : p.a, split); M4.makeTranslation(B.x, B.y, B.z); O.setMatrixAt(2 * n + s, M4); } }); O.instanceMatrix.needsUpdate = true; } };
}

// ------------------------------------------------------------------ nails and a gold ring in damp air
function nail(parent, mat) { const g = new THREE.Group(); parent.add(g); lathe([[0.001, 0], [0.02, 0.05], [0.085, 0.3], [0.09, 0.36], [0.09, 2.5], [0.235, 2.53], [0.245, 2.57], [0.235, 2.62], [0.001, 2.64]], mat, g, 36); for (let k = 0; k < 6; k++) mesh(new THREE.TorusGeometry(0.089, 0.01, 8, 28), mat, g, 0, 2.2 + k * 0.045, 0).rotation.x = Math.PI / 2; return g; }
function damp(scene, iron, hq) {
  const g = new THREE.Group(); scene.add(g); const slab = mesh(new THREE.BoxGeometry(16, 0.3, 9), real("s883Stone", "#6d757a", { roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.25 }), g, 0, -0.15, 0); slab.castShadow = false; const N = [[-3.1, 0.1, 0.75, 0.35], [-3.0, 0.1, -0.35, -0.12], [-2.6, 0.27, 0.1, -0.75]].map(([x, y, z, r]) => { const n = nail(g, iron); n.position.set(x, y, z); n.rotation.set(0, r, -Math.PI / 2, "YXZ"); return n; }); N[2].rotation.z = -Math.PI / 2 + 0.05;
  const pr = []; for (let k = 0; k <= 40; k++) { const a = k / 40 * 6.2832; pr.push([0.78 + 0.07 * Math.cos(a), 0.17 + 0.17 * Math.sin(a)]); } const ring = lathe(pr, new THREE.MeshPhysicalMaterial({ color: "#f3ad25", metalness: 1, roughness: 0.16, clearcoat: 0.3, emissive: "#f3ad25", emissiveIntensity: 0.12 }), g, 140); ring.position.set(1.95, 0, 0.35);
  const R = rng(15), n = hq ? 240 : 120, D = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 18, 10, 0, 6.2832, 0, Math.PI / 2), glass("#eaf6ff", 2.6), n); D.castShadow = false; D.renderOrder = 4; for (let k = 0; k < n; k++) { const s = 0.025 + 0.07 * R() * R(); M4.compose(A.set((R() - 0.5) * 9, 0.002, (R() - 0.5) * 5.5), QI, B.set(s * (0.8 + 0.5 * R()), s * 0.55, s)); D.setMatrixAt(k, M4); } g.add(D);
  // desk calendar that counts the months
  const cal = new THREE.Group(); g.add(cal); cal.position.set(0.05, 0, -1.75); const c = document.createElement("canvas"); c.width = 512; c.height = 440; const x = c.getContext("2d"), T = new THREE.CanvasTexture(c); T.colorSpace = THREE.SRGBColorSpace; T.anisotropy = 8; const card = mesh(new THREE.BoxGeometry(1.75, 1.5, 0.05), [0, 0, 0, 0, 1, 0].map((f) => std("#ffffff", f ? { map: T, roughness: 0.8 } : { roughness: 0.8 })), cal, 0, 0.78, 0); card.rotation.x = -0.2; const leg = mesh(new THREE.BoxGeometry(1.7, 1.5, 0.05), std("#c9ced2"), cal, 0, 0.76, -0.33); leg.rotation.x = 0.22; for (let k = 0; k < 9; k++) { const r = mesh(new THREE.TorusGeometry(0.07, 0.014, 8, 20), std("#40474d", { metalness: 0.8, roughness: 0.35 }), cal, -0.72 + k * 0.18, 1.5, -0.16); r.rotation.y = Math.PI / 2; } let last = -1;
  return { g, month(m) { if (m === last) return; last = m; x.fillStyle = "#fdfcf7"; x.fillRect(0, 0, 512, 440); x.fillStyle = "#c8372d"; x.fillRect(0, 0, 512, 130); x.textAlign = "center"; x.fillStyle = "#fff"; x.font = "700 88px Arial"; x.fillText("MONTH", 256, 98); x.fillStyle = "#1c2733"; x.font = "700 250px Arial"; x.fillText(String(m), 256, 372); T.needsUpdate = true; } };
}

// ------------------------------------------------------------------ painted and bare railings in the rain
function railings(scene, bare, hq) {
  const g = new THREE.Group(); scene.add(g); const paint = new THREE.MeshPhysicalMaterial({ color: "#12633f", roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.12 }); mesh(new THREE.BoxGeometry(12, 0.7, 0.9), real("s883Stone", "#9a9488", { roughness: 0.85 }), g, 0, -0.35, 0); mesh(new THREE.BoxGeometry(12, 0.16, 1.1), real("s883Stone", "#aaa497", { roughness: 0.8 }), g, 0, 0.02, 0);
  const tip = [[0.05, 0], [0.1, 0.03], [0.1, 0.08], [0.055, 0.11], [0.05, 0.16], [0.13, 0.3], [0.1, 0.42], [0.001, 0.68]]; for (let k = -8; k <= 7; k++) { const x = 0.3 + k * 0.6, m = k < 0 ? paint : bare; mesh(cyl(0.055, 0.055, 2.9, 20), m, g, x, 1.5, 0); lathe(tip, m, g, 28, 40).position.set(x, 2.93, 0); lathe([[0.056, 0], [0.1, 0.03], [0.1, 0.1], [0.056, 0.13]], m, g, 24).position.set(x, 1.45, 0); }
  for (const y of [0.55, 2.55]) for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(5.0, 0.13, 0.17), s < 0 ? paint : bare, g, s * 2.5, y, 0); const R = rng(8), n = hq ? 260 : 130, I = new THREE.InstancedMesh(cyl(0.006, 0.006, 0.34, 5), new THREE.MeshBasicMaterial({ color: "#dcebf5", transparent: true, opacity: 0.5, depthWrite: false }), n), P = []; I.castShadow = false; I.frustumCulled = false; g.add(I); for (let k = 0; k < n; k++) P.push([(R() - 0.5) * 11, R(), -2.5 + R() * 5, 0.9 + R() * 0.4]);
  const q = rng(31), W = new THREE.InstancedMesh(sphere(1, 12, 8), glass("#f0f9ff", 2.6), 90); W.castShadow = false; W.renderOrder = 4; g.add(W); for (let k = 0; k < 90; k++) { const b = Math.floor(q() * 16) - 8, a = q() * 3.14, s = 0.014 + 0.014 * q(); M4.compose(A.set(0.3 + b * 0.6 + Math.cos(a) * 0.057, 0.2 + q() * 2.6, Math.sin(a) * 0.057), QI, B.set(s, s * 1.35, s)); W.setMatrixAt(k, M4); }
  return { g, sky: backdrop((c) => { const l = c.createLinearGradient(0, 0, 0, 540); l.addColorStop(0, "#8c9aa6"); l.addColorStop(0.5, "#b4bfc6"); l.addColorStop(1, "#6e8468"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); c.filter = "blur(16px)"; const r = rng(2); for (let k = 0; k < 40; k++) { c.fillStyle = ["rgba(62,96,58,.75)", "rgba(84,120,70,.7)", "rgba(48,78,52,.7)"][k % 3]; c.beginPath(); c.arc(r() * 960, 300 + r() * 130, 30 + r() * 60, 0, 7); c.fill(); } }), set(time) { P.forEach((p, k) => { const u = (time * 1.5 * p[3] + p[1]) % 1; M4.makeTranslation(p[0], 5 - 5.4 * u, p[2]); I.setMatrixAt(k, M4); }); I.instanceMatrix.needsUpdate = true; } };
}

export default {
  id: "s8-8-3", book: "s8", sec: "8.3", title: { en: "Why does iron rust but gold stay shiny?", vi: "Vì sao sắt bị gỉ còn vàng vẫn sáng?" },
  scenes: [
    { name: "Question", dur: 8, en: "Both padlocks are made of iron. Why has one turned orange-brown?", vi: "Hai ổ khóa đều bằng sắt. Vì sao một chiếc đổi màu nâu cam?", caps: [[0.8, 8, "Two <b>iron</b> padlocks."], [2.8, 8, "What happened to one?"]],
      cam: [[0, [-2.0, 5.2, 5.6], [0, 0.2, 0.3]], [8, [1.6, 4.9, 5.2], [0.1, 0.2, 0.3]]] },
    { name: "Sodium", dur: 15, flow: true, en: "Sodium is soft enough to cut. The shiny surface quickly reacts with oxygen in the air. We keep sodium in oil, and only teachers may cut it.", vi: "Sodium mềm, cắt được bằng dao. Mặt vừa cắt sáng bóng nhưng xỉn đi rất nhanh vì phản ứng với oxygen trong không khí. Chỉ giáo viên được làm; sodium phải cất trong dầu.", caps: [[0.8, 6.4, "Cut <b>sodium</b>: it is shiny inside."], [7.2, 15, "It soon goes dull: very <b class='hi'>reactive</b>!"]],
      cam: [[0, [3.4, 3.0, 5.0], [-0.1, 0.65, 0]], [5.0, [3.7, 2.7, 4.0], [0.0, 0.6, 0]], [8.0, [3.3, 2.7, 3.2], [0.1, 0.5, 0]], [15, [3.6, 2.6, 2.6], [0.1, 0.5, 0]]] },
    { name: "Oxide", dur: 13, flow: true, en: "In this particle model, oxygen atoms join with metal atoms. They make a layer of metal oxide on the surface.", vi: "Mô hình hạt: nguyên tử oxygen liên kết với nguyên tử kim loại, tạo một lớp oxide kim loại trên bề mặt.", caps: [[0.8, 5.8, "<b>Oxygen</b> joins with the metal atoms."], [6.4, 13, "metal + oxygen → <b>metal oxide</b>"]],
      cam: [[0, [-2.4, 5.4, 11.6], [0, 1.3, 0]], [6, [-0.6, 5.2, 10.8], [0, 1.1, 0]], [13, [1.8, 4.8, 8.2], [0, 0.4, 0]]] },
    { name: "Iron and gold", dur: 14, flow: true, en: "In damp air, iron rusts slowly over many months. Rust is iron oxide. Gold is inert, so it does not react with oxygen.", vi: "Trong không khí ẩm, sắt gỉ chậm qua nhiều tháng: gỉ sắt là iron oxide. Vàng không phản ứng với oxygen, gọi là trơ (inert).", caps: [[0.8, 6.4, "Damp air: iron slowly <b class='hi'>rusts</b>."], [7.2, 14, "Gold does not react: it is <b>inert</b>."]],
      cam: [[0, [-2.4, 3.9, 6.8], [-0.2, 0.45, -0.1]], [6.4, [-1.6, 3.4, 5.9], [-0.4, 0.45, -0.1]], [9.4, [1.4, 3.4, 5.8], [0.3, 0.45, -0.1]], [14, [1.2, 3.6, 6.2], [0.0, 0.45, -0.1]]] },
    { name: "Paint", dur: 11, en: "Paint covers the iron, so oxygen in the air cannot reach it. The painted fence does not rust.", vi: "Sơn phủ lên sắt giữ cho oxygen trong không khí không chạm tới sắt, nên hàng rào không gỉ.", caps: [[0.8, 11, "Paint keeps <b>oxygen</b> away."], [4.6, 11, "No paint: <b class='hi'>rust</b>."]],
      cam: [[0, [-3.0, 2.5, 8.4], [-1.2, 1.75, 0]], [4.2, [-1.6, 2.3, 8.0], [-0.5, 1.75, 0]], [11, [1.4, 2.3, 7.3], [0.1, 1.75, 0]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], cutAtAnswer: false, en: "Metal A goes dull in seconds. Metal B rusts after months. Which is more reactive?", ans: "A! It reacts much faster.", vi: "Kim loại A xỉn đi sau vài giây, kim loại B gỉ sau vài tháng. Kim loại nào hoạt động mạnh hơn?", caps: [[0.6, 10, "Which metal is more <b>reactive</b>?"], [2.4, 10, "A or B?"], [10.5, 14, "<b class='big'>A: it reacts faster!</b>"]],
      cam: [[0, [0.9, 4.0, 7.2], [0, 0.65, 0]], [10, [0.2, 3.8, 6.8], [0, 0.65, 0]], [14, [0.2, 3.7, 6.7], [0, 0.6, 0]]] }
  ],
  build(S) {
    const { scene, hq, camera } = S, lab = studio("#5a7078", "#2a3b42", "#101a1e"), dark = studio("#3d4657", "#1c222f", "#090c13"), desk = bench(20, 9.6, "#7a5236"); scene.add(desk); const dk = new THREE.MeshBasicMaterial({ color: "#07080a" }), clean = changing("s883Rust", "#c3c9ce"), old = changing("s883Rust", "#a9adb0"), iron = changing("s883Rust", "#bcc3c8"), bare = changing("s883Rust", "#9ba1a5", { roughness: 0.4 });
    const locks = new THREE.Group(); scene.add(locks); [[clean, -1.15, 0.22], [old, 1.15, -0.2]].forEach(([m, x, r]) => { const p = padlock(locks, m, dk); p.rotation.set(-Math.PI / 2, 0, r); p.position.set(x, 0, -0.05); const k = key(locks, m); k.rotation.set(-Math.PI / 2, 0, x < 0 ? 0.5 : -0.35); k.position.set(x * 1.0 - 0.1, 0.06, 1.2); }); clean.amount(0); old.amount(0.9);
    const na = sodium(scene), kn = scalpel(scene), at = surface(scene), dm = damp(scene, iron, hq), rl = railings(scene, bare, hq), qn = nail(scene, iron); qn.rotation.set(0, 0.35, -Math.PI / 2, "YXZ");
    const Lm = pointer(scene, "metal", 1.2, 0.46), Lo = pointer(scene, "oxygen", 1.4, 0.46, "#ffd9d2", "#8f1c10"), LA = pointer(scene, "A: dull in seconds", 2.5, 0.38), LB = pointer(scene, "B: rusty in months", 2.5, 0.38), P = V(0, 0, 0), Q = V(0, 0, 0);
    return function frame(k, t, time) {
      locks.visible = k === 0; na.g.visible = k === 1 || k === 5; kn.visible = k === 1 && t < 6.2; at.g.visible = k === 2; dm.g.visible = k === 3; rl.g.visible = k === 4; qn.visible = k === 5; desk.visible = k === 0 || k === 1 || k === 5; scene.background = k === 4 ? rl.sky : k === 2 ? dark : lab; camera.updateMatrixWorld(); [Lm, Lo, LA, LB].forEach((f) => f(camera, P, null, 0));
      S.key.intensity = k === 4 ? 2.0 : 2.6; S.hemi.intensity = k === 4 ? 0.9 : 0.5; S.rim.intensity = k === 4 ? 1.2 : 2.0; scene.environmentIntensity = k === 0 || k === 1 || k === 3 ? 1.1 : 0.8;
      if (k === 1) { const d = seg(t, 1.4, 3.8), up = seg(t, 4.0, 5.8); kn.position.set(0.0, lerp(1.95, 0.0, d) + 4.5 * up, -0.95 + 0.25 * d + 1.0 * up); kn.rotation.x = -0.42 + 0.34 * d - 0.5 * up; na.g.position.set(0, 0, 0); na.g.scale.setScalar(1); na.fall(seg(t, 3.7, 4.9)); na.face.amount(lin(t, 6.8, 11.6)); }
      if (k === 2) { at.set(t, time); const q = seg(t, 0.8, 1.8) * (1 - seg(t, 5.4, 6.2)); Lm(camera, P.set(-3.3, 1.7, 1.6), Q.set(-2.5, 0.45, 2.0), q); Lo(camera, P.set(3.4, 3.3, 0), null, q); }
      if (k === 3) { const u = lin(t, 1.6, 11.0); iron.amount(0.86 * u); dm.month(1 + Math.min(11, Math.floor(u * 11.99))); }
      if (k === 4) { bare.amount(0.45 + 0.42 * lin(t, 0, 8)); rl.set(time); }
      if (k === 5) { na.g.position.set(-1.75, 0, 0.1); na.g.rotation.y = -0.75; na.g.scale.setScalar(0.78); na.fall(1); na.face.amount(lin(t, 0.8, 4.2)); qn.position.set(0.65, 0.1, 0.75); iron.amount(0.82 * lin(t, 0.8, 4.2)); const q = seg(t, 1.6, 2.6); LA(camera, P.set(-1.85, 1.75, 0), null, q); LB(camera, P.set(1.5, 1.6, 0), null, q); } else na.g.rotation.y = 0;
    };
  }
};
