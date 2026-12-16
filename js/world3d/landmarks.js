// 🗺️ The things that stand on the map: one landmark per kind of realm (MQ.world.KINDS), the shared sites
// (mind maps, revision, exams, review, project), the secrets, and the four lands of the world view.
// Each builder returns a THREE.Group about 4 units wide standing on y = 0. Adding a kind: WORLD_GUIDE.md
import { THREE } from "./engine.js";
import { mat, box, cyl, cone, ball, gem, torus, group, tree, mountain, island, fogPuff, emojiSprite, aurora, rng, trees } from "./kit.js";

const STONE = 0xb9b2a6, DARK = 0x2b2b3a, WOOD = 0x8a5a2b, SAND = 0xead9a4, GRASS = 0x6fbf73, WATER = 0x4fb3d9,
  GOLD = 0xf2c14e, WHITE = 0xf7f4ec, RED = 0xd9483b, LAMP = 0xfff0a0;

const at = function (o, x, y, z) { o.position.set(x, y, z); return o; };
const rot = function (o, x, y, z) { o.rotation.set(x || 0, y || 0, z || 0); return o; };
const scl = function (o, x, y, z) { o.scale.set(x, y === undefined ? x : y, z === undefined ? x : z); return o; };
const spin = function (o, speed, axis) { o.userData.tick = function (t) { o.rotation[axis || "y"] = t * speed; }; return o; };
const bob = function (o, amp, speed, phase) { let y0 = null; o.userData.tick = function (t) { if (y0 === null) y0 = o.position.y; o.position.y = y0 + Math.sin(t * (speed || 1.5) + (phase || 0)) * amp; }; return o; };

// ---- one builder per kind: returns { g, lamps: [[x, y, z]], top } (top = height of the flag) ----
const KIND = {
  icefire: function () {
    const lava = bob(ball(0.32, 0xff7a2a, 1.1, 2.75, 0, { glow: true }), 0.12, 3);
    return { g: group(cone(1.3, 3, 0xbfe6ff, -1, 1.5, 0.2, 6), cone(0.7, 1.6, 0xe6f6ff, -0.2, 0.8, 1.1, 5), gem(0.4, 0x9fdcff, -1.9, 0.4, 1),
      cyl(0.45, 1.3, 2.6, 0x4a3b3b, 1.1, 1.3, 0, 7), lava, cone(0.25, 0.9, 0xff5a1f, 1.75, 0.9, 0.7, 4)), lamps: [[0, 0.5, 1.6], [1.9, 0.5, -0.9]], top: 3.2 };
  },
  forest: function (c) {
    const g = group();
    [[-1.2, 0, 2.6], [0.2, -0.6, 3.4], [1.3, 0.3, 2.4], [-0.3, 1.1, 2], [1, -1.3, 1.7]].forEach(function (p, i) { g.add(at(tree(p[2], i % 2 ? 0x2f8f4e : 0x49a95f), p[0], 0, p[1])); });
    g.add(cyl(0.12, 0.14, 0.4, WHITE, 0.2, 0.2, 1.5, 6), scl(ball(0.36, RED, 0.2, 0.5, 1.5), 1, 0.6, 1));
    return { g: g, lamps: [[-0.8, 0.5, 1.4], [1.3, 0.5, 1.2], [0.2, 3.5, -0.6]], top: 3.6 };
  },
  market: function (c) {
    const g = group();
    [[-1.2, 0.4, 0xe2674f], [0.2, -0.7, 0xe0a526], [1.3, 0.6, 0x5aa9e6]].forEach(function (p) {
      g.add(box(1, 0.7, 0.8, WOOD, p[0], 0.35, p[1]), rot(cone(0.95, 0.7, p[2], p[0], 1.2, p[1], 4), 0, Math.PI / 4), cyl(0.04, 0.04, 0.5, WOOD, p[0] - 0.4, 0.8, p[1] + 0.3, 4), cyl(0.04, 0.04, 0.5, WOOD, p[0] + 0.4, 0.8, p[1] + 0.3, 4));
    });
    g.add(ball(0.18, 0xd9483b, -1.2, 0.8, 0.75), ball(0.18, 0x6fbf73, 0.2, 0.8, -0.35), ball(0.18, 0xf2c14e, 1.3, 0.8, 0.95));
    return { g: g, lamps: [[-0.5, 1.5, 0.2], [0.8, 1.5, 0], [0, 1.2, 1.4]], top: 2 };
  },
  cave: function () {
    const rock = scl(ball(1.9, 0x8d8794, 0, 0.9, 0), 1.15, 0.85, 1);
    const g = group(rock, scl(ball(0.9, DARK, 0, 0.5, 1.45, { glow: true }), 0.85, 1, 0.5), ball(0.7, 0x77717f, -1.7, 0.4, 0.8), ball(0.5, 0x9a94a2, 1.8, 0.3, 0.6));
    [[0.9, 0x7ae0ff], [-0.8, 0xc58bff], [0.2, 0x7affc0]].forEach(function (p, i) { g.add(bob(gem(0.28, p[1], p[0], 0.45, 1.95 + i * 0.1, { glow: true }), 0.06, 2, i)); });
    return { g: g, lamps: [[0.9, 1.2, 1.7], [-0.9, 1.2, 1.7]], top: 2.6 };
  },
  lighthouse: function () {
    const ray = cone(1.2, 5, LAMP, 0, 0, 2.5, 10, { glow: true, opacity: 0.3, key: "ray" });
    ray.rotation.x = -Math.PI / 2;
    const head = spin(group(ball(0.4, LAMP, 0, 0, 0, { glow: true }), ray), 0.9);
    head.position.y = 4.1;
    return { g: group(cyl(1.5, 1.7, 0.5, STONE, 0, 0.25, 0, 9), cyl(0.55, 0.9, 1.2, WHITE, 0, 1.1, 0, 9), cyl(0.5, 0.56, 1, RED, 0, 2.2, 0, 9), cyl(0.44, 0.5, 1, WHITE, 0, 3.2, 0, 9),
      cyl(0.7, 0.7, 0.12, DARK, 0, 3.75, 0, 9), head, cone(0.6, 0.6, RED, 0, 4.8, 0, 9)), lamps: [[1.2, 0.7, 0.8], [-1.2, 0.7, 0.8]], top: 5.1 };
  },
  castle: function (c) {
    const g = group(box(2.2, 1.4, 2.2, STONE, 0, 0.7, 0), box(1.1, 2.2, 1.1, 0xcfc8bb, 0, 1.6, 0), cone(0.95, 1, c, 0, 3.2, 0, 4), box(0.5, 0.8, 0.1, DARK, 0, 0.4, 1.11));
    g.children[2].rotation.y = Math.PI / 4;
    [[-1.1, -1.1], [1.1, -1.1], [-1.1, 1.1], [1.1, 1.1]].forEach(function (p) { g.add(cyl(0.42, 0.46, 2, 0xcfc8bb, p[0], 1, p[1], 7), cone(0.56, 0.8, c, p[0], 2.4, p[1], 7)); });
    return { g: g, lamps: [[-0.4, 1, 1.15], [0.4, 1, 1.15], [0, 2.3, 0.6]], top: 3.7 };
  },
  valley: function () {
    const river = box(0.7, 0.06, 4.2, WATER, 0, 0.05, 0, { glow: true, key: "river" });
    river.userData.tick = function (t) { river.scale.x = 1 + Math.sin(t * 2) * 0.06; };
    return { g: group(scl(ball(1.5, 0x5fae63, -1.5, 0.2, -0.3), 1, 0.85, 1.2), scl(ball(1.2, 0x79c27c, 1.5, 0.1, 0.4), 1, 0.9, 1.2), river,
      box(1.5, 0.12, 0.5, WOOD, 0, 0.4, 0.5), box(0.08, 0.3, 0.5, WOOD, -0.7, 0.55, 0.5), box(0.08, 0.3, 0.5, WOOD, 0.7, 0.55, 0.5), at(tree(1.5, 0x2f8f4e), -1.3, 1.25, -0.2), at(tree(1.1, 0x49a95f), 1.6, 1, 0.5)),
      lamps: [[-0.75, 0.9, 0.5], [0.75, 0.9, 0.5]], top: 3 };
  },
  workshop: function (c) {
    const gear = spin(torus(0.55, 0.14, GOLD, 0, 1.2, 1.02), 0.8, "z");
    const bubble = bob(ball(0.16, 0x9effc9, 1.4, 1.5, 0.9, { glow: true }), 0.25, 2.5);
    return { g: group(box(2.4, 1.6, 2, 0xd8c7a6, 0, 0.8, 0), rot(cyl(0.01, 1.9, 0.9, c, 0, 2.05, 0, 4), 0, Math.PI / 4), cyl(0.25, 0.3, 1.6, 0x8d5b4c, 0.8, 2.3, -0.5, 6), gear,
      cone(0.4, 0.8, 0x8ee0d0, 1.4, 0.4, 0.9, 8, { opacity: 0.75, key: "glass" }), cyl(0.1, 0.1, 0.5, 0x8ee0d0, 1.4, 0.95, 0.9, 6, { opacity: 0.75, key: "glass" }), bubble),
      lamps: [[-0.7, 0.9, 1.05], [0.75, 0.9, 1.05]], top: 3.3 };
  },
  city: function (c) {
    const g = group();
    [[-1.2, -0.5, 2.2, 0xd9d2c5], [-0.2, 0.4, 3.4, 0xc9d6e2], [0.9, -0.3, 2.7, 0xe0cdb0], [1.5, 0.9, 1.5, 0xd9d2c5], [-1.1, 1, 1.3, 0xe0cdb0], [0.3, -1.3, 1.7, 0xc9d6e2]].forEach(function (p, i) {
      g.add(box(0.85, p[2], 0.85, p[3], p[0], p[2] / 2, p[1]));
      if (i % 2 === 0) g.add(rot(cone(0.62, 0.5, c, p[0], p[2] + 0.25, p[1], 4), 0, Math.PI / 4));
    });
    return { g: g, lamps: [[-0.2, 2.2, 0.85], [0.9, 1.6, 0.15], [-1.2, 1.3, -0.05], [1.5, 0.9, 1.35], [-0.2, 1.1, 0.85]], top: 3.8 };
  },
  site: function () {
    const arm = spin(group(box(2.6, 0.12, 0.12, GOLD, 0.7, 0, 0), cyl(0.02, 0.02, 1.1, DARK, 1.7, -0.55, 0, 4), box(0.35, 0.3, 0.35, STONE, 1.7, -1.2, 0)), 0.35);
    arm.position.set(-1.1, 3.4, -0.6);
    return { g: group(box(2, 0.9, 0.3, STONE, 0.4, 0.45, 0.8), box(0.3, 1.5, 1.8, STONE, 1.3, 0.75, -0.1), box(0.9, 0.5, 0.3, 0xcfc8bb, -0.1, 1.15, 0.8),
      cyl(0.09, 0.09, 3.4, GOLD, -1.1, 1.7, -0.6, 5), arm, box(0.5, 0.5, 0.5, WOOD, -0.6, 0.25, 0.2), box(0.5, 0.5, 0.5, WOOD, -1.2, 0.25, 0.9)), lamps: [[0.4, 1.1, 1], [1.3, 1.7, -0.1]], top: 3.8 };
  },
  pyramid: function () {
    const cap = bob(gem(0.3, GOLD, 0, 3.3, 0, { glow: true }), 0.12, 2);
    return { g: group(rot(cone(2.1, 2.9, 0xe3c27a, 0, 1.45, 0, 4), 0, Math.PI / 4), rot(cone(0.9, 1.2, 0xd6b064, 1.8, 0.6, 1.3, 4), 0, Math.PI / 4), cap, box(0.4, 0.6, 0.1, DARK, 0, 0.3, 1.45)),
      lamps: [[-0.5, 0.5, 1.6], [0.5, 0.5, 1.6]], top: 3.6 };
  },
  observatory: function (c) {
    const planet = group(ball(0.3, 0xffc27a, 1.9, 0, 0), rot(torus(0.5, 0.04, WHITE, 1.9, 0, 0), 1.2));
    planet.position.y = 3.2;
    spin(planet, 0.5);
    return { g: group(cyl(1.3, 1.4, 1.4, WHITE, 0, 0.7, 0, 10), scl(ball(1.3, c, 0, 1.4, 0, { smooth: true }), 1, 0.8, 1), rot(cyl(0.22, 0.3, 1.8, DARK, 0.5, 2.4, 0.5, 7), 0.7, 0, -0.5), planet),
      lamps: [[0, 0.8, 1.4], [1.2, 0.8, 0.6], [-1.2, 0.8, 0.6]], top: 3.9 };
  },
  volcano: function () {
    const g = group(cyl(0.6, 2, 2.6, 0x5a4540, 0, 1.3, 0, 8), cyl(0.5, 0.58, 0.1, 0xff6a1f, 0, 2.6, 0, 8, { glow: true }), cone(0.3, 1.6, 0xff6a1f, 1, 1, 1.1, 4, { glow: true }));
    g.children[2].rotation.set(0.5, 0, -0.6);
    for (let i = 0; i < 3; i++) {
      const s = ball(0.4, 0xd8d0cc, 0, 3, 0, { opacity: 0.7, key: "smoke" });
      s.userData.tick = function (t) { const k = (t * 0.25 + i / 3) % 1; s.position.set(Math.sin(k * 5 + i) * 0.4, 2.8 + k * 3, 0); s.scale.setScalar(0.5 + k * 1.3); s.visible = k < 0.9; };
      g.add(s);
    }
    return { g: g, lamps: [[1.5, 0.5, 1.2], [-1.5, 0.5, 1]], top: 3.4 };
  },
  swamp: function () {
    const g = group(cyl(2, 2, 0.1, 0x4f8a6a, 0, 0.05, 0, 10), cyl(1.4, 1.4, 0.12, 0x3f7a8a, 0.2, 0.06, 0.1, 9, { glow: true, key: "bog" }));
    [[-1.3, 0.6], [-1, -0.9], [1.4, -0.6], [1.2, 1.1], [-0.2, 1.5]].forEach(function (p, i) { g.add(cyl(0.04, 0.05, 1.3, 0x7fb069, p[0], 0.65, p[1], 4), cyl(0.09, 0.09, 0.35, 0x6b4a2b, p[0], 1.3, p[1], 5)); });
    [[0.5, 0.3], [-0.4, -0.3], [0.2, -0.8]].forEach(function (p, i) { g.add(cyl(0.3, 0.3, 0.04, 0x8fd18a, p[0], 0.14, p[1], 7), bob(ball(0.1, 0xc8ffd9, p[0] + 0.5, 0.4, p[1] + 0.3, { glow: true }), 0.3, 1.6, i * 2)); });
    g.add(at(tree(2.2, 0x3e7d5a, 0x4a3b2b), -1.6, 0, -0.3));
    return { g: g, lamps: [[1.3, 0.9, 0.3], [-0.6, 0.9, 1.2]], top: 2.6 };
  },
  maze: function (c) {
    const g = group(cyl(2, 2, 0.1, 0xcdbf9e, 0, 0.05, 0, 4));
    g.children[0].rotation.y = Math.PI / 4;
    const W = 0x4f9a5a;
    [[0, -1.2, 2.4, 0.2], [0, 1.2, 1.4, 0.2], [-1.2, 0, 0.2, 2.4], [1.2, 0.3, 0.2, 1.8], [0, -0.6, 1.4, 0.2], [-0.6, 0.3, 0.2, 1], [0.6, 0.1, 0.2, 1], [0, 0.6, 0.6, 0.2]].forEach(function (w) { g.add(box(w[2], 0.7, w[3], W, w[0], 0.4, w[1])); });
    g.add(bob(gem(0.25, c, 0, 1.2, 0, { glow: true }), 0.15, 2));
    return { g: g, lamps: [[-1.2, 0.9, -1.2], [1.2, 0.9, -1.2], [1.2, 0.9, 1.2]], top: 2.2 };
  },
  hall: function (c) {
    const g = group(box(3, 0.3, 2.2, WHITE, 0, 0.15, 0), box(2.4, 1.5, 1.4, 0xe8dcc0, 0, 1.2, -0.2), box(3, 0.25, 2.2, WHITE, 0, 2.1, 0));
    for (let i = 0; i < 4; i++) g.add(cyl(0.16, 0.18, 1.7, WHITE, -1.2 + i * 0.8, 1.15, 0.85, 7));
    const roof = rot(cyl(0.01, 1.6, 0.8, c, 0, 2.6, 0, 3), Math.PI / 2, 0, 0);
    scl(roof, 1.05, 1.35, 1);
    const book = bob(group(box(0.7, 0.1, 0.5, c, 0, 0, 0), box(0.62, 0.06, 0.46, WHITE, 0, 0.07, 0)), 0.15, 1.8);
    book.position.set(0, 3.5, 0.4);
    g.add(roof, book);
    return { g: g, lamps: [[-0.8, 0.8, 1.1], [0.8, 0.8, 1.1], [0, 1.6, 0.6]], top: 3.9 };
  },
  harbor: function (c) {
    const boat = group(box(1.4, 0.35, 0.6, WOOD, 0, 0.2, 0), cyl(0.04, 0.04, 1.5, DARK, 0, 1, 0, 4), rot(cone(0.55, 1.1, WHITE, 0.3, 1.15, 0, 3), 0, 0, 0));
    boat.position.set(0.9, 0.1, 1.1);
    boat.userData.tick = function (t) { boat.rotation.z = Math.sin(t * 1.4) * 0.08; boat.position.y = 0.1 + Math.sin(t * 1.4) * 0.06; };
    return { g: group(cyl(2, 2, 0.1, WATER, 0.3, 0.04, 0.6, 10, { glow: true, key: "sea" }), box(2.6, 0.2, 0.7, WOOD, -0.6, 0.35, -0.5), box(0.7, 0.2, 1.6, WOOD, -0.2, 0.35, 0.4),
      box(1, 0.9, 0.8, 0xd8c7a6, -1.4, 0.9, -0.6), rot(cone(0.8, 0.5, c, -1.4, 1.6, -0.6, 4), 0, Math.PI / 4), boat, cyl(0.07, 0.07, 0.7, DARK, -0.2, 0.6, 1.1, 5)),
      lamps: [[-0.2, 1.05, 1.1], [0.6, 0.6, -0.5]], top: 2.4 };
  },
  island: function () {
    const palm = group(rot(cyl(0.09, 0.13, 1.9, 0x9a7446, 0, 0.95, 0, 5), 0, 0, -0.15));
    for (let i = 0; i < 5; i++) palm.add(rot(scl(cone(0.25, 1.2, 0x3e9a57, Math.cos(i * 1.26) * 0.5 + 0.15, 1.85, Math.sin(i * 1.26) * 0.5, 4), 1, 1, 0.4), Math.sin(i * 1.26) * 1.1, 0, -Math.cos(i * 1.26) * 1.1));
    const ring = torus(1.9, 0.06, WHITE, 0, 0.05, 0, { glow: true, key: "foam" });
    ring.rotation.x = Math.PI / 2;
    ring.userData.tick = function (t) { ring.scale.setScalar(1 + Math.sin(t * 1.3) * 0.04); };
    return { g: group(scl(ball(1.5, SAND, 0, 0, 0, { smooth: true }), 1.1, 0.4, 1.1), ring, palm, ball(0.3, 0x8d8794, 0.9, 0.4, 0.6), box(0.5, 0.35, 0.4, WOOD, -0.8, 0.55, 0.5)),
      lamps: [[-0.8, 0.95, 0.5], [0.6, 0.7, -0.6]], top: 2.8 };
  },
  hill: function () {
    return { g: group(scl(ball(1.7, GRASS, 0, 0, 0, { smooth: true }), 1.1, 0.6, 1.1), at(tree(1.8, 0x2f8f4e), 0.3, 0.9, 0), at(tree(1.1, 0x49a95f), -0.9, 0.6, 0.6), ball(0.3, 0x8d8794, 1, 0.5, 0.9)),
      lamps: [[-0.2, 1.1, 0.9], [1, 0.9, 0.2]], top: 2.9 };
  }
};

function flag(color, h) {
  const cloth = box(0.8, 0.5, 0.04, color, 0.42, h - 0.3, 0);
  cloth.userData.tick = function (t) { cloth.rotation.y = Math.sin(t * 3) * 0.35; };
  return group(cyl(0.04, 0.04, h, DARK, 0, h / 2, 0, 4), cloth);
}
function critters(h) {
  const g = group();
  for (let i = 0; i < 3; i++) {
    const b = group(rot(cone(0.1, 0.5, WHITE, -0.2, 0, 0, 3), 0, 0, 1.2), rot(cone(0.1, 0.5, WHITE, 0.2, 0, 0, 3), 0, 0, -1.2));
    b.userData.tick = function (t) {
      const a = t * 0.9 + i * 2.1;
      b.position.set(Math.cos(a) * 2.2, h + 0.6 + Math.sin(t * 1.3 + i) * 0.4, Math.sin(a) * 2.2);
      b.rotation.y = -a;
      b.children[0].rotation.z = 1.2 + Math.sin(t * 9 + i) * 0.5; b.children[1].rotation.z = -1.2 - Math.sin(t * 9 + i) * 0.5;
    };
    g.add(b);
  }
  return g;
}
// the show of a finished unit; three kinds so that neighbours differ
function show(n, h) {
  const k = n % 3;
  if (k === 0) return at(scl(aurora(5, 0), 0.55), 0, h + 2.5, 0);
  if (k === 1) {
    const g = group();
    [0xe2674f, 0xe0a526, 0x6fbf73, 0x5aa9e6, 0x7a5cc7].forEach(function (c, i) {
      const arc = new THREE.Mesh(new THREE.TorusGeometry(3.2 - i * 0.16, 0.08, 4, 24, Math.PI), mat(c, { glow: true, key: "bow" }));
      g.add(arc);
    });
    g.position.y = 0.2;
    return g;
  }
  const g = group();
  for (let i = 0; i < 14; i++) {
    const s = gem(0.12, [GOLD, 0xff8fb0, 0x8fe0ff][i % 3], 0, 0, 0, { glow: true });
    s.userData.tick = function (t) {
      const ph = (t * 0.6 + i * 0.37) % 1, a = i * 2.4;
      s.position.set(Math.cos(a) * ph * 2.4, h + 1 + ph * 2.5 - ph * ph * 2, Math.sin(a) * ph * 2.4);
      s.scale.setScalar(1.4 * (1 - ph));
    };
    g.add(s);
  }
  return g;
}

/**
 * a unit's landmark. userData.setLevel(n, animate) shows what the level has earned:
 * 0 fog · 1 clear · 2 lamps · 3 flag and birds · 4 its own show.
 */
export function landmark(kind, color, level, seed, emoji) {
  const b = (KIND[kind] || KIND.hill)(color);
  const g = new THREE.Group();
  const pad = cyl(2.7, 2.9, 0.16, color, 0, 0.02, 0, 12);
  g.add(pad, b.g);
  b.g.position.y = 0.1;
  const lamps = group();
  b.lamps.forEach(function (p, i) { lamps.add(bob(ball(0.13, LAMP, p[0], p[1] + 0.1, p[2], { glow: true }), 0.04, 2.5, i)); });
  const folk = group(walker((seed || 0) * 3 + 1, ringRoute(2.35), 15 + (seed || 0) % 5, 0.12));
  const lv3 = group(at(flag(color, 1.6), 1.9, 0.1, -1.6), critters(b.top), walker((seed || 0) * 3 + 2, ringRoute(2.05, 0, 0, true), 19, 0.12), walker((seed || 0) * 3 + 3, ringRoute(2.5), 23, 0.12));
  const lv4 = show(seed || 0, b.top);
  const fog = fogPuff(2.6);
  fog.scale.y = 0.42;                                   // a low mist: the place shows through, waiting to be woken
  let icon = null;
  if (emoji) { icon = bob(emojiSprite(emoji, 1.5), 0.18, 1.6, seed); icon.position.y = b.top + 1.3; g.add(icon); }
  g.add(lamps, lv3, lv4, fog, folk);
  const pops = [];
  g.userData.top = b.top;
  g.userData.level = -1;
  g.userData.parts = { building: b.g, lamps: lamps, icon: icon, fog: fog };   // scene-region swaps the building for the unit's 🧊 model
  g.userData.setLevel = function (n, animate) {
    const was = g.userData.level;
    g.userData.level = n;
    [[lamps, 2], [lv3, 3], [lv4, 4]].forEach(function (p) {
      const on = n >= p[1];
      if (on && !p[0].visible && animate) pops.push({ o: p[0], k: 0 });
      p[0].visible = on;
    });
    folk.visible = n >= 1;
    if (n === 0) { fog.visible = true; b.g.scale.setScalar(0.94); }
    else { if (was === 0 && animate) fog.userData.clear(true); else fog.visible = false; b.g.scale.setScalar(1); }
    if (animate && was >= 0) pops.push({ o: b.g, k: 0, jump: true });
  };
  g.userData.tick = function (t, dt) {
    for (let i = pops.length - 1; i >= 0; i--) {
      const p = pops[i];
      p.k = Math.min(1, p.k + dt / 0.7);
      const e = 1 + Math.sin(p.k * Math.PI) * 0.22;
      if (p.jump) { p.o.scale.setScalar(e); p.o.position.y = 0.1 + Math.sin(p.k * Math.PI) * 0.5; }
      else p.o.scale.setScalar(p.k * e);
      if (p.k >= 1) pops.splice(i, 1);
    }
  };
  lamps.visible = lv3.visible = lv4.visible = false;
  g.userData.setLevel(level, false);
  return g;
}

// ---- shared sites ----
const SITE = {
  // 🧠 Tree of Knowledge
  mindmap: function () {
    const g = group(cyl(0.5, 0.9, 3.2, 0x6b4a2b, 0, 1.6, 0, 7));
    [[0, 4.3, 0, 1.9], [-1.5, 3.5, 0.4, 1.2], [1.4, 3.6, -0.3, 1.3], [0.3, 3.4, 1.4, 1.1], [-0.3, 3.5, -1.4, 1.1]].forEach(function (p, i) { g.add(ball(p[3], i % 2 ? 0x3fbf9a : 0x57d6a8, p[0], p[1], p[2])); });
    const lights = group();
    for (let i = 0; i < 9; i++) lights.add(gem(0.16, [0xfff2a8, 0x9fe8ff, 0xffb7e0][i % 3], Math.cos(i * 0.7) * 2.6, 2.6 + (i % 4) * 0.7, Math.sin(i * 0.7) * 2.6, { glow: true }));
    g.add(spin(lights, 0.35));
    return { g: g, top: 6.2 };
  },
  // ⚡ Temple of Memory
  cram: function () {
    const g = group(box(3.2, 0.3, 2.6, WHITE, 0, 0.15, 0), box(2.8, 0.3, 2.2, WHITE, 0, 0.45, 0), box(3.2, 0.3, 2.6, WHITE, 0, 2.6, 0), rot(cyl(0.01, 1.75, 0.9, 0xd9a066, 0, 3.2, 0, 4), 0, Math.PI / 4));
    [[-1.2, -0.9], [1.2, -0.9], [-1.2, 0.9], [1.2, 0.9], [0, -0.9]].forEach(function (p) { g.add(cyl(0.18, 0.2, 2, WHITE, p[0], 1.6, p[1], 7)); });
    const flame = gem(0.4, 0xffc04a, 0, 1.4, 0.2, { glow: true });
    flame.userData.tick = function (t) { flame.scale.set(1, 1.2 + Math.sin(t * 9) * 0.2, 1); flame.rotation.y = t * 2; };
    g.add(cyl(0.3, 0.2, 0.5, STONE, 0, 0.85, 0.2, 6), flame);
    return { g: g, top: 4 };
  },
  // 📝 The Arena
  exams: function () {
    const g = group(cyl(2.4, 2.6, 0.5, 0xd9c9a6, 0, 0.25, 0, 14), cyl(1.6, 1.6, 0.52, SAND, 0, 0.26, 0, 14));
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * Math.PI * 2;
      if (i === 2) continue;                                  // the gate
      g.add(box(0.9, 1.5 + (i % 2) * 0.3, 0.5, 0xd9c9a6, Math.cos(a) * 2.2, 1.1, Math.sin(a) * 2.2));
      g.children[g.children.length - 1].rotation.y = -a + Math.PI / 2;
    }
    g.add(at(flag(RED, 2.6), -1.6, 1.2, 1.6), at(flag(0x3a6fc4, 2.6), 1.6, 1.2, 1.6));
    return { g: g, top: 4 };
  },
  // 🔁 Spring of Recall
  review: function () {
    const g = group(cyl(1.7, 1.9, 0.4, STONE, 0, 0.2, 0, 10), cyl(1.4, 1.4, 0.42, WATER, 0, 0.22, 0, 10, { glow: true, key: "pool" }), cyl(0.2, 0.3, 1, STONE, 0, 0.7, 0, 6));
    for (let i = 0; i < 3; i++) {
      const r = torus(0.5, 0.04, WHITE, 0, 0.46, 0, { glow: true, key: "ripple" });
      r.rotation.x = Math.PI / 2;
      r.userData.tick = function (t) { const k = (t * 0.4 + i / 3) % 1; r.scale.setScalar(0.4 + k * 2.2); r.visible = k < 0.95; };
      g.add(r);
    }
    for (let i = 0; i < 6; i++) {
      const d = ball(0.1, 0xbfefff, 0, 1.2, 0, { glow: true });
      d.userData.tick = function (t) { const k = (t * 0.9 + i / 6) % 1, a = i * 1.05; d.position.set(Math.cos(a) * k * 0.9, 1.2 + k * 1.2 - k * k * 2, Math.sin(a) * k * 0.9); };
      g.add(d);
    }
    return { g: g, top: 2.4 };
  },
  // 🔭 a unit's project
  project: function () {
    return { g: group(cyl(0.03, 0.03, 1, DARK, -0.25, 0.5, 0.2, 4), cyl(0.03, 0.03, 1, DARK, 0.25, 0.5, 0.2, 4), cyl(0.03, 0.03, 1, DARK, 0, 0.5, -0.25, 4),
      rot(cyl(0.12, 0.18, 1.1, 0x3a6fc4, 0, 1.15, 0, 7), 0.9, 0, 0), bob(gem(0.12, GOLD, 0, 1.9, 0.5, { glow: true }), 0.1, 3)), top: 1.6 };
  }
};
export function site(kind) {
  const b = (SITE[kind] || SITE.project)();
  b.g.userData.top = b.top;
  return b.g;
}

// ---- secrets ----
/** type: chest | legend | portal | summit. userData.pop() plays its arrival; chest has userData.open(animate). */
export function secret(type, color, emoji) {
  let g;
  if (type === "chest") {
    const lid = group(box(1.1, 0.3, 0.75, 0x9a5a2b, 0, 0.15, -0.37), box(1.14, 0.08, 0.79, GOLD, 0, 0.02, -0.37));
    lid.position.set(0, 0.6, 0.37);
    const glow = bob(gem(0.22, 0xfff2a8, 0, 1.5, 0, { glow: true }), 0.15, 2.5);
    g = group(box(1.1, 0.6, 0.75, 0x8a4f25, 0, 0.3, 0), box(1.14, 0.1, 0.79, GOLD, 0, 0.55, 0), box(0.16, 0.22, 0.05, GOLD, 0, 0.5, 0.4), lid, spin(glow, 1.5));
    let target = 0;
    g.userData.open = function (animate) { target = -1.25; if (!animate) lid.rotation.x = target; };
    g.userData.tick = function (t, dt) { lid.rotation.x += (target - lid.rotation.x) * Math.min(1, dt * 5); };
    g.userData.top = 1.6;
  } else if (type === "legend") {
    const wingL = rot(cone(0.5, 1.6, color, -0.8, 0.1, 0, 3), 0, 0, 1.3), wingR = rot(cone(0.5, 1.6, color, 0.8, 0.1, 0, 3), 0, 0, -1.3);
    const body = group(scl(ball(0.7, color, 0, 0, 0, { smooth: true }), 1, 0.9, 1.5), ball(0.42, color, 0, 0.35, 1), rot(cone(0.25, 1.4, color, 0, 0, -1.5, 5), -Math.PI / 2), ball(0.08, 0xffffff, -0.18, 0.48, 1.36, { glow: true }), ball(0.08, 0xffffff, 0.18, 0.48, 1.36, { glow: true }), wingL, wingR);
    const icon = emoji ? emojiSprite(emoji, 1.5) : null;
    if (icon) { icon.position.y = 1.7; body.add(icon); }
    g = group(body);
    g.userData.orbit = { r: 5, y: 7, speed: 0.35, cx: 0, cz: 0 };
    g.userData.tick = function (t) {
      const o = g.userData.orbit, a = t * o.speed;
      g.position.set(o.cx + Math.cos(a) * o.r, o.y + Math.sin(t * 0.9) * 0.6, o.cz + Math.sin(a) * o.r);
      g.rotation.y = -a;
      wingL.rotation.z = 1.3 + Math.sin(t * 5) * 0.5; wingR.rotation.z = -1.3 - Math.sin(t * 5) * 0.5;
    };
    g.userData.top = 2.4;
  } else if (type === "portal") {
    const swirl = spin(new THREE.Mesh(new THREE.CircleGeometry(1.25, 16), mat(0x9f8bff, { glow: true, opacity: 0.75, key: "swirl" })), 1.2, "z");
    swirl.material.side = THREE.DoubleSide;
    const ring = torus(1.4, 0.2, GOLD, 0, 0, 0);
    const sparks = group();
    for (let i = 0; i < 6; i++) sparks.add(gem(0.1, 0xd9d0ff, Math.cos(i * 1.05) * 1.8, Math.sin(i * 1.05) * 1.8, 0, { glow: true }));
    const gate = group(ring, swirl, spin(sparks, -0.8, "z"));
    gate.position.y = 2;
    g = group(cyl(1.3, 1.6, 0.4, STONE, 0, 0.2, 0, 8), gate);
    g.userData.top = 4;
  } else {
    g = group(cyl(1.6, 1.9, 0.5, 0xe8dcc0, 0, 0.25, 0, 8), cyl(0.9, 1.1, 1.2, WHITE, 0, 1.1, 0, 8), spin(gem(0.5, GOLD, 0, 3.6, 0, { glow: true }), 1), at(scl(aurora(6, 0), 0.5), 0, 5, 0));
    g.userData.top = 4.4;
  }
  let pop = 1;
  const inner = g.userData.tick;
  g.userData.tick = function (t, dt) {
    if (inner) inner(t, dt);
    if (pop < 1) { pop = Math.min(1, pop + dt / 0.8); g.scale.setScalar(pop * (1 + Math.sin(pop * Math.PI) * 0.3)); }
  };
  g.userData.pop = function () { pop = 0; g.scale.setScalar(0.001); g.visible = true; };
  return g;
}

// ---- the four lands of the world view (about 12 units wide) ----
function mini(kind, color, x, z, s, y) {
  const b = (KIND[kind] || KIND.hill)(color);
  b.g.position.set(x, y || 0, z);
  b.g.scale.setScalar(s || 1);
  return b.g;
}
function scatter(n, radius, seed, avoid) {
  const r = rng(seed), out = [];
  let guard = 0;
  while (out.length < n && guard++ < n * 20) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * radius, x = Math.cos(a) * d, z = Math.sin(a) * d;
    if ((avoid || []).some(function (p) { return Math.hypot(p[0] - x, p[1] - z) < (p[2] || 2.4); })) continue;
    out.push({ x: x, z: z, s: 0.7 + r() * 0.8 });
  }
  return out;
}
export { scatter };

const LAND = {
  // Maths 7 · Origin Archipelago: a cluster of small islands
  "7": function () {
    const g = group(island(4.2, 0x7fcf8a, 0x8a6b4a, 71), at(island(2.6, 0xdff3ff, 0x7d8aa0, 72), -5.2, 0.6, 1.5), at(island(2.4, SAND, 0x8a6b4a, 73), 4.6, -0.4, 3.2), at(island(1.8, 0x7fcf8a, 0x8a6b4a, 74), 2.5, 1, -4.8));
    g.add(mini("lighthouse", 0, 1.4, -0.6, 0.8), mini("forest", 0, -1.6, 0.8, 0.7), mini("icefire", 0, -5.2, 1.5, 0.75, 0.6), mini("island", 0, 4.6, 3.2, 0.8, -0.4), mini("market", 0, 2.5, -4.8, 0.55, 1));
    g.add(trees(scatter(14, 3.6, 7, [[1.4, -0.6, 1.6], [-1.6, 0.8, 1.8]]), 0x3e9a57));
    return g;
  },
  // Maths 8 · Frontier Continent: high mountains, a city, a pyramid
  "8": function () {
    const g = group(island(6, 0xd9a877, 0x7a4a2f, 81));
    g.add(at(mountain(2.4, 5.2, 0x9a6a4a, true), -2.2, 0, -2.4), at(mountain(1.8, 3.6, 0xa87a58, true), 0.4, 0, -3.4), at(mountain(1.5, 2.6, 0xb58a66, false), -4, 0, -0.4));
    g.add(mini("city", 0xb4532f, 2.4, 0.4, 0.8), mini("pyramid", 0, -1.2, 2.8, 0.8), mini("site", 0, 3.6, -2.6, 0.6));
    g.add(trees(scatter(12, 5.2, 8, [[-2.2, -2.4, 3], [0.4, -3.4, 2.2], [2.4, 0.4, 2], [-1.2, 2.8, 2.2], [3.6, -2.6, 1.6], [-4, -0.4, 1.8]]), 0x6f9a57));
    return g;
  },
  // Science 7 · Greenwood Laboratory: glowing forest, observatory, small volcano
  "s7": function () {
    const g = group(island(5.6, 0x3f9a5a, 0x4a5a3f, 91));
    g.add(mini("observatory", 0x3a6fc4, -1.8, -1.4, 0.9), mini("volcano", 0, 2.6, -2, 0.75), mini("workshop", 0x3f9142, 1, 2.2, 0.7), mini("swamp", 0, -3, 2, 0.6));
    g.add(trees(scatter(34, 5, 9, [[-1.8, -1.4, 2.2], [2.6, -2, 2.2], [1, 2.2, 2], [-3, 2, 1.6]]), 0x2f8f4e));
    for (let i = 0; i < 8; i++) g.add(bob(ball(0.16, [0x9effc9, 0x9fe8ff, 0xfff2a8][i % 3], Math.cos(i * 0.8) * 3.6, 1.6 + (i % 3) * 0.6, Math.sin(i * 0.8) * 3.6, { glow: true }), 0.3, 1.4, i));
    return g;
  },
  // Science 8 · Shooting Star Observatory: a big telescope dome, a workshop, falling stars around it
  "s8": function () {
    const g = group(island(5.4, 0x6f8fd0, 0x3a4466, 97));
    g.add(mini("observatory", 0x3a5fc4, 0, -1.2, 1.1), mini("workshop", 0x8a4fb8, 2.4, 1.8, 0.7), mini("volcano", 0, -2.6, 2.2, 0.6));
    g.add(trees(scatter(22, 5, 13, [[0, -1.2, 2.4], [2.4, 1.8, 2], [-2.6, 2.2, 1.8]]), 0x3f7fa8));
    for (let i = 0; i < 10; i++) g.add(bob(ball(0.15, [0xfff2a8, 0x9fe8ff, 0xffffff][i % 3], Math.cos(i * 0.63) * 3.8, 2 + (i % 4) * 0.5, Math.sin(i * 0.63) * 3.8, { glow: true }), 0.35, 1.2, i));
    return g;
  },
  // English 8 · Library of a Thousand Stories: a tower of giant books, pages flying around it
  "e8": function () {
    const g = group(island(5, 0xe6d6b8, 0x6a4a7a, 101));
    const cols = [0x8a4fb8, 0x2a8a8a, 0xc2477a, 0xe0a526, 0x3a6fc4, 0xd9483b, 0x8a4fb8];
    cols.forEach(function (c, i) {
      const w = 3.2 - i * 0.28;
      g.add(rot(group(box(w, 0.62, w * 0.72, c, 0, 0, 0), box(w * 0.94, 0.46, w * 0.74, WHITE, 0.05, 0, 0)), 0, i * 0.5, 0));
      g.children[g.children.length - 1].position.set(-0.4, 0.35 + i * 0.64, -0.4);
    });
    g.add(bob(gem(0.4, GOLD, -0.4, 5.6, -0.4, { glow: true }), 0.2, 2), mini("hall", 0x8a4fb8, 2.6, 2.4, 0.6), mini("harbor", 0x2a8a8a, -3, 2.6, 0.55));
    const pages = group();
    for (let i = 0; i < 10; i++) {
      const p = box(0.5, 0.02, 0.36, WHITE, Math.cos(i * 0.63) * (3 + i % 3 * 0.5), 2 + (i % 5) * 0.8, Math.sin(i * 0.63) * (3 + i % 3 * 0.5));
      p.userData.tick = function (t) { p.rotation.set(Math.sin(t * 2 + i) * 0.6, t + i, Math.cos(t * 1.7 + i) * 0.5); };
      pages.add(p);
    }
    pages.position.set(-0.4, 0, -0.4);
    g.add(spin(pages, 0.25));
    g.add(trees(scatter(8, 4.4, 10, [[-0.4, -0.4, 3], [2.6, 2.4, 2], [-3, 2.6, 1.8]]), 0xc58bd0));
    return g;
  }
};
export function land(bookId) {
  return (LAND[bookId] || LAND["7"])();
}

// ---- life: small figures that walk about, and the buildings inside a unit (scene-unit.js) ----
const SKIN = [0xf2c9a0, 0xd9a273, 0xa8713f], CLOTH = [0xe2674f, 0x5aa9e6, 0xe0a526, 0x7a5cc7, 0x3f9142, 0xc2477a];
/** a little walker; route(k) → [x, z] for k in 0..1 (a closed loop), lap = seconds per loop */
export function walker(seed, route, lap, y) {
  const body = cone(0.2, 0.5, CLOTH[seed % CLOTH.length], 0, 0.25, 0, 6), head = ball(0.13, SKIN[seed % SKIN.length], 0, 0.6, 0, { smooth: true });
  const g = group(body, head);
  if (seed % 3 === 0) g.add(cone(0.16, 0.14, 0xf7f4ec, 0, 0.74, 0, 6));      // a hat
  const off = (seed * 0.37) % 1, y0 = y || 0;
  g.userData.tick = function (t) {
    const k = (t / lap + off) % 1, p = route(k), q = route((k + 0.01) % 1);
    g.position.set(p[0], y0 + Math.abs(Math.sin(t * 7 + seed)) * 0.07, p[1]);
    g.rotation.y = Math.atan2(q[0] - p[0], q[1] - p[1]);
    g.rotation.z = Math.sin(t * 7 + seed) * 0.08;
  };
  return g;
}
export const ringRoute = function (r, cx, cz, back) {
  return function (k) { const a = (back ? -k : k) * Math.PI * 2; return [(cx || 0) + Math.cos(a) * r, (cz || 0) + Math.sin(a) * r]; };
};
function smoke(x, y, z, n) {
  const g = group();
  for (let i = 0; i < (n || 3); i++) {
    const s = ball(0.22, 0xf4f0ea, 0, 0, 0, { opacity: 0.75, key: "smoke" });
    s.userData.tick = function (t) { const k = (t * 0.3 + i / (n || 3)) % 1; s.position.set(x + Math.sin(k * 4 + i) * 0.25, y + k * 1.8, z); s.scale.setScalar(0.5 + k * 1.2); s.visible = k < 0.92; };
    g.add(s);
  }
  g.userData.optional = true;
  return g;
}

/**
 * a lesson's house inside a unit. st: { stars: 0..3, started, next }. Three shapes so that neighbours differ.
 * Dark and quiet until the lesson is started; then the windows glow and the chimney smokes; one floating star
 * per star earned; a flag for three stars.
 */
export function house(i, color, st) {
  const lit = st.started, WIN = lit ? LAMP : 0x5a6272, glow = { glow: lit, key: lit ? "win" : "dark" };
  const g = group();
  let top = 2.6;
  if (i % 3 === 0) {                                          // cottage
    g.add(box(2, 1.3, 1.7, 0xf3e6cf, 0, 0.65, 0), rot(cyl(0.01, 1.75, 1.1, color, 0, 1.85, 0, 4), 0, Math.PI / 4), box(0.45, 0.8, 0.08, 0x6b4a2b, 0, 0.4, 0.86),
      box(0.4, 0.4, 0.06, WIN, -0.62, 0.8, 0.86, glow), box(0.4, 0.4, 0.06, WIN, 0.62, 0.8, 0.86, glow), box(0.3, 0.8, 0.3, 0x9a6b5a, 0.6, 2, -0.3));
    if (lit) g.add(smoke(0.6, 2.5, -0.3));
  } else if (i % 3 === 1) {                                   // round tower
    g.add(cyl(0.95, 1.05, 2.2, 0xe8dcc8, 0, 1.1, 0, 10), cone(1.25, 1.2, color, 0, 2.8, 0, 10), box(0.42, 0.8, 0.08, 0x6b4a2b, 0, 0.4, 1),
      box(0.34, 0.44, 0.06, WIN, 0, 1.6, 0.98, glow), box(0.06, 0.44, 0.34, WIN, 0.98, 1.3, 0, glow), box(0.06, 0.44, 0.34, WIN, -0.98, 1.3, 0, glow));
    top = 3.5;
    if (lit) g.add(bob(ball(0.12, LAMP, 0, 3.55, 0, { glow: true }), 0.06, 2.5, i));
  } else {                                                    // workshop with a water wheel
    const wheel = spin(group(torus(0.7, 0.07, 0x8a5a2b, 0, 0, 0), box(1.4, 0.08, 0.14, 0x8a5a2b, 0, 0, 0), box(0.08, 1.4, 0.14, 0x8a5a2b, 0, 0, 0)), lit ? 0.9 : 0, "z");
    wheel.position.set(-1.15, 0.8, 0.3); wheel.rotation.y = Math.PI / 2;
    g.add(box(1.9, 1.5, 1.6, 0xe9d7b5, 0.1, 0.75, 0), rot(cyl(0.9, 0.9, 2, color, 0.1, 1.5, 0, 3), 0, 0, Math.PI / 2), box(0.45, 0.85, 0.08, 0x6b4a2b, 0.1, 0.42, 0.81),
      box(0.42, 0.36, 0.06, WIN, 0.7, 0.95, 0.81, glow), wheel);
    g.children[1].scale.set(1, 1, 0.92);
    top = 2.7;
  }
  for (let s = 0; s < st.stars; s++) {
    const star = bob(spin(gem(0.24, GOLD, (s - (st.stars - 1) / 2) * 0.7, top + 0.75, 0, { glow: true }), 1.4), 0.1, 2.2, s);
    g.add(star);
  }
  if (st.stars >= 3) g.add(at(flag(color, 1.4), -1.25, 0, -0.9));
  if (st.next) { const door = bob(ball(0.14, LAMP, 0, 1.05, 0.95, { glow: true }), 0.05, 4); g.add(door); }
  g.userData.top = top + (st.stars ? 1.1 : 0.3);
  return g;
}

/** the boss's lair. state: "locked" (bars), "open" (eyes glow, puffs of fire) or "won" (a friendly dragon and a trophy) */
export function lair(state) {
  const g = group(scl(ball(2.1, 0x7d7686, 0, 1, 0), 1.2, 0.9, 1), scl(ball(1.05, DARK, 0, 0.6, 1.55, { glow: true }), 0.95, 1, 0.5), ball(0.8, 0x6a6474, -2, 0.4, 0.7), ball(0.6, 0x8d8794, 2.1, 0.3, 0.5),
    cone(0.3, 0.9, 0x6a6474, -0.9, 2.2, 0.4, 5), cone(0.3, 0.9, 0x6a6474, 0.9, 2.2, 0.4, 5));
  if (state === "locked") {
    for (let i = -2; i <= 2; i++) g.add(cyl(0.05, 0.05, 1.5, 0x3a3a44, i * 0.32, 0.75, 2.05, 5));
    g.add(at(emojiSprite("🔒", 0.9), 0, 1.9, 2.2));
  } else {
    const col = state === "won" ? 0x9effc9 : 0xff7a2a;
    const eyes = group(ball(0.13, col, -0.3, 0.95, 1.95, { glow: true }), ball(0.13, col, 0.3, 0.95, 1.95, { glow: true }));
    eyes.userData.tick = function (t) { eyes.scale.y = (t % 4) > 3.85 ? 0.1 : 1; eyes.position.y = Math.sin(t * 1.3) * 0.05; };
    g.add(eyes);
    if (state === "open") {
      for (let i = 0; i < 5; i++) {
        const f = gem(0.2, i % 2 ? 0xffc04a : 0xff6a1f, 0, 0.6, 2.2, { glow: true });
        f.userData.tick = function (t) { const c = t % 5, k = ((c - 3.2) * 1.1 + i * 0.12) % 1; f.visible = c > 3.2 && c < 4.4; f.position.set(Math.sin(i * 2.1) * 0.25 * k, 0.6 + k * 0.5, 2.1 + k * 1.6); f.scale.setScalar(0.5 + k); };
        g.add(f);
      }
      g.add(smoke(0, 2.3, 0.3, 2));
    } else {
      g.add(cyl(0.3, 0.2, 0.3, GOLD, 1.9, 0.85, 1.3, 8), bob(spin(gem(0.3, GOLD, 1.9, 1.5, 1.3, { glow: true }), 1.2), 0.1, 2));
    }
  }
  g.userData.top = 3;
  return g;
}

/** the unit's glossary: a standing stone with glowing letters drifting up from it */
export function wordStone(color) {
  const g = group(cyl(1.1, 1.3, 0.3, STONE, 0, 0.15, 0, 8), box(1.3, 2, 0.4, 0xa9a297, 0, 1.3, 0), box(1.5, 0.25, 0.5, STONE, 0, 2.4, 0));
  for (let i = 0; i < 4; i++) g.add(box(0.8 - (i % 2) * 0.25, 0.09, 0.05, color, -0.1 + (i % 2) * 0.12, 1.9 - i * 0.35, 0.22, { glow: true, key: "rune" }));
  ["A", "b", "C"].forEach(function (ch, i) {
    const s = emojiSprite(ch, 0.7);
    s.userData.tick = function (t) { const k = (t * 0.22 + i / 3) % 1; s.position.set(Math.sin(k * 5 + i * 2) * 0.6, 2.6 + k * 1.6, 0.3); s.material.opacity = k < 0.8 ? 1 : (1 - k) * 5; };
    g.add(s);
  });
  g.userData.top = 3.2;
  return g;
}
