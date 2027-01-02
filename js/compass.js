// 🧭 Compass: one place that lists what every part (book) offers and jumps straight to it: the map, the mind
// maps, the exam papers, the crash review. Opened from the HUD on every screen. What a part offers comes from
// data/catalog.js (tools/build_manifest.js), so the other parts need not be loaded to be listed.
(function () {
  const h = MQ.ui.h;
  const t = MQ.t;
  const KEY = "mathquest.goto";

  /** go to a screen of any part; another part needs a reload, so the target is remembered for the boot */
  function jump(book, route, params) {
    if (book === MQ.book && MQ.bookChosen) { MQ.ui.go(route, params || {}); return; }
    try { sessionStorage.setItem(KEY, JSON.stringify({ book: book, route: route, params: params || {} })); }
    catch (e) { console.warn("MathQuest: cannot remember where to go", e); }
    MQ.switchBook(book);
  }

  /** the screen asked for before the reload (once), or null */
  function pending() {
    let raw = null;
    try { raw = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); } catch (e) { return null; }
    if (!raw) return null;
    try {
      const g = JSON.parse(raw);
      const ok = g && g.book === MQ.book && ["map", "mindmaps", "exams", "cram", "unit", "learn", "session", "mistakes", "lamp", "teach", "link", "write", "coins", "parent"].indexOf(g.route) !== -1;
      return ok ? { route: g.route, params: g.params && typeof g.params === "object" ? g.params : {} } : null;
    } catch (e) { return null; }
  }

  const offers = function (b) { return (window.GAME_CATALOG || {})[b] || { units: 0, mindmap: 0, exams: 0, cram: false }; };
  const ITEMS = [
    { route: "map", icon: "🗺️", key: "compass.map", has: function (c) { return c.units; }, count: function (c) { return t("compass.units", { n: c.units }); } },
    { route: "mindmaps", icon: "🧠", key: "mm.title", has: function (c) { return c.mindmap; }, count: function (c) { return t("compass.units", { n: c.mindmap }); } },
    { route: "exams", icon: "📝", key: "exam.title", has: function (c) { return c.exams; }, count: function (c) { return t("compass.papers", { n: c.exams }); } },
    { route: "cram", icon: "⚡", key: "cram.title", has: function (c) { return c.cram; }, count: function () { return ""; } }
  ];

  // ---- 🔎 search: every unit, lesson, key word, glossary term and key idea of the four parts ----
  let indexLoad = null;
  const loadIndex = function () {
    if (!indexLoad) indexLoad = window.GAME_SEARCH ? Promise.resolve(true) : MQ.loadScript("data/search-index.js");
    return indexLoad;
  };
  const KIND = { u: "🏝️", s: "📘", k: "🔑", g: "📖", i: "💡" };
  function resultRow(r, close) {
    const B = MQ.BOOKS[r[0]], both = MQ.i18n.pick(r[4] || r[5], r[4] ? r[5] : null);
    const where = B.short + " · " + t("map.unit", { n: r[1] }) + (r[2] ? " · " + t("place.lesson", { id: r[2] }) : "");
    return h("button.search-row.search-" + r[3], {
      onclick: function () { const to = MQ.search.target(r); close(); jump(to.book, to.route, to.params); }
    }, [
      h("span.compass-ico", { "aria-hidden": "true" }, KIND[r[3]]),
      h("span", [
        r[3] === "i" ? h("span.search-idea", r[5]) : h("b", both.main + (both.sub && both.sub !== both.main ? " · " + both.sub : "")),
        r[3] === "g" && r[6] ? h("span.tiny", r[6]) : null,
        h("span.tiny.search-where", B.emoji + " " + where + " · " + t("search.kind." + r[3]))
      ])
    ]);
  }
  function searchBox(close, lands) {
    const list = h("div.search-list", { hidden: true, "aria-live": "polite" });
    let timer = 0;
    const run = function (q) {
      if (MQ.search.norm(q).length < 2) { list.hidden = true; lands.hidden = false; return; }
      loadIndex().then(function () {
        const hits = MQ.search.find(window.GAME_SEARCH || [], q, 40);
        list.textContent = "";
        list.hidden = false; lands.hidden = true;
        if (!hits.length) list.appendChild(h("p.muted", t("search.none")));
        hits.forEach(function (x) { list.appendChild(resultRow(x.row, close)); });
      });
    };
    const input = h("input.search-input", {
      type: "search", placeholder: t("search.placeholder"), "aria-label": t("search.placeholder"), autocomplete: "off",
      oninput: function (e) { const q = e.target.value; clearTimeout(timer); timer = setTimeout(function () { run(q); }, 120); },
      onkeydown: function (e) { if (e.key === "Enter") { const first = list.querySelector(".search-row"); if (first) first.click(); } }
    });
    setTimeout(function () { input.focus(); loadIndex(); }, 60);
    return [h("div.search-box", [h("span", { "aria-hidden": "true" }, "🔎"), input]), list];
  }

  function open() {
    let close = null;
    const lands = Object.keys(MQ.BOOKS).map(function (b) {
      const c = offers(b), here = b === MQ.book && !!MQ.bookChosen;
      return h("section.compass-land" + (here ? ".here" : ""), { "data-book": b }, [
        h("h3", [MQ.BOOKS[b].emoji + " " + MQ.bookName(b), here ? h("span.compass-here", t("compass.here")) : null]),
        h("p.tiny", MQ.BOOKS[b].book),
        h("div.compass-items", ITEMS.map(function (it) {
          const on = !!it.has(c);
          return h("button.compass-item" + (on ? "" : ".off"), {
            disabled: !on, "data-route": it.route,
            onclick: function () { close(); jump(b, it.route); }
          }, [
            h("span.compass-ico", { "aria-hidden": "true" }, it.icon),
            h("span", [h("b", t(it.key)), h("span.tiny", on ? it.count(c) : t("compass.none"))])
          ]);
        }))
      ]);
    });
    const grid = h("div.compass-lands", lands);
    const shut = function () { close(); };
    close = MQ.ui.modal(h("div.compass", [h("h2", "🧭 " + t("compass.title"))].concat(searchBox(shut, grid), [h("p.tiny.compass-note", t("compass.note")), grid])));
  }

  // "/" opens the compass with the search box ready (not while typing an answer)
  document.addEventListener("keydown", function (e) {
    const el = e.target, typing = el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable);
    if (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !document.querySelector(".modal-back") && MQ.state.get().profile) { e.preventDefault(); open(); }
  });

  MQ.compass = { open: open, jump: jump, pending: pending, offers: offers };
})();
