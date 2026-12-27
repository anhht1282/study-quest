// Film "How does the ink spread?" - Science 8, topic 3.7 Particles on the move (lab-diffuse).
import { THREE, V, clamp, lerp, smooth, seg, lin, rng, real, mesh, sphere, cyl, std, vessel, bench, backdrop, glass, dots, LOOKS } from "./core.js";
import { room, labBeaker, flat, LIFT, bake, balls, rbox } from "./lab-dissolve.js";

LOOKS.difCrust = "float n = fbm(q * 5.), f = vn(q * 34.); float up = smoothstep(.25, 1.05, q.y); hgt = .018 * n + .004 * f; tint = mix(vec3(1.45, 1.35, 1.2), vec3(.72, .52, .4), up) * (.72 + .55 * n); float fl = smoothstep(.55, .75, fbm(q * vec3(3., 3., 9.) + 3.)) * up; tint = mix(tint, vec3(1.9, 2.3, 2.9), fl * .6);";
LOOKS.difCrumb = "vec2 c = cells(q * 12.), e = cells(q * 27. + 3.); float h = smoothstep(.18, .42, c.x), h2 = smoothstep(.15, .4, e.x); hgt = .03 * h + .012 * h2; tint = mix(vec3(.93, .82, .64), vec3(1.05), .55 * h + .45 * h2);";
LOOKS.difBag = "float n = fbm(q * 9.), s = vn(q * 60.); hgt = .008 * n + .002 * s; float t = (1. - smoothstep(.17, .29, abs(q.x))) * (1. - smoothstep(.02, .2, q.y)) * smoothstep(-.35, -.27, q.y); tint = mix(vec3(1., .96, .88), vec3(.5, .3, .16) * (.7 + .7 * s), t * .85); tint *= 1. - .25 * step(.3, q.y) * step(.5, fract(q.x * 26.));";

// ------------------------------------------------------------------ a cloud of dye in water, worked out along each line of sight
export function cloud(R, H, color, deep) {
  const u = { uR: { value: R }, uH: { value: H }, uS: { value: 0.1 }, uY: { value: 0 }, uMix: { value: 0 }, uAmt: { value: 0 }, uT: { value: 0 }, uHead: { value: -1 }, uCol: { value: new THREE.Color(color) }, uDeep: { value: new THREE.Color(deep) } };
  const m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, vertexShader: "varying vec3 vP; varying vec3 vC; void main() { vP = position; vC = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `varying vec3 vP; varying vec3 vC; uniform float uR, uH, uS, uY, uMix, uAmt, uT, uHead; uniform vec3 uCol, uDeep;
      float h3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float vn(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
      float den(vec3 p) {
        vec3 w = p + (vec3(vn(p * 3.1 + uT), vn(p * 3.1 + 9. - uT), vn(p * 3.1 + 21. + uT)) - .5) * .42 + (vec3(vn(p * 7. + 5.), vn(p * 7. + 15.), vn(p * 7. + 25.)) - .5) * .14; float d;
        if (uHead >= 0.) { // a drop that sinks from the surface: thin stalk, curling head
          float u = (uH - p.y) / max(uHead, .01), r = length(w.xz), rad = .035 + .26 * uS * smoothstep(.1, 1., u); float ring = exp(-pow(length(vec2(r - rad * .8, (uH - w.y - uHead * .9))) / (.05 + .12 * uS), 2.));
          float fil = smoothstep(.38, .66, vn(vec3(w.x * 7., w.y * 2.2 + uT * .8, w.z * 7.))); d = (exp(-r * r / (rad * rad)) * (.35 + 1.1 * fil) * smoothstep(1.12, .9, u) + 1.6 * ring) * step(p.y, uH);
        } else { vec3 q = vec3(w.x, w.y - uY, w.z) / vec3(uS, uS * .62, uS); float fil = mix(smoothstep(.3, .7, vn(w * 6.)), 1., clamp(uS * .55, 0., 1.)); d = exp(-dot(q, q)) * (.45 + fil) * .3 / (uS * uS * uS + .02); }
        return mix(d, .36, uMix); }
      void main() { vec3 o = vC, d = normalize(vP - vC); float a = dot(d.xz, d.xz), b = dot(o.xz, d.xz), c = dot(o.xz, o.xz) - uR * uR, q = b * b - a * c; if (q < 0.) discard; q = sqrt(q);
        float t0 = (-b - q) / a, t1 = (-b + q) / a, y0 = -o.y / d.y, y1 = (uH - o.y) / d.y; t0 = max(t0, min(y0, y1)); t1 = min(t1, max(y0, y1)); if (t1 <= t0) discard;
        const int N = 26; float s = (t1 - t0) / float(N), sum = 0., j = h3(vec3(gl_FragCoord.xy, 1.)); for (int i = 0; i < N; i++) sum += den(o + d * (t0 + (float(i) + j) * s)) * s;
        float k = 1. - exp(-sum * uAmt); gl_FragColor = vec4(mix(uCol, uDeep, k * k) * (1. + .25 * d.y), k * .97);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
  const o = mesh(new THREE.CylinderGeometry(R, R, H, 48).translate(0, H / 2, 0), m); o.castShadow = o.receiveShadow = false; o.renderOrder = 4;
  return { mesh: o, set(v) { for (const k in v) u["u" + k].value = v[k]; } };
}
/** red-liquid laboratory thermometer, 0 at the bulb; set(°C) with the scale from 0 to max */
export function thermometer(max = 110, len = 2.5, step = 10) {
  const g = new THREE.Group(), y0 = 0.42, y1 = len - 0.22, Y = (t) => lerp(y0, y1, t / max), red = std("#d3202a", { roughness: 0.25, emissive: "#a01018", emissiveIntensity: 0.35 });
  const G = mesh(new THREE.LatheGeometry([[0.001, 0], [0.05, 0.015], [0.066, 0.06], [0.066, 0.2], [0.058, 0.26], [0.058, len - 0.05], [0.04, len - 0.01], [0.001, len]].map((p) => new THREE.Vector2(...p)), 28), glass("#e6f3f7", 1.7), g); G.castShadow = false; G.renderOrder = 5;
  mesh(new THREE.CapsuleGeometry(0.046, 0.12, 6, 20), red, g, 0, 0.12, 0); const c = mesh(cyl(0.017, 0.017, 1, 12), red, g); mesh(rbox(0.07, len - 0.45, 0.008, 0.003, 1), std("#fbfbf8"), g, 0, len / 2 + 0.12, -0.022).castShadow = false;
  const cv = document.createElement("canvas"); cv.width = 128; cv.height = 2048; const x = cv.getContext("2d"), P = (t) => 2048 * (1 - (Y(t) - y0 + 0.05) / (y1 - y0 + 0.1)); x.fillStyle = "#16181c"; x.textBaseline = "middle"; x.font = "bold 54px Arial"; for (let t = 0; t <= max; t += step / 5) { const big = t % step === 0; x.fillRect(0, P(t) - 2, big ? 26 : 16, 5); if (big) x.fillText(String(t), 30, P(t)); }
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; const s = mesh(new THREE.CylinderGeometry(0.06, 0.06, y1 - y0 + 0.1, 16, 1, true, -0.14, 1.45), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false }), g, 0, (y0 + y1) / 2, 0); s.castShadow = false; s.renderOrder = 7;
  return { g, set(t) { const h = Y(t) - 0.12; c.scale.y = h; c.position.y = 0.12 + h / 2; } };
}
/** stopwatch standing on its edge; set(minutes, one turn = turn minutes) */
export function stopwatch() {
  const g = new THREE.Group(), st = new THREE.MeshStandardMaterial({ color: "#cfd4d8", metalness: 0.9, roughness: 0.25 }), b = new THREE.Group(); b.position.y = 0.62; b.rotation.x = -0.2; g.add(b);
  const c = mesh(new THREE.LatheGeometry([[0.001, -0.1], [0.5, -0.1], [0.58, -0.06], [0.6, 0], [0.58, 0.07], [0.53, 0.1], [0.51, 0.08], [0.51, 0.05]].map((p) => new THREE.Vector2(...p)), 72), st, b); c.rotation.x = Math.PI / 2;
  const cv = document.createElement("canvas"); cv.width = cv.height = 512; const x = cv.getContext("2d"); x.fillStyle = "#fbfaf5"; x.fillRect(0, 0, 512, 512); x.translate(256, 256); x.fillStyle = "#17191d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "bold 50px Arial"; for (let k = 0; k < 60; k++) { x.save(); x.rotate(k * Math.PI / 30); x.fillRect(-(k % 5 ? 2 : 4), -246, k % 5 ? 4 : 8, k % 5 ? 20 : 34); x.restore(); if (k % 5 === 0) { const a = k * Math.PI / 30; x.fillText(String(k / 5 || 12), 178 * Math.sin(a), -178 * Math.cos(a)); } } x.font = "bold 34px Arial"; x.fillText("min", 0, 84);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; mesh(new THREE.CircleGeometry(0.515, 64), new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }), b, 0, 0, 0.052);
  const h = new THREE.Group(); b.add(h); h.position.z = 0.075; mesh(rbox(0.03, 0.46, 0.012, 0.005, 1), std("#d2232a"), h, 0, 0.17, 0); mesh(cyl(0.035, 0.035, 0.02), std("#d2232a"), h).rotation.x = Math.PI / 2;
  mesh(cyl(0.07, 0.07, 0.12), st, b, 0, 0.66, 0); mesh(cyl(0.1, 0.1, 0.1, 20), st, b, 0, 0.75, 0); const k = mesh(cyl(0.05, 0.05, 0.12), st, b, 0.42, 0.5, 0); k.rotation.z = -0.7; mesh(rbox(0.8, 0.07, 0.42, 0.03), std("#2a2f35"), g, 0, 0.035, 0);
  return { g, set(m, turn = 12) { h.rotation.z = -m / turn * 2 * Math.PI; } };
}

// ------------------------------------------------------------------ bread
function bread(scene) {
  const g = new THREE.Group(); scene.add(g); const sil = (a) => { const c = Math.cos(a), s = Math.sin(a), top = s > 0; return [0.62 * Math.sign(c) * Math.pow(Math.abs(c), top ? 0.62 : 0.4) * (top ? 1 + 0.12 * Math.sin(s * Math.PI) : 0.92), 0.46 + (top ? 0.52 : 0.42) * Math.sign(s) * Math.pow(Math.abs(s), top ? 0.72 : 0.35)]; };
  const crust = real("difCrust", "#a3622f", { roughness: 0.75, side: THREE.DoubleSide }), crumb = real("difCrumb", "#f6e2b4", { roughness: 0.95, side: THREE.DoubleSide }), N = 72, M = 44, LEN = 2.1, pos = [], idx = [];
  for (let i = 0; i <= M; i++) { const u = i / M, k = Math.pow(1 - Math.pow(u, 7), 0.42), cut = 0.05 * Math.pow(Math.max(0, Math.sin(u * 13)), 6); for (let j = 0; j <= N; j++) { const [y, z] = sil(j / N * Math.PI * 2), t = clamp((z - 0.7) / 0.3); pos.push(-u * LEN, 0.04 + (z - 0.04) * (0.35 + 0.65 * k) - cut * t, y * (0.25 + 0.75 * k)); } }
  for (let i = 0; i < M; i++) for (let j = 0; j < N; j++) { const a = i * (N + 1) + j; idx.push(a, a + 1, a + N + 1, a + 1, a + N + 2, a + N + 1); }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals(); mesh(G, crust, g);
  const sh = new THREE.Shape(), sh2 = new THREE.Shape(); for (let j = 0; j <= N; j++) { const [y, z] = sil(j / N * Math.PI * 2), m = 0.955; j ? sh.lineTo(y, z) : sh.moveTo(y, z); j ? sh2.lineTo(y * m, 0.46 + (z - 0.46) * m) : sh2.moveTo(y * m, 0.46 + (z - 0.46) * m); }
  const f = mesh(new THREE.ShapeGeometry(sh2), crumb, g, 0.004, 0, 0); f.rotation.y = Math.PI / 2; const f0 = mesh(new THREE.ShapeGeometry(sh), crust, g); f0.rotation.y = Math.PI / 2;
  const slice = (x, y, z, rz, ry) => { const s = new THREE.Group(); s.position.set(x, y, z); s.rotation.set(0, ry, rz); g.add(s); const e = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.15, bevelEnabled: false }), crust, s, -0.075); e.rotation.y = Math.PI / 2; for (const q of [-1, 1]) { const c = mesh(new THREE.ShapeGeometry(sh2), crumb, s, q > 0 ? 0.079 : -0.079); c.rotation.y = Math.PI / 2; } };
  slice(0.42, 0.03, 0.02, -0.42, 0.03); slice(0.86, 0.07, 0.05, -1.15, -0.12);
  const bd = mesh(rbox(4.4, 0.13, 2.1, 0.05), real("wood", "#c79a63", { roughness: 0.7 }), g, -0.35, -0.055, 0); bd.receiveShadow = true; g.position.y = 0.12; return g;
}
function teabag() {
  const g = new THREE.Group(), G = new THREE.PlaneGeometry(0.62, 0.72, 24, 28), mk = (s) => { const b = G.clone(), p = b.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / 0.31, y = p.getY(i) / 0.36; p.setZ(i, s * 0.13 * Math.pow(Math.max(0, (1 - x * x) * (1 - y * y)), 0.6) * (1 - 0.35 * y)); } b.computeVertexNormals(); return b; }, m = real("difBag", "#efe6d2", { side: THREE.DoubleSide, roughness: 0.9 }); mesh(mk(1), m, g); mesh(mk(-1), m, g);
  const c = new THREE.CatmullRomCurve3([V(0, 0.34, 0), V(0.1, 0.75, 0.1), V(0.3, 1.13, 0.75), V(0.36, 1.14, 0.93), V(0.37, 1.0, 1.0), V(0.36, 0.62, 0.99)]); mesh(new THREE.TubeGeometry(c, 40, 0.008, 6), std("#f4f1e8"), g); const t = mesh(rbox(0.26, 0.3, 0.012, 0.005, 1), std("#2f8a4c"), g, 0.36, 0.48, 0.99); t.rotation.x = 0.06; mesh(rbox(0.16, 0.16, 0.014, 0.005, 1), std("#f3e9c4"), t, 0, 0, 0.002); return g;
}

const X3 = [-2.15, -0.35, 1.45], T3 = [10, 25, 45], M3 = [14, 9, 4], LV = 1.15;
export default {
  id: "lab-diffuse", title: { en: "How does the ink spread?", vi: "Mực lan ra trong nước thế nào?" },
  scenes: [
    { name: "Question", dur: 10, en: "Nobody stirs the water, but the ink still spreads out. Why does that happen?", vi: "Không ai khuấy cả, mực vẫn lan ra. Vì sao?", caps: [[0.8, 10, "Nobody stirs. How does the <b>ink</b> spread?"]],
      cam: [[0, [0.6, 2.3, 7.2], [0, 1.6, 0]], [2.2, [0.5, 2.1, 6.6], [0, 1.45, 0]], [5, [0.2, 1.6, 4.9], [0, 0.98, 0]], [10, [-0.5, 1.5, 4.7], [0, 0.95, 0]]] },
    { name: "Diffusion", dur: 14, en: "The particles move in all directions. Ink spreads from where there is a lot of it to where there is less. This is only a model.", vi: "Các hạt chuyển động ngẫu nhiên, nên mực đi từ nơi nồng độ cao đến nơi nồng độ thấp. Đó là sự khuếch tán. Hình chỉ là mô hình phóng to.", caps: [[0.8, 7.2, "Particles move <b>at random</b>."], [3.0, 7.2, "High <b class='hi'>concentration</b> here."], [7.6, 14, "They spread to <b class='lo'>low concentration</b>: <b>diffusion</b>."]], stack: true,
      cam: [[0, [0.2, 0.7, 5.2], [0, 0.2, 0]], [5, [0.7, 0.9, 6.0], [0, 0.25, 0]], [9, [0, 0.9, 7.0], [0, 0.25, 0]], [14, [-0.6, 0.9, 7.0], [0, 0.25, 0]]] },
    { name: "Temperature", dur: 16, en: "The three beakers are the same, except for their temperature. In hotter water, the ink spreads faster. The temperatures are only examples.", vi: "Ba cốc nước giống nhau, chỉ khác nhiệt độ (số liệu ví dụ). Nước càng nóng, mực khuếch tán càng nhanh.", caps: [[0.8, 7, "Same water. Same ink."], [9.4, 16, "Higher temperature: <b class='hi'>faster</b> diffusion."]],
      cam: [[0, [-0.5, 2.6, 8.2], [0.15, 1.0, 0]], [4.5, [0, 2.1, 7.4], [0.2, 0.98, 0]], [12, [0.5, 1.9, 7.4], [0.2, 0.98, 0]], [16, [0.7, 1.9, 7.3], [0.2, 0.98, 0]]] },
    { name: "Bread", dur: 12, en: "Near the bread, there are more of these gas particles, so the smell is stronger. Further away, it is weaker.", vi: "Mùi bánh mì: các hạt khí khuếch tán trong không khí. Càng gần bánh, nồng độ càng cao, mùi càng mạnh.", caps: [[0.8, 12, "Bread smell: gas particles <b>diffuse</b> through air."]],
      cam: [[0, [1.9, 1.9, 4.4], [-0.1, 0.55, 0]], [4, [1.9, 1.9, 5.2], [0, 0.85, 0]], [12, [1.0, 1.9, 6.4], [0.1, 1.15, 0]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "These two tea bags are the same, and so is the time. Which cup is hotter?", ans: "The darker one! Hotter water means faster diffusion.", vi: "Hai túi trà giống nhau, ngâm cùng thời gian. Cốc nào nóng hơn?", caps: [[0.6, 10, "Same tea. Same time."], [2.4, 10, "Which water is <b>hotter</b>?"], [10.5, 14, "<b class='big'>The darker one!</b>"]],
      cam: [[0, [0.3, 2.0, 5.9], [0, 0.72, 0]], [10, [-0.3, 1.8, 5.6], [0, 0.72, 0]], [12.5, [0.5, 1.7, 4.9], [0.45, 0.8, 0]]] }
  ],
  async build(S) {
    const { scene } = S, bg = room(), bgW = room(true, 8), bgM = backdrop((c) => { const l = c.createRadialGradient(480, 250, 0, 480, 250, 620); l.addColorStop(0, "#2a6484"); l.addColorStop(1, "#071824"); c.fillStyle = l; c.fillRect(0, 0, 960, 540); }), table = bench(16, 7, "#8f6240"); scene.add(table); const INK = ["#4a5cf0", "#140c66"];
    // opening glass
    const tum = flat(vessel([[0.7, 0], [0.73, 0.05], [0.84, 1.95]], { wall: 0.05, liquid: "#a9d8ee", opacity: 0.3 })); tum.g.position.y = 0.055; scene.add(tum.g); tum.fill(1.5); const c0 = cloud(0.74, 1.48, ...INK); tum.g.add(c0.mesh);
    const drop = mesh(new THREE.LatheGeometry([[0.001, -0.055], [0.04, -0.045], [0.055, -0.005], [0.04, 0.04], [0.015, 0.085], [0.001, 0.12]].map((p) => new THREE.Vector2(...p)), 24), new THREE.MeshPhysicalMaterial({ color: "#1c1690", roughness: 0.1, clearcoat: 1 }), scene);
    const pip = new THREE.Group(); scene.add(pip); const pg = mesh(new THREE.LatheGeometry([[0.018, 0], [0.026, 0.1], [0.035, 0.4], [0.075, 0.55], [0.08, 1.5], [0.06, 1.55]].map((p) => new THREE.Vector2(...p)), 32), glass("#e9f7fb", 2), pip); pg.renderOrder = 6; pg.castShadow = false; mesh(new THREE.LatheGeometry([[0.001, 0.02], [0.02, 0.1], [0.028, 0.4], [0.066, 0.56], [0.068, 0.95], [0.001, 0.95]].map((p) => new THREE.Vector2(...p)), 28), std("#1c1690", { roughness: 0.2 }), pip); mesh(new THREE.LatheGeometry([[0.085, 1.45], [0.1, 1.47], [0.1, 1.6], [0.13, 1.72], [0.15, 1.95], [0.12, 2.15], [0.05, 2.24], [0.001, 2.25]].map((p) => new THREE.Vector2(...p)), 32), std("#b8402f", { roughness: 0.7 }), pip);
    // model
    const R = rng(17), r = 0.185, a = [], X = 4.1, Y0 = -1.25, Y1 = 2.35, Z0 = -1.3, Z1 = 0.5, NI = 95, n = S.hq ? 640 : 480;
    for (let k = 0; k < NI; k++) { const y = 1 - 2 * (k + 0.5) / NI, f = k * 2.39996, q = 0.2 + 0.95 * Math.cbrt(R()); a.push({ x: Math.cos(f) * Math.sqrt(1 - y * y) * q * 1.1, y: 0.45 + y * q, z: -0.3 + Math.sin(f) * Math.sqrt(1 - y * y) * 0.7 * q, r, ink: 1, tx: (R() * 2 - 1) * 3.6, ty: Y0 + 0.3 + R() * 3, tz: 0.3 - R() }); }
    while (a.length < n) { const p = { x: (R() * 2 - 1) * X, y: Y0 + r + R() * (Y1 - Y0 - r), z: Z0 + R() * (Z1 - Z0), r }; if (Math.hypot(p.x / 1.2, p.y - 0.45, (p.z + 0.3) / 0.8) > 1.12) a.push(p); }
    const Q = rng(3), run = bake(a, 15, { box: (p) => { p.x = clamp((p.x + X) / 2 / X) * 2 * X - X; p.y = Math.min(Y1, Math.max(Y0 + r, p.y)); p.z = Math.min(Z1 - r + (p.ink ? 0.1 : 0), Math.max(Z0, p.z)); }, step: (p, i, t) => { const s = lerp(0.3, 0.6, smooth(4, 7.5, t)); p.vx = 0.8 * p.vx + s * (Q() * 2 - 1); p.vy = 0.8 * p.vy + s * (Q() * 2 - 1); p.vz = 0.8 * p.vz + s * (Q() * 2 - 1); if (p.ink) { const g = 0.42 * smooth(4.5, 8.5, t), b = (d) => g * Math.tanh(d); p.vx += b(p.tx - p.x); p.vy += b(p.ty - p.y); p.vz += b(p.tz - p.z); } } });
    const ink = balls(NI, r, "#4a35d6"), wat = balls(n - NI, r, "#8fcbe6"); scene.add(ink.mesh, wat.mesh);
    // three beakers
    const lab = new THREE.Group(); scene.add(lab); const bk = X3.map((x, i) => {
      const b = labBeaker(0.72, 1.7, [], { spout: Math.PI }); b.g.position.set(x, LIFT, 0); lab.add(b.g); b.fill(LV); const c = cloud(0.7, LV - 0.02, ...INK); b.g.add(c.mesh);
      const th = thermometer(60, 2.3); th.g.position.set(x + 0.46, LIFT + 0.05, -0.12); th.g.rotation.z = -0.06; th.set(T3[i]); lab.add(th.g);
      const cv = document.createElement("canvas"); cv.width = 320; cv.height = 128; const q = cv.getContext("2d"); q.fillStyle = "#fffdf5"; q.fillRect(0, 0, 320, 128); q.fillStyle = ["#1c62b8", "#444", "#c8321e"][i]; q.font = "bold 86px Arial"; q.textAlign = "center"; q.textBaseline = "middle"; q.fillText(T3[i] + " °C", 160, 68); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
      const l = mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.27, 16, 1, true, -0.45, 0.9), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), lab, x, LIFT + 1.44, 0); l.castShadow = false; l.renderOrder = 8; return c;
    });
    const sw = stopwatch(); sw.g.position.set(3.0, 0, 0.35); sw.g.rotation.y = -0.3; lab.add(sw.g);
    // bread and its smell
    const br = bread(scene), sm = dots(150, 0.035, new THREE.MeshBasicMaterial({ color: "#fff", toneMapped: false })), am = dots(90, 0.026, new THREE.MeshBasicMaterial({ color: "#fff", toneMapped: false })), B = rng(41), sp = [], ap = [], C1 = new THREE.Color("#ffc25c"), C2 = new THREE.Color("#8fb4c4"); scene.add(sm.mesh, am.mesh);
    for (let k = 0; k < 150; k++) sp.push({ t0: k / 150 * 9 - 1.5, x: -1.7 + B() * 2.3, z: (B() - 0.5) * 0.9, a: B() * 6.283, e: B() * 1.5 - 0.25, s: 0.5 + B() * 0.75, f: [B(), B(), B()] }); for (let k = 0; k < 90; k++) ap.push([(B() * 2 - 1) * 4, 0.35 + B() * 3, (B() * 2 - 1) * 1.6, B() * 6, B() * 6, B() * 6]);
    // tea
    const tea = new THREE.Group(); scene.add(tea); const cups = [-1.02, 1.02].map((x, i) => { const v = flat(vessel([[0.66, 0], [0.7, 0.05], [0.74, 1.6]], { wall: 0.05, liquid: "#cfe6ea", opacity: 0.3 })); v.g.position.set(x, 0.055, 0); tea.add(v.g); v.fill(1.3); const c = cloud(0.69, 1.28, "#b4560e", "#4f1c04"), b = teabag(); b.position.set(0, 0.72, 0); b.scale.setScalar(0.85); v.g.add(c.mesh, b); return c; });
    const P = V(0, 0, 0), W = (f, t, s) => Math.sin(t * (1.3 + f[0]) * s + f[1] * 6) + 0.6 * Math.sin(t * (2.9 + 2 * f[2]) * s + f[0] * 6) + 0.35 * Math.sin(t * (6.1 + f[1]) * s + f[2] * 6), ALL = [tum.g, drop, pip, ink.mesh, wat.mesh, lab, br, sm.mesh, am.mesh, tea];
    return function frame(k, t) {
      ALL.forEach((o) => { o.visible = false; }); table.visible = k !== 1; scene.background = k === 1 ? bgM : k === 3 ? bgW : bg; S.hemi.intensity = k === 1 ? 0.7 : 0.55;
      if (k === 0) { tum.g.visible = pip.visible = true; const f = lin(t, 1.6, 2.05), g = smooth(0.9, 1.6, t); drop.visible = t > 0.9 && t < 2.05; drop.scale.setScalar(Math.max(0.05, g)); drop.position.set(0, lerp(2.42, 1.56, f * f), 0); pip.position.set(0, 2.44 + 1.6 * seg(t, 2.4, 4), 0); const q = Math.max(0, t - 2.05); c0.mesh.visible = q > 0; c0.set({ Head: 0.05 + 1.33 * (1 - Math.exp(-q * 0.42)), S: 0.35 + 0.24 * q, T: q * 0.09, Amt: 9 / (1 + 0.2 * q), Mix: 0.45 * smooth(3, 8.5, q) }); return; }
      if (k === 1) { [ink, wat].forEach((b, j) => { b.mesh.visible = true; const o = j ? NI : 0, m = j ? n - NI : NI; for (let i = 0; i < m; i++) b.set(i, run.at(o + i, t + 0.6, P)); b.done(); }); return; }
      if (k === 2) { lab.visible = true; const m = 9 * lin(t, 2.6, 14.4); sw.set(m); bk.forEach((c, i) => { const u = clamp(m / M3[i]), on = smooth(1.4, 2.4, t); c.set({ S: 0.2 + 1.25 * Math.pow(u, 0.75), Y: 0.12 + 0.35 * u, T: 0.12 * m + i * 3, Amt: 3.4 * on, Mix: smooth(0.35, 1, u) }); }); return; }
      if (k === 3) {
        br.visible = sm.mesh.visible = am.mesh.visible = true;
        sp.forEach((s, i) => { const q = Math.max(0, t - s.t0), d = 0.75 * Math.sqrt(q) * s.s, c = Math.cos(s.e); P.set(s.x + Math.cos(s.a) * c * d + 0.12 * W(s.f, t, 1), 0.95 + Math.abs(Math.sin(s.e)) * d + 0.12 * W([s.f[1], s.f[2], s.f[0]], t, 1) + 0.05 * q, s.z + Math.sin(s.a) * c * d * 0.7 + 0.1 * W([s.f[2], s.f[0], s.f[1]], t, 1)); sm.set(i, P, smooth(0, 0.8, q), C1); }); sm.done();
        ap.forEach((s, i) => { const f = [s[3] / 6, s[4] / 6, s[5] / 6]; P.set(s[0] + 0.3 * W(f, t, 0.9), s[1] + 0.3 * W([f[1], f[2], f[0]], t, 0.9), s[2] + 0.2 * W([f[2], f[0], f[1]], t, 0.9)); am.set(i, P, 1, C2); }); am.done(); return;
      }
      tea.visible = true; const q = lin(t, 0, 10); cups[0].set({ S: 0.36 + 0.14 * q, Y: 0.5, T: 0.5 * q, Amt: 0.55, Mix: 0.05 + 0.1 * q }); cups[1].set({ S: 0.7 + 0.6 * q, Y: 0.55, T: 2 + 0.9 * q, Amt: 3.2, Mix: 0.35 + 0.55 * q });
    };
  }
};
