// ⚡ Crash review screens: the topic list ("cram"), one topic ("cramTopic") and a mixed card deck ("cramDeck").
// A topic teaches fast: 🧠 core facts, ⚠️ traps that lose marks, 📝 the real paper questions that asked it,
// 📚 lesson links and 🃏 recall cards the learner flips and marks "known".
(function () {
  const h = MQ.ui.h;
  const t = MQ.t;
  const I = MQ.i18n;
  const R = MQ.cram;
  const E = MQ.exam;
  const txt = function (p) { return I.pick(p.en, p.vi); };
  const STRANDS = ["skill", "bio", "chem", "phys", "earth"];

  // "**bold** text" → text nodes and <strong>, never innerHTML.
  function rich(s) {
    return String(s).split(/\*\*/).map(function (part, i) { return i % 2 ? h("strong", part) : document.createTextNode(part); });
  }
  function biRich(sel, p) {
    const x = txt(p);
    return h(sel, rich(x.main).concat(x.sub ? [h("span.sub", { lang: "vi" }, rich(x.sub))] : []));
  }

  function loadingView(name, p) {
    E.ensure().then(function () { if (MQ.ui.current && MQ.ui.current.name === name) MQ.ui.go(name, p); });
    return h("section.cram", [h("p.muted", "⏳ " + t("exam.loading"))]);
  }
  const fire = function (n) { return n >= 5 ? "🔥🔥🔥" : n >= 3 ? "🔥🔥" : n >= 1 ? "🔥" : ""; };
  const bar = function (p) { return h("div.bar.small", [h("i", { style: { width: Math.round(100 * p.known / Math.max(1, p.total)) + "%" } })]); };

  MQ.ui.route("cram", function (p) {
    if (!E.ready()) return loadingView("cram", p);
    const c = R.find(p.id) || R.all()[0];
    if (!c) return h("section", [h("p.muted", t("exam.none"))]);
    const all = R.progress(c);
    return h("section.cram", [
      h("button.btn.ghost.back", { onclick: function () { MQ.ui.go("exams"); } }, "← " + t("exam.title")),
      MQ.ui.bi("h1", txt(c.title)),
      MQ.ui.bi("p.muted", txt(c.intro)),
      h("div.card.cram-deck-entry", [
        h("p", t("cram.known", { n: all.known, total: all.total })), bar(all),
        h("button.btn", { onclick: function () { MQ.ui.go("cramDeck", { id: c.id }); } }, "🃏 " + t("cram.deck.go"))
      ]),
      h("div.cram-strands", STRANDS.map(function (s) {
        const list = c.topics.filter(function (x) { return x.strand === s; });
        if (!list.length) return null;
        return h("div.cram-strand.cram-" + s, [
          h("h2", t("cram.strand." + s)),
          h("div.cram-grid", list.map(function (x) {
            const pr = R.topicProgress(c, x);
            return h("button.card.cram-tile" + (pr.known === pr.total ? ".done" : ""), { onclick: function () { MQ.ui.go("cramTopic", { id: c.id, topic: x.id }); } }, [
              h("span.cram-icon", x.icon || "•"),
              MQ.ui.bi("span.cram-ttl", txt(x.title)),
              h("span.tiny.cram-meta", (x.asks.length ? fire(x.asks.length) + " " + t("cram.asked", { n: x.asks.length }) + " · " : "") + "🃏 " + pr.known + "/" + pr.total),
              bar(pr)
            ]);
          }))
        ]);
      }))
    ]);
  });

  function askButton(a) {
    const hit = R.resolveAsk(a);
    if (!hit) return null;
    const year = a[0].replace(/\D/g, "");
    return h("button.btn.ghost.small.cram-ask", { onclick: function () { MQ.ui.go("exam", { id: a[0], q: a[1] }); } }, [
      h("strong", year + " · " + a[1]), " — " + txt(hit.q.topic).main
    ]);
  }
  function lessonButton(l, back) {
    const u = MQ.unit(l.unit);
    const s = u && u.sections.find(function (x) { return x.id === l.sec; });
    if (!s) return null;
    return h("button.btn.ghost.small.exam-link", { onclick: function () { MQ.ui.go("learn", { id: l.unit, sec: l.sec, back: back }); } },
      "📚 " + l.sec + " · " + I.pick(s.title, s.titleVi).main);
  }

  // One recall card: question first; tap to see the answer, then mark it known or not yet.
  function cardView(c, item, onMark) {
    const box = h("div.cram-card");
    let open = false;
    function render() {
      const on = R.isKnown(c.id, item.key);
      box.innerHTML = "";
      box.classList.toggle("known", on);
      box.appendChild(biRich("p.cram-q", item.card.q));
      if (!open) {
        box.appendChild(h("button.btn.small", { onclick: function () { open = true; render(); } }, "👀 " + t("cram.flip")));
        return;
      }
      box.appendChild(biRich("p.cram-a", item.card.a));
      box.appendChild(h("div.cram-rate", [
        h("button.btn.small" + (on ? ".on" : ""), { onclick: function () { R.setKnown(c.id, item.key, true); render(); if (onMark) onMark(true); } }, "✓ " + t("cram.got")),
        h("button.btn.ghost.small", { onclick: function () { R.setKnown(c.id, item.key, false); render(); if (onMark) onMark(false); } }, "↺ " + t("cram.again"))
      ]));
    }
    render();
    return box;
  }

  MQ.ui.route("cramTopic", function (p) {
    if (!E.ready()) return loadingView("cramTopic", p);
    const c = R.find(p.id);
    const i = c ? c.topics.findIndex(function (x) { return x.id === p.topic; }) : -1;
    if (i < 0) return h("section", [h("p.muted", t("exam.none"))]);
    const x = c.topics[i];
    const back = { route: "cramTopic", id: c.id, topic: x.id };
    const nav = function (k) { const y = c.topics[k]; return y ? h("button.btn.ghost.small", { onclick: function () { MQ.ui.go("cramTopic", { id: c.id, topic: y.id }); } }, (k < i ? "← " : "") + y.icon + " " + txt(y.title).main + (k > i ? " →" : "")) : null; };
    const easy = (c.explain || {})[x.id] || [];
    const fig = (c.figs || {})[x.id] || x.svg;
    const body = h("div.cram-body", [
      easy.length ? h("div.card.cram-easy", [h("h3", "🎈 " + t("cram.easy")), h("p.tiny", t("cram.easy.how")),
        h("div.cram-easy-list", easy.map(function (e) {
          return h("div.cram-easy-item", [h("span.cram-easy-icon", { "aria-hidden": "true" }, e.icon), h("div", [biRich("p.cram-easy-t", e.t), biRich("p.cram-easy-b", e.b)])]);
        }))]) : null,
      fig && x.cap ? h("figure.exam-fig.cram-fig", [h("div.figure", { svg: fig, role: "img", "aria-label": txt(x.cap).main }), MQ.ui.bi("figcaption", txt(x.cap))]) : null,
      h("div.card.cram-core", [h("h3", "🧠 " + t("cram.core")), h("ol", x.core.map(function (k) { return biRich("li", k); }))]),
      h("div.card.cram-traps", [h("h3", "⚠️ " + t("cram.traps")), h("ul", x.traps.map(function (k) { return biRich("li", k); }))])
    ]);
    if (MQ.examTerms) MQ.examTerms.link(body, back);   // 🔑 tap a key term to look it up
    return h("section.cram", [
      h("button.btn.ghost.back", { onclick: function () { MQ.ui.go("cram", { id: c.id }); } }, "← " + t("cram.title")),
      h("p.kicker", t("cram.strand." + x.strand)),
      h("h1", [x.icon + " ", txt(x.title).main]),
      txt(x.title).sub ? h("p.en", txt(x.title).sub) : null,
      body,
      x.asks.length ? h("div.card.cram-asks", [h("h3", "📝 " + t("cram.asks", { n: x.asks.length })), h("p.tiny", t("cram.asks.how")),
        h("div.cram-ask-list", x.asks.map(askButton))]) : null,
      h("div.card.cram-cards", [h("h3", "🃏 " + t("cram.cards")),
        h("div.cram-card-list", x.cards.map(function (card, k) { return cardView(c, { card: card, key: R.cardKey(x, k) }); }))]),
      h("div.exam-links", [h("span.tiny", t("exam.review"))].concat(x.links.map(function (l) { return lessonButton(l, back); }))),
      MQ.mindmapButton ? h("div.exam-links", x.links.map(function (l) { return l.unit; })
        .filter(function (n, k, a) { return a.indexOf(n) === k; }).map(function (n) { return MQ.mindmapButton(n); })) : null,
      h("div.cram-nav", [nav(i - 1), nav(i + 1)])
    ]);
  });

  // 🃏 Mixed deck: 10 cards across topics, cards not yet known first.
  MQ.ui.route("cramDeck", function (p) {
    if (!E.ready()) return loadingView("cramDeck", p);
    const c = R.find(p.id);
    if (!c) return h("section", [h("p.muted", t("exam.none"))]);
    const deck = R.deck(c, 10, Math.random, p.strand);
    let i = 0;
    let got = 0;
    const stage = h("div.cram-stage");
    function show() {
      stage.innerHTML = "";
      if (i >= deck.length) {
        stage.appendChild(h("div.card.cram-end", [h("h3", "🎉 " + t("cram.deck.done", { got: got, n: deck.length })),
          h("button.btn", { onclick: function () { MQ.ui.go("cramDeck", { id: c.id, strand: p.strand }); } }, "🔁 " + t("cram.deck.again"))]));
        return;
      }
      const item = deck[i];
      stage.appendChild(h("p.tiny", (i + 1) + "/" + deck.length + " · " + item.topic.icon + " " + txt(item.topic.title).main));
      let moved = false;                        // a quick double tap must not skip the next card
      stage.appendChild(cardView(c, item, function (ok) { if (moved) return; moved = true; if (ok) got++; i++; setTimeout(show, 250); }));
      stage.appendChild(h("button.btn.ghost.small", { onclick: function () { MQ.ui.go("cramTopic", { id: c.id, topic: item.topic.id }); } }, "📖 " + t("cram.deck.topic")));
    }
    show();
    return h("section.cram", [
      h("button.btn.ghost.back", { onclick: function () { MQ.ui.go("cram", { id: c.id }); } }, "← " + t("cram.title")),
      h("h1", "🃏 " + t("cram.deck.go")),
      h("div.chips", [null].concat(STRANDS).map(function (s) {
        return h("button.chip" + ((p.strand || null) === s ? ".on" : ""), { onclick: function () { MQ.ui.go("cramDeck", { id: c.id, strand: s }); } },
          s ? t("cram.strand." + s) : t("cram.all"));
      })),
      stage
    ]);
  });

  // Entry card at the top of the exam list.
  MQ.cramCard = function () {
    const c = R.all()[0];
    if (!c) return null;
    const pr = R.progress(c);
    return h("article.card.cram-entry", [
      MQ.ui.bi("h3", txt({ vi: "⚡ " + c.title.vi, en: "⚡ " + c.title.en })),
      h("p.tiny", t("cram.entry", { n: c.topics.length })),
      bar(pr),
      h("button.btn", { onclick: function () { MQ.ui.go("cram", { id: c.id }); } }, t("cram.go") + " ▸")
    ]);
  };
})();
