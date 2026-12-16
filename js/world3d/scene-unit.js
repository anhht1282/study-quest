// 🏕️ Unit view: one unit of the Learner's Book as a small place. The unit's board (number, real title, pages)
// stands in the middle; every lesson is a house on the ring around it, in book order, with its lesson number on
// a sign; the end-of-unit challenge (the lair), the glossary stone, the mind-map tree, the project lookout and
// the board of exam questions stand at the back.
// desc: { book, unitId, color, hub: { tag, kicker, title, sub, foot, right },
//         stations: [{ id, sign, label, stars, started, next }], boss: { id, state, label } | null,
//         extras: [{ id, kind: "glossary" | "mindmap" | "project" | "exams", label, board }],
//         ambience, avatarSvg, onPick(id|null), onLost() }
import { createEngine, THREE } from "./engine.js";
import { mat, island, trees, clouds, fireflies, path, beam, svgSprite, sky, ambienceFx, textSprite, resetKit } from "./kit.js";
import { site, scatter, house, lair, wordStone, walker, ringRoute } from "./landmarks.js";
import { board, signBoard } from "./boards.js";

const R = 15;
const THEME = {
  "7": { top: 0x8fd694, side: 0x8a6b4a, leaf: 0x3e9a57, sea: 0x58bde0 },
  "8": { top: 0xdcb083, side: 0x7a4a2f, leaf: 0x7f9a57, sea: 0xf2e5d0 },
  "s7": { top: 0x4fa868, side: 0x3f4f3a, leaf: 0x2f8f4e, sea: 0x4aa8a0 },
  "s8": { top: 0x6f8fd0, side: 0x3a4466, leaf: 0x3f7fa8, sea: 0x4a6fc0 },
  "e8": { top: 0xe9dcc0, side: 0x6a4a7a, leaf: 0xc58bd0, sea: 0xcab8e8 }
};
const rad = function (deg) { return deg * Math.PI / 180; };
const spot = function (deg, r) { return [Math.sin(rad(deg)) * r, Math.cos(rad(deg)) * r]; };   // 0° = the front (towards the visitor)

export function mount(canvas, labelsEl, desc) {
  resetKit();
  const engine = createEngine(canvas, labelsEl, { dist: 34, minDist: 9, maxDist: 46, polar: 1.0, azimuth: 0.2, onLost: desc.onLost });
  engine.cam.target.set(0, 2, 0);
  const th = THEME[desc.book] || THEME["7"];
  sky(engine, desc.ambience.time, 90);
  engine.add(island(R + 2, th.top, th.side, 9 + desc.unitId));
  const sea = new THREE.Mesh(new THREE.CircleGeometry(150, 36), mat(desc.ambience.time === "night" ? 0x2a3a6a : th.sea, { key: "sea" }));
  sea.rotation.x = -Math.PI / 2;
  sea.position.y = -6;
  engine.add(sea);
  engine.add(clouds(16, R + 8, R + 40, -2.5, 61));
  const dark = desc.ambience.time === "night" || desc.ambience.time === "dusk";
  engine.add(fireflies(dark ? 30 : 8, R, 1.2, desc.book === "s7" ? 0x9effc9 : 0xfff2a8, 0.11, 62));
  ambienceFx(engine, desc.ambience, R + 4, { r: R + 14, y: -4.5 });

  const things = {};
  const taken = [[0, 0, 5.4]];
  function place(g, id, deg, r, label, o) {
    const p = spot(deg, r);
    g.position.set(p[0], 0, p[1]);
    g.rotation.y = rad(deg) + (o && o.out ? 0 : Math.PI);  // the back row looks at the middle; houses show their doors to the visitor
    if (id) engine.pickable(g, id);
    engine.add(g);
    taken.push([p[0], p[1], (o && o.clear) || 2.6]);
    const el = label ? engine.label(g, label, { lift: (g.userData.top || 3) + 0.6, range: 60, cls: (o && o.cls) || "", always: !!(o && o.always) }) : null;
    if (id) things[id] = { g: g, el: el };
    return g;
  }

  // ---- the lessons: houses on a ring, the first on the left ----
  const n = desc.stations.length, span = Math.min(176, 44 * Math.max(1, n - 1));
  const ringR = 9.4, pts = [];
  desc.stations.forEach(function (s, i) {
    const deg = n === 1 ? 0 : -span / 2 + span * i / (n - 1);
    const g = house(i, desc.color, s);
    const sign = textSprite(s.sign, 0.62);
    sign.position.set(0, g.userData.top + 0.2, 0);
    g.add(sign);
    place(g, s.id, deg, ringR, s.label, { cls: (s.next ? "next" : "") + " quiet", always: !!s.next, out: true });
    if (s.next) { const b = beam(0xffe27a, 11); g.add(b); engine.register(b); }
    const p = spot(deg, ringR - 1.9);
    pts.push({ x: p[0], z: p[1] });
  });
  if (pts.length > 1) engine.add(path(pts, 0.08));
  desc.stations.forEach(function (s, i) {                   // stepping stones from each door to the unit's board
    const a = pts[i], k = 4.6 / Math.hypot(a.x, a.z);
    engine.add(path([{ x: a.x, z: a.z }, { x: a.x * k, z: a.z * k }], 0.07, 0xfff6d8));
  });

  // ---- the back row: the challenge, the glossary, the mind map, the project, the exam questions ----
  if (desc.boss) place(lair(desc.boss.state), desc.boss.id, 140, 11, desc.boss.label, { cls: "site", clear: 3.4 });
  const back = [-140, 180, -108, 108];
  desc.extras.forEach(function (x, i) {
    const g = x.kind === "glossary" ? wordStone(desc.color) : x.kind === "exams" ? signBoard(x.board) : site(x.kind);
    if (x.kind === "mindmap") g.scale.setScalar(0.62);
    if (x.kind === "project") g.scale.setScalar(1.7);
    g.userData.top = (g.userData.top || 3) * g.scale.y;
    place(g, x.id, back[i % back.length], 11.2, x.label, { cls: "site" });
  });

  // ---- the middle: the unit itself, with the name and pages the book gives it ----
  const hub = board(Object.assign({ w: 5.6, h: 3.8, lift: 1, color: desc.color }, desc.hub));
  hub.position.set(0, 0, 0);
  engine.pickable(hub, "hub");
  engine.add(hub);
  things.hub = { g: hub, el: null };

  // ---- life ----
  engine.add(trees(scatter(28, R, 63 + desc.unitId, taken), th.leaf));
  for (let i = 0; i < 4; i++) engine.add(walker(desc.unitId * 5 + i, ringRoute(5.8 + (i % 2) * 0.7, 0, 0, i % 2 === 1), 26 + i * 5, 0.05));
  const here = desc.stations.find(function (s) { return s.next; });
  if (here && desc.avatarSvg) {
    const hp = things[here.id].g.position, av = svgSprite(desc.avatarSvg, 2.4);
    av.position.set(hp.x * 0.62, 1.4, hp.z * 0.62);
    av.userData.tick = function (t) { av.position.y = 1.4 + Math.abs(Math.sin(t * 2.2)) * 0.3; };
    engine.add(av);
  }

  engine.onPick(function (id) { desc.onPick(id); });
  engine.onHover(function (id) { Object.keys(things).forEach(function (k) { if (things[k].el) things[k].el.classList.toggle("hover", k === id); }); });
  engine.start();

  function focus(id) {
    Object.keys(things).forEach(function (k) { if (things[k].el) things[k].el.classList.toggle("on", k === id); });
    const t = things[id];
    if (!t) return engine.flyTo(new THREE.Vector3(0, 2, 0), { dist: 34, polar: 1.0, ms: 800 });
    const p = new THREE.Vector3();
    t.g.getWorldPosition(p);
    const d = id === "hub" ? 17 : 15;
    const drop = canvas.clientWidth < 720 ? d * 0.22 : 0;   // on a phone the card covers the lower half
    const az = id === "hub" ? 0 : Math.atan2(p.x, p.z) * 0.55;
    return engine.flyTo(new THREE.Vector3(id === "hub" ? 0 : p.x * 0.92, (id === "hub" ? 2.8 : 2) - drop, id === "hub" ? 0 : p.z * 0.92), { dist: d, polar: id === "hub" ? 1.2 : 1.08, azimuth: az, ms: 850 });
  }

  return { focus: focus, dispose: engine.dispose };
}
