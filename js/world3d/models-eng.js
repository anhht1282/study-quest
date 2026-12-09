// 🧊 Concept models for Cambridge Lower Secondary English Stage 8 (book "e8"): one small looping story
// diorama per unit, each showing one reading / writing idea. Rules and format: WORLD_GUIDE.md
import { THREE } from "./engine.js";
import { mat, box, cyl, cone, ball, gem, torus, group, tree, textSprite, emojiSprite, bar, arrow } from "./kit.js";

const STONE = 0xb9b2a6, DARK = 0x2b2b3a, WOOD = 0x8a5a2b, SAND = 0xead9a4, WATER = 0x4fb3d9,
  GOLD = 0xf2c14e, WHITE = 0xf7f4ec, RED = 0xd9483b, LAMP = 0xfff0a0, SKIN = 0xf6cfa8;
const P2 = Math.PI * 2;

const at = function (o, x, y, z) { o.position.set(x, y, z); return o; };
const rot = function (o, x, y, z) { o.rotation.set(x || 0, y || 0, z || 0); return o; };
const scl = function (o, x, y, z) { o.scale.set(x, y === undefined ? x : y, z === undefined ? x : z); return o; };
const cl = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };
const sm = function (x) { const v = cl(x); return v * v * (3 - 2 * v); };
/** smooth 0 → 1 while k goes from a to b */
const ss = function (k, a, b) { return sm((k - a) / (b - a)); };
/** smooth 0 → 1 (a..b), stays, then 1 → 0 (c..d) */
const bump = function (k, a, b, c, d) { return ss(k, a, b) * (1 - ss(k, c, d)); };
const lerp = function (a, b, x) { return a + (b - a) * x; };
const frac = function (x) { return x - Math.floor(x); };
/** show an object at a fraction of its built size (hidden when almost nothing) */
function pop(o, s) {
  const b = o.userData.s0 || (o.userData.s0 = o.scale.clone());
  const v = s > 0.02, q = v ? s : 0.02;
  o.visible = v;
  o.scale.set(b.x * q, b.y * q, b.z * q);
}
/** a material of its own, for a part whose opacity or colour changes */
function soft(color, opacity) {
  return new THREE.MeshBasicMaterial({ color: color, transparent: true, opacity: opacity, depthWrite: false });
}
/** small friendly figure, feet on y = 0, about 0.8 tall */
function person(color, hair) {
  const p = group(cyl(0.11, 0.19, 0.5, color, 0, 0.25, 0, 7), ball(0.16, SKIN, 0, 0.64, 0, { smooth: true }));
  if (hair) p.add(scl(ball(0.17, hair, 0, 0.71, -0.03), 1, 0.7, 1));
  return p;
}

export const MODELS = {
  // ---- Unit 1 · Nature and humans: a writer sets a tone, then changes it (calm → danger → calm) ----
  "en-tone-shift": function () {
    const P = 14;
    const g = group(cyl(3, 3.1, 0.2, 0x7fbf78, 0, 0.1, 0, 14),
      cone(1.7, 4, 0x8f9bb3, -0.4, 2.2, -1.3, 6), cone(0.64, 1.45, 0xf4f8ff, -0.4, 3.5, -1.3, 6),
      cone(1, 2.2, 0x7d8aa6, 1.3, 1.3, -1.5, 6),
      box(3.2, 0.4, 1, 0xa89f94, -0.5, 0.4, 1), ball(0.55, 0x3f8f55, -1.75, 0.85, 1.5),
      at(tree(1.2, 0x49a95f), 1.7, 0.2, 0.3), at(tree(0.9, 0x2f8f4e), -2.3, 0.2, -0.3));

    // the leopard on its ledge (faces +x)
    const FUR = 0xf2b441;
    const legs = [[0.24, 0.09], [0.24, -0.09], [-0.24, 0.09], [-0.24, -0.09]].map(function (p) { return box(0.08, 0.24, 0.08, FUR, p[0], 0.12, p[1]); });
    const tail = rot(cyl(0.03, 0.04, 0.4, FUR, -0.48, 0.46, 0, 5), 0, 0, 0.9);
    const leo = group(box(0.7, 0.26, 0.26, FUR, 0, 0.36, 0), box(0.26, 0.24, 0.26, FUR, 0.44, 0.48, 0),
      cone(0.05, 0.1, FUR, 0.44, 0.65, 0.08, 4), cone(0.05, 0.1, FUR, 0.44, 0.65, -0.08, 4), tail,
      ball(0.05, DARK, -0.15, 0.5, 0.1), ball(0.05, DARK, 0.1, 0.5, -0.08), ball(0.05, DARK, 0.2, 0.42, 0.13), ball(0.035, DARK, 0.58, 0.5, 0));
    legs.forEach(function (l) { leo.add(l); });
    g.add(leo);
    const bang = textSprite("!", 0.6, { color: "#d9483b" });
    g.add(bang);

    // the eagle (faces +x)
    const EAG = 0x7a5230;
    const wl = at(group(box(0.2, 0.03, 0.55, EAG, 0, 0, 0.3)), 0, 0, 0.04), wr = at(group(box(0.2, 0.03, 0.55, EAG, 0, 0, -0.3)), 0, 0, -0.04);
    const eagle = group(rot(cone(0.1, 0.5, EAG, 0, 0, 0, 5), 0, 0, -Math.PI / 2), ball(0.09, WHITE, 0.27, 0.03, 0), cone(0.035, 0.1, GOLD, 0.37, 0.02, 0, 4), wl, wr);
    eagle.children[2].rotation.z = -Math.PI / 2;
    g.add(eagle);

    // sun, storm cloud, a flash of lightning
    const sun = ball(0.45, 0xffd95a, 1.9, 5.3, -1.4, { glow: true, smooth: true });
    const cloud = at(group(scl(ball(0.5, 0x6d7486, 0, 0, 0), 1.2, 0.7, 1), scl(ball(0.4, 0x7b8296, -0.55, -0.05, 0.1), 1.1, 0.7, 1), scl(ball(0.38, 0x5f6678, 0.55, -0.08, 0.05), 1.1, 0.7, 1)), 1.8, 5.2, -0.9);
    const flash = group(bar([1.75, 4.75, -0.7], [1.5, 4.3, -0.7], 0.04, 0xfff27a, { glow: true }), bar([1.5, 4.3, -0.7], [1.8, 4, -0.7], 0.04, 0xfff27a, { glow: true }), bar([1.8, 4, -0.7], [1.6, 3.6, -0.7], 0.04, 0xfff27a, { glow: true }));
    g.add(sun, cloud, flash);

    // the tone meter: five beads, calm blue at the bottom to tense red at the top
    const COLS = [0x5ac8ff, 0x6fe3a1, 0xffe27a, 0xffa24a, 0xff5a4a], lit = [];
    g.add(cyl(0.05, 0.05, 2.7, DARK, 2.4, 1.45, 1.2, 5));
    COLS.forEach(function (c, i) {
      g.add(ball(0.15, 0x9aa0b0, 2.4, 0.65 + i * 0.47, 1.2));
      const b = ball(0.21, c, 2.4, 0.65 + i * 0.47, 1.2, { glow: true });
      lit.push(b); g.add(b);
    });
    const calm = at(emojiSprite("😌", 0.7), 2.4, 3.3, 1.2), tense = at(emojiSprite("😨", 0.7), 2.4, 3.3, 1.2);
    g.add(calm, tense);

    g.userData.tick = function (t) {
      const k = (t % P) / P;
      const danger = bump(k, 0.42, 0.54, 0.74, 0.9);
      // leopard: strolls, freezes, hurries back behind the bush, comes out again
      const x = k < 0.45 ? lerp(-1.6, 0.6, k / 0.45) : lerp(0.6, -1.6, ss(k, 0.55, 0.68));
      const walk = k < 0.45 ? 1 : (k > 0.55 && k < 0.68 ? 2.2 : 0);
      leo.position.set(x, 0.6, 1);
      leo.rotation.y = Math.PI * ss(k, 0.53, 0.56) * (1 - ss(k, 0.9, 1));
      leo.scale.y = 1 - 0.35 * bump(k, 0.45, 0.48, 0.9, 1);
      legs.forEach(function (l, i) { l.rotation.z = Math.sin(t * 9 * (walk > 1 ? 1.6 : 1) + (i % 3 ? Math.PI : 0)) * 0.5 * Math.min(1, walk); });
      tail.rotation.x = Math.sin(t * 2.5) * 0.4;
      bang.position.set(x, 1.75, 1);
      pop(bang, bump(k, 0.45, 0.48, 0.58, 0.62));
      // eagle: glides in a circle, then dives like a thunderbolt and climbs back
      const a = t * 0.9, dive = bump(k, 0.46, 0.56, 0.62, 0.74);
      eagle.position.set(0.3 + Math.cos(a) * 1.5, 4.9 - dive * 2.5 + Math.sin(t * 1.3) * 0.08, -0.2 + Math.sin(a) * 1.5);
      eagle.rotation.y = Math.atan2(-Math.cos(a), -Math.sin(a));
      eagle.rotation.z = -0.7 * Math.sin(P2 * cl((k - 0.46) / 0.28));
      const flap = Math.sin(t * (4 + dive * 8)) * (0.35 - dive * 0.2) + dive * 0.5;
      wl.rotation.x = -flap; wr.rotation.x = flap;
      // sky
      sun.scale.setScalar(1 + Math.sin(t * 2) * 0.05);
      pop(cloud, danger);
      flash.visible = danger > 0.9 && Math.sin(t * 23) > 0.2;
      // meter
      const n = Math.round((0.2 + 0.8 * danger) * 5);
      lit.forEach(function (b, i) { b.visible = i < n; });
      calm.visible = n < 3; tense.visible = n >= 3;
    };
    return g;
  },

  // ---- Unit 2 · 'Grandmother's Song': plot = a chain of events, each one changes the character ----
  "en-plot-steps": function () {
    const P = 14;
    const g = group(cyl(3, 3.1, 0.2, 0x8fcf7a, 0, 0.1, 0, 14),
      cone(1.45, 4.2, 0x9a8fb8, 0.5, 2.3, -1.5, 6), cone(0.48, 1.3, 0xf4f8ff, 0.5, 3.78, -1.5, 6), cone(1.05, 2.8, 0x857aa6, -1, 1.6, -1.7, 6),
      box(0.9, 0.7, 0.8, 0xe8c9a0, -2, 0.55, -0.3), rot(cone(0.8, 0.55, 0xd9683b, -2, 1.17, -0.3, 4), 0, Math.PI / 4), box(0.26, 0.42, 0.05, WOOD, -2, 0.41, 0.11));
    for (let i = 0; i < 6; i++) g.add(cone(0.09, 0.55, i % 2 ? 0xf2c14e : 0xe0d24a, -1.05 + i * 0.26, 0.47, -0.35 - (i % 2) * 0.3, 5));

    const gran = at(person(0x8e6bbf, 0xe4e4ea), -1.9, 0.2, 0.75);
    gran.add(ball(0.08, 0xe4e4ea, 0, 0.84, -0.08));
    g.add(gran);

    // the stops of the story: the ground, then four steps, each higher than the last
    const S = [[-1.5, 0.2, 1.8], [-0.7, 0.7, 1.5], [0.3, 1.2, 1.2], [1.2, 1.7, 0.7], [1.8, 2.2, -0.2]];
    const SLAB = [0xf6d186, 0xf4b56a, 0xf08a5d, 0xe2674f], lamps = [];
    for (let i = 1; i < 5; i++) {
      const s = S[i], h = s[1] - 0.36;
      g.add(cyl(0.42, 0.46, 0.16, SLAB[i - 1], s[0], s[1] - 0.08, s[2], 8), cyl(0.16, 0.22, h, STONE, s[0], 0.2 + h / 2, s[2], 6),
        gem(0.11, 0xb5b0c8, s[0] + 0.3, s[1] + 0.22, s[2] - 0.3));
      const l = gem(0.15, LAMP, s[0] + 0.3, s[1] + 0.22, s[2] - 0.3, { glow: true });
      lamps.push(l); g.add(l);
    }
    const girl = person(0xe85d75, 0x3a2a22);
    const heart = at(emojiSprite("💛", 0.4), 0, 1.1, 0);
    girl.add(heart);
    const note = emojiSprite("🎵", 0.45);
    const star = gem(0.3, 0xffe27a, 1.8, 4.1, -0.2, { glow: true });
    g.add(girl, note, star);

    g.userData.tick = function (t) {
      const k = (t % P) / P;
      let p = 0, flying = -1, nf = 0;
      for (let i = 0; i < 4; i++) {
        const w = 0.05 + 0.2 * i;
        p += ss(k, w + 0.08, w + 0.16);
        if (k >= w && k < w + 0.08) { flying = i; nf = (k - w) / 0.08; }
      }
      const idx = Math.min(3, Math.floor(p)), f = p - idx, a = S[idx], b = S[idx + 1];
      const gx = lerp(a[0], b[0], f), gy = lerp(a[1], b[1], f) + Math.sin(Math.PI * f) * 0.55, gz = lerp(a[2], b[2], f);
      girl.position.set(gx, gy, gz);
      girl.rotation.y = P2 * ss(k, 0.86, 0.94);
      pop(girl, (0.78 + 0.1 * p) * ss(k, 0, 0.03) * (1 - ss(k, 0.96, 1)));
      pop(heart, 0.5 + 0.2 * p + Math.sin(t * 5) * 0.04);
      // grandmother's song flies to the girl before every step
      note.visible = flying >= 0;
      if (flying >= 0) note.position.set(lerp(-1.9, gx, nf), lerp(1.2, gy + 1, nf) + Math.sin(Math.PI * nf) * 0.9, lerp(0.75, gz, nf));
      gran.rotation.z = Math.sin(t * 2) * 0.07;
      lamps.forEach(function (l, i) { l.visible = p >= i + 0.98 && k < 0.97; l.rotation.y = t * 1.5; });
      pop(star, bump(k, 0.84, 0.88, 0.95, 0.99));
      star.rotation.y = t * 2;
    };
    return g;
  },

  // ---- Unit 3 · Strange islands: implied meaning is found by digging under the surface, clue by clue ----
  "en-dig-clues": function () {
    const P = 13;
    const g = group(cyl(3.1, 3.1, 0.16, WATER, 0, 0.08, 0, 18),
      box(4.2, 0.8, 1.9, 0x6b5a4a, 0, 0.4, -0.95), box(4.2, 0.8, 1.9, 0x9a7446, 0, 1.2, -0.95), box(4.2, 0.7, 1.9, 0xc79a5b, 0, 1.95, -0.95), box(4.4, 0.2, 2.1, SAND, 0, 2.4, -0.95),
      box(0.6, 2.3, 0.06, DARK, 0.3, 1.15, 0.03),
      rot(box(0.5, 0.03, 0.1, RED, -1.5, 2.52, -1.2), 0, Math.PI / 4), rot(box(0.5, 0.03, 0.1, RED, -1.5, 2.52, -1.2), 0, -Math.PI / 4),
      ball(0.28, 0x8d8794, 1.9, 2.6, -0.4), cyl(0.07, 0.1, 1.2, 0x9a6b3a, 1.4, 3.1, -1.2, 5));
    for (let i = 0; i < 5; i++) {
      const a = i / 5 * P2;
      g.add(rot(box(0.7, 0.05, 0.2, 0x3fae5a, 1.4 + Math.cos(a) * 0.33, 3.66, -1.2 + Math.sin(a) * 0.33), 0, -a, -0.4));
    }
    // winch over the shaft
    g.add(bar([-0.15, 2.5, -0.25], [0.3, 3.3, 0.14], 0.035, WOOD), bar([0.75, 2.5, -0.25], [0.3, 3.3, 0.14], 0.035, WOOD), rot(torus(0.1, 0.03, DARK, 0.3, 3.22, 0.16), 0, Math.PI / 2));
    const rope = cyl(0.015, 0.015, 1, DARK, 0.3, 3, 0.16, 4);
    const lamp = group(ball(0.12, LAMP, 0, 0, 0, { glow: true }), ball(0.26, LAMP, 0, 0, 0, { glow: true, opacity: 0.3, key: "halo" }));
    g.add(rope, lamp);

    // clues buried beside the shaft
    const CY = [1.95, 1.35, 0.8], CX = [0.78, -0.18, 0.78], CC = [0x7ae0ff, 0xc58bff, 0x7affc0], clues = [], marks = [];
    CY.forEach(function (y, i) {
      g.add(gem(0.13, 0x8a7f72, CX[i], y, 0.08));
      const c = gem(0.18, CC[i], CX[i], y, 0.1, { glow: true });
      const q = at(textSprite("?", 0.3), CX[i] + (i === 1 ? -0.38 : 0.38), y, 0.2);
      clues.push(c); marks.push(q); g.add(c, q);
    });
    // the chest at the bottom
    const lid = at(group(box(0.5, 0.1, 0.34, 0x6e4520, 0, 0.05, 0.17)), 0.3, 0.46, 0.13);
    const bulb = emojiSprite("💡", 0.7);
    g.add(box(0.5, 0.28, 0.34, WOOD, 0.3, 0.32, 0.3), box(0.52, 0.06, 0.36, GOLD, 0.3, 0.38, 0.3), lid, bulb);

    const hero = person(0x3d8bd4, 0x4a3324);
    const ask = at(textSprite("?", 0.5), -0.6, 3.75, -0.35), aha = at(textSprite("!", 0.55, { color: "#2e9e5b" }), -0.6, 3.75, -0.35);
    const boat = group(box(0.6, 0.16, 0.28, 0xe2674f, 0, 0.08, 0), cyl(0.02, 0.02, 0.6, WOOD, 0, 0.45, 0, 4), scl(cone(0.26, 0.5, WHITE, 0.03, 0.5, 0, 3), 1, 1, 0.2));
    g.add(hero, ask, aha, boat);

    g.userData.tick = function (t) {
      const k = (t % P) / P;
      const down = lerp(2.7, 0.75, ss(k, 0.08, 0.62)), ly = lerp(down, 2.7, ss(k, 0.92, 1));
      lamp.position.set(0.3, ly, 0.16);
      rope.position.y = (3.22 + ly) / 2; rope.scale.y = Math.max(0.05, 3.22 - ly);
      clues.forEach(function (c, i) {
        const on = down <= CY[i] + 0.05 && k < 0.93;
        c.visible = on; c.rotation.y = t * 2; marks[i].visible = !on;
      });
      const open = bump(k, 0.64, 0.72, 0.92, 0.97);
      lid.rotation.x = -1.4 * open;
      bulb.position.set(0.3, 0.6 + 0.6 * open, 0.55);
      pop(bulb, open);
      const found = bump(k, 0.7, 0.74, 0.93, 0.97);
      hero.position.set(-0.6, 2.5 + Math.abs(Math.sin(t * 8)) * 0.16 * found, -0.35);
      pop(ask, 1 - ss(k, 0.66, 0.7) + ss(k, 0.97, 1));
      pop(aha, found);
      boat.position.set(-1.8 + Math.sin(t * 0.4) * 0.25, 0.18 + Math.sin(t * 1.7) * 0.03, 1.6);
      boat.rotation.z = Math.sin(t * 1.7) * 0.06;
    };
    return g;
  },

  // ---- Unit 4 · This is the modern world: an information text in time order, each milestone adds a layer ----
  "en-net-timeline": function () {
    const P = 16;
    const C = [0xffb14a, 0x6fe3a1, 0x5ac8ff, 0xff7ab8];
    const g = group(cyl(3, 3.1, 0.2, 0x2d3a66, 0, 0.1, 0, 16), arrow([-2.3, 0.4, 1.9], [2.4, 0.4, 1.9], 0.05, 0xdfe7ff));
    const PX = [-1.7, -0.6, 0.5, 1.6], pegs = [];
    PX.forEach(function (x, i) {
      g.add(ball(0.13, 0x7c86b0, x, 0.4, 1.9), at(textSprite(String(i + 1), 0.4), x, 0.95, 1.9));
      const p = gem(0.2, C[i], x, 0.4, 1.9, { glow: true });
      pegs.push(p); g.add(p);
    });
    const cursor = rot(torus(0.17, 0.035, 0xffffff, 0, 0.4, 1.9, { glow: true }), 0, Math.PI / 2);
    g.add(cursor);

    const A = [-1.1, 0.95, 0.3], B = [1.1, 0.95, 0.3], G = [0, 3.5, -0.3];
    const N = [[-1.6, 1.7, -0.2], [-0.7, 2.2, -1.3], [0.7, 2.2, -1.3], [1.6, 1.7, -0.2]];
    const link = function (a, b, c) { return bar(a, b, 0.025, c, { glow: true }); };
    // 1: two big computers talk
    const s1 = group(box(0.5, 0.7, 0.4, 0x4a5a9a, A[0], 0.55, A[2]), box(0.36, 0.08, 0.02, C[0], A[0], 0.7, A[2] + 0.21, { glow: true }),
      box(0.5, 0.7, 0.4, 0x4a5a9a, B[0], 0.55, B[2]), box(0.36, 0.08, 0.02, C[0], B[0], 0.7, B[2] + 0.21, { glow: true }), link(A, B, C[0]));
    // 2: more places join
    const s2 = group(link(N[0], A, C[1]), link(N[1], A, C[1]), link(N[2], B, C[1]), link(N[3], B, C[1]), link(N[1], N[2], C[1]));
    N.forEach(function (n) { s2.add(cyl(0.03, 0.04, n[1] - 0.2, 0x7c86b0, n[0], 0.2 + (n[1] - 0.2) / 2, n[2], 5), ball(0.2, C[1], n[0], n[1], n[2])); });
    // 3: one web around the world
    const ringA = torus(0.62, 0.03, C[2], G[0], G[1], G[2], { glow: true }), ringB = torus(0.62, 0.03, C[2], G[0], G[1], G[2], { glow: true });
    const s3 = group(ball(0.48, 0x3f7fe0, G[0], G[1], G[2], { smooth: true }), ringA, ringB);
    N.forEach(function (n) { s3.add(link(G, n, C[2])); });
    // 4: every home
    const s4 = group(), H = [];
    for (let j = 0; j < 8; j++) {
      const a = (20 + j * 20) * Math.PI / 180, x = Math.cos(a) * 2.5, z = -Math.sin(a) * 2.5 + 0.2;
      H.push([x, 0.75, z]);
      s4.add(box(0.4, 0.35, 0.4, 0xf2e6d0, x, 0.375, z), rot(cone(0.36, 0.3, C[3], x, 0.7, z, 4), 0, Math.PI / 4),
        box(0.14, 0.14, 0.02, LAMP, x, 0.4, z + 0.21, { glow: true }), link([x, 0.75, z], N[3 - Math.floor(j / 2)], C[3]));
    }
    const stages = [s1, s2, s3, s4];
    g.add(s1, s2, s3, s4);

    // messages hopping along the links: [from, to, stage, speed, offset]
    const R = [[A, B, 0, 0.5, 0], [N[0], A, 1, 0.45, 0.2], [N[2], B, 1, 0.4, 0.6], [N[1], N[2], 1, 0.5, 0.4], [G, N[1], 2, 0.42, 0.1], [G, N[3], 2, 0.38, 0.7],
      [H[1], N[3], 3, 0.5, 0.3], [H[4], N[1], 3, 0.46, 0.8], [H[6], N[0], 3, 0.52, 0.5]];
    const packets = R.map(function (r) { const p = gem(0.1, 0xffffff, 0, 1, 0, { glow: true }); g.add(p); return p; });

    g.userData.tick = function (t) {
      const k = (t % P) / P, end = 1 - ss(k, 0.95, 1);
      const cx = lerp(-2.2, 2.1, cl(k / 0.86));
      cursor.position.x = cx;
      const grown = [];
      PX.forEach(function (x, i) {
        const k0 = (x + 2.2) / 4.3 * 0.86, s = ss(k, k0, k0 + 0.07) * end;
        grown.push(s);
        pop(stages[i], s);
        pegs[i].visible = s > 0.1; pegs[i].rotation.y = t * 2;
      });
      ringA.rotation.set(Math.PI / 2, 0, t * 0.8); ringB.rotation.set(0.5, t * 0.9, 0);
      packets.forEach(function (p, i) {
        const r = R[i], f = frac(t * r[3] + r[4]), u = f < 0.5 ? f * 2 : 2 - f * 2;
        p.visible = grown[r[2]] > 0.95;
        p.position.set(lerp(r[0][0], r[1][0], u), lerp(r[0][1], r[1][1], u), lerp(r[0][2], r[1][2], u));
      });
    };
    return g;
  },

  // ---- Unit 5 · Heroes: a film script tells the story in shots (wide shot → close-up → following the hero) ----
  "en-camera-shots": function () {
    const P = 15;
    const g = group(cyl(3, 3.1, 0.2, 0xa8d08d, 0, 0.1, 0, 14),
      box(2.2, 1.3, 1, 0xf3e3c3, -0.5, 0.85, -1.5), box(2.4, 0.18, 1.2, 0xd9683b, -0.5, 1.59, -1.5), box(0.36, 0.6, 0.05, 0x7a5230, -0.5, 0.5, -0.98),
      cyl(0.03, 0.03, 2.2, DARK, 0.85, 1.3, -1.2, 5), at(tree(1.5, 0x49a95f), -2.2, 0.2, 0.3));
    [-1.3, -0.95, -0.05, 0.3].forEach(function (x) { g.add(box(0.26, 0.3, 0.04, 0xbfe9ff, x, 1.05, -0.98, { glow: true })); });
    const flag = at(group(box(0.4, 0.25, 0.03, RED, 0.2, 0, 0)), 0.87, 2.25, -1.2);
    g.add(flag);

    // the pupil who becomes a hero (front = +z)
    const K0 = [0.2, 0.2, 0.3], CX = -0.4, CZ = -0.9, RAD = Math.hypot(K0[0] - CX, K0[2] - CZ), A0 = Math.atan2(K0[2] - CZ, K0[0] - CX);
    const kid = person(0xf08a5d, 0x3a2a22);
    kid.rotation.order = "YXZ";
    const cape = box(0.34, 0.44, 0.04, RED, 0, 0.36, -0.15), badge = gem(0.07, 0xffe27a, 0, 0.36, 0.17, { glow: true });
    kid.add(cape, badge);
    const spark = rot(torus(0.45, 0.04, 0xffe27a, 0, 0, 0, { glow: true }), Math.PI / 2);
    g.add(kid, spark);

    // camera on its rails
    const FAR = [2.3, 0.2, 1.9], NEAR = [1.1, 0.2, 1];
    const dx = NEAR[0] - FAR[0], dz = NEAR[2] - FAR[2], dl = Math.hypot(dx, dz), nx = -dz / dl * 0.14, nz = dx / dl * 0.14;
    g.add(bar([FAR[0] + nx, 0.23, FAR[2] + nz], [NEAR[0] + nx - dx * 0.1, 0.23, NEAR[2] + nz - dz * 0.1], 0.025, 0x6a7080),
      bar([FAR[0] - nx, 0.23, FAR[2] - nz], [NEAR[0] - nx - dx * 0.1, 0.23, NEAR[2] - nz - dz * 0.1], 0.025, 0x6a7080));
    const rec = ball(0.05, 0xff4a4a, 0.13, 0.12, 0.2, { glow: true });
    const reelA = rot(torus(0.11, 0.035, DARK, 0, 0.24, 0.1), 0, Math.PI / 2), reelB = rot(torus(0.11, 0.035, DARK, 0, 0.24, -0.13), 0, Math.PI / 2);
    const head = at(group(box(0.3, 0.26, 0.46, 0x39424e, 0, 0, 0), rot(cyl(0.1, 0.13, 0.2, 0x1c2230, 0, 0, 0.32, 8), Math.PI / 2), reelA, reelB, rec), 0, 1, 0);
    head.rotation.order = "YXZ";
    const shots = ["1", "2", "3"].map(function (s) { return at(textSprite(s, 0.42), 0, 1.75, 0); });
    const dolly = group(box(0.5, 0.1, 0.5, DARK, 0, 0.08, 0), cyl(0.04, 0.06, 0.8, DARK, 0, 0.5, 0, 5), head, at(person(0x5a6fd8, 0x6a4a2a), 0.45, 0, -0.1), shots[0], shots[1], shots[2]);
    g.add(dolly);

    // what the camera frames
    const FR = 0xffe27a;
    const frame = group(box(1, 0.04, 0.04, FR, 0, 0.5, 0, { glow: true }), box(1, 0.04, 0.04, FR, 0, -0.5, 0, { glow: true }), box(0.04, 1, 0.04, FR, 0.5, 0, 0, { glow: true }), box(0.04, 1, 0.04, FR, -0.5, 0, 0, { glow: true }));
    g.add(frame);

    g.userData.tick = function (t) {
      const k = (t % P) / P;
      const e1 = ss(k, 0.2, 0.38), e2 = ss(k, 0.5, 0.56), e3 = ss(k, 0.9, 0.98);
      // the hero's flight: once round the school, then back to the ground
      const u = sm((k - 0.54) / 0.3), h = Math.sin(Math.PI * u), a = A0 + P2 * u;
      const hx = CX + RAD * Math.cos(a), hy = K0[1] + 3.1 * h, hz = CZ + RAD * Math.sin(a);
      kid.position.set(hx, hy, hz);
      kid.rotation.y = -(a - A0) - A0 * h;
      kid.rotation.x = 0.9 * h;
      const hero = bump(k, 0.44, 0.5, 0.9, 0.96);
      pop(cape, hero); pop(badge, hero);
      spark.position.set(K0[0], 0.3 + 0.9 * ss(k, 0.44, 0.54), K0[2]);
      pop(spark, bump(k, 0.44, 0.47, 0.5, 0.54));
      flag.rotation.y = Math.sin(t * 3) * 0.4;
      // camera: far, rolls in, then pulls back a little and follows
      const c = e1 * (1 - 0.6 * e2) * (1 - e3);
      const px = lerp(FAR[0], NEAR[0], c), pz = lerp(FAR[2], NEAR[2], c);
      dolly.position.set(px, FAR[1], pz);
      let tx = lerp(lerp(-0.5, K0[0], e1), hx, e2), ty = lerp(lerp(1.2, 0.85, e1), hy + 0.45, e2), tz = lerp(lerp(-1.5, K0[2], e1), hz, e2);
      tx = lerp(tx, -0.5, e3); ty = lerp(ty, 1.2, e3); tz = lerp(tz, -1.5, e3);
      const vx = tx - px, vy = ty - 1.2, vz = tz - pz, vd = Math.max(0.2, Math.hypot(vx, vz));
      head.rotation.y = Math.atan2(vx, vz);
      head.rotation.x = -Math.atan2(vy, vd);
      rec.visible = Math.sin(t * 5) > -0.3;
      reelA.rotation.x = t * 3; reelB.rotation.x = t * 3;
      shots[0].visible = k < 0.2 || k >= 0.94; shots[1].visible = k >= 0.2 && k < 0.52; shots[2].visible = k >= 0.52 && k < 0.94;
      // the frame sits between the camera and its subject
      const off = lerp(lerp(lerp(0.9, 0.35, e1), 0.45, e2), 0.9, e3);
      frame.position.set(tx - vx / vd * off, Math.max(ty, 0.75), tz - vz / vd * off);
      frame.rotation.y = Math.atan2(-vx, -vz);
      frame.scale.set(lerp(lerp(lerp(3, 0.9, e1), 1.5, e2), 3, e3), lerp(lerp(lerp(2.3, 0.9, e1), 1.4, e2), 2.3, e3), 1);
    };
    return g;
  },

  // ---- Unit 6 · Monsters: rumour makes a monster, evidence (light) shows what is really there ----
  "en-monster-shadow": function () {
    const P = 14;
    const g = group(cyl(3, 3.1, 0.2, 0x4a4668, 0, 0.1, 0, 14), box(4.6, 3.6, 0.25, 0x6a6590, 0, 2, -1.9),
      box(0.6, 0.6, 0.6, WOOD, 1.75, 0.5, -0.9), box(0.4, 0.4, 0.4, 0x9a6b3a, 1.7, 1, -0.95),
      gem(0.22, 0xc58bff, -1.9, 0.4, -1.5, { glow: true }), gem(0.15, 0x7ae0ff, -1.6, 0.33, -1.35, { glow: true }));
    const wallMat = soft(0xfff3c0, 0), poolMat = soft(0xfff0a0, 0.2), shMat = soft(0x1e1a33, 0.88);
    const wallGlow = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.4, 0.02), wallMat);
    wallGlow.position.set(0, 2, -1.765);
    const pool = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.02, 20), poolMat);
    g.add(wallGlow, pool);

    // the huge shadow on the wall (flat shapes; it stands on the floor so it shrinks towards its feet)
    const flat = function (geo, x, y, sx, sy) { const m = new THREE.Mesh(geo, shMat); m.position.set(x, y, 0); m.scale.set(sx, sy, 0.04); return m; };
    const ico = new THREE.IcosahedronGeometry(1, 1), cn = new THREE.ConeGeometry(0.3, 0.9, 5);
    const eyes = group(ball(0.13, 0xffe27a, -0.35, 2, 0.06, { glow: true }), ball(0.13, 0xffe27a, 0.35, 2, 0.06, { glow: true }));
    const hornA = flat(cn, -0.6, 2.9, 1, 1), hornB = flat(cn, 0.6, 2.9, 1, 1);
    hornA.rotation.z = 0.4; hornB.rotation.z = -0.4;
    const shadow = at(group(flat(ico, 0, 1.4, 1.1, 1.4), flat(ico, -1.15, 1.5, 0.35, 0.8), flat(ico, 1.15, 1.5, 0.35, 0.8), hornA, hornB, eyes), 0.8, 0.2, -1.74);
    g.add(shadow);
    const asks = [[-0.9, 3.3], [0.7, 4.35], [2.1, 3.2]].map(function (p) { return at(textSprite("?", 0.5, { color: "#ffe27a", bg: "rgba(40,30,70,0.88)" }), p[0], p[1], -1.3); });
    asks.forEach(function (a) { g.add(a); });

    // the puppy that was there all along (faces +x)
    const PUP = 0xf2c98a;
    const ptail = rot(cyl(0.03, 0.04, 0.3, PUP, -0.3, 0.44, 0, 5), 0, 0, 0.8);
    const pup = at(group(box(0.5, 0.26, 0.26, PUP, 0, 0.3, 0), box(0.26, 0.26, 0.26, PUP, 0.3, 0.5, 0), box(0.08, 0.16, 0.06, 0x9a6b3a, 0.26, 0.6, 0.15), box(0.08, 0.16, 0.06, 0x9a6b3a, 0.26, 0.6, -0.15),
      ball(0.045, DARK, 0.44, 0.5, 0), ptail, box(0.08, 0.18, 0.08, PUP, 0.17, 0.09, 0.08), box(0.08, 0.18, 0.08, PUP, 0.17, 0.09, -0.08), box(0.08, 0.18, 0.08, PUP, -0.17, 0.09, 0.08), box(0.08, 0.18, 0.08, PUP, -0.17, 0.09, -0.08)), 0.8, 0.2, -0.4);
    const heart = at(textSprite("♥", 0.5, { color: "#e8457a", bg: null }), 0.8, 1.35, -0.4);
    g.add(pup, heart);

    // the child with the lantern
    const kid = person(0x4fb3d9, 0x3a2a22);
    kid.add(bar([0.16, 0.4, 0.05], [0.3, 0.62, 0.12], 0.02, DARK), ball(0.1, LAMP, 0.3, 0.52, 0.12, { glow: true }), ball(0.22, LAMP, 0.3, 0.52, 0.12, { glow: true, opacity: 0.3, key: "halo" }));
    g.add(kid);

    g.userData.tick = function (t) {
      const k = (t % P) / P;
      const w = ss(k, 0.08, 0.5) * (1 - ss(k, 0.86, 0.98));           // how far the light has come
      const moving = (k > 0.08 && k < 0.5) || (k > 0.86 && k < 0.98) ? 1 : 0;
      kid.position.set(lerp(-2.1, -0.5, w), 0.2 + Math.abs(Math.sin(t * 9)) * 0.05 * moving, lerp(1.4, 0.4, w));
      pool.position.set(lerp(-2.1, 0.2, w), 0.22, lerp(1.4, -0.3, w));
      pool.scale.set(0.5 + 1.9 * w, 1, 0.5 + 1.9 * w);
      poolMat.opacity = 0.16 + 0.14 * w;
      wallMat.opacity = 0.4 * w;
      // the shadow: wobbling and huge in the dark, only puppy-sized in the light
      const s = 1 - 0.78 * w;
      shadow.scale.set(s * (1 + Math.sin(t * 2.2) * 0.04 * (1 - w)), s * (1 + Math.sin(t * 1.7) * 0.03 * (1 - w)), 1);
      eyes.visible = w < 0.6 && Math.sin(t * 1.3) < 0.94;
      asks.forEach(function (a, i) {
        a.position.y = [3.3, 4.35, 3.2][i] + Math.sin(t * 1.6 + i * 2) * 0.1;
        pop(a, 1 - ss(w, 0.25 + i * 0.22, 0.33 + i * 0.22));
      });
      const joy = bump(k, 0.52, 0.58, 0.84, 0.9);
      pup.position.y = 0.2 + Math.abs(Math.sin(t * 7)) * 0.2 * joy;
      pup.scale.y = 0.75 + 0.25 * ss(w, 0.6, 0.95);
      ptail.rotation.x = Math.sin(t * 13) * 0.7 * (0.15 + joy);
      heart.position.y = 1.35 + Math.sin(t * 3) * 0.06;
      pop(heart, joy);
    };
    return g;
  },

  // ---- Unit 7 · 'The Plantation': tension is built sign by sign (silence, smell, sound) before the warning ----
  "en-tension-signs": function () {
    const P = 14;
    const g = group(cyl(3, 3.1, 0.2, 0x7a9a5a, 0, 0.1, 0, 14));
    [[-2, -1.2], [-1.1, -1.9], [0.1, -2.2], [1.3, -1.8], [2.1, -1], [-2.4, 0.3], [2.4, 0.2]].forEach(function (p, i) {
      g.add(cyl(0.1, 0.14, 2.4, 0xb8a48c, p[0], 1.4, p[1], 6), scl(ball(0.75, i % 2 ? 0x3f8f55 : 0x4a9e60, p[0], 3, p[1]), 1, 0.7, 1), cyl(0.07, 0.05, 0.1, WHITE, p[0], 1, p[1] + 0.15, 6));
    });
    // the pipe and its crack
    g.add(rot(cyl(0.14, 0.14, 4.6, 0xc9783a, 0, 0.5, 0.5, 8), 0, 0, Math.PI / 2), rot(cyl(0.19, 0.19, 0.08, WOOD, -1, 0.5, 0.5, 8), 0, 0, Math.PI / 2), rot(cyl(0.19, 0.19, 0.08, WOOD, 1.5, 0.5, 0.5, 8), 0, 0, Math.PI / 2),
      box(0.16, 0.3, 0.3, STONE, -1.7, 0.3, 0.5), box(0.16, 0.3, 0.3, STONE, 0, 0.3, 0.5), box(0.16, 0.3, 0.3, STONE, 1.9, 0.3, 0.5), gem(0.09, DARK, 0.5, 0.42, 0.62));
    const drops = [0, 1, 2].map(function () { const d = ball(0.045, 0x3b3550, 0.5, 0.4, 0.66); g.add(d); return d; });
    const puddle = cyl(1, 1, 0.02, 0x3b3550, 0.5, 0.215, 0.95, 12);
    g.add(puddle);
    const smokeMat = new THREE.MeshLambertMaterial({ color: 0xc9c9d4, transparent: true, opacity: 0, flatShading: true, depthWrite: false });
    const ico = new THREE.IcosahedronGeometry(1, 0);
    const smoke = [0, 1, 2, 3, 4].map(function () { const s = new THREE.Mesh(ico, smokeMat); s.position.set(0.5, 0.6, 0.6); g.add(s); return s; });

    const man = person(0xe2a03f, 0x2a2a2a);
    g.add(man);
    // the signs he notices, one after another, and the rising line of tension
    const signs = ["🤫", "👃", "👂"].map(function (e, i) { const s = at(emojiSprite(e, 0.75), -1.3 + i * 1.3, 4, 0.9); g.add(s); return s; });
    const L = [[-2.1, 4.7], [-1.1, 4.85], [-0.1, 5.15], [0.9, 5.6], [1.8, 6.25]], LC = [0xffe27a, 0xffb14a, 0xff8a4a];
    const line = [0, 1, 2].map(function (i) { const b = bar([L[i][0], L[i][1], -1], [L[i + 1][0], L[i + 1][1], -1], 0.05, LC[i], { glow: true }); g.add(b); return b; });
    const peak = arrow([L[3][0], L[3][1], -1], [L[4][0], L[4][1], -1], 0.05, 0xff5a4a, { glow: true });
    g.add(peak, ball(0.09, 0xffe27a, L[0][0], L[0][1], -1, { glow: true }));
    // warning lamp
    const haloMat = soft(0xff5a4a, 0);
    const halo = new THREE.Mesh(new THREE.IcosahedronGeometry(0.38, 1), haloMat);
    halo.position.set(2.1, 1.85, 1.4);
    const green = ball(0.14, 0x6fe3a1, 2.1, 1.85, 1.4, { glow: true }), red = ball(0.17, 0xff4a4a, 2.1, 1.85, 1.4, { glow: true });
    const bang = at(textSprite("!", 0.55, { color: "#d9483b" }), 2.1, 2.6, 1.4);
    g.add(cyl(0.05, 0.06, 1.5, DARK, 2.1, 0.95, 1.4, 5), box(0.3, 0.06, 0.3, DARK, 2.1, 1.68, 1.4), green, red, halo, bang);

    g.userData.tick = function (t) {
      const k = (t % P) / P, w = ss(k, 0, 0.14), end = 1 - ss(k, 0.94, 0.98);
      man.position.set(lerp(-2.3, -0.7, w), 0.2 + Math.abs(Math.sin(t * 9)) * 0.05 * (k < 0.14 ? 1 : 0), lerp(1.7, 1.6, w));
      man.rotation.z = -0.25 * bump(k, 0.3, 0.36, 0.9, 0.95);
      pop(man, ss(k, 0, 0.03) * (1 - ss(k, 0.96, 1)));
      drops.forEach(function (d, i) { const f = frac(t * 1.4 + i / 3); d.position.y = 0.4 - 0.18 * f * f; });
      const pd = 0.05 + 0.85 * ss(k, 0.05, 0.7) * (1 - ss(k, 0.96, 1));
      puddle.scale.set(pd, 1, pd * 0.7);
      signs.forEach(function (s, i) {
        const a = 0.16 + i * 0.14, x = cl((k - a) / 0.05);
        pop(s, sm(x) * (1 + 0.3 * Math.sin(Math.PI * x)) * end);
        line[i].visible = k > a + 0.03 && k < 0.96;
      });
      const alarm = bump(k, 0.58, 0.62, 0.93, 0.97);
      peak.visible = k > 0.6 && k < 0.96;
      green.visible = alarm < 0.5;
      red.visible = alarm >= 0.5 && Math.sin(t * 9) > -0.3;
      haloMat.opacity = alarm * (0.2 + 0.18 * Math.sin(t * 9));
      pop(bang, alarm);
      smokeMat.opacity = 0.6 * alarm;
      smoke.forEach(function (s, i) {
        const f = frac(t * 0.3 + i / 5);
        s.visible = alarm > 0.03;
        s.position.set(0.5 + Math.sin(i * 2.1 + f * 3) * 0.3 * f, 0.6 + f * 2.3, 0.6 - f * 0.4);
        s.scale.setScalar((0.12 + 0.4 * f) * (1 - ss(f, 0.8, 1)) + 0.01);
        s.rotation.y = t * 0.5 + i;
      });
    };
    return g;
  },

  // ---- Unit 8 · Choices and decisions: weigh each choice and its reason; what glitters is not always right ----
  "en-three-caskets": function () {
    const P = 16;
    const g = group(cyl(3, 3.1, 0.2, 0xb9c46a, 0, 0.1, 0, 14));
    [[-0.95, -2.1, 2.3], [0.95, -2.1, 2.1], [-2.35, 0.7, 1.9], [2.35, 0.7, 2]].forEach(function (p, i) { g.add(at(tree(p[2], i % 2 ? 0xe8b83a : 0xf0c94a), p[0], 0.2, p[1])); });
    const F = [0, 1.1], S = [0, 2.6], C = [[-1.9, -0.7], [0, -1.5], [1.9, -0.7]];
    const BODY = [0xf2c14e, 0xd5dbe6, 0x6f7785], LID = [0xd9a520, 0xaeb7c6, 0x565d6a], GLOW = [0xffd24a, 0xeaf2ff, 0x9fd0ff];
    for (let j = 1; j <= 2; j++) g.add(cyl(0.2, 0.23, 0.06, 0xf2ead0, 0, 0.23, lerp(S[1], F[1], j / 3), 7));
    g.add(cyl(0.3, 0.34, 0.06, 0xf2ead0, F[0], 0.23, F[1], 8));
    const lids = [], stones = [], marks = [];
    C.forEach(function (c, i) {
      const row = [];
      for (let j = 1; j <= 4; j++) {
        const x = lerp(F[0], c[0], j / 5.4), z = lerp(F[1], c[1], j / 5.4);
        g.add(cyl(0.2, 0.23, 0.06, 0xf2ead0, x, 0.23, z, 7));
        const s = cyl(0.22, 0.22, 0.07, GLOW[i], x, 0.235, z, 7, { glow: true });
        row.push(s); g.add(s);
      }
      stones.push(row);
      const lid = at(group(box(0.66, 0.12, 0.46, LID[i], 0, 0.06, 0.23)), c[0], 1.06, c[1] - 0.23);
      lids.push(lid);
      g.add(cyl(0.4, 0.48, 0.5, STONE, c[0], 0.45, c[1], 8), box(0.66, 0.36, 0.46, BODY[i], c[0], 0.88, c[1]), box(0.08, 0.12, 0.02, DARK, c[0], 0.9, c[1] + 0.24), lid);
      const m = at(textSprite(i < 2 ? "✗" : "✓", 0.55, { color: i < 2 ? "#d9483b" : "#2e9e5b" }), c[0], 1.85, c[1]);
      marks.push(m); g.add(m);
    });
    // glitter: a lot on the gold, a little on the silver, none on the lead
    const glitter = [[0, 0.5, 1.5, 0.2], [0, -0.45, 1.7, -0.1], [0, 0.1, 2, 0.25], [1, 0.45, 1.55, 0.15], [1, -0.4, 1.75, 0]].map(function (q) {
      const s = gem(0.07, q[0] ? 0xffffff : 0xffe27a, C[q[0]][0] + q[1], q[2], C[q[0]][1] + q[3], { glow: true });
      g.add(s); return s;
    });
    const prize = gem(0.24, 0xffe27a, C[2][0], 1.2, C[2][1], { glow: true });
    const walker = person(0x7a5cc7, 0x3a2a22);
    const ask = at(textSprite("?", 0.45), 0, 1.25, 0);
    walker.add(ask);
    g.add(prize, walker);

    g.userData.tick = function (t) {
      const k = (t % P) / P;
      const cons = [bump(k, 0.13, 0.16, 0.27, 0.3), bump(k, 0.31, 0.34, 0.45, 0.48), bump(k, 0.49, 0.52, 0.95, 0.99)];
      const open = [bump(k, 0.16, 0.2, 0.25, 0.29), bump(k, 0.34, 0.38, 0.43, 0.47), bump(k, 0.53, 0.58, 0.94, 0.98)];
      const seen = [bump(k, 0.19, 0.22, 0.25, 0.28), bump(k, 0.37, 0.4, 0.43, 0.46), bump(k, 0.57, 0.6, 0.94, 0.98)];
      for (let i = 0; i < 3; i++) {
        lids[i].rotation.x = -1.3 * open[i];
        pop(marks[i], seen[i]);
        stones[i].forEach(function (s, j) { s.visible = cons[i] * 5 > j + 1; });
      }
      glitter.forEach(function (s, i) { s.scale.setScalar(0.6 + 0.6 * Math.abs(Math.sin(t * 3 + i * 1.7))); s.rotation.y = t * 2 + i; });
      const rise = ss(k, 0.58, 0.68) * (1 - ss(k, 0.94, 0.98));
      prize.position.y = 1.15 + 1.35 * rise;
      prize.rotation.y = t * 2.2;
      pop(prize, cl(rise * 3));
      // the traveller: walks to the fork, leans towards each casket while thinking, then takes the lead path
      const w0 = ss(k, 0, 0.09), w2 = ss(k, 0.68, 0.86), moving = (k < 0.09 || (k > 0.68 && k < 0.86)) ? 1 : 0;
      let x = lerp(S[0], F[0], w0), z = lerp(S[1], F[1], w0);
      for (let i = 0; i < 2; i++) { x += (C[i][0] - F[0]) * 0.12 * cons[i]; z += (C[i][1] - F[1]) * 0.12 * cons[i]; }
      x = lerp(x, lerp(F[0], C[2][0], 0.74), w2); z = lerp(z, lerp(F[1], C[2][1], 0.74), w2);
      const joy = bump(k, 0.86, 0.88, 0.94, 0.96);
      walker.position.set(x, 0.2 + Math.abs(Math.sin(t * 9)) * 0.05 * moving + Math.abs(Math.sin(t * 8)) * 0.16 * joy, z);
      pop(walker, ss(k, 0, 0.03) * (1 - ss(k, 0.96, 1)));
      pop(ask, bump(k, 0.08, 0.11, 0.62, 0.66));
    };
    return g;
  },

  // ---- Unit 9 · Endings: an ending closes one chapter and opens the next (the boat leaves, a new day rises) ----
  "en-ending-sunrise": function () {
    const P = 15;
    const g = group(cyl(3.1, 3.1, 0.2, 0x3f9fd0, 0, 0.1, 0, 18),
      scl(ball(0.7, 0x6fbf73, -2.35, 0.25, 0.1), 1, 0.45, 1), box(2, 0.12, 0.6, WOOD, -1.7, 0.55, 0.9),
      cyl(0.03, 0.04, 0.9, DARK, -0.8, 1.05, 1.12, 5), ball(0.1, LAMP, -0.8, 1.55, 1.12, { glow: true }));
    [[-2.5, 0.65], [-2.5, 1.15], [-0.9, 0.65], [-0.9, 1.15]].forEach(function (p) { g.add(cyl(0.06, 0.06, 0.5, 0x6e4520, p[0], 0.35, p[1], 5)); });

    // the one who stays, waving
    const arm = at(group(cyl(0.03, 0.03, 0.3, 0xc75c8a, 0, 0.15, 0, 5)), 0.15, 0.4, 0);
    const mum = at(person(0xc75c8a, 0x5a3a2a), -1.2, 0.61, 0.9);
    mum.add(arm);
    // the one who leaves (the boat faces +x)
    const boat = group(box(0.7, 0.18, 0.32, 0xe2674f, 0, 0.1, 0), rot(cone(0.16, 0.3, 0xe2674f, 0.48, 0.1, 0, 4), 0, 0, -Math.PI / 2), cyl(0.025, 0.025, 0.8, WOOD, 0.05, 0.6, 0, 4),
      scl(cone(0.3, 0.65, WHITE, 0.1, 0.62, 0, 3), 1, 1, 0.15), scl(person(0x4fb3d9, 0x3a2a22), 0.55).translateX(-0.2).translateY(0.19));
    const heart = textSprite("♥", 0.42, { color: "#e8457a", bg: null });
    const twinkle = emojiSprite("✨", 0.6);
    g.add(mum, boat, heart, twinkle);

    // one sun: it sets on the left (the ending) and rises on the right (the beginning)
    const sunMat = new THREE.MeshBasicMaterial({ color: 0xff8a4a });
    const sun = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5, 2), sunMat);
    const rays = group();
    for (let i = 0; i < 8; i++) { const a = i / 8 * P2; rays.add(rot(box(0.08, 0.32, 0.04, 0xffe27a, Math.cos(a) * 0.78, Math.sin(a) * 0.78, 0, { glow: true }), 0, 0, a - Math.PI / 2)); }
    const path = [0, 1, 2, 3, 4].map(function (i) { const b = box(0.5 - i * 0.07, 0.02, 0.1, 0xffe27a, lerp(1.4, 1.15, i / 4), 0.215, lerp(-1.45, 0.2, i / 4), { glow: true }); g.add(b); return b; });
    g.add(sun, rays);

    // the book on its rock: the last page turns
    const page = group(box(0.58, 0.015, 0.78, 0xfff6dc, 0.3, 0, 0));
    page.position.set(0, 0.1, 0);
    const endDot = cyl(0.12, 0.12, 0.02, 0xff8a4a, -0.32, 0.1, 0, 10, { glow: true }), newStar = gem(0.11, 0xffe27a, 0.32, 0.2, 0, { glow: true });
    const book = at(group(box(1.3, 0.06, 0.9, 0x7a4cc0, 0, 0, 0), box(0.6, 0.06, 0.8, WHITE, -0.32, 0.06, 0), box(0.6, 0.06, 0.8, WHITE, 0.32, 0.06, 0), page, endDot, newStar), 1.3, 0.75, 1.8);
    book.rotation.x = 0.45;
    g.add(cyl(0.75, 0.85, 0.34, 0x8d8794, 1.3, 0.3, 1.8, 7), book);

    const B0 = [-0.25, 0.95], B1 = [1.4, 1.25], B2 = [1.75, -1.2];
    g.userData.tick = function (t) {
      const k = (t % P) / P;
      // the boat sails away and looks smaller and smaller
      const u = ss(k, 0.12, 0.8), v = 1 - u;
      const bx = v * v * B0[0] + 2 * v * u * B1[0] + u * u * B2[0], bz = v * v * B0[1] + 2 * v * u * B1[1] + u * u * B2[1];
      const tx = 2 * v * (B1[0] - B0[0]) + 2 * u * (B2[0] - B1[0]), tz = 2 * v * (B1[1] - B0[1]) + 2 * u * (B2[1] - B1[1]);
      boat.position.set(bx, 0.2 + Math.sin(t * 2) * 0.03, bz);
      boat.rotation.y = Math.atan2(-tz, tx);
      boat.rotation.z = Math.sin(t * 2) * 0.05;
      pop(boat, lerp(1, 0.55, u) * ss(k, 0, 0.03) * (1 - ss(k, 0.96, 1)));
      arm.rotation.z = -0.9 + Math.sin(t * 7) * 0.5 * (k < 0.5 || k > 0.84 ? 1 : 0.2);
      const hf = ss(k, 0.05, 0.3);
      heart.position.set(lerp(-1.2, bx, hf), lerp(1.6, 1.1, hf) + Math.sin(Math.PI * hf) * 0.6, lerp(0.9, bz, hf));
      pop(heart, bump(k, 0.04, 0.08, 0.26, 0.32));
      // the sun
      const set = ss(k, 0.1, 0.44), rise = ss(k, 0.56, 0.8), back = ss(k, 0.9, 1);
      const sx = k < 0.5 ? -1.4 : lerp(1.4, -1.4, back);
      const sy = k < 0.5 ? lerp(2.6, 0.5, set) : lerp(0.5, 2.8, rise) + lerp(0, -0.2, back) + Math.sin(Math.PI * back) * 0.9;
      sun.position.set(sx, sy, -2);
      sun.scale.setScalar(Math.max(0.02, k < 0.5 ? 1 - ss(k, 0.36, 0.46) : ss(k, 0.54, 0.64)));
      const day = ss(k, 0.5, 0.6) * (1 - back);
      sunMat.color.setRGB(1, lerp(0.5, 0.86, day), lerp(0.25, 0.4, day));
      const glow = bump(k, 0.64, 0.8, 0.88, 0.93);
      rays.position.set(sx, sy, -2);
      rays.rotation.z = t * 0.5;
      pop(rays, glow);
      path.forEach(function (b, i) { b.visible = glow * 5 > i + 0.5 && Math.sin(t * 4 + i) > -0.6; });
      twinkle.position.set(bx, 1.05 + Math.sin(t * 3) * 0.06, bz);
      pop(twinkle, glow);
      // the page turns between the sunset and the sunrise
      page.rotation.z = k > 0.97 ? 0 : Math.PI * ss(k, 0.44, 0.58);
      endDot.visible = k < 0.5;
      pop(newStar, bump(k, 0.56, 0.62, 0.93, 0.97));
      newStar.rotation.y = t * 2;
    };
    return g;
  }
};
