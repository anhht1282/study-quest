// ✍️ English: one piece of the learner's own writing for every lesson (data/write.js). The game only checks that there is real English to
// read; the parents' stars decide the coins (js/view-parent.js).
(function () {
  const h = MQ.ui.h, t = MQ.t, I = MQ.i18n, C = MQ.coins, NEED = 30;
  const all = function () { return (window.GAME_WRITE || {})[MQ.book] || null; };
  const two = function (p) { return I.pick(p[0], p[1]); };
  const has = function (sec) { return !!(all() && all()[sec]); };
  const draft = function (sec) { return (MQ.state.get().sent["write:" + sec] || {}).text || ""; };
  /** the button on the lesson card */
  const line = function (sec) { return has(sec) ? h("button.pet-line.write-open", { type: "button", "data-act": "write", onclick: function () { MQ.ui.go("write", { sec: sec }); } }, ["✍️ ", h("b", t("write.open")), " · " + MQ.purse.status("write:" + sec, window.GAME_COINS.rates.write)]) : null; };

  MQ.ui.route("write", function (p) {
    const W = all(), w = W && W[p.sec];
    if (!W) { setTimeout(function () { MQ.ui.go("map"); }, 0); return h("div"); }
    const head = h("header.ss-head", [h("button.ss-x", { type: "button", "aria-label": t("ss.leave"), onclick: function () { if (w && p.list) MQ.ui.go("write"); else if (w) MQ.ui.go("unit", { id: Number(p.sec.split(".")[0]), at: p.sec }); else MQ.ui.go("coins"); } }, "✕"), h("div.ss-where", h("p", "✍️ " + t("write.open")))]);
    const page = function (kids) { return h("section.session.link", [head, h("div.ss-stage", kids)]); };
    if (!w) return page([h("h1", t("write.title")), h("p.ss-lead", t("write.lead"))].concat(MQ.units().map(function (u) {
      return h("details", { open: u.sections.some(function (s) { return s.id === (MQ.state.get().last || {}).s; }) || null }, [h("summary", h("b", u.id + ". " + I.pick(u.title, u.titleVi).main)), h("div.link-tasks", u.sections.filter(function (s) { return has(s.id); }).map(function (s) {
        return h("button.link-task", { type: "button", "data-sec": s.id, onclick: function () { MQ.ui.go("write", { sec: s.id, list: 1 }); } }, [h("i", { "aria-hidden": "true" }, W[s.id][0]), MQ.ui.bi("span", two([W[s.id][1], W[s.id][2]])), h("b", MQ.purse.status("write:" + s.id, window.GAME_COINS.rates.write))]);
      }))]);
    })));
    const id = "write:" + p.sec, note = h("p.teach-note", { role: "status" }), n = h("span");
    const area = h("textarea.lamp-text", { rows: 10, maxLength: 2000, lang: "en", placeholder: "…", "aria-label": t("write.yours") }, draft(p.sec));
    const tell = function () { n.textContent = t("write.count", { n: C.count(area.value), of: NEED }); };
    area.addEventListener("input", tell); tell();
    function hand() {
      const s = area.value;
      if (C.count(s) < NEED) { note.textContent = t("write.short", { n: NEED }); return; }
      if (C.junk(s)) { note.textContent = t("coin.junk"); return; }
      if (C.viet(s)) { note.textContent = t("write.english"); return; }
      let fresh = false; MQ.state.update(function (d) { fresh = C.send(d, id, { text: s, max: window.GAME_COINS.rates.write }, Date.now()); });
      note.textContent = t(fresh ? "coin.sent" : "coin.same"); state.textContent = MQ.purse.status(id, window.GAME_COINS.rates.write);
    }
    const state = h("p.write-state", MQ.purse.status(id, window.GAME_COINS.rates.write));
    return page([h("h1", w[0] + " " + t("write.title")), MQ.ui.bi("p.lamp-q", two([w[1], w[2]])), h("p.link-hint", "✨ " + w[3]), MQ.purse.said(id), area, h("p.lamp-note", n), h("div.ss-foot", h("button.hp-go", { type: "button", "data-act": "hand", onclick: hand }, t("coin.hand"))), note, state]);
  });
  MQ.writing = { has: has, line: line };
})();
