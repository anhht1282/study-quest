// 🏡 Unit view: one unit of the Learner's Book as a village on its own island. The unit's board (number, real title,
// pages) and its real thing stand in the middle; every lesson is a house on the ring road, in book order, with its
// lesson number on a sign; the end-of-unit challenge (the castle gate), the word book, the mind-map tree, the
// project's telescope and the board of exam questions stand at the back.
// desc: { book, unitId, color, hub: { tag, kicker, title, sub, foot, right },
//         stations: [{ id, sign, label, stars, started, next }], boss: { id, state, label } | null,
//         extras: [{ id, kind: "glossary" | "mindmap" | "project" | "exams", label, board }],
//         ambience, avatarSvg, onPick(id|null), onLost() }
import { createEngine, THREE } from "./engine.js";
import { beam, svgSprite, resetKit } from "./kit.js";
import { shape, ground, sky, sea, woods, boulders, square, oldTree, SEA } from "./nature.js";
import { thing, fit } from "./things.js";
import * as P from "./places.js";
import { panel } from "./boards.js";
import { theme } from "./themes.js";
import { yacht } from "../film3d/m8-14-1.js";

const ROAD = 12.4, HOUSES = 9.3, REAR = 15.8;            // distances from the middle
const rad = (deg) => deg * Math.PI / 180;
const spot = (deg, r) => [Math.sin(rad(deg)) * r, Math.cos(rad(deg)) * r];   // 0° = the front (towards the visitor)

export function mount(canvas, labelsEl, desc) {
  resetKit(); P.reset();
  const low = Math.min(window.innerWidth, window.innerHeight) < 700, tall = canvas.clientWidth < canvas.clientHeight, HOME = { dist: tall ? 44 : 35, polar: 1.0 }, th = theme(desc.book);
  const engine = createEngine(canvas, labelsEl, { real: true, dist: HOME.dist, minDist: 8, maxDist: 60, polar: HOME.polar, azimuth: 0.2, onLost: desc.onLost });
  if (canvas.clientWidth < 720) { engine.cam.target.set(0, -14, 0); engine.cam.dist = 54; engine.cam.polar = 0.86; }   // on a phone the unit's card covers the lower half: the village shows above it
  else engine.cam.target.set(0, 1.5, 0);
  const again = () => { engine.renderer.shadowMap.needsUpdate = true; };

  // ---- where everything stands ----
  const n = desc.stations.length, span = Math.min(176, 44 * Math.max(1, n - 1)), deg = (i) => n === 1 ? 0 : -span / 2 + span * i / (n - 1), rear = [-140, 180, -108, 108];
  const flat = [[-3.4, -0.6, 3.4], [3.3, -0.4, 3.1]].concat(desc.stations.map((s, i) => [...spot(deg(i), HOUSES), 2.5]), desc.boss ? [[...spot(140, REAR), 3.5]] : [], desc.extras.map((x, i) => [...spot(rear[i % 4], REAR), 2.6]));
  const road = [], gap = n === 1 ? 24 : (deg(Math.floor(n / 2)) + deg(Math.floor(n / 2) - 1)) / 2, line = (a, b, k) => { for (let i = 0; i < k; i++) road.push(new THREE.Vector3(a[0] + (b[0] - a[0]) * i / k, 0, a[1] + (b[1] - a[1]) * i / k)); };
  line(spot(gap, 1.5), spot(gap, ROAD), 24); for (let i = 0; i <= 150; i++) { const q = spot(gap + i * 2.4, ROAD); road.push(new THREE.Vector3(q[0], 0, q[1])); }   // from the middle to the ring, then once round
  const S = shape({ R: 17, road, squares: flat, back: -Math.PI / 2 - 0.35, seed: th.seed + desc.unitId * 0.7 });
  engine.cam.floor = (x, z) => S.height(x, z) + 1.4;
  const u = sky(engine, desc.ambience.time, low);
  engine.add(ground(S, { low, tone: th.tone, half: 46 })); sea(engine, S, u);
  const rest = new THREE.Group(); boulders({ add: (o) => rest.add(o) }, S, low ? 30 : 60, 5 + desc.unitId);   // rest: what stands on the land; it comes after the first picture
  woods(engine, S, { count: Math.round((low ? 80 : 130) * th.woods), seed: 60 + desc.unitId, colours: th.leaves, conifers: th.conifers, reach: 32 });
  for (let i = 0; i < 2; i++) {
    const b = new THREE.Group(), h = new THREE.Group(); yacht(h, desc.unitId + i); b.add(fit(h, 3, 4)); b.traverse((m) => { m.castShadow = false; });
    b.userData.tick = (t) => { const s = i ? -1 : 1, a = t / (60 + 20 * i) * s + i * 2.6, r = 36 + 7 * i; b.position.set(Math.cos(a) * r, SEA - 0.2 + 0.05 * Math.sin(t * 1.1 + i), Math.sin(a) * r); b.rotation.set(0.03 * Math.sin(t * 0.9 + i), -a - s * Math.PI / 2, 0); };
    rest.add(b);
  }
  rest.add(P.gulls(9, 8, desc.unitId));

  const things = {};
  const place = (o, id, d, r, label, opt) => {
    const g = new THREE.Group(), p = spot(d, r); g.add(o); g.position.set(p[0], 0, p[1]); g.rotation.y = rad(d) + (opt.out ? 0 : Math.PI);   // the back row looks at the middle; houses show their doors to the visitor
    const top = (o.userData.top || 3) * o.scale.y, hit = new THREE.Mesh(new THREE.CylinderGeometry(opt.wide || 2.2, opt.wide || 2.2, top, 10), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = top / 2; g.add(hit);
    engine.pickable(hit, id); rest.add(g); things[id] = { g, el: engine.label(g, label, { lift: top + 0.6, range: 60, cls: opt.cls, always: !!opt.always }) }; return g;
  };

  // ---- the lessons: houses along the road, the first on the left ----
  desc.stations.forEach((s, i) => {
    const g = place(P.house(i, desc.color, s), s.id, deg(i), HOUSES, s.label, { cls: (s.next ? "next" : "") + " quiet", always: !!s.next, out: true });
    if (s.next) { const b = beam(0xffe27a, 11); g.add(b); }
  });

  // ---- the back row: the challenge, the words, the mind map, the project, the exam questions ----
  if (desc.boss) place(P.gate(desc.boss.state), desc.boss.id, 140, REAR, desc.boss.label, { cls: "site", wide: 3 });
  desc.extras.forEach((x, i) => {
    const b = x.board, o = x.kind === "glossary" ? P.openBook(desc.color) : x.kind === "mindmap" ? oldTree() : x.kind === "exams" ? P.notice(panel(Object.assign({ w: 3.8, h: 2.5, tag: b.icon }, b)), 3.8, 2.5, b.color || 0x8a4fb8, 0.8) : P.site("project");
    if (x.kind === "mindmap") { o.userData.top = 9.6; o.scale.setScalar(0.6); } else if (x.kind !== "exams") o.scale.setScalar(1.6);
    place(o, x.id, rear[i % 4], REAR, x.label, { cls: "site" });
  });

  // ---- the middle: the unit's board, with the name and pages the book gives it, and the unit's real thing ----
  const hub = new THREE.Group(), W = 5.4, H = 3.7, sign = P.notice(panel(Object.assign({ w: W, h: H, color: desc.color }, desc.hub)), W, H, desc.color, 0.9); sign.position.set(-3.4, 0, -0.6); sign.rotation.y = 0.12; hub.add(sign);
  const sq = square(2.9); sq.position.set(3.3, 0, -0.4); hub.add(sq);
  const hit = new THREE.Mesh(new THREE.BoxGeometry(12.6, 5, 2.4), new THREE.MeshBasicMaterial({ visible: false })); hit.position.set(0, 2.5, -0.5); hub.add(hit); engine.pickable(hit, "hub"); rest.add(hub); things.hub = { g: hub, el: null };
  // the learner's character waits at the door of the next lesson
  const here = desc.stations.findIndex((s) => s.next);
  if (here >= 0 && desc.avatarSvg) { const q = spot(deg(here) - 9, HOUSES + 2.5), av = svgSprite(desc.avatarSvg, 2); av.position.set(q[0], 1.15, q[1]); av.userData.tick = (t) => { av.position.y = 1.15 + 0.25 * Math.abs(Math.sin(t * 2.2)); }; rest.add(av); }

  engine.onPick((id) => { desc.onPick(id); });
  engine.onHover((id) => { Object.keys(things).forEach((k) => { if (things[k].el) things[k].el.classList.toggle("hover", k === id); }); });
  const ready = engine.open(); engine.bring(engine.scene, () => rest, again); again();
  engine.bring(hub, () => thing(desc.book, desc.unitId, u).then((o) => {
    if (!o) return null; o.g.position.y += o.y || 0.2; o.g.traverse((m) => { if (m.isMesh && !m.material.transparent) m.receiveShadow = true; });
    const g = new THREE.Group(); g.position.set(3.3, 0, -0.4); g.add(o.g); if (o.tick) g.userData.tick = o.tick; return g;
  }), again);

  return {
    ready,
    focus(id) {
      Object.keys(things).forEach((k) => { if (things[k].el) things[k].el.classList.toggle("on", k === id); });
      const t = things[id]; if (!t) return engine.flyTo(new THREE.Vector3(0, 1.5, 0), { dist: HOME.dist, polar: HOME.polar, ms: 800 });
      const p = t.g.getWorldPosition(new THREE.Vector3()), h = id === "hub", phone = canvas.clientWidth < 720, d = h ? (phone ? 26 : 15) : 13, drop = phone ? d * 0.33 : 0;   // on a phone the card covers the lower half
      return engine.flyTo(new THREE.Vector3(p.x, (h ? 2.6 : 2) - drop, p.z), { dist: d, polar: phone ? 1.0 : h ? 1.2 : 1.12, azimuth: h ? 0 : Math.hypot(p.x, p.z) > 12 ? Math.atan2(p.x, p.z) + Math.PI : Math.atan2(p.x, p.z), ms: 850 });
    },
    dispose: engine.dispose
  };
}
