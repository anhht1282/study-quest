// 🗺️ Region view: one island = one Learner's Book. Every unit is a stone square on the road, in the order of the
// book, with a real thing that tells what the unit is about, labelled with its number and title; the mind maps (the
// old tree), the exam papers, the quick review and today's review stand in the middle; secrets appear where earned.
// desc: { book, nodes: [{ id, unitId, kind, x, z, level, from, color, label, emoji, next, project }],
//         sites: [{ id, kind, label }], secrets: [{ id, type, unit, strandUnits, ready, opened, isNew, color, emoji }],
//         events: [{ type, unit, id, to }], ambience, avatarSvg, onPick(id|null), onEvent(e), onEventsDone(), onLost() }
import { createEngine, THREE } from "./engine.js";
import { svgSprite, burst, resetKit } from "./kit.js";
import { shape, ground, sky, sea, woods, boulders, square, rock, oldTree, glowRing, SEA } from "./nature.js";
import { thing, fit } from "./things.js";
import * as P from "./places.js";
import { theme } from "./themes.js";
import { lighthouse, yacht } from "../film3d/m8-14-1.js";

const R = 25, SQ = 3.0, BACK = Math.PI * 1.5 + 0.5, PORTAL = -0.9;      // radius of the road; radius of a square; where the mountains and the portal are

export function mount(canvas, labelsEl, desc) {
  resetKit(); P.reset();
  const low = Math.min(window.innerWidth, window.innerHeight) < 700, HOME = { dist: low ? 62 : 56, polar: 1.02 }, th = theme(desc.book), dark = desc.ambience.time === "night" || desc.ambience.time === "dusk";
  const engine = createEngine(canvas, labelsEl, { real: true, dist: HOME.dist, minDist: 11, maxDist: 80, polar: HOME.polar, azimuth: -0.5, onLost: desc.onLost });
  const again = () => { engine.renderer.shadowMap.needsUpdate = true; };   // the shadows stand still: ask for new ones
  /** an invisible body for the finger: quick to test, easy to hit */
  const hit = (g, id, r, h) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 10), new THREE.MeshBasicMaterial({ visible: false })); m.position.y = h / 2; g.add(m); engine.pickable(m, id); };

  // ---- the island ----
  const pts = desc.nodes.map((n) => new THREE.Vector3(n.x * R, 0, n.z * R)), road = pts.length > 1 ? new THREE.CatmullRomCurve3(pts).getPoints(260) : [];
  const S = shape({ R, road, squares: pts.map((p) => [p.x, p.z, SQ]).concat([[0, 0, 9.4], [Math.cos(PORTAL) * (R + 1), Math.sin(PORTAL) * (R + 1), 2.2], [Math.cos(PORTAL) * (R + 4.5), Math.sin(PORTAL) * (R + 4.5), 1.6]]), back: BACK, seed: th.seed });
  engine.cam.floor = (x, z) => S.height(x, z) + 1.6;
  const u = sky(engine, desc.ambience.time, low);
  engine.add(ground(S, { low, tone: th.tone })); sea(engine, S, u);
  woods(engine, S, { count: Math.round((low ? 115 : 250) * th.woods), seed: 41 + th.seed, colours: th.leaves, conifers: th.conifers });
  const ready = engine.open(), rest = new THREE.Group();     // first the land; then everything that stands on it (rest), then the things of the units
  boulders({ add: (o) => rest.add(o) }, S, low ? 40 : 80);

  // boats round the island and a lighthouse on its rock
  for (let i = 0; i < 3; i++) {
    const b = new THREE.Group(), h = new THREE.Group(); yacht(h, i + 2); b.add(fit(h, 3.4, 4)); b.traverse((m) => { m.castShadow = false; });
    b.userData.tick = (t) => { const s = i % 2 ? -1 : 1, a = t / (70 + 25 * i) * s + i * 2.3, r = 45 + 8 * i; b.position.set(Math.cos(a) * r, SEA - 0.25 + 0.06 * Math.sin(t * 1.1 + i), Math.sin(a) * r); b.rotation.set(0.03 * Math.sin(t * 0.9 + i), -a - s * Math.PI / 2, 0); };
    rest.add(b);
  }
  { const a = BACK - Math.PI - 1.15, d = R + 17, h = new THREE.Group(); lighthouse(h, 1.5); const f = fit(h, 6.2, 5); f.position.set(Math.cos(a) * d, SEA + 1.1, Math.sin(a) * d); rest.add(f, rock(Math.cos(a) * d, SEA - 0.4, Math.sin(a) * d, 3.4)); }

  // ---- the units ----
  const nodes = {}, pops = [], paved = square(SQ), things = [];
  desc.nodes.forEach((n) => {
    const g = new THREE.Group(); g.position.set(n.x * R, 0, n.z * R); g.rotation.y = Math.atan2(n.x, n.z);   // faces outwards, towards the visitor
    const css = "#" + ("000000" + n.color.toString(16)).slice(-6), flag = P.flag(css, 3.2), birds = P.gulls(6.2, 3.2, n.unitId), show = P.balloon(css, n.unitId), lamps = P.lanterns(SQ * 0.9), fog = P.mist(SQ * 0.95, dark ? 0.55 : 1, n.unitId);
    flag.position.set(SQ * 0.62, 0.2, -SQ * 0.62); show.position.set(-1.6, 7.6, -1.4); lamps.position.y = 0.05; g.add(paved.clone(), flag, birds, show, lamps, fog); hit(g, n.id, SQ, 4.6); rest.add(g);
    const el = engine.label(g, n.label, { lift: 6.2, range: 46, cls: n.next ? "next" : "", always: !!n.next, short: String(n.unitId) });
    if (n.next) { const b = glowRing(SQ * 1.25); b.position.y = 0.34; g.add(b); }
    let level = -1; const node = nodes[n.id] = { g, el, n };
    /** 0 mist · 1 clear · 2 lanterns · 3 flag and birds · 4 a balloon in the unit's colour */
    node.setLevel = (k, animate) => {
      const was = level; level = k;
      [[lamps, 2], [flag, 3], [birds, 3], [show, 4]].forEach(([o, at]) => { if (k >= at && !o.visible && animate) pops.push({ o, k: 0 }); o.visible = k >= at; });
      if (k === 0) fog.visible = true; else fog.userData.clear(was === 0 && animate); again();
    };
    node.setLevel(n.from, false);
    things.push([n.next ? 0 : 1, () => engine.bring(g, () => thing(desc.book, n.unitId, u).then((o) => {
      if (!o) return null; o.g.position.y += o.y || 0.2; o.g.traverse((m) => { if (m.isMesh && !m.material.transparent) m.receiveShadow = true; }); if (o.tick) o.g.userData.tick = o.tick; return o.g;
    }), again)]);
    if (n.project) { const o = P.site("project"), a = Math.atan2(n.z, n.x) + 0.17, d = Math.hypot(n.x, n.z) * R - 2.6; o.position.set(Math.cos(a) * d, S.height(Math.cos(a) * d, Math.sin(a) * d), Math.sin(a) * d); o.rotation.y = Math.atan2(o.position.x, o.position.z); hit(o, "project:" + n.unitId, 0.8, 2.2); rest.add(o); }
  });
  engine.onTick((t, dt) => { for (let i = pops.length - 1; i >= 0; i--) { const p = pops[i]; p.k = Math.min(1, p.k + dt / 0.7); p.o.scale.setScalar(p.k * (1 + 0.35 * Math.sin(p.k * Math.PI))); if (p.k === 1) { pops.splice(i, 1); again(); } } });

  // ---- the middle: the old tree and the buildings round it ----
  const sites = {}, others = desc.sites.filter((s) => s.kind !== "mindmap"), tree = others.length < desc.sites.length;
  desc.sites.forEach((s) => {
    const mm = s.kind === "mindmap", g = new THREE.Group(), o = mm ? oldTree() : P.site(s.kind); g.add(o);
    if (!mm && (tree || others.length > 1)) { const a = 0.9 + others.indexOf(s) * Math.PI * 2 / Math.max(3, others.length); g.position.set(Math.cos(a) * 6.6, 0.02, Math.sin(a) * 6.6); g.rotation.y = -a + Math.PI / 2; }
    hit(g, s.id, mm ? 3 : 2, mm ? 8 : 4); rest.add(g);
    sites[s.id] = { g, el: engine.label(g, s.label, { lift: mm ? 10 : (o.userData.top || 4) + 0.7, range: 40, cls: "site" + (mm ? " mm" : ""), always: true }) };
  });

  // ---- secrets ----
  const secrets = {};
  const placeSecret = (s) => {
    const g = P.secret(s.type, s.color), own = nodes["u" + s.unit]; let r = 1.4, h = 2;
    if (s.type === "chest") { if (!own) return null; const p = own.g.position, a = Math.atan2(p.z, p.x), d = Math.hypot(p.x, p.z) + 3.9; g.position.set(Math.cos(a) * d, Math.max(SEA + 0.1, S.height(Math.cos(a) * d, Math.sin(a) * d)) + 0.02, Math.sin(a) * d); g.rotation.y = Math.atan2(p.x, p.z); if (s.opened) g.userData.open(false); }
    else if (s.type === "legend") { const us = (s.strandUnits || []).map((k) => nodes["u" + k]).filter(Boolean), c = new THREE.Vector3(); us.forEach((n) => c.add(n.g.position)); if (us.length) c.divideScalar(us.length); Object.assign(g.userData.orbit, { r: 6.5, y: 10, speed: 0.22 + (s.index || 0) * 0.03, cx: c.x * 0.8, cz: c.z * 0.8 }); r = 1.8; }
    else if (s.type === "portal") { const a = PORTAL, d = R + 1; g.position.set(Math.cos(a) * d, S.height(Math.cos(a) * d, Math.sin(a) * d) - 0.05, Math.sin(a) * d); g.rotation.y = Math.atan2(g.position.x, g.position.z); r = 1.9; h = 4.2; }
    else { let b = [0, -9, 0]; for (let x = -45; x <= 45; x += 0.8) for (let z = -45; z <= 45; z += 0.8) { const y = S.height(x, z); if (y > b[1]) b = [x, y, z]; } g.position.set(b[0], b[1] - 0.25, b[2]); g.rotation.y = Math.atan2(-b[0], -b[2]); r = 2; h = 4.5; if (desc.avatarSvg) { const av = svgSprite(desc.avatarSvg, 2.4); av.position.set(-1.6, 1.4, 0.6); g.add(av); } }
    hit(g, s.id, r, h); rest.add(g); secrets[s.id] = { g, s, el: s.label ? engine.label(g, s.label, { lift: g.userData.top + 1, range: 36, cls: "secret" }) : null }; return g;
  };
  desc.secrets.forEach((s) => { if (!s.ready) return; const g = placeSecret(s); if (g && s.isNew) g.visible = false; });   // a new one arrives during the events

  // the learner's character stands beside the suggested unit
  const here = desc.nodes.find((n) => n.next);
  if (here && desc.avatarSvg) { const av = svgSprite(desc.avatarSvg, 2.4), k = 1 + 3.4 / (Math.hypot(here.x, here.z) * R), x = here.x * R * k, z = here.z * R * k, y = Math.max(SEA, S.height(x, z)) + 1.35; av.position.set(x, y, z); av.userData.tick = (t) => { av.position.y = y + 0.3 * Math.abs(Math.sin(t * 2.2)); }; rest.add(av); }

  let playing = false, skipped = false;
  engine.onPick((id) => { if (!playing) desc.onPick(id); });
  engine.onHover((id) => { Object.keys(nodes).forEach((k) => nodes[k].el.classList.toggle("hover", k === id)); });
  const built = engine.bring(engine.scene, () => rest, again); things.sort((a, b) => a[0] - b[0]).forEach((q) => q[1]()); again();

  // ---- events: what changed since the last visit, played one by one ----
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const lookAt = (g, d = 17, back = 0) => {
    const p = g.getWorldPosition(new THREE.Vector3()), phone = canvas.clientWidth < 720, drop = !phone ? 0 : playing ? -d * 0.04 : d * 0.17;   // on a phone a card covers the lower half (none while the events play)
    return engine.flyTo(new THREE.Vector3(p.x, p.y + 2 - drop, p.z), { dist: d, polar: 1.1, azimuth: Math.atan2(p.x, p.z) + back, ms: 900 });
  };
  const settle = () => {                                 // everything in its final state, without animation
    desc.nodes.forEach((n) => nodes[n.id].setLevel(n.level, false));
    Object.keys(secrets).forEach((k) => { secrets[k].g.visible = true; secrets[k].g.scale.setScalar(1); }); again();
  };
  async function playEvents() {
    await built; await wait(400);
    for (let i = 0; i < desc.events.length && !skipped && !engine.disposed; i++) {
      const e = desc.events[i];
      if (e.type === "secret") {
        const s = secrets[e.id]; if (!s) continue;
        s.g.visible = true; s.g.scale.setScalar(0.001);
        await (e.id === "summit" ? lookAt(s.g, 24, Math.PI) : lookAt(s.g, 16));   // the summit is seen from the land
        if (skipped || engine.disposed) break;
        s.g.userData.pop(); const p = s.g.getWorldPosition(new THREE.Vector3()); burst(engine, p.setY(p.y + 1), 0xffe27a, 60);
      } else {
        const n = nodes["u" + e.unit]; if (!n) continue;
        await lookAt(n.g); if (skipped || engine.disposed) break;
        n.setLevel(e.to, true); burst(engine, n.g.position.clone().setY(2), n.n.color, 44);
      }
      if (desc.onEvent) desc.onEvent(e);
      for (let k = 0; k < 17 && !skipped && !engine.disposed; k++) await wait(100);
    }
  }
  (async function () {
    if (!desc.events.length) { settle(); return; }
    playing = true;
    try { await playEvents(); } catch (e) { console.warn("MathQuest: map events stopped", e); }
    if (engine.disposed) return;
    settle(); playing = false;
    if (!skipped) engine.flyTo(new THREE.Vector3(0, 0, 0), { dist: HOME.dist, polar: HOME.polar, ms: 900 });
    desc.onEventsDone();
  })();

  return {
    ready,
    focus(id) {
      Object.keys(nodes).forEach((k) => { nodes[k].el.classList.toggle("on", k === id); engine.setLabelAlways(nodes[k].el, k === id || nodes[k].n.next); });
      const t = nodes[id] || sites[id] || secrets[id];
      return !t || playing ? Promise.resolve() : lookAt(t.g, (sites[id] ? 18 : 15) + (canvas.clientWidth < 720 ? 3 : 0), id === "summit" ? Math.PI : 0);   // the events own the camera while they play
    },
    /** units for which keep(node) is false shrink back (strand filter) */
    setDim(keep) { Object.keys(nodes).forEach((k) => { const on = keep(nodes[k].n); nodes[k].g.scale.setScalar(on ? 1 : 0.55); nodes[k].el.classList.toggle("dim", !on); }); again(); },
    openChest(id) { const s = secrets[id]; if (s && s.g.userData.open) { s.g.userData.open(true); const p = s.g.position; burst(engine, p.clone().setY(p.y + 1.2), 0xffe27a, 50); } },
    /** fly up and away (the portal) */
    leave() { return engine.flyTo(new THREE.Vector3(0, 30, 0), { dist: 120, polar: 0.5, ms: 1000 }).then(() => !engine.disposed); },
    skip() { skipped = true; }, dispose: engine.dispose
  };
}
