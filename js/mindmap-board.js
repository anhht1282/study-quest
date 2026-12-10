// 🧠🖼️ A branch of a concept map as a BOARD: things to touch and do, not boxes to read. Each group of ideas takes the
// shape of its kind of knowledge, shows ONE explanation at a time, and keeps the words behind a tap:
//   parts of a thing   → the book's own figure with the parts as buttons: choosing a part draws it on the figure and
//                        lights its label; tapping a label on the figure chooses the part; the figure's ◀ ▶ are followed
//   a procedure        → a line of numbered stations with ▶ play (children whose lead starts with "→"), in step with the figure
//   a comparison       → a sorting game: put every idea in "only A", "both" or "only B"
//   levels             → boxes inside boxes, walked from the smallest to the largest
//   anything else      → picture tiles that turn over (a leaf) or open a drawer (a box with ideas under it)
// Opened by tapping a first-level branch of a map that has `views` (MINDMAP_GUIDE.md "Boards"). The map's nodes are
// not changed; `views` (by node id) only says how to show them.
(function () {
  const h = MQ.ui.h;
  const t = MQ.t;
  const M = MQ.mindmap;

  MQ.mindmapBoard = function (m, u, bi) {
    const K = MQ.mindmapKit;
    const md = K.model(m), v = K.viewOf(m);
    const ids = M.idKeys(m.root), V = m.views || {};
    const bkey = "0." + bi;
    if (!md.byKey[bkey]) return null;
    const node = function (k) { return md.byKey[k].node; };
    const specOf = function (k) { return (node(k).id && V[node(k).id]) || {}; };
    const kids = function (k) { return (node(k).n || []).map(function (c, i) { return k + "." + i; }); };
    const under = function (k) { return Object.keys(md.byKey).filter(function (x) { return x === k || x.indexOf(k + ".") === 0; }); };
    const isStep = function (k) { return /^→/.test((node(k).lead || {}).en || ""); };
    const lead = function (k) { return node(k).lead ? K.bi("span.mb-lead", node(k).lead.en, node(k).lead.vi) : null; };
    const label = function (k, sel) { return K.bi(sel || "span", node(k).en, node(k).vi); };
    const icon = function (k, sel) { return h(sel || "span.mb-ico", { "aria-hidden": "true" }, node(k).icon || "💡"); };
    const name = function (k, sel) { return h(sel || "span.mb-name", [icon(k), label(k)]); };
    const note = function (k, sel) { return node(k).note ? K.bi(sel || "p.mb-note", node(k).note.en, node(k).note.vi) : null; };
    const again = function () { MQ.ui.go("mindmap", { id: m.unit, b: bi }); };
    const deep = function (k) { return kids(k).length > 0 || !!specOf(k).fig || !!more[k]; };

    // ---- 🔎 going deeper: what the lesson has for an idea beyond its one line ----
    // data/book<N>/deep/unitNN.js gives, by idea ("2.1:3"), an explanation, an everyday example, a trap, a question and
    // a moving picture; the lesson's own figures and simulations that no board shows yet join the idea they belong to.
    const more = {};
    const sec = node(bkey).sec, lesson = sec && (u.sections || []).find(function (s) { return s.id === sec; });
    const gallery = { figs: [], sims: [] };
    (function () {
      const pack = (window.GAME_MMDEEP || []).find(function (d) { return d.book === m.book && d.unit === m.unit; });
      const ideas = (pack && pack.ideas) || {};
      const owner = {};                                    // idea → the shallowest box that tells it
      Object.keys(md.byKey).sort(function (a, b) { return md.byKey[a].depth - md.byKey[b].depth; }).forEach(function (k) {
        [].concat(node(k).src || []).forEach(function (r) { if (owner[r] == null) owner[r] = k; });
      });
      const mine = function (k) { return k != null && (k === bkey || k.indexOf(bkey + ".") === 0); };
      const slot = function (k) { return more[k] || (more[k] = { deep: [], figs: [], sims: [] }); };
      Object.keys(ideas).forEach(function (r) { if (mine(owner[r])) slot(owner[r]).deep.push(ideas[r]); });
      if (!lesson) return;
      const used = {};
      const use = function (ref) { if (ref) { const p = String(ref).split(":"); used[p[0] + ":" + p[1] + ":" + (p[2] || 0)] = true; } };
      Object.keys(V).forEach(function (id) { use(V[id].fig); (V[id].extra || []).forEach(function (x) { use(x.fig); }); });
      const given = {};
      Object.keys(ideas).forEach(function (r) { if (ideas[r].sim) given[ideas[r].sim] = true; });
      (lesson.learn || []).forEach(function (_, i) {
        const k = owner[sec + ":" + i], home = mine(k) ? slot(k) : gallery;
        if (MQ.bookfig && MQ.bookfig.of) MQ.bookfig.of(m.unit, sec, i).forEach(function (f, j) {
          const ref = sec + ":" + i + ":" + j;
          if (!used[ref]) home.figs.push(ref);
        });
        (lesson.sims || []).forEach(function (x) { if (x.at === i && !given[x.id]) home.sims.push(x.id); });
      });
      Object.keys(more).forEach(function (k) { const x = more[k]; if (!x.deep.length && !x.figs.length && !x.sims.length) delete more[k]; });
    })();
    function simBox(id) {
      const box = h("details.mb-more.mb-sim", [h("summary", "🧪 " + t("mm.trySim"))]);
      box.addEventListener("toggle", function () {
        if (!box.open || box.mbDone) return;
        box.mbDone = true;
        const card = MQ.sims && MQ.sims.mount && MQ.sims.mount(id);
        if (card) box.appendChild(card);
      });
      return box;
    }
    function askCard(a) {
      const ans = K.bi("p.mb-ans", a.a.en, a.a.vi);
      ans.hidden = true;
      const btn = h("button.btn.ghost.small", { type: "button", "data-act": "mb-ans", onclick: function () { ans.hidden = false; btn.hidden = true; } }, "👀 " + t("mm.showAns"));
      return h("div.mb-dcard.mb-askc", [h("span.mb-dk", "❓ " + t("mm.ask")), K.bi("p", a.q.en, a.q.vi), btn, ans]);
    }
    const dcard = function (cls, ico, key, o) { return h("div.mb-dcard." + cls, [h("span.mb-dk", ico + " " + t(key)), K.bi("p", o.en, o.vi)]); };
    // { top: the moving picture and the explanation, bottom: example, trap, question, more figures, a simulation }
    function extras(k) {
      const x = more[k], top = [], bottom = [];
      if (!x) return { top: null, bottom: null };
      x.deep.forEach(function (d) {
        const a = d.anim && MQ.mmAnim ? MQ.mmAnim.mount(d.anim, K) : null;
        const why = d.why ? dcard("mb-why", "💡", "mm.why", d.why) : null;
        if (a || why) top.push(h("div.mb-deeptop" + (a && why ? ".mb-two" : ""), [a, why]));
        const cards = [d.eg ? dcard("mb-eg", "🏠", "mm.eg", d.eg) : null, d.trap ? dcard("mb-trap", "⚠️", "mm.trap", d.trap) : null, d.ask ? askCard(d.ask) : null].filter(Boolean);
        if (cards.length) bottom.push(h("div.mb-dcards", cards));
        if (d.sim) bottom.push(simBox(d.sim));
      });
      x.figs.forEach(function (ref) { const c = figure(ref); if (c) bottom.push(h("div.mb-fig.mb-autofig", [c])); });
      x.sims.forEach(function (id) { bottom.push(simBox(id)); });
      return { top: top.length ? h("div.mb-deep", top) : null, bottom: bottom.length ? h("div.mb-deep", bottom) : null };
    }
    // everything a box shows once it is chosen: its line, the deeper layer, and what hangs under it
    function fill(el, k) {
      const x = extras(k), nt = note(k), b = block(k);
      [nt, x.top, b, x.bottom].forEach(function (c) { if (c) el.appendChild(c); });
      return el;
    }

    // ---- ✓ read ----
    const progSlot = h("span.mb-progslot", [K.progBar(m)]);
    function seen(keys) {
      let changed = false;
      keys.forEach(function (k) { if (md.byKey[k] && md.byKey[k].depth && !v.seen.has(k)) { v.seen.add(k); changed = true; } });
      if (!changed) return;
      K.save(md, v);
      progSlot.textContent = "";
      progSlot.appendChild(K.progBar(m));
    }

    // ---- the book's figure ("1.1:5" = the figure on key idea 5 of lesson 1.1) and its labels ----
    function figure(ref) {
      if (!ref || !MQ.bookfig || !MQ.bookfig.mount) return null;
      const p = String(ref).split(":");
      const f = MQ.bookfig.of(m.unit, p[0], Number(p[1]))[Number(p[2] || 0)];
      if (!f) return null;
      const card = MQ.bookfig.mount(f);
      if (card.bfShow) card.bfShow(f.steps.length - 1);
      return card;
    }
    // does a label on the figure ("low-power objective lens") name this box ("Three objective lenses")?
    function names(text, k) {
      const a = String(text).toLowerCase(), b = node(k).en.toLowerCase().replace(/s$/, "");
      if (a.indexOf(b) >= 0) return true;
      return b.split(/[^a-z]+/).some(function (w) { return w.length >= 5 && a.indexOf(w.slice(0, 6)) >= 0; });
    }
    function glow(card, k) {
      if (!card) return;
      card.querySelectorAll("svg text").forEach(function (tx) { tx.classList.toggle("mb-glow", k != null && names(tx.textContent, k)); });
    }

    // ---- one thing at a time: buttons for the items, one panel for the chosen one ----
    // o: { card, steps (figure step per item, or null), numbered, play }
    function explorer(keys, o) {
      o = o || {};
      let cur = -1, timer = 0, quiet = false;
      const pills = keys.map(function (k, i) {
        return h("button.mb-pill", { type: "button", "data-key": k, onclick: function () { stop(); pick(i); } }, [
          o.numbered ? h("span.mb-num", String(i + 1)) : null, icon(k, "span.mb-pico"), label(k, "span.mb-pname")]);
      });
      const panel = h("div.mb-panel", { "aria-live": "polite" });
      const count = h("span.tiny.muted.mb-count", "");
      const prev = h("button.btn.ghost.small", { type: "button", "aria-label": t("mm.prevIdea"), onclick: function () { stop(); pick(cur - 1); } }, "◀");
      const next = h("button.btn.small", { type: "button", "aria-label": t("mm.nextIdea"), onclick: function () { stop(); pick(cur + 1); } }, "▶");
      const playBtn = o.play ? h("button.btn.small.mb-play", { type: "button", onclick: function () { if (timer) stop(); else start(); } }, "▶ " + t("bookfig.play")) : null;
      function stop() { clearInterval(timer); timer = 0; if (playBtn) playBtn.textContent = "▶ " + t("bookfig.play"); }
      function start() {
        pick(cur >= keys.length - 1 ? 0 : cur + 1);
        playBtn.textContent = "⏸ " + t("bookfig.pause");
        timer = setInterval(function () {
          if (!panel.isConnected || cur >= keys.length - 1) { stop(); return; }
          pick(cur + 1);
        }, 3200);
      }
      function pick(i, fromFigure) {
        if (i < 0 || i >= keys.length) return;
        cur = i;
        const k = keys[i];
        pills.forEach(function (p, j) { p.classList.toggle("on", j === i); p.classList.toggle("done", j < i && !!o.numbered); });
        panel.textContent = "";
        panel.appendChild(h("div.mb-phead", [icon(k, "span.mb-pbig"), h("div", [lead(k), label(k, "strong.mb-ptitle")])]));
        fill(panel, k);
        panel.classList.remove("mb-swap"); void panel.offsetWidth; panel.classList.add("mb-swap");
        count.textContent = (i + 1) + "/" + keys.length;
        prev.disabled = i === 0; next.disabled = i === keys.length - 1;
        seen([k]);
        if (o.card) {
          const s = o.steps ? o.steps[i] : null;
          if (s != null && !fromFigure) { quiet = true; o.card.bfShow(s); quiet = false; }
          glow(o.card, k);
        }
      }
      if (o.card && !o.numbered && o.card.bfGhost) o.card.bfGhost(true);
      if (o.card) {
        // a label on the figure chooses its part; the figure's own ◀ ▶ are followed
        o.card.addEventListener("click", function (e) {
          const tx = e.target.closest && e.target.closest("svg text");
          if (!tx) return;
          const i = keys.findIndex(function (k) { return names(tx.textContent, k); });
          if (i >= 0) { stop(); pick(i); }
        });
        if (o.card.bfOnStep && o.steps) o.card.bfOnStep(function (s) {
          if (quiet) return;
          let i = -1;
          o.steps.forEach(function (x, j) { if (x === s) i = j; });
          if (i >= 0) pick(i, true); else glow(o.card, keys[cur]);
        });
      }
      const el = h("div.mb-explore" + (o.numbered ? ".mb-numbered" : ""), [
        h("div.mb-pills", pills), panel, h("div.mb-nav", [prev, count, playBtn, next])]);
      pick(0);
      return el;
    }

    // ---- picture tiles: a leaf turns over to its explanation, a box with ideas opens a drawer under the tiles ----
    function tiles(keys) {
      const drawer = h("div.mb-drawer", { hidden: true });
      let open = null;
      const grid = h("div.mb-tiles", keys.map(function (k) {
        const has = deep(k);
        const tile = h("button.mb-tile" + (has ? ".mb-deep" : ""), { type: "button", "data-key": k, "aria-pressed": "false" }, [
          h("span.mb-face.mb-front", [lead(k), icon(k, "span.mb-big"), label(k, "span.mb-tname"),
            has ? h("span.mb-plus", "＋" + (kids(k).length || (specOf(k).fig ? "🖼️" : "🔎"))) : node(k).note ? h("span.mb-turn", { "aria-hidden": "true" }, "↻") : null]),
          has ? null : h("span.mb-face.mb-back", [label(k, "strong.mb-bname"), note(k, "span.mb-bnote")])
        ]);
        tile.addEventListener("click", function () {
          seen([k]);
          if (!has) { const on = tile.classList.toggle("mb-flip"); tile.setAttribute("aria-pressed", String(on)); return; }
          grid.querySelectorAll(".mb-tile.on").forEach(function (x) { x.classList.remove("on"); });
          if (open === k) { open = null; drawer.hidden = true; drawer.textContent = ""; return; }
          open = k;
          tile.classList.add("on");
          drawer.textContent = ""; drawer.hidden = false;
          drawer.appendChild(h("div.mb-phead", [icon(k, "span.mb-pbig"), h("div", [lead(k), label(k, "strong.mb-ptitle")])]));
          fill(drawer, k);
        });
        return tile;
      }));
      return h("div.mb-tilewrap", [grid, drawer]);
    }

    // what hangs under a box: its figure (if any) beside its ideas
    function block(k) {
      const ks = kids(k), sp = specOf(k);
      const card = figure(sp.fig);
      if (!ks.length && !card) return null;
      const shape = sp.view || (ks.filter(isStep).length >= 2 ? "seq" : "facts");
      let body = null;
      if (ks.length && shape === "seq") {
        const pre = ks.filter(function (x) { return !isStep(x); }), st = ks.filter(isStep);
        const steps = sp.steps ? st.map(function (x) { return sp.steps[ks.indexOf(x)]; }) : null;
        body = h("div.mb-seqwrap", [pre.length ? tiles(pre) : null, explorer(st, { card: card, steps: steps, numbered: true, play: true })]);
      } else if (ks.length) {
        body = card && sp.steps ? explorer(ks, { card: card, steps: sp.steps }) : tiles(ks);
      }
      return card ? h("div.mb-figrow" + (sp.wide ? ".mb-wide" : ""), [h("div.mb-fig", [card]), body]) : body;
    }

    // ---- sections ----
    const pending = [];
    function mark(el, keys) { el.mbKeys = keys; pending.push(el); return el; }
    const head = function (ico, titleEl, kicker) {
      return h("header.mb-head", [ico ? h("span.mb-hico", { "aria-hidden": "true" }, ico) : null, h("div", [kicker || null, titleEl])]);
    };
    function section(k) {
      return mark(fill(h("section.mb-sec", [head(node(k).icon, K.bi("h2", node(k).en, node(k).vi), lead(k))]), k), under(k));
    }
    function group(sp) {
      const keys = sp.of.map(function (id) { return ids[id]; }).filter(Boolean);
      const card = figure(sp.fig);
      const ex = explorer(keys, { card: card, steps: sp.steps });
      return h("section.mb-sec.mb-group", [
        head(sp.icon, K.bi("h2", sp.en, sp.vi), h("span.mb-lead", t("mm.kind.parts"))),
        card ? h("p.mb-tip", "👆 " + t("mm.pickPart")) : null,
        card ? h("div.mb-figrow", [h("div.mb-fig", [card]), ex]) : ex
      ]);
    }
    // a sorting game: every idea goes in "only A", "both" or "only B"
    function venn(sp) {
      const ZONES = [["a", sp.onlyA, sp.a, "mb-za"], ["ab", sp.shared, sp.both, "mb-zab"], ["b", sp.onlyB, sp.b, "mb-zb"]];
      const items = [];
      ZONES.forEach(function (z) { if (z[1] && ids[z[1]]) kids(ids[z[1]]).forEach(function (k) { items.push({ k: k, z: z[0] }); }); });
      const order = items.slice().sort(function (x, y) {       // mixed, the same way every time
        const f = function (s) { let n = 7; for (let i = 0; i < s.length; i++) n = (n * 31 + s.charCodeAt(i)) % 9973; return n; };
        return f(node(x.k).en) - f(node(y.k).en);
      });
      let held = null, left = items.length;
      const out = h("div.mb-vnote", { "aria-live": "polite" }, [h("span", "👆 " + t("mm.sortHow"))]);
      const tray = h("div.mb-tray");
      const say = function (kids2) { out.textContent = ""; kids2.forEach(function (x) { if (x) out.appendChild(x); }); };
      const zoneEl = {};
      function place(it, chip) {
        chip.classList.remove("held"); chip.classList.add("ok");
        zoneEl[it.z].querySelector(".mb-vchips").appendChild(chip);
        it.done = true; left--; seen([it.k]);
        if (!left) finish();
      }
      function finish() {
        tray.hidden = true; show.hidden = true;
        ZONES.forEach(function (z) {
          if (!zoneEl[z[0]].querySelector(".mb-chip")) zoneEl[z[0]].querySelector(".mb-vchips").appendChild(K.bi("p.mb-none", sp.none.en, sp.none.vi));
        });
      }
      order.forEach(function (it) {
        const chip = h("button.mb-chip", { type: "button", "data-key": it.k }, [name(it.k)]);
        chip.addEventListener("click", function (e) {
          e.stopPropagation();
          if (it.done) { say([name(it.k, "strong.mb-name"), note(it.k)]); return; }
          if (held) held.chip.classList.remove("held");
          held = held && held.it === it ? null : { it: it, chip: chip };
          if (held) chip.classList.add("held");
        });
        it.chip = chip;
        tray.appendChild(chip);
      });
      const zone = function (z) {
        const el = h("div.mb-zone." + z[3], { role: "button", tabindex: "0" }, [K.bi("h3", z[2].en, z[2].vi), h("div.mb-vchips")]);
        const drop = function () {
          if (!held) return;
          const it = held.it, chip = held.chip;
          if (it.z === z[0]) {
            held = null; place(it, chip);
            say(left ? [h("span.mb-yes", "✓ "), name(it.k, "strong.mb-name"), note(it.k)] : [h("strong", "🎉 " + t("mm.sortDone"))]);
            if (!left && MQ.fx && MQ.fx.confetti) MQ.fx.confetti(el);
          } else {
            el.classList.remove("mb-shake"); void el.offsetWidth; el.classList.add("mb-shake");
            setTimeout(function () { el.classList.remove("mb-shake"); }, 700);
            say([h("span", "🤔 " + t("mm.sortNo"))]);
          }
        };
        el.addEventListener("click", drop);
        el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); drop(); } });
        zoneEl[z[0]] = el;
        return el;
      };
      const show = h("button.btn.ghost.small", { type: "button", "data-act": "venn-show", onclick: function () {
        if (held) { held.chip.classList.remove("held"); held = null; }
        items.forEach(function (it) { if (!it.done) place(it, it.chip); });
        say([h("span", "👆 " + t("mm.sortRead"))]);
      } }, "👀 " + t("mm.sortShow"));
      const card = figure(sp.fig);
      if (card && card.bfShow) card.bfShow(0);                // the finished figure would give the sorting away
      return h("section.mb-sec.mb-vsec", [
        head(sp.icon, K.bi("h2", sp.en, sp.vi), h("span.mb-lead", t("mm.kind.compare"))),
        h("div.mb-game", [tray, h("div.mb-venn", ZONES.map(zone)), out, h("div.mb-gamebar", [show])]),
        card ? h("details.mb-more", [h("summary", "🖼️ " + t("mm.picture")), h("div.mb-fig.mb-figwide", [card])]) : null
      ]);
    }
    // levels: boxes inside boxes, walked from the smallest to the largest
    function ladder(sp) {
      const keys = sp.ladder.map(function (id) { return ids[id]; }).filter(Boolean);
      const boxes = [];
      let inner = null, cur = 0;
      const panel = h("div.mb-panel", { "aria-live": "polite" });
      keys.forEach(function (k, i) {
        const btn = h("button.mb-lbtn", { type: "button", onclick: function (e) { e.stopPropagation(); pick(i); } }, [icon(k, "span.mb-lico"), label(k, "span.mb-lname")]);
        inner = h("div.mb-level", { "data-i": i, style: { "--l": keys.length - 1 - i } }, [btn, inner]);
        boxes[i] = inner;
      });
      const smaller = h("button.btn.ghost.small", { type: "button", onclick: function () { pick(cur - 1); } }, "🔍 " + t("mm.zoomInTo"));
      const bigger = h("button.btn.small", { type: "button", onclick: function () { pick(cur + 1); } }, t("mm.zoomOutTo") + " 🔭");
      function pick(i) {
        if (i < 0 || i >= keys.length) return;
        cur = i;
        const k = keys[i];
        boxes.forEach(function (b, j) { b.classList.toggle("on", j === i); b.classList.toggle("mb-within", j < i); });
        panel.textContent = "";
        panel.appendChild(h("div.mb-phead", [icon(k, "span.mb-pbig"), h("div", [lead(k), label(k, "strong.mb-ptitle")])]));
        fill(panel, k);
        panel.classList.remove("mb-swap"); void panel.offsetWidth; panel.classList.add("mb-swap");
        smaller.disabled = i === 0; bigger.disabled = i === keys.length - 1;
        seen([k]);
      }
      pick(0);
      return h("section.mb-sec.mb-lsec", [
        head(sp.icon, K.bi("h2", sp.en, sp.vi), h("span.mb-lead", t("mm.kind.levels"))),
        h("div.mb-figrow", [h("div.mb-nest", [inner, h("div.mb-nav", [smaller, bigger])]), panel])
      ]);
    }
    const SPECIAL = { group: group, venn: venn, ladder: ladder };

    // the branch's children in book order; a special section stands where the first box it takes over stood.
    // Boxes with nothing of their own to draw (no ideas under them, no figure) share one row of tiles.
    const extra = (specOf(bkey).extra || []).filter(function (sp) { return SPECIAL[sp.type]; });
    const taken = {};
    extra.forEach(function (sp) { (sp.take || []).forEach(function (id) { if (ids[id]) taken[ids[id]] = sp; }); });
    const done = new Set();
    const sections = [];
    let loose = [];
    const flush = function () {
      if (!loose.length) return;
      const keys = loose; loose = [];
      sections.push(mark(h("section.mb-sec.mb-loose", [tiles(keys)]), keys));
    };
    kids(bkey).forEach(function (k) {
      const sp = taken[k];
      if (!sp) { if (deep(k)) { flush(); sections.push(section(k)); } else loose.push(k); return; }
      if (done.has(sp)) return;
      done.add(sp);
      flush();
      const keys = [];
      (sp.take || []).forEach(function (id) { if (ids[id]) under(ids[id]).forEach(function (x) { keys.push(x); }); });
      sections.push(mark(SPECIAL[sp.type](sp), keys));
    });
    flush();
    (function () {
      const x = extras(bkey);                              // the lesson's opening idea sits on the branch itself
      if (x.top || x.bottom) sections.unshift(mark(h("section.mb-sec.mb-intro", [x.top, x.bottom]), []));
      const extra = gallery.figs.map(function (ref) { const c = figure(ref); return c ? h("div.mb-fig.mb-autofig", [c]) : null; }).filter(Boolean)
        .concat(gallery.sims.map(simBox));
      if (extra.length) sections.push(mark(h("section.mb-sec.mb-gallery", [head("🖼️", h("h2", t("mm.moreFigs"))), h("div.mb-deep", extra)]), []));
      const lang = MQ.visual ? MQ.visual.lang() : "en";
      const far = lesson && lesson.extend && lesson.extend.length ? MQ.i18n.inLang(u, "s." + sec + ".extend", lesson.extend, lang) : [];
      if (far.length) sections.push(mark(h("section.mb-sec.mb-further", [head("🔭", h("h2", t("mm.further"))),
        h("ul.mb-far", far.map(function (s) { return h("li", { lang: lang }, K.rich(s)); }))]), []));
    })();

    // links that leave this branch: a door to the other branch's board
    const B = md.byKey[bkey];
    const doors = md.links.map(function (l) {
      const a = md.byKey[l.ka], b = md.byKey[l.kb];
      if ((a.branch === bi) === (b.branch === bi)) return null;
      const other = a.branch === bi ? b : a;
      return h("button.mb-door.mm-b" + (other.branch % 8), { type: "button", onclick: function () { MQ.ui.go("mindmap", { id: m.unit, b: other.branch }); } },
        [name(l.ka), h("em", " " + K.say(l.en, l.vi) + " ➜ "), name(l.kb)]);
    }).filter(Boolean);

    const branches = (m.root.n || []).map(function (b, i) {
      return h("button.mb-tab.mm-b" + (i % 8) + (i === bi ? ".on" : ""), { type: "button", "aria-current": i === bi ? "page" : null,
        onclick: function () { MQ.ui.go("mindmap", { id: m.unit, b: i }); } }, [b.icon ? b.icon + " " : "", K.bi("span", b.en, b.vi)]);
    });
    const nextB = (m.root.n || [])[bi + 1];
    const board = h("section.mm-stage.mindmap.mb-board.mm-b" + (bi % 8) + "." + MQ.strandOf(u).cls, [
      h("header.mm-bar", [
        h("button.btn.ghost.small.mm-back", { type: "button", "aria-label": t("mm.map"), title: t("mm.map"), onclick: function () { MQ.ui.go("mindmap", { id: m.unit }); } }, "←"),
        h("div.mm-ttl", [h("span.tiny", "🧠 " + t("map.unit", { n: u.id }) + " · " + (u.emoji || "") + " " + MQ.i18n.pick(u.title, u.titleVi).main), K.bi("strong", B.node.en, B.node.vi)]),
        progSlot,
        MQ.visual ? MQ.visual.langButton(again, ".btn.ghost.small.mm-lang") : null
      ]),
      h("div.mb-scroll", [
        h("nav.mb-tabs", branches),
        h("div.mb-hero", [
          h("span.mb-hero-ico", { "aria-hidden": "true" }, B.node.icon || "🧠"),
          h("div", [K.bi("h1", B.node.en, B.node.vi), note(bkey)]),
          B.node.sec ? h("button.btn.small.mb-lesson", { onclick: function () {
            MQ.ui.go("learn", { id: m.unit, sec: B.node.sec, back: { route: "mindmap", id: m.unit } });
          } }, "📚 " + t("mm.lesson", { id: B.node.sec })) : null
        ]),
        h("div.mb-secs", sections),
        doors.length ? h("div.mb-doors", [h("p.tiny.muted", "🔗 " + t("mm.links")), h("div", doors)]) : null,
        h("div.mb-foot", [
          h("button.btn.ghost", { onclick: function () { MQ.ui.go("mindmap", { id: m.unit }); } }, "🗺️ " + t("mm.map")),
          nextB ? h("button.btn", { onclick: function () { MQ.ui.go("mindmap", { id: m.unit, b: bi + 1 }); } }, [(nextB.icon || "") + " ", K.bi("span", nextB.en, nextB.vi), " →"]) : null
        ])
      ])
    ]);
    seen([bkey]);
    setTimeout(function () {
      if (!board.isConnected) return;
      const show = function (el) { el.classList.add("mb-in"); };
      if (!("IntersectionObserver" in window)) { pending.forEach(show); return; }
      const io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
      }, { root: board.querySelector(".mb-scroll"), threshold: 0, rootMargin: "0px 0px -12% 0px" });
      pending.forEach(function (el) { io.observe(el); });
    }, 0);
    return board;
  };
})();
