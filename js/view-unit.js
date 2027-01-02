// Unit hub (sections, boss challenge, project, glossary) and the "learn" briefing before a run.
(function () {
  const h = MQ.ui.h;
  const t = MQ.t;
  const I = MQ.i18n;

  function back(label, fn) { return h("button.btn.ghost.back", { onclick: fn }, "← " + label); }

  function glossary(u) {
    if (!u.glossary || !u.glossary.length) return null;
    return h("details.card.glossary", [
      h("summary", "📖 " + t("unit.glossary", { n: u.glossary.length })),
      h("dl", u.glossary.reduce(function (acc, g, i) {
        acc.push(h("dt", [h("b", g.en), " · " + g.vi]));
        acc.push(MQ.ui.bi("dd", I.pair(u, "g." + i + ".def", g.def || "")));
        return acc;
      }, []))
    ]);
  }

  // 📖 The unit's key words as a deck of word cards (used by the 3D unit scene): one big card at a time with the
  // English term, how to say it, its Vietnamese meaning and the definition; chips jump to any word.
  function glossaryDeck(u) {
    const words = u.glossary || [];
    if (!words.length) return null;
    let at = 0;
    const chips = h("div.gloss-chips", words.map(function (g, i) {
      return h("button.gloss-chip", { type: "button", onclick: function () { show(i); } }, g.en);
    }));
    const term = h("h3.gloss-term"), vi = h("p.gloss-vi"), def = h("div.gloss-def"), count = h("span.gloss-count");
    const canSpeak = typeof window.speechSynthesis !== "undefined" && typeof window.SpeechSynthesisUtterance !== "undefined";
    const speak = canSpeak ? h("button.btn.small.gloss-say", { type: "button", "aria-label": t("gloss.say"), title: t("gloss.say"), onclick: function () {
      const s = new window.SpeechSynthesisUtterance(words[at].en);
      s.lang = "en-GB"; s.rate = 0.9;
      window.speechSynthesis.cancel(); window.speechSynthesis.speak(s);
    } }, "🔊") : null;
    const card = h("div.gloss-card", [h("div.gloss-top", [term, speak]), vi, def]);
    const prev = h("button.btn.ghost.small", { type: "button", "aria-label": t("bookfig.prev"), onclick: function () { show(at - 1); } }, "◀");
    const next = h("button.btn.small", { type: "button", onclick: function () { show(at + 1); } }, t("gloss.next") + " ▶");
    function show(i) {
      at = (i + words.length) % words.length;
      const g = words[at];
      term.textContent = g.en;
      vi.textContent = g.vi || "";
      def.textContent = "";
      def.appendChild(MQ.ui.bi("p", I.pair(u, "g." + at + ".def", g.def || "")));
      count.textContent = (at + 1) + " / " + words.length;
      Array.prototype.forEach.call(chips.children, function (c, k) { c.classList.toggle("on", k === at); });
      MQ.fx.pop(card, "jump");
    }
    show(0);
    return h("div.gloss-deck", [
      h("p.kicker", "📖 " + t("place.glossary") + " · " + words.length),
      card,
      h("div.gloss-ctl", [prev, count, next]),
      chips
    ]);
  }

  // "🚀 Mở rộng" line on a stage card: locked until 1 star, then a shortcut to the stage's quests.
  function questLine(u, s) {
    const qs = s.quests || [];
    if (!qs.length) return null;
    const open = MQ.quests.unlocked(u, s);
    let got = 0, max = 0;
    qs.forEach(function (q) { got += (MQ.state.questOf(MQ.quests.keyOf(u, q)) || { best: 0 }).best; max += MQ.quests.maxScore(q); });
    return h("p.tiny.quest-line" + (open ? "" : ".locked"), open
      ? t("quest.title") + " · " + got + "/" + max + " 💡"
      : "🔒 " + t("quest.title"));
  }

  function sectionCard(u, s, i) {
    const m = MQ.state.sectionMastery(u, s);
    const title = I.pick(s.title, s.titleVi);
    return h("article.card.section", { style: { "--i": i } }, [
      h("div.section-top", [h("span.section-id", s.id), MQ.film ? MQ.film.mark(MQ.book, s.id) : null, MQ.ui.stars(MQ.state.starsFor(m))]),
      h("h3", title.main),
      title.sub ? h("p.muted.en", title.sub) : null,
      h("div.bar.small", [h("i", { style: { width: Math.round(m * 100) + "%" } })]),
      h("p.tiny", t("unit.sec.meta", { n: s.questions.length, pct: Math.round(m * 100) })),
      questLine(u, s), MQ.writing ? MQ.writing.line(s.id) : null,
      h("div.row", [
        h("button.btn", { onclick: function () { MQ.ui.go("learn", { id: u.id, sec: s.id }); } }, m > 0 ? t("unit.sec.continue") : t("unit.sec.start"))
      ])
    ]);
  }

  function bossCard(u) {
    if (!u.challenge || !u.challenge.questions || !u.challenge.questions.length) return null;
    const ready = u.sections.filter(function (s) { return MQ.state.sectionMastery(u, s) >= 0.4; }).length;
    const need = Math.min(2, u.sections.length);
    const m = MQ.state.challengeMastery(u);
    const open = ready >= need;
    return h("article.card.boss" + (open ? "" : ".locked"), [
      h("div.boss-icon", open ? "🐉" : "🔒"),
      h("div", [
        h("p.kicker", t("boss.kicker")),
        MQ.ui.bi("h3", I.pair(u, "u.challenge.title", u.challenge.title || t("boss.title"))),
        MQ.ui.bi("p", I.pair(u, "u.challenge.intro", u.challenge.intro || t("boss.intro"))),
        h("p.tiny", open
          ? t("boss.progress", { n: u.challenge.questions.length, pct: Math.round(m * 100) })
          : t("boss.locked", { need: need, have: ready })),
        open ? h("button.btn.danger", { onclick: function () { MQ.ui.go("play", { id: u.id, boss: true }); } }, t("boss.enter")) : null
      ])
    ]);
  }

  // 🧠 the unit's mind map: the whole unit at a glance, before or after the lessons
  function mindmapCta(u) {
    if (!MQ.mindmap || !MQ.mindmap.find(u.id)) return null;
    return h("article.card.mm-entry.mm-unit-cta", [
      h("h3", "🧠 " + t("mm.unit", { n: u.id })),
      h("p.tiny", t("mm.unitEntry")),
      h("button.btn", { onclick: function () { MQ.ui.go("mindmap", { id: u.id }); } }, t("mm.open") + " ▸")
    ]);
  }

  // The flat unit hub. The "unit" route belongs to js/view-place.js, which shows the unit as a 3D place when it can.
  MQ.unitParts = { boss: bossCard, mindmap: mindmapCta, glossary: glossary, glossaryDeck: glossaryDeck, questLine: questLine };
  MQ.flat.unit = function (p) {
    const u = MQ.unit(p.id);
    const s = MQ.strandOf(u);
    const title = I.pick(u.title, u.titleVi);
    return h("section.unit." + s.cls, [
      back(t("hud.map"), function () { MQ.ui.go("map"); }),
      h("header.unit-head", [
        h("span.unit-emoji", u.emoji || "🏝️"),
        h("div", [
          h("p.kicker", t("map.unit", { n: u.id }) + " · " + s.name + " · " + t("unit.pages", { p: (u.pages || []).join("–") })),
          MQ.ui.bi("h1", I.pair(u, "u.realm", u.realm || u.titleVi)),
          h("p.en", title.main + (title.sub ? " — " + title.sub : "")),
          MQ.ui.bi("p.story", I.pair(u, "u.story", u.story || ""))
        ])
      ]),
      mindmapCta(u),
      h("div.grid-sections", u.sections.map(function (sec, i) { return sectionCard(u, sec, i); })),
      bossCard(u),
      u.project ? h("article.card.project-cta", [
        h("div.boss-icon", "🔭"),
        h("div", [
          h("p.kicker", t("project.kicker")),
          MQ.ui.bi("h3", I.pick(u.project.title, u.project.titleVi)),
          MQ.ui.bi("p", I.pair(u, "p.goal", u.project.goal || "")),
          h("button.btn", { onclick: function () { MQ.ui.go("project", { id: u.id }); } }, t("project.open"))
        ])
      ]) : null,
      glossary(u)
    ]);
  };

  const biRich = function (sel, p) { return MQ.learnSteps.biRich(sel, p); };
  let listView = false;         // "📋 Show all" (whole list) instead of card by card, kept for the session

  // "🔑 Key words" strip: the section's bold words from the Learner's Book, English · Vietnamese.
  function keywordStrip(sec) {
    if (!sec.keywords || !sec.keywords.length) return null;
    return h("div.kw-strip", [h("span.kw-title", "🔑 " + t("learn.keywords"))].concat(sec.keywords.map(function (k) {
      return h("span.kw-chip", [h("b", k.en), k.vi && k.vi !== k.en ? " · " + k.vi : null]);
    })));
  }

  // Key ideas with their Learner's Book page (learnPages), detail bullets (learnDetail[i]) and the figures that
  // illustrate them (figure.at; without "at": after the last idea), in the current language.
  function ideasOf(u, sec, learn) {
    const pages = sec.learnPages || [];
    const details = sec.learnDetail || [];
    const caps = MQ.ui.biItems(I.pair(u, "s." + sec.id + ".figcap", (sec.figures || []).map(function (f) { return f.caption; })));
    return learn.map(function (x, i) {
      return {
        head: x,
        page: pages[i],
        visual: MQ.visual ? MQ.visual.of(u.id, sec.id, i) : null,
        details: details[i] && details[i].length ? MQ.ui.biItems(I.pair(u, "s." + sec.id + ".learnDetail." + i, details[i])) : [],
        figs: (sec.figures || []).map(function (f, n) { return { svg: f.svg, photos: f.photos, cap: caps[n], at: f.at == null ? learn.length - 1 : f.at }; })
          .filter(function (f) { return f.at === i; }),
        sims: (sec.sims || []).filter(function (x) { return x.at === i; }).map(function (x) { return x.id; }),
        bookfigs: MQ.bookfig ? MQ.bookfig.of(u.id, sec.id, i) : []          // 📖 the book's own figures, played step by step
      };
    });
  }

  function learnItems(ideas) {
    return ideas.reduce(function (out, it) {
      const li = biRich("li", it.head);
      if (it.page) li.appendChild(h("span.learn-src", { title: t("learn.src.title") }, "📘 " + t("learn.src", { p: it.page })));
      if (it.visual) li.appendChild(MQ.visual.render(it.visual));
      if (it.details.length) li.appendChild(h("ul.learn-detail", it.details.map(function (y) { return biRich("li", y); })));
      return out.concat([li], it.figs.map(function (f) {
        return h("li.learn-fig", [h("figure", [f.photos ? MQ.photos.view(f.photos) : null, h("div.figure", { svg: f.svg }), MQ.ui.bi("figcaption", f.cap)])]);
      }), it.bookfigs.map(function (f) { return h("li.learn-fig", [MQ.bookfig.mount(f)]); }),
        it.sims.map(function (id) { return h("li.learn-fig", [MQ.sims.mount(id)]); }));
    }, []);
  }

  // How a lesson is read: 📖 the book page (when the lesson has one: the whole lesson in English, like the book),
  // 🃏 card by card with quick checks (MQ.learnSteps), or 📋 the whole list. The choice is kept for the session.
  let learnMode = null;
  function modeOf(sec, page) {
    if (learnMode === "page" && !page) return sec.learnDetail ? "cards" : "list";
    if (learnMode) return learnMode === "cards" && !sec.learnDetail ? "list" : learnMode;
    return page ? "page" : listView ? "list" : sec.learnDetail ? "cards" : "list";
  }
  function modeBar(u, sec, page, mode, p) {
    if (!page && !sec.learnDetail) return null;
    const go = function (m) { return function () { learnMode = m; listView = m === "list"; MQ.ui.go("learn", { id: u.id, sec: sec.id, back: p.back }); }; };
    const b = function (m, label) { return h("button.btn.ghost.small" + (mode === m ? ".on" : ""), { "aria-pressed": String(mode === m), onclick: go(m) }, label); };
    return h("div.learn-modes", [page ? b("page", t("learn.mode.page")) : null, sec.learnDetail ? b("cards", t("learn.cards")) : null, b("list", t("learn.mode.list"))]);
  }

  // Sections with detailed ideas are learnt card by card (MQ.learnSteps); the list stays one tap away.
  function learnBody(u, sec, ideas, p) {
    const page = MQ.bookPage && MQ.bookPage.of(u.id, sec.id);
    // opened at one idea (from an exam question, a cram topic or the mind map): that idea's card
    const mode = p.idea != null && !learnMode && sec.learnDetail ? "cards" : modeOf(sec, page);
    const bar = modeBar(u, sec, page, mode, p);
    if (mode === "page") {
      // 📖 the book's figures played step by step: a strip under the page, with a jump chip at the top
      const figs = MQ.bookfig ? MQ.bookfig.ofSec(u.id, sec.id) : [];
      const strip = figs.length ? h("section.bf-strip", [h("h3.bf-strip-title", "🎞️ " + t("bookfig.strip", { n: figs.length }))].concat(figs.map(function (f) { return MQ.bookfig.mount(f); }))) : null;
      const jump = strip ? h("button.btn.small.bf-jump", { type: "button", onclick: function () { strip.scrollIntoView({ behavior: "smooth", block: "start" }); } }, "🎞️ " + t("bookfig.strip", { n: figs.length }) + " ↓") : null;
      return h("div", [bar, jump, MQ.bookPage.render(page, { unit: u.id, sec: sec.id, keywords: sec.keywords }), strip,
        sec.learnDetail ? h("div.row.center", [h("button.btn", { onclick: function () {
          learnMode = "cards"; MQ.ui.go("learn", { id: u.id, sec: sec.id, back: p.back });
        } }, t("learn.toCards"))]) : null]);
    }
    const flip = function () { listView = !listView; learnMode = listView ? "list" : "cards"; MQ.ui.go("learn", { id: u.id, sec: sec.id, back: p.back }); };
    if (mode === "cards") {
      return MQ.learnSteps.mount({
        ideas: ideas, keywords: sec.keywords, start: p.idea,
        srcLabel: function (p) { return t("learn.src", { p: p }); }
      }, flip);
    }
    return h("div", [
      bar || (sec.learnDetail ? h("div.row.step-top", [h("button.btn.ghost.small", { onclick: flip }, t("learn.cards"))]) : null),
      h("ul.learn-list" + (sec.learnDetail ? ".learn-detailed" : ""), learnItems(ideas))
    ]);
  }

  MQ.ui.route("learn", function (p) {
    const u = MQ.unit(p.id);
    const sec = u.sections.find(function (x) { return x.id === p.sec; });
    MQ.state.opened(u.id, sec.id);
    const ex = sec.example;
    const title = I.pick(sec.title, sec.titleVi);
    const learn = MQ.ui.biItems(I.pair(u, "s." + sec.id + ".learn", sec.learn || []));

    // Opened from the 📝 exam review: a way back to the question, and a jump to the idea / "Going further" box.
    if (p.focus === "extend" || (p.idea != null && (listView || !sec.learnDetail))) {
      setTimeout(function () {
        const el = p.focus === "extend" ? document.querySelector(".learn-extend")
          : document.querySelectorAll(".learn-list > li:not(.learn-fig)")[p.idea];
        if (!el) return;
        el.classList.add("exam-focus");
        if (el.scrollIntoView) el.scrollIntoView({ block: "center" });
      }, 40);
    }
    return h("section.learn", [
      p.back ? h("button.btn.back.exam-back", { onclick: function () { MQ.ui.go(p.back.route || "exam", p.back); } },
        "← " + (p.back.route === "cramTopic" ? t("cram.backTo") : p.back.route === "mindmap" ? t("mm.backTo") : t("exam.backTo", { q: p.back.q }))) : null,
      back(I.c(u, "u.realm", u.realm || u.titleVi), function () { MQ.ui.go("unit", { id: u.id }); }),
      h("p.kicker", t("learn.kicker", { id: sec.id })),
      MQ.mindmapButton && !(p.back && p.back.route === "mindmap") ? MQ.mindmapButton(u.id) : null,
      MQ.modelButton ? MQ.modelButton(u.id) : null,              // 🧊 the unit's 3D model (js/view-place.js)
      h("h1", title.main),
      title.sub ? h("p.en", title.sub) : null,
      h("div.card.learn-card", [
        h("h3", "💡 " + t("learn.key")),
        sec.learnPages ? h("p.tiny.learn-note", t("learn.fromBook")) : null,
        keywordStrip(sec),
        MQ.film ? MQ.film.lesson(MQ.book, sec.id) : null,       // 🎬 the lesson's 3D film, played in its place
        learnBody(u, sec, ideasOf(u, sec, learn), p)
      ]),
      // 🔭 with a book page: "Did you know?" cards; otherwise the plain list
      MQ.bookPage && MQ.bookPage.of(u.id, sec.id) && MQ.bookPage.of(u.id, sec.id).extend
        ? h("div.card.learn-extend.bx-wrap", [MQ.bookPage.extend(MQ.bookPage.of(u.id, sec.id), { keywords: sec.keywords })])
        : sec.extend && sec.extend.length ? h("div.card.learn-extend", [
        h("h3", "🔭 " + t("learn.extend")),
        h("p.tiny", t("learn.extend.note")),
        h("ul.learn-list", MQ.ui.biItems(I.pair(u, "s." + sec.id + ".extend", sec.extend)).map(function (x) { return MQ.ui.bi("li", x); }))
      ]) : null,
      ex && ex.steps && ex.steps.length ? MQ.exampleLab(u, sec) : null,
      h("div.row.center", [
        h("button.btn.big", { onclick: function () { MQ.ui.go("play", { id: u.id, sec: sec.id }); } }, t("learn.start") + " ▸")
      ]),
      MQ.questCard ? MQ.questCard(u, sec) : null
    ]);
  });
})();
