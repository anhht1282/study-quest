// 🧠 Concept maps: data access and a two-wing tree layout (pure, node-testable). Screen: js/view-mindmap.js.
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
  const r2 = function (x) { return Math.round(x * 10) / 10; };

  // Where a line from the centre of a w×h box towards (tx, ty) leaves the box (+ gap).
  function clip(cx, cy, w, h, tx, ty, gap) {
    const dx = tx - cx, dy = ty - cy;
    const k = Math.min(dx ? (w / 2 + gap) / Math.abs(dx) : Infinity, dy ? (h / 2 + gap) / Math.abs(dy) : Infinity, 1);
    return { x: cx + dx * k, y: cy + dy * k };
  }

  /**
   * Tree layout of the OPEN part of the map, the way mind-map tools draw it: the root at (0, 0), the first-level
   * branches shared between a right wing and a left wing (read clockwise: down the right, then up the left), every
   * deeper level one column further out, brothers stacked under each other. Each branch owns a horizontal band as tall
   * as its visible leaves, so boxes never overlap and every label stays level. A tall screen (o.aspect ≥ 1.15) gets ONE
   * wing, to the right: it reads like an outline and needs half the width.
   * @param {object} root
   * @param {{size(node, depth): {w, h}, isOpen?(node, key, depth): boolean, aspect?: number,
   *          lead?(node, depth): number, gap?: number, rowGap?: number}} o
   *   lead: the width the relation word on the line to this node needs (0 = none); the column gap grows to hold it
   * @returns {{nodes: object[]}} nodes: { node, key, depth, w, h, cx, cy (centre), branch, parent, hasKids, open, side }
   *   side: 1 right wing, -1 left wing, 0 the root
   */
  function place(root, o) {
    const isOpen = o.isOpen || function () { return true; };
    const leadW = o.lead || function () { return 0; };
    const GAP = o.gap || 46, ROW = o.rowGap == null ? 10 : o.rowGap;
    const items = [];
    const by = {};
    (function go(n, key, d, parent, branch) {
      const s = o.size(n, d);
      const hasKids = !!(n.n && n.n.length);
      const open = hasKids && !!isOpen(n, key, d);
      const it = { node: n, key: key, depth: d, w: s.w, h: s.h, branch: branch, parent: parent, hasKids: hasKids, open: open, kids: [], side: 0, cx: 0, cy: 0 };
      items.push(it);
      by[key] = it;
      if (open) n.n.forEach(function (c, i) { it.kids.push(key + "." + i); go(c, key + "." + i, d + 1, key, d ? branch : i); });
    })(root, "0", 0, null, -1);
    // rows between brothers: the first-level branches breathe, the small boxes sit close
    const rowGap = function (d) { return d === 0 ? ROW * 2.6 : d === 1 ? ROW * 1.4 : ROW; };
    const band = {};
    (function hgt(k) {
      const it = by[k];
      if (k !== "0" && it.kids.length) {
        const g = rowGap(it.depth);
        band[k] = Math.max(it.h, it.kids.reduce(function (s, c) { return s + hgt(c); }, 0) + g * (it.kids.length - 1));
      } else {
        it.kids.forEach(hgt);
        band[k] = it.h;
      }
      return band[k];
    })("0");
    // which branches go right: the split that makes the two wings nearly as tall as each other
    const kids0 = by["0"].kids;
    let nRight = kids0.length;
    if ((o.aspect || 1) < 1.15 && kids0.length > 1) {
      // by the size of the WHOLE branch, open or folded: a branch never changes wing when another one opens
      const leaves = function (n) { return n.n && n.n.length ? n.n.reduce(function (s, c) { return s + leaves(c); }, 0) : 1; };
      const wt = kids0.map(function (k) { return leaves(by[k].node); });
      const total = wt.reduce(function (s, x) { return s + x; }, 0);
      let best = Infinity, run = 0;
      kids0.forEach(function (k, i) {
        run += wt[i];
        const diff = Math.abs(total - 2 * run);
        if (i < kids0.length - 1 && diff < best) { best = diff; nRight = i + 1; }
      });
    }
    function put(k, side, top) {
      const it = by[k], p = by[it.parent];
      const lead = Math.max.apply(null, p.kids.map(function (c) { return leadW(by[c].node, by[c].depth) || 0; }));
      const gap = (p.depth === 0 ? GAP * 1.5 : GAP) + lead;
      it.side = side;
      it.cx = p.cx + side * (p.w / 2 + gap + it.w / 2);
      it.cy = top + band[k] / 2;
      const g = rowGap(it.depth);
      const need = it.kids.reduce(function (s, c) { return s + band[c]; }, 0) + g * Math.max(0, it.kids.length - 1);
      let at = top + (band[k] - need) / 2;
      it.kids.forEach(function (c) { put(c, side, at); at += band[c] + g; });
    }
    function wing(keys, side) {
      const g = rowGap(0);
      const need = keys.reduce(function (s, k) { return s + band[k]; }, 0) + g * Math.max(0, keys.length - 1);
      let at = -need / 2;
      keys.forEach(function (k) { put(k, side, at); at += band[k] + g; });
    }
    wing(kids0.slice(0, nRight), 1);
    wing(kids0.slice(nRight).reverse(), -1);
    return { nodes: items.map(function (n) {
      return { node: n.node, key: n.key, depth: n.depth, w: n.w, h: n.h, cx: n.cx, cy: n.cy, branch: n.branch, parent: n.parent,
        hasKids: n.hasKids, open: n.open, side: n.side };
    }) };
  }

  /**
   * Final positions from a placed map: each node moved by its own offset plus its ancestors' (a dragged box takes its
   * branch with it), the branch curves, the link arrows (only between visible nodes) and the bounds.
   * @param {{nodes: object[]}} P from place()
   * @param {{offset?(key): ({dx, dy}|null), links?: object[]}} o
   * @returns {{nodes, edges, links, minX, minY, maxX, maxY, width, height}}
   *   nodes add x, y (top-left); edges { key, branch, depth, side, x1, y1 (parent's side), ex (end of the bend), x2, y2 (child's side), d (svg path), lx, ly };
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
      // side to side: the line leaves the parent's outer edge, bends within a short reach, then runs level into the
      // child. The level part is where the relation word ("carries", "made of", "≠") sits, so words never pile up.
      const side = n.side || (n.cx >= p.cx ? 1 : -1);
      const x1 = p.cx + side * p.w / 2, y1 = p.cy, x2 = n.cx - side * n.w / 2, y2 = n.cy;
      const span = (x2 - x1) * side;                       // > 0 unless the learner dragged the box past its parent
      const reach = Math.max(10, Math.min(38, span * 0.55));
      const ex = x1 + side * reach;
      const d = "M" + r2(x1) + "," + r2(y1) + " C" + r2(x1 + side * reach * 0.6) + "," + r2(y1) + " " + r2(ex - side * reach * 0.6) + "," + r2(y2) +
        " " + r2(ex) + "," + r2(y2) + " L" + r2(x2) + "," + r2(y2);
      return { key: n.key, branch: n.branch, depth: n.depth, side: side, x1: x1, y1: y1, ex: ex, x2: x2, y2: y2, d: d,
        lead: n.node.lead || null, lx: (ex + x2) / 2, ly: y2 };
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
