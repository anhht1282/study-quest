// 🗺️ Region view: one land = one Learner's Book. Every unit is a landmark along a glowing path, in the order of
// the book, labelled with its real number and title; the exam papers, mind maps, crash review and today's
// review are buildings in the middle; secrets appear where the learner earned them.
// desc: { book, nodes: [{ id, unitId, kind, x, z, level, from, color, label, emoji, next, project }],
//         sites: [{ id, kind, label }], secrets: [{ id, type, unit, strandUnits, ready, opened, isNew, color, emoji }],
//         events: [{ type, unit, id, to }], ambience, avatarSvg, onPick(id|null), onEvent(e), onEventsDone(), onLost() }
import { createEngine, THREE } from "./engine.js";
import { mat, island, mountain, trees, clouds, fireflies, path, beam, svgSprite, sky, ambienceFx, aurora, burst, box, group, resetKit } from "./kit.js";
import { landmark, site, secret, scatter, walker, ringRoute } from "./landmarks.js";

const R = 25;                                           // radius of the land
const THEME = {
  "7": { top: 0x8fd694, side: 0x8a6b4a, leaf: 0x3e9a57, sea: 0x58bde0, rim: "water" },
  "8": { top: 0xdcb083, side: 0x7a4a2f, leaf: 0x7f9a57, sea: 0xf2e5d0, rim: "peaks" },
  "s7": { top: 0x4fa868, side: 0x3f4f3a, leaf: 0x2f8f4e, sea: 0x4aa8a0, rim: "glow" },
  "s8": { top: 0x6f8fd0, side: 0x3a4466, leaf: 0x3f7fa8, sea: 0x4a6fc0, rim: "glow" },
  "e8": { top: 0xe9dcc0, side: 0x6a4a7a, leaf: 0xc58bd0, sea: 0xcab8e8, rim: "books" }
};

export function mount(canvas, labelsEl, desc) {
  resetKit();
  const engine = createEngine(canvas, labelsEl, { dist: 58, minDist: 12, maxDist: 78, polar: 0.92, azimuth: -0.5, onLost: desc.onLost });
  const th = THEME[desc.book] || THEME["7"];
  sky(engine, desc.ambience.time, 110);
  const dark = desc.ambience.time === "night" || desc.ambience.time === "dusk";   // fireflies belong to the evening

  // ---- ground ----
  engine.add(island(R + 4, th.top, th.side, 5));
  const sea = new THREE.Mesh(new THREE.CircleGeometry(190, 40), mat(desc.ambience.time === "night" ? 0x2a3a6a : th.sea, { key: "sea" }));
  sea.rotation.x = -Math.PI / 2;
  sea.position.y = -7;
  engine.add(sea);
  engine.add(clouds(22, R + 10, R + 55, -3, 31));
  engine.add(clouds(8, R + 6, R + 30, 14, 32));
  engine.add(fireflies((desc.book === "s7" ? 160 : 80) * (dark ? 1 : 0.2), R, 1.5, desc.book === "s7" ? 0x9effc9 : 0xfff2a8, 0.16, 33));
  ambienceFx(engine, desc.ambience, R + 6, { r: R + 16, y: -5.5 });

  const spots = desc.nodes.map(function (n) { return [n.x * R, n.z * R, 4.6]; }).concat([[0, 0, 9]]);
  engine.add(trees(scatter(desc.book === "s7" ? 110 : 60, R + 2, 41, spots), th.leaf));
  if (th.rim === "peaks") {
    for (let i = 0; i < 7; i++) { const a = 2.4 + i * 0.42; const m = mountain(3 + (i % 3), 6 + (i % 4) * 1.6, 0x9a6a4a, true); m.position.set(Math.cos(a) * (R + 1.5), 0, Math.sin(a) * (R + 1.5)); engine.add(m); }
  } else if (th.rim === "books") {
    for (let i = 0; i < 6; i++) {
      const a = 2 + i * 0.75, st = group();
      for (let j = 0; j < 3 + (i % 3); j++) { const b = box(2.6, 0.55, 1.9, [0x8a4fb8, 0x2a8a8a, 0xc2477a, 0xe0a526][(i + j) % 4], 0, 0.28 + j * 0.58, 0); b.rotation.y = j * 0.4; st.add(b); }
      st.position.set(Math.cos(a) * (R + 1), 0, Math.sin(a) * (R + 1));
      engine.add(st);
    }
  } else if (th.rim === "water") {
    for (let i = 0; i < 5; i++) { const a = 1 + i * 1.3; const isl = island(3 + (i % 2), i % 2 ? 0xead9a4 : th.top, th.side, 50 + i); isl.position.set(Math.cos(a) * (R + 12), -1.5, Math.sin(a) * (R + 12)); engine.add(isl); }
  }

  // ---- the path and the units ----
  const pts = desc.nodes.map(function (n) { return { x: n.x * R, z: n.z * R }; });
  engine.add(path(pts, 0.08));
  // travellers on the road and boats round the coast: the land is lived in
  if (pts.length > 1) {
    const road = new THREE.CatmullRomCurve3(pts.map(function (p) { return new THREE.Vector3(p.x, 0, p.z); }));
    const there = function (k) { const q = road.getPointAt(k < 0.5 ? k * 2 : 2 - k * 2); return [q.x + 0.5, q.z + 0.5]; };   // there and back
    for (let i = 0; i < 6; i++) engine.add(walker(40 + i, there, 150 + i * 23, 0.1));
  }
  for (let i = 0; i < 3; i++) {
    const boat = group(box(1.8, 0.4, 0.7, 0x8a5a2b, 0, 0.1, 0), box(0.06, 1.8, 0.06, 0x2b2b3a, 0, 1, 0), box(0.04, 1.1, 0.9, [0xffffff, 0xffd9a0, 0xd9f0ff][i], 0, 1.2, 0.5));
    const route = ringRoute(R + 9 + i * 4, 0, 0, i === 1);
    boat.userData.tick = function (t) { const k = (t / (140 + i * 30) + i / 3) % 1, p = route(k), q = route((k + 0.005) % 1); boat.position.set(p[0], -6.9 + Math.sin(t * 1.2 + i) * 0.08, p[1]); boat.rotation.y = Math.atan2(q[0] - p[0], q[1] - p[1]) + Math.PI / 2; boat.rotation.z = Math.sin(t * 1.2 + i) * 0.05; };
    boat.scale.setScalar(1.3);
    engine.add(boat);
  }
  const nodes = {};
  desc.nodes.forEach(function (n) {
    const g = landmark(n.kind, n.color, n.from, n.unitId, n.emoji);
    g.position.set(n.x * R, 0, n.z * R);
    g.rotation.y = Math.atan2(-n.x, -n.z) + Math.PI;       // face outwards, towards the visitor
    engine.pickable(g, n.id);
    engine.add(g);
    const el = engine.label(g, n.label, { lift: g.userData.top + 2.6, range: 46, cls: n.next ? "next" : "", always: !!n.next, short: String(n.unitId) });
    if (n.next) { const b = beam(0xffe27a, 15); g.add(b); engine.register(b); }
    if (n.project) {
      const pr = site("project");
      const pa = Math.atan2(n.z, n.x) + 0.2, pd = Math.hypot(n.x, n.z) * R + 1.6;
      pr.position.set(Math.cos(pa) * pd, 0, Math.sin(pa) * pd);
      engine.pickable(pr, "project:" + n.unitId);
      engine.add(pr);
    }
    nodes[n.id] = { g: g, el: el, n: n };
  });
  const byUnit = function (u) { return nodes["u" + u]; };

  // ---- shared sites: the tree in the middle, the others around it ----
  const sites = {};
  desc.sites.forEach(function (s) {
    const g = site(s.kind);
    const others = desc.sites.filter(function (x) { return x.kind !== "mindmap"; });
    const k = others.indexOf(s);
    const hasTree = desc.sites.some(function (x) { return x.kind === "mindmap"; });
    if (s.kind === "mindmap") g.position.set(0, 0, 0);
    else if (!hasTree && others.length === 1) g.position.set(0, 0, 0);
    else { const a = 0.9 + k * (Math.PI * 2 / Math.max(3, others.length)); g.position.set(Math.cos(a) * 6.2, 0, Math.sin(a) * 6.2); g.rotation.y = -a + Math.PI / 2; }
    engine.pickable(g, s.id);
    engine.add(g);
    const el = engine.label(g, s.label, { lift: g.userData.top + (s.kind === "mindmap" ? 2.4 : 0.6), range: 40, cls: "site" + (s.kind === "mindmap" ? " mm" : ""), always: true });
    sites[s.id] = { g: g, el: el };
  });

  // ---- secrets ----
  const secrets = {};
  function placeSecret(s) {
    const g = secret(s.type, s.color, s.emoji);
    if (s.type === "chest") {
      const n = byUnit(s.unit);
      if (!n) return null;
      const p = n.g.position, k = 1 + 3.6 / Math.hypot(p.x, p.z);
      g.position.set(p.x * k, 0.1, p.z * k);
      g.rotation.y = Math.atan2(p.x, p.z);
      if (s.opened) g.userData.open(false);
    } else if (s.type === "legend") {
      const us = (s.strandUnits || []).map(byUnit).filter(Boolean);
      let cx = 0, cz = 0;
      us.forEach(function (n) { cx += n.g.position.x; cz += n.g.position.z; });
      if (us.length) { cx /= us.length; cz /= us.length; }
      g.userData.orbit = { r: 6.5, y: 8.5, speed: 0.3 + (s.index || 0) * 0.04, cx: cx * 0.8, cz: cz * 0.8 };
    } else if (s.type === "portal") {
      g.position.set(Math.cos(-0.9) * (R + 1), 0, Math.sin(-0.9) * (R + 1));
      g.rotation.y = Math.atan2(g.position.x, g.position.z);
    } else {
      const islet = island(3, 0xfff3c4, 0xc9a85a, 77);
      islet.position.y = -0.2;
      g.add(islet);
      if (desc.avatarSvg) { const av = svgSprite(desc.avatarSvg, 2.6); av.position.y = 3; g.add(av); }
      g.position.set(0, 13, 0);
      const y0 = 13;
      const inner = g.userData.tick;
      g.userData.tick = function (t, dt) { inner(t, dt); g.position.y = y0 + Math.sin(t * 0.6) * 0.5; };
      g.add(aurora(R * 1.2, 13));                         // part of the summit, so it arrives with it
    }
    engine.pickable(g, s.id);
    engine.add(g);
    const el = s.label ? engine.label(g, s.label, { lift: g.userData.top + 1, range: 36, cls: "secret" }) : null;
    secrets[s.id] = { g: g, el: el, s: s };
    return g;
  }
  desc.secrets.forEach(function (s) {
    if (!s.ready) return;
    const g = placeSecret(s);
    if (g && s.isNew) g.visible = false;                  // arrives during the events
  });

  // the learner's character stands beside the suggested unit
  const here = desc.nodes.find(function (n) { return n.next; });
  if (here && desc.avatarSvg) {
    const av = svgSprite(desc.avatarSvg, 2.8);
    av.position.set(here.x * R * 0.86, 1.6, here.z * R * 0.86);
    av.userData.tick = function (t) { av.position.y = 1.6 + Math.abs(Math.sin(t * 2.2)) * 0.35; };
    engine.add(av);
  }

  engine.onPick(function (id) { if (!playing) desc.onPick(id); });
  engine.onHover(function (id) { Object.keys(nodes).forEach(function (k) { nodes[k].el.classList.toggle("hover", k === id); }); });
  engine.start();

  // ---- events: what changed since the last visit, played one by one ----
  let playing = false, skipped = false;
  const wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  function lookAt(g, dist) {
    const p = new THREE.Vector3();
    g.getWorldPosition(p);
    const d = dist || 17;
    // on a phone the card covers the lower half, so aim below the place and it shows in the upper half
    const drop = canvas.clientWidth < 720 ? d * 0.24 : 0;
    return engine.flyTo(new THREE.Vector3(p.x, Math.min(p.y, 6) + 1.5 - drop, p.z), { dist: d, polar: 1.05, azimuth: Math.atan2(p.x, p.z), ms: 900 });
  }
  function settle() {                                      // everything in its final state, without animation
    desc.nodes.forEach(function (n) { nodes[n.id].g.userData.setLevel(n.level, false); });
    Object.keys(secrets).forEach(function (k) { secrets[k].g.visible = true; secrets[k].g.scale.setScalar(1); });
  }
  async function play() {
    if (!desc.events.length) { settle(); return; }
    playing = true;
    try { await playEvents(); }
    catch (e) { console.warn("MathQuest: map events stopped", e); }
    if (engine.disposed) return;
    settle();
    playing = false;
    if (!skipped) engine.flyTo(new THREE.Vector3(0, 0, 0), { dist: 58, polar: 0.92, ms: 900 });
    desc.onEventsDone();
  }
  async function playEvents() {
    await wait(500);
    for (let i = 0; i < desc.events.length && !skipped && !engine.disposed; i++) {
      const e = desc.events[i];
      if (e.type === "secret") {
        const s = secrets[e.id];
        if (!s) continue;
        s.g.visible = true;
        s.g.scale.setScalar(0.001);
        await lookAt(s.g, e.id === "summit" ? 30 : 16);
        if (skipped || engine.disposed) break;
        s.g.userData.pop();
        const p = new THREE.Vector3();
        s.g.getWorldPosition(p);
        burst(engine, p.setY(p.y + 1), 0xffe27a, 60);
      } else {
        const n = byUnit(e.unit);
        if (!n) continue;
        await lookAt(n.g);
        if (skipped || engine.disposed) break;
        n.g.userData.setLevel(e.to, true);
        burst(engine, n.g.position.clone().setY(2), n.n.color, 44);
      }
      if (desc.onEvent) desc.onEvent(e);
      for (let k = 0; k < 17 && !skipped && !engine.disposed; k++) await wait(100);
    }
  }
  play();

  function focus(id) {
    Object.keys(nodes).forEach(function (k) { nodes[k].el.classList.toggle("on", k === id); engine.setLabelAlways(nodes[k].el, k === id || nodes[k].n.next); });
    const t = nodes[id] || sites[id] || secrets[id];
    if (!t || playing) return Promise.resolve();          // the events own the camera while they play
    return lookAt(t.g, 18);
  }
  /** units for which keep(node) is false shrink back (strand filter) */
  function setDim(keep) {
    Object.keys(nodes).forEach(function (k) {
      const on = keep(nodes[k].n);
      nodes[k].g.scale.setScalar(on ? 1 : 0.55);
      nodes[k].el.classList.toggle("dim", !on);
    });
  }
  function openChest(id) { if (secrets[id] && secrets[id].g.userData.open) { secrets[id].g.userData.open(true); const p = secrets[id].g.position.clone(); burst(engine, p.setY(1.2), 0xffe27a, 50); } }
  /** fly up and away (the portal) */
  function leave() { return engine.flyTo(new THREE.Vector3(0, 30, 0), { dist: 120, polar: 0.5, ms: 1000 }).then(function () { return !engine.disposed; }); }
  function skip() { skipped = true; }

  return { focus: focus, setDim: setDim, openChest: openChest, leave: leave, skip: skip, dispose: engine.dispose };
}
