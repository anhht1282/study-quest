// 🗺️ 3D map engine: renderer, render loop, orbit camera (drag / pinch / wheel), tap picking, HTML labels that
// follow 3D objects, automatic quality drop on slow devices, and full clean-up. Loaded lazily by view-world.js.
import * as THREE from "../../vendor/three.module.min.js";

export { THREE };

const ease = function (k) { return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
const clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

/**
 * @param {HTMLCanvasElement} canvas
 * @param {HTMLElement} labelsEl container for the HTML labels (positioned over the canvas)
 * @param {{ dist?: number, minDist?: number, maxDist?: number, polar?: number, azimuth?: number, onLost?: Function }} opts
 */
export function createEngine(canvas, labelsEl, opts) {
  const o = opts || {};
  const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: "high-performance" });
  let dpr = Math.min(window.devicePixelRatio || 1, o.real && Math.min(window.innerWidth, window.innerHeight) < 700 ? 1.75 : 2);   // a phone's small dots hide the difference
  renderer.setPixelRatio(dpr);
  if (o.real) {                                        // the realistic scenes: soft shadows and film-like light
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.shadowMap.autoUpdate = false;             // the land stands still: drawn once, again when asked
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.5, 400);
  const cam = {
    target: new THREE.Vector3(0, 0, 0), azimuth: o.azimuth || 0, polar: o.polar || 0.95, dist: o.dist || 40,
    minDist: o.minDist || 8, maxDist: o.maxDist || 70, minPolar: 0.35, maxPolar: 1.25
  };
  const ticks = [];
  const pickables = [];
  const labels = [];
  let pickFn = null, raf = 0, disposed = false, running = false, last = 0, idle = 0, fly = null;
  let slowFor = 0, avg = 16;
  const quality = { low: false };

  function placeCamera() {
    const s = Math.sin(cam.polar) * cam.dist;
    camera.position.set(cam.target.x + s * Math.sin(cam.azimuth), cam.target.y + Math.cos(cam.polar) * cam.dist,
      cam.target.z + s * Math.cos(cam.azimuth));
    if (cam.floor) camera.position.y = Math.max(camera.position.y, cam.floor(camera.position.x, camera.position.z));   // never inside a hill
    camera.lookAt(cam.target);
  }

  function resize() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < h ? 56 : 42;                      // portrait phones need a wider view
    camera.updateProjectionMatrix();
  }
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
  if (ro) ro.observe(canvas);
  resize();

  // ---- labels ----
  const v = new THREE.Vector3();
  function placeLabels() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    for (let i = 0; i < labels.length; i++) {
      const l = labels[i];
      l.obj.getWorldPosition(v);
      v.y += l.lift;
      const d = v.distanceTo(camera.position);
      v.project(camera);
      const show = l.obj.visible && v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1 && (l.always || d < l.range * (cam.dist / 30 + 0.6));
      if (show !== l.shown) { l.el.style.display = show ? "" : "none"; l.shown = show; }
      if (show) l.el.style.transform = "translate(-50%,-100%) translate(" + ((v.x + 1) / 2 * w).toFixed(1) + "px," + ((1 - v.y) / 2 * h).toFixed(1) + "px)";
    }
  }

  // ---- loop ----
  function frame(now) {
    if (disposed || !running) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - last) / 1000 || 0.016);
    last = now;
    const t = now / 1000;
    if (fly) {
      const k = clamp((now - fly.t0) / fly.ms, 0, 1), e = ease(k);
      cam.target.lerpVectors(fly.from.target, fly.to.target, e);
      cam.dist = fly.from.dist + (fly.to.dist - fly.from.dist) * e;
      cam.polar = fly.from.polar + (fly.to.polar - fly.from.polar) * e;
      cam.azimuth = fly.from.azimuth + (fly.to.azimuth - fly.from.azimuth) * e;
      if (k >= 1) { const done = fly.done; fly = null; done(); }
    } else {
      idle += dt;
      if (idle > 6 && !down.size) cam.azimuth += dt * 0.035;
    }
    placeCamera();
    for (let i = 0; i < ticks.length; i++) ticks[i](t, dt);
    renderer.render(scene, camera);
    placeLabels();

    // slower than 25 fps for 2 s: lower the resolution first, then tell scenes to thin their particles
    avg += (dt * 1000 - avg) * 0.05;
    slowFor = avg > 40 ? slowFor + dt : 0;
    if (slowFor > 2) {
      slowFor = 0;
      if (dpr > 1) { dpr = Math.max(1, dpr - 0.5); renderer.setPixelRatio(dpr); resize(); }
      else if (!quality.low) { quality.low = true; scene.traverse(function (x) { if (x.userData.optional) x.visible = false; }); }
    }
  }
  function start() {
    wanted = true;
    if (running || disposed) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function stop() { running = false; cancelAnimationFrame(raf); }
  function halt() { wanted = false; stop(); }
  let wanted = false;                                  // start() was asked for: only then may a tab coming back restart the loop
  const onVis = function () { if (document.hidden) stop(); else if (wanted) start(); };
  document.addEventListener("visibilitychange", onVis);

  // ---- pointer control ----
  const down = new Map();
  let pinch = 0, tap = null, hovered = null, hoverFn = null;
  const ray = new THREE.Raycaster();
  function pickAt(x, y) {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1), camera);
    const hit = ray.intersectObjects(pickables.filter(function (p) { return p.visible; }), true)[0];
    let ob = hit ? hit.object : null;
    while (ob && !ob.userData.pickId) ob = ob.parent;
    return ob ? ob.userData.pickId : null;
  }
  let touches = 0;                                     // how often the learner took the camera in hand (a walk stops following then)
  function onDown(e) {
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* the pointer is already gone (very fast tap) */ }
    down.set(e.pointerId, { x: e.clientX, y: e.clientY });
    idle = 0;
    if (down.size === 1) tap = { x: e.clientX, y: e.clientY, at: performance.now() };
    else { tap = null; pinch = 0; }
  }
  function onMove(e) {
    const p = down.get(e.pointerId);
    if (!p) return;
    idle = 0;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX; p.y = e.clientY;
    if (down.size === 1) {
      if (fly && tap && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 8) return;   // a tap must not cancel a flight
      if (!tap || Math.hypot(e.clientX - tap.x, e.clientY - tap.y) >= 8) touches += 1;
      cancelFly();
      cam.azimuth -= dx * 0.006;
      cam.polar = clamp(cam.polar - dy * 0.005, cam.minPolar, cam.maxPolar);
    } else if (down.size === 2) {
      cancelFly();
      const pts = Array.from(down.values());
      const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (pinch) cam.dist = clamp(cam.dist * pinch / d, cam.minDist, cam.maxDist);
      pinch = d;
    }
  }
  function onUp(e) {
    down.delete(e.pointerId);
    pinch = 0;
    if (tap && e.type === "pointerup" && performance.now() - tap.at < 350 && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 8) {
      if (pickFn) pickFn(pickAt(e.clientX, e.clientY));
    }
    tap = null;
  }
  function onWheel(e) {
    touches += 1;
    e.preventDefault();
    idle = 0;
    cancelFly();
    cam.dist = clamp(cam.dist * (1 + clamp(e.deltaY, -120, 120) * 0.0012), cam.minDist, cam.maxDist);
  }
  function onHover(e) {
    if (down.size || e.pointerType !== "mouse") return;
    const id = pickAt(e.clientX, e.clientY);
    canvas.style.cursor = id ? "pointer" : "grab";
    if (id !== hovered) { hovered = id; if (hoverFn) hoverFn(id); }
  }
  const onLost = function (e) { e.preventDefault(); halt(); if (o.onLost) o.onLost(); };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointermove", onHover);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
  canvas.addEventListener("wheel", onWheel, { passive: false });
  canvas.addEventListener("webglcontextlost", onLost);

  function cancelFly() { if (fly) { const done = fly.done; fly = null; done(); } }

  /** glide the camera; resolves when it arrives or the learner takes over */
  function flyTo(target, to) {
    cancelFly();
    const t2 = to || {};
    let az = t2.azimuth === undefined ? cam.azimuth : t2.azimuth;
    while (az - cam.azimuth > Math.PI) az -= Math.PI * 2;      // take the short way round
    while (az - cam.azimuth < -Math.PI) az += Math.PI * 2;
    idle = 0;
    return new Promise(function (resolve) {
      fly = {
        t0: performance.now(), ms: t2.ms || 800, done: resolve,
        from: { target: cam.target.clone(), dist: cam.dist, polar: cam.polar, azimuth: cam.azimuth },
        to: {
          target: target ? target.clone() : cam.target.clone(),
          dist: t2.dist === undefined ? cam.dist : t2.dist,      // flights may go beyond the pinch limits on purpose
          polar: t2.polar === undefined ? cam.polar : t2.polar, azimuth: az
        }
      };
    });
  }

  /** register the animated parts (userData.tick) of an object tree */
  function register(obj) {
    obj.traverse(function (x) { if (typeof x.userData.tick === "function") ticks.push(x.userData.tick); });
    return obj;
  }
  function add(obj) { scene.add(obj); return register(obj); }

  // Nothing may stop the picture: a phone needs seconds to translate all the materials of a scene, and waits while it
  // does. So they are translated in the background, and an object appears when its materials are ready.
  function ready(obj) {
    const left = renderer.compile(obj, camera, scene);
    return new Promise(function (done) {
      const t0 = performance.now();
      (function look() {
        if (disposed) { done(false); return; }
        left.forEach(function (m) { const p = renderer.properties.get(m).currentProgram; if (!p || p.isReady()) left.delete(m); });
        if (left.size && performance.now() - t0 < 15000) setTimeout(look, 12); else done(true);
      })();
    });
  }
  let line = Promise.resolve();
  /** puts what make() returns (an object or a promise) under parent, one after the other; resolves when it is there */
  function bring(parent, make, after) {
    line = line.then(function () { return new Promise(function (r) { setTimeout(r, 8); }); }).then(function () { return disposed ? null : make(); }).then(function (o) {
      if (disposed || !o) return;
      return ready(o).then(function (ok) { if (ok && !disposed) { parent.add(o); register(o); if (after) after(o); } });
    }).catch(function (e) { console.error("map object", e); });
    return line;
  }
  /** first picture: waits for what is in the scene, then starts */
  function open() { const p = ready(scene).then(function () { if (!disposed) start(); }); line = line.then(function () { return p; }); return p; }

  function pickable(obj, id) { obj.userData.pickId = id; pickables.push(obj); return obj; }

  /** an HTML label that floats above obj; returns its element */
  function label(obj, text, o2) {
    const l2 = o2 || {};
    const el = document.createElement("div");
    el.className = "world-label" + (l2.cls ? " " + l2.cls : "");
    if (l2.short) {                                    // a short badge; the full name shows when the place is hovered, chosen or suggested
      const b = document.createElement("b"), full = document.createElement("span");
      b.textContent = l2.short; full.className = "full"; full.textContent = " · " + text;
      el.append(b, full);
    } else el.textContent = text;
    el.style.display = "none";
    labelsEl.appendChild(el);
    labels.push({ obj: obj, el: el, lift: l2.lift === undefined ? 4 : l2.lift, range: l2.range || 30, always: !!l2.always, shown: false });
    return el;
  }
  function setLabelLift(el, lift) {
    const l = labels.find(function (x) { return x.el === el; });
    if (l) l.lift = lift;
  }
  function setLabelAlways(el, on) {
    const l = labels.find(function (x) { return x.el === el; });
    if (l) l.always = on;
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    halt();
    cancelFly();
    document.removeEventListener("visibilitychange", onVis);
    if (ro) ro.disconnect();
    canvas.removeEventListener("pointerdown", onDown);
    canvas.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("pointermove", onHover);
    canvas.removeEventListener("pointerup", onUp);
    canvas.removeEventListener("pointercancel", onUp);
    canvas.removeEventListener("wheel", onWheel);
    canvas.removeEventListener("webglcontextlost", onLost);
    scene.traverse(function (x) {
      if (x.geometry) x.geometry.dispose();
      const m = x.material;
      (Array.isArray(m) ? m : m ? [m] : []).forEach(function (mm) { if (mm.map) mm.map.dispose(); mm.dispose(); });
    });
    renderer.dispose();
    renderer.forceContextLoss();                       // free the GL context now (iOS keeps only a few)
    labelsEl.textContent = "";
    canvas.__engine = null;
  }

  placeCamera();
  const api = {
    THREE: THREE, renderer: renderer, scene: scene, camera: camera, cam: cam, quality: quality, add: add, register: register, bring: bring, open: open,
    touched: function () { return touches; }, still: function () { idle = 0; }, stopFlight: cancelFly,
    pickable: pickable, onPick: function (fn) { pickFn = fn; }, label: label, setLabelAlways: setLabelAlways, setLabelLift: setLabelLift,
    onTick: function (fn) { ticks.push(fn); }, onHover: function (fn) { hoverFn = fn; }, flyTo: flyTo, start: start, dispose: dispose,
    get disposed() { return disposed; }
  };
  canvas.__engine = api;                               // lets the screen clean up even when building the scene failed half-way
  return api;
}
