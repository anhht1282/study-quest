// Film "Solid, liquid, gas: what is different?" - Science 7, topic 2.1 (particles).
import { THREE, V, clamp, lerp, smooth, seg, lin, rng, real, mesh, sphere, cyl, std, vessel, bench, glass, LOOKS } from "./core.js";
import { room, flat, LIFT, bake, balls, rbox } from "./lab-dissolve.js";

LOOKS.parIce = "float n = fbm(q * 3.2), c = vn(q * 13.), w = smoothstep(.75, .1, length(q * vec3(1., 1., 1.))); hgt = .012 * n + .003 * c; vec2 k = cells(q * 2.6); float cr = 1. - smoothstep(.0, .045, k.y - k.x); diffuseColor.a = clamp(.36 + .75 * w * smoothstep(.3, .62, fbm(q * 5.)) + .4 * cr, 0., .97); tint = mix(vec3(.72, .9, 1.02), vec3(1.15), clamp(n + .6 * w, 0., 1.));";
const lathe = (p, n = 48) => new THREE.LatheGeometry(p.map((q) => new THREE.Vector2(...q)), n);

const BW = 2.5, BH = 2.5, BD = 1.5, r = 0.165, C0 = "#2f7fd0", C1 = "#ffa62b";
/** clear box with bright edges; its floor is at y = 0 */
function box() {
  const g = new THREE.Group(), T = 0.05, m = mesh(rbox(BW + 2 * T, BH + 2 * T, BD + 2 * T, 0.05), glass("#dff2f7", 1), g, 0, BH / 2, 0), e = glass("#eefaff", 2.6), X = BW / 2 + T, Z = BD / 2 + T; m.castShadow = false; m.renderOrder = 6;
  const bar = (len, x, y, z, a) => { const b = mesh(cyl(0.022, 0.022, len, 10), e, g, x, y, z); if (a === "x") b.rotation.z = Math.PI / 2; if (a === "z") b.rotation.x = Math.PI / 2; b.castShadow = false; b.renderOrder = 7; };
  for (const s of [-1, 1]) for (const q of [-1, 1]) { bar(BH, s * X, BH / 2, q * Z); bar(2 * X, 0, BH / 2 + s * (BH / 2 + T), q * Z, "x"); bar(2 * Z, s * X, BH / 2 + q * (BH / 2 + T), 0, "z"); } return g;
}
/** particles in the box: run of positions + balls; every 11th one is orange so the eye can follow it */
function group(parent, a, run) {
  const hot = (i) => i % 11 === 5, H = a.map((_, i) => i).filter(hot), N = a.map((_, i) => i).filter((i) => !hot(i)), b = [balls(N.length, r, C0), balls(H.length, r, C1)], P = V(0, 0, 0); b.forEach((x) => parent.add(x.mesh));
  return { show(t) { [N, H].forEach((L, j) => { L.forEach((i, k) => b[j].set(k, run(i, t, P))); b[j].done(); }); }, vis(v) { b.forEach((x) => { x.mesh.visible = v; }); } };
}
function balloon() {
  const g = new THREE.Group(), pts = []; for (let k = 0; k <= 60; k++) { const u = k / 60, a = u * Math.PI; pts.push(new THREE.Vector2(Math.max(0.001, 0.78 * Math.sin(a) * (1 - 0.2 * Math.pow(1 - u, 1.4)) * (u < 0.12 ? 0.55 + 0.45 * u / 0.12 : 1) + (u < 0.05 ? 0.05 : 0)), -0.98 * Math.cos(a))); }
  mesh(new THREE.LatheGeometry(pts, 64), new THREE.MeshPhysicalMaterial({ color: "#d8232f", roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.06, transparent: true, opacity: 0.93, sheen: 0.4 }), g); mesh(lathe([[0.03, 0.02], [0.05, -0.02], [0.03, -0.05], [0.1, -0.12], [0.09, -0.13], [0.001, -0.06]]), new THREE.MeshPhysicalMaterial({ color: "#b81c27", roughness: 0.4, side: THREE.DoubleSide }), g, 0, -0.97, 0);
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, -1.02, 0), V(0.03, -1.25, 0.02), V(-0.03, -1.5, 0), V(0, -1.72, 0)]), 30, 0.011, 6), std("#f2ead8"), g); mesh(lathe([[0.001, 0], [0.2, 0], [0.22, 0.03], [0.2, 0.2], [0.09, 0.24], [0.04, 0.3], [0.001, 0.31]]), real("brass", "#c9973f", { metalness: 1, roughness: 0.3 }), g, 0, -2.02, 0); g.position.y = 2.02; return g;
}
// ------------------------------------------------------------------ closed syringe standing in a wooden block
const SR = 0.42, S0 = 0.62;           // inner radius, height of the closed end
function syringe(liquid) {
  const g = new THREE.Group(), T = 0.05, L = 1.9;
  const b = mesh(lathe([[0.06, -0.3], [0.06, -0.08], [SR, 0], [SR, L], [SR + T, L], [SR + T, L - 0.05], [SR + T, 0], [0.12, -0.12], [0.1, -0.3]], 64), glass("#e6f5fa", 1.3), g, 0, S0, 0); b.castShadow = false; b.renderOrder = 6;
  const f = mesh(rbox(1.5, 0.07, 0.6, 0.03), glass("#eefaff", 2.4), g, 0, S0 + L, 0); f.castShadow = false; f.renderOrder = 6; f.scale.x = 0.95;
  const c = document.createElement("canvas"); c.width = 256; c.height = 1024; const x = c.getContext("2d"); x.fillStyle = "#10151a"; x.font = "bold 58px Arial"; x.textBaseline = "middle"; for (let k = 0; k <= 20; k++) { const y = 1000 - k * 47; x.fillRect(20, y - 3, k % 5 ? 46 : 84, 6); if (k % 5 === 0 && k) x.fillText(String(k), 114, y); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const s = mesh(new THREE.CylinderGeometry(SR + T + 0.004, SR + T + 0.004, 1.75, 24, 1, true, 0.1, 1.05), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, opacity: 0.85 }), g, 0, S0 + 0.93, 0); s.castShadow = false; s.renderOrder = 7;
  mesh(rbox(1.7, 0.42, 1.3, 0.05), real("wood", "#a8743f", { roughness: 0.6 }), g, 0, 0.21, 0); mesh(lathe([[0.001, 0], [0.17, 0], [0.17, 0.24], [0.1, 0.26], [0.001, 0.26]]), std("#c23b34", { roughness: 0.5 }), g, 0, S0 - 0.3, 0);
  const p = new THREE.Group(); g.add(p); const w = new THREE.MeshPhysicalMaterial({ color: "#eef1f3", roughness: 0.35, clearcoat: 0.4 });
  mesh(lathe([[0.001, 0.09], [SR - 0.02, 0], [SR - 0.004, 0.03], [SR - 0.03, 0.08], [SR - 0.03, 0.14], [SR - 0.004, 0.19], [SR - 0.02, 0.24], [0.001, 0.24]]), std("#25282c", { roughness: 0.7 }), p); for (const a of [0, Math.PI / 2]) { const q = mesh(new THREE.BoxGeometry(0.62, 1.3, 0.06), w, p, 0, 0.88, 0); q.rotation.y = a + 0.6; } mesh(lathe([[0.001, 0], [0.5, 0], [0.52, 0.03], [0.5, 0.07], [0.001, 0.07]]), w, p, 0, 1.5, 0);
  let lq = null; if (liquid) { lq = mesh(cyl(SR - 0.006, SR - 0.006, 1, 48), new THREE.MeshPhysicalMaterial({ color: "#58aee6", roughness: 0.08, transparent: true, opacity: 0.38, depthWrite: false }), g); lq.castShadow = false; lq.renderOrder = 3; }
  const wt = mesh(lathe([[0.001, 0], [0.46, 0], [0.48, 0.02], [0.48, 0.52], [0.46, 0.55], [0.16, 0.57], [0.09, 0.62], [0.08, 0.68], [0.17, 0.75], [0.2, 0.83], [0.17, 0.91], [0.08, 0.95], [0.001, 0.95]]), real("brass", "#c9973f", { metalness: 1, roughness: 0.28 }), g);
  return { g, set(h, w) { p.position.y = S0 + h; if (lq) { lq.scale.y = h + 0.04; lq.position.y = S0 + h / 2; } wt.position.y = S0 + h + 1.57 + w; wt.visible = w < 3.4; } };
}

const OX = -1.75, BX = 0.75, BY = 0.06;
export default {
  id: "particles", title: { en: "Solid, liquid, gas: what is different?", vi: "Chất rắn, chất lỏng, chất khí khác nhau thế nào?" },
  scenes: [
    { name: "Question", dur: 8, en: "Ice, water, and the gas in a balloon. How are they different?", vi: "Nước đá, nước, khí trong bóng bay: chúng khác nhau thế nào?", caps: [[0.8, 8, "<b>Solid, liquid, gas</b>: what is different?"]],
      cam: [[0, [-1.2, 2.2, 7.6], [-0.3, 1.15, 0]], [8, [0.9, 1.9, 6.9], [0.1, 1.15, 0]]] },
    { name: "Solid", dur: 11, en: "Solid particles are packed together in fixed places, so the shape stays the same. They are drawn far too big.", vi: "Chất rắn: các hạt xếp khít theo trật tự cố định, chỉ dao động tại chỗ nên hình dạng không đổi. Hạt vẽ rất to so với thật.", caps: [[0.8, 11, "Solid: a <b>fixed pattern</b>."], [5.2, 11, "Particles only <b class='hi'>vibrate</b>."]],
      cam: [[0, [-1.6, 1.8, 4.6], [-1.3, 0.75, 0]], [3.8, [0.3, 1.8, 5.6], [0.35, 0.95, 0]], [11, [1.5, 1.8, 5.0], [0.65, 0.95, 0]]] },
    { name: "Liquid", dur: 11, en: "Liquid particles slide past each other, so a liquid takes the shape of its container.", vi: "Chất lỏng: các hạt vẫn chạm nhau nhưng trượt qua nhau, nên chất lỏng có hình dạng của vật chứa.", caps: [[0.8, 11, "Liquid: particles <b>touch</b>, but <b class='hi'>move past</b> each other."]],
      cam: [[0, [-1.6, 1.9, 4.8], [-1.3, 0.85, 0]], [3.8, [0.3, 1.8, 5.6], [0.35, 0.95, 0]], [11, [1.5, 1.7, 5.0], [0.65, 0.9, 0]]] },
    { name: "Gas", dur: 11, en: "Gas particles are far apart. They move freely and fill the whole container.", vi: "Chất khí: các hạt cách xa nhau, chuyển động tự do và lấp đầy vật chứa.", caps: [[0.8, 11, "Gas: particles <b>far apart</b>. They fill the space."]],
      cam: [[0, [-1.6, 2.2, 6.0], [-1.3, 1.3, 0]], [3.8, [0.3, 1.9, 5.8], [0.35, 1.05, 0]], [11, [1.5, 1.8, 5.2], [0.65, 1.05, 0]]] },
    { name: "Syringes", dur: 13, en: "Both syringes are closed, with equal weights on top. Air can be compressed because its particles are far apart. Water cannot.", vi: "Hai xi lanh bịt kín, hai quả cân như nhau. Khí nén lại được vì các hạt cách xa nhau; nước thì không.", caps: [[0.8, 13, "Air: easy to <b>compress</b>."], [6.6, 13, "Water: particles already <b class='lo'>touch</b>."]],
      cam: [[0, [0.6, 3.0, 9.6], [0, 2.1, 0]], [5.2, [0.2, 2.6, 9.0], [0, 1.95, 0]], [9, [0.4, 2.4, 9.0], [0, 2.15, 0]], [13, [0.6, 2.3, 8.8], [0, 2.15, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], en: "The shape changes, but the volume does not. Which state of matter is this?", ans: "A liquid! Its shape changes, not its volume.", vi: "Hình dạng thay đổi, thể tích thì không. Đó là trạng thái nào?", caps: [[0.6, 10, "New shape. Same volume."], [2.4, 10, "Which <b>state of matter</b>?"], [10.5, 14, "<b class='big'>Liquid!</b>"]],
      cam: [[0, [0.4, 1.8, 6.6], [0, 1.05, 0]], [10, [-0.4, 1.7, 6.3], [0, 1.05, 0]], [10.01, [0.7, 1.8, 5.4], [0, 0.85, 0]], [14, [0.3, 1.7, 5.0], [0, 0.85, 0]]] }
  ],
  async build(S) {
    const { scene } = S, bg = room(false, 11), table = bench(16, 7, "#8f6240"); scene.add(table);
    const ice = new THREE.Group(); scene.add(ice); const iceM = () => { const m = real("parIce", "#d9f0fa", { transparent: true, depthWrite: false, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.6 }); m.userData.u.uFres.value = 0.55; return m; };
    [[0, 0.42, 0, 0.35, 0.84], [0.72, 0.33, 0.42, -0.5, 0.66], [-0.6, 0.3, 0.62, 0.9, 0.6]].forEach(([x, y, z, ry, s]) => { const m = mesh(rbox(s, s, s, 0.1), iceM(), ice, x, y + 0.01, z); m.rotation.y = ry; m.renderOrder = 4; });
    const puddle = mesh(lathe([[1.05, 0.0], [1.0, 0.018], [0.9, 0.024], [0.001, 0.024]]), new THREE.MeshPhysicalMaterial({ color: "#a9cfe0", transparent: true, opacity: 0.28, roughness: 0.03, clearcoat: 1, depthWrite: false }), ice, 0.05, 0.002, 0.25); puddle.scale.z = 0.7; puddle.castShadow = false;
    const wg = flat(vessel([[0.6, 0], [0.63, 0.05], [0.72, 1.75]], { wall: 0.045, liquid: "#9fd2ec", opacity: 0.42 })); wg.g.position.y = 0.05; wg.fill(1.3); const water = new THREE.Group(); water.add(wg.g); scene.add(water); const bal = balloon(); const balG = new THREE.Group(); balG.add(bal); scene.add(balG);
    const bx = box(); scene.add(bx); bx.position.y = BY; const inside = new THREE.Group(); bx.add(inside);
    // solid
    const R = rng(23), sol = [], lat = [], nx = 6, ny = 6, nz = 4; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) { lat.push(V((i - (nx - 1) / 2) * 2 * r, r + j * 2 * r, (k - (nz - 1) / 2) * 2 * r)); sol.push([R() * 6.28, R() * 6.28, R() * 6.28]); }
    const solid = group(inside, sol, (i, t, o) => { const a = 0.028, s = sol[i], p = lat[i]; return o.set(p.x + a * Math.sin(t * 15 + s[0]), p.y + a * Math.sin(t * 17 + s[1]) + 0.01, p.z + a * Math.sin(t * 16 + s[2])); });
    // liquid at rest, liquid in a tipping box, gas
    const X = BW / 2 - r, Z = BD / 2 - r, hold = (p) => { p.x = Math.min(X, Math.max(-X, p.x)); p.y = Math.min(BH - r, Math.max(r, p.y)); p.z = Math.min(Z, Math.max(-Z, p.z)); }, liq = (seed, tilt) => {
      const q = rng(seed), a = []; for (let i = 0; i < 144; i++) a.push({ x: (q() * 2 - 1) * X, y: r + q() * 1.3, z: (q() * 2 - 1) * Z, r }); const pre = bake(a, 3, { box: hold, step: (p) => { p.vx *= 0.7; p.vy = 0.7 * p.vy - 0.5; p.vz *= 0.7; } }), v = V(0, 0, 0); a.forEach((p, i) => { pre.at(i, 3, v); p.x = v.x; p.y = v.y; p.z = v.z; p.vx = p.vy = p.vz = 0; });
      return [a, bake(a, 14, { box: hold, iters: 4, step: (p, i, t) => { const an = tilt ? tilt(t) : 0, n = 0.34, w = tilt ? 0 : 0.11, cx = p.x / X, cy = (p.y - 0.6) / 0.6; p.vx = 0.82 * p.vx + n * (q() * 2 - 1) + w * cy * 0.9 - 0.5 * Math.sin(an); p.vy = 0.82 * p.vy + n * (q() * 2 - 1) - w * cx * 1.1 - 0.42 * Math.cos(an); p.vz = 0.82 * p.vz + n * (q() * 2 - 1); } })];
    };
    const TILT = (t) => 0.62 * (seg(t, 0.8, 3.2) - 2 * seg(t, 4.6, 8.2)), L1 = liq(7), L2 = liq(8, TILT), liquid = group(inside, L1[0], L1[1].at), tipped = group(inside, L2[0], L2[1].at);
    const ga = []; for (let i = 0; i < 26; i++) { const a = R() * 6.28, e = R() * 2 - 1, s = 1.5 + R() * 1.3, c = Math.sqrt(1 - e * e); ga.push({ x: (R() * 2 - 1) * X, y: r + R() * (BH - 2 * r), z: (R() * 2 - 1) * Z, r, vx: s * c * Math.cos(a), vy: s * e, vz: s * c * Math.sin(a) }); }
    const grun = bake(ga, 12, { iters: 1, step: () => {}, box: (p) => { if (Math.abs(p.x) > X) p.vx = -Math.sign(p.x) * Math.abs(p.vx); if (Math.abs(p.z) > Z) p.vz = -Math.sign(p.z) * Math.abs(p.vz); if (p.y < r) p.vy = Math.abs(p.vy); if (p.y > BH - r) p.vy = -Math.abs(p.vy); hold(p); } }), gas = group(inside, ga, grun.at);
    // syringes
    const sa = syringe(false), sb = syringe(true), sy = new THREE.Group(); scene.add(sy); sa.g.position.x = -1.25; sb.g.position.x = 1.25; sy.add(sa.g, sb.g); const H0 = 1.35, sr = 0.062, air = balls(26, sr, "#e9f4ff", { emissive: "#7db4dd", emissiveIntensity: 0.4 }), wat = []; sa.g.add(air.mesh);
    for (let i = 0; i < 290; i++) { const a = R() * 6.28, q = Math.sqrt(R()) * (SR - sr); wat.push({ x: Math.cos(a) * q, y: sr + R() * (H0 - 2 * sr), z: Math.sin(a) * q, r: sr }); } const wrun = bake(wat, 13, { iters: 4, step: (p) => { const k = 0.09; p.vx = 0.8 * p.vx + k * (R() * 2 - 1); p.vy = 0.8 * p.vy + k * (R() * 2 - 1); p.vz = 0.8 * p.vz + k * (R() * 2 - 1); }, box: (p) => { const q = Math.hypot(p.x, p.z), m = SR - sr - 0.01; if (q > m) { p.x *= m / q; p.z *= m / q; } p.y = Math.min(H0 - sr, Math.max(sr, p.y)); } }), wb = balls(290, sr, C0); sb.g.add(wb.mesh);
    const as = []; for (let i = 0; i < 26; i++) as.push([R(), R(), R(), 0.3 + R() * 0.35, 0.3 + R() * 0.35, 0.3 + R() * 0.35]); const tri = (x) => 1 - Math.abs(2 * (x - Math.floor(x)) - 1), P = V(0, 0, 0);
    const kinds = [solid, liquid, tipped, gas];
    return function frame(k, t) {
      S.hemi.intensity = 0.55; scene.background = bg; const end = k === 5 && t >= 10; ice.visible = k < 2; water.visible = k === 0 || k === 2 || end; balG.visible = k === 0 || k === 3; bx.visible = (k > 0 && k < 4) || (k === 5 && !end); sy.visible = k === 4; kinds.forEach((x) => x.vis(false)); bx.rotation.z = 0; bx.position.set(BX, BY, 0);
      if (k === 0) { ice.position.set(-2.15, 0, 0); water.position.set(-0.1, 0, 0); balG.position.set(1.95, 0, 0); balG.rotation.z = 0.02 * Math.sin(t * 1.1); return; }
      [ice, water, balG].forEach((o) => o.position.set(OX, 0, 0)); balG.rotation.z = 0.02 * Math.sin(t * 1.1);
      if (k === 1) { solid.vis(true); solid.show(t); } else if (k === 2) { liquid.vis(true); liquid.show(t); } else if (k === 3) { gas.vis(true); gas.show(t); }
      else if (k === 4) {
        const d = seg(t, 2.4, 4.4), sq = seg(t, 4.3, 6.4), ha = lerp(H0, 0.55, sq), hb = H0 - 0.012 * sq; sa.set(ha, 3.5 * (1 - d)); sb.set(hb, 3.5 * (1 - d));
        as.forEach((s, i) => { const a = 6.283 * s[0] + t * (s[3] - 0.45) * 5, q = (SR - sr - 0.02) * Math.sqrt(tri(s[1] + t * s[4])); P.set(Math.cos(a) * q, S0 + sr + tri(s[2] + t * s[5]) * (ha - 2 * sr), Math.sin(a) * q); air.set(i, P); }); air.done();
        wat.forEach((_, i) => { wrun.at(i, t, P); P.y += S0; wb.set(i, P); }); wb.done();
      } else if (end) water.position.set(0, 0, 0);
      else { const a = TILT(t); bx.position.set(0, 0, 0); bx.rotation.z = a; const c = Math.cos(a), s = Math.abs(Math.sin(a)), w = BW / 2 + 0.05; bx.position.y = BY + 0.12 + s * w; bx.position.x = Math.sin(a) * BH / 2; tipped.vis(true); tipped.show(t); }
    };
  }
};
