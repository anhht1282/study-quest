// 🧠 Concept-map screens: the list of units ("mindmaps") and one unit's map ("mindmap").
// The map fills the screen: drag to move, pinch / wheel / ＋− to zoom. Boxes hold a keyword and an icon only;
// tapping one opens its branch, lights up what it is joined to and shows a card with its explanation and links.
// Branches start folded (+N badge); a box can be dragged (its branch follows); the arrangement is kept per unit.
// Dashed arrows are the links between branches (the knowledge network). 🙈 hides the details to recall them.
(function () {
  const h = MQ.ui.h;
  const t = MQ.t;
  const I = MQ.i18n;
  const M = MQ.mindmap;
  const SVGNS = "http://www.w3.org/2000/svg";
  const MIN_S = 0.15, MAX_S = 2.2;

  // per unit, for the session: selected box, revealed boxes, recall / outline mode, camera
  // which branches are open and where the learner dragged boxes are kept on this device (localStorage)
  const views = {};
  const storeKey = function (m) { return "mq.mm1." + m.book + "." + m.unit; };
  function viewOf(m) {
    if (!views[m.unit]) {
      let saved = null;
      try { saved = JSON.parse(localStorage.getItem(storeKey(m)) || "null"); } catch (e) { saved = null; }
      const open = new Set(["0"].concat(saved && Array.isArray(saved.open) ? saved.open.filter(function (k) { return typeof k === "string"; }) : []));
      const offs = {};
      if (saved && saved.offs && typeof saved.offs === "object") {
        Object.keys(saved.offs).forEach(function (k) {
          const o = saved.offs[k];
          if (o && Number.isFinite(o.dx) && Number.isFinite(o.dy)) offs[k] = { dx: o.dx, dy: o.dy };
        });
      }
      views[m.unit] = { sel: null, shown: new Set(), recall: false, outline: false, cam: null, open: open, offs: offs };
    }
    return views[m.unit];
  }
  function save(md, v) {
    try {
      localStorage.setItem(storeKey(md.m), JSON.stringify({ open: Array.from(v.open), offs: v.offs }));
    } catch (e) { /* storage full or blocked: the arrangement lasts for this session only */ }
  }

  // "**bold** text" → text nodes and <strong>, never innerHTML.
  function rich(s) {
    return String(s).split(/\*\*/).map(function (part, i) { return i % 2 ? h("strong", part) : document.createTextNode(part); });
  }
  // the map is a picture: English first, 🌐 switches it (and every idea picture) to Vietnamese — MQ.visual.lang()
  const figLang = function () { return MQ.visual ? MQ.visual.lang() : "en"; };
  const say = function (en, vi) { return figLang() === "vi" ? vi : en; };
  function bi(sel, en, vi) {
    return h(sel, { lang: figLang() }, rich(say(en, vi)));
  }
  const label = function (n) { return bi("span.mm-label", n.en, n.vi); };
  const plain = function (n) { return say(n.en, n.vi).replace(/\*\*/g, ""); };
  const unitTitle = function (u) { return I.pick(u.title, u.titleVi); };
  const clamp = function (x, a, b) { return Math.max(a, Math.min(b, x)); };

  // ---- map model: node by key, the branch's lesson, links ----
  function model(m) {
    const byKey = {};
    M.walk(m.root, function (n, d, p) { byKey[p.join(".")] = { node: n, depth: d, key: p.join("."), branch: d ? p[1] : -1 }; });
    return { m: m, byKey: byKey, links: M.links(m) };
  }
  const parentKey = function (k) { const i = k.lastIndexOf("."); return i < 0 ? null : k.slice(0, i); };
  function secOf(md, key) {
    const parts = key.split(".");
    const b = parts.length > 1 ? md.byKey[parts[0] + "." + parts[1]] : null;
    return b && b.node.sec;
  }
  function isHidden(v, info) { return v.recall && info.depth >= 2 && !v.shown.has(info.key); }

  // ---- drawing ----
  function nodeEl(md, v, key) {
    const info = md.byKey[key], n = info.node;
    const hidden = isHidden(v, info);
    return h("button.mm-n.mm-d" + Math.min(info.depth, 3) + (info.depth ? ".mm-b" + (info.branch % 8) : "") +
      (n.note ? ".mm-has" : "") + (hidden ? ".mm-hidden" : ""), {
      type: "button", "data-key": key, "aria-label": hidden ? t("mm.hiddenBox") : plain(n)
    }, [
      n.icon ? h("span.mm-icon", { "aria-hidden": "true" }, n.icon) : null, label(n),
      n.n && n.n.length && info.depth ? h("span.mm-fold", { "aria-hidden": "true" }) : null]);
  }

  function svgEl(name, attrs) {
    const el = document.createElementNS(SVGNS, name);
    Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    return el;
  }
  function drawSvg(A) {
    const pad = 20, x0 = A.minX - pad, y0 = A.minY - pad, w = A.width + 2 * pad, hh = A.height + 2 * pad;
    const svg = svgEl("svg", { class: "mm-svg", width: w, height: hh, viewBox: x0 + " " + y0 + " " + w + " " + hh, "aria-hidden": "true" });
    svg.style.left = x0 + "px"; svg.style.top = y0 + "px";
    const defs = svgEl("defs", {});
    const mk = svgEl("marker", { id: "mm-arrow", viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" });
    mk.appendChild(svgEl("path", { d: "M0,0 L10,5 L0,10 z", class: "mm-arrow" }));
    defs.appendChild(mk);
    svg.appendChild(defs);
    A.edges.forEach(function (e) {
      svg.appendChild(svgEl("path", { d: "M" + e.x1 + "," + e.y1 + " Q" + e.cx + "," + e.cy + " " + e.x2 + "," + e.y2,
        class: "mm-edge mm-b" + (e.branch % 8) + " mm-ed" + Math.min(e.depth, 3), "data-key": e.key }));
    });
    // relation words ON the lines: parent —carries→ child. A word runs along the visible part of its curve (turned so
    // it never reads upside down); a symbol (=, ≠, →, +) sits in a small round badge in the middle of the line.
    A.edges.forEach(function (e, i) {
      if (!e.lead) return;
      const word = say(e.lead.en, e.lead.vi);
      const cls = "mm-lead mm-b" + (e.branch % 8);
      if (/^[^A-Za-zÀ-ỹ]{1,2}$/.test(word)) {        // a symbol, not a short word
        const g = svgEl("g", { class: cls + " mm-lsym", "data-key": e.key, transform: "translate(" + e.lx + "," + e.ly + ")" });
        g.appendChild(svgEl("circle", { r: 11 }));
        const tx = svgEl("text", { "text-anchor": "middle", "dominant-baseline": "central" });
        tx.textContent = word;
        g.appendChild(tx);
        svg.appendChild(g);
        return;
      }
      const flip = e.vx2 < e.vx1;   // keep the words left-to-right
      const id = "mm-lp-" + e.key.replace(/\./g, "-");
      const d = flip ? "M" + e.vx2 + "," + e.vy2 + " Q" + e.cx + "," + e.cy + " " + e.vx1 + "," + e.vy1
        : "M" + e.vx1 + "," + e.vy1 + " Q" + e.cx + "," + e.cy + " " + e.vx2 + "," + e.vy2;
      defs.appendChild(svgEl("path", { id: id, d: d }));
      const tx = svgEl("text", { class: cls, "data-key": e.key, dy: "-4" });
      const tp = svgEl("textPath", { href: "#" + id, startOffset: "50%", "text-anchor": "middle" });
      tp.textContent = word;
      tx.appendChild(tp);
      svg.appendChild(tx);
    });
    A.links.forEach(function (l, i) {
      svg.appendChild(svgEl("path", { d: "M" + l.x1 + "," + l.y1 + " Q" + l.cx + "," + l.cy + " " + l.x2 + "," + l.y2,
        class: "mm-arc", "marker-end": "url(#mm-arrow)", "data-l": i }));
    });
    A.links.forEach(function (l, i) {
      const txt = svgEl("text", { x: l.lx, y: l.ly, class: "mm-ltxt", "data-l": i, "text-anchor": "middle", "dominant-baseline": "middle" });
      txt.textContent = say(l.en, l.vi);
      svg.appendChild(txt);
    });
    return svg;
  }

  // Builds the map in the stage and wires pan / zoom / tap / fold / drag a box.
  function build(md, v, stage) {
    const old = stage.querySelector(".mm-view");
    if (!old) return;
    // a fresh frame on every build (fonts arriving draw it again): the listeners of the previous build go with the old one
    const view = old.cloneNode(false);
    const world = h("div.mm-world");
    view.appendChild(world);
    old.replaceWith(view);
    const els = {}, sizes = {};
    world.textContent = "";
    world.style.width = "4000px";               // room to measure: boxes wrap at their CSS max-width, not the world edge
    Object.keys(md.byKey).forEach(function (key) { els[key] = nodeEl(md, v, key); world.appendChild(els[key]); });
    Object.keys(els).forEach(function (k) { sizes[k] = { w: Math.ceil(els[k].offsetWidth), h: Math.ceil(els[k].offsetHeight) }; });
    // (the world keeps that width: an absolutely placed box shrinks to its containing block, so a narrow world would re-wrap them)
    const keyOf = new Map();
    M.walk(md.m.root, function (n, d, p) { keyOf.set(n, p.join(".")); });
    const W = function () { return view.clientWidth; }, H = function () { return view.clientHeight; };
    let P = null, A = null, svg = null;
    const pos = {};
    const cam = v.cam ? Object.assign({}, v.cam) : { s: 1, x: 0, y: 0 };

    // ---- layout: place the open part of the tree, then apply the boxes the learner dragged ----
    function relayout(anchor) {
      const before = anchor && pos[anchor] ? { x: pos[anchor].cx, y: pos[anchor].cy } : null;
      P = M.place(md.m.root, { size: function (n) { return sizes[keyOf.get(n)]; },
        isOpen: function (n, k) { return v.open.has(k); }, aspect: H() / Math.max(1, W()),
        leadGap: md.m.full ? 70 : 0 });           // a full map has a word on every line: give the lines room for it
      redraw();
      if (before && pos[anchor]) {                // the box the learner touched stays where it was on screen
        cam.x -= (pos[anchor].cx - before.x) * cam.s;
        cam.y -= (pos[anchor].cy - before.y) * cam.s;
        apply(false);
      }
    }
    function redraw() {
      A = M.arrange(P, { offset: function (k) { return v.offs[k]; }, links: md.links });
      Object.keys(pos).forEach(function (k) { delete pos[k]; });
      A.nodes.forEach(function (n) { pos[n.key] = n; });
      Object.keys(els).forEach(function (k) {
        const n = pos[k], el = els[k];
        el.hidden = !n;
        if (!n) return;
        el.style.transform = "translate(" + Math.round(n.x) + "px," + Math.round(n.y) + "px)";
        const f = el.querySelector(".mm-fold");
        if (f) {
          f.textContent = n.open ? "−" : "+" + md.byKey[k].node.n.length;
          el.classList.toggle("mm-closed", !n.open);
          el.setAttribute("aria-expanded", String(n.open));
        }
      });
      const s2 = drawSvg(A);
      if (svg) world.replaceChild(s2, svg); else world.insertBefore(s2, world.firstChild);
      svg = s2;
      paint();
    }

    // ---- camera: screen = world × s + (x, y); the root is at world (0, 0) ----
    const fitScale = function () { return clamp(Math.min(W() / (A.width + 60), H() / (A.height + 60)), MIN_S, 1.1); };
    function apply(animate) {
      world.classList.toggle("mm-anim", !!animate);
      world.style.transform = "translate(" + cam.x + "px," + cam.y + "px) scale(" + cam.s + ")";
      v.cam = Object.assign({}, cam);
      if (animate) setTimeout(function () { world.classList.remove("mm-anim"); }, 420);
    }
    // puts world point (wx, wy) at the middle of the view (or at height fy of it)
    function centerOn(wx, wy, s, animate, fy) {
      cam.s = clamp(s, MIN_S, MAX_S);
      cam.x = W() / 2 - wx * cam.s;
      cam.y = H() * (fy || 0.5) - wy * cam.s;
      apply(animate);
    }
    function zoomAt(sx, sy, f) {
      const s = clamp(cam.s * f, MIN_S, MAX_S);
      cam.x = sx - (sx - cam.x) * s / cam.s;
      cam.y = sy - (sy - cam.y) * s / cam.s;
      cam.s = s;
      apply(false);
    }
    const fit = function (animate) { centerOn((A.minX + A.maxX) / 2, (A.minY + A.maxY) / 2, fitScale(), animate); };

    // ---- fold / unfold ----
    function setOpen(key, open) {
      if (open) v.open.add(key); else v.open.delete(key);
      save(md, v);
      relayout(key);
      if (v.sel && !pos[v.sel]) unselect();
    }
    function openPath(key) {                      // every ancestor of key, so that it shows
      let changed = false;
      for (let k = parentKey(key); k; k = parentKey(k)) if (!v.open.has(k)) { v.open.add(k); changed = true; }
      if (changed) { save(md, v); relayout(v.sel && pos[v.sel] ? v.sel : "0"); }
    }

    // ---- focus: the tapped box, what it is joined to, and its card ----
    function related(key) {
      const on = new Set([key]);
      const p = parentKey(key);
      if (p) on.add(p);
      A.nodes.forEach(function (n) { if (n.parent === key) on.add(n.key); });
      md.links.forEach(function (l) { if (l.ka === key) on.add(l.kb); if (l.kb === key) on.add(l.ka); });
      return on;
    }
    function paint() {
      const key = v.sel && pos[v.sel] ? v.sel : null;
      world.classList.toggle("mm-focus", !!key);
      const on = key ? related(key) : new Set();
      Object.keys(els).forEach(function (k) { els[k].classList.toggle("mm-on", on.has(k)); els[k].classList.toggle("mm-me", k === key); });
      svg.querySelectorAll(".mm-edge").forEach(function (e) {
        const k = e.getAttribute("data-key");
        e.classList.toggle("mm-on", !!key && (k === key || parentKey(k) === key));
      });
      A.links.forEach(function (l, i) {
        const hit = !!key && (l.ka === key || l.kb === key);
        svg.querySelectorAll("[data-l=\"" + i + "\"]").forEach(function (e) { e.classList.toggle("mm-on", hit); });
      });
    }
    function select(key, fly) {
      const info = md.byKey[key];
      if (!info) return;
      openPath(key);
      if (isHidden(v, info)) {
        v.shown.add(key);
        els[key].classList.remove("mm-hidden");
        els[key].setAttribute("aria-label", plain(info.node));
      }
      v.sel = key;
      paint();
      const kids = !!(info.node.n && info.node.n.length) && info.depth > 0;
      sheet(md, v, stage, key, function (k) { select(k, true); }, unselect,
        kids ? { open: v.open.has(key), toggle: function () { setOpen(key, !v.open.has(key)); select(key, false); } } : null);
      if (fly && pos[key]) {
        const n = pos[key];
        centerOn(n.cx, n.cy, Math.max(cam.s, W() < 760 ? 0.75 : 0.85), true, W() < 760 ? 0.3 : 0.45);
      }
    }
    function unselect() {
      v.sel = null;
      paint();
      const sh = stage.querySelector(".mm-sheet");
      if (sh) { sh.textContent = ""; sh.hidden = true; }
    }
    // a tap on a box: a folded branch opens and the card shows. A tap on its +/− badge only folds or unfolds.
    function tap(key, onBadge) {
      const info = md.byKey[key];
      const kids = !!(info.node.n && info.node.n.length) && info.depth > 0;
      if (onBadge && kids) { setOpen(key, !v.open.has(key)); return; }
      if (kids && !v.open.has(key) && !isHidden(v, info)) setOpen(key, true);
      select(key, true);
    }

    relayout(null);
    if (v.cam) apply(false); else fit(false);

    // ---- gestures: drag the background to move, drag a box to move it (its branch follows), two fingers zoom ----
    const pts = new Map();
    let base = null, moved = false;
    const local = function (e) { const r = view.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    function rebase(nodeKey) {
      const p = Array.from(pts.values());
      if (p.length === 1) {
        base = { kind: nodeKey ? "box" : "pan", key: nodeKey, p: p[0], x: cam.x, y: cam.y,
          off: nodeKey ? Object.assign({ dx: 0, dy: 0 }, v.offs[nodeKey]) : null };
      } else if (p.length >= 2) {
        base = { kind: "pinch", d: Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1,
          m: { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 }, s: cam.s, x: cam.x, y: cam.y };
      } else base = null;
    }
    view.addEventListener("pointerdown", function (e) {
      if (e.button != null && e.button > 0) return;
      if (e.pointerType === "mouse") pts.clear();       // one mouse: a press always starts afresh
      if (!pts.size) moved = false;
      stage.classList.add("mm-touched");
      pts.set(e.pointerId, local(e));
      world.classList.remove("mm-anim");
      const box = e.target.closest && e.target.closest(".mm-n");
      const k = box && box.getAttribute("data-key");
      rebase(pts.size === 1 && k && k !== "0" ? k : null);
    });
    // move / up are followed on the window: a drag that ends outside the map must still end
    const onMove = function (e) {
      if (!view.isConnected) return detach();
      if (!pts.has(e.pointerId) || !base) return;
      pts.set(e.pointerId, local(e));
      const p = Array.from(pts.values());
      if (base.kind !== "pinch" && p.length === 1) {
        const dx = p[0].x - base.p.x, dy = p[0].y - base.p.y;
        if (!moved && Math.hypot(dx, dy) < 8) return;
        moved = true;
        if (base.kind === "box") {
          v.offs[base.key] = { dx: base.off.dx + dx / cam.s, dy: base.off.dy + dy / cam.s };
          redraw();
        } else { cam.x = base.x + dx; cam.y = base.y + dy; apply(false); }
      } else if (base.kind === "pinch" && p.length >= 2) {
        moved = true;
        const d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1;
        const mid = { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 };
        const s = clamp(base.s * d / base.d, MIN_S, MAX_S);
        const wx = (base.m.x - base.x) / base.s, wy = (base.m.y - base.y) / base.s;
        cam.s = s; cam.x = mid.x - wx * s; cam.y = mid.y - wy * s;
        apply(false);
      }
    };
    const up = function (e) {
      if (!view.isConnected) return detach();
      if (!pts.delete(e.pointerId)) return;
      if (base && base.kind === "box" && moved) save(md, v);
      rebase(null);
    };
    function detach() {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    }
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    view.addEventListener("click", function (e) {
      if (moved) return;
      const box = e.target.closest(".mm-n");
      if (box) tap(box.getAttribute("data-key"), !!e.target.closest(".mm-fold"));
      else unselect();                            // a tap on the empty background closes the card
    });
    // the map moves by the camera only: a focused box (Tab) must not scroll the clipped frame and shift every box
    view.addEventListener("scroll", function () { if (view.scrollLeft || view.scrollTop) { view.scrollLeft = 0; view.scrollTop = 0; } });
    view.addEventListener("focusin", function (e) {
      const box = e.target.closest && e.target.closest(".mm-n");
      const n = box && pos[box.getAttribute("data-key")];
      if (!n) return;
      const sx = n.cx * cam.s + cam.x, sy = n.cy * cam.s + cam.y;
      if (sx < 40 || sy < 40 || sx > W() - 40 || sy > H() - 40) centerOn(n.cx, n.cy, cam.s, true);   // bring it into view
    });
    view.addEventListener("wheel", function (e) {
      e.preventDefault();
      const p = local(e);
      zoomAt(p.x, p.y, Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)));
    }, { passive: false });
    view.addEventListener("keydown", function (e) {
      const step = 60, k = e.key;
      if (e.target !== view) return;
      if (k === "ArrowLeft") cam.x += step; else if (k === "ArrowRight") cam.x -= step;
      else if (k === "ArrowUp") cam.y += step; else if (k === "ArrowDown") cam.y -= step;
      else if (k === "+" || k === "=") return zoomAt(W() / 2, H() / 2, 1.25);
      else if (k === "-") return zoomAt(W() / 2, H() / 2, 0.8);
      else if (k === "Escape") return unselect();
      else return;
      e.preventDefault();
      apply(false);
    });
    stage.querySelectorAll("[data-zoom]").forEach(function (b) {
      b.onclick = function () {
        const z = b.getAttribute("data-zoom");
        if (z === "fit") fit(true);
        else zoomAt(W() / 2, H() / 2, z === "in" ? 1.3 : 1 / 1.3);
      };
    });
    stage.querySelectorAll("[data-tree]").forEach(function (b) {
      b.onclick = function () {
        const z = b.getAttribute("data-tree");
        if (z === "open") M.parentKeys(md.m.root).forEach(function (k) { v.open.add(k); });
        else if (z === "fold") v.open = new Set(["0"]);
        else v.offs = {};
        save(md, v);
        relayout("0");
        if (v.sel && !pos[v.sel]) unselect();
        fit(true);
      };
    });
    if (v.sel && pos[v.sel]) select(v.sel, false);
  }

  // ---- the card under the map: explanation, links, parent / children, lesson ----
  function sheet(md, v, stage, key, goTo, close, fold) {
    const box = stage.querySelector(".mm-sheet");
    const info = md.byKey[key];
    const n = info.node;
    const chip = function (k, prefix) {
      const x = md.byKey[k].node;
      const hidden = isHidden(v, md.byKey[k]);
      return h("button.mm-chip.mm-b" + (md.byKey[k].branch % 8), { type: "button", onclick: function () { goTo(k); } },
        (prefix || "") + (x.icon ? x.icon + " " : "") + (hidden ? "？" : plain(x)));
    };
    const rels = md.links.filter(function (l) { return l.ka === key || l.kb === key; }).map(function (l) {
      const rel = say(l.en, l.vi);
      const out = l.ka === key;
      return h("li.mm-rel", out
        ? [h("span.mm-me-t", plain(n)), h("em", " " + rel + " ➜ "), chip(l.kb)]
        : [chip(l.ka), h("em", " " + rel + " ➜ "), h("span.mm-me-t", plain(n))]);
    });
    const p = parentKey(key);
    const kids = (n.n || []).map(function (c, i) { return key + "." + i; });
    const sec = secOf(md, key);
    const u = MQ.unit(md.m.unit);
    const maps = M.all();
    const idx = maps.indexOf(md.m);
    const navBtn = function (j, txt) {
      return maps[j] ? h("button.btn.ghost.small", { onclick: function () { MQ.ui.go("mindmap", { id: maps[j].unit }); } }, txt) : null;
    };
    box.textContent = "";
    box.hidden = false;
    box.className = "mm-sheet" + (info.depth ? " mm-b" + (info.branch % 8) : "");
    box.appendChild(h("div.mm-sh-head", [
      n.icon ? h("span.mm-sh-icon", { "aria-hidden": "true" }, n.icon) : null,
      bi("h2.mm-sh-title", n.en, n.vi),
      h("button.btn.ghost.small.mm-sh-x", { type: "button", "aria-label": t("ui.close"), onclick: close }, "✕")
    ]));
    if (n.note) box.appendChild(bi("p.mm-note", n.note.en, n.note.vi));
    if (rels.length) box.appendChild(h("div.mm-sh-sec", [h("p.tiny.muted", "🔗 " + t("mm.links")), h("ul.mm-rels", rels)]));
    const fam = [p ? chip(p, "↑ ") : null].concat(kids.map(function (k) { return chip(k); }));
    if (fam.some(Boolean)) box.appendChild(h("div.mm-chips", fam));
    const acts = [];
    if (fold) acts.push(h("button.btn.ghost.small", { type: "button", onclick: fold.toggle },
      fold.open ? "➖ " + t("mm.foldOne") : "➕ " + t("mm.openOne", { n: n.n.length })));
    if (sec) acts.push(h("button.btn.small", { onclick: function () {
      MQ.ui.go("learn", { id: md.m.unit, sec: sec, back: { route: "mindmap", id: md.m.unit } });
    } }, "📚 " + t("mm.lesson", { id: sec })));
    if (!info.depth) {
      acts.push(navBtn(idx - 1, "← " + t("mm.prev")));
      if (u) acts.push(h("button.btn.ghost.small", { onclick: function () { MQ.ui.go("unit", { id: u.id }); } }, "🏝️ " + t("mm.toUnit")));
      acts.push(navBtn(idx + 1, t("mm.next") + " →"));
    }
    if (acts.some(Boolean)) box.appendChild(h("div.mm-acts", acts));
  }

  // ---- 📋 outline: the same map as a list, with the explanations and links written out ----
  function outlineOf(md, v) {
    function item(n, key, depth) {
      const kids = n.n || [];
      const rels = md.links.filter(function (l) { return l.ka === key; }).map(function (l) {
        return h("span.mm-orel", "🔗 " + say(l.en, l.vi) + " ➜ " + plain(md.byKey[l.kb].node));
      });
      const sec = depth === 1 && n.sec;
      const head = h("span.mm-oline", [n.icon ? n.icon + " " : null, label(n),
        sec ? h("button.mm-osec", { onclick: function (e) {
          e.preventDefault();
          MQ.ui.go("learn", { id: md.m.unit, sec: n.sec, back: { route: "mindmap", id: md.m.unit } });
        } }, "📚 " + n.sec) : null]);
      const body = [n.note ? bi("p.mm-onote", n.note.en, n.note.vi) : null].concat(rels);
      if (!kids.length) return h("li", [head].concat(body));
      return h("li" + (depth === 1 ? ".mm-b" + (Number(key.split(".")[1]) % 8) : ""), [
        h("details", { open: depth === 1 || null }, [h("summary", [head])].concat(body,
          [h("ul", kids.map(function (c, i) { return item(c, key + "." + i, depth + 1); }))]))
      ]);
    }
    const root = md.m.root;
    return h("div.mm-owrap", [
      root.note ? bi("p.mm-onote", root.note.en, root.note.vi) : null,
      h("ul.mm-outline", (root.n || []).map(function (c, i) { return item(c, "0." + i, 1); }))
    ]);
  }

  MQ.ui.route("mindmap", function (p) {
    const m = M.find(p.id);
    const u = m && MQ.unit(m.unit);
    if (!m || !u) return h("section.mindmaps", [h("p.muted", t("mm.none"))]);
    const v = viewOf(m);
    const md = model(m);
    const title = unitTitle(u);
    const again = function () { MQ.ui.go("mindmap", { id: m.unit }); };
    const tool = function (txt, title, on, fn) {
      return h("button.btn.ghost.small" + (on ? ".on" : ""), { type: "button", title: title, "aria-pressed": String(!!on), onclick: fn }, txt);
    };
    const stage = h("section.mm-stage.mindmap." + MQ.strandOf(u).cls, [
      h("header.mm-bar", [
        h("button.btn.ghost.small.mm-back", { type: "button", "aria-label": t("mm.title"), onclick: function () { MQ.ui.go("mindmaps"); } }, "←"),
        h("div.mm-ttl", [h("span.tiny", "🧠 " + t("map.unit", { n: u.id })), h("strong", (u.emoji || "") + " " + title.main)]),
        v.outline ? null : tool("🙈", t("mm.recall.how"), v.recall, function () { v.recall = !v.recall; v.shown = new Set(); v.sel = null; again(); }),
        MQ.visual ? MQ.visual.langButton(function () { v.cam = null; again(); }, ".btn.ghost.small.mm-lang") : null,
        tool(v.outline ? "🗺️" : "📋", v.outline ? t("mm.map") : t("mm.outline"), false, function () { v.outline = !v.outline; again(); })
      ]),
      v.outline ? outlineOf(md, v) : h("div.mm-view", { tabindex: "0", role: "region", "aria-label": t("mm.unit", { n: u.id }) }, [h("div.mm-world")]),
      v.outline ? null : h("div.mm-zoom", [
        h("button.btn.small", { type: "button", "data-zoom": "out", "aria-label": t("mm.zoomOut") }, "−"),
        h("button.btn.small", { type: "button", "data-zoom": "fit", "aria-label": t("mm.fit") }, "⤢"),
        h("button.btn.small", { type: "button", "data-zoom": "in", "aria-label": t("mm.zoomIn") }, "＋")
      ]),
      v.outline ? null : h("div.mm-tree", [
        h("button.btn.small", { type: "button", "data-tree": "open", title: t("mm.expand"), "aria-label": t("mm.expand") }, "⊕"),
        h("button.btn.small", { type: "button", "data-tree": "fold", title: t("mm.collapse"), "aria-label": t("mm.collapse") }, "⊖"),
        h("button.btn.small", { type: "button", "data-tree": "reset", title: t("mm.reset"), "aria-label": t("mm.reset") }, "↺")
      ]),
      v.outline ? null : h("p.mm-hint", v.recall ? t("mm.recall.how") : t("mm.how")),
      h("div.mm-sheet", { hidden: true, role: "dialog", "aria-live": "polite" })
    ]);
    if (!v.outline) {
      // measuring needs the screen in the page: draw right after the router attaches it, again once fonts are in
      setTimeout(function () {
        if (!stage.isConnected) return;
        const fontsLoading = document.fonts && document.fonts.status === "loading";
        build(md, v, stage);
        if (fontsLoading) document.fonts.ready.then(function () { if (stage.isConnected) build(md, v, stage); });
      }, 0);
    }
    return stage;
  });

  // ---- list of units ----
  MQ.ui.route("mindmaps", function () {
    const maps = M.all();
    return h("section.mindmaps", [
      h("button.btn.ghost.back", { onclick: function () { MQ.ui.go("map"); } }, "← " + t("hud.map")),
      h("h1", "🧠 " + t("mm.title")),
      h("p.muted", t("mm.intro")),
      maps.length ? h("div.mm-grid", maps.map(function (m, i) {
        const u = MQ.unit(m.unit);
        if (!u) return null;
        const title = unitTitle(u);
        return h("button.card.mm-tile." + MQ.strandOf(u).cls, { style: { "--i": i }, onclick: function () { MQ.ui.go("mindmap", { id: m.unit }); } }, [
          h("span.mm-tile-emoji", u.emoji || "🧠"),
          h("span.mm-tile-txt", [
            h("span.tiny", t("map.unit", { n: u.id }) + " · " + MQ.strandOf(u).name),
            h("strong", title.main), title.sub ? h("span.sub", title.sub) : null,
            h("span.tiny.muted", t("mm.nodes", { n: M.count(m.root), b: (m.root.n || []).length, l: M.links(m).length }))
          ])
        ]);
      })) : h("p.muted", t("mm.none"))
    ]);
  });

  // ---- entry points used by other screens ----
  MQ.mindmapCard = function () {
    if (!M.all().length) return null;
    return h("div.card.mm-entry", [
      h("h3", "🧠 " + t("mm.title")),
      h("p.tiny", t("mm.entry")),
      h("button.btn", { "data-act": "mindmaps", onclick: function () { MQ.ui.go("mindmaps"); } }, t("mm.go") + " ▸")
    ]);
  };
  /** small button to a unit's map, or null when it has none */
  MQ.mindmapButton = function (unit, cls) {
    if (!M.find(unit)) return null;
    return h("button.btn.ghost.small.mm-link" + (cls || ""), { onclick: function () { MQ.ui.go("mindmap", { id: unit }); } }, "🧠 " + t("mm.unit", { n: unit }));
  };
})();
