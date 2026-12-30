// 🧩 The notebook of questions to sort out (rules: js/mistakes.js). Route "mistakes" = the book in use; the run itself is
// the practice screen with { fix: 1 } (js/view-play.js).
(function () {
  const h = MQ.ui.h, t = MQ.t, I = MQ.i18n, M = MQ.mistakes, LIST = 30;
  const today = function () { return MQ.review.dayIndex(Date.now()); };

  function find(e) {
    const u = MQ.units().find(function (x) { return x.id === e.unit; });
    if (!u) return null;
    const sec = u.sections.find(function (s) { return s.questions.some(function (q) { return q.id === e.id; }); });
    const q = (sec ? sec.questions : (u.challenge && u.challenge.questions) || []).find(function (x) { return x.id === e.id; });
    return q ? { entry: e, unit: u, sec: sec || null, q: q } : null;
  }
  const all = function () { return M.entries(MQ.state.get()).map(find).filter(Boolean); };
  const dueNow = function () { const d = today(); return all().filter(function (x) { return M.isDue(x.entry, d); }); };

  /** questions of today's run, with new numbers where the question can have them */
  function run() {
    const d = today();
    return dueNow().slice(0, M.RUN).map(function (x) {
      const v = MQ.variants ? MQ.variants.make(x.q, "fix|" + x.entry.ok + "|" + d) : null;
      return v ? Object.assign({}, x, { q: v }) : x;
    });
  }

  function saved(b) {
    if (b === MQ.book) return MQ.state.get();
    try { return JSON.parse(localStorage.getItem("mathquest" + b + ".v1") || "null"); } catch (e) { return null; }
  }
  /** { "7": { all, due }, … } for the books that have something */
  function books() {
    const out = {};
    Object.keys(MQ.BOOKS).forEach(function (b) { const c = M.count(saved(b), today()); if (c.all) out[b] = c; });
    return out;
  }
  /** a row for the home screen (all books) or for the page of one book; null when there is nothing to show */
  function row(book) {
    const per = books(), keys = book ? [book].filter(function (b) { return per[b]; }) : Object.keys(per).filter(function (b) { return per[b].due; });
    if (!keys.length) return null;
    keys.sort(function (a, b) { return per[b].due - per[a].due; });
    const due = keys.reduce(function (n, b) { return n + per[b].due; }, 0);
    return h("button.hp-review.hp-fix", { "data-act": "fix", onclick: function () { MQ.compass.jump(keys[0], "mistakes"); } }, [
      h("span", "🧩 " + (due ? t("fix.row", { n: due }) : t("fix.waiting", { n: per[keys[0]].all }))), h("b", t(due ? "fix.go" : "fix.see"))
    ]);
  }

  /** asked once under the solution after a wrong try; optional */
  function whyBox(unitId, q) {
    const box = h("div.fix-why", [h("p", t("fix.why"))]);
    box.appendChild(h("div.chips", M.REASONS.map(function (r) {
      return h("button.chip", { type: "button", onclick: function (e) {
        MQ.state.mistakeWhy(unitId, q.id, r);
        box.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("on", c === e.currentTarget); });
      } }, t("fix.why." + r));
    })));
    return box;
  }

  function given(x) {
    const g = x.entry.given;
    if (typeof g === "string") return g;
    if (!Array.isArray(g) || !x.q.choices) return "";
    const c = I.pair(x.unit, "q." + x.q.id + ".choices", x.q.choices).main;
    return g.map(function (i) { return c[i]; }).filter(Boolean).join("; ");
  }
  function when(e) {
    const n = e.due - today();
    return n <= 0 ? t("fix.today") : n === 1 ? t("fix.tomorrow") : t("fix.inDays", { n: n });
  }
  function card(x) {
    const e = x.entry, title = x.sec ? I.pick(x.sec.title, x.sec.titleVi).main : t("boss.kicker"), g = given(x);
    return h("li.fix-item", [
      h("p.fix-where", (x.sec ? t("home.lesson", { n: x.sec.id }) : t("home.unit", { n: x.unit.id })) + " · " + title),
      MQ.ui.bi("p.fix-q", I.pair(x.unit, "q." + x.q.id + ".q", x.q.q)),
      g ? h("p.fix-note", t("fix.given") + " " + g) : null,
      e.why ? h("p.fix-note", t("fix.because") + " " + t("fix.why." + e.why).toLowerCase()) : null,
      h("p.fix-note.fix-state", [h("span.fix-dots", { role: "img", "aria-label": t("fix.clean", { n: e.ok }) }, [h("i" + (e.ok ? ".on" : "")), h("i")]), t("fix.clean", { n: e.ok }) + " · " + when(e)]),
      x.sec ? h("button.fix-lesson", { type: "button", onclick: function () { MQ.ui.go("learn", { id: x.unit.id, sec: x.sec.id }); } }, t("fix.lesson")) : null
    ]);
  }

  MQ.ui.route("mistakes", function () {
    const list = all(), due = dueNow().length, per = books(), done = MQ.state.get().sorted || 0;
    const others = Object.keys(per).filter(function (b) { return b !== MQ.book; });
    return h("section.fixbook", [
      h("p.fix-where", MQ.bookName(MQ.book)),
      h("h1", t("fix.title")),
      h("p.fix-lead", t(list.length ? "fix.lead" : "fix.empty")),
      due ? h("button.hp-go", { type: "button", "data-act": "fix-run", onclick: function () { MQ.ui.go("play", { fix: 1 }); } }, t("fix.start", { n: Math.min(due, M.RUN) }))
        : list.length ? h("p.fix-rest", t("fix.rest", { when: when(list[0].entry).toLowerCase() })) : null,
      done ? h("p.fix-done", "🏅 " + t("fix.done", { n: done })) : null,
      others.length ? h("div.fix-others", [h("h2", t("fix.others")), h("div.chips", others.map(function (b) {
        return h("button.chip", { type: "button", onclick: function () { MQ.compass.jump(b, "mistakes"); } }, MQ.bookName(b) + " · " + per[b].all);
      }))]) : null,
      list.length ? h("h2", t("fix.list", { n: list.length })) : null,
      list.length ? h("ul.fix-list", list.slice(0, LIST).map(card)) : null,
      list.length > LIST ? h("p.fix-note", t("fix.more", { n: list.length - LIST })) : null
    ]);
  });

  Object.assign(M, { run: run, row: row, whyBox: whyBox });
})();
