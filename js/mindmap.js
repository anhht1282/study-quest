// 🧠 Concept maps: data access and a radial layout (pure, node-testable). Screen: js/view-mindmap.js.
// Data: data/book<N>/mindmap/unitNN.js pushes { book, unit, root, links? } into window.GAME_MINDMAP (MINDMAP_GUIDE.md).
// A node is { vi, en, icon?, id?, note?: {vi, en}, sec?, n?: [children] }; its key is its path: "0", "0.2", "0.2.1".
// A link joins two nodes of different branches by id: { a, b, vi, en } (a short relation word, "a → b").
window.MQ = window.MQ || {};

MQ.mindmap = (function () {
  /** @returns {object[]} maps of the book, by unit */
  function all(book) {
    const b = book || MQ.book;
    return (window.GAME_MINDMAP || []).filter(function (m) { return m && m.book === b && m.root; })
      .slice().sort(function (x, y) { return x.unit - y.unit; });
  }
  function find(unit, book) {
    return all(book).find(function (m) { return m.unit === Number(unit); }) || null;
  }

  /** Visits every node depth-first: fn(node, depth, path[]) */
  function walk(root, fn) {
    (function go(n, depth, p) {
      fn(n, depth, p);
      (n.n || []).forEach(function (c, i) { go(c, depth + 1, p.concat([i])); });
    })(root, 0, [0]);
  }
  function count(root) { let c = 0; walk(root, function () { c++; }); return c; }
  /** id → key of every node that has an id */
  function idKeys(root) {
    const out = {};
    walk(root, function (n, d, p) { if (n.id) out[n.id] = p.join("."); });
    return out;
  }
  /** links of a map with their node keys: [{ a, b, ka, kb, vi, en }] (links to unknown ids are dropped) */
  function links(m) {
    const ids = idKeys(m.root);
    return (m.links || []).filter(function (l) { return ids[l.a] && ids[l.b]; })
      .map(function (l) { return { a: l.a, b: l.b, ka: ids[l.a], kb: ids[l.b], vi: l.vi, en: l.en }; });
  }
  function clampN(x, a, b) { return Math.max(a, Math.min(b, x)); }

  // Where a line from the centre of a w×h box towards (tx, ty) leaves the box (+ gap).
  function clip(cx, cy, w, h, tx, ty, gap) {
    const dx = tx - cx, dy = ty - cy;
    const k = Math.min(dx ? (w / 2 + gap) / Math.abs(dx) : Infinity, dy ? (h / 2 + gap) / Math.abs(dy) : Infinity, 1);
    return { x: cx + dx * k, y: cy + dy * k };
  }

  // Pushes overlapping boxes apart (the root stays), pulling each a little back to its place on the circle at first.
  function relax(items, margin) {
    for (let it = 0; it < 1500; it++) {
      let hit = false;
      const pull = it < 120 ? 0.04 : 0;
      for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
          const a = items[i], b = items[j];
          const dx = b.cx - a.cx, dy = b.cy - a.cy;
          const ox = (a.w + b.w) / 2 + margin - Math.abs(dx);
          const oy = (a.h + b.h) / 2 + margin - Math.abs(dy);
          if (ox <= 0 || oy <= 0) continue;
          hit = true;
          const share = a.depth === 0 ? [0, 1] : [0.5, 0.5];
          if (ox / (a.w + b.w) < oy / (a.h + b.h)) {
            const s = dx >= 0 ? 1 : -1;
            a.cx -= s * ox * share[0]; b.cx += s * ox * share[1];
          } else {
            const s = dy >= 0 ? 1 : -1;
            a.cy -= s * oy * share[0]; b.cy += s * oy * share[1];
          }
        }
      }
      if (pull) items.forEach(function (n) { if (n.depth) { n.cx += (n.tx - n.cx) * pull; n.cy += (n.ty - n.cy) * pull; } });
      if (!hit && !pull) return;
    }
  }

  /**
   * Radial concept-map layout of the OPEN part of the tree: the root at (0, 0), one sector per first-level branch (as
   * wide as its number of visible leaves), deeper nodes on wider circles, then overlaps pushed apart.
   * @param {object} root
   * @param {{size(node, depth): {w, h}, isOpen?(node, key, depth): boolean, aspect?: number, leafArc?: number, margin?: number}} o
   * @returns {{nodes: object[]}} nodes: { node, key, depth, w, h, cx, cy (centre), branch, parent, hasKids, open }
   */
  function place(root, o) {
    const isOpen = o.isOpen || function () { return true; };
    const items = [];
    const by = {};
    let maxDepth = 0;
    (function go(n, key, d, parent, branch) {
      const s = o.size(n, d);
      const hasKids = !!(n.n && n.n.length);
      const open = hasKids && !!isOpen(n, key, d);
      const it = { node: n, key: key, depth: d, w: s.w, h: s.h, branch: branch, parent: parent, hasKids: hasKids, open: open, kids: [] };
      items.push(it);
      by[key] = it;
      maxDepth = Math.max(maxDepth, d);
      if (open) n.n.forEach(function (c, i) { it.kids.push(key + "." + i); go(c, key + "." + i, d + 1, key, d ? branch : i); });
    })(root, "0", 0, null, -1);
    const wt = {};
    (function w(k) { const it = by[k]; wt[k] = it.kids.length ? it.kids.reduce(function (s, c) { return s + w(c); }, 0) : 1; return wt[k]; })("0");
    const leaves = wt["0"];
    const TAU = Math.PI * 2, ARC = o.leafArc || 92;
    // first-level sectors: as wide as their visible leaves, but an open branch keeps to its side of the root
    // (≤ ~160°) and a folded one keeps a little room (≥ ~29°); left-over angle becomes even gaps between branches
    const kids0 = by["0"].kids;
    const n1 = Math.max(1, kids0.length);
    const MIN = Math.min(TAU / n1, TAU * 0.08), MAX = Math.max(TAU / n1, Math.PI * 0.9);
    let spans = kids0.map(function (k) { return clampN(wt[k] / leaves * TAU, MIN, MAX); });
    const sum = spans.reduce(function (s, x) { return s + x; }, 0);
    if (sum > TAU) spans = spans.map(function (x) { return x * TAU / sum; });
    const gap = Math.max(0, TAU - spans.reduce(function (s, x) { return s + x; }, 0)) / n1;
    // the outer circle grows until the leaves of the most crowded sector fit
    const need = kids0.reduce(function (r, k, i) { return Math.max(r, wt[k] * ARC / spans[i]); }, 0);
    const rOut = Math.max(maxDepth > 1 ? 320 : 210, leaves * ARC / TAU, need);
    const r1 = maxDepth > 1 ? Math.max(190, rOut * 0.42) : rOut;
    // o.leadGap: extra length for every level below the branches, so a relation word fits on each line
    const LG = o.leadGap || 0;
    const radius = function (d) {
      if (d === 0) return 0;
      return (maxDepth <= 1 ? r1 : r1 + (rOut - r1) * (d - 1) / (maxDepth - 1)) + Math.max(0, d - 1) * LG;
    };
    // a tall screen gets a tall map: the circles become ellipses (o.aspect = height / width of the screen)
    const tall = clampN((o.aspect || 1) - 1, 0, 1);
    const sx = 1 - 0.3 * tall, sy = 1 + 0.45 * tall;
    function put(k, a0, a1) {
      const it = by[k], a = (a0 + a1) / 2, r = radius(it.depth);
      it.tx = it.cx = r * Math.cos(a) * sx;
      it.ty = it.cy = r * Math.sin(a) * sy;
      let at = a0;
      it.kids.forEach(function (c) {
        const span = (a1 - a0) * wt[c] / wt[k];
        put(c, at, at + span);
        at += span;
      });
    }
    // the root at the centre, then each branch in its own sector, the first one at the top
    by["0"].tx = by["0"].cx = 0;
    by["0"].ty = by["0"].cy = 0;
    let at0 = -Math.PI / 2 - (spans[0] || 0) / 2;
    kids0.forEach(function (k, i) { put(k, at0, at0 + spans[i]); at0 += spans[i] + gap; });
    relax(items, o.margin == null ? 12 : o.margin);
    return { nodes: items.map(function (n) {
      return { node: n.node, key: n.key, depth: n.depth, w: n.w, h: n.h, cx: n.cx, cy: n.cy, branch: n.branch, parent: n.parent,
        hasKids: n.hasKids, open: n.open };
    }) };
  }

  /**
   * Final positions from a placed map: each node moved by its own offset plus its ancestors' (a dragged box takes its
   * branch with it), the branch curves, the link arrows (only between visible nodes) and the bounds.
   * @param {{nodes: object[]}} P from place()
   * @param {{offset?(key): ({dx, dy}|null), links?: object[]}} o
   * @returns {{nodes, edges, links, minX, minY, maxX, maxY, width, height}}
   *   nodes add x, y (top-left); edges { key, branch, depth, x1, y1, cx, cy, x2, y2 };
   *   links { ka, kb, x1, y1, cx, cy, x2, y2, lx, ly, vi, en }
   */
  function arrange(P, o) {
    const off = o.offset || function () { return null; };
    const pos = {};
    const nodes = P.nodes.map(function (n) {
      let dx = 0, dy = 0;
      for (let k = n.key; k; k = k.lastIndexOf(".") < 0 ? null : k.slice(0, k.lastIndexOf("."))) {
        const d = off(k);
        if (d) { dx += d.dx || 0; dy += d.dy || 0; }
      }
      const cx = n.cx + dx, cy = n.cy + dy;
      const out = Object.assign({}, n, { cx: cx, cy: cy, x: cx - n.w / 2, y: cy - n.h / 2 });
      pos[n.key] = out;
      return out;
    });
    const r0 = pos["0"];
    const edges = nodes.filter(function (n) { return n.parent != null; }).map(function (n) {
      const p = pos[n.parent];
      // the curve leaves the parent outwards (away from the root), then bends to the child: branches fan out like a tree
      const ux = p.cx - r0.cx, uy = p.cy - r0.cy, ul = Math.hypot(ux, uy);
      const dist = Math.hypot(n.cx - p.cx, n.cy - p.cy);
      const c = p.depth === 0 || !ul ? { x: (p.cx + n.cx) / 2, y: (p.cy + n.cy) / 2 }
        : { x: p.cx + ux / ul * dist * 0.5, y: p.cy + uy / ul * dist * 0.5 };
      // the visible part of the line, box edge to box edge: the relation word ("carries", "made of", "≠") runs along it
      const s0 = clip(p.cx, p.cy, p.w, p.h, c.x, c.y, 4), e0 = clip(n.cx, n.cy, n.w, n.h, c.x, c.y, 4);
      return { key: n.key, branch: n.branch, depth: n.depth, x1: p.cx, y1: p.cy, cx: c.x, cy: c.y, x2: n.cx, y2: n.cy,
        lead: n.node.lead || null, vx1: s0.x, vy1: s0.y, vx2: e0.x, vy2: e0.y,
        lx: 0.25 * s0.x + 0.5 * c.x + 0.25 * e0.x, ly: 0.25 * s0.y + 0.5 * c.y + 0.25 * e0.y };
    });
    const lks = (o.links || []).filter(function (l) { return pos[l.ka] && pos[l.kb]; }).map(function (l) {
      const A = pos[l.ka], B = pos[l.kb];
      const mx = (A.cx + B.cx) / 2, my = (A.cy + B.cy) / 2;
      const len = Math.hypot(B.cx - A.cx, B.cy - A.cy) || 1;
      let px = -(B.cy - A.cy) / len, py = (B.cx - A.cx) / len;
      if ((mx - r0.cx) * px + (my - r0.cy) * py < 0) { px = -px; py = -py; }   // bend away from the middle
      const bend = Math.min(140, len * 0.22);
      const c = { x: mx + px * bend, y: my + py * bend };
      const s = clip(A.cx, A.cy, A.w, A.h, c.x, c.y, 2), e = clip(B.cx, B.cy, B.w, B.h, c.x, c.y, 6);
      return { ka: l.ka, kb: l.kb, vi: l.vi, en: l.en, x1: s.x, y1: s.y, cx: c.x, cy: c.y, x2: e.x, y2: e.y,
        lx: 0.25 * s.x + 0.5 * c.x + 0.25 * e.x, ly: 0.25 * s.y + 0.5 * c.y + 0.25 * e.y };
    });
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    nodes.forEach(function (n) {
      minX = Math.min(minX, n.x); maxX = Math.max(maxX, n.x + n.w);
      minY = Math.min(minY, n.y); maxY = Math.max(maxY, n.y + n.h);
    });
    lks.forEach(function (l) {
      minX = Math.min(minX, l.cx); maxX = Math.max(maxX, l.cx); minY = Math.min(minY, l.cy); maxY = Math.max(maxY, l.cy);
    });
    return { nodes: nodes, edges: edges, links: lks, minX: minX, minY: minY, maxX: maxX, maxY: maxY, width: maxX - minX, height: maxY - minY };
  }

  /** place() then arrange() */
  function layout(root, o) { return arrange(place(root, o), o); }

  /** keys of every node that has children (to open all) */
  function parentKeys(root) {
    const out = [];
    walk(root, function (n, d, p) { if (n.n && n.n.length) out.push(p.join(".")); });
    return out;
  }

  return { all: all, find: find, walk: walk, count: count, idKeys: idKeys, links: links, parentKeys: parentKeys,
    place: place, arrange: arrange, layout: layout };

})();

if (typeof module !== "undefined") module.exports = MQ.mindmap;
