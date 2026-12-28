// 🗺️ The 3D map of a book ("map3d", opened from its page) and the 3D world of the five books ("islands").
// This file decides between 3D and the flat screens (MQ.flat, view-home.js), builds the HTML around the
// canvas (cards, labels, logbook) and turns progress into a scene description for js/world3d/*.
// The 3D code is loaded only when needed; if it cannot run, the flat screens are shown. Guide: WORLD_GUIDE.md
(function () {
  const h = MQ.ui.h;
  const t = MQ.t;
  const I = MQ.i18n;
  const W = MQ.world;
  const txt = function (p) { return I.pick(p.en, p.vi); };          // { vi, en } → { main, sub } for the mode

  const COLOR = {
    "s-num": 0xe2674f, "s-alg": 0x7a5cc7, "s-geo": 0x1f9a8a, "s-sta": 0xd99a1e, "s-bio": 0x3f9142, "s-chem": 0xc4572e,
    "s-phys": 0x3a6fc4, "s-earth": 0x9a6b2f, "s-fic": 0x8a4fb8, "s-nf": 0x2a8a8a, "s-pd": 0xc2477a
  };

  let failed = false, webgl = null;
  function hasWebGL() {
    if (webgl === null) {
      try { const c = document.createElement("canvas"); webgl = !!(c.getContext("webgl2") || c.getContext("webgl")); }
      catch (e) { webgl = false; }
    }
    return webgl;
  }
  // ES modules cannot load from file://, so a game opened straight from disk keeps the flat screens.
  const possible = function () { return !failed && location.protocol !== "file:" && hasWebGL(); };
  // Reduced motion (a device setting) makes the list the default; the learner can still switch the 3D map on.
  const use3d = function () { return possible() && (W.chosen() || (MQ.fx.reduced() ? "list" : "3d")) === "3d"; };

  function toggle(to) {
    return h("button.btn.ghost.world-toggle", {
      "data-act": "map-mode", onclick: function () { W.setMode(to); MQ.ui.refresh(); }
    }, t(to === "list" ? "world.toggle.list" : "world.toggle.map"));
  }
  function flat(view) {
    return possible() ? h("div.world-flat", [h("div.world-flatbar", [toggle("3d")]), view]) : view;
  }
  // The 3D scene could not start (file://, no WebGL, context lost): fall back for the rest of the visit.
  function giveUp(e) {
    console.warn("MathQuest: 3D map unavailable, using the list", e);
    failed = true;
    MQ.ui.refresh();                                         // go() runs the screen clean-up (MQ.ui.leave) first
  }

  /** the frame every 3D screen shares; returns its parts */
  function shell(top) {
    const canvas = h("canvas.world-canvas", { "aria-hidden": "true" });
    const labels = h("div.world-labels", { "aria-hidden": "true" });
    const card = h("div.world-card", { hidden: true, role: "dialog", "aria-live": "polite" });
    const a11y = h("nav.world-a11y", { "aria-label": t("world.a11y") });
    const loading = h("p.world-loading", t("world.loading"));
    const hud = document.getElementById("hud");
    const el = h("section.world", [
      canvas, labels, h("div.world-top", top), h("p.world-hint", t("world.hint")), a11y, card, loading
    ]);
    const fit = function () { el.style.setProperty("--hud-h", (hud ? hud.offsetHeight : 0) + "px"); };
    fit();
    requestAnimationFrame(fit);                              // the HUD is drawn after the route returns
    window.addEventListener("resize", fit);
    const ro = hud && typeof ResizeObserver !== "undefined" ? new ResizeObserver(fit) : null;   // late fonts, wrapping
    if (ro) ro.observe(hud);
    return {
      el: el, canvas: canvas, labels: labels, card: card, a11y: a11y, loading: loading,
      off: function () { window.removeEventListener("resize", fit); if (ro) ro.disconnect(); }
    };
  }
  function showCard(card, kids) {
    card.textContent = "";
    if (!kids) { card.hidden = true; return; }
    card.hidden = false;
    [].concat(kids).forEach(function (k) { if (k) card.appendChild(k); });
    card.appendChild(h("button.btn.ghost.world-card-x", { "aria-label": t("ui.close"), onclick: function () { card.hidden = true; } }, "✕"));
    MQ.fx.pop(card, "world-card-in");
    const main = card.querySelector(".btn.big") || card.querySelector(".btn:not(.world-card-x)");
    if (main) main.focus({ preventScroll: true });          // keyboard: Enter goes in, without tabbing through the place list
  }

  /** starts a scene module inside a shell; handles leaving early, load errors and clean-up */
  function start(sh, file, makeDesc, onReady) {
    let alive = true, scene = null;
    MQ.ui.leave = function () {
      alive = false;
      sh.off();
      if (scene) scene.dispose();
      else if (sh.canvas.__engine) sh.canvas.__engine.dispose();   // the scene failed while being built
    };
    import("./world3d/" + file).then(function (mod) {
      if (!alive) return;
      scene = mod.mount(sh.canvas, sh.labels, makeDesc(function () { if (alive) giveUp("context lost"); }));
      (scene.ready || Promise.resolve()).then(function () { sh.loading.remove(); });
      onReady(scene);
    }).catch(function (e) { if (alive) giveUp(e); });
  }

  // ================= Names and links that come from the books =================
  // The map shows what the Learner's Books call things: the real name of each part, unit and lesson, the pages,
  // and the paper questions that test them (data/exam-links.js). Story names are not used on the map.
  const BOOK_COLOR = { "7": 0xe2674f, "8": 0x7a5cc7, "s7": 0x3f9142, "s8": 0x3a5fc4, "e8": 0x2a8a8a };
  const bookName = MQ.bookName;
  const titleOf = function (u) { return I.pick(u.title, u.titleVi); };
  const pagesOf = function (u) { return (u.pages || []).length ? t("unit.pages", { p: u.pages.join("–") }) : ""; };
  const calm = function (a) { return { time: a.time, weather: "clear", visitor: "none" }; };   // the sky follows the clock, nothing else

  /** paper questions that test a unit (sec omitted) or one lesson: { n, refs: [[examId, questionId, vi, en]] } */
  function examLinks(unitId, secId) {
    const all = (window.GAME_EXAM_LINKS || {})[MQ.book] || {};
    const out = { n: 0, refs: [] }, seen = {};
    Object.keys(all).forEach(function (k) {
      const p = k.split("/");
      if (Number(p[0]) !== Number(unitId) || (secId != null && p[1] !== String(secId))) return;
      out.n += all[k][0];
      all[k][1].forEach(function (r) { const id = r[0] + "|" + r[1]; if (!seen[id]) { seen[id] = 1; out.refs.push(r); } });
    });
    return out;
  }
  function examBlock(unitId, secId) {
    const L = examLinks(unitId, secId);
    if (!L.n) return null;
    return h("div.world-exam", [
      h("p.kicker", "📝 " + t("place.exam", { n: L.n })),
      h("div.world-lessons", L.refs.slice(0, 4).map(function (r) {
        const topic = I.pick(r[3] || r[2], r[3] ? r[2] : null);
        return h("button.world-lesson", { onclick: function () { MQ.ui.go("exam", { id: r[0], q: r[1] }); } }, [h("b", r[1]), " " + (topic.main || r[0])]);
      }))
    ]);
  }

  // ================= Tier 1: the four books =================
  function offersLine(b) {
    const c = MQ.compass.offers(b);
    return ["📖 " + t("compass.units", { n: c.units }), c.mindmap ? "🧠 " + t("mm.title") : null, c.exams ? "📝 " + t("compass.papers", { n: c.exams }) : null,
      c.cram ? "⚡ " + t("cram.title") : null].filter(Boolean).join(" · ");
  }
  // No 3D on this device: the page of the book instead.
  function noMap() { setTimeout(function () { MQ.ui.go("map"); }, 0); return h("div"); }
  MQ.ui.route("islands", function () {
    if (!possible()) return noMap();
    const name = MQ.state.get().profile.name;
    const sh = shell([
      h("div.world-title", [h("h1", t("books.title", { name: name }))]),
      h("div.world-tools", [h("button.btn.ghost", { "data-act": "home", onclick: function () { MQ.ui.go("books"); } }, "← " + t("home.home"))])
    ]);
    let scene = null, busy = false;

    function enter(b) {
      if (busy) return;
      busy = true;
      const go = function () { MQ.compass.jump(b, "map3d"); };
      if (scene) scene.enter(b).then(function (ok) { if (ok) go(); }); else go();
    }
    function pick(b) {
      if (busy) return;
      if (!b || !MQ.BOOKS[b]) { showCard(sh.card, null); if (scene) scene.focus(null); return; }
      const sum = MQ.bookSummary(b);
      showCard(sh.card, [
        h("p.kicker", MQ.BOOKS[b].emoji + " Cambridge Lower Secondary · " + MQ.BOOKS[b].stage),
        h("h2", bookName(b)),
        h("p", MQ.BOOKS[b].book),
        h("p.tiny.world-blurb", t("book." + b + ".blurb")),
        h("p.tiny.world-has", offersLine(b)),
        h("p.world-stat", sum.solved ? t("books.stats", { n: sum.solved, xp: sum.xp }) : t("books.new")),
        h("button.btn.big", { "data-act": "enter-land", onclick: function () { enter(b); } }, t("place.openBook") + " →")
      ]);
      if (scene) scene.focus(b);
    }
    Object.keys(MQ.BOOKS).forEach(function (b) {
      sh.a11y.appendChild(h("button", { "data-land": b, onclick: function () { pick(b); } }, bookName(b) + " · " + MQ.BOOKS[b].book));
    });

    start(sh, "scene-world.js", function (onLost) {
      return {
        lands: Object.keys(MQ.BOOKS).map(function (b) {
          const sum = MQ.bookSummary(b), c = MQ.compass.offers(b);
          return {
            id: b, label: MQ.BOOKS[b].emoji + " " + bookName(b), started: sum.solved > 0, current: b === MQ.book && !!MQ.bookChosen,
            color: BOOK_COLOR[b] || 0x1f7a8c, tag: MQ.BOOKS[b].emoji, title: bookName(b), sub: MQ.BOOKS[b].book,
            foot: t("compass.units", { n: c.units }) + (c.exams ? " · " + t("compass.papers", { n: c.exams }) : ""), right: sum.solved ? "✔ " + sum.solved : ""
          };
        }),
        ambience: W.ambience(new Date()),
        avatarSvg: MQ.avatar.svg(MQ.ui.charOf(MQ.state.get().profile), "happy"),
        onPick: pick, onLost: onLost
      };
    }, function (s) { scene = s; });
    return sh.el;
  });

  // ================= Tier 2: one book =================
  const strandKey = function (u) {
    const ks = Object.keys(MQ.STRAND);
    return ks.find(function (k) { return (u.strand || "").indexOf(k) === 0; }) || ks[0];
  };

  /** the units of the book with the learner's progress and what it has unlocked, as plain data */
  function survey() {
    const units = MQ.units();
    const S = MQ.state;
    const infos = {}, levels = {};
    units.forEach(function (u) { infos["u" + u.id] = W.unitInfo(u, S); levels["u" + u.id] = W.level(infos["u" + u.id]); });
    const secrets = W.secrets(units, infos, strandKey);
    return { units: units, infos: infos, levels: levels, secrets: secrets };
  }
  function secretName(s) {
    const L = MQ.worldLore;
    if (s.type === "chest") { const c = (L.chests[MQ.book] || {})[s.unit]; return c ? txt(c.title) : { main: t("world.chest.title", { n: s.unit }), sub: null }; }
    if (s.type === "legend") { const g = (L.legends[MQ.book] || {})[s.strand]; return g ? txt(g.name) : { main: t("world.legend.kicker"), sub: null }; }
    return txt(L[s.type].name);
  }
  function secretHint(s, sv) {
    if (s.type === "chest") return t((sv.infos["u" + s.unit] || {}).hasBoss ? "world.hint.chestBoss" : "world.hint.chest", { n: s.unit });
    if (s.type === "legend") return t("world.hint.legend", { s: t(MQ.STRAND[s.strand].key) });
    return t(s.type === "portal" ? "world.hint.portal" : "world.hint.summit");
  }
  const secretEmoji = function (s) {
    if (s.type === "chest") return "🎁";
    if (s.type === "legend") return ((MQ.worldLore.legends[MQ.book] || {})[s.strand] || {}).emoji || "🐉";
    return s.type === "portal" ? "🌀" : "🏔️";
  };

  // 📜 Logbook: what has been found, and how to find the rest (nothing depends on luck)
  function logbook(sv, pick) {
    let close = null;
    const opened = MQ.state.get().world.secrets;
    const rows = sv.secrets.map(function (s) {
      const got = !!opened[s.id];
      const open = got || s.ready;                           // found or waiting: the row leads to it on the map
      return h((open ? "button" : "div") + ".world-log-row" + (got ? ".got" : s.ready ? ".ready" : ""), {
        type: open ? "button" : null, onclick: open ? function () { close(); pick(s.id); } : null
      }, [
        h("span.world-log-ico", got || s.ready ? secretEmoji(s) : "❔"),
        h("span", [
          got ? MQ.ui.bi("b", secretName(s)) : h("b", s.ready ? t("world.log.waiting") : "???"),
          h("span.tiny", got ? "" : secretHint(s, sv))
        ])
      ]);
    });
    close = MQ.ui.modal(h("div.world-log", [
      h("h2", "📜 " + t("world.log")),
      h("p.tiny", t("world.log.note")),
      h("div.world-log-list", rows)
    ]));
  }

  function openSecret(s, sv, scene) {
    const L = MQ.worldLore;
    if (s.type === "legend" && !(L.legends[MQ.book] || {})[s.strand]) return;
    const first = MQ.state.worldOpen(s.id);
    if (s.type === "chest") {
      const c = (L.chests[MQ.book] || {})[s.unit];
      if (scene) scene.openChest(s.id);
      if (first) MQ.fx.confetti(null, 30);
      MQ.ui.modal(h("div.world-secret", [
        h("p.kicker", "🎁 " + t("world.chest.title", { n: s.unit })),
        c ? MQ.ui.bi("h2", txt(c.title)) : null,
        c ? MQ.ui.bi("p", txt(c.text)) : null
      ]));
    } else if (s.type === "legend") {
      const g = (L.legends[MQ.book] || {})[s.strand];
      if (!g) return;
      const ans = h("div.world-answer", { hidden: true }, [MQ.ui.bi("p", txt(g.answer))]);
      MQ.ui.modal(h("div.world-secret", [
        h("p.kicker", t("world.legend.kicker") + " · " + t(MQ.STRAND[s.strand].key)),
        h("h2", [g.emoji + " ", MQ.ui.bi("span", txt(g.name))]),
        MQ.ui.bi("p", txt(g.riddle)),
        h("p.tiny", t("world.legend.note")),
        h("button.btn.ghost", { onclick: function (e) { ans.hidden = false; e.currentTarget.remove(); } }, t("world.legend.show")),
        ans
      ]));
    } else {
      MQ.ui.modal(h("div.world-secret", [h("h2", [secretEmoji(s) + " ", MQ.ui.bi("span", txt(L[s.type].name))]), MQ.ui.bi("p", txt(L[s.type].desc))]));
    }
  }

  MQ.ui.route("map3d", function (params) {
    if (!possible() || !MQ.units().length) return noMap();
    const d = MQ.state.get();
    const sv = survey();
    const units = sv.units;
    const next = units.find(function (u) { return MQ.state.unitProgress(u) < 0.6; }) || null;
    const pos = W.layout(units.length);
    const pend = W.pending(sv.levels, sv.secrets, d.world);
    const isNew = {};
    pend.events.forEach(function (e) { if (e.type === "secret") isNew[e.id] = true; });
    const fromOf = {};                                       // the level each landmark starts at, before the events play
    pend.events.forEach(function (e) { if (e.type !== "secret") fromOf["u" + e.unit] = d.world.seen["u" + e.unit] || 0; });
    MQ.state.worldMark(pend.seen, pend.shown);               // marked at once, so leaving early never replays them

    let scene = null, filter = "all";
    const foundCount = function () { const o = MQ.state.get().world.secrets; return sv.secrets.filter(function (x) { return o[x.id]; }).length; };
    const logBtn = h("button.btn.ghost.world-logbtn", { "data-act": "logbook", onclick: function () { logbook(sv, pick); } }, "");
    const drawLog = function () { logBtn.textContent = "📜 " + t("world.log") + " " + foundCount() + "/" + sv.secrets.length; };
    drawLog();
    let skipWanted = false;
    const skip = h("button.btn.world-skip", { hidden: !pend.events.length, onclick: function () { skipWanted = true; if (scene) scene.skip(); skip.hidden = true; } }, t("world.skip") + " ▸▸");
    const keep = function (n) { return filter === "all" || n.strand === filter; };
    const chips = h("div.chips.world-chips", [["all", t("map.all")]].concat(Object.keys(MQ.STRAND).map(function (k) {
      return [k, t(MQ.STRAND[k].key)];
    })).map(function (c) {
      return h("button.chip" + (c[0] === "all" ? ".on" : ""), {
        "data-strand": c[0],
        onclick: function (e) {
          filter = c[0];
          chips.querySelectorAll(".chip").forEach(function (x) { x.classList.toggle("on", x === e.currentTarget); });
          if (scene) scene.setDim(keep);
        }
      }, c[1]);
    }));
    const sh = shell([
      h("div.world-title", [
        h("p.kicker", MQ.BOOKS[MQ.book].book),
        h("h1", bookName(MQ.book)),
        h("p.tiny", next ? t("place.next", { n: next.id, title: titleOf(next).main }) : t("map.allDone"))
      ]),
      h("div.world-tools", [
        h("button.btn.ghost", { "data-act": "book", onclick: function () { MQ.ui.go("map"); } }, "← " + bookName(MQ.book)),
        h("button.btn.ghost", { "data-act": "world", onclick: function () { MQ.ui.go("islands"); } }, "🌍 " + t("place.books")),
        // the two places a learner goes back to most: always one tap away, never hidden inside the scene
        MQ.mindmap && MQ.mindmap.all().length ? h("button.btn.world-quick.world-mm", { "data-act": "mindmaps", onclick: function () { MQ.ui.go("mindmaps"); } }, "🧠 " + t("dock.mm")) : null,
        MQ.compass.offers(MQ.book).exams ? h("button.btn.world-quick.world-ex", { "data-act": "exams", onclick: function () { MQ.ui.go("exams"); } }, "📝 " + t("dock.exams")) : null,
        logBtn
      ]),
      chips
    ]);
    sh.el.appendChild(skip);

    // ---- cards ----
    function unitCard(u) {
      const info = sv.infos["u" + u.id], s = MQ.strandOf(u);
      return [
        h("p.kicker", t("map.unit", { n: u.id }) + " · " + s.name + (pagesOf(u) ? " · " + pagesOf(u) : "")),
        MQ.ui.bi("h2", titleOf(u)),
        h("p.world-stat", "★ " + info.stars + "/" + info.maxStars + " · " + Math.round(info.progress * 100) + "%"),
        h("p.kicker.world-lessons-k", t("place.lessons")),
        h("div.world-lessons", u.sections.map(function (sec) {
          return h("button.world-lesson", { onclick: function () { MQ.ui.go("learn", { id: u.id, sec: sec.id }); } }, [h("b", sec.id), " " + I.pick(sec.title, sec.titleVi).main]);
        })),
        examBlock(u.id),
        h("div.row", [
          h("button.btn.big", { "data-act": "enter-unit", onclick: function () { MQ.ui.go("unit", { id: u.id }); } }, t("place.open") + " →"),
          MQ.mindmapButton ? MQ.mindmapButton(u.id) : null
        ])
      ];
    }
    const cat = MQ.compass.offers(MQ.book);
    const SITE = {
      exams: { icon: "📝", key: "exam.title", foot: function () { return t("compass.papers", { n: cat.exams }); }, color: 0xb4532f, go: function () { MQ.ui.go("exams"); } },
      mindmap: { icon: "🧠", key: "mm.title", foot: function () { return t("compass.units", { n: cat.mindmap }); }, color: 0x2a8a8a, go: function () { MQ.ui.go("mindmaps"); } },
      cram: { icon: "⚡", key: "cram.title", foot: function () { return ""; }, color: 0xd99a1e, go: function () { MQ.ui.go("cram", {}); } },
      review: { icon: "🔁", key: "world.site.review", foot: function () { return ""; }, color: 0x3a6fc4, go: function () { MQ.ui.go("play", { review: 1 }); } }
    };
    function pick(id) {
      if (!id) { showCard(sh.card, null); if (scene) scene.focus(null); return; }
      if (id.charAt(0) === "u") {
        const u = MQ.unit(id.slice(1));
        if (u) showCard(sh.card, unitCard(u));
      } else if (id.indexOf("site:") === 0 && SITE[id.slice(5)]) {
        const s = SITE[id.slice(5)];
        showCard(sh.card, [
          h("p.kicker", bookName(MQ.book)),
          h("h2", s.icon + " " + t(s.key)),
          s.foot() ? h("p.world-stat", s.foot()) : null,
          id === "site:mindmap" ? h("p", t("mm.entry")) : null,
          h("button.btn.big", { "data-act": "enter-site", onclick: s.go }, t("world.enter") + " →")
        ]);
      } else if (id.indexOf("project:") === 0) {
        const u = MQ.unit(id.slice(8));
        if (!u || !u.project) return;
        showCard(sh.card, [
          h("p.kicker", "🔭 " + t("project.kicker") + " · " + t("map.unit", { n: u.id })),
          MQ.ui.bi("h2", I.pick(u.project.title, u.project.titleVi)),
          h("button.btn.big", { onclick: function () { MQ.ui.go("project", { id: u.id }); } }, t("world.enter") + " →")
        ]);
      } else {
        const x = sv.secrets.find(function (y) { return y.id === id; });
        if (!x) return;
        showCard(sh.card, null);
        if (x.type === "portal") {
          MQ.state.worldOpen(x.id);
          drawLog();
          showCard(sh.card, [
            h("h2", ["🌀 ", MQ.ui.bi("span", txt(MQ.worldLore.portal.name))]),
            MQ.ui.bi("p", txt(MQ.worldLore.portal.desc)),
            h("button.btn.big", {
              onclick: function (e) {
                e.currentTarget.disabled = true;
                (scene ? scene.leave() : Promise.resolve(true)).then(function (ok) { if (ok) MQ.ui.go("islands"); });
              }
            }, t("world.portal.go") + " →")
          ]);
        } else {
          openSecret(x, sv, scene);
          drawLog();
        }
      }
      if (scene) scene.focus(id);
    }

    // ---- what the scene needs ----
    const sites = [];
    if (MQ.exam && MQ.exam.available()) sites.push("exams");
    if (MQ.mindmap && MQ.mindmap.all().length) sites.push("mindmap");
    if (cat.cram) sites.push("cram");                        // its cards load with the papers, on the way in
    if (MQ.review && MQ.state.reviewLeft() > 0 &&
      MQ.review.due(units, d.answers, d.review, MQ.review.dayIndex(Date.now()), MQ.state.reviewLeft()).length) sites.push("review");

    units.forEach(function (u) {
      sh.a11y.appendChild(h("button", { "data-unit": u.id, onclick: function () { pick("u" + u.id); } },
        t("map.unit", { n: u.id }) + ": " + titleOf(u).main));
    });
    sites.forEach(function (k) { sh.a11y.appendChild(h("button", { "data-site": k, onclick: function () { pick("site:" + k); } }, t(SITE[k].key))); });

    start(sh, "scene-region.js", function (onLost) {
      const opened = d.world.secrets;
      return {
        book: MQ.book,
        nodes: units.map(function (u, i) {
          const s = MQ.strandOf(u), lv = sv.levels["u" + u.id], info = sv.infos["u" + u.id], title = titleOf(u);
          return {
            id: "u" + u.id, unitId: u.id, kind: W.kindOf(u), project: !!u.project, x: pos[i].x, z: pos[i].z, level: lv,
            from: fromOf["u" + u.id] === undefined ? lv : fromOf["u" + u.id], strand: strandKey(u), color: COLOR[s.cls] || 0x1f7a8c,
            emoji: u.emoji || "📖", title: title.main, sub: title.sub || "", pages: pagesOf(u), stars: info.stars, maxStars: info.maxStars,
            label: title.main, next: !!(next && next.id === u.id)
          };
        }),
        sites: sites.map(function (k) { return { id: "site:" + k, kind: k, label: SITE[k].icon + " " + t(SITE[k].key) }; }),
        secrets: sv.secrets.map(function (x, n) {
          const mine = x.type === "legend" ? units.filter(function (u) { return strandKey(u) === x.strand; }) : [];
          return {
            id: x.id, type: x.type, unit: x.unit, ready: x.ready, opened: !!opened[x.id], isNew: !!isNew[x.id], index: n,
            strandUnits: mine.map(function (u) { return u.id; }),
            color: x.type === "legend" ? COLOR[MQ.STRAND[x.strand].cls] : 0xf2c14e,
            emoji: x.type === "legend" ? secretEmoji(x) : null,
            label: x.type === "chest" ? null : secretEmoji(x) + " " + secretName(x).main
          };
        }),
        events: pend.events,
        ambience: W.ambience(new Date()),
        avatarSvg: MQ.avatar.svg(MQ.ui.charOf(d.profile), "happy"),
        onPick: pick,
        onEvent: function (e) {
          const u = e.unit ? MQ.unit(e.unit) : null;
          const name = u ? t("map.unit", { n: u.id }) + " · " + titleOf(u).main : "";
          MQ.ui.toast(e.type === "secret" ? "✨ " + t("world.event.secret") : e.type === "fog" ? "🌤️ " + t("world.event.fog", { realm: name }) : "🎉 " + t("world.event.level", { realm: name }));
        },
        onEventsDone: function () { skip.hidden = true; },
        onLost: onLost
      };
    }, function (s) {
      scene = s;
      if (skipWanted) s.skip();                              // taps made while the scene was still loading
      if (filter !== "all") s.setDim(keep);
    });
    return sh.el;
  });

  // shared with js/view-place.js (a unit of the book in 3D)
  MQ.worldView = {
    shell: shell, start: start, showCard: showCard, use3d: use3d, possible: possible, flat: flat, toggle: toggle, giveUp: giveUp,
    COLOR: COLOR, txt: txt, titleOf: titleOf, pagesOf: pagesOf, bookName: bookName, strandKey: strandKey, survey: survey,
    examLinks: examLinks, examBlock: examBlock, calm: calm
  };
})();
