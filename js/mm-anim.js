// 🎬 Moving pictures for one idea of a mind-map board: a small scene that keeps running while it is on the screen.
// The motion is what the picture teaches (particles that vibrate, a current that flows), so — like the simulations —
// it also runs with "reduce motion"; ⏸ stops it. A scene is plain data: { kind, cap: {en, vi}, … } (MINDMAP_GUIDE.md
// "Moving pictures"). check(spec) lists what is wrong with a spec (pure: the unit tests use it).
window.MQ = window.MQ || {};

MQ.mmAnim = (function () {
  const W = 360, H = 200;
  const STATES = ["solid", "liquid", "gas", "none"];
  const SIGNS = {
    gas: { icon: "💨", en: "gas given off", vi: "có khí thoát ra" }, heat: { icon: "🔥", en: "gets hot", vi: "nóng lên" },
    cold: { icon: "❄️", en: "gets cold", vi: "lạnh đi" }, light: { icon: "✨", en: "gives out light", vi: "phát sáng" },
    colour: { icon: "🎨", en: "colour change", vi: "đổi màu" }, sound: { icon: "🔊", en: "sound", vi: "có tiếng" }
  };
  const PH = ["#e53935", "#f4511e", "#fb8c00", "#ffb300", "#fdd835", "#c0ca33", "#7cb342", "#43a047", "#26a69a", "#29b6f6", "#1e88e5", "#3949ab", "#5e35b1", "#6a1b9a", "#4a148c"];
  const WORDS = { on: { en: "Current flows", vi: "Có dòng điện" }, off: { en: "No current", vi: "Không có dòng điện" } };

  // ---------- the rules of a spec ----------
  const isL = function (o) { return !!o && typeof o.en === "string" && typeof o.vi === "string" && o.en.length > 0 && o.vi.length > 0; };
  const isNum = function (x) { return typeof x === "number" && isFinite(x); };
  function check(a) {
    const e = [];
    const need = function (ok, msg) { if (!ok) e.push(msg); };
    if (!a || !RULE[a.kind]) return ["unknown kind '" + (a && a.kind) + "'"];
    need(isL(a.cap), "cap {en, vi}");
    // a list of labelled things: lo–hi of them, names short enough to fit under a picture
    const list = function (xs, lo, hi, what, max, more) {
      need(Array.isArray(xs) && xs.length >= lo && xs.length <= hi, what + ": " + lo + "–" + hi + " items");
      (Array.isArray(xs) ? xs : []).forEach(function (x, i) {
        const at = what + "[" + i + "]";
        if (!isL(x)) { need(false, at + " {en, vi}"); return; }
        need(x.en.length <= max && x.vi.length <= max, at + " name ≤ " + max + " chars");
        if (x.icon != null) need(typeof x.icon === "string" && x.icon.length <= 8, at + " icon is one emoji");
        if (more) more(x, at);
      });
    };
    RULE[a.kind](a, need, list);
    return e;
  }
  const RULE = {
    particles: function (a, need, list) {
      list(a.boxes, 1, 3, "boxes", 22, function (b, at) {
        need(STATES.indexOf(b.state) >= 0, at + " state: " + STATES.join(" / "));
        if (b.to != null) need(STATES.indexOf(b.to) >= 0 && b.to !== b.state, at + " to: another state");
        if (b.then != null) need(isL(b.then) && b.to != null, at + " then {en, vi} needs `to`");
        if (b.atoms != null) need(/^[ABC]{1,3}(\+[ABC]{1,3}){0,2}$/.test(b.atoms), at + " atoms like \"A\", \"AB\", \"A+B\", \"AA+B\"");
      });
    },
    chain: function (a, need, list) {
      list(a.items, 2, 5, "items", 24);
      if (a.arrows != null) list(a.arrows, (a.items || []).length - 1, (a.items || []).length - 1, "arrows", 14);
    },
    cycle: function (a, need, list) {
      list(a.items, 3, 6, "items", 22);
      if (a.arrows != null) list(a.arrows, (a.items || []).length, (a.items || []).length, "arrows", 14);
    },
    orbit: function (a, need, list) {
      need(isL(a.center), "center {icon, en, vi}");
      list(a.bodies, 1, 4, "bodies", 16, function (b, at) {
        need(isNum(b.r) && b.r > 0 && b.r <= 1, at + " r in (0, 1]");
        need(isNum(b.period) && b.period >= 2 && b.period <= 60, at + " period 2–60 s");
        if (b.moon != null) need(isL(b.moon), at + " moon {icon, en, vi}");
      });
    },
    wave: function (a, need, list) {
      list(a.rows, 1, 2, "rows", 30, function (r, at) {
        need(isNum(r.amp) && r.amp > 0 && r.amp <= 1, at + " amp in (0, 1]");
        need(isNum(r.freq) && r.freq >= 1 && r.freq <= 8, at + " freq 1–8");
      });
    },
    gauge: function (a, need, list) {
      if (a.scale != null) need(a.scale === "ph", "scale: \"ph\"");
      const lo = a.scale === "ph" ? 0 : a.min, hi = a.scale === "ph" ? 14 : a.max;
      need(isNum(lo) && isNum(hi) && lo < hi, "min < max (or scale: \"ph\")");
      if (a.unit != null) need(typeof a.unit === "string" && a.unit.length <= 6, "unit ≤ 6 chars");
      if (a.bands != null) (Array.isArray(a.bands) ? a.bands : [null]).forEach(function (b, i) {
        need(!!b && isNum(b.to) && /^#[0-9a-f]{6}$/i.test(b.color), "bands[" + i + "] {to, color: \"#rrggbb\"}");
      });
      list(a.stops, 2, 6, "stops", 30, function (s, at) { need(isNum(s.at) && s.at >= lo && s.at <= hi, at + " at inside the scale"); });
    },
    react: function (a, need, list) {
      list(a.in, 1, 3, "in", 20);
      list(a.out, 1, 3, "out", 20);
      if (a.arrow != null) need(isL(a.arrow) && a.arrow.en.length <= 14 && a.arrow.vi.length <= 14, "arrow {en, vi} ≤ 14 chars");
      if (a.signs != null) need(Array.isArray(a.signs) && a.signs.length <= 3 && a.signs.every(function (s) { return !!SIGNS[s]; }), "signs: up to 3 of " + Object.keys(SIGNS).join(" / "));
    },
    zoom: function (a, need, list) { list(a.levels, 2, 6, "levels", 18); },
    grow: function (a, need) {
      need(typeof a.icon === "string" && a.icon.length <= 8, "icon is one emoji");
      need(isNum(a.start) && a.start >= 1 && a.start <= 4, "start 1–4");
      need(isNum(a.factor) && a.factor >= 1.5 && a.factor <= 4, "factor 1.5–4");
      need(isNum(a.steps) && a.steps >= 2 && a.steps <= 6, "steps 2–6");
      need(isL(a.every) && a.every.en.length <= 26, "every {en, vi} (\"every 20 minutes\")");
      need(isL(a.unit) && a.unit.en.length <= 16, "unit {en, vi} (\"bacteria\")");
    },
    circuit: function (a, need) {
      if (a.cells != null) need([1, 2, 3].indexOf(a.cells) >= 0, "cells 1–3");
      if (a.lamps != null) need([0, 1, 2, 3].indexOf(a.lamps) >= 0, "lamps 0–3");
      if (a.sw != null) need(["auto", "closed", "open", "none"].indexOf(a.sw) >= 0, "sw: auto / closed / open / none");
      if (a.part != null) need(isL(a.part) && a.part.en.length <= 18, "part {icon, en, vi}");
      if (a.gap != null) need(isL(a.gap) && typeof a.gap.conducts === "boolean" && a.gap.en.length <= 18, "gap {icon, en, vi, conducts: true/false}");
    },
    bars: function (a, need, list) {
      if (a.unit != null) need(typeof a.unit === "string" && a.unit.length <= 6, "unit ≤ 6 chars");
      list(a.bars, 2, 6, "bars", 18, function (b, at) { need(isNum(b.value) && b.value >= 0, at + " value ≥ 0"); });
      need((Array.isArray(a.bars) ? a.bars : []).some(function (b) { return b && b.value > 0; }), "one bar above 0");
    },
    sort: function (a, need, list) {
      list(a.bins, 2, 3, "bins", 20);
      const nb = (a.bins || []).length;
      list(a.items, 3, 9, "items", 18, function (x, at) {
        need(typeof x.icon === "string", at + " icon");
        need(Number.isInteger(x.bin) && x.bin >= 0 && x.bin < nb, at + " bin: index of its bin");
      });
    }
  };
  if (typeof document === "undefined") return { check: check, KINDS: Object.keys(RULE) };

  // ---------- drawing ----------
  const NS = "http://www.w3.org/2000/svg";
  function S(tag, at, kids) {
    const el = document.createElementNS(NS, tag);
    for (const k in at) if (at[k] != null) el.setAttribute(k, at[k]);
    (kids || []).forEach(function (c) { if (c) el.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return el;
  }
  const txt = function (x, y, s, cls, size, anchor) {
    return S("text", { x: x, y: y, class: "ma-t " + (cls || ""), "font-size": size || 11, "text-anchor": anchor || "middle" }, [String(s)]);
  };
  // a name on at most two lines
  function lab(x, y, s, max, cls, size) {
    s = String(s); max = max || 13;
    if (s.length <= max || s.indexOf(" ") < 0) return txt(x, y, s, cls, size);
    let cut = -1;
    for (let i = 0; i < s.length; i++) if (s[i] === " " && (cut < 0 || Math.abs(i - s.length / 2) < Math.abs(cut - s.length / 2))) cut = i;
    const el = S("text", { x: x, y: y, class: "ma-t " + (cls || ""), "font-size": size || 11, "text-anchor": "middle" });
    el.appendChild(S("tspan", { x: x, dy: 0 }, [s.slice(0, cut)]));
    el.appendChild(S("tspan", { x: x, dy: (size || 11) + 1 }, [s.slice(cut + 1)]));
    return el;
  }
  const emo = function (x, y, s, size) {
    return S("text", { x: x, y: y, class: "ma-e", "font-size": size || 26, "text-anchor": "middle", "dominant-baseline": "central" }, [s]);
  };
  const put = function (el, x, y, sc) {
    el.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")" + (sc != null ? " scale(" + sc.toFixed(3) + ")" : ""));
  };
  const ease = function (u) { return u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u); };
  const tri = function (u) { u = ((u % 2) + 2) % 2; return u < 1 ? u : 2 - u; };       // 0 → 1 → 0
  const mix = function (a, b, f) { return a + (b - a) * f; };
  function arrow(x1, y1, x2, y2) {
    const d = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    const bx = x2 - ux * 7, by = y2 - uy * 7;
    return S("g", {}, [
      S("line", { x1: x1, y1: y1, x2: bx, y2: by, class: "ma-line" }),
      S("polygon", { points: [x2, y2, bx - uy * 4, by + ux * 4, bx + uy * 4, by - ux * 4].map(function (v) { return v.toFixed(1); }).join(" "), class: "ma-head" })
    ]);
  }
  const num = function (x) { return String(Math.round(x * 100) / 100); };

  const DRAW = {
    // boxes of particles: fixed rows that vibrate, a pool that slides, a gas that flies; a state can turn into another
    particles: function (svg, a, say) {
      const n = a.boxes.length, bw = Math.min(118, (W - 16) / n - 14), bh = 112, top = 24, gap = (W - n * bw) / (n + 1), N = 12;
      const floor = top + bh;
      svg.maH = a.heat || a.boxes.some(function (b) { return b.heat; }) ? 192 : 174;
      function pos(state, k, t, x0, ceil, m, half) {
        if (state === "solid") {
          return [x0 + bw / 2 + ((k % 4) - 1.5) * 13 + 1.4 * Math.sin(t * 13 + k * 1.7), floor - 9 - Math.floor(k / 4) * 13 + 1.4 * Math.cos(t * 11 + k * 2.3)];
        }
        if (state === "liquid") {
          const row = k % 3, col = Math.floor(k / 3);
          return [x0 + 12 + (col + (row % 2) * 0.5) * ((bw - 30) / 3.5) + 7 * Math.sin(t * 0.9 + k * 2.1), floor - 9 - row * 11 + 2.5 * Math.sin(t * 1.4 + k)];
        }
        let lo = x0 + 7, wd = bw - 14;                    // gas (and the empty "none")
        if (m < 1) { const hw = bw / 2 - 10, l2 = half ? x0 + bw / 2 + 3 : x0 + 7; lo = mix(l2, lo, m); wd = mix(hw, wd, m); }
        return [lo + tri(k * 0.37 + t * 0.33 * (0.7 + (k % 5) * 0.16)) * wd, ceil + 7 + tri(k * 0.61 + t * 0.27 * (0.8 + (k % 3) * 0.2)) * (floor - ceil - 14)];
      }
      const boxes = a.boxes.map(function (b, i) {
        const x0 = gap + i * (bw + gap), g = S("g");
        svg.appendChild(g);
        g.appendChild(S("rect", { x: x0, y: top, width: bw, height: bh, rx: 8, class: "ma-box" }));
        const kinds = String(b.atoms || (b.mix ? "A+B" : "A")).split("+"), dots = [];
        for (let k = 0; k < N; k++) {
          const kind = kinds[k % kinds.length], d = S("g");
          kind.split("").forEach(function (ch, j) {
            d.appendChild(S("circle", { cx: (j - (kind.length - 1) / 2) * 7, cy: 0, r: 4.6, class: "ma-p ma-p" + (ch === "A" ? 1 : ch === "B" ? 2 : 3) }));
          });
          g.appendChild(d); dots.push({ el: d, half: k % kinds.length });
        }
        const lid = a.squeeze ? S("rect", { x: x0 + 2, y: top, width: bw - 4, height: 7, rx: 2, class: "ma-lid" }) : null;
        if (lid) g.appendChild(lid);
        const l1 = lab(x0 + bw / 2, floor + 16, say(b), 16, "ma-strong"), l2 = b.then ? lab(x0 + bw / 2, floor + 16, say(b.then), 16, "ma-strong") : null;
        g.appendChild(l1); if (l2) g.appendChild(l2);
        if (a.heat || b.heat) g.appendChild(emo(x0 + bw / 2, floor + 42, "🔥", 15));
        return { b: b, x0: x0, dots: dots, lid: lid, l1: l1, l2: l2 };
      });
      return function (t) {
        boxes.forEach(function (B) {
          const b = B.b, sp = (a.heat || b.heat) ? 2.3 : 1;
          const f = b.to ? ease((tri(t / 4.5) - 0.3) / 0.4) : 0;
          let ceil = top;
          if (B.lid) {
            const gas = b.state === "gas" || b.state === "none", s0 = gas ? top : floor - 60, s1 = gas ? top + bh * 0.55 : floor - 50;
            ceil = mix(s0, s1, ease((tri(t / 3) - 0.15) / 0.6));
            B.lid.setAttribute("y", ceil.toFixed(1)); ceil += 7;
          }
          const m = b.mix ? ease(Math.min(1, (t % 11) / 7)) : 1;
          const now = f < 0.5 ? b.state : b.to;
          B.dots.forEach(function (d, k) {
            const p = pos(b.state, k, t * sp, B.x0, ceil, m, d.half), q = b.to ? pos(b.to, k, t * sp, B.x0, ceil, m, d.half) : p;
            put(d.el, mix(p[0], q[0], f), mix(p[1], q[1], f));
            d.el.style.opacity = now === "none" ? 0 : 1;
          });
          if (B.l2) { B.l1.style.display = f < 0.5 ? "" : "none"; B.l2.style.display = f < 0.5 ? "none" : ""; }
        });
      };
    },

    // things in a row; something travels from each to the next
    chain: function (svg, a, say) {
      const n = a.items.length, cw = (W - 12) / n, y = 80, r = Math.min(27, cw / 2 - 9);
      const xs = a.items.map(function (it, i) { return 6 + cw * (i + 0.5); });
      svg.maH = 150;
      for (let i = 0; i < n - 1; i++) {
        svg.appendChild(arrow(xs[i] + r + 3, y, xs[i + 1] - r - 3, y));
        if (a.arrows) svg.appendChild(lab((xs[i] + xs[i + 1]) / 2, y - r - 14, say(a.arrows[i]), 9, "ma-soft", 9.5));
      }
      const nodes = a.items.map(function (it, i) {
        const g = S("g", {}, [S("circle", { r: r, class: "ma-node" }), emo(0, 1, it.icon || "•", r * 1.05)]);
        put(g, xs[i], y, 1); svg.appendChild(g);
        svg.appendChild(lab(xs[i], y + r + 17, say(it), Math.max(8, Math.floor(cw / 6.4)), "ma-strong"));
        return g;
      });
      const tok = emo(0, 0, a.token || "🔹", 15); svg.appendChild(tok);
      const seg = 1.5, total = (n - 1) * seg + 1.2;
      return function (t) {
        const tt = t % total, k = Math.min(n - 2, Math.floor(tt / seg)), u = ease(Math.min(1, (tt - k * seg) / (seg * 0.8)));
        put(tok, mix(xs[k] + r * 0.2, xs[k + 1] - r * 0.2, u), y - r - 2 + 0 * u);
        tok.style.opacity = tt > (n - 1) * seg + 0.5 ? 0 : 1;
        nodes.forEach(function (g, i) {
          const hit = i === 0 ? (tt < 0.35 ? 1 - tt / 0.35 : 0) : Math.max(0, 1 - Math.abs(tt - i * seg + seg * 0.2) / 0.4);
          put(g, xs[i], y, 1 + 0.16 * hit);
          g.classList.toggle("on", tt >= i * seg - seg * 0.25);
        });
      };
    },

    // things round a loop; something keeps going round
    cycle: function (svg, a, say) {
      const n = a.items.length, cx = W / 2, cy = 101, rx = 122, ry = 50, r = 20;
      svg.maH = 204;
      const pts = a.items.map(function (it, i) { const an = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + rx * Math.cos(an), cy + ry * Math.sin(an)]; });
      const ends = pts.map(function (p, i) {
        const q = pts[(i + 1) % n], d = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / d, uy = (q[1] - p[1]) / d;
        return [p[0] + ux * (r + 3), p[1] + uy * (r + 3), q[0] - ux * (r + 3), q[1] - uy * (r + 3)];
      });
      ends.forEach(function (e, i) {
        svg.appendChild(arrow(e[0], e[1], e[2], e[3]));
        if (a.arrows) {
          const mx = (e[0] + e[2]) / 2, my = (e[1] + e[3]) / 2;
          svg.appendChild(lab(mix(mx, cx, 0.3), mix(my, cy, 0.3) + 3, say(a.arrows[i]), 10, "ma-soft", 9.5));
        }
      });
      const nodes = a.items.map(function (it, i) {
        const p = pts[i], g = S("g", {}, [S("circle", { r: r, class: "ma-node" }), emo(0, 1, it.icon || "•", 20)]);
        put(g, p[0], p[1], 1); svg.appendChild(g);
        const up = p[1] < cy - 6;
        const two = say(it).length > 13 && say(it).indexOf(" ") >= 0;
        svg.appendChild(lab(p[0], up ? p[1] - r - (two ? 17 : 6) : p[1] + r + 13, say(it), 13, "ma-strong"));
        return g;
      });
      const tok = emo(0, 0, a.token || "🔹", 15); svg.appendChild(tok);
      const seg = 1.6;
      return function (t) {
        const tt = t % (n * seg), k = Math.floor(tt / seg), u = ease((tt - k * seg) / (seg * 0.85)), e = ends[k];
        put(tok, mix(e[0], e[2], u), mix(e[1], e[3], u) - 9);
        nodes.forEach(function (g, i) {
          const d = (tt - i * seg + n * seg) % (n * seg), hit = Math.max(0, 1 - Math.min(d, n * seg - d) / 0.4);
          put(g, pts[i][0], pts[i][1], 1 + 0.18 * hit);
        });
      };
    },

    // bodies going round a centre (seen at a slant)
    orbit: function (svg, a, say) {
      const cx = W / 2, cy = 96;
      const bodies = a.bodies.map(function (b, i) {
        const rx = 44 + b.r * 112, ry = rx * 0.5;
        svg.appendChild(S("ellipse", { cx: cx, cy: cy, rx: rx, ry: ry, class: "ma-orbit" }));
        return { b: b, rx: rx, ry: ry, ph: i * 2.1 };
      });
      svg.appendChild(emo(cx, cy, a.center.icon || "☀️", 34));
      svg.appendChild(lab(cx, cy + 34, say(a.center), 14, "ma-strong"));
      bodies.forEach(function (B) {
        B.pull = a.pull ? S("line", { class: "ma-pull" }) : null;
        if (B.pull) svg.appendChild(B.pull);
        B.g = S("g", {}, [emo(0, 0, B.b.icon || "🌍", 20), txt(0, 22, say(B.b), "ma-strong", 10)]);
        svg.appendChild(B.g);
        if (B.b.moon) { B.moon = emo(0, 0, B.b.moon.icon || "🌙", 11); svg.appendChild(B.moon); }
      });
      return function (t) {
        bodies.forEach(function (B) {
          const an = B.ph + 2 * Math.PI * t / B.b.period, x = cx + B.rx * Math.cos(an), y = cy + B.ry * Math.sin(an);
          put(B.g, x, y);
          if (B.pull) {
            const d = Math.hypot(cx - x, cy - y) || 1, ux = (cx - x) / d, uy = (cy - y) / d, pulse = 16 + 5 * Math.sin(t * 4);
            B.pull.setAttribute("x1", (x + ux * 13).toFixed(1)); B.pull.setAttribute("y1", (y + uy * 13).toFixed(1));
            B.pull.setAttribute("x2", (x + ux * (13 + pulse)).toFixed(1)); B.pull.setAttribute("y2", (y + uy * (13 + pulse)).toFixed(1));
          }
          if (B.moon) put(B.moon, x + 19 * Math.cos(t * 3.2), y + 10 * Math.sin(t * 3.2));
        });
      };
    },

    // a sound wave: height = loudness, how close the peaks are = pitch
    wave: function (svg, a, say) {
      const n = a.rows.length, x0 = 46, x1 = 352, maxA = n === 1 ? 34 : 24;
      svg.maH = n === 2 ? 180 : a.particles ? 176 : 148;
      const rows = a.rows.map(function (r, i) {
        const y = n === 1 ? (a.particles ? 76 : 100) : 62 + i * 84;
        svg.appendChild(S("line", { x1: x0, y1: y, x2: x1, y2: y, class: "ma-axis" }));
        svg.appendChild(emo(22, y, "🔊", 10 + 12 * r.amp));
        svg.appendChild(txt(x0, y - maxA - 7, say(r), "ma-strong", 11, "start"));
        const p = S("path", { class: "ma-wave" }); svg.appendChild(p);
        return { r: r, y: y, p: p };
      });
      const dots = [];
      if (a.particles) for (let i = 0; i < 46; i++) { const d = S("circle", { r: 2.6, cy: 160, class: "ma-p ma-p1" }); svg.appendChild(d); dots.push(d); }
      return function (t) {
        rows.forEach(function (R) {
          let d = "";
          for (let x = x0; x <= x1; x += 3) d += (x === x0 ? "M" : "L") + x + " " + (R.y - maxA * R.r.amp * Math.sin(2 * Math.PI * (R.r.freq * (x - x0) / (x1 - x0) - t * 0.9))).toFixed(1);
          R.p.setAttribute("d", d);
        });
        const r = a.rows[0];
        dots.forEach(function (d, i) {
          const x = x0 + (x1 - x0) * i / 45;
          d.setAttribute("cx", (x + 7 * r.amp * Math.cos(2 * Math.PI * (r.freq * (x - x0) / (x1 - x0) - t * 0.9))).toFixed(1));
        });
      };
    },

    // a scale with a pointer that visits each stop
    gauge: function (svg, a, say) {
      const ph = a.scale === "ph", lo = ph ? 0 : a.min, hi = ph ? 14 : a.max, x0 = 28, x1 = 332, y = 118, hgt = 18;
      const X = function (v) { return x0 + (x1 - x0) * (v - lo) / (hi - lo); };
      svg.maH = 162;
      if (ph) {
        const cw = (x1 - x0) / 15;
        PH.forEach(function (c, i) {
          svg.appendChild(S("rect", { x: x0 + i * cw, y: y, width: cw + 0.5, height: hgt, fill: c }));
          svg.appendChild(txt(x0 + (i + 0.5) * cw, y + hgt + 13, i, "ma-soft", 9.5));
        });
      } else {
        let from = lo;
        (a.bands || []).forEach(function (b) { svg.appendChild(S("rect", { x: X(from), y: y, width: Math.max(0, X(Math.min(hi, b.to)) - X(from)), height: hgt, fill: b.color })); from = b.to; });
        svg.appendChild(S("rect", { x: x0, y: y, width: x1 - x0, height: hgt, rx: 4, class: "ma-scale" }));
        svg.appendChild(txt(x0, y + hgt + 13, num(lo) + (a.unit || ""), "ma-soft", 9.5));
        svg.appendChild(txt(x1, y + hgt + 13, num(hi) + (a.unit || ""), "ma-soft", 9.5));
      }
      const Xp = ph ? function (v) { return x0 + (x1 - x0) * (v + 0.5) / 15; } : X;
      a.stops.forEach(function (s) { svg.appendChild(S("line", { x1: Xp(s.at), y1: y - 3, x2: Xp(s.at), y2: y + hgt + 3, class: "ma-tick" })); });
      const ptr = S("g", {}, [S("polygon", { points: "0,0 -7,-11 7,-11", class: "ma-ptr" })]);
      const ico = emo(0, -32, "", 24), name = txt(W / 2, 28, "", "ma-strong", 13), val = txt(0, -50, "", "ma-strong", 11);
      ptr.appendChild(ico); ptr.appendChild(val); svg.appendChild(ptr); svg.appendChild(name);
      const dwell = 2.3, move = 0.8, per = dwell + move, n = a.stops.length;
      let shown = -1;
      return function (t) {
        const tt = t % (n * per), k = Math.floor(tt / per), u = ease((tt - k * per - dwell) / move), s = a.stops[k], nx = a.stops[(k + 1) % n];
        put(ptr, mix(Xp(s.at), Xp(nx.at), u), y - 2);
        const cur = u > 0.5 ? (k + 1) % n : k;
        if (cur !== shown) {
          shown = cur;
          const c = a.stops[cur];
          ico.textContent = c.icon || ""; name.textContent = say(c);
          val.textContent = (ph ? "pH " : "") + num(c.at) + (a.unit || "");
        }
      };
    },

    // reactants → products, with the signs that something new was made
    react: function (svg, a, say) {
      const y = 62, side = function (list, xa, xb) {
        const n = list.length, cw = (xb - xa) / n;
        return list.map(function (it, i) {
          const x = xa + cw * (i + 0.5), e = emo(x, y, it.icon || "⚪", 26);
          svg.appendChild(e);
          svg.appendChild(lab(x, y + 34, say(it), Math.max(8, Math.floor(cw / 6.3)), "ma-strong"));
          if (i) svg.appendChild(txt(xa + cw * i, y + 5, "+", "ma-strong", 15));
          return { x: x, e: e, it: it };
        });
      };
      const ins = side(a.in, 4, 148), outs = side(a.out, 212, 356);
      svg.maH = (a.signs || []).length ? 186 : 124;
      svg.appendChild(arrow(154, y, 206, y));
      if (a.arrow) svg.appendChild(txt(180, y + 16, say(a.arrow), "ma-soft", 9.5));
      const flash = S("circle", { cx: 180, cy: y, r: 6, class: "ma-flash" }); svg.appendChild(flash);
      const toks = ins.concat(outs).map(function (o) { const e = emo(0, 0, o.it.icon || "⚪", 15); svg.appendChild(e); return e; });
      const signs = (a.signs || []).map(function (s, i, all) {
        const x = W / 2 + (i - (all.length - 1) / 2) * 108, g = S("g", {}, [emo(x, 146, SIGNS[s].icon, 20), txt(x, 172, say(SIGNS[s]), "ma-soft", 10.5)]);
        svg.appendChild(g); return g;
      });
      return function (t) {
        const tt = t % 7.5;
        const go = ease((tt - 0.8) / 1.6), out = ease((tt - 3) / 1.4), done = ease((tt - 3.9) / 0.6);
        ins.forEach(function (o, i) { put(toks[i], mix(o.x, 180, go), y - 26 * Math.sin(Math.PI * go)); toks[i].style.opacity = tt < 0.8 || go >= 1 ? 0 : 1; });
        outs.forEach(function (o, i) {
          const e = toks[ins.length + i];
          put(e, mix(180, o.x, out), y - 26 * Math.sin(Math.PI * out)); e.style.opacity = out > 0 && out < 1 ? 1 : 0;
          o.e.style.opacity = 0.16 + 0.84 * done;
        });
        const fl = Math.max(0, 1 - Math.abs(tt - 2.7) / 0.45);
        flash.setAttribute("r", (6 + 22 * fl).toFixed(1)); flash.style.opacity = fl * 0.8;
        signs.forEach(function (g, i) { const s = ease((tt - 3.2 - i * 0.35) / 0.5); g.style.opacity = s; put(g, 0, 8 * (1 - s) + 2 * Math.sin(t * 3 + i)); });
      };
    },

    // one thing inside the next: zoom from the first level to the last
    zoom: function (svg, a, say) {
      const n = a.levels.length, cx = W / 2, cy = 68, cw = (W - 12) / n;
      svg.appendChild(S("circle", { cx: cx, cy: cy, r: 56, class: "ma-lens" }));
      const big = a.levels.map(function (l) { const e = emo(0, 0, l.icon || "🔍", 50); svg.appendChild(e); return e; });
      const name = txt(cx, 144, "", "ma-strong", 13); svg.appendChild(name);
      const crumbs = a.levels.map(function (l, i) {
        const x = 6 + cw * (i + 0.5), g = S("g", { class: "ma-crumb" }, [emo(x, 168, l.icon || "•", 13), txt(x, 190, say(l).length > cw / 5.6 ? say(l).slice(0, Math.floor(cw / 5.6) - 1) + "…" : say(l), "", 9.5)]);
        if (i) svg.appendChild(txt(6 + cw * i, 172, "›", "ma-soft", 13));
        svg.appendChild(g); return g;
      });
      const per = 3.2;
      let shown = -1;
      return function (t) {
        const tt = t % (n * per), k = Math.floor(tt / per), u = ease((tt - k * per - 2.3) / 0.9), nx = (k + 1) % n;
        big.forEach(function (e, i) {
          if (i === k) { put(e, cx, cy, 1 + 1.6 * u); e.style.opacity = 1 - u; }
          else if (i === nx && u > 0) { put(e, cx, cy, 0.25 + 0.75 * u); e.style.opacity = u; }
          else e.style.opacity = 0;
        });
        const cur = u > 0.5 ? nx : k;
        if (cur !== shown) { shown = cur; name.textContent = say(a.levels[cur]); crumbs.forEach(function (g, i) { g.classList.toggle("on", i === cur); }); }
      };
    },

    // a number that multiplies again and again
    grow: function (svg, a, say) {
      const cols = 12, cell = 26, x0 = (W - cols * cell) / 2 + cell / 2, y0 = 56, MAX = 60;
      const counts = [];
      for (let s = 0; s <= a.steps; s++) counts.push(Math.min(MAX, Math.round(a.start * Math.pow(a.factor, s))));
      const icons = [];
      for (let i = 0; i < counts[counts.length - 1]; i++) {
        const e = emo(0, 0, a.icon, 17); put(e, x0 + (i % cols) * cell, y0 + Math.floor(i / cols) * cell, 0); svg.appendChild(e); icons.push(e);
      }
      svg.appendChild(txt(12, 24, "×" + num(a.factor) + " " + say(a.every), "ma-soft", 11.5, "start"));
      const count = txt(W - 12, 26, "", "ma-strong", 15, "end"); svg.appendChild(count);
      const per = 1.4, total = (a.steps + 1) * per + 1.6;
      let shown = -1;
      return function (t) {
        const tt = t % total, s = Math.min(a.steps, Math.floor(tt / per)), u = ease((tt - s * per) / 0.5), prev = s ? counts[s - 1] : 0;
        icons.forEach(function (e, i) {
          const sc = i < prev ? 1 : i < counts[s] ? u : 0;
          put(e, x0 + (i % cols) * cell, y0 + Math.floor(i / cols) * cell, sc);
        });
        if (s !== shown) { shown = s; count.textContent = counts[s] + " " + say(a.unit); }
      };
    },

    // one loop: cells, lamps, a switch; the dots are the electrons
    circuit: function (svg, a, say) {
      const L = 78, R = 282, T = 38, B = 142, cells = a.cells || 1, lamps = a.lamps == null ? 1 : a.lamps, sw = a.sw || "auto";
      svg.appendChild(S("rect", { x: L, y: T, width: R - L, height: B - T, rx: 6, class: "ma-wire" }));
      const mask = function (x, y, w, hh) { svg.appendChild(S("rect", { x: x, y: y, width: w, height: hh, class: "ma-mask" })); };
      // cells on the top wire: long line = +, short thick line = −
      const cw = 20, cx0 = (L + R) / 2 - cells * cw / 2;
      mask(cx0 - 1, T - 14, cells * cw + 2, 28);
      for (let i = 0; i < cells; i++) {
        svg.appendChild(S("line", { x1: cx0 + i * cw + 5, y1: T - 13, x2: cx0 + i * cw + 5, y2: T + 13, class: "ma-cellp" }));
        svg.appendChild(S("line", { x1: cx0 + i * cw + 14, y1: T - 7, x2: cx0 + i * cw + 14, y2: T + 7, class: "ma-celln" }));
        if (i < cells - 1) svg.appendChild(S("line", { x1: cx0 + i * cw + 14, y1: T, x2: cx0 + (i + 1) * cw + 5, y2: T, class: "ma-wireseg" }));
      }
      svg.appendChild(txt(cx0 - 8, T - 8, "+", "ma-strong", 12)); svg.appendChild(txt(cx0 + cells * cw + 7, T - 8, "−", "ma-strong", 12));
      // lamps on the bottom wire
      const glows = [];
      for (let i = 0; i < lamps; i++) {
        const x = (L + R) / 2 + (i - (lamps - 1) / 2) * 46;
        const glow = S("circle", { cx: x, cy: B, r: 19, class: "ma-glow" }); svg.appendChild(glow); glows.push(glow);
        svg.appendChild(S("circle", { cx: x, cy: B, r: 11, class: "ma-lamp" }));
        svg.appendChild(S("path", { d: "M" + (x - 7.5) + " " + (B - 7.5) + "l15 15M" + (x - 7.5) + " " + (B + 7.5) + "l15 -15", class: "ma-wireseg" }));
      }
      // the switch on the left wire
      let lever = null;
      if (sw !== "none") {
        mask(L - 4, 76, 8, 30);
        svg.appendChild(S("circle", { cx: L, cy: 76, r: 2.6, class: "ma-dot" })); svg.appendChild(S("circle", { cx: L, cy: 106, r: 2.6, class: "ma-dot" }));
        lever = S("line", { x1: L, y1: 106, x2: L, y2: 76, class: "ma-wireseg" }); svg.appendChild(lever);
      }
      // on the right wire: another component, or a gap with a material to test
      const part = a.gap || a.part;
      if (part) {
        mask(R - 4, 74, 8, 32);
        svg.appendChild(S("circle", { cx: R, cy: 90, r: 15, class: a.gap ? "ma-gap" : "ma-lamp" }));
        svg.appendChild(emo(R, 91, part.icon || "A", part.icon && /^[A-Za-z]$/.test(part.icon) ? 14 : 17));
        svg.appendChild(lab(R + 44, 88, say(part), 9, "ma-strong", 10));
      }
      const N = 16, per = 2 * (R - L) + 2 * (B - T), es = [];
      for (let i = 0; i < N; i++) { const d = S("circle", { r: 3, class: "ma-el" }); svg.appendChild(d); es.push(d); }
      const state = txt(W / 2, 96, "", "ma-strong", 12.5); svg.appendChild(state);
      svg.appendChild(txt(W / 2, 184, "● = electrons", "ma-soft", 9.5)).textContent = "● " + say({ en: "electrons (− → +)", vi: "electron (− → +)" });
      // clockwise from the top-left corner: electrons leave the − end (right of the cells) and come back to +
      const at = function (s) {
        s = ((s % 1) + 1) % 1 * per;
        if (s < R - L) return [L + s, T];
        s -= R - L; if (s < B - T) return [R, T + s];
        s -= B - T; if (s < R - L) return [R - s, B];
        return [L, B - (s - (R - L))];
      };
      let phase = 0, last = 0, was = null;
      return function (t) {
        const closed = sw === "open" ? false : sw === "auto" ? (t % 6) < 3.6 : true;
        const on = closed && cells > 0 && (!a.gap || a.gap.conducts);
        const I = on ? cells / Math.max(1, lamps) : 0;
        phase += Math.max(0, Math.min(0.1, t - last)) * 0.09 * I; last = t;
        es.forEach(function (d, i) { const p = at(i / N + phase); d.setAttribute("cx", p[0].toFixed(1)); d.setAttribute("cy", p[1].toFixed(1)); });
        if (lever) lever.setAttribute("x2", closed ? L : L - 15);
        glows.forEach(function (g) { g.style.opacity = on ? Math.min(0.95, 0.2 + 0.4 * I) : 0; });
        if (on !== was) { was = on; state.textContent = say(on ? WORDS.on : WORDS.off); svg.classList.toggle("ma-off", !on); }
      };
    },

    // columns that grow to their values, one after another
    bars: function (svg, a, say) {
      const n = a.bars.length, cw = (W - 20) / n, base = 148, top = 40, bw = Math.min(42, cw - 16);
      svg.maH = 184;
      const max = a.max || Math.max.apply(null, a.bars.map(function (b) { return b.value; })) || 1;
      svg.appendChild(S("line", { x1: 8, y1: base, x2: W - 8, y2: base, class: "ma-axis" }));
      const bars = a.bars.map(function (b, i) {
        const x = 10 + cw * (i + 0.5), rect = S("rect", { x: x - bw / 2, y: base, width: bw, height: 0, rx: 4, class: "ma-bar ma-bar" + (i % 4) });
        const val = txt(x, base - 6, "", "ma-strong", 11);
        svg.appendChild(rect); svg.appendChild(val);
        svg.appendChild(lab(x, base + 16, (b.icon ? b.icon + " " : "") + say(b), Math.max(8, Math.floor(cw / 6.2)), "", 10.5));
        return { b: b, rect: rect, val: val };
      });
      const step = 0.7, total = n * step + 3.6;
      return function (t) {
        const tt = t % total;
        bars.forEach(function (B, i) {
          const u = ease((tt - 0.3 - i * step) / 0.9), hh = (base - top) * Math.min(1, B.b.value / max) * u;
          B.rect.setAttribute("y", (base - hh).toFixed(1)); B.rect.setAttribute("height", hh.toFixed(1));
          B.val.setAttribute("y", (base - hh - 6).toFixed(1));
          B.val.textContent = u > 0 ? num(B.b.value * u >= B.b.value ? B.b.value : Math.round(B.b.value * u * 10) / 10) + (a.unit ? " " + a.unit : "") : "";
        });
      };
    },

    // things that drop, one at a time, into the group they belong to
    sort: function (svg, a, say) {
      const nb = a.bins.length, bw = (W - 16) / nb - 8, top = 84, bot = 192, cols = Math.max(2, Math.floor((bw - 8) / 27));
      const bx = a.bins.map(function (b, i) {
        const x = 12 + i * (bw + 8);
        svg.appendChild(S("rect", { x: x, y: top, width: bw, height: bot - top, rx: 10, class: "ma-bin ma-bin" + i }));
        svg.appendChild(lab(x + bw / 2, top + 15, (b.icon ? b.icon + " " : "") + say(b), Math.floor(bw / 6.3), "ma-strong"));
        return x;
      });
      const fill = a.bins.map(function () { return 0; });
      const items = a.items.map(function (it) {
        const k = fill[it.bin]++, e = emo(0, 0, it.icon, 19);
        svg.appendChild(e);
        return { it: it, e: e, x: bx[it.bin] + 18 + (k % cols) * ((bw - 36) / Math.max(1, cols - 1)), y: top + 50 + Math.floor(k / cols) * 25 };
      });
      const name = txt(W / 2, 66, "", "ma-strong", 12); svg.appendChild(name);
      const per = 1.7, total = items.length * per + 2.6;
      let shown = -2;
      return function (t) {
        const tt = t % total, k = Math.floor(tt / per);
        items.forEach(function (I, i) {
          if (i > k) { I.e.style.opacity = 0; return; }
          const u = i < k ? 1 : ease((tt - k * per - 0.75) / 0.8), pop = i < k ? 1 : ease((tt - k * per) / 0.25);
          I.e.style.opacity = 1;
          put(I.e, mix(W / 2, I.x, u), mix(36, I.y, u), mix(1.5, 1, u) * pop);
        });
        const cur = k < items.length ? k : -1;
        if (cur !== shown) { shown = cur; name.textContent = cur >= 0 ? say(items[cur].it) : ""; }
      };
    }
  };

  /** the scene as a card; say(en, vi) and bi(sel, en, vi) come from the map (MQ.mindmapKit) */
  function mount(a, K) {
    if (check(a).length) return null;
    const h = MQ.ui.h;
    const say = function (o) { return o ? String(K.say(o.en, o.vi)).replace(/\*\*/g, "") : ""; };
    const svg = S("svg", { viewBox: "0 0 " + W + " " + H, class: "ma-svg", role: "img", "aria-label": say(a.cap) });
    const tick = DRAW[a.kind](svg, a, say);
    svg.setAttribute("viewBox", "0 0 " + W + " " + (svg.maH || H));
    let t = 0, last = 0, vis = false, paused = false, raf = 0, io = null;
    const btn = h("button.ma-pause", { type: "button", "aria-label": MQ.t("bookfig.pause"), onclick: function () {
      paused = !paused; btn.textContent = paused ? "▶" : "⏸"; if (!paused) go();
    } }, "⏸");
    const el = h("figure.ma.ma-k-" + a.kind, [h("div.ma-stage", [svg]), h("figcaption.ma-cap", [K.bi("span", "🎬 " + a.cap.en, "🎬 " + a.cap.vi), btn])]);
    function frame(ts) {
      raf = 0;
      if (!el.isConnected) { if (io) io.disconnect(); return; }
      if (!vis || paused) { last = 0; return; }
      if (last) t += Math.min(0.1, (ts - last) / 1000);
      last = ts;
      tick(t);
      raf = requestAnimationFrame(frame);
    }
    function go() { if (!raf) raf = requestAnimationFrame(frame); }
    tick(0);
    el.maSeek = function (s) { t = s; tick(t); };              // for pictures of a chosen moment (tests)
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(function (es) { vis = es[es.length - 1].isIntersecting; if (vis) go(); });
      io.observe(el);
    } else { vis = true; setTimeout(go, 0); }
    return el;
  }

  return { check: check, mount: mount, KINDS: Object.keys(RULE) };
})();

if (typeof module !== "undefined") module.exports = MQ.mmAnim;
