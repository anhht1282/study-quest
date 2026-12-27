// Film "What do your cells look like?" - Science 7, topic 1.2 Animal cells (lab-cheek): a stained slide of cheek cells.
import { THREE, V, clamp, lerp, seg, lin, rng, real, mesh, sphere, cyl, std, studio, glass, liquidMat, bench, LOOKS } from "./core.js";
import { B, buildBody, poseBody } from "./body.js";
import { buildScope, eyeView, slide, coverSlip, lathe, ONION, SY } from "./microscope.js";

LOOKS.cheekCotton = `float n = fbm(q * 22.), f = vn(q * vec3(160., 60., 160.)); hgt = .010 * n + .003 * f; tint = vec3(.86 + .24 * n);`;
const CHEEK = `
  uniform float uKind;
  float grain(vec2 x, float k) { x = mat2(.8, .6, -.6, .8) * x; vec2 i = floor(x), f = fract(x) - .5; float h = h2(i); return h > k ? 0. : 1. - smoothstep(.10, .30, length(f - (vec2(h2(i + 5.), h2(i + 9.)) - .5) * .5)); }
  vec3 pic(vec2 p, float b) {
    vec3 col = vec3(.90, .95, .985) - .03 * f2(p * 2.); col -= .05 * grain(p * 5., .3) * (1. - min(1., b * 2.)); vec2 g = floor(p / 1.02 + .5);
    for (int X = -1; X <= 1; X++) for (int Y = -1; Y <= 1; Y++) { vec2 id = g + vec2(X, Y); float h = h2(id + 3.); bool mid = dot(id, id) < .1; if (h > .80 && !mid) continue; vec2 c = id * 1.02 + (mid ? vec2(0.) : (vec2(h2(id + 11.), h2(id + 17.)) - .5) * .62), d = p - c; float a = atan(d.y, d.x), s = h * 37.;
      float n = 5. + floor(h2(id + 5.) * 3.), sec = 6.2832 / n, aa = mod(a + s, sec) - sec * .5, R = (.50 + .10 * h2(id + 7.)) * mix(1., cos(sec * .5) / cos(aa), .55) * (1. + .07 * sin(a * 2. + s) + .05 * sin(a * 3. - s * 2.)) + .018 * (n2(d * 14. + s) - .5), r = length(d), e = R - r, bl = .008 + b * .16;
      float in1 = smoothstep(-bl, bl, e); if (in1 <= 0.) continue; float amt = 1. / (1. + b * 2.2), gr = f2(d * 13. + s), sp = max(grain(d * 26. + s, .4), .8 * grain(d * 43. + s * 2., .35)), fold = smoothstep(.035, .0, abs(f2(mat2(.6, .8, -.8, .6) * d * 3.4 + s) - .47)) * smoothstep(.12, .3, r);
      vec3 cy = mix(vec3(.60, .77, .94), vec3(.42, .62, .88), gr * .9); cy = mix(cy, vec3(.33, .50, .82), (.34 * fold + .32 * sp) * amt); col = mix(col, col * cy * 1.12, in1 * .92);
      float mem = exp(-pow((e - .010) / (.011 + bl * .7), 2.)); float hi = mid ? clamp(uT * 2. - 3., 0., 1.) : 0.; col = mix(col, mix(vec3(.16, .32, .68), vec3(1., .72, .05), hi), mem * mix(.72, 1., hi) * amt);
      vec2 nq = (d - (mid ? vec2(.05, .02) : (vec2(h2(id + 21.), h2(id + 23.)) - .5) * .22)) * mat2(cos(s), -sin(s), sin(s), cos(s)); float nr = length(nq * vec2(1., 1.28)), nu = 1. - smoothstep(.088 - bl * .3, .094 + bl, nr); col = mix(col, mix(vec3(.07, .12, .44), vec3(.20, .22, .62), f2(d * 40.)), nu * .94 * amt);
      if (mid) col = mix(col, vec3(1., .72, .05), (uT < 1.2 ? uT : 0.) * (1. - smoothstep(.007, .012, abs(nr - .135)))); }
    return col; }
`.replace("uniform float uKind;", "");

function bud(parent) { // cotton bud: the lower tip is at the origin, the stick goes up along y
  const g = new THREE.Group(); parent.add(g); const c = real("cheekCotton", "#ffffff", { roughness: 1, sheen: 1, sheenColor: "#ffffff" }), P = [[0.001, 0], [0.05, 0.012], [0.085, 0.06], [0.095, 0.14], [0.085, 0.25], [0.055, 0.34], [0.034, 0.38], [0.001, 0.38]]; lathe(P, c, g, 0, 0, 0, 40); const t = lathe(P, c, g, 0, 2.9, 0, 40); t.rotation.x = Math.PI; mesh(cyl(0.032, 0.032, 2.4, 20), std("#3f8fd0", { roughness: 0.4 }), g, 0, 1.45, 0); return g;
}
function dropper(parent) { // glass pipette with a rubber teat; the tip is at the origin
  const g = new THREE.Group(); parent.add(g); const b = lathe([[0.018, 0], [0.022, 0.25], [0.03, 0.5], [0.075, 0.68], [0.085, 0.8], [0.085, 1.7], [0.06, 1.75]], glass("#eefaff", 1.8), g); b.renderOrder = 6; b.castShadow = false;
  const L = lathe([[0.001, 0.02], [0.012, 0.03], [0.016, 0.25], [0.024, 0.5], [0.068, 0.68], [0.076, 0.8], [0.076, 1.15], [0.001, 1.15]], new THREE.MeshPhysicalMaterial({ color: "#1236b8", roughness: 0.15, clearcoat: 1 }), g); L.renderOrder = 3; const teat = lathe([[0.1, 0], [0.112, 0.03], [0.1, 0.07], [0.1, 0.12], [0.135, 0.24], [0.15, 0.42], [0.13, 0.62], [0.07, 0.72], [0.001, 0.74]], std("#8e2f2a", { roughness: 0.6 }), g, 0, 1.62, 0); return { g, teat };
}
function page(parent) { // a page of notes and a highlighter pen
  const g = new THREE.Group(); parent.add(g); const c = document.createElement("canvas"); c.width = 1400; c.height = 1000; const q = c.getContext("2d"), bg = () => { q.fillStyle = "#fdfcf6"; q.fillRect(0, 0, 1400, 1000); };
  const T = ["My science notes", "All animals are made of cells. A cell is very", "small, so we use a microscope to look at it.", "The nucleus controls what the cell does.", "The cytoplasm is a jelly inside the cell.", "The cell membrane lets some things in", "and out of the cell."]; let last = -1;
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 16; const X0 = 120, X1 = 1035, Y = 455;
  const draw = (p) => { p = Math.round(p * 200) / 200; if (p === last) return; last = p; bg(); if (p > 0) { q.fillStyle = "#f8ee35"; q.fillRect(X0 - 14, Y - 48, (X1 - X0 + 20) * p, 66); } q.fillStyle = "#1f2937"; T.forEach((l, i) => { q.font = i ? "52px Georgia" : "bold 66px Georgia"; q.fillText(l, X0, i ? 130 + i * 108 + 1 : 120); }); tx.needsUpdate = true; }; draw(0);
  const m = new THREE.MeshStandardMaterial({ map: tx, roughness: 0.85 }), W = 4.2, H = 3.0; for (let i = 0; i < 4; i++) { const s = mesh(new THREE.BoxGeometry(W, 0.012, H), std("#f2f0e6", { roughness: 0.9 }), g, 0, 0.008 + i * 0.013, 0); s.rotation.y = (i - 3) * 0.008; } const top = mesh(new THREE.PlaneGeometry(W, H), m, g, 0, 0.057, 0); top.rotation.x = -Math.PI / 2; top.castShadow = false;
  const pen = new THREE.Group(); g.add(pen); const pi = new THREE.Group(); pi.rotation.set(0.35, 0, -0.62); pen.add(pi); const y = new THREE.MeshPhysicalMaterial({ color: "#f4e311", roughness: 0.35, clearcoat: 0.6 }), k = std("#23262b", { roughness: 0.45 }); const nib = mesh(new THREE.BoxGeometry(0.07, 0.16, 0.14), std("#e8dc1c", { roughness: 0.9 }), pi, 0, 0.07, 0); nib.geometry.translate(0, 0, 0); lathe([[0.075, 0.1], [0.1, 0.14], [0.15, 0.34], [0.16, 0.4], [0.16, 0.46]], k, pi); lathe([[0.16, 0.46], [0.185, 0.5], [0.19, 0.6], [0.19, 1.9], [0.17, 1.98], [0.001, 2.0]], y, pi); lathe([[0.192, 0.9], [0.193, 0.9], [0.193, 1.45], [0.192, 1.45]], k, pi);
  return { g, pose(p, away) { draw(p); pen.position.set(-W / 2 + (lerp(X0 - 10, X1, p) / 1400) * W, 0.06 + away * 1.1, -H / 2 + ((Y - 14) / 1000) * H + 0.02); } };
}

export default {
  id: "lab-cheek", poster: 3, title: { en: "What do your cells look like?", vi: "Tế bào của em trông thế nào?" }, credit: "Anatomy: BodyParts3D © 2008 DBCLS, CC BY-SA 2.1 JP",
  scenes: [
    { name: "Question", dur: 9, en: "Rub a clean cotton bud very gently inside your cheek. It picks up a few cells.", vi: "Dùng tăm bông sạch chà thật nhẹ phía trong má để lấy vài tế bào.", caps: [[0.8, 9, "What do <b>your</b> cells look like?"]], cam: [[0, [5.8, 3.5, 6.6], [0, 2.85, 0.6]], [9, [4.0, 3.5, 5.0], [0, 3.0, 0.8]]] },
    { name: "Stain", dur: 14, stack: true, en: "The slide is a thin piece of glass. We add a drop of methylene blue, a stain that gives the cells colour.", vi: "Chà tăm bông lên lam kính (slide). Nhỏ một giọt xanh methylene (methylene blue) để nhuộm tế bào.", caps: [[0.8, 14, "Rub the bud on a <b>slide</b>."], [6.0, 14, "Add blue <b>stain</b>."]],
      cam: [[0, [0.45, 1.5, 2.7], [0, 0.16, 0]], [5.4, [-0.2, 1.4, 2.6], [0, 0.16, 0]], [8.2, [-0.5, 1.2, 2.6], [0, 0.24, 0]], [14, [-0.3, 1.25, 2.2], [0, 0.0, 0]]] },
    { name: "Cover slip", dur: 10, en: "Put one edge of the thin glass down first. This keeps air bubbles out.", vi: "Hạ lá kính mỏng từ một cạnh xuống để không nhốt bọt khí.", caps: [[0.8, 10, "Lower the <b>cover slip</b> slowly."]], cam: [[0, [-0.3, 0.8, 1.95], [0, 0.06, 0]], [10, [0.4, 0.95, 1.8], [0, 0.0, 0]]] },
    { name: "Look", dur: 15, stack: true, en: "Cheek cells are flat, with an uneven shape. The nucleus takes in the most stain, and the cell membrane is a thin line around the outside.", vi: "Tế bào má dẹt, hình dạng không đều. Nhân (nucleus) bắt màu đậm nhất, màng tế bào (cell membrane) là đường viền mỏng.", caps: [[3.4, 15, "<b>Nucleus</b>: darkest blue."], [9.2, 15, "<b>Cell membrane</b>: thin edge."]],
      cam: [[0, [-0.6, 3.0, 9.4], [0.6, 1.7, 0]], [15, [-1.4, 2.8, 8.6], [0.8, 1.7, 0]]] },
    { name: "Highlighter", dur: 10, en: "A highlighter makes important words easy to find. A stain does the same for parts of a cell.", vi: "Chất nhuộm giống như bút đánh dấu: giúp em thấy ngay phần quan trọng.", caps: [[0.8, 10, "A <b>stain</b> is like a highlighter:"], [4.6, 10, "it helps you see."]], cam: [[0, [0.4, 4.2, 4.6], [0.05, 0.1, 0.2]], [10, [-0.5, 3.6, 3.9], [-0.1, 0.1, 0.1]]] },
    { name: "Quiz", dur: 14, stack: true, quiz: [4, 10], cutAtAnswer: false, en: "Here are two views through a microscope. Which one shows cheek cells, left or right?", ans: "The right one! It has no cell walls.", vi: "Hai hình nhìn qua kính hiển vi. Hình nào là tế bào má?", caps: [[0.6, 10, "Two slides under the microscope."], [2.4, 10, "Which are <b>cheek</b> cells?"], [10.5, 14, "<b class='big'>The right one!</b>"], [11.5, 14, "No cell walls."]], cam: [[0, [0, 3.2, 10], [0, 2.4, 0]], [14, [0.6, 3.2, 10], [0, 2.4, 0]]] }
  ],
  async build(S) {
    const { scene } = S; await buildBody(scene); const bg = studio("#6a8390", "#3a525e", "#18242b"), bgD = studio("#39525f", "#1f313b", "#0c151b"); const top = bench(18, 7, "#8a603d"); scene.add(top); const SC = buildScope(scene), ss = slide(SC.g); ss.position.y = SY - 0.018; coverSlip(ss).position.y = 0.03; const st0 = mesh(cyl(0.17, 0.17, 0.008, 40), liquidMat("#2f6fe0", 0.7), ss, 0, 0.022, 0); st0.castShadow = false;
    const Bd = bud(scene), D = dropper(scene), SL = new THREE.Group(); scene.add(SL); const sl = slide(SL); sl.rotation.y = Math.PI / 2; sl.position.y = 0.02;
    const smear = mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshPhysicalMaterial({ color: "#fff3e2", transparent: true, opacity: 0.4, roughness: 0.25, depthWrite: false }), SL, 0, 0.041, 0); smear.rotation.x = -Math.PI / 2; smear.renderOrder = 4; smear.castShadow = false;
    const blue = new THREE.MeshPhysicalMaterial({ color: "#1c49cf", transparent: true, opacity: 0.86, roughness: 0.06, clearcoat: 1, depthWrite: false }), pud = mesh(new THREE.SphereGeometry(1, 48, 20, 0, 6.2832, 0, Math.PI / 2), blue, SL, 0, 0.041, 0); pud.renderOrder = 4; const drop = mesh(new THREE.LatheGeometry([[0.001, -0.05], [0.03, -0.042], [0.048, -0.012], [0.044, 0.016], [0.022, 0.05], [0.006, 0.085], [0.001, 0.095]].map((p) => new THREE.Vector2(...p)), 28), blue, SL);
    const piv = new THREE.Group(); piv.position.set(-0.21, 0.052, 0); SL.add(piv); const cs = coverSlip(piv); cs.position.x = 0.21; const needle = new THREE.Group(); SL.add(needle); const nd = mesh(cyl(0.004, 0.012, 1.1, 12), std("#cfd6dc", { metalness: 1, roughness: 0.25 }), needle, 0, -0.55, 0); nd.rotation.x = Math.PI; mesh(cyl(0.045, 0.05, 1.1, 20), real("wood", "#9a6236", { roughness: 0.5 }), needle, 0, -1.6, 0);
    const PG = page(scene), E = eyeView(S, CHEEK), EO = eyeView(S, ONION.replace(": onion(p, b);", ": onion(p, b) * vec3(.62, .82, 1.06);"));
    return function frame(k, t) {
      const face = k === 0; B.g.visible = face; top.visible = !face && k !== 5; SC.g.visible = k === 3; SL.visible = k === 1 || k === 2; PG.g.visible = k === 4; Bd.visible = k < 2; D.g.visible = k === 1; scene.background = face || k === 5 ? bgD : bg; let e = { show: 0 }, eo = { show: 0 };
      if (face) { poseBody({ r: 0.3, d: 0.3, skin: 1 }); const i = seg(t, 1.4, 3.6), rub = Math.sin(t * 3.2) * seg(t, 3.4, 4) * (1 - seg(t, 8, 8.6)); Bd.position.set(-0.13 + 0.02 * rub + 0.5 * (1 - i), 3.16 + 0.02 * rub, 0.42 + 1.6 * (1 - i)); Bd.rotation.set(Math.PI / 2 - 0.12, 0, -0.42 + 0.03 * rub); }
      else if (k === 1) { const w = lin(t, 1.8, 4.6), dn = seg(t, 0.4, 1.7), up = seg(t, 4.7, 5.9), x = -0.3 + 0.3 * (1 - Math.cos(w * Math.PI * 3)); Bd.position.set(x, 0.05 + 0.9 * (1 - dn) + 2.2 * up, 0.02); Bd.rotation.set(0.25, 0, -0.95); const sm = clamp(w * 2.6); smear.visible = sm > 0.01; smear.scale.set(0.3 * sm, 0.13, 1); smear.position.x = -0.3 * (1 - sm);
        const a = seg(t, 5.8, 7.6), z = seg(t, 10.6, 12.4), f = lin(t, 8.6, 9.0), gr = seg(t, 7.8, 8.6); D.g.visible = t > 5.7; D.g.position.set(1.4 * (1 - a) + 1.4 * z, 0.62 + 1.4 * (1 - a) + 1.4 * z, 0); D.g.rotation.z = -0.12; D.teat.scale.x = 1 - 0.25 * gr * (1 - z); drop.visible = gr > 0.01 && f < 1; drop.scale.setScalar(gr); drop.position.set(0, lerp(0.54, 0.08, f * f), 0); const s = seg(t, 8.95, 10.2); pud.visible = s > 0.01; pud.scale.set(0.17 * s, 0.05 * s, 0.15 * s); }
      else if (k === 2) { const d = seg(t, 1.6, 7.2), an = lerp(0.95, 0, d); piv.rotation.z = an; smear.visible = false; const s = seg(t, 5.4, 7.6); pud.visible = true; pud.scale.set(lerp(0.17, 0.225, s), lerp(0.05, 0.009, s), lerp(0.15, 0.225, s)); drop.visible = false; const tip = V(-0.21 + 0.42 * Math.cos(an), 0.05 + 0.42 * Math.sin(an), 0), aw = seg(t, 7.4, 8.8); needle.visible = true; needle.position.set(tip.x + 0.01 + aw * 0.9, tip.y + aw * 0.7, 0); needle.rotation.z = Math.PI - 0.85; }
      if (k !== 2) needle.visible = false; piv.visible = k === 2;
      if (k === 3) { SC.set({ light: 1, lens: 2, knob: 1.2 * seg(t, 1.2, 3) }); const z = seg(t, 1.0, 3.6); e = { x: lerp(1.42, 1.15, z), y: lerp(0.2, 0.3, z), r: lerp(0.8, 0.88, z), show: seg(t, 0.4, 1.2), blur: 1.2 * (1 - seg(t, 1.2, 3)), field: lerp(2.3, 0.82, z), t: t < 9.1 ? seg(t, 4.0, 5.0) * (1 - seg(t, 8, 9)) : 1.5 + 0.5 * seg(t, 9.2, 10.2) }; }
      else if (k === 4) PG.pose(seg(t, 1.8, 5.6), Math.max(1 - seg(t, 0.4, 1.6), seg(t, 6.2, 7.8)));
      else if (k === 5) { e = { x: 1.05, y: 0.3, r: 0.86, field: 1.7, ox: 0.5, oy: 0.1 }; eo = { x: -1.05, y: 0.3, r: 0.86, field: 1.5, ox: 2.2, oy: 0.4 }; }
      E.set(e); EO.set(eo);
    };
  }
};
