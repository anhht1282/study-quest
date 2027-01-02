// 🪙 The purse: one for all books. It pays new work a moment after it was saved (MQ.purse.later, called by js/state.js) and shows where
// coins come from. Exchanging them for presents comes later (gifts in data/coins.js). Also 🧩 "Connect the lessons" (data/link.js).
(function () {
  const h = MQ.ui.h, t = MQ.t, I = MQ.i18n, C = MQ.coins, G = window.GAME_COINS, LINKS = window.GAME_LINK || {}, NEED = 3;     // NEED: houses lit before the lessons are connected
  const two = function (p) { return I.pick(p[0], p[1]); };
  const KINDS = [["link", "🧩", 1], ["quest", "🚀", 1], ["project", "🔭", 1], ["boss", "🐉", 0], ["teach", "🎓", 1], ["own", "✏️", 1], ["long", "🌟", 0], ["lit", "🏮", 0]];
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
  const text = function (n) { return t("coin.n", { n: n }); };
  const row = function () { return h("button.hp-review.coin-row", { "data-act": "coins", onclick: function () { MQ.ui.go("coins"); } }, [h("span", "🪙 " + text(total())), h("b", t("coin.more"))]); };

  MQ.ui.route("coins", function () {
    const c = MQ.state.get().coins, r = G.rates, labs = MQ.units().filter(linkOf), lab = labs.find(function (u) { return litOf(u) >= needs(u); }) || labs[0];
    const most = { link: labs.reduce(function (n, u) { const D = linkOf(u); return Math.max(n, top(D, { own: true })); }, 0), quest: r.quest * 20, project: r.project, boss: r.boss, teach: r.teach, own: r.own, long: r.long, lit: r.lit };
    const go = { link: lab ? function () { MQ.ui.go("link", { id: lab.id }); } : null, own: function () { MQ.ui.go("creator"); } };
    return h("section.coins", [
      h("h1", "🪙 " + text(total())), h("p.muted", t("coin.about")),
      h("div.card", [h("h3", t("coin.ways")), h("ul.coin-ways", KINDS.filter(function (k) { return k[0] !== "link" || lab; }).filter(function (k) { return MQ.units().some(MQ.lamp.has) || ["teach", "long", "lit"].indexOf(k[0]) < 0; }).map(function (k) {
        return h("li" + (k[2] ? ".big" : ""), [h("i", { "aria-hidden": "true" }, k[1]), h("span", [h("b", t("coin.k." + k[0])), h("small", t("coin.how." + k[0]))]), h("em", (["link", "quest"].indexOf(k[0]) >= 0 ? t("coin.upto") + " " : "+") + most[k[0]]),
          go[k[0]] ? h("button.btn.ghost", { "data-act": "go-" + k[0], onclick: go[k[0]] }, t("coin.go")) : null]);
      })), h("p.tiny", t("coin.once"))]),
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
        const s = saved(u, k);
        return h("button.link-task", { type: "button", "data-task": k.id, onclick: function () { MQ.ui.go("link", { id: u.id, task: k.id }); } }, [h("i", { "aria-hidden": "true" }, k.icon), MQ.ui.bi("span", two(k.q)), h("b", "🪙 " + s.pay + "/" + top(D, k))]);
      }))
    ]);
    const old = saved(u, task), out = h("div", { "aria-live": "polite" }), foot = h("div.ss-foot");
    const ask = task.own ? h("input.link-ask", { type: "text", maxLength: 300, value: old.ask, placeholder: t("link.ask"), "aria-label": t("link.ask") }) : null;
    const area = h("textarea.lamp-text", { rows: 8, maxLength: 2000, placeholder: task.own ? t("link.answer") : task.start, "aria-label": t("link.answer") }, old.text);
    const save = function (pay, seen) { MQ.state.update(function (d) { const s = d.links[u.id + "/" + task.id] || { pay: 0, seen: false }; d.links[u.id + "/" + task.id] = { pay: Math.max(s.pay, pay), text: area.value.trim(), ask: ask ? ask.value.trim() : "", seen: s.seen || !!seen }; }); };
    function check() {
      const own = !!task.own, r = C.link(area.value, D.parts), askOk = !own || ask.value.trim().split(/\s+/).length >= 4, now = saved(u, task), worth = askOk ? C.linkPay(r, D.parts.length, own, G.rates) : 0;
      save(now.seen ? 0 : worth);
      const miss = D.parts.filter(function (_, i) { return !r.got[i]; }), best = saved(u, task).pay, full = top(D, task);
      out.textContent = "";
      out.appendChild(h("div.lamp-model", [
        h("p", h("b", t("link.got", { n: r.linked, of: D.parts.length }) + " · 🪙 " + best + "/" + full)),
        h("div.lamp-parts", D.parts.map(function (x, i) { return h("span" + (r.got[i] ? ".on" : ""), (r.got[i] ? "✔ " : "") + x.sec + " " + two(x.name).main); })),
        !askOk ? h("p", "✏️ " + t("link.need.ask")) : null,
        r.got.filter(Boolean).length > r.linked ? h("p", "✏️ " + t("link.need.words")) : null,
        !r.chain ? h("p", "🔗 " + t("link.need.chain")) : null,
        miss.length && !own ? h("div", [h("p", h("b", t("link.think")))].concat(miss.slice(0, 2).map(function (x) { return MQ.ui.bi("p.link-hint", two(x.ask)); }))) : null,
        worth >= full ? h("p", h("b", "🎉 " + t("link.full"))) : h("p.lamp-note", t(now.seen ? "link.seen" : "link.again")),
        h("p.lamp-note", t("link.honest"))
      ]));
      if (task.model && !out.querySelector("[data-act=model]")) out.appendChild(h("button.btn.ghost", { type: "button", "data-act": "model", onclick: function (e) { e.currentTarget.remove(); save(0, true); out.appendChild(h("div.lamp-riddle", [h("p.lamp-kicker", t("link.model"))].concat(MQ.ui.bi("p", two(task.model))))); } }, t(best >= full || now.seen ? "link.model.show" : "link.model.end")));
      out.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    foot.appendChild(h("button.hp-go", { type: "button", "data-act": "check", onclick: check }, t("link.check")));
    return page([h("h1", task.icon + " " + t("link.title")), MQ.ui.bi("p.lamp-q", two(task.q)), ask, h("p.teach-start", [t("teach.tell.start") + " ", h("i", { lang: "en" }, task.start)]), area, foot, out]);
  });

  MQ.purse = { total: total, later: later, row: row, village: village };
  later();                                                     // work done before coins existed is paid too
})();
