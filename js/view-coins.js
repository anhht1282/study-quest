// 🪙 The purse: one for all books. It pays new work a moment after it was saved (MQ.purse.later, called by js/state.js) and shows where
// coins come from. Exchanging them for presents comes later (gifts in data/coins.js). Also 🧩 "Connect the lessons" (data/link.js).
(function () {
  const h = MQ.ui.h, t = MQ.t, I = MQ.i18n, C = MQ.coins, G = window.GAME_COINS, LINKS = window.GAME_LINK || {}, NEED = 3;     // NEED: houses lit before the lessons are connected
  const two = function (p) { return I.pick(p[0], p[1]); };
  const KINDS = [["link", "🧩", 1], ["write", "✍️", 1], ["quest", "🚀", 1], ["project", "🔭", 1], ["boss", "🐉", 0], ["teach", "🎓", 1], ["own", "✏️", 1], ["long", "🌟", 0], ["lit", "🏮", 0]];
  const iconOf = function (kind) { return KINDS.find(function (k) { return k[0] === kind; })[1]; };
  let timer = 0;

  /** the coins of all books together */
  function total() {
    return Object.keys(MQ.BOOKS).reduce(function (n, b) {
      if (b === MQ.book) return n + C.sum(MQ.state.get().coins);
      try { const d = JSON.parse(localStorage.getItem("mathquest" + b + ".v1") || "null"); return n + C.sum(C.clean(d && d.coins)); } catch (e) { return n; }
    }, 0);
  }
  function settle() {
    timer = 0;
    const won = MQ.units().filter(function (u) { return MQ.state.challengeMastery(u) >= 0.8; }).map(function (u) { return "u" + u.id; });
    const list = C.owed(MQ.state.get(), G.rates, won);
    if (!list.length) return;
    MQ.state.update(function (d) { C.pay(d, list, Date.now()); });
    const n = list.reduce(function (a, l) { return a + l.n; }, 0), kinds = list.map(function (l) { return l.kind; }).filter(function (k, i, a) { return a.indexOf(k) === i; });
    MQ.ui.toast("🪙 " + t("coin.got", { n: n }) + (kinds.length === 1 ? " · " + t("coin.k." + kinds[0]) : ""), "gold");
    MQ.ui.renderHud();
  }
  const later = function () { if (!timer) timer = setTimeout(settle, 900); };
  /** "🪙 30/50", and whether the parents still have to look */
  function status(id, most) {
    const d = MQ.state.get(), s = d.coins.stars[id], w = d.sent[id], wait = w && (!s || w.at > s.at);
    return "🪙 " + (d.coins.paid[id] || 0) + "/" + most + (wait ? " · ⏳ " + t("coin.wait") : s ? " · " + (s.n ? "⭐".repeat(s.n) : "✏️ " + t("coin.redo")) : "");
  }
  /** what the parents wrote about it */
  const said = function (id) { const s = MQ.state.get().coins.stars[id]; return s && s.note ? h("p.par-said", "👪 “" + s.note + "”") : null; };
  const text = function (n) { return t("coin.n", { n: n }); };
  const row = function () { return h("button.hp-review.coin-row", { "data-act": "coins", onclick: function () { MQ.ui.go("coins"); } }, [h("span", "🪙 " + text(total())), h("b", t("coin.more"))]); };

  MQ.ui.route("coins", function () {
    const c = MQ.state.get().coins, r = G.rates, labs = MQ.units().filter(linkOf), lab = labs.find(function (u) { return litOf(u) >= needs(u); }) || labs[0];
    const wait = MQ.parent.count(), stars = Object.keys(c.stars).sort(function (a, b) { return c.stars[b].at - c.stars[a].at; }).slice(0, 6), writes = MQ.units().some(function (u) { return u.sections.some(function (s) { return MQ.writing.has(s.id); }); });
    const redo = function (id) {                               // the way back to a piece of work
      const k = id.split(":")[0], x = id.slice(k.length + 1);
      if (k === "link") return function () { const p = x.split("/"); MQ.ui.go("link", { id: Number(p[0]), task: p[1] }); };
      if (k === "write") return function () { MQ.ui.go("write", { sec: x }); };
      return k === "teach" ? function () { MQ.ui.go("teach", { id: Number(x.split(".")[0]), sec: x }); } : null;
    };
    const most = { write: r.write, link: labs.reduce(function (n, u) { const D = linkOf(u); return Math.max(n, top(D, { own: true })); }, 0), quest: r.quest * 20, project: r.project, boss: r.boss, teach: r.teach, own: r.own, long: r.long, lit: r.lit };
    const go = { link: lab ? function () { MQ.ui.go("link", { id: lab.id }); } : null, write: function () { MQ.ui.go("write"); }, own: function () { MQ.ui.go("creator"); } };
    return h("section.coins", [
      h("h1", "🪙 " + text(total())), h("p.muted", t("coin.about")),
      h("button.hp-review.coin-row", { "data-act": "parent", onclick: function () { MQ.ui.go("parent"); } }, [h("span", "👪 " + t("coin.forparents") + (wait ? " · ⏳ " + wait : "")), h("b", t("coin.show"))]),
      stars.length ? h("div.card", [h("h3", "⭐ " + t("coin.stars")), h("ul.coin-stars", stars.map(function (id) { const s = c.stars[id], a = MQ.parent.about(id), again = s.n < 3 && redo(id);
        return h("li", [h("b", (s.n ? "⭐".repeat(s.n) : "✏️ " + t("coin.redo"))), h("span", iconOf(id.split(":")[0]) + " " + (a ? two(a).main : t("coin.k." + id.split(":")[0]))), said(id), again ? h("button.btn.ghost", { type: "button", "data-act": "redo", onclick: again }, t("coin.better")) : null]); }))]) : null,
      h("div.card", [h("h3", t("coin.ways")), h("ul.coin-ways", KINDS.filter(function (k) { return (k[0] !== "link" || lab) && (k[0] !== "write" || writes) && (k[0] !== "quest" || MQ.units().some(function (u) { return u.sections.some(function (s) { return (s.quests || []).length; }); })) && (k[0] !== "project" || MQ.units().some(function (u) { return u.project; })) && (k[0] !== "own" || !writes); }).filter(function (k) { return MQ.units().some(MQ.lamp.has) || ["teach", "long", "lit"].indexOf(k[0]) < 0; }).map(function (k) {
        return h("li" + (k[2] ? ".big" : ""), [h("i", { "aria-hidden": "true" }, k[1]), h("span", [h("b", t("coin.k." + k[0])), h("small", t("coin.how." + k[0]))]), h("em", (k[2] ? t("coin.upto") + " " : "+") + most[k[0]]),
          go[k[0]] ? h("button.btn.ghost", { "data-act": "go-" + k[0], onclick: go[k[0]] }, t("coin.go")) : null]);
      })), h("p.tiny", t("coin.once") + " " + t("coin.judge"))]),
      h("div.card", [h("h3", "🎁 " + t("coin.gifts")), G.gifts.length
        ? h("ul.coin-gifts", G.gifts.map(function (g) { return h("li", [h("span", g.icon + " " + two(g.name).main), h("b", text(g.price))]); }))
        : h("p.muted", t("coin.gifts.none"))]),
      h("div.card", [h("h3", t("coin.log")), c.log.length
        ? h("ul.coin-log", c.log.slice().reverse().slice(0, 20).map(function (l) { const k = l.id.split(":")[0]; return h("li", [h("span", iconOf(k) + " " + t("coin.k." + k)), h("small", new Date(l.at).toLocaleDateString(I.uiLang() === "en" ? "en-GB" : "vi-VN")), h("b", "+" + l.n)]); }))
        : h("p.muted", t("coin.log.none"))])
    ]);
  });

  // ---- 🧩 connect the lessons ----
  const linkOf = function (u) { return LINKS[MQ.book + "/" + u.id] || null; };
  const needs = function (u) { return Math.min(NEED, u.sections.length); };
  const litOf = function (u) { return u.sections.filter(function (s) { return MQ.lamp.of(u, s).state !== "dark"; }).length; };
  const saved = function (u, k) { return MQ.state.get().links[u.id + "/" + k.id] || { pay: 0, text: "", ask: "", seen: false }; };
  const key = function (u, k) { return "link:" + u.id + "/" + k.id; };
  const top = function (D, k) { const r = G.rates; return D.parts.length * r.link + r.linkAll + r.linkChain + (k.own ? r.linkOwn : 0); };
  /** the button in the village */
  function village(u) {
    const D = linkOf(u); if (!D) return null;
    const lit = litOf(u);
    return lit < needs(u) ? h("p.lamp-note", "🧩 " + t("link.locked", { n: needs(u) - lit }))
      : h("button.pet-line.link-open", { type: "button", "data-act": "link", onclick: function () { MQ.ui.go("link", { id: u.id }); } }, ["🧩 ", h("b", t("link.open")), " · 🪙 " + t("coin.upto") + " " + Math.max.apply(null, D.tasks.map(function (k) { return top(D, k); }))]);
  }

  MQ.ui.route("link", function (p) {
    const u = MQ.unit(p.id), D = u && linkOf(u);
    if (!D) { setTimeout(function () { MQ.ui.go("map"); }, 0); return h("div"); }
    const task = D.tasks.find(function (k) { return k.id === p.task; }), back = function () { if (task) MQ.ui.go("link", { id: u.id }); else MQ.ui.go("unit", { id: u.id }); };
    const head = h("header.ss-head", [h("button.ss-x", { type: "button", "aria-label": t("ss.leave"), onclick: back }, "✕"), h("div.ss-where", h("p", "🧩 " + t("link.open")))]);
    const page = function (kids) { return h("section.session.link", [head, h("div.ss-stage", kids)]); };
    if (litOf(u) < needs(u)) return page([h("h1", t("link.open")), h("p.ss-lead", t("link.locked", { n: needs(u) - litOf(u) }))]);
    if (!task) return page([
      h("h1", t("link.title")), h("p.ss-lead", t("link.lead")),
      h("div.link-tasks", D.tasks.map(function (k) {
        return h("button.link-task", { type: "button", "data-task": k.id, onclick: function () { MQ.ui.go("link", { id: u.id, task: k.id }); } }, [h("i", { "aria-hidden": "true" }, k.icon), MQ.ui.bi("span", two(k.q)), h("b", status(key(u, k), top(D, k)))]);
      }))
    ]);
    const old = saved(u, task), out = h("div", { "aria-live": "polite" }), foot = h("div.ss-foot");
    const ask = task.own ? h("input.link-ask", { type: "text", maxLength: 300, value: old.ask, placeholder: t("link.ask"), "aria-label": t("link.ask") }) : null;
    const area = h("textarea.lamp-text", { rows: 8, maxLength: 2000, placeholder: task.own ? t("link.answer") : task.start, "aria-label": t("link.answer") }, old.text);
    const save = function (pay, seen) { MQ.state.update(function (d) { const s = d.links[u.id + "/" + task.id] || { pay: 0, seen: false }; d.links[u.id + "/" + task.id] = { pay: Math.max(s.pay, pay), text: area.value.trim(), ask: ask ? ask.value.trim() : "", seen: s.seen || !!seen }; }); };
    function check() {
      const own = !!task.own, junk = C.junk(area.value), r = C.link(area.value, D.parts), askOk = !own || ask.value.trim().split(/\s+/).length >= 4, now = saved(u, task), ok = askOk && !junk && r.linked >= 2;
      let fresh = false; save(0);
      if (ok && !now.seen) MQ.state.update(function (d) { fresh = C.send(d, key(u, task), { text: area.value, ask: ask ? ask.value : "", max: top(D, task) }, Date.now()); });
      const miss = D.parts.filter(function (_, i) { return !r.got[i]; }), full = top(D, task);
      out.textContent = "";
      out.appendChild(h("div.lamp-model", [
        h("p", h("b", t("link.got", { n: r.linked, of: D.parts.length }) + " · " + status(key(u, task), full))),
        junk ? h("p", "✏️ " + t("coin.junk")) : null,
        h("div.lamp-parts", D.parts.map(function (x, i) { return h("span" + (r.got[i] ? ".on" : ""), (r.got[i] ? "✔ " : "") + x.sec + " " + two(x.name).main); })),
        !askOk ? h("p", "✏️ " + t("link.need.ask")) : null,
        r.got.filter(Boolean).length > r.linked ? h("p", "✏️ " + t("link.need.words")) : null,
        !r.chain ? h("p", "🔗 " + t("link.need.chain")) : null,
        miss.length && !own ? h("div", [h("p", h("b", t("link.think")))].concat(miss.slice(0, 2).map(function (x) { return MQ.ui.bi("p.link-hint", two(x.ask)); }))) : null,
        now.seen ? h("p.lamp-note", t("link.seen")) : h("p", h("b", ok ? "📬 " + t(fresh ? "coin.sent" : "coin.same") : t("link.notyet"))),
        r.linked >= D.parts.length && ok ? h("p", "🎉 " + t("link.full")) : null,
        h("p.lamp-note", t("link.honest"))
      ]));
      if (task.model && !out.querySelector("[data-act=model]")) out.appendChild(h("button.btn.ghost", { type: "button", "data-act": "model", onclick: function (e) { e.currentTarget.remove(); save(0, true); out.appendChild(h("div.lamp-riddle", [h("p.lamp-kicker", t("link.model"))].concat(MQ.ui.bi("p", two(task.model))))); } }, t(now.seen ? "link.model.show" : "link.model.end")));
      out.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    foot.appendChild(h("button.hp-go", { type: "button", "data-act": "check", onclick: check }, t("link.check")));
    return page([h("h1", task.icon + " " + t("link.title")), MQ.ui.bi("p.lamp-q", two(task.q)), said(key(u, task)), ask, h("p.teach-start", [t("teach.tell.start") + " ", h("i", { lang: "en" }, task.start)]), area, foot, out]);
  });

  MQ.purse = { icon: iconOf, status: status, said: said, total: total, later: later, row: row, village: village };
  later();                                                     // work done before coins existed is paid too
})();
