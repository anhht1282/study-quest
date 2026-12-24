// "🎬 3D film" on a simulation card: opens the film of js/film3d/<id>.js in a window over the lesson.
// The films are ES modules, so they need the game served over http (start.bat, GitHub Pages), like the 3D map.
if (typeof window === "undefined") globalThis.window = globalThis;
window.MQ = window.MQ || {};
MQ.film = (function () {
  const IDS = ["circuit", "weight", "eclipse", "sound", "ph", "particles", "numberline", "counters", "matchsticks", "balance", "machine",
    "linegraph", "roundzoom", "placevalue", "percentgrid", "fractionbars", "paintmix", "protractor", "reflectgrid", "transform", "cuboid", "spinner",
    "datastats", "microscope", "keybuilder", "foodweb", "watercycle", "tides", "plates", "echo", "heating", "separate", "titration",
    "sankey", "ammeter", "conductors", "lab-mg", "lab-h2", "lab-co2", "lab-o2", "lab-fes", "lab-cabbage", "lab-soil", "lab-cheek",
    "lab-agar", "lab-candle", "lab-tea", "lab-breathe", "lab-syringe", "lab-peas", "lab-dissolve", "lab-chroma", "lab-diffuse", "lab-prism", "lab-starch",
    "lab-endo", "lab-metalacid", "lab-emag"];
  function has(id) { return IDS.indexOf(id) >= 0 && typeof location !== "undefined" && /^http/.test(location.protocol); }

  /** the button for a simulation card, or null when there is no film (or the game was opened from disk) */
  function button(id) {
    if (!has(id)) return null;
    return MQ.ui.h("button.btn.film-open", { "data-film": id, onclick: function () { open(id); } }, "🎬 " + MQ.t("film.open"));
  }

  const http = function () { return /^http/.test(location.protocol); };
  const name = function (f) { return MQ.i18n.uiLang() === "vi" ? f.vi : f.en; };

  /** the films of one lesson, as buttons at the top of the lesson (every reading mode shows them) */
  function lesson(book, sec) {
    const L = http() ? (MQ.FILM_LIST || []).filter(function (f) { return f.b === book && f.s === String(sec); }) : [];
    return L.length ? MQ.ui.h("div.film-lesson", L.map(function (f) {
      return MQ.ui.h("button.btn", { "data-film": f.id, onclick: function () { open(f.id); } }, "🎬 " + MQ.t("film.one") + ": " + name(f));
    })) : null;
  }

  /** all films, book by book; the book in use comes first */
  function gallery() {
    const h = MQ.ui.h, t = MQ.t, all = MQ.FILM_LIST || [], from = document.activeElement;
    const books = all.map(function (f) { return f.b; }).filter(function (b, i, a) { return a.indexOf(b) === i; }).sort(function (a, b) { return (b === MQ.book) - (a === MQ.book); });
    const x = h("button.film-x", { "aria-label": t("ui.close"), onclick: function () { win.close(); } }, "✕");
    const win = h("dialog.film-win.film-gallery", [h("div.film-in", [h("div.film-top", [h("h2", "🎬 " + t("film.all")), x]), http() ? null : h("p.film-msg", t("film.disk"))].concat(books.map(function (b) {
      return h("section", [h("h3", t("book." + b + ".real")), h("div.film-grid", all.filter(function (f) { return f.b === b; }).map(function (f) {
        return h("button.film-card", { "data-film": f.id, disabled: !http(), onclick: function () { open(f.id); } }, [h("span.film-sec", f.s), h("span", name(f))]);
      }))]);
    })))]);
    win.addEventListener("close", function () { win.remove(); if (from && from.isConnected) from.focus({ preventScroll: true }); });
    document.body.appendChild(win);
    win.showModal();
  }

  function open(id) {
    const h = MQ.ui.h, t = MQ.t, from = document.activeElement;
    let P = null, alive = true;
    const title = h("h3", "🎬"), root = h("div", [h("p.film-msg", "⏳ " + t("film.loading"))]);
    const x = h("button.film-x", { "aria-label": t("ui.close"), onclick: function () { win.close(); } }, "✕");
    const win = h("dialog.film-win", [h("div.film-in", [h("div.film-top", [title, x]), root])]);
    const drop = function () { const p = P; P = null; if (p) p.dispose(); };
    const fail = function () { drop(); root.textContent = ""; root.appendChild(h("p.film-msg", t("film.fail"))); };
    const gone = function () { win.close(); };
    win.addEventListener("close", function () {
      alive = false; drop(); win.remove(); window.removeEventListener("hashchange", gone);
      if (from && from.isConnected) from.focus({ preventScroll: true });
    });
    window.addEventListener("hashchange", gone);
    document.body.appendChild(win);
    win.showModal();
    Promise.all([import("./film3d/player.js"), import("./film3d/" + id + ".js")]).then(function (m) {
      if (!alive) return null;
      const film = m[1].default, vi = MQ.i18n.uiLang() === "vi", still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      title.textContent = "🎬 " + (vi ? film.title.vi : film.title.en);
      return m[0].play(root, film, {
        vi: vi, autoplay: !still, onLost: fail,
        words: { play: t("film.play"), pause: t("film.pause"), prev: t("film.prev"), next: t("film.next"), seek: t("film.seek") }
      }).then(function (p) { if (alive) P = p; else p.dispose(); });
    }).catch(function (e) { console.error(e); if (alive) fail(); });
  }
  return { IDS: IDS, has: has, button: button, lesson: lesson, gallery: gallery, open: open };
})();
if (typeof module !== "undefined") module.exports = MQ.film;
