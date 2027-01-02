// 🏮 The village that remembers (trial: data/village.js). The lanterns of a lesson's house show how well the lesson is remembered;
// a friend at the door asks one question when the lesson is due; a new lesson goes: guess → film → recall → 3 questions → lantern lit,
// and it leaves a riddle whose answer comes the next day. Rules: js/memory.js. Scene: js/world3d/scene-unit.js.
(function () {
  const h = MQ.ui.h, t = MQ.t, I = MQ.i18n, M = MQ.memory, PRACTICE = 3;
  const all = window.GAME_VILLAGE || {};
  const two = function (p) { return I.pick(p[0], p[1]); };
  const today = function () { return MQ.review.dayIndex(Date.now()); };
  const dataOf = function (sec) { return all[MQ.book + "/" + sec] || null; };
  const secOf = function (u, id) { return u.sections.find(function (x) { return x.id === id; }); };
  const when = function (n) { return n <= 1 ? t("lamp.tomorrow") : t("lamp.days", { n: n }); };

  function of(u, sec) { const d = MQ.state.get(); return M.lamp(MQ.review.cardRec(d.answers, d.review, u, sec), today()); }
  function has(u) { return u.sections.some(function (s) { return dataOf(s.id); }); }
  /** lessons of the unit whose friend has a question now */
  function waiting(u) { return MQ.state.reviewLeft() ? u.sections.filter(function (s) { return dataOf(s.id) && of(u, s).state === "soft"; }) : []; }
  function setVillage(k, sec, v) { MQ.state.update(function (d) { d.village[k][sec] = v; }); }

  // ---- a friend who got something wrong (js/view-teach.js) ----
  const taught = function (sec) { return MQ.state.get().village.taught[sec.id] != null; };
  function canTeach(u, sec) { const d = dataOf(sec.id); return !!(d && d.teach) && !taught(sec) && of(u, sec).state !== "dark"; }
  /** the friend at the door of a lesson, as js/avatar.js and hero.js draw it: a graduation cap once the learner has taught it */
  function friend(u, sec) {
    const f = M.friend(MQ.ui.charOf(MQ.state.get().profile).animal, u.id, u.sections.indexOf(sec));
    f.acc = dataOf(sec.id) && taught(sec) ? "gradcap" : MQ.state.starsFor(MQ.state.sectionMastery(u, sec)) >= 3 ? "party" : "none";
    return f;
  }

  // ---- 🎁 presents (js/memory.js), shown in the village by js/world3d/bonus.js ----
  const ICON = { 1: "🌷", 2: "🎡", 4: "🎈", 8: "🌟" };
  const shown = function (sec) { return (MQ.state.get().village.gift[sec.id] || 0) & 15; };      // already standing in the village
  function pet(u) { return M.pet(u.sections.reduce(function (n, s) { return n + (dataOf(s.id) ? M.count(shown(s)) : 0); }, 0), u.sections.filter(function (s) { return dataOf(s.id); }).length); }
  /** earned since the last look: [{ sec, bit }]; from now on they stand in the village */
  function claim(u) {
    const v = MQ.state.get().village, news = [], next = {};
    u.sections.forEach(function (s) {
      if (!dataOf(s.id)) return;
      const old = shown(s), now = M.gifts(of(u, s).state, v, s.id);
      if (now === old) return;
      next[s.id] = now; M.GIFTS.forEach(function (b) { if (now & b & ~old) news.push({ sec: s, bit: b }); });
    });
    if (news.length) MQ.state.update(function (d) { Object.assign(d.village.gift, next); });
    return news;
  }
  function giftRow(u, sec) {
    const have = M.gifts(of(u, sec).state, MQ.state.get().village, sec.id);
    return h("div.gift-row", { role: "list", "aria-label": t("gift.title") }, M.GIFTS.map(function (b) {
      const on = !!(have & b);
      return h("span.gift" + (on ? ".on" : ""), { role: "listitem", "aria-label": t("gift.how." + b) + (on ? " ✔" : "") }, [h("i", { "aria-hidden": "true" }, ICON[b]), h("small", (on ? "✔ " : "") + t("gift.how." + b))]);
    }));
  }
  const called = function (u) { return MQ.state.get().village.pet[u.id] || t("pet.name"); };        // every village has its own dragon
  function petLine(u, go) {
    const p = pet(u);
    return h((go ? "button" : "div") + ".pet-line", go ? { type: "button", "data-act": "pet", onclick: go } : {}, [
      h("span", p.state === "egg" ? "🥚 " + t("pet.egg", { n: p.have, of: p.hatch }) : p.state === "dragon" ? "🐲 " + t("pet.next", { who: called(u), n: p.have, of: p.all }) : "🏮 " + t("pet.all")),
      h("span.pet-bar", { "aria-hidden": "true" }, [h("b", { style: "width:" + Math.round(100 * (p.state === "egg" ? p.have / p.hatch : p.have / p.all)) + "%" })])
    ]);
  }
  /** the card of the egg or the young dragon. o = { named(), feast() } */
  function petCard(u, o) {
    const p = pet(u), egg = p.state === "egg", name = h("input.pet-name", { type: "text", maxLength: 14, value: MQ.state.get().village.pet[u.id] || "", placeholder: t("pet.name.ask"), "aria-label": t("pet.name.ask") });
    const save = function () { const v = M.petName(name.value); MQ.state.update(function (d) { if (v) d.village.pet[u.id] = v; else delete d.village.pet[u.id]; }); o.named(); };
    return [
      h("h2", egg ? "🥚 " + t("pet.egg.title") : "🐲 " + called(u)), petLine(u), h("p", t(egg ? "pet.egg.how" : "pet.dragon.how")),
      h("ul.pet-how", M.GIFTS.map(function (b) { return h("li", ICON[b] + " " + t("gift.long." + b)); })),
      egg ? null : h("form.pet-form", { onsubmit: function (e) { e.preventDefault(); save(); } }, [name, h("button.btn", { type: "submit" }, t("pet.name.save"))]),
      p.state === "feast" ? h("button.btn.big", { "data-act": "feast", onclick: o.feast }, "🏮 " + t("pet.feast")) : null
    ];
  }

  // ---- the guess before the film ----
  /** for the film player: asks once per lesson, or null */
  function guess(film) {
    const sec = Object.keys(all).filter(function (k) { return k.indexOf(MQ.book + "/") === 0 && all[k].film === film; }).map(function (k) { return k.split("/")[1]; })[0];
    if (!sec || MQ.state.get().village.guess[sec] != null) return null;
    return function (box, go) {
      const g = dataOf(sec).guess;
      box.appendChild(h("p.lamp-kicker", "🤔 " + t("lamp.guess")));
      box.appendChild(MQ.ui.bi("p.lamp-q", two(g.q)));
      box.appendChild(h("div.choices", g.choices.map(function (c, i) {
        return h("button.choice", { type: "button", onclick: function () { setVillage("guess", sec, i); go(); } }, [MQ.ui.bi("span", two(c.t))]);
      })));
      box.appendChild(h("p.lamp-note", t("lamp.guess.note")));
      box.scrollIntoView({ block: "nearest", behavior: "smooth" });
    };
  }
  /** what the learner thought, and what the film showed */
  function compare(sec) {
    const g = dataOf(sec).guess, i = MQ.state.get().village.guess[sec], mine = i == null ? null : g.choices[i];
    if (!mine) return null;
    return h("div.lamp-compare" + (mine.ok ? ".ok" : ""), [
      h("p", [t("lamp.youSaid") + " ", h("b", two(mine.t).main)]),
      h("p.lamp-verdict", mine.ok ? "🎯 " + t("lamp.guess.right") : "💡 " + t("lamp.guess.other")),
      MQ.ui.bi("p", two(g.after))
    ]);
  }

  // ---- in the village ----
  const dot = function (s) { return h("i.lamp-dot." + s, { "aria-hidden": "true" }); };
  function line(l) { return h("p.lamp-line." + l.state, [dot(l.state), " " + t("lamp.state." + l.state, { when: when(l.days) })]); }
  function mark(u, sec) { if (!dataOf(sec.id)) return null; const s = of(u, sec).state; return h("span.lamp-mark", { role: "img", title: t("lamp.short." + s), "aria-label": t("lamp.short." + s) }, [dot(s)]); }
  function hub(u, goPet) {
    if (!has(u)) return null;
    const n = waiting(u).length, lit = u.sections.filter(function (s) { return of(u, s).state !== "dark"; }).length, cap = u.sections.filter(taught).length;
    return h("div.lamp-hub", [h("p", [h("b", t("lamp.count", { n: lit, of: u.sections.length })), n ? " · " + t("lamp.waiting", { n: n }) : ""]), cap ? h("p", "🎓 " + t("teach.count", { n: cap, of: u.sections.length })) : null, petLine(u, goPet), MQ.purse ? MQ.purse.village(u) : null, h("p.tiny", t("lamp.about"))]);
  }
  /** the top of a lesson's card. o = { ask(node): shows the question in the card, back(): the card again } */
  function card(u, sec, o) {
    const data = dataOf(sec.id);
    if (!data) return null;
    const l = of(u, sec), v = MQ.state.get().village, r = M.riddle(v, sec.id, today()), out = [line(l)];
    if (r === "ready") out.push(riddleBox(u, sec, o.gift));
    if (l.state === "soft" && MQ.state.reviewLeft()) out.push(h("button.btn.big.lamp-ask", { "data-act": "ask", onclick: function () { o.ask(door(u, sec, o)); } }, "🏮 " + t("lamp.ask")));
    if (canTeach(u, sec)) out.push(h("button.btn" + (out.length > 1 ? "" : ".big") + ".lamp-teach", { "data-act": "teach", onclick: function () { MQ.ui.go("teach", { id: u.id, sec: sec.id }); } }, [h("span.teach-mini", { svg: MQ.avatar.svg(friend(u, sec), "think"), "aria-hidden": "true" }), h("span", t("teach.open", { who: t("teach.who." + friend(u, sec).animal) }))]));
    else if (data.teach && taught(sec)) out.push(h("p.lamp-note", ["🎓 " + t("teach.done", { who: t("teach.who." + friend(u, sec).animal) }) + " ", h("button.teach-again", { type: "button", "data-act": "teach", onclick: function () { MQ.ui.go("teach", { id: u.id, sec: sec.id }); } }, t("teach.again"))]));
    if (r === "wait") out.push(h("p.lamp-note", "🧩 " + t("lamp.riddle.wait")));
    if (l.state === "dark" || r === null) out.push(h("button.btn.big.lamp-learn", { "data-act": "light", onclick: function () { MQ.ui.go("lamp", { id: u.id, sec: sec.id }); } }, (data.film ? "🎬 " : "🤔 ") + t(l.state === "dark" ? "lamp.light" : data.film ? "lamp.film" : "lamp.nofilm")));
    out.push(giftRow(u, sec));
    return h("div.lamp-card", out);
  }
  function door(u, sec, o) {
    return h("div.lamp-door", [h("p.kicker", "🏮 " + t("lamp.door", { n: sec.id })), MQ.playView({ review: 1, only: { u: u.id, s: sec.id }, embed: { done: function (r) { o.answered(!!r.ok, of(u, sec)); } } })]);
  }
  function answered(ok, l) {
    return h("div.lamp-result" + (ok ? ".ok" : ""), { "aria-live": "polite" }, [h("b", t(ok ? "lamp.right" : "lamp.wrong")), h("p", t(ok ? "lamp.right.next" : "lamp.wrong.next", { when: when(l.days) }))]);
  }
  function riddleBox(u, sec, gift) {
    const data = dataOf(sec.id), box = h("div.lamp-riddle", [h("p.lamp-kicker", "🧩 " + t("lamp.riddle.back")), MQ.ui.bi("p.lamp-q", two(data.riddle.q))]);
    box.appendChild(h("button.btn", { "data-act": "riddle", onclick: function (e) { e.currentTarget.remove(); setVillage("told", sec.id, today()); box.appendChild(h("div.lamp-answer", [MQ.ui.bi("p", two(data.riddle.a))])); if (gift) gift(); } }, t("lamp.riddle.show")));
    return box;
  }

  // ---- a new lesson, one thing per screen ----
  MQ.ui.route("lamp", function (p) {
    const u = MQ.unit(p.id), sec = u && secOf(u, p.sec), data = sec && dataOf(sec.id);
    if (!data) { setTimeout(function () { MQ.ui.go("map"); }, 0); return h("div"); }
    const http = /^http/.test(location.protocol), steps = [http && data.film ? "film" : "guess", "recall", "practice", "end"];
    let step = Math.min(p.step || 0, steps.length - 1);
    MQ.state.opened(u.id, sec.id);
    const head = h("header.ss-head"), stage = h("div.ss-stage"), root = h("section.session.lamp", [head, stage]);
    const name = I.pick(sec.title, sec.titleVi);
    const button = function (label, fn, cls) { return h("button.hp-go" + (cls || ""), { type: "button", onclick: fn }, label); };
    const next = function () { step++; if (MQ.ui.current) MQ.ui.current.params.step = step; draw(); window.scrollTo(0, 0);
      const b = document.querySelector("#fx-layer .fx-banner"); if (b && steps[step] === "end") b.remove();      // "the next question will be harder": there is none
    };
    const village = function (lit) { MQ.ui.go("unit", lit ? { id: u.id, lit: sec.id } : { id: u.id, at: sec.id }); };

    function draw() {
      head.textContent = ""; stage.textContent = "";
      head.appendChild(h("button.ss-x", { type: "button", "aria-label": t("ss.leave"), onclick: function () { village(false); } }, "✕"));
      head.appendChild(h("div.ss-where", [
        h("div.ss-bar", { "aria-hidden": "true" }, steps.map(function (_, i) { return h("i" + (i === step ? ".cur" : ""), [h("b", { style: "width:" + (i < step || steps[step] === "end" ? 100 : 0) + "%" })]); })),
        h("p", t("ss.step", { n: step + 1, of: steps.length }) + " · " + t("lamp.step." + steps[step]))
      ]));
      stage.appendChild(VIEW[steps[step]]());
    }

    const VIEW = {
      /** a lesson without a film: the guess, then what the book says */
      guess: function () {
        const g = data.guess, out = h("div", { "aria-live": "polite" }), had = MQ.state.get().village.guess[sec.id] != null;
        const list = h("div.choices", g.choices.map(function (c, i) {
          return h("button.choice", { type: "button", onclick: function () { if (!had) setVillage("guess", sec.id, i); tell(i); } }, [MQ.ui.bi("span", two(c.t))]);
        }));
        function tell(i) {
          list.querySelectorAll("button").forEach(function (b, k) { b.disabled = true; if (g.choices[k].ok) b.classList.add("teach-ok"); });
          const c = g.choices[i];
          out.appendChild(h("div.lamp-compare" + (c.ok ? ".ok" : ""), [h("p.lamp-verdict", c.ok ? "🎯 " + t("lamp.guess.right") : "💡 " + t("lamp.guess.really")), MQ.ui.bi("p", two(g.after))]));
          if ((sec.learn || []).length) out.appendChild(h("div.world-learn.lamp-keys", [h("p.kicker", "💡 " + t("learn.key")), h("ul", MQ.ui.biItems(I.pair(u, "s." + sec.id + ".learn", sec.learn)).slice(0, 4).map(function (x) { return MQ.learnSteps.biRich("li", x); }))]));
          out.appendChild(h("div.ss-foot", [button(t("lamp.guess.next"), next)])); out.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }
        return h("div", [
          h("div.ss-title", [h("p.ss-kicker", t("home.lesson", { n: sec.id })), h("h1", name.main), name.sub ? h("p.ss-sub", { lang: "vi" }, name.sub) : null]),
          h("p.lamp-kicker", "🤔 " + t("lamp.guess")), MQ.ui.bi("p.lamp-q", two(g.q)), list, out
        ]);
      },
      film: function () {
        const result = h("div", { "aria-live": "polite" }), go = button(t("lamp.film.next"), next);
        return h("div", [
          h("div.ss-title", [h("p.ss-kicker", t("home.lesson", { n: sec.id })), h("h1", name.main), name.sub ? h("p.ss-sub", { lang: "vi" }, name.sub) : null]),
          h("p.ss-lead", t("lamp.film.lead")),
          MQ.film.lesson(MQ.book, sec.id, { only: data.film, onEnd: function () { const c = compare(sec.id); result.textContent = ""; if (c) result.appendChild(c); go.scrollIntoView({ block: "end", behavior: "smooth" }); } }),
          result, h("div.ss-foot", [go])
        ]);
      },
      recall: function () {
        const r = data.recall, text = h("textarea.lamp-text", { rows: 4, placeholder: t("lamp.recall.type"), "aria-label": t("lamp.recall.type") }), out = h("div", { "aria-live": "polite" });
        const show = button(t("lamp.recall.show"), function () {
          const got = M.found(text.value, r.parts), n = got.filter(Boolean).length; show.remove(); text.readOnly = true;
          out.appendChild(h("div.lamp-model", [
            text.value.trim() ? h("p", h("b", t("lamp.recall.got", { n: n, of: r.parts.length }))) : null,
            h("div.lamp-parts", r.parts.map(function (x, i) { return h("span" + (got[i] ? ".on" : ""), (got[i] ? "✔ " : "") + x[0]); })),
            MQ.ui.bi("p", two(r.model)), h("p.lamp-note", t("lamp.recall.why"))
          ]));
          out.appendChild(h("div.ss-foot", [button(t("lamp.recall.next"), next)]));
          out.scrollIntoView({ block: "nearest", behavior: "smooth" });
        });
        return h("div", [h("h1", t("lamp.recall.title")), h("p.ss-lead", t("lamp.recall.lead")), MQ.ui.bi("p.lamp-q", two(r.q)), text, show, out]);
      },
      practice: function () {
        return h("div", [h("h1", t("lamp.practice.title")), h("p.ss-lead", t("lamp.practice.lead")), MQ.playView({ id: u.id, sec: sec.id, embed: { max: PRACTICE, done: next } })]);
      },
      end: function () {
        const lit = of(u, sec).state !== "dark", v = MQ.state.get().village;
        if (v.riddle[sec.id] == null) setVillage("riddle", sec.id, today());
        const r = M.riddle(MQ.state.get().village, sec.id, today());
        return h("div.ss-end", [
          MQ.ui.avatarEl("div.finish-av", lit ? "wow" : "happy"),
          h("h1", t(lit ? "lamp.end.lit" : "lamp.end.dark")),
          h("p.ss-lead", t(lit ? "lamp.end.lit.lead" : "lamp.end.dark.lead")),
          r === "wait" ? h("div.lamp-riddle", [h("p.lamp-kicker", "🧩 " + t("lamp.riddle.new")), MQ.ui.bi("p.lamp-q", two(data.riddle.q)), h("p.lamp-note", t("lamp.riddle.wait"))]) : null,
          h("div.ss-foot", [lit ? button("🏮 " + t("lamp.end.see"), function () { village(true); }) : button(t("lamp.end.again"), function () { step = steps.indexOf("practice"); draw(); })])
        ]);
      }
    };
    draw();
    return root;
  });

  /** the line on the page of the book */
  function row(units) {
    const all = units.filter(has), last = MQ.state.get().last, dark = function (x) { return x.sections.some(function (s) { return dataOf(s.id) && of(x, s).state === "dark"; }); };
    // a friend who waits comes first, then the unit opened last, then the first one with a dark house
    const u = all.find(function (x) { return waiting(x).length; }) || all.find(function (x) { return last && String(x.id) === String(last.u); }) || all.find(dark) || all[0];
    if (!u) return null;
    const n = waiting(u).length;
    return h("button.hp-review.lamp-row", { "data-act": "village", onclick: function () { MQ.ui.go("unit", { id: u.id }); } }, [h("span", "🏮 " + t("lamp.row", { u: u.id }) + (n ? " · " + t("lamp.waiting", { n: n }) : "")), h("b", t("lamp.row.go"))]);
  }

  MQ.lamp = { shown: shown, pet: pet, claim: claim, petCard: petCard, petLine: petLine, called: called, icon: ICON, data: dataOf, today: today, canTeach: canTeach, friend: friend, guess: guess, of: of, has: has, on: function (sec) { return !!dataOf(sec.id); }, waiting: waiting, card: card, answered: answered, mark: mark, hub: hub, row: row };
})();
