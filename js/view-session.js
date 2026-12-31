// 📅 "Today's session": one lesson from start to finish, one thing per screen: due reviews, the film, the ideas with a
// quick check each, practice, the result. Content: data/sessions.js; steps: js/session-logic.js. Trial with one lesson.
(function () {
  const h = MQ.ui.h, t = MQ.t, I = MQ.i18n, L = MQ.sessionLogic, KEY = "mathquest.session";
  const all = window.GAME_SESSIONS || {};
  const pick = function (p) { return I.pick(p[0], p[1]); };
  const today = function () { return MQ.review.dayIndex(Date.now()); };
  const read = function () { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; } };
  const write = function (s) { try { if (s) localStorage.setItem(KEY, JSON.stringify(s)); else localStorage.removeItem(KEY); } catch (e) { /* private window: not remembered */ } };

  const fixCount = function () { return Math.min(L.REVIEW_MAX, MQ.mistakes.run().length); };     // 🧩 questions once wrong come first
  function dueCount() {
    if (fixCount()) return fixCount();
    const d = MQ.state.get();
    return Math.min(L.REVIEW_MAX, MQ.review.due(MQ.units(), d.answers, d.review, today(), MQ.state.reviewLeft()).length);
  }
  function hasFilm(book, sec) { return /^http/.test(location.protocol) && (MQ.FILM_LIST || []).some(function (f) { return f.b === book && f.s === sec; }); }

  MQ.session = {
    has: function (book, sec) { return !!all[book + "/" + sec]; },
    /** { n, of } of an unfinished session of today, or null */
    open: function (book, sec) {
      const c = all[book + "/" + sec], s = c && L.resume(read(), book + "/" + sec, today(), c.ideas.length);
      return s && (s.step > 0 || s.idea > 0) ? { n: s.step + 1, of: s.steps.length } : null;
    },
    minutes: function (book, sec) { return all[book + "/" + sec].minutes; }
  };

  MQ.ui.route("session", function (p) {
    const u = MQ.unit(p.id), sec = u.sections.find(function (x) { return x.id === p.sec; });
    const key = MQ.book + "/" + sec.id, data = all[key];
    let s = L.resume(read(), key, today(), data.ideas.length) || L.fresh(key, today(), { due: dueCount(), film: hasFilm(MQ.book, sec.id) });
    if (s.steps[s.step] === "review" && !dueCount()) s = L.next(s);      // the reviews were finished before the game was closed
    let result = null;
    MQ.state.opened(u.id, sec.id); write(s);

    const head = h("header.ss-head"), stage = h("div.ss-stage");
    const root = h("section.session", [head, stage]);
    const go = function (n) { s = n; write(s.step === s.steps.length - 1 ? null : s); draw(); window.scrollTo(0, 0); };
    const forward = function () { go(L.next(s)); };

    function draw() {
      const step = s.steps[s.step];
      head.textContent = ""; stage.textContent = "";
      head.appendChild(h("button.ss-x", { type: "button", "aria-label": t("ss.leave"), onclick: function () { MQ.ui.go("books"); } }, "✕"));
      head.appendChild(h("div.ss-where", [
        h("div.ss-bar", { "aria-hidden": "true" }, s.steps.map(function (_, i) {
          const part = i < s.step || step === "end" ? 1 : i > s.step ? 0 : step === "ideas" ? s.idea / data.ideas.length : 0;
          return h("i" + (i === s.step ? ".cur" : ""), [h("b", { style: "width:" + Math.round(part * 100) + "%" })]);
        })),
        h("p", t("ss.step", { n: s.step + 1, of: s.steps.length }) + " · " + t("ss.name." + step))
      ]));
      stage.appendChild(VIEW[step]());
    }
    const button = function (label, fn, cls) { return h("button.hp-go" + (cls || ""), { type: "button", onclick: fn }, label); };
    const lessonName = function () {
      const n = I.pick(sec.title, sec.titleVi);
      return h("div.ss-title", [h("p.ss-kicker", t("home.lesson", { n: sec.id })), h("h1", n.main), n.sub ? h("p.ss-sub", { lang: "vi" }, n.sub) : null]);
    };

    const VIEW = {
      review: function () {
        return h("div", [h("h1", t("ss.review.title")), h("p.ss-lead", t(fixCount() ? "ss.review.fix" : "ss.review.lead")),
          MQ.playView({ fix: fixCount() ? 1 : 0, review: fixCount() ? 0 : 1, embed: { max: L.REVIEW_MAX, done: forward } })]);
      },
      film: function () {
        return h("div", [lessonName(), h("p.ss-lead", t("ss.film.lead")), MQ.film.lesson(MQ.book, sec.id), h("div.ss-foot", [button(t("ss.film.next"), forward)])]);
      },
      ideas: idea,
      practice: function () {
        return h("div", [h("h1", t("ss.practice.title")), h("p.ss-lead", t("ss.practice.lead")),
          MQ.playView({ id: u.id, sec: sec.id, embed: { done: function (r) { result = r; forward(); } } })]);
      },
      end: end
    };

    function idea() {
      const it = data.ideas[s.idea], fig = it.svg ? it : (sec.figures || []).find(function (f) { return f.at === it.fig; });
      const last = s.idea === data.ideas.length - 1;
      const say = h("div.ss-say", { "aria-live": "polite" });
      const next = button(last ? t("ss.ideas.done") : t("ss.ideas.next"), function () {
        if (last) forward(); else go(Object.assign({}, s, { idea: s.idea + 1 }));
      });
      next.hidden = true;
      let solved = false;
      const btns = it.choices.map(function (c) {
        const b = h("button.choice", { type: "button", onclick: function () {
          if (solved) return;
          say.textContent = "";
          if (c.no) { b.classList.add("wrong"); b.disabled = true; say.appendChild(MQ.ui.bi("p", pick(c.no))); say.className = "ss-say no"; say.scrollIntoView({ block: "nearest", behavior: "smooth" }); return; }
          solved = true; b.classList.add("right"); btns.forEach(function (x) { if (x !== b) x.disabled = true; });
          say.className = "ss-say ok"; say.appendChild(h("p", "✔ " + t("play.right")));
          next.hidden = false; MQ.fx.confetti(b, 14);
          next.scrollIntoView({ block: "end", behavior: "smooth" });
        } }, [MQ.ui.bi("span", pick(c.t))]);
        return b;
      });
      const more = it.more.reduce(function (out, i) {
        return out.concat(MQ.ui.biItems(I.pair(u, "s." + sec.id + ".learnDetail." + i, sec.learnDetail[i] || [])));
      }, []);
      return h("div.ss-idea", [
        h("p.ss-kicker", t("ss.idea", { n: s.idea + 1, of: data.ideas.length })),
        fig ? h("div.figure.ss-fig", { svg: fig.svg }) : null,
        MQ.learnSteps.biRich("p.ss-text", pick(it.text)),
        more.length ? h("details.ss-more", [h("summary", t("ss.more")), h("ul", more.map(function (x) { return MQ.learnSteps.biRich("li", x); }))]) : null,
        h("div.ss-check", [MQ.ui.bi("p.ss-q", pick(it.q)), h("div.choices", btns), say]),
        h("div.ss-foot", [next])
      ]);
    }

    function end() {
      const nx = L.after(MQ.units(), u.id, sec.id);
      const nt = nx ? I.pick(nx.sec.title, nx.sec.titleVi) : null;
      if (result && result.ok >= result.of * 0.7) setTimeout(function () { MQ.fx.confetti(root.querySelector(".finish-av"), 40); }, 250);
      return h("div.ss-end", [
        MQ.ui.avatarEl("div.finish-av", result && result.ok >= result.of * 0.7 ? "wow" : "happy"),
        h("h1", t("ss.end.title")),
        result ? h("p.ss-score", t("ss.end.score", { ok: result.ok, of: result.of })) : null,
        h("div.card.ss-today", [h("h2", t("ss.end.learnt")), h("ul", data.ideas.map(function (it) {
          return h("li", (pick(it.text).main.match(/\*\*(.+?)\*\*/g) || []).map(function (x) { return x.slice(2, -2); }).join(" · "));
        }))]),
        result && result.ok ? h("p.ss-lead", t("ss.end.tomorrow")) : null,
        h("div.ss-foot", [
          button(t("ss.end.stop"), function () { MQ.ui.go("books"); }),
          nx ? h("button.btn.ghost.ss-next", { type: "button", onclick: function () { MQ.ui.go("learn", { id: nx.unit.id, sec: nx.sec.id }); } },
            t("ss.end.next", { n: nx.sec.id, name: nt.main })) : null
        ])
      ]);
    }
    draw();
    return root;
  });
})();
