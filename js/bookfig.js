// 📖 Book figures brought to life. Each one redraws a figure of the Learner's Book (the same numbers, the same
// table, the same graph, the same page) and plays it step by step: the table fills in, the points are plotted,
// the line is drawn, the staircase climbs. The learner can step back and forth or let it play.
// Data: data/book<N>/figs/unitNN.js pushes { book, unit, sec, at, page, title, table?, graph?, steps } into
// window.GAME_BOOKFIGS (BOOKFIG_GUIDE.md). Pure parts (find, check) are node-testable.
window.MQ = window.MQ || {};

MQ.bookfig = (function () {
  const all = function () { return (typeof window !== "undefined" && window.GAME_BOOKFIGS) || []; };
  /** the figures that belong after key idea `at` of a lesson */
  function of(unit, sec, at) {
    return all().filter(function (f) { return String(f.book) === String(MQ.book) && Number(f.unit) === Number(unit) && f.sec === sec && f.at === at; });
  }

  /** every figure of a lesson, in the order of the book's pages */
  function ofSec(unit, sec) {
    return all().filter(function (f) { return String(f.book) === String(MQ.book) && Number(f.unit) === Number(unit) && f.sec === sec; })
      .sort(function (a, b) { return a.page - b.page || a.at - b.at; });
  }

  const OPS = ["cells", "point", "guide", "line", "seg", "stair", "note", "calc", "hops", "mark",
    "poly", "rect", "circle", "arc", "arrow", "curve", "reveal", "hl"];
  /** problems of one figure, as text (empty = fine). Points said to lie on a line are checked against it. */
  function check(f) {
    const out = [];
    const both = function (x, w) { if (!(x && typeof x.vi === "string" && x.vi.trim() && typeof x.en === "string" && x.en.trim())) out.push(w + " needs { vi, en }"); };
    both(f.title, "title");
    if (!(Number.isInteger(f.page) && f.page > 0)) out.push("page must be the book page number");
    if (!Array.isArray(f.steps) || !f.steps.length) { out.push("steps missing"); return out; }
    if (f.table && !(Array.isArray(f.table.x) && Array.isArray(f.table.y) && f.table.x.length === f.table.y.length)) out.push("table.x and table.y must have the same length");
    if (f.table && f.table.rule) f.table.x.forEach(function (x, i) { if (Math.abs(f.table.rule[0] * x + f.table.rule[1] - f.table.y[i]) > 1e-9) out.push("table: y for x = " + x + " does not follow the rule"); });
    const g = f.graph;
    if (g && !(g.x && g.y && g.x[0] < g.x[1] && g.y[0] < g.y[1])) out.push("graph needs x: [min, max], y: [min, max]");
    const gr = f.grid;
    if (gr && !(Array.isArray(gr.rows) && gr.rows.length && gr.rows.every(function (r) { return Array.isArray(r) && r.length === gr.rows[0].length; }))) out.push("grid.rows must be rows of equal length");
    const cellOk = function (c) { return gr && Array.isArray(gr.rows) && Array.isArray(c) && gr.rows[c[0]] && c[1] >= 0 && c[1] < gr.rows[c[0]].length; };
    if (gr && gr.hide && !gr.hide.every(cellOk)) out.push("grid.hide names a cell outside the grid");
    const DRAW = ["point", "guide", "mark", "line", "seg", "stair", "note", "poly", "rect", "circle", "arc", "arrow", "curve"];
    const inside = function (p, w) { if (g && !(p[0] >= g.x[0] && p[0] <= g.x[1] && p[1] >= g.y[0] && p[1] <= g.y[1])) out.push(w + " (" + p + ") is outside the grid"); };
    f.steps.forEach(function (s, n) {
      both(s.say, "step " + (n + 1) + ".say");
      (s.show || []).forEach(function (op) {
        const k = Object.keys(op)[0], v = op[k];
        if (OPS.indexOf(k) < 0) { out.push("step " + (n + 1) + ": unknown '" + k + "'"); return; }
        if (DRAW.indexOf(k) >= 0 && !g) { out.push("step " + (n + 1) + ": '" + k + "' needs a graph"); return; }
        if ((k === "reveal" || k === "hl") && !(Array.isArray(v) && v.every(cellOk))) out.push("step " + (n + 1) + ": '" + k + "' names a cell outside the grid");
        if (k === "poly" || k === "curve") { if (!(Array.isArray(v.pts) && v.pts.length >= 2)) out.push("step " + (n + 1) + ": '" + k + "' needs pts"); else v.pts.forEach(function (p) { inside(p, "step " + (n + 1) + " " + k); }); }
        if (k === "rect" || k === "arrow") { inside(v.from, "step " + (n + 1) + " " + k); inside(v.to, "step " + (n + 1) + " " + k); }
        if (k === "circle" || k === "arc" || k === "note") inside(v.at, "step " + (n + 1) + " " + k);
        if (k === "arc" && !(typeof v.from === "number" && typeof v.to === "number" && v.to > v.from)) out.push("step " + (n + 1) + ": arc needs from < to (degrees, anticlockwise)");
        if (k === "point" || k === "guide" || k === "mark") inside(v.at, "step " + (n + 1) + " " + k);
        if (k === "point" && v.on && Math.abs(v.on[0] * v.at[0] + v.on[1] - v.at[1]) > 1e-9) out.push("step " + (n + 1) + ": point (" + v.at + ") is not on y = " + v.on[0] + "x + " + v.on[1]);
        if (k === "cells" && !(f.table && v.every(function (i) { return i >= 0 && i < f.table.x.length; }))) out.push("step " + (n + 1) + ": cells outside the table");
        if (k === "seg") { inside(v.from, "step " + (n + 1) + " seg"); inside(v.to, "step " + (n + 1) + " seg"); }
      });
    });
    return out;
  }
  if (typeof document === "undefined") return { of: of, ofSec: ofSec, check: check, all: all, OPS: OPS };

  const h = function () { return MQ.ui.h.apply(null, arguments); };
  const t = function (k, v) { return MQ.t(k, v); };
  const NS = "http://www.w3.org/2000/svg";
  const el = function (name, attrs, text) {
    const e = document.createElementNS(NS, name);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (text != null) e.textContent = text;
    return e;
  };
  const say = function (p) { return MQ.i18n.pick(p.en, p.vi); };
  const INK = "#1f2a44", RED = "#d9483b", COLORS = { a: "#1f2a44", b: "#b4532f", c: "#2a8a8a", d: "#7a5cc7", e: "#2e8b57", f: "#d99a1e", g: "#3b82f6", h: "#8a94a6" };
  const minus = function (n) { return String(n).replace("-", "−"); };

  function mount(f) {
    const g = f.graph;
    const plain = !!(g && g.plain);                                  // no grid, no axes: a drawing, not a graph
    const W = 520, H = (g && g.h) || 420, L = plain ? 14 : 46, R = plain ? 14 : 18, T = plain ? 14 : 18, B = plain ? 14 : 40;
    let ux = 1, uy = 1, ox = L, oy = H - B;
    if (g) {
      ux = (W - L - R) / (g.x[1] - g.x[0]); uy = (H - T - B) / (g.y[1] - g.y[0]);
      if (g.equal) {                                                  // one unit is as long across as up (shapes, angles)
        const u = Math.min(ux, uy);
        ox = L + ((W - L - R) - u * (g.x[1] - g.x[0])) / 2; oy = H - B - ((H - T - B) - u * (g.y[1] - g.y[0])) / 2;
        ux = uy = u;
      }
    }
    const X = g ? function (x) { return ox + (x - g.x[0]) * ux; } : null;
    const Y = g ? function (y) { return oy - (y - g.y[0]) * uy; } : null;
    const layer = g ? el("g", { class: "bf-layer" }) : null;
    let svg = null;

    if (g) {
      svg = el("svg", { viewBox: "0 0 " + W + " " + H, class: "bf-svg", role: "img", "aria-label": say(f.title).main });
      if (!plain) {
      const PL = X(g.x[0]), PR = X(g.x[1]), PT = Y(g.y[1]), PB = Y(g.y[0]);
      svg.appendChild(el("rect", { x: PL, y: PT, width: PR - PL, height: PB - PT, fill: "#f5fbfd" }));
      const sx = g.xStep || 1, sy = g.yStep || 1, mx = g.xMinor || sx, my = g.yMinor || sy;
      for (let x = Math.ceil(g.x[0] / mx) * mx; x <= g.x[1] + 1e-9; x += mx) svg.appendChild(el("line", { x1: X(x), x2: X(x), y1: PT, y2: PB, stroke: "#bfe3ee", "stroke-width": Math.abs(x / sx - Math.round(x / sx)) < 1e-9 ? 1.1 : 0.5 }));
      for (let y = Math.ceil(g.y[0] / my) * my; y <= g.y[1] + 1e-9; y += my) svg.appendChild(el("line", { x1: PL, x2: PR, y1: Y(y), y2: Y(y), stroke: "#bfe3ee", "stroke-width": Math.abs(y / sy - Math.round(y / sy)) < 1e-9 ? 1.1 : 0.5 }));
      const ax = Math.max(g.x[0], Math.min(g.x[1], 0)), ay = Math.max(g.y[0], Math.min(g.y[1], 0));
      svg.appendChild(el("line", { x1: PL, x2: PR + 6, y1: Y(ay), y2: Y(ay), stroke: INK, "stroke-width": 1.6 }));
      svg.appendChild(el("line", { x1: X(ax), x2: X(ax), y1: PB, y2: PT - 6, stroke: INK, "stroke-width": 1.6 }));
      svg.appendChild(el("path", { d: "M" + (PR + 10) + " " + Y(ay) + " l-8 -4 v8 z", fill: INK }));
      svg.appendChild(el("path", { d: "M" + X(ax) + " " + (PT - 10) + " l-4 8 h8 z", fill: INK }));
      for (let x = Math.ceil(g.x[0] / sx) * sx; x <= g.x[1] + 1e-9; x += sx) if (Math.abs(x) > 1e-9) svg.appendChild(el("text", { x: X(x), y: Y(ay) + 15, class: "bf-tick", "text-anchor": "middle" }, minus(Math.round(x * 100) / 100)));
      for (let y = Math.ceil(g.y[0] / sy) * sy; y <= g.y[1] + 1e-9; y += sy) if (Math.abs(y) > 1e-9) svg.appendChild(el("text", { x: X(ax) - 6, y: Y(y) + 4, class: "bf-tick", "text-anchor": "end" }, minus(Math.round(y * 100) / 100)));
      svg.appendChild(el("text", { x: X(ax) - 6, y: Y(ay) + 15, class: "bf-tick", "text-anchor": "end" }, "0"));
      if (g.xName !== "") svg.appendChild(el("text", { x: PR + 2, y: Y(ay) - 8, class: "bf-axis", "text-anchor": "end" }, g.xName || "x"));
      if (g.yName !== "") svg.appendChild(el("text", { x: X(ax) + 8, y: PT - 2, class: "bf-axis" }, g.yName || "y"));
      if (g.xLabel) svg.appendChild(el("text", { x: (L + W - R) / 2, y: H - 6, class: "bf-axis", "text-anchor": "middle" }, say(g.xLabel).main));
      if (g.yLabel) svg.appendChild(el("text", { x: 12, y: (T + H - B) / 2, class: "bf-axis", "text-anchor": "middle", transform: "rotate(-90 12 " + (T + H - B) / 2 + ")" }, say(g.yLabel).main));
      }
      svg.appendChild(layer);
    }

    // ---- the book's table ----
    let cells = [], hopTop = null, hopBottom = null, tableEl = null;
    if (f.table) {
      const tb = f.table, given = tb.given || [];
      cells = tb.y.map(function (y, i) { return h("td.bf-cell" + (given.indexOf(i) >= 0 ? ".on" : ""), minus(y)); });
      hopTop = h("div.bf-hops", { hidden: true }); hopBottom = h("div.bf-hops", { hidden: true });
      tableEl = h("div.bf-tablewrap", [hopTop, h("table.bf-table", [
        h("tr", [h("th", tb.xName || "x")].concat(tb.x.map(function (x) { return h("td", minus(x)); }))),
        h("tr", [h("th", tb.yName || "y")].concat(cells))
      ]), hopBottom]);
    }
    let gcells = [], gridEl = null;
    if (f.grid) {
      const hid = (f.grid.hide || []).map(function (c) { return c[0] + "," + c[1]; });
      const head = f.grid.head == null ? 1 : f.grid.head;
      gcells = f.grid.rows.map(function (row, r) {
        return row.map(function (v, c) {
          const th = r < head || (f.grid.side && c === 0);
          return h((th ? "th" : "td") + (hid.indexOf(r + "," + c) >= 0 ? ".bf-cell" : ""), typeof v === "number" ? minus(v) : String(v));
        });
      });
      gridEl = h("div.bf-tablewrap", [h("table.bf-table.bf-grid", gcells.map(function (row) { return h("tr", row); }))]);
    }
    const calc = h("div.bf-calc");
    const caption = h("p.bf-say");
    const dots = h("span.bf-dots");
    let step = -1, timer = 0, playing = false, onStep = null, ghost = false;

    function clipLine(m, c, x1, x2) {
      let a = x1 == null ? g.x[0] : x1, b = x2 == null ? g.x[1] : x2;
      if (Math.abs(m) > 1e-9) {
        const xa = (g.y[0] - c) / m, xb = (g.y[1] - c) / m;
        a = Math.max(a, Math.min(xa, xb)); b = Math.min(b, Math.max(xa, xb));
      }
      return [[a, m * a + c], [b, m * b + c]];
    }
    function drawn(e) { if (!e.classList.contains("bf-draw")) e.classList.add("bf-in"); return e; }   // a stroke draws itself; the rest fades in
    function stroke(p1, p2, color, dash, width) {
      const len = Math.hypot(X(p2[0]) - X(p1[0]), Y(p2[1]) - Y(p1[1]));
      const ln = el("line", { x1: X(p1[0]), y1: Y(p1[1]), x2: X(p2[0]), y2: Y(p2[1]), stroke: color, "stroke-width": width || 2.2, "stroke-linecap": "round" });
      if (dash) ln.setAttribute("stroke-dasharray", "5 4"); else { ln.style.setProperty("--len", len); ln.classList.add("bf-draw"); }
      return ln;
    }
    function paint(c) { return COLORS[c] || c; }
    function label(x, y, text, color, anchor) { return drawn(el("text", { x: x, y: y, class: "bf-lab", fill: color || INK, "text-anchor": anchor || "start" }, text)); }

    function apply(op, into, tableOn) {
      const k = Object.keys(op)[0], v = op[k];
      if (k === "cells") { v.forEach(function (i) { tableOn.push(i); }); return; }
      if (k === "reveal") { v.forEach(function (c) { into.gridOn.push(c[0] + "," + c[1]); }); return; }
      if (k === "hl") { into.hl = into.hl.concat(v.map(function (c) { return c[0] + "," + c[1]; })); return; }
      if (k === "calc") { into.calc.push(v); return; }
      if (k === "hops") { into.hops = v; return; }
      if (!g) return;
      const col = COLORS[v.color] || v.color || INK, own = v.color != null;
      if (k === "point") {
        layer.appendChild(drawn(el("circle", { cx: X(v.at[0]), cy: Y(v.at[1]), r: 4.5, fill: col, class: "bf-pop" })));
        if (v.label) layer.appendChild(label(X(v.at[0]) + (v.left ? -8 : 8), Y(v.at[1]) + (v.below ? 16 : -8), v.label === true ? "(" + minus(v.at[0]) + ", " + minus(v.at[1]) + ")" : v.label, col, v.left ? "end" : "start"));
      } else if (k === "guide") {
        layer.appendChild(drawn(stroke([v.at[0], 0], v.at, RED, true, 1.6)));
        layer.appendChild(drawn(stroke([0, v.at[1]], v.at, RED, true, 1.6)));
      } else if (k === "line") {
        const p = clipLine(v.m, v.c, v.from, v.to);
        layer.appendChild(stroke(p[0], p[1], col, false, 2.4));
        if (v.label) { const lx = v.labelAt == null ? p[1][0] - (g.x[1] - g.x[0]) * 0.22 : v.labelAt; layer.appendChild(label(X(lx) + (v.m > 0 ? -8 : 8), Y(v.m * lx + v.c) - 9, v.label, col, v.m > 0 ? "end" : "start")); }
      } else if (k === "seg") {
        layer.appendChild(drawn(stroke(v.from, v.to, own ? col : RED, !!v.dash, v.width || 2)));
        if (v.label) layer.appendChild(label((X(v.from[0]) + X(v.to[0])) / 2 + 6, (Y(v.from[1]) + Y(v.to[1])) / 2 - 6, v.label, own ? col : RED));
      } else if (k === "stair") {
        for (let i = 0; i < v.n; i++) {
          const x0 = v.from[0] + i * v.run, y0 = v.from[1] + i * v.rise;
          layer.appendChild(drawn(stroke([x0, y0], [x0 + v.run, y0], RED, false, 1.8)));
          layer.appendChild(drawn(stroke([x0 + v.run, y0], [x0 + v.run, y0 + v.rise], RED, false, 1.8)));
          layer.appendChild(label(X(x0 + v.run / 2), Y(y0) + (v.rise < 0 ? -5 : 13), minus(v.run), RED, "middle"));
          layer.appendChild(label(X(x0 + v.run) + 5, Y(y0 + v.rise / 2) + 4, minus(v.rise), RED));
        }
      } else if (k === "mark") {
        layer.appendChild(drawn(el("circle", { cx: X(v.at[0]), cy: Y(v.at[1]), r: 8, fill: "none", stroke: RED, "stroke-width": 2.5, class: "bf-pop" })));
        if (v.label) layer.appendChild(label(X(v.at[0]) + (v.left ? -12 : 12), Y(v.at[1]) + (v.below ? 20 : -10), v.label, RED, v.left ? "end" : "start"));
      } else if (k === "note") {
        const tx = label(X(v.at[0]), Y(v.at[1]) + 4, v.text, col, v.anchor || "middle");
        if (v.big) tx.classList.add("bf-big");
        layer.appendChild(tx);
      } else if (k === "poly" || k === "curve") {
        const d = v.pts.map(function (p, i) { return (i ? "L" : "M") + X(p[0]) + " " + Y(p[1]); }).join(" ") + (k === "poly" && !v.open ? " Z" : "");
        const pth = el("path", { d: d, fill: v.fill ? paint(v.fill) : "none", "fill-opacity": v.fill ? (v.solid ? 0.9 : 0.22) : 0, stroke: col, "stroke-width": k === "curve" ? 2.4 : 2, "stroke-linejoin": "round", "stroke-linecap": "round" });
        if (v.dash) pth.setAttribute("stroke-dasharray", "5 4");
        if (k === "curve" && !v.dash) {
          let len = 0; for (let i = 1; i < v.pts.length; i++) len += Math.hypot(X(v.pts[i][0]) - X(v.pts[i - 1][0]), Y(v.pts[i][1]) - Y(v.pts[i - 1][1]));
          pth.style.setProperty("--len", len); pth.classList.add("bf-draw"); layer.appendChild(pth);
        } else layer.appendChild(drawn(pth));
        if (v.label) {
          const cx = v.pts.reduce(function (a, p) { return a + X(p[0]); }, 0) / v.pts.length, cy = v.pts.reduce(function (a, p) { return a + Y(p[1]); }, 0) / v.pts.length;
          layer.appendChild(label(cx, cy + 4, v.label, col, "middle"));
        }
      } else if (k === "rect") {
        const x0 = Math.min(X(v.from[0]), X(v.to[0])), y0 = Math.min(Y(v.from[1]), Y(v.to[1]));
        const w = Math.abs(X(v.to[0]) - X(v.from[0])), hh = Math.abs(Y(v.to[1]) - Y(v.from[1]));
        layer.appendChild(drawn(el("rect", { x: x0, y: y0, width: w, height: hh, fill: v.fill ? paint(v.fill) : "none", "fill-opacity": v.fill ? (v.solid ? 0.85 : 0.22) : 0, stroke: col, "stroke-width": 2 })));
        if (v.label) layer.appendChild(label(x0 + w / 2, v.above ? y0 - 6 : y0 + hh / 2 + 4, v.label, col, "middle"));
      } else if (k === "circle") {
        layer.appendChild(drawn(el("ellipse", { cx: X(v.at[0]), cy: Y(v.at[1]), rx: v.r * ux, ry: v.r * uy, fill: v.fill ? paint(v.fill) : "none", "fill-opacity": v.fill ? (v.solid ? 0.9 : 0.22) : 0, stroke: col, "stroke-width": v.solid ? 1 : 2 })));
        if (v.label) layer.appendChild(label(X(v.at[0]), Y(v.at[1]) + 4, v.label, col, "middle"));
      } else if (k === "arc") {
        // an angle mark (r in pixels) or, with units: true, a sector of a circle of radius r (pie charts)
        const cx = X(v.at[0]), cy = Y(v.at[1]), rx = v.units ? v.r * ux : (v.r || 24), ry = v.units ? v.r * uy : (v.r || 24);
        const rad = function (a) { return a * Math.PI / 180; };
        const p1 = [cx + rx * Math.cos(rad(v.from)), cy - ry * Math.sin(rad(v.from))], p2 = [cx + rx * Math.cos(rad(v.to)), cy - ry * Math.sin(rad(v.to))];
        const big = v.to - v.from > 180 ? 1 : 0, full = v.to - v.from >= 360;
        let shape;
        if (full) shape = el("ellipse", { cx: cx, cy: cy, rx: rx, ry: ry });
        else if (!v.fill && Math.abs(v.to - v.from - 90) < 1e-9 && !v.units) {      // a right angle is drawn as a little square
          const q = rx * 0.7, a = rad(v.from), b = rad(v.to);
          shape = el("path", { d: "M" + (cx + q * Math.cos(a)) + " " + (cy - q * Math.sin(a)) + " L" + (cx + q * (Math.cos(a) + Math.cos(b))) + " " + (cy - q * (Math.sin(a) + Math.sin(b))) + " L" + (cx + q * Math.cos(b)) + " " + (cy - q * Math.sin(b)) });
        } else shape = el("path", { d: (v.fill ? "M" + cx + " " + cy + " L" : "M") + p1[0] + " " + p1[1] + " A" + rx + " " + ry + " 0 " + big + " 0 " + p2[0] + " " + p2[1] + (v.fill ? " Z" : "") });
        const ac = !own && !v.fill ? RED : col;
        shape.setAttribute("fill", v.fill ? paint(v.fill) : "none"); shape.setAttribute("fill-opacity", v.fill ? 0.3 : 0);
        shape.setAttribute("stroke", ac); shape.setAttribute("stroke-width", 2);
        layer.appendChild(drawn(shape));
        if (v.label) {
          const mid = rad((v.from + v.to) / 2), k2 = v.fill ? 0.62 : 1, off = v.fill ? 0 : 14;
          layer.appendChild(label(cx + (rx * k2 + off) * Math.cos(mid), cy - (ry * k2 + off) * Math.sin(mid) + 4, v.label, ac, "middle"));
        }
      } else if (k === "arrow") {
        const x1 = X(v.from[0]), y1 = Y(v.from[1]), x2 = X(v.to[0]), y2 = Y(v.to[1]), a = Math.atan2(y2 - y1, x2 - x1);
        const ac = own ? col : RED;
        let shaft;
        if (v.bend) {                                                  // a hop: curved above (bend > 0) or below the straight way
          const mx = (x1 + x2) / 2 + Math.sin(a) * v.bend, my = (y1 + y2) / 2 - Math.cos(a) * v.bend;
          shaft = el("path", { d: "M" + x1 + " " + y1 + " Q" + mx + " " + my + " " + x2 + " " + y2, fill: "none", stroke: ac, "stroke-width": 2 });
          const a2 = Math.atan2(y2 - my, x2 - mx);
          layer.appendChild(drawn(shaft));
          layer.appendChild(drawn(el("path", { d: "M" + x2 + " " + y2 + " L" + (x2 - 9 * Math.cos(a2 - 0.42)) + " " + (y2 - 9 * Math.sin(a2 - 0.42)) + " L" + (x2 - 9 * Math.cos(a2 + 0.42)) + " " + (y2 - 9 * Math.sin(a2 + 0.42)) + " Z", fill: ac })));
          if (v.label) layer.appendChild(label((x1 + x2) / 2 + Math.sin(a) * v.bend * 0.5, (y1 + y2) / 2 - Math.cos(a) * v.bend * 0.5 + (v.bend > 0 ? -6 : 16), v.label, ac, "middle"));
        } else {
          layer.appendChild(stroke(v.from, v.to, ac, !!v.dash, 2));
          layer.appendChild(drawn(el("path", { d: "M" + x2 + " " + y2 + " L" + (x2 - 9 * Math.cos(a - 0.42)) + " " + (y2 - 9 * Math.sin(a - 0.42)) + " L" + (x2 - 9 * Math.cos(a + 0.42)) + " " + (y2 - 9 * Math.sin(a + 0.42)) + " Z", fill: ac })));
          if (v.label) layer.appendChild(label((x1 + x2) / 2 + 8 * Math.sin(a), (y1 + y2) / 2 - 8 * Math.cos(a) - 2, v.label, ac, "middle"));
        }
      }
    }

    /** draws everything up to step n; only the newest step animates */
    function show(n) {
      step = Math.max(0, Math.min(f.steps.length - 1, n));
      if (layer) layer.textContent = "";
      const tableOn = (f.table && f.table.given || []).slice(), state = { calc: [], hops: null, gridOn: [], hl: [] };
      f.steps.forEach(function (s, i) {
        if (i > step) return;
        const before = layer ? layer.childNodes.length : 0;
        state.hops = null;                                         // hops, like the working, belong to their own step
        if (i === step) { state.calc = []; state.hl = []; }       // the working and highlights shown are those of the current step
        else state.hl = [];
        (s.show || []).forEach(function (op) { apply(op, state, tableOn); });
        if (layer) for (let k = before; k < layer.childNodes.length; k++) {
          if (i < step) layer.childNodes[k].classList.add("bf-old");
          else layer.childNodes[k].style.animationDelay = Math.min((k - before) * 0.12, 1.4) + "s";      // the newest step appears piece by piece
        }
      });
      // ghost mode (a mind-map board pointing at ONE part): what the later steps draw stays faintly in the picture,
      // so the part is seen in its place in the whole thing
      if (ghost && layer) f.steps.forEach(function (s, i) {
        if (i <= step) return;
        const before = layer.childNodes.length, st = { calc: [], hops: null, gridOn: [], hl: [] };
        (s.show || []).forEach(function (op) { apply(op, st, []); });
        for (let k = before; k < layer.childNodes.length; k++) layer.childNodes[k].classList.add("bf-ghost");
      });
      cells.forEach(function (c, i) { const on = tableOn.indexOf(i) >= 0; if (on && !c.classList.contains("on")) MQ.fx.pop(c, "jump"); c.classList.toggle("on", on); });
      gcells.forEach(function (row, r) { row.forEach(function (c, ci) {
        const key = r + "," + ci;
        if (c.classList.contains("bf-cell")) { const on = state.gridOn.indexOf(key) >= 0; if (on && !c.classList.contains("on")) MQ.fx.pop(c, "jump"); c.classList.toggle("on", on); }
        c.classList.toggle("bf-hl", state.hl.indexOf(key) >= 0);
      }); });
      if (hopTop) {
        const hp = state.hops;
        [hopTop, hopBottom].forEach(function (row, r) {
          row.hidden = !hp; row.textContent = "";
          if (hp) for (let i = 0; i < f.table.x.length - 1; i++) row.appendChild(h("span.bf-hop", (r ? "⤻ " : "⤼ ") + (r ? hp.bottom : hp.top)));
          if (hp) placeHops(row);
        });
      }
      calc.textContent = "";
      state.calc.forEach(function (line) { calc.appendChild(h("div.bf-calcline", line)); });
      calc.hidden = !state.calc.length;
      const s = say(f.steps[step].say);
      caption.textContent = "";
      caption.appendChild(h("span", s.main));
      if (s.sub) caption.appendChild(h("span.sub", s.sub));
      dots.textContent = f.steps.map(function (x, i) { return i <= step ? "●" : "○"; }).join(" ");
      prev.disabled = step === 0;
      next.disabled = step === f.steps.length - 1;
      if (onStep) onStep(step);
    }
    function placeHops(row) {
      const put = function () {
        const tbl = tableEl.querySelector("table");
        Array.prototype.forEach.call(row.children, function (sp, i) { sp.style.left = (tbl.offsetLeft + cells[i + 1].offsetLeft) + "px"; });
      };
      put(); requestAnimationFrame(put);
    }
    function stop() { playing = false; clearInterval(timer); play.textContent = "▶ " + t("bookfig.play"); }
    function start() {
      card.classList.add("bf-asked");                     // the learner asked to watch it being drawn: it moves even with "reduce motion"
      if (step >= f.steps.length - 1) show(0); else show(step + 1);
      playing = true;
      play.textContent = "⏸ " + t("bookfig.pause");
      timer = setInterval(function () {
        if (!card.isConnected || step >= f.steps.length - 1) { stop(); return; }
        show(step + 1);
      }, 2600);
    }
    const prev = h("button.btn.ghost.small", { "data-act": "bf-prev", "aria-label": t("bookfig.prev"), onclick: function () { stop(); show(step - 1); } }, "◀");
    const next = h("button.btn.ghost.small", { "data-act": "bf-next", "aria-label": t("bookfig.next"), onclick: function () { stop(); show(step + 1); } }, "▶");
    const play = h("button.btn.small", { "data-act": "bf-play", onclick: function () { if (playing) stop(); else start(); } }, "▶ " + t("bookfig.play"));
    const title = say(f.title);
    const card = h("section.card.bookfig", { "data-fig": f.unit + "/" + f.sec + "/" + f.at }, [
      h("div.bf-head", [
        h("h4", ["📖 ", title.main]),
        h("span.learn-src.bf-page", { title: t("learn.src.title") }, "📘 " + t("learn.src", { p: f.page }))
      ]),
      title.sub ? h("p.tiny.bf-sub", title.sub) : null,
      h("div.bf-body" + (g && (tableEl || gridEl) ? ".both" : ""), [(tableEl || gridEl) ? h("div.bf-side", [tableEl, gridEl, calc]) : (g ? null : calc), g ? h("div.bf-pic", [svg, (tableEl || gridEl) ? null : calc]) : null]),
      caption,
      h("div.bf-ctl", [prev, play, next, dots])
    ]);
    show(0);
    card.bfShow = function (n) { stop(); show(n); };
    card.bfOnStep = function (fn) { onStep = fn; };
    card.bfGhost = function (on) { ghost = !!on; show(step); };       // … and follows the figure when the learner steps it   // another screen (a mind-map board) points at a step
    return card;
  }

  return { of: of, ofSec: ofSec, check: check, all: all, mount: mount, OPS: OPS };
})();

if (typeof module !== "undefined") module.exports = MQ.bookfig;
