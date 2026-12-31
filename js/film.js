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

  const listed = function (book, sec) { return (MQ.FILM_LIST || []).filter(function (f) { return f.b === book && f.s === String(sec); }); };
  const poster = function (id) { return MQ.ui.h("img", { src: "img/film/" + id + ".jpg", alt: "", loading: "lazy", width: 640, height: 360 }); };

  /** "🎬" after the name of a lesson that has a film (lists of lessons), or null */
  function mark(book, sec) {
    return listed(book, sec).length ? MQ.ui.h("span.film-mark", { title: MQ.t("film.here"), role: "img", "aria-label": MQ.t("film.here") }, "🎬") : null;
  }

  let live = null;                                            // the film playing inside a lesson: one at a time (memory of a phone)
  function stopLive() { if (live) { const l = live; live = null; l(); } }

  // Sound: a phone allows it only when the audio is started inside a tap, so it is woken before the film loads.
  const MUTE = "mathquest.filmMute"; let ears = null;
  const muted = function () { try { return localStorage.getItem(MUTE) === "1"; } catch (e) { return false; } };
  const setMuted = function (m) { try { localStorage.setItem(MUTE, m ? "1" : "0"); } catch (e) { /* private window: not remembered */ } };
  const session = function (type) { try { if (navigator.audioSession) navigator.audioSession.type = type; } catch (e) { /* older phone */ } };   // like a video: heard with the ring switch off
  function wake() {
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return null;
    try { ears = ears || new A(); session("playback"); ears.resume(); } catch (e) { ears = null; }
    return ears;
  }
  function sleep() { if (ears) { const e = ears; setTimeout(function () { if (!playing) { e.suspend(); session("auto"); } }, 300); } }
  let playing = 0;

  /** builds a film inside root; returns a function that ends it */
  function run(id, root, onFilm, onEnd) {
    const t = MQ.t, audio = wake(); let P = null, alive = true; playing++;
    const drop = function () { const p = P; P = null; if (p) p.dispose(); };
    const fail = function () { drop(); root.textContent = ""; root.appendChild(MQ.ui.h("p.film-msg", t("film.fail"))); };
    root.textContent = ""; root.appendChild(MQ.ui.h("p.film-msg", "⏳ " + t("film.loading")));
    Promise.all([import("./film3d/player.js"), import("./film3d/" + id + ".js")]).then(function (m) {
      if (!alive) return null;
      const film = m[1].default, vi = MQ.i18n.uiLang() === "vi";
      if (onFilm) onFilm(vi ? film.title.vi : film.title.en);
      // autoplay: a film opens only by a tap on it, so it starts at once, also with "less motion" switched on
      return m[0].play(root, film, {
        vi: vi, autoplay: true, guess: MQ.lamp ? MQ.lamp.guess(id) : null, onEnd: onEnd, onLost: fail, audio: audio, muted: muted(), onMute: setMuted,
        words: { play: t("film.play"), pause: t("film.pause"), prev: t("film.prev"), next: t("film.next"), seek: t("film.seek"), mute: t("film.mute"), sound: t("film.sound") }
      }).then(function (p) { if (alive) P = p; else p.dispose(); });
    }).catch(function (e) { console.error(e); if (alive) fail(); });
    return function () { if (alive) playing--; alive = false; drop(); if (!playing) sleep(); };
  }

  /** the film as a part of the lesson: a picture that starts the film in its place, in every reading mode */
  function lesson(book, sec, o) {                             // o = { only: film id, onEnd() }
    const h = MQ.ui.h, t = MQ.t, L = http() ? listed(book, sec).filter(function (f) { return !o || f.id === o.only; }) : [];
    if (!L.length) return null;
    return h("section.film-inline", [h("h3", "🎬 " + t("film.lesson"))].concat(L.map(function (f) {
      const box = h("div.film-box"), big = h("button.film-big", { type: "button", onclick: function () { stopLive(); open(f.id); } }, "⛶ " + t("film.big"));
      const rest = function () {
        box.textContent = ""; big.hidden = true;
        box.appendChild(h("button.film-poster", { type: "button", "data-film": f.id, "aria-label": t("film.play") + ": " + name(f), onclick: start }, [poster(f.id), h("span.film-go", { "aria-hidden": "true" }, "▶"), h("span.film-name", name(f))]));
      };
      const start = function () {
        stopLive(); const root = h("div.film-root"); box.textContent = ""; box.appendChild(root); big.hidden = false;
        const end = run(f.id, root, null, o && o.onEnd), ro = new ResizeObserver(function () { if (!root.isConnected && live === stop) stopLive(); });
        const stop = function () { ro.disconnect(); end(); if (box.isConnected) rest(); };
        live = stop; ro.observe(root);                        // leaving the lesson takes the film off the page: end it
      };
      rest();
      return h("div.film-item", [box, h("div.film-more", [big, MQ.say ? MQ.say.button(f.id) : null])]);
    })));
  }

  /** all films, book by book; the book in use comes first */
  function gallery() {
    const h = MQ.ui.h, t = MQ.t, all = MQ.FILM_LIST || [], from = document.activeElement;
    const books = all.map(function (f) { return f.b; }).filter(function (b, i, a) { return a.indexOf(b) === i; }).sort(function (a, b) { return (b === MQ.book) - (a === MQ.book); });
    const x = h("button.film-x", { "aria-label": t("ui.close"), onclick: function () { win.close(); } }, "✕");
    const win = h("dialog.film-win.film-gallery", [h("div.film-in", [h("div.film-top", [h("h2", "🎬 " + t("film.all")), x]), http() ? null : h("p.film-msg", t("film.disk"))].concat(books.map(function (b) {
      return h("section", [h("h3", MQ.bookName(b)), h("div.film-grid", all.filter(function (f) { return f.b === b; }).map(function (f) {
        return h("button.film-card", { "data-film": f.id, disabled: !http(), onclick: function () { open(f.id); } }, [poster(f.id), h("span.film-sec", f.s), h("span", name(f))]);
      }))]);
    })))]);
    win.addEventListener("close", function () { win.remove(); if (from && from.isConnected) from.focus({ preventScroll: true }); });
    document.body.appendChild(win);
    win.showModal();
  }

  /** a film in a window over the page */
  function open(id) {
    const h = MQ.ui.h, t = MQ.t, from = document.activeElement; stopLive();
    const title = h("h3", "🎬"), root = h("div"), x = h("button.film-x", { "aria-label": t("ui.close"), onclick: function () { win.close(); } }, "✕");
    const win = h("dialog.film-win", [h("div.film-in", [h("div.film-top", [title, x]), root, MQ.say ? MQ.say.button(id) : null])]), gone = function () { win.close(); };
    const end = run(id, root, function (n) { title.textContent = "🎬 " + n; });
    win.addEventListener("close", function () {
      end(); win.remove(); window.removeEventListener("hashchange", gone);
      if (from && from.isConnected) from.focus({ preventScroll: true });
    });
    window.addEventListener("hashchange", gone);
    document.body.appendChild(win);
    win.showModal();
  }
  return { wake: wake, session: session, stop: stopLive, IDS: IDS, has: has, button: button, lesson: lesson, mark: mark, gallery: gallery, open: open };
})();
if (typeof module !== "undefined") module.exports = MQ.film;
