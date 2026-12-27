// Film "Which candle lost more?" - Mathematics 8, topic 10.1 Percentage increases and decreases.
// Two candles that both burn down by 6 cm, a dough that rises in a jar, a baker's trays. All heights are drawn to scale, the cookies are counted.
import { THREE, V, clamp, lerp, seg, rng, real, LOOKS, mesh, sphere, cyl, std, vessel } from "./core.js";
import { tex, tag, dim, slab, show, room } from "./m7-1-6.js";
import { fr } from "./m7-7-3.js";
import { rbox, lathe } from "./lab-emag.js";
import { flame } from "./lab-metalacid.js";
import { halo } from "./lab-candle.js";
import { bokeh } from "./m7-15-5.js";
import { pencil } from "./m7-14-1.js";
import { shade, many } from "./m8-2-4.js";

const BLUE = "#1766b0", OR = "#c2410c", DARK = "#17222d", TAU = Math.PI * 2;
const pct = (a, b) => Math.round(a / b * 1000) / 10;
// ---- candles, cm: both lose LO
const LO = 6, CA = [30, 12], CP = CA.map((h) => pct(LO, h)), UC = 1 / 6;   // 20 %, 50 %
// ---- dough, cm
const D0 = 8, D1 = 14, DP = pct(D1 - D0, D0), UD = 1 / 4;   // 75 %
// ---- cookies
const N0 = 20, INC = 30, COLS = 10, ROWS = N0 / COLS, MORE = N0 * INC / 100;   // one column = 10 %, 6 more
// ---- pencil, cm
const Q0 = 16, Q1 = 12, QP = pct(Q0 - Q1, Q0), UQ = 0.5;   // 25 %

LOOKS.m8101Dough = `vec2 c = cells(q * vec3(5., 4., 5.)); float n = fbm(q * 2.2), b = smoothstep(.34, .12, c.x) * smoothstep(.45, .62, vn(q * 3.1)), s = vn(q * 40.); hgt = .014 * n - .030 * b + .002 * s; tint = mix(vec3(.94 + .10 * n), vec3(.74, .66, .54), b * .75);`;
LOOKS.m8101Tile = `vec2 u = q.xy * vec2(.62, 1.24); u.x += .5 * mod(floor(u.y), 2.); vec2 f = fract(u); float m = smoothstep(.0, .035, min(f.x, 1. - f.x) * 2.) * smoothstep(.0, .035, min(f.y, 1. - f.y)), n = vn(q * 1.7); hgt = .03 * m + .010 * n; tint = mix(vec3(.72, .70, .66), vec3(.96 + .06 * h3(vec3(floor(u), 1.))), m);`;
LOOKS.m8101Marble = `float n = fbm(q * .9 + 2.), v = abs(vn(q * vec3(1.1, 1., 1.7) + 2.4 * n) - .5); hgt = 0.; tint = mix(vec3(.66, .68, .71), vec3(1.), smoothstep(.0, .11, v)) * (.93 + .1 * n);`;
LOOKS.m8101Cookie = `float n = fbm(q * 7.), s = vn(q * 38.), r = smoothstep(.0, .035, abs(vn(q * vec3(9., 3., 9.)) - .5)); hgt = .016 * n + .006 * s + .008 * r; tint = mix(vec3(.72, .55, .38), vec3(1.10, 1.04, .94), n * 1.25) * (.9 + .12 * s) * (.86 + .14 * r);`;

export default {
  id: "m8-10-1", book: "8", sec: "10.1", poster: 2, title: { en: "Which candle lost more?", vi: "Hai cây nến cùng ngắn đi 6 cm: phần trăm giảm có bằng nhau không?" },
  scenes: [
    { name: "Question", dur: 10, en: "One candle is tall, the other is short. Both get 6 centimetres shorter. Is it really the same change?", vi: "Một cây nến cao, một cây nến thấp. Sau vài giờ, cả hai cùng ngắn đi 6 cm. Mức giảm có như nhau không?", caps: [[0.7, 10, `Both candles lose ${LO} cm. Is it the <b>same change</b>?`]],
      cam: [[0, [-5.2, 3.6, 13.8], [-0.2, 3.3, 0]], [10, [0.6, 3.6, 14.6], [0.45, 2.7, 0]]] },
    { name: "Absolute change", dur: 9, flow: true, en: "The absolute change is the difference between the two heights. For both candles, it is 6 centimetres.", vi: "Mức thay đổi tuyệt đối (absolute change) là hiệu của hai chiều cao: ở cả hai cây đều là 6 cm.", caps: [[0.6, 9, `<b>Absolute change</b>: ${CA[0]} − ${CA[0] - LO} = <b>${LO} cm</b>, ${CA[1]} − ${CA[1] - LO} = <b>${LO} cm</b>`]],
      cam: [[0, [0.6, 3.6, 14.6], [0.45, 2.7, 0]], [9, [1.6, 3.5, 14.4], [0.6, 2.7, 0]]] },
    { name: "Percentage decrease", dur: 16, flow: true, en: "Now compare the decrease with the original height. The tall candle loses 1 part out of 5, which is 20%. The short one loses half, which is 50%.", vi: "Phần trăm giảm = mức giảm chia cho chiều cao ban đầu, nhân 100%. Cây cao: 6 cm là 1 trong 5 phần. Cây thấp: 6 cm là 1 trong 2 phần.", caps: [[0.6, 4.2, "Compare each change with the <b>original</b> height."], [4.5, 9.6, `<b>Percentage decrease</b>: ${fr(LO, CA[0])} × 100% = <b class='big'>${CP[0]}%</b>`], [9.9, 16, `Short candle: ${fr(LO, CA[1])} × 100% = <b class='big'>${CP[1]}%</b>`]],
      cam: [[0, [1.6, 3.5, 14.4], [0.6, 2.7, 0]], [16, [-0.8, 3.4, 14.4], [0.55, 2.7, 0]]] },
    { name: "Percentage increase", dur: 15, flow: true, en: "The dough was 8 centimetres high, and the red band marks that height. It rises 6 centimetres. Divide 6 by the original 8 to get a 75% increase.", vi: "Khối bột bánh mì nở từ 8 cm lên 14 cm. Dây chun đỏ giữ mức ban đầu. Mức tăng 6 cm, chia cho mức ban đầu 8 cm.", caps: [[0.6, 4.6, `Dough rises from ${D0} cm to ${D1} cm.`], [4.9, 8.2, `Increase: ${D1} − ${D0} = <b class='hi'>${D1 - D0} cm</b>`], [8.5, 15, `<b>Percentage increase</b>: ${fr(D1 - D0, D0)} × 100% = <b class='big'>${DP}%</b>`]],
      cam: [[0, [-3.4, 3.5, 10.4], [0.2, 2.2, 0]], [6, [-0.6, 3.3, 11.2], [0.3, 2.1, 0]], [15, [0.9, 3.3, 11.0], [0.4, 2.1, 0]]] },
    { name: "Increase by 30%", dur: 15.5, flow: true, en: "Yesterday the baker made 20 cookies. Today it is 30% more. Each column is 10%, or 2 cookies. So 30% is 6 cookies, and the total is 26.", vi: "Hôm qua thợ làm bánh nướng 20 chiếc. Hôm nay tăng 30%. Mỗi cột là 10% (2 chiếc), nên 30% là 6 chiếc.", caps: [[0.6, 4.4, `<b>Increase</b> ${N0} cookies by <b class='hi'>${INC}%</b>.`], [4.7, 9.4, `${INC}% of ${N0} = ${INC / 100} × ${N0} = <b class='hi'>${MORE}</b>`], [9.7, 15.5, `${N0} + ${MORE} = <b class='big'>${N0 + MORE} cookies</b>`]],
      cam: [[0, [-4.6, 3.4, 6.0], [-1.5, 0, 0.1]], [4.0, [-1.9, 9.4, 8.2], [-1.8, 0, 0.4]], [8.4, [-0.2, 11.6, 9.4], [0, 0, 0.4]], [15.5, [0.5, 11.8, 9.2], [0, 0, 0.4]]] },
    { name: "Quiz", dur: 14, quiz: [4, 10], cutAtAnswer: false, en: "The pencil was 16 centimetres long. Now it is 12. What is the percentage decrease from the original?", ans: "Right! Four out of 16 is 25%.", vi: "Bút chì mới dài 16 cm, bây giờ còn 12 cm. Nhớ chia cho chiều dài ban đầu.", caps: [[0.6, 10, `Pencil: ${Q0} cm, now ${Q1} cm. <b>Percentage decrease</b>?`], [10.5, 14, `${fr(Q0 - Q1, Q0)} × 100% = <b class='big'>${QP}%</b>`]],
      cam: [[0, [-1.6, 8.0, 6.6], [0, 0, 0.35]], [14, [1.4, 8.6, 5.8], [0, 0, 0.35]]] }
  ],
  async build(S) {
    const { scene } = S, C = candles(S), D = dough(S), K = cookies(S), Q = desk(S), night = bokeh("#3a2c36", "#1d1a28", "#0b0c14", ["rgba(255,190,90,.40)", "rgba(255,140,70,.30)", "rgba(255,225,160,.30)", "rgba(120,140,220,.18)"], 12), day = room("#e9ecec", "#c4cdcf", "#8a979b");
    return function frame(k, t, time) {
      const c = k < 3; C.g.visible = c; C.lights.forEach((l) => { l.intensity = 0; }); D.g.visible = k === 3; K.g.visible = k === 4; Q.g.visible = k === 5; scene.background = c ? night : day; shade(S, k === 4 ? 9 : 7);
      S.key.color.set(c ? "#ffd9ae" : "#fff3e2"); S.key.intensity = c ? 0.75 : k === 3 ? 2.2 : 2.5; S.key.position.set(c ? 5 : -5, 9, 7); S.hemi.intensity = c ? 0.28 : 0.75; S.rim.intensity = c ? 0.8 : 0.4; S.fill.intensity = c ? 0.25 : 0.5; scene.environmentIntensity = c ? 0.22 : 0.55;
      if (c) C.pose(k, t, time); else if (k === 3) D.pose(t); else if (k === 4) K.pose(t); else Q.pose(t);
    };
  }
};

// ------------------------------------------------------------------ two candles: 1 unit = 6 cm
function candles(S) {
  const g = new THREE.Group(), J = rng(8); S.scene.add(g); const tb = mesh(new THREE.BoxGeometry(40, 0.3, 14), real("wood", "#6a4028", { roughness: 0.35, clearcoat: 0.5, clearcoatRoughness: 0.25 }), g, 0, -0.15, -1); tb.castShadow = false;
  const BY = 0.34, wax = (c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.42, clearcoat: 0.3, clearcoatRoughness: 0.4 }), brass = real("brass", "#c08a3a", { metalness: 0.85, roughness: 0.32 }), glowT = tex(8, 128, (c, w, h) => { const l = c.createLinearGradient(0, 0, 0, h); l.addColorStop(0, "#ffffff"); l.addColorStop(0.35, "#7a4a22"); l.addColorStop(1, "#000000"); c.fillStyle = l; c.fillRect(0, 0, w, h); });
  const lights = [], cs = CA.map((h0, i) => {
    const x = [-3.0, 3.0][i], R = 0.56, o = new THREE.Group(); g.add(o); o.position.x = x; mesh(lathe([[0, 0], [1.0, 0], [1.04, 0.05], [0.9, 0.1], [0.5, 0.16], [0.42, 0.22], [0.86, 0.28], [0.98, 0.40], [0.93, 0.40], [0.80, 0.33], [0, 0.33]], 64), brass, o);
    const col = ["#f3e6cc", "#d9e3e0"][i], body = mesh(cyl(R, R * 1.01, 1, 56), wax(col), o), top = new THREE.Group(); o.add(top); const tm = wax(col); tm.emissive = new THREE.Color("#ff9a45"); tm.emissiveMap = glowT; tm.emissiveIntensity = 0.85; const prof = [[R, -0.9], [R, -0.12], [R * 0.99, -0.02], [R * 0.93, 0.0], [R * 0.82, -0.04], [R * 0.6, -0.12], [R * 0.25, -0.15], [0, -0.15]], TG = lathe(prof, 56), uv = TG.attributes.uv, ps = TG.attributes.position; for (let q = 0; q < uv.count; q++) uv.setXY(q, 0.5, clamp((ps.getY(q) + 0.9) / 0.9)); mesh(TG, tm, top);
    mesh(cyl(R * 0.62, R * 0.62, 0.012, 40), new THREE.MeshPhysicalMaterial({ color: "#ffdf9c", roughness: 0.05, clearcoat: 1, emissive: "#ff9a35", emissiveIntensity: 0.6 }), top, 0, -0.115, 0); const wk = mesh(cyl(0.022, 0.026, 0.3, 10), std("#241a14", { roughness: 1 }), top, 0.01, 0.0, 0); wk.rotation.z = -0.12;
    // drips run down the side
    const dr = [0, 1, 2, 3].map((n) => { const a = 0.5 + n * 1.35 + J() * 0.6, l = 0.35 + 0.65 * J(), r = 0.055 + 0.02 * J(), d = mesh(lathe([[0, -l - r * 1.1], [r * 1.2, -l - r * 0.5], [r * 1.25, -l], [r * 0.8, -l * 0.7], [r * 0.75, -0.05], [r * 0.4, 0], [0, 0.01]], 16), wax(col), top, Math.cos(a) * (R + 0.006), -0.03, Math.sin(a) * (R + 0.006)); return { d, l }; });
    const f = flame(top, 0.27, 0.95, 0, i + 1); f.position.set(0.02, 0.07, 0); const ha = halo(3.0); ha.position.set(0, 0.5, 0); top.add(ha); const li = new THREE.PointLight("#ffb066", 0, 12, 1.5); li.position.set(0, 0.6, 0.25); top.add(li); lights.push(li);
    // what it was: a pale outline and a ruler of equal parts of 6 cm
    const gh = mesh(cyl(R, R, LO * UC, 48, 1), new THREE.MeshBasicMaterial({ color: "#ffb070", transparent: true, opacity: 0.2, depthWrite: false }), o); gh.castShadow = false; gh.renderOrder = 4; const rg = mesh(new THREE.TorusGeometry(R, 0.018, 8, 60), new THREE.MeshBasicMaterial({ color: "#ffc48a", toneMapped: false, transparent: true }), o); rg.rotation.x = Math.PI / 2; rg.castShadow = false;
    const n = h0 / LO, sd = -1.35, parts = Array.from({ length: n }, (_, j) => { const top1 = j === n - 1, b = mesh(rbox(0.26, LO * UC - 0.035, 0.1, 0.03, 0.02), new THREE.MeshStandardMaterial({ color: top1 ? "#f08a2c" : "#3f86cf", roughness: 0.5, emissive: top1 ? "#f08a2c" : "#3f86cf", emissiveIntensity: 0.55 }), o, sd, BY + (j + 0.5) * LO * UC, 0.3); const l = tag(CP[i] + "%", top1 ? OR : BLUE, 0.46); o.add(l); l.position.set(sd - 0.72, BY + (j + 0.5) * LO * UC, 0.3); return { b, l, top1 }; });
    const xr = 1.0, dO = dim(V(xr + 1.5, BY, 0.3), V(xr + 1.5, BY + h0 * UC, 0.3), "#ffffff", o, 0.024), dL = dim(V(xr, BY + (h0 - LO) * UC, 0.3), V(xr, BY + h0 * UC, 0.3), "#ffb070", o, 0.026), tO = tag(h0 + " cm", DARK, 0.5), tL = tag(LO + " cm", OR, 0.5); o.add(tO, tL); tO.position.set(xr + 2.12, BY + h0 * UC * (i ? 0.3 : 0.56), 0.3); tL.position.set(xr + 0.68, BY + (h0 - LO / 2) * UC, 0.35);
    return { h0, body, top, f, ha, li, dr, gh, rg, parts, dO, dL, tO, tL };
  });
  return { g, lights, pose(k, t, time) {
    const u = k === 0 ? seg(t, 2.6, 7.6) : 1; cs.forEach((c, i) => {
      const h = (c.h0 - LO * u) * UC, tl = Math.min(0.9, h); c.body.visible = h > 0.91; c.body.scale.y = Math.max(0.01, h - 0.88); c.body.position.y = BY + (h - 0.88) / 2; c.top.position.y = BY + h; void tl; c.f.set(time * 1.0 + i * 3, 1, 0.27, 0.95 + 0.05 * Math.sin(time * 5 + i)); c.ha.material.opacity = 0.42 + 0.03 * Math.sin(time * 7 + i * 2); c.li.intensity = 8 + 0.7 * Math.sin(time * 9 + i * 2) + 0.5 * Math.sin(time * 14 + i); c.dr.forEach(({ d, l }, n) => { d.scale.y = Math.min(1, (h - 0.05) / (l * 1.2)) * lerp(0.6, 1, clamp(u * 1.2 - n * 0.12)); });
      const p = k === 0 ? clamp(u * 3) : 1; c.gh.visible = c.rg.visible = p > 0.02; c.gh.scale.y = Math.max(0.01, u); c.gh.position.y = BY + h + LO * u * UC / 2; c.gh.material.opacity = 0.2 * p; c.rg.position.y = BY + c.h0 * UC; c.rg.material.opacity = 0.9 * p;
      const a = k === 0 ? seg(t, 8.0, 8.8) : 1; c.dL.userData.set(a); show(c.tL, k === 0 ? seg(t, 8.5, 9.1) : 1); const b = k === 0 ? 0 : k === 1 ? seg(t, 0.8 + i * 0.5, 1.8 + i * 0.5) : 1; c.dO.userData.set(b); show(c.tO, clamp(b * 2 - 1));
      c.parts.forEach((q, j) => { const s = k === 2 ? seg(t, (i ? 10.1 : 4.7) + j * 0.35, (i ? 10.6 : 5.2) + j * 0.35) : 0; q.b.visible = s > 0.01; q.b.scale.setScalar(Math.max(0.01, s)); show(q.l, s); });
    });
  } };
}

// ------------------------------------------------------------------ dough in a jar: 1 unit = 4 cm
function dough(S) {
  const g = new THREE.Group(); S.scene.add(g); const top = mesh(new THREE.BoxGeometry(36, 0.3, 8), real("m8101Marble", "#e9e7e2", { roughness: 0.25, clearcoat: 0.5 }), g, 0, -0.15, 0.6); top.castShadow = false; const wl = mesh(new THREE.PlaneGeometry(40, 20), real("m8101Tile", "#dfe9e6", { roughness: 0.22, clearcoat: 0.6 }), g, 0, 8, -3.2); wl.castShadow = false;
  const R = 1.18, jar = vessel([[R * 0.9, 0.06], [R, 0.16], [R, 4.25], [R * 0.93, 4.45], [R * 0.93, 4.7]], { wall: 0.05 }); g.add(jar.g); jar.liquid.visible = false; jar.g.position.y = 0.05;
  const Y0 = 0.12, dm = real("m8101Dough", "#f0dfbd", { roughness: 0.7 }), bG = cyl(R * 0.985, R * 0.985, 1, 56, 1), bp = bG.translate(0, 0.5, 0).attributes.position, by = Array.from({ length: bp.count }, (_, i) => bp.getY(i)), body = mesh(bG, dm, g), dome = mesh(new THREE.SphereGeometry(R * 0.985, 56, 20, 0, TAU, 0, Math.PI / 2), dm, g); body.castShadow = true; dome.scale.y = 0.24;
  const band = mesh(new THREE.TorusGeometry(R + 0.075, 0.035, 12, 72), std("#d8281f", { roughness: 0.5 }), g, 0, Y0 + D0 * UD, 0); band.rotation.x = Math.PI / 2; band.scale.z = 2.2; const wire = std("#b9c0c4", { metalness: 0.9, roughness: 0.3 }); const nk = mesh(new THREE.TorusGeometry(R * 0.98 + 0.05, 0.028, 10, 64), wire, g, 0, 4.42, 0); nk.rotation.x = Math.PI / 2;
  { const cl = mesh(lathe([[0, 0], [1.32, 0], [1.36, 0.05], [1.3, 0.12], [0, 0.16]], 56), real("m8101Cookie", "#efe9dc", { roughness: 0.95 }), g, 0, 4.76, 0); void cl; }
  // ruler of equal parts of 2 cm (25 % each), on the left; measures on the right
  const PT = 2, np = D1 / PT, one = pct(PT, D0), parts = Array.from({ length: np }, (_, i) => { const old = i < D0 / PT, c = old ? "#3f86cf" : "#f08a2c", b = mesh(rbox(0.26, PT * UD - 0.03, 0.1, 0.03, 0.02), std(c, { emissive: c, emissiveIntensity: 0.25 }), g, -1.75, Y0 + (i + 0.5) * PT * UD, 0.4), l = tag(one + "%", old ? BLUE : OR, 0.36); g.add(l); l.position.set(-2.32, Y0 + (i + 0.5) * PT * UD, 0.4); return { b, l, old }; });
  const d0 = dim(V(1.7, Y0, 0.4), V(1.7, Y0 + D0 * UD, 0.4), "#1f77c8", g, 0.024), d1 = dim(V(2.95, Y0, 0.4), V(2.95, Y0 + D1 * UD, 0.4), DARK, g, 0.024), dd = dim(V(1.7, Y0 + D0 * UD, 0.4), V(1.7, Y0 + D1 * UD, 0.4), "#e8590c", g, 0.026), t0 = tag(D0 + " cm", BLUE, 0.44), t1 = tag(D1 + " cm", DARK, 0.44), td = tag("+ " + (D1 - D0) + " cm", OR, 0.44); g.add(t0, t1, td); t0.position.set(2.28, Y0 + D0 * UD / 2, 0.4); t1.position.set(3.55, Y0 + D1 * UD * 0.5, 0.4); td.position.set(2.33, Y0 + (D0 + D1) / 2 * UD, 0.4);
  // rolling pin, bowl of flour, eggs
  const wd = real("wood", "#d6a568", { roughness: 0.6 }), pin = new THREE.Group(); g.add(pin); const pg = lathe([[0, -2.6], [0.12, -2.58], [0.19, -2.4], [0.16, -2.0], [0.12, -1.75], [0.12, -1.72], [0.4, -1.7], [0.43, -1.6], [0.43, 1.6], [0.4, 1.7], [0.12, 1.72], [0.12, 1.75], [0.16, 2.0], [0.19, 2.4], [0.12, 2.58], [0, 2.6]], 40); pg.rotateZ(Math.PI / 2); mesh(pg, wd, pin); body.frustumCulled = false; pin.position.set(-5.0, 0.43, -0.7); pin.rotation.y = 0.32;
  const bw = new THREE.MeshPhysicalMaterial({ color: "#3f6f8f", roughness: 0.25, clearcoat: 0.9, side: THREE.DoubleSide }); mesh(lathe([[0, 0], [0.7, 0], [0.72, 0.08], [1.15, 0.5], [1.42, 1.15], [1.46, 1.2], [1.38, 1.18], [1.08, 0.55], [0, 0.2]], 56), bw, g, 5.35, 0, -1.2); const fl = mesh(new THREE.SphereGeometry(1.32, 48, 16, 0, TAU, 0, Math.PI / 2), real("m8101Dough", "#faf7ef", { roughness: 1 }), g, 5.35, 0.92, -1.2); fl.scale.y = 0.35; const eg = new THREE.SphereGeometry(0.36, 32, 24); { const p = eg.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 0.36; p.setY(i, y * 0.36 * 1.3); const k = 1 - 0.13 * y; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } eg.computeVertexNormals(); } for (const [x, z, r] of [[4.35, 0.45, 0.4], [5.1, 0.75, 2.2], [-3.4, 0.9, 1.3]]) { const e = mesh(eg, std("#dca57c", { roughness: 0.6 }), g, x, 0.355, z); e.rotation.set(0, r, 1.5); }
  return { g, pose(t) {
    const h = lerp(D0, D1, seg(t, 1.2, 4.6)) * UD, dy = 0.24 * R * 0.985; for (let i = 0; i < by.length; i++) bp.setY(i, by[i] * h); bp.needsUpdate = true; body.position.y = Y0; dome.position.y = Y0 + h; void dy;
    d0.userData.set(seg(t, 0.5, 1.2)); show(t0, seg(t, 0.9, 1.4)); d1.userData.set(seg(t, 4.5, 5.3)); show(t1, seg(t, 5.0, 5.5)); dd.userData.set(seg(t, 5.6, 6.6)); show(td, seg(t, 6.2, 6.8)); parts.forEach((q, i) => { const T = q.old ? 8.6 + i * 0.3 : 10.2 + (i - D0 / PT) * 0.4, p = seg(t, T, T + 0.45); q.b.visible = p > 0.01; q.b.scale.setScalar(Math.max(0.01, p)); show(q.l, p); });
  } };
}

// ------------------------------------------------------------------ baker's trays: every column is 10 % of the first tray
function cookies(S) {
  const g = new THREE.Group(), J = rng(31); S.scene.add(g); const tb = mesh(new THREE.BoxGeometry(44, 0.3, 26), real("wood", "#b98a5c", { roughness: 0.7 }), g, 0, -0.35, -2); tb.castShadow = false; const mt = std("#3b3f44", { metalness: 0.55, roughness: 0.42 }), pp = real("m8101Dough", "#f3ead6", { roughness: 0.9 });
  const tray = (n) => { const o = new THREE.Group(), w = n + 0.24, d = ROWS + 0.35; g.add(o); mesh(slab(w, 0.08, d, 0.03), mt, o, 0, -0.18, 0); for (const s of [-1, 1]) { mesh(rbox(w + 0.08, 0.2, 0.06, 0.03, 0.02), mt, o, 0, -0.06, s * d / 2); const e = mesh(rbox(d, 0.2, 0.06, 0.03, 0.02), mt, o, s * w / 2, -0.06, 0); e.rotation.y = Math.PI / 2; } mesh(new THREE.BoxGeometry(w - 0.1, 0.012, d - 0.1), pp, o, 0, -0.092, 0); return o; };
  const A = tray(COLS), nc = MORE / ROWS, B = tray(nc), GAP = 0.42, tot = COLS + nc + GAP, xa = -tot / 2 + COLS / 2, xb = tot / 2 - nc / 2; A.position.x = xa;
  const cg = new THREE.SphereGeometry(0.42, 40, 20), cp = cg.attributes.position; for (let i = 0; i < cp.count; i++) { const y = cp.getY(i); cp.setY(i, y > 0 ? y * 0.36 : y * 0.16); } cg.computeVertexNormals(); const cm = real("m8101Cookie", "#d59a55", { roughness: 0.85 }), chip = sphere(0.06, 12, 8), hm = std("#ffffff", { roughness: 0.35 });
  const cook = (par, x, z) => { const o = new THREE.Group(); par.add(o); o.position.set(x + (J() - 0.5) * 0.06, -0.02, z + (J() - 0.5) * 0.06); o.rotation.y = J() * 6; const m = mesh(cg, cm, o); m.scale.set(0.96 + 0.08 * J(), 1, 0.96 + 0.08 * J()); const L = []; for (let k = 0; k < 9; k++) { const r = 0.34 * Math.sqrt((k + 0.4) / 9), a = k * 2.4 + J(), y = 0.42 * 0.36 * Math.sqrt(1 - (r / 0.42) ** 2); L.push([V(r * Math.cos(a), y, r * Math.sin(a)), [J(), J() * 6, J()], V(0.85 + J() * 0.5, 0.75, 0.85 + J() * 0.5), ["#3a1e10", "#4a2715", "#2e170c"][k % 3]]); } many(chip, hm, L, o); return o; };
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) cook(A, c - (COLS - 1) / 2, r - (ROWS - 1) / 2); const nw = []; for (let c = 0; c < nc; c++) for (let r = 0; r < ROWS; r++) nw.push(cook(B, c - (nc - 1) / 2, r - (ROWS - 1) / 2));
  const zf = ROWS / 2 + 0.55, zb = -ROWS / 2 - 0.45, y = 0.05, xl = xa - COLS / 2, dA = dim(V(xl, y, zf), V(xl + COLS, y, zf), "#1f77c8", g, 0.03), dB = dim(V(xb - nc / 2, y, zf), V(xb + nc / 2, y, zf), "#e8590c", g, 0.03), tA = tag(`${N0} = 100%`, BLUE, 0.62), tB = tag(`${MORE} = ${INC}%`, OR, 0.62); g.add(tA, tB); tA.position.set(xa, y, zf + 0.5); tB.position.set(xb, y, zf + 0.5);
  const ten = Array.from({ length: COLS }, (_, i) => { const o = tag(100 / COLS + "%", BLUE, 0.5); g.add(o); o.position.set(xl + i + 0.5, y, zb - 0.1); return o; }), tn = Array.from({ length: nc }, (_, i) => { const o = tag(100 / COLS + "%", OR, 0.5); g.add(o); o.position.set(xb + i - (nc - 1) / 2, y, zb - 0.1); return o; });
  return { g, pose(t) { const u = seg(t, 5.0, 7.6); B.visible = t > 4.9; B.position.set(lerp(xb + 9, xb, u), 0, 0); dA.userData.set(seg(t, 1.6, 2.8)); show(tA, seg(t, 2.4, 3.0)); ten.forEach((o, i) => show(o, seg(t, 3.1 + i * 0.09, 3.5 + i * 0.09))); tn.forEach((o, i) => show(o, seg(t, 7.7 + i * 0.3, 8.1 + i * 0.3))); dB.userData.set(seg(t, 8.4, 9.2)); show(tB, seg(t, 8.8, 9.4)); } };
}

// ------------------------------------------------------------------ desk with a new pencil and the used one: 1 unit = 2 cm
function desk(S) {
  const g = new THREE.Group(), J = rng(44); S.scene.add(g); const mat = mesh(new THREE.BoxGeometry(40, 0.2, 26), real("leather", "#2f5a54", { roughness: 0.7 }), g, 0, -0.16, 0); mat.castShadow = false; const pt = tex(1100, 760, (c, w, h) => { c.fillStyle = "#fdfbf3"; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(90,140,190,.28)"; c.lineWidth = 2; for (let y = 60; y < h; y += 50) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } }), sh = mesh(new THREE.BoxGeometry(11.6, 0.05, 7.4), [0, 1, 2, 3, 4, 5].map((i) => new THREE.MeshStandardMaterial(i === 2 ? { map: pt, roughness: 0.9 } : { color: "#eceae0" })), g, 0, -0.03, 0.2); sh.rotation.y = 0.02;
  const r = 0.19, put = (L, z, col) => { const o = pencil(g, L * UQ - 7 * r, r, col), h = new THREE.Group(); g.add(h); h.add(o); o.rotation.z = Math.PI / 2; o.position.set(-Q0 * UQ / 2 + L * UQ, 0, 0); h.position.set(0, r, z); return h; }; put(Q0, -1.15, "#e0a11b"); put(Q1, 0.75, "#e0a11b");
  const x0 = -Q0 * UQ / 2, y = 0.06, a = dim(V(x0, y, -0.55), V(-x0, y, -0.55), "#1f77c8", g, 0.028), b = dim(V(x0, y, 1.35), V(x0 + Q1 * UQ, y, 1.35), "#5b4a8a", g, 0.028), c = dim(V(x0 + Q1 * UQ, y, 1.35), V(-x0, y, 1.35), "#e8590c", g, 0.03), ta = tag(Q0 + " cm", BLUE, 0.5), tb = tag(Q1 + " cm", "#4b3b78", 0.5), tc = tag("− " + (Q0 - Q1) + " cm", OR, 0.5); g.add(ta, tb, tc); ta.position.set(0, y, -0.2); tb.position.set(x0 + Q1 * UQ / 2, y, 1.72); tc.position.set(x0 + (Q0 + Q1) / 2 * UQ, y, 1.72);
  // eraser and shavings
  const er = mesh(rbox(1.1, 0.34, 0.6, 0.08, 0.05), std("#f3f1ea", { roughness: 0.9 }), g, 4.6, 0.17, -2.45); er.rotation.y = 0.4; const sl = mesh(rbox(0.62, 0.36, 0.62, 0.03, 0.02), std("#2f7fc0", { roughness: 0.6 }), g, 4.72, 0.175, -2.5); sl.rotation.y = 0.4; const L = []; for (let k = 0; k < 14; k++) L.push([V(-4.4 + J() * 1.6, 0.06, -2.7 + J() * 0.8), [J() * 2, J() * 6, J() * 2], 0.6 + J() * 0.6, k % 3 ? "#e2bd88" : "#d9971c"]); many(new THREE.RingGeometry(0.06, 0.2, 18, 1, 0, 4.2), std("#ffffff", { side: THREE.DoubleSide, roughness: 0.9 }), L, g);
  return { g, pose(t) { a.userData.set(seg(t, 0.8, 1.8)); show(ta, seg(t, 1.4, 2.0)); b.userData.set(seg(t, 1.8, 2.8)); show(tb, seg(t, 2.4, 3.0)); c.userData.set(seg(t, 10.7, 11.5)); show(tc, seg(t, 11.2, 11.8)); } };
}
