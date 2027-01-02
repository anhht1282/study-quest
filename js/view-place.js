// 📖 A unit of the Learner's Book in 3D ("unit" route): the unit's board, one board per lesson in book order,
// and boards for its end-of-unit challenge, glossary, mind map, project and the paper questions that test it.
// Every word on the boards and cards comes from the book data; the flat unit hub (MQ.flat.unit, view-unit.js)
// is shown whenever the 3D map is not in use. The scene: js/world3d/scene-unit.js.
(function () {
  const h = MQ.ui.h;
  const t = MQ.t;
  const I = MQ.i18n;
  const V = MQ.worldView;
  const W = MQ.world;

  MQ.ui.route("unit", function (p) {
    const u = MQ.unit(p.id);
    if (!u || !V.use3d()) return V.flat(MQ.flat.unit(p));
    const S = MQ.state, d = S.get();
    const s = MQ.strandOf(u);
    const color = V.COLOR[s.cls] || 0x1f7a8c;
    const title = V.titleOf(u), info = W.unitInfo(u, S);
    const next = u.sections.find(function (x) { return S.starsFor(S.sectionMastery(u, x)) < 3; }) || null;
    let scene = null;
    const soft = MQ.lamp.waiting(u), seen = p.lit || p.taught, lit = seen ? u.sections.find(function (x) { return x.id === seen; }) : null;

    // 🚶 the character visits every lesson, one after the other; a second tap (or a tap on any place) stops it
    let walking = false, picked = 0;
    const walkBtn = h("button.btn.ghost", { "data-act": "walk", "aria-pressed": "false", onclick: function () {
      if (!scene) return;
      if (walking) { scene.stop(); walkState(false); return; }
      picked++; V.showCard(sh.card, null); walkState(true);
      scene.tour().then(function (done) { if (!sh.el.isConnected || !done) return; walkState(false); pick(next ? "sec:" + next.id : "hub"); });
    } }, "🚶 " + t("place.walk"));
    function walkState(on) { walking = on; walkBtn.textContent = on ? "⏹ " + t("place.stop") : "🚶 " + t("place.walk"); walkBtn.setAttribute("aria-pressed", String(on)); }

    const sh = V.shell([
      h("div.world-title", [
        h("p.kicker", (u.emoji || "📖") + " " + V.bookName(MQ.book) + " · " + t("map.unit", { n: u.id }) + " · " + s.name + (V.pagesOf(u) ? " · " + V.pagesOf(u) : "")),
        MQ.ui.bi("h1", title)
      ]),
      h("div.world-tools", [
        h("button.btn.ghost", { "data-act": "land", onclick: function () { MQ.ui.go("map"); } }, "← " + V.bookName(MQ.book)),
        MQ.mindmap && MQ.mindmap.find(u.id) ? h("button.btn.ghost.world-mm", { "data-act": "mindmap", onclick: function () { MQ.ui.go("mindmap", { id: u.id }); } }, "🧠 " + t("mm.title")) : null,
        walkBtn,
        V.toggle("list")
      ])
    ]);
    sh.el.classList.add("world-place");
    sh.el.querySelector(".world-hint").textContent = t("place.hint");

    // ---- cards: the book's own words ----
    function lessonCard(sec) {
      const m = S.sectionMastery(u, sec), stars = S.starsFor(m), st = I.pick(sec.title, sec.titleVi);
      const page = (sec.learnPages || []).filter(Boolean)[0];
      return [
        h("p.kicker", t("place.lesson", { id: sec.id }) + (page ? " · " + t("unit.pages", { p: page }) : "")),
        h("h2", st.main),
        st.sub ? h("p.muted", st.sub) : null,
        MQ.ui.stars(stars),
        MQ.lamp.card(u, sec, { gift: function () { gifts(sec); }, back: function () { pick("sec:" + sec.id); }, ask: function (q) { V.showCard(sh.card, q); sh.card.scrollTop = 0; }, answered: function (ok, l) { answered(sec, ok, l); } }),
        h("p.tiny", t("unit.sec.meta", { n: sec.questions.length, pct: Math.round(m * 100) })),
        sec.keywords && sec.keywords.length ? h("div.kw-strip.world-kw", sec.keywords.slice(0, 6).map(function (k) { return h("span.kw-chip", [h("b", k.en), k.vi && k.vi !== k.en ? " · " + k.vi : null]); })) : null,
        (sec.learn || []).length ? h("div.world-learn", [h("p.kicker", "💡 " + t("learn.key")),
          h("ul", MQ.ui.biItems(I.pair(u, "s." + sec.id + ".learn", sec.learn)).slice(0, 3).map(function (x) { return MQ.learnSteps.biRich("li", x); }))]) : null,
        V.examBlock(u.id, sec.id),
        MQ.unitParts.questLine(u, sec), MQ.writing ? MQ.writing.line(sec.id) : null,
        h("button.btn.big", { "data-act": "enter-lesson", onclick: function () { MQ.ui.go("learn", { id: u.id, sec: sec.id }); } },
          (m > 0 ? t("unit.sec.continue") : t("unit.sec.start")) + " →"),
        h("div.world-steps", [step(sec, -1), step(sec, 1)])
      ];
    }
    // 🏮 the friend's question was answered: on a phone the card steps aside, so that the lanterns can be seen
    function answered(sec, ok, l) {
      const id = "sec:" + sec.id, mine = ++picked, kids = function () { V.showCard(sh.card, [MQ.lamp.answered(ok, l)].concat(lessonCard(sec))); sh.card.scrollTop = 0; };
      if (!scene) { kids(); return; }
      V.showCard(sh.card, null); scene.focus(id); scene.light(id, l.v, false, MQ.lamp.canTeach(u, sec)); setTimeout(gifts, 700);
      setTimeout(function () { if (mine === picked && sh.el.isConnected) kids(); }, ok ? 2600 : 900);
    }
    // 🎁 what was earned since the last look grows in the village; the egg hatches when there is enough
    function gifts() {
      if (!scene || !sh.el.isConnected || !MQ.lamp.has(u)) return;
      const was = MQ.lamp.pet(u), news = MQ.lamp.claim(u), p = MQ.lamp.pet(u);
      if (!news.length) return;
      news.forEach(function (g) { scene.gift("sec:" + g.sec.id, g.bit); });
      scene.egg(p.have + "/" + p.hatch);
      const bar = sh.card.querySelector(".pet-line"); if (bar) bar.replaceWith(MQ.lamp.petLine(u, bar.tagName === "BUTTON" ? function () { pick("pet"); } : null));
      if (was.state === "egg" && p.state !== "egg") {          // the card steps aside: the young dragon comes to the learner
        const mine = ++picked; V.showCard(sh.card, null); scene.focus("sec:" + news[news.length - 1].sec.id);
        setTimeout(function () { if (sh.el.isConnected) { scene.hatch(MQ.lamp.called(u)); MQ.fx.banner("🐲 " + t("pet.hatched"), t("pet.hatched.sub"), "gold"); } }, 2600);
        if (p.state !== "feast") setTimeout(function () { if (mine === picked && sh.el.isConnected) pick("pet"); }, 7500);
      }
      if (was.state !== "feast" && p.state === "feast") { setTimeout(feast, was.state === "egg" ? 6500 : 3000); }
      MQ.fx.banner(news.length === 1 ? MQ.lamp.icon[news[0].bit] + " " + t("gift.new") : "🎁 " + t("gift.news", { n: news.length }), news.length === 1 ? t("gift.got." + news[0].bit) : t("gift.news.sub"), "gold");
    }
    function feast() { if (!scene || !sh.el.isConnected) return; picked++; V.showCard(sh.card, null); scene.focus(null); scene.feast(); MQ.fx.fireworks(6); }
    // the house before or after this one: the character walks there
    function step(sec, by) {
      const to = u.sections[u.sections.indexOf(sec) + by];
      return to ? h("button.btn.ghost", { "data-act": by < 0 ? "prev" : "next", onclick: function () { pick("sec:" + to.id); } }, by < 0 ? "← " + t("place.lesson", { id: to.id }) : t("place.lesson", { id: to.id }) + " →") : h("span");
    }
    function hubCard() {
      return [
        h("p.kicker", t("map.unit", { n: u.id }) + " · " + s.name + (V.pagesOf(u) ? " · " + V.pagesOf(u) : "")),
        MQ.ui.bi("h2", title),
        h("p.world-stat", "★ " + info.stars + "/" + info.maxStars + " · " + Math.round(info.progress * 100) + "%"),
        MQ.lamp.hub(u, function () { pick("pet"); }),
        h("p.kicker.world-lessons-k", t("place.lessons")),
        h("div.world-lessons", u.sections.map(function (sec) {
          return h("button.world-lesson", { onclick: function () { pick("sec:" + sec.id); } }, [h("b", sec.id), " " + I.pick(sec.title, sec.titleVi).main + " ", MQ.film ? MQ.film.mark(MQ.book, sec.id) : null, MQ.lamp.mark(u, sec)]);
        })),
        soft.length ? h("button.btn.big", { "data-act": "visit", onclick: function () { pick("sec:" + soft[0].id); } }, "🏮 " + t("lamp.visit", { n: soft[0].id }) + " →") :
          next ? h("button.btn.big", { onclick: function () { pick("sec:" + next.id); } }, t("place.lesson", { id: next.id }) + " →") : null
      ];
    }
    function pick(id) {
      if (walking) walkState(false);
      if (!id) { picked++; V.showCard(sh.card, null); if (scene) scene.focus(null); return; }
      let kids = null;
      if (id.indexOf("sec:") === 0) {
        const sec = u.sections.find(function (x) { return x.id === id.slice(4); });
        if (sec) kids = lessonCard(sec);
      } else if (id === "hub") kids = hubCard();
      else if (id === "pet") kids = MQ.lamp.petCard(u, { named: function () { scene.hatch(MQ.lamp.called(u)); pick("pet"); }, feast: feast });
      else if (id === "boss") kids = [MQ.unitParts.boss(u)];
      else if (id === "glossary") { const g = MQ.unitParts.glossaryDeck(u); if (g) kids = [g]; }
      else if (id === "mindmap") kids = [MQ.unitParts.mindmap(u)];
      else if (id === "exams") kids = [h("h2", "📝 " + t("exam.title")), V.examBlock(u.id), h("button.btn.big", { onclick: function () { MQ.ui.go("exams"); } }, t("exam.title") + " →")];
      else if (id === "project" && u.project) {
        kids = [h("p.kicker", "🔭 " + t("project.kicker")), MQ.ui.bi("h2", I.pick(u.project.title, u.project.titleVi)), MQ.ui.bi("p", I.pair(u, "p.goal", u.project.goal || "")),
          h("button.btn.big", { onclick: function () { MQ.ui.go("project", { id: u.id }); } }, t("project.open") + " →")];
      }
      if (!kids) return;
      const way = scene && id !== "pet" ? scene.focus(id) : null, mine = ++picked;
      // on a phone the card hides the village: first the walk, then the card (a picture that stands still must not keep it back)
      if (way && id.indexOf("sec:") === 0 && window.innerWidth < 720) {
        V.showCard(sh.card, null);
        Promise.race([way, new Promise(function (r) { setTimeout(r, 3600, true); })]).then(function () { setTimeout(function () { if (mine === picked && sh.el.isConnected) V.showCard(sh.card, kids); }, 450); });
      } else V.showCard(sh.card, kids);
    }

    // ---- what belongs to this unit ----
    const boss = u.challenge && u.challenge.questions && u.challenge.questions.length ? (function () {
      const ready = u.sections.filter(function (x) { return S.sectionMastery(u, x) >= 0.4; }).length;
      const open = ready >= Math.min(2, u.sections.length);
      return { id: "boss", state: !open ? "locked" : S.challengeMastery(u) >= 0.6 ? "won" : "open", label: "🐉 " + t("boss.kicker") };
    })() : null;
    const extras = [];
    if (u.glossary && u.glossary.length) extras.push({ id: "glossary", kind: "glossary", label: "📖 " + t("place.glossary") });
    if (MQ.mindmap && MQ.mindmap.find(u.id)) extras.push({ id: "mindmap", kind: "mindmap", label: "🧠 " + t("mm.title") });
    if (u.project) extras.push({ id: "project", kind: "project", label: "🔭 " + t("project.kicker") });
    const ex = V.examLinks(u.id);
    if (ex.n) extras.push({ id: "exams", kind: "exams", label: "📝 " + t("exam.title"), board: { icon: "📝", title: t("exam.title"), sub: "", foot: t("compass.questions", { n: ex.n }), color: 0x8a4fb8 } });

    sh.a11y.appendChild(h("button", { "data-site": "hub", onclick: function () { pick("hub"); } }, t("map.unit", { n: u.id }) + ": " + title.main));
    u.sections.forEach(function (sec) {
      sh.a11y.appendChild(h("button", { "data-sec": sec.id, onclick: function () { pick("sec:" + sec.id); } }, t("place.lesson", { id: sec.id }) + ": " + I.pick(sec.title, sec.titleVi).main));
    });
    if (boss) sh.a11y.appendChild(h("button", { "data-site": "boss", onclick: function () { pick("boss"); } }, t("boss.kicker")));
    extras.forEach(function (x) { sh.a11y.appendChild(h("button", { "data-site": x.id, onclick: function () { pick(x.id); } }, x.label)); });

    V.start(sh, "scene-unit.js", function (onLost) {
      return {
        book: MQ.book, unitId: u.id, color: color,
        hub: { tag: String(u.id), kicker: s.name, title: title.main, sub: title.sub || "", foot: V.pagesOf(u), right: "★ " + info.stars + "/" + info.maxStars },
        stations: u.sections.map(function (sec) {
          const m = S.sectionMastery(u, sec), st = I.pick(sec.title, sec.titleVi);
          const fig = (sec.figures || []).find(function (f) { return f.svg; });
          return {
            id: "sec:" + sec.id, sign: sec.id, title: st.main, sub: st.sub || "", foot: t("compass.questions", { n: sec.questions.length }),
            stars: S.starsFor(m), started: m > 0, next: !!(next && next.id === sec.id), svg: fig ? fig.svg : null, label: st.main,
            lamp: !MQ.lamp.on(sec) ? null : p.lit === sec.id ? 0 : MQ.lamp.of(u, sec).v, ask: soft.indexOf(sec) >= 0, teach: MQ.lamp.canTeach(u, sec),
            friend: MQ.lamp.friend(u, sec), gifts: MQ.lamp.on(sec) ? MQ.lamp.shown(sec) : null
          };
        }),
        pet: !MQ.lamp.has(u) ? null : MQ.lamp.pet(u).state === "egg" ? { egg: MQ.lamp.pet(u).have + "/" + MQ.lamp.pet(u).hatch } : { name: MQ.lamp.called(u) },
        boss: boss, extras: extras, at: seen || p.at ? "sec:" + (seen || p.at) : null,
        ambience: W.ambience(new Date()),
        char: MQ.ui.charOf(d.profile),
        onPick: pick, onLost: onLost
      };
    }, function (sc) {
      scene = sc;
      if (!lit) { setTimeout(gifts, 1600); return; }                                        // back from a lesson: its lanterns are lit before the learner's eyes; or its friend waves in a graduation cap
      const mine = picked; scene.focus("sec:" + lit.id);
      setTimeout(function () { if (!sh.el.isConnected) return; scene.light("sec:" + lit.id, MQ.lamp.of(u, lit).v, soft.indexOf(lit) >= 0, MQ.lamp.canTeach(u, lit)); setTimeout(gifts, 600); setTimeout(function () { if (mine === picked && sh.el.isConnected) V.showCard(sh.card, lessonCard(lit)); }, 3200); }, 2600);
    });
    if (!lit) V.showCard(sh.card, hubCard());
    return sh.el;
  });
})();
