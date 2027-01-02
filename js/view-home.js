// 🏠 The opening screens: welcome (name + animal), home ("books": go on with a lesson, the five books) and the page
// of one book ("map": go on, review, tools, its units). Also the character editor of the profile.
// Progress and pictures come from js/home-logic.js. The 3D map is a separate screen ("map3d", view-world.js).
(function () {
  const h = MQ.ui.h;
  const t = MQ.t;
  const A = MQ.avatar;
  const I = MQ.i18n;
  const H = MQ.home;

  MQ.flat = {};                          // screens without 3D: MQ.flat.unit (view-unit.js)
  const STRAND = MQ.STRANDS[MQ.subject];
  MQ.STRAND = STRAND;
  MQ.strandOf = function (u) {
    const key = Object.keys(STRAND).find(function (k) { return (u.strand || "").indexOf(k) === 0; });
    const s = STRAND[key] || STRAND[Object.keys(STRAND)[0]];
    return { name: t(s.key), cls: s.cls };
  };

  // Character editor shared by the welcome screen and the profile. onChange gets a new char object.
  MQ.charEditor = function (start, onChange) {
    let ch = Object.assign({}, A.DEFAULT, start || {});
    const preview = h("div.char-preview");
    const nick = h("p.char-nick");
    const groups = h("div.char-groups");
    function set(patch) {
      ch = Object.assign({}, ch, patch);
      draw();
      onChange(ch);
      MQ.fx.pop(preview, "jump");
    }
    function chip(active, label, onclick, extra) {
      return h("button.opt" + (active ? ".on" : "") + (extra || ""), { onclick: onclick, type: "button" }, label);
    }
    function draw() {
      preview.innerHTML = A.svg(ch, "happy");
      nick.textContent = A.nickname(ch);
      groups.innerHTML = "";
      groups.appendChild(h("div.char-group", [h("span.lbl", t("char.animal")), h("div.opts", Object.keys(A.ANIMALS).map(function (a) {
        return h("button.opt.animal" + (ch.animal === a ? ".on" : ""), {
          type: "button", title: A.label(A.ANIMALS[a]), onclick: function () { set({ animal: a }); },
          svg: A.svg(Object.assign({}, ch, { animal: a, acc: "none" }), "calm")
        });
      }))]));
      groups.appendChild(h("div.char-group", [h("span.lbl", t("char.color")), h("div.opts", A.COLORS.map(function (c) {
        return h("button.swatch" + (ch.color === c ? ".on" : ""), {
          type: "button", style: { background: c }, "aria-label": c, onclick: function () { set({ color: c }); }
        });
      }))]));
      groups.appendChild(h("div.char-group", [h("span.lbl", t("char.acc")), h("div.opts", Object.keys(A.ACCESSORIES).map(function (k) {
        const info = A.ACCESSORIES[k];
        const open = A.unlocked(k);
        return chip(ch.acc === k, (open ? "" : "🔒 ") + A.label(info), function () {
          if (open) set({ acc: k });
          else MQ.ui.toast(t("char.locked", { badge: MQ.ui.badgeInfo(info.badge).name }));
        }, open ? "" : ".locked");
      }))]));
      groups.appendChild(h("div.char-group", [h("span.lbl", t("char.trait")), h("div.opts", A.TRAITS.map(function (tr, i) {
        return chip(ch.trait === i, A.label(tr), function () { set({ trait: i }); });
      }))]));
    }
    draw();
    return h("div.char-editor", [h("div.char-stage", [preview, nick]), groups]);
  };

  const pic = function (src, eager) { return h("img", { src: src, alt: "", width: 640, height: 360, loading: eager ? "eager" : "lazy" }); };
  const bar = function (pct) { return h("span.hp-bar", { "aria-hidden": "true" }, [h("i", { style: { width: Math.round(pct * 100) + "%" } })]); };
  const bookName = function (b) { return I.pick(MQ.BOOKS[b].name.en, MQ.BOOKS[b].name.vi); };
  MQ.bookName = function (b) { return bookName(b).main; };
  const titleOf = function (x) { return I.pick(x.title, x.vi); };
  const sub = function (p, cls) { return p.sub ? h("span." + cls, { lang: "vi" }, p.sub) : null; };
  const status = function (p) { return !p.started ? t("home.new") : !p.done ? t("home.begun") : p.done === p.lessons ? t("home.finished") : t("home.done", { n: p.done, all: p.lessons }); };
  const play = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>';

  // First visit: a name and an animal, nothing else. Colour, accessory and nature are changed in "My journey".
  MQ.ui.route("welcome", function () {
    let animal = Object.keys(A.ANIMALS)[0];
    const name = h("input.input", { placeholder: t("welcome.name.ph"), maxlength: "20", "aria-label": t("welcome.name"), autocomplete: "given-name" });
    const start = function () {
      const n = name.value.trim();
      if (!n) { name.focus(); MQ.ui.toast(t("welcome.name.need")); return; }
      MQ.state.update(function (d) { d.profile = { name: n, avatar: "", char: Object.assign({}, A.DEFAULT, { animal: animal }) }; });
      MQ.ui.go("books");
    };
    name.addEventListener("keydown", function (e) { if (e.key === "Enter") start(); });
    const animals = h("div.wl-animals", { role: "group", "aria-label": t("welcome.char") }, Object.keys(A.ANIMALS).map(function (a) {
      return h("button.opt.animal" + (a === animal ? ".on" : ""), {
        type: "button", title: A.label(A.ANIMALS[a]), "aria-label": A.label(A.ANIMALS[a]), "aria-pressed": String(a === animal),
        onclick: function (e) {
          animal = a;
          animals.querySelectorAll("button").forEach(function (x) {
            const on = x === e.currentTarget;
            x.classList.toggle("on", on);
            x.setAttribute("aria-pressed", String(on));
          });
        },
        svg: A.svg(Object.assign({}, A.DEFAULT, { animal: a, acc: "none" }), "happy")
      });
    }));
    return h("section.welcome", [
      h("div.wl-pic", [pic(H.coverPic("s8"), true), MQ.ui.langSwitchEl()]),
      h("div.welcome-form", [
        h("h1", "Study Quest"),
        h("p.wl-lead", t("welcome.lead")),
        h("label.lbl", { "aria-hidden": "true" }, t("welcome.name")), name,
        h("p.lbl", t("welcome.char")), animals,
        h("button.hp-go", { type: "button", onclick: start }, t("welcome.start"))
      ])
    ]);
  });

  // 📅 Trial of "Today's session" (js/view-session.js): one lesson, always offered on top of the home screen.
  const TRIAL = { book: "s8", unit: 1, sec: "1.1" };
  function sessionCard() {
    if (!MQ.session || !MQ.session.has(TRIAL.book, TRIAL.sec)) return null;
    const x = H.lessonOf(TRIAL.book, TRIAL.unit, TRIAL.sec), title = titleOf(x), open = MQ.session.open(TRIAL.book, TRIAL.sec);
    return h("button.hp-now.hp-session", { "data-act": "session", onclick: function () { MQ.compass.jump(TRIAL.book, "session", { id: TRIAL.unit, sec: TRIAL.sec }); } }, [
      pic(H.lessonPic(TRIAL.book, TRIAL.unit, TRIAL.sec), true),
      h("span.hp-now-body", [
        h("span.hp-where", t("ss.kicker") + " · " + bookName(TRIAL.book).main + " · " + t("home.lesson", { n: TRIAL.sec })),
        h("span.hp-now-title", title.main), sub(title, "hp-now-sub"),
        h("span.hp-where", open ? t("ss.open", open) : t("ss.about", { n: MQ.session.minutes(TRIAL.book, TRIAL.sec) })),
        h("span.hp-go", open ? t("home.continue") : t("ss.start"))
      ])
    ]);
  }

  // Home: the lesson to go on with, then the five books.
  MQ.ui.route("books", function () {
    const all = H.all(), cur = H.current(all), name = MQ.state.get().profile.name;
    let lead = null;
    if (cur) {
      const n = all[cur].next, title = titleOf(n.lesson);
      lead = h("button.hp-now", { "data-act": "continue", onclick: function () { MQ.compass.jump(cur, "learn", { id: n.unit.id, sec: n.lesson.id }); } }, [
        pic(H.lessonPic(cur, n.unit.id, n.lesson.id), true),
        h("span.hp-now-body", [
          h("span.hp-where", bookName(cur).main + " · " + t("home.unit", { n: n.unit.id }) + " · " + t("home.lesson", { n: n.lesson.id })),
          h("span.hp-now-title", title.main), sub(title, "hp-now-sub"),
          h("span.hp-go", t("home.continue"))
        ])
      ]);
    }
    return h("section.home", [
      h("h1" + (cur ? ".hp-sr" : ""), t("home.hello", { name: name })),
      sessionCard(),
      lead,
      MQ.mistakes.row(),
      h("div.hp-shelf", [
        h("h2", t("home.books")),
        h("div.hp-books", Object.keys(MQ.BOOKS).map(function (b) {
          const p = all[b], nm = bookName(b);
          return h("button.hp-book.book-" + b, { onclick: function () { MQ.compass.jump(b, "map"); } }, [
            pic(H.coverPic(b), true),
            h("span.hp-book-text", [h("b", nm.main), h("span.hp-book-stat", status(p)), bar(p.pct)])
          ]);
        }))
      ]),
      h("div.hp-more", [
        MQ.film ? h("button.hp-tile", { onclick: function () { MQ.film.gallery(); } }, [h("b", t("film.hud")), h("span", t("home.films", { n: new Set(MQ.FILM_LIST.map(function (f) { return f.id; })).size }))]) : null,
        h("button.hp-tile", { onclick: function () { MQ.ui.go("profile"); } }, [h("b", t("hud.journey")), h("span", t("home.journey"))])
      ])
    ]);
  });

  function dueCount(units, d) {
    if (!MQ.review) return 0;
    return MQ.review.due(units, d.answers, d.review, MQ.review.dayIndex(Date.now()), MQ.state.reviewLeft()).length;
  }

  function unitRow(u, p) {
    const s = MQ.strandOf(u), title = I.pick(u.title, u.titleVi);
    return h("button.hp-unit." + s.cls + (p.done === p.lessons ? ".done" : ""), { "data-strand": u.strand || "", onclick: function () { MQ.ui.go("unit", { id: u.id }); } }, [
      pic(H.unitPic(MQ.book, u.id)),
      h("span.hp-unit-text", [
        h("span.hp-unit-num", t("home.unit", { n: u.id }) + " · " + s.name),
        h("b", title.main), sub(title, "hp-unit-sub"),
        h("span.hp-unit-bar", [bar(p.pct), h("span.hp-unit-stat", t("home.count", { n: p.done, all: p.lessons }))])
      ])
    ]);
  }
  function projectRow(u) {
    const done = (MQ.state.get().projects["u" + u.id] || {}).done;
    return h("button.hp-project", { "data-strand": "", onclick: function () { MQ.ui.go("project", { id: u.id }); } }, [
      h("span", { "aria-hidden": "true" }, done ? "🏅" : "🔭"),
      h("span", [h("span.hp-unit-num", t("project.kicker")), h("b", I.pick(u.project.title, u.project.titleVi).main)])
    ]);
  }

  // One book: its cover, the lesson to go on with, today's review, its tools, its units.
  MQ.ui.route("map", function (params) {
    const units = MQ.units(), b = MQ.book, d = MQ.state.get(), nm = bookName(b), has = MQ.compass.offers(b);
    const p = H.all()[b], due = dueCount(units, d);
    const tool = function (act, icon, label, go) { return h("button.hp-tool", { "data-act": act, onclick: go }, [h("span", { "aria-hidden": "true" }, icon), label]); };
    const to = function (route) { return function () { MQ.ui.go(route, {}); }; };

    const list = h("div.hp-units");
    units.forEach(function (u) {
      list.appendChild(unitRow(u, p.units[u.id]));
      if (u.project) list.appendChild(projectRow(u));
    });
    if (!units.length) list.appendChild(h("p.muted", t("map.empty")));
    const show = function (f) { list.childNodes.forEach(function (x) { x.hidden = f !== "all" && (x.getAttribute("data-strand") || "").indexOf(f) === -1; }); };
    const chips = h("div.chips.hp-chips", [["all", t("map.all")]].concat(Object.keys(STRAND).map(function (k) { return [k, t(STRAND[k].key)]; })).map(function (c) {
      return h("button.chip" + ((params.strand || "all") === c[0] ? ".on" : ""), { onclick: function (e) {
        chips.querySelectorAll(".chip").forEach(function (x) { x.classList.toggle("on", x === e.currentTarget); });
        MQ.ui.current.params.strand = c[0];                   // kept when the language changes
        show(c[0]);
      } }, c[1]);
    }));
    show(params.strand || "all");

    let go = null;
    if (p.next) {
      const n = p.next, title = titleOf(n.lesson);
      go = h("button.hp-cont", { "data-act": "continue", onclick: function () { MQ.ui.go("learn", { id: n.unit.id, sec: n.lesson.id }); } }, [
        pic(H.lessonPic(b, n.unit.id, n.lesson.id), true),
        h("span.hp-cont-text", [
          h("span.hp-where", t(p.started ? "home.continue" : "home.begin") + " · " + t("home.lesson", { n: n.lesson.id })),
          h("b", title.main), sub(title, "hp-now-sub")
        ]),
        h("span.hp-play", { svg: play })
      ]);
    } else if (units.length) go = h("p.hp-alldone", "🏅 " + t("map.allDone"));

    return h("section.bookpage", [
      h("div.hp-cover", [pic(H.coverPic(b), true), h("div.hp-cover-text", [
        h("h1", nm.main), h("p", (nm.sub ? nm.sub + " · " : "") + status(p)), bar(p.pct)
      ])]),
      go,
      due ? h("button.hp-review", { "data-act": "review", onclick: function () { MQ.ui.go("play", { review: 1 }); } }, [h("span", t("home.review", { n: due })), h("b", t("review.go"))]) : null,
      MQ.mistakes.row(b),
      MQ.lamp ? MQ.lamp.row(units) : null,
      MQ.purse ? MQ.purse.row() : null,
      h("div.hp-tools", [
        MQ.film ? tool("films", "🎬", t("film.hud"), function () { MQ.film.gallery(); }) : null,
        has.mindmap ? tool("mindmaps", "🧠", t("mm.title"), to("mindmaps")) : null,
        has.exams ? tool("exams", "📝", t("exam.title"), to("exams")) : null,
        has.cram ? tool("cram", "⚡", t("cram.title"), to("cram")) : null,
        MQ.worldView && MQ.worldView.possible() ? tool("map3d", "🗺️", t("home.map3d"), to("map3d")) : null
      ]),
      h("h2", t("home.units")),
      chips, list
    ]);
  });
})();
