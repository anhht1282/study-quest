// 🗺️ World view: the four lands floating over a sea of clouds, one per Learner's Book. Tap a land to look at
// it, then fly in. The labels carry the real names of the books.
// desc: { lands: [{ id, label, started, current }], ambience, avatarSvg, onPick(id|null), onLost() }
import { createEngine, THREE } from "./engine.js";
import { mat, clouds, fireflies, beam, svgSprite, sky, ambienceFx, fogPuff, resetKit } from "./kit.js";
import { land } from "./landmarks.js";

const SPOT = { "7": [-11, 0, 3], "8": [11, 1.5, -4], "s7": [-3, 0.8, -13], "s8": [14, 0.6, 8], "e8": [4, -0.5, 13] };

export function mount(canvas, labelsEl, desc) {
  resetKit();
  const engine = createEngine(canvas, labelsEl, { dist: 46, minDist: 20, maxDist: 70, polar: 1.0, azimuth: 0.35, onLost: desc.onLost });
  sky(engine, desc.ambience.time, 90);
  const dark = desc.ambience.time === "night" || desc.ambience.time === "dusk";

  // sea of clouds far below, and drifting clouds around
  const sea = new THREE.Mesh(new THREE.CircleGeometry(160, 40), mat(desc.ambience.time === "night" ? 0x39427a : 0xf2f7ff, { key: "sea" }));
  sea.rotation.x = -Math.PI / 2;
  sea.position.y = -12;
  engine.add(sea);
  engine.add(clouds(26, 6, 60, -9, 21));
  engine.add(clouds(12, 24, 48, 9, 22));
  engine.add(fireflies(dark ? 60 : 14, 24, 1, 0xfff2a8, 0.18, 23));
  ambienceFx(engine, desc.ambience, 26, { r: 21, y: -8.5 });

  const lands = {};
  desc.lands.forEach(function (l, i) {
    const p = SPOT[l.id] || [Math.cos(i * 1.57) * 12, 0, Math.sin(i * 1.57) * 12];
    const g = land(l.id);
    g.position.set(p[0], p[1], p[2]);
    const y0 = p[1];
    const inner = g.userData.tick;
    g.userData.tick = function (t) { g.position.y = y0 + Math.sin(t * 0.5 + i * 1.7) * 0.35; if (inner) inner(t); };
    engine.pickable(g, l.id);
    engine.add(g);
    if (!l.started) {                                   // a land not yet visited sleeps under a thin veil of mist
      const veil = fogPuff(5.4);
      veil.position.y = 0.5;
      veil.scale.y = 0.4;
      g.add(veil);
      engine.register(veil);
    }
    if (l.current) {
      const b = beam(0xffe27a, 16);
      g.add(b);
      engine.register(b);
      if (desc.avatarSvg) { const av = svgSprite(desc.avatarSvg, 3); av.position.set(0, 7.4, 0); g.add(av); }
    }
    const el = engine.label(g, l.label, { lift: l.current ? 9.5 : 6, always: true, cls: "land" + (l.current ? " next" : "") });
    lands[l.id] = { g: g, el: el };
  });

  engine.onPick(function (id) { desc.onPick(id); });
  engine.start();

  function focus(id) {
    Object.keys(lands).forEach(function (k) { lands[k].el.classList.toggle("on", k === id); });
    const l = lands[id];
    if (!l) return engine.flyTo(new THREE.Vector3(0, 0, 0), { dist: 46, polar: 1.0, ms: 700 });
    const p = l.g.position;
    return engine.flyTo(new THREE.Vector3(p.x, canvas.clientWidth < 720 ? -5 : 2, p.z), { dist: canvas.clientWidth < 720 ? 34 : 26, polar: 1.05, azimuth: Math.atan2(p.x, p.z), ms: 800 });
  }
  /** dive into a land through the clouds; resolves true when the screen may change, false when the scene was left meanwhile */
  function enter(id) {
    const l = lands[id];
    if (!l) return Promise.resolve();
    const p = l.g.position;
    return engine.flyTo(new THREE.Vector3(p.x, 1.5, p.z), { dist: 5, polar: 0.9, ms: 900 }).then(function () { return !engine.disposed; });
  }

  return { focus: focus, enter: enter, dispose: engine.dispose };
}
