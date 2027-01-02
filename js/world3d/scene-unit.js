// 🏡 Unit view: one unit of the Learner's Book as a village on its own island. The unit's board (number, real title,
// pages) and its real thing stand in the middle; every lesson is a house on the ring road, in book order, with its
// lesson number on a sign; the end-of-unit challenge (the castle gate), the word book, the mind-map tree, the
// project's telescope and the board of exam questions stand at the back.
// desc: { book, unitId, color, hub: { tag, kicker, title, sub, foot, right },
//         stations: [{ id, sign, label, stars, started, next, lamp: brightness of its lanterns or null, ask: a friend waits with a question, gifts: presents of the house (bits) }], pet: { egg: "3/10" } | { name } | null, at: the station to start from, boss: { id, state, label } | null,
//         extras: [{ id, kind: "glossary" | "mindmap" | "project" | "exams", label, board }],
//         ambience, char: { animal, color, acc }, onPick(id|null), onLost() }
import { createEngine, THREE } from "./engine.js";
import { resetKit } from "./kit.js";
import { meadow, bushes } from "./flora.js";
import { hero, friend, dragon, skin } from "./hero.js";
import { shape, ground, sky, sea, woods, boulders, square, oldTree, glowRing, SEA } from "./nature.js";
import { thing, fit } from "./things.js";
import * as P from "./places.js";
import { lot } from "./lots.js";
import { presents, egg, pet, feast } from "./bonus.js";
import { resetEmblems } from "./emblems.js";
import { panel } from "./boards.js";
import { theme } from "./themes.js";
import { yacht } from "../film3d/m8-14-1.js";

const ROAD = 12.4, HOUSES = 9.3, REAR = 15.8;            // distances from the middle
const BODY = 0.52, FRIEND = 0.46;                       // people: about 1.5 high, a door is 1.2 to 1.5
const rad = (deg) => deg * Math.PI / 180;
const spot = (deg, r) => [Math.sin(rad(deg)) * r, Math.cos(rad(deg)) * r];   // 0° = the front (towards the visitor)

export function mount(canvas, labelsEl, desc) {
  resetKit(); P.reset(); resetEmblems();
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
  // no trees between the camera and somebody who stands at a door (seen from outside) or at the castle (seen from the middle)
  const view = (x, z) => { const a = Math.atan2(x, z), r = Math.hypot(x, z), off = (b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))) * r; return r > ROAD && r < 24 && desc.stations.some((s, i) => off(rad(deg(i))) < 3.4) || !!desc.boss && r < 15 && r > 3 && off(rad(140)) < 3; };
  woods(engine, S, { count: Math.round((low ? 80 : 130) * th.woods), seed: 60 + desc.unitId, colours: th.leaves, conifers: th.conifers, reach: 32, free: view, size: 1.3 });
  const clear = (x, z) => !desc.stations.some((s, i) => { const p = spot(deg(i), HOUSES); return Math.hypot(x - p[0], z - p[1]) < 2.1; }) && Math.hypot(x - 3.3, z + 0.4) > 3.4;
  meadow(engine, S, { count: low ? 900 : 2200, flowers: low ? 110 : 260, reach: 21, seed: desc.unitId, free: clear, grass: th.leaves ? (th.tone || {}).grass : null });
  bushes(engine, desc.stations.flatMap((s, i) => [[-1.95, -0.75, 0.34], [-1.9, -0.1, 0.26], [1.95, -0.6, 0.32]].map(([x, z, k]) => { const a = rad(deg(i)), p = spot(deg(i), HOUSES), X = p[0] + Math.cos(a) * x + Math.sin(a) * z, Z = p[1] - Math.sin(a) * x + Math.cos(a) * z; return [X, S.height(X, Z), Z, k]; })));
  for (let i = 0; i < 2; i++) {
    const b = new THREE.Group(), h = new THREE.Group(); yacht(h, desc.unitId + i); b.add(fit(h, 3, 4)); b.traverse((m) => { m.castShadow = false; });
    b.userData.tick = (t) => { const s = i ? -1 : 1, a = t / (60 + 20 * i) * s + i * 2.6, r = 36 + 7 * i; b.position.set(Math.cos(a) * r, SEA - 0.2 + 0.05 * Math.sin(t * 1.1 + i), Math.sin(a) * r); b.rotation.set(0.03 * Math.sin(t * 0.9 + i), -a - s * Math.PI / 2, 0); };
    rest.add(b);
  }
  rest.add(P.gulls(9, 8, desc.unitId));

  const things = {}, lamps = {}, asks = {}, gifts = {}, cloth = skin();
  const place = (o, id, d, r, label, opt) => {
    const g = new THREE.Group(), p = spot(d, r); g.add(o); g.position.set(p[0], 0, p[1]); g.rotation.y = rad(d) + (opt.out ? 0 : Math.PI);   // the back row looks at the middle; houses show their doors to the visitor
    const top = (o.userData.top || 3) * o.scale.y, hit = new THREE.Mesh(new THREE.CylinderGeometry(opt.wide || 2.2, opt.wide || 2.2, top, 10), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = top / 2; g.add(hit);
    engine.pickable(hit, id); rest.add(g); things[id] = { g, el: engine.label(g, label, { lift: top + 0.6, range: 60, cls: opt.cls, always: !!opt.always }) }; return g;
  };

  // ---- the lessons: houses along the road, the first on the left ----
  desc.stations.forEach((s, i) => {
    const g = place(lot(desc.book, s.sign, i, desc.color, s), s.id, deg(i), HOUSES, s.label, { cls: (s.next ? "next" : "") + " quiet", always: !!s.next, out: true });
    if (s.next) { const b = glowRing(1.0); b.position.set(0, 0.06, ROAD - HOUSES + 0.5); g.add(b); }
    if (s.lamp != null) { const l = P.silk(s.lamp, g.children[0].userData.panes); g.add(l); lamps[s.id] = l.userData.light; }
    if (s.gifts != null) { gifts[s.id] = presents(cloth, s.gifts); g.add(gifts[s.id]); }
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
  // ---- people: the learner's character, a friend at every door, the dragon at the castle ----
  const here = desc.stations.findIndex((s) => desc.at ? s.id === desc.at : s.next), me = desc.char || { animal: "fox", color: "#f28c38" }, DOOR = ROAD + 0.5, SIDE = -0.02;             // in front of the door: the number on the sign stays free
  const friends = desc.stations.map((s, i) => {
    const f = friend(s.friend, cloth, i), a = rad(deg(i)) - 0.13, r = HOUSES + 2.2;
    f.g.position.set(Math.sin(a) * r, S.height(Math.sin(a) * r, Math.cos(a) * r), Math.cos(a) * r); f.g.rotation.y = a + 0.13; f.g.scale.setScalar(FRIEND); f.g.userData.tick = f.tick; rest.add(f.g);
    if (s.lamp != null) {                                    // a friend with a question waves until it is answered; a tap on the friend is a tap on the house
      const hit = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 3, 8), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 1.5; f.g.add(hit); engine.pickable(hit, s.id);
      const q = engine.label(f.g, s.ask ? "?" : "💬", { lift: s.friend.acc === "none" ? 1.75 : 2.05, range: 90, cls: "ask" + (s.ask ? "" : s.teach ? " teach" : " off"), always: true });
      asks[s.id] = (on, teach) => { q.textContent = on ? "?" : "💬"; q.classList.toggle("teach", !on && !!teach); q.classList.toggle("off", !on && !teach); };
    }
    return f;
  });
  if (desc.boss) { const d = dragon(cloth, desc.boss.state === "locked"), q = spot(125, REAR - 1.2); d.position.set(q[0], S.height(q[0], q[1]), q[1]); d.rotation.y = rad(125) + Math.PI + 0.3; d.scale.setScalar(0.72); rest.add(d); }

  // The way: along the ring road, by angle; at both ends a few steps to or from the door.
  const H0 = hero(me, cloth), SPEED = 4.2, say = engine.label(H0.g, "", { lift: -1.0, range: 90, cls: "say off", always: true });
  H0.g.scale.setScalar(BODY);
  const at = { a: rad(deg(Math.max(0, here))) - (here > 0 ? rad(deg(1) - deg(0)) : 0.75), r: ROAD }; let walk = null, yaw = 0, follow = null, tour = null, site = false;
  const stand = () => { const x = Math.sin(at.a) * at.r, z = Math.cos(at.a) * at.r; H0.g.position.set(x, S.height(x, z), z); };
  const stopOf = (id) => { const i = desc.stations.findIndex((s) => s.id === id); if (i >= 0) return { i, a: rad(deg(i)) + SIDE, r: DOOR }; const k = desc.extras.findIndex((x) => x.id === id); return desc.boss && id === desc.boss.id ? { i: -1, a: rad(140), r: ROAD } : k >= 0 ? { i: -1, a: rad(rear[k % 4]), r: ROAD } : null; };
  const near = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));       // the short way round
  const tell = (text) => { say.textContent = text || ""; say.classList.toggle("off", !text); };
  /** walks to a house or site; resolves true on arrival, false when another way was chosen */
  function walkTo(id, quick) {
    const s = stopOf(id); if (!s) return Promise.resolve(false);
    if (walk) { const w = walk; walk = null; w.done(false); } site = s.i < 0; friends.forEach((f) => { f.hello = false; }); tell("");
    const da = near(s.a, at.a), arc = Math.abs(da) * ROAD, long = Math.max(0.01, Math.abs(ROAD - at.r) + arc + Math.abs(ROAD - s.r));
    return new Promise((done) => { walk = { s, a0: at.a, r0: at.r, da, arc, out: Math.abs(ROAD - at.r), long, d: 0, v: Math.max(SPEED, long / (quick ? 2.6 : 4)), done }; if (arc < 0.05 && Math.abs(at.r - s.r) < 0.05) walk.d = long; });
  }
  const turn = (to, dt, k) => { yaw += near(to, yaw) * Math.min(1, dt * k); H0.g.rotation.y = yaw; };
  H0.g.userData.tick = (t, dt) => {
    if (walk) {
      const w = walk, x = H0.g.position.x, z = H0.g.position.z; w.d = Math.min(w.long, w.d + w.v * dt * Math.min(1, 0.35 + w.d, 0.35 + w.long - w.d));
      if (w.d < w.out) at.r = w.r0 + (ROAD - w.r0) * w.d / w.out;
      else if (w.d < w.out + w.arc) { at.r = ROAD; at.a = w.a0 + w.da * (w.d - w.out) / w.arc; }
      else { at.a = w.a0 + w.da; at.r = ROAD + (w.s.r - ROAD) * Math.min(1, (w.d - w.out - w.arc) / Math.max(0.01, w.long - w.out - w.arc)); }
      stand(); const dx = H0.g.position.x - x, dz = H0.g.position.z - z; if (dx || dz) turn(Math.atan2(dx, dz), dt, 10); H0.step(dt, w.v * 1.35);
      if (w.d >= w.long - 0.001) { walk = null; at.a = w.s.a; if (w.s.i >= 0) { friends[w.s.i].hello = true; setTimeout(() => { friends[w.s.i].hello = false; }, 2600); } H0.cheer(); w.done(true); }
    } else { turn(at.a + (site ? Math.PI : 0), dt, 6); H0.step(dt, 0); }                             // at rest: towards the visitor
    if (follow) {                                                             // the camera goes along until the learner takes it
      if (engine.touched() !== follow.touched) { follow = null; return; }
      engine.still(); const c = engine.cam, p = H0.g.position, v = follow.view(), k = Math.min(1, dt * (walk ? 3.2 : 2.6)), goal = walk && walk.s.i >= 0 ? at.a : v.azimuth, out = walk ? v.dist + 3 : v.dist;
      const tx = walk ? p.x : v.x, ty = walk ? 2 - v.drop : v.y, tz = walk ? p.z : v.z; c.target.x += (tx - c.target.x) * k; c.target.y += (ty - c.target.y) * k; c.target.z += (tz - c.target.z) * k;
      c.azimuth += near(goal, c.azimuth) * k; c.dist += (out - c.dist) * k; c.polar += (v.polar - c.polar) * k;
      if (!walk && Math.hypot(tx - c.target.x, tz - c.target.z) + Math.abs(near(goal, c.azimuth)) * 5 + Math.abs(v.dist - c.dist) < 0.05) follow = null;
    }
  };
  stand(); yaw = at.a + Math.PI / 2; rest.add(H0.g);

  // ---- the dragon egg on the grass in the middle, later the young dragon that flies along ----
  let nest = null, baby = null, open = false;           // open: what is added now must tell the engine that it moves
  const tap = (o, r, y) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, y, 8), new THREE.MeshBasicMaterial({ visible: false })); c.position.y = y / 2; o.add(c); engine.pickable(c, "pet"); };
  if (desc.pet && desc.pet.egg) { const q = spot(20, 5.6), g = egg(cloth); g.scale.setScalar(0.62); g.position.set(q[0], S.height(q[0], q[1]), q[1]); tap(g, 1.2, 2.4); rest.add(g); nest = { g, el: engine.label(g, "🥚 " + desc.pet.egg, { lift: 1.75, range: 90, cls: "site", always: true }) }; }
  function hatch(name) {
    if (baby) { baby.el.textContent = name; return; }
    if (nest) { nest.el.remove(); nest.g.traverse((x) => { x.visible = false; }); nest.g.removeFromParent(); nest = null; }
    const g = pet(cloth, [0xf0883a, 0x4aa3df, 0xb06ad4, 0xe2557a, 0x2fb5a0, 0xe0b020, 0x6a7fe0, 0xd9653a][(desc.unitId - 1) % 8], () => ({ x: H0.g.position.x, z: H0.g.position.z, yaw }), (x, z) => S.height(x, z)); tap(g, 0.9, 1.6); rest.add(g); g.userData.cheer(); if (open) engine.register(g);
    baby = { g, el: engine.label(g, name, { lift: 1.7, range: 26, cls: "quiet", always: true }) };
  }
  if (desc.pet && !desc.pet.egg) hatch(desc.pet.name);

  engine.onPick((id) => { tour = null; desc.onPick(id); });
  engine.onHover((id) => { Object.keys(things).forEach((k) => { if (things[k].el) things[k].el.classList.toggle("hover", k === id); }); });
  const ready = engine.open(); engine.bring(engine.scene, () => rest, () => { open = true; again(); if (here >= 0 && !walk && !tour) walkTo(desc.stations[here].id); }); again();
  engine.bring(hub, () => thing(desc.book, desc.unitId, u).then((o) => {
    if (!o) return null; o.g.position.y += o.y || 0.2; o.g.traverse((m) => { if (m.isMesh && !m.material.transparent) m.receiveShadow = true; });
    const g = new THREE.Group(); g.position.set(3.3, 0, -0.4); g.add(o.g); if (o.tick) g.userData.tick = o.tick; return g;
  }), again);

  const mark = (id) => { Object.keys(things).forEach((k) => { if (things[k].el) things[k].el.classList.toggle("on", k === id); }); };
  /** where the camera looks from; card: on a phone the card covers the lower half */
  const viewOf = (id, card) => {
    const p = things[id].g.getWorldPosition(new THREE.Vector3()), h = id === "hub", phone = canvas.clientWidth < 720, d = h ? (phone ? 26 : 15) : phone && !card ? 16 : 12.5, drop = phone && card ? d * 0.33 : 0, out = Math.atan2(p.x, p.z);
    return { x: p.x, y: (h ? 2.6 : 2) - drop, z: p.z, drop, dist: d, polar: !h && Math.hypot(p.x, p.z) > 12 ? 0.86 : phone ? 1.0 : h ? 1.2 : 1.12, azimuth: h ? 0 : Math.hypot(p.x, p.z) > 12 ? out + Math.PI : out };
  };

  return {
    ready,
    /** shows a place: the character walks there and the camera goes along (null: the whole village; "hub": the board in the middle) */
    focus(id) {
      tour = null; mark(id); follow = null;
      if (!stopOf(id)) { const v = things[id] ? viewOf(id, true) : null; return v ? engine.flyTo(new THREE.Vector3(v.x, v.y, v.z), Object.assign({ ms: 850 }, v)) : engine.flyTo(new THREE.Vector3(0, 1.5, 0), { dist: HOME.dist, polar: HOME.polar, ms: 800 }); }
      engine.stopFlight(); follow = { touched: engine.touched(), view: () => viewOf(id, stopOf(id).i < 0) }; return walkTo(id, true);
    },
    /** visits every lesson in book order; o.onStop(i) at each house; resolves true at the end, false when it was stopped */
    async tour(o) {
      const me2 = tour = {}, on = () => tour === me2; engine.stopFlight();
      for (let i = 0; i < n; i++) {
        const st = desc.stations[i]; mark(null); follow = { touched: engine.touched(), view: () => viewOf(st.id, false) };
        await walkTo(st.id, true); if (!on()) return false;
        tell(st.sign + " · " + st.label); if (o && o.onStop) o.onStop(i);
        await new Promise((d) => setTimeout(d, 2600)); if (!on()) return false;
      }
      tour = null; tell(""); return true;
    },
    /** the lanterns of a lesson change to brightness v; ask: the friend still has a question */
    light(id, v, ask, teach) { if (!lamps[id]) return; lamps[id](v); asks[id](!!ask, !!teach); if (v > 0.3) { H0.cheer(); const i = desc.stations.findIndex((s) => s.id === id); friends[i].hello = true; setTimeout(() => { friends[i].hello = false; }, 2600); } },
    /** 🎁 a present grows by the house; the counter on the egg; the egg hatches (or the dragon gets a new name); sky lanterns */
    gift(id, bit) { if (gifts[id]) { const o = gifts[id].userData.give(bit, true); if (o) engine.register(o); H0.cheer(); setTimeout(again, 1000); } },
    egg(text) { if (nest) nest.el.textContent = "🥚 " + text; },
    hatch(name) { hatch(name); H0.cheer(); again(); },
    feast() { if (baby) baby.g.userData.cheer(); H0.cheer(); friends.forEach((f) => { f.hello = true; setTimeout(() => { f.hello = false; }, 9000); }); const o = feast(low ? 60 : 110, () => {}); rest.add(o); engine.register(o); },
    stop() { tour = null; tell(""); if (walk) { const w = walk; walk = null; w.done(false); } },
    dispose: engine.dispose
  };
}
