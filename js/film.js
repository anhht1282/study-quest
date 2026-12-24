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
  return { IDS: IDS, has: has, button: button, open: open };
})();
if (typeof module !== "undefined") module.exports = MQ.film;
