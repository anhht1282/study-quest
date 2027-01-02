// 🌍 World view: five islands in one sea, one per Learner's Book, each with its own landscape and two of the things
// of its units. Tap an island to look at it, then fly in. The labels carry the real names of the books.
// desc: { lands: [{ id, label, started, current }], ambience, avatarSvg, onPick(id|null), onLost() }
import { createEngine, THREE } from "./engine.js";
import { svgSprite, resetKit } from "./kit.js";
import { isles, ground, sky, sea, woods, square, glowRing, SEA } from "./nature.js";
import { thing, fit } from "./things.js";
import * as P from "./places.js";
import { theme, ISLANDS } from "./themes.js";
import { yacht } from "../film3d/m8-14-1.js";

const RADIUS = 7.4;                                     // of an island

export function mount(canvas, labelsEl, desc) {
  resetKit(); P.reset();
  const low = Math.min(window.innerWidth, window.innerHeight) < 700, tall = canvas.clientWidth < canvas.clientHeight, HOME = { dist: tall ? 78 : 50, polar: tall ? 0.86 : 0.98 };
  const engine = createEngine(canvas, labelsEl, { real: true, dist: HOME.dist, minDist: 15, maxDist: 92, polar: HOME.polar, azimuth: 0.35, onLost: desc.onLost });
  const again = () => { engine.renderer.shadowMap.needsUpdate = true; }, dark = desc.ambience.time === "night" || desc.ambience.time === "dusk";
  const place = (l, i) => ISLANDS[l.id] || { x: Math.cos(i * 1.26) * 16, z: Math.sin(i * 1.26) * 16, back: 0, peak: 3, things: [] };
  const list = desc.lands.map((l, i) => { const a = place(l, i), th = theme(l.id); return Object.assign({}, a, { r: RADIUS, seed: th.seed, tone: Object.assign({}, th.tone, { snow: (th.tone.snow || 0) + 2.2 }), squares: a.things.map((t) => [a.x + t[1], a.z + t[2], 1.5]) }); });
  const S = isles(list), u = sky(engine, desc.ambience.time, low); engine.cam.floor = (x, z) => S.height(x, z) + 1.2;
  engine.add(ground(S, { low, half: 34 })); sea(engine, S, u);
  const rest = new THREE.Group(), things = [], paved = square(1.5);   // what stands on the islands

  // boats sail from island to island
  for (let i = 0; i < 4; i++) {
    const b = new THREE.Group(), h = new THREE.Group(); yacht(h, i + 1); b.add(fit(h, 2.1, 3)); b.traverse((m) => { m.castShadow = false; });
    b.userData.tick = (t) => { const s = i % 2 ? -1 : 1, a = t / (60 + 20 * i) * s + i * 1.7, r = i === 0 ? 3.6 : 27 + 4 * i; b.position.set(Math.cos(a) * r, SEA - 0.15 + 0.04 * Math.sin(t * 1.1 + i), Math.sin(a) * r); b.rotation.set(0.03 * Math.sin(t * 0.9 + i), -a - s * Math.PI / 2, 0); };
    rest.add(b);
  }

  const lands = {};
  desc.lands.forEach((l, i) => {
    const a = list[i], th = theme(l.id), g = new THREE.Group(); g.position.set(a.x, 0, a.z); rest.add(g);
    woods(engine, S.one[i], { count: Math.round((low ? 25 : 56) * th.woods), seed: 7 + i, colours: th.leaves, conifers: th.conifers, at: [a.x, a.z], edge: 2.2, size: 0.62, reach: RADIUS * 1.3 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(RADIUS * 0.95, RADIUS, 5, 16), new THREE.MeshBasicMaterial({ visible: false })); body.position.y = 1.4; g.add(body); engine.pickable(body, l.id);
    const birds = P.gulls(5.5, 3.6, i); g.add(birds);
    a.things.forEach(([unit, x, z, h]) => {
      const s = paved.clone(); s.position.set(x, 0, z); g.add(s);
      things.push([l.current ? 0 : 1, () => engine.bring(g, () => thing(l.id, unit, u).then((o) => { if (!o) return null; o.g.position.y += o.y || 0; const f = fit(o.g, h, 2.7); f.position.set(x, 0.2, z); f.rotation.y = 0.35; if (o.tick) f.userData.tick = o.tick; return f; }), again)]);
    });
    if (!l.started) { const m = P.mist(RADIUS * 0.72, dark ? 0.55 : 1, i); m.position.y = 0.6; m.userData.optional = true; g.add(m); }   // an island not yet visited lies in thin mist
    if (l.current) {
      const b = glowRing(3.4); b.position.y = 0.5; g.add(b);
      if (desc.avatarSvg) { const av = svgSprite(desc.avatarSvg, 2.6); av.position.set(0, 6.6, 0); g.add(av); }
    }
    lands[l.id] = { g, el: engine.label(g, l.label, { lift: l.current ? 8.6 : 6.4, always: true, cls: "land" + (l.current ? " next" : "") }) };
  });
  engine.onPick((id) => { desc.onPick(id); });
  const ready = engine.open(); engine.bring(engine.scene, () => rest, again); things.sort((a, b) => a[0] - b[0]).forEach((q) => q[1]()); again();

  return {
    ready,
    focus(id) {
      Object.keys(lands).forEach((k) => { lands[k].el.classList.toggle("on", k === id); });
      const l = lands[id]; if (!l) return engine.flyTo(new THREE.Vector3(0, 0, 0), { dist: HOME.dist, polar: HOME.polar, ms: 700 });
      const p = l.g.position, phone = canvas.clientWidth < 720;
      return engine.flyTo(new THREE.Vector3(p.x, phone ? -6 : 1.5, p.z), { dist: phone ? 32 : 24, polar: 1.05, azimuth: 0.35, ms: 800 });
    },
    /** dive into an island; resolves true when the screen may change, false when the scene was left meanwhile */
    enter(id) {
      const l = lands[id]; if (!l) return Promise.resolve();
      return engine.flyTo(new THREE.Vector3(l.g.position.x, 1.5, l.g.position.z), { dist: 6, polar: 0.9, ms: 900 }).then(() => !engine.disposed);
    },
    dispose: engine.dispose
  };
}
