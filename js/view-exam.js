// 📝 Exam review screens: the list of papers ("exams") and one paper ("exam"). Each part of a question shows
// what it asks (in our own words), boxes to check short answers (right / not yet — never the answer),
// thinking hints revealed one by one, and links to the lesson ideas that hold the knowledge.
(function () {
  const h = MQ.ui.h;
  const t = MQ.t;
  const I = MQ.i18n;
  const E = MQ.exam;
  const txt = function (p) { return I.pick(p.en, p.vi); };          // { vi, en } → { main, sub } for the mode
  const label = function (x) { return typeof x === "string" ? x : txt(x).main; };

  // First visit: fetch the papers, then draw this screen again.
  function loadingView(name, p) {
    E.ensure().then(function () { if (MQ.ui.current && MQ.ui.current.name === name) MQ.ui.go(name, p); });
    return h("section.exams", [h("p.muted", "⏳ " + t("exam.loading"))]);
  }

  MQ.ui.route("exams", function () {
    if (!E.ready()) return loadingView("exams", {});
    const list = E.all();
    return h("section.exams", [
      h("button.btn.ghost.back", { onclick: function () { MQ.ui.go("map"); } }, "← " + t("hud.map")),
      h("h1", "📝 " + t("exam.title")),
      h("p.muted", t("exam.intro")),
      MQ.cramCard ? MQ.cramCard() : null,
      MQ.mindmapCard ? MQ.mindmapCard() : null,
      list.length ? h("div.exam-list", list.map(function (ex) {
        const p = E.progress(ex);
        return h("article.card.exam-card", [
          MQ.ui.bi("h3", txt(ex.title)),
          ex.note ? MQ.ui.bi("p.tiny", txt(ex.note)) : null,
          h("div.bar.small", [h("i", { style: { width: Math.round(100 * p.done / Math.max(1, p.total)) + "%" } })]),
          h("p.tiny", t("exam.progress", { done: p.done, total: p.total }) + " · " + t("exam.score", { got: p.got, max: p.max })),
          h("button.btn", { onclick: function () { MQ.ui.go("exam", { id: ex.id }); } }, t("exam.open") + " ▸")
        ]);
      })) : h("p.muted", t("exam.none"))
    ]);
  });

  function linkText(l) {
    const u = MQ.unit(l.unit);
    const s = u && u.sections.find(function (x) { return x.id === l.sec; });
    const title = s && !l.quiet ? I.pick(s.title, s.titleVi).main : "";     // quiet: the title would give the answer away
    const where = l.focus === "extend" ? t("exam.link.extend") : l.idea != null ? t("exam.link.idea", { n: l.idea + 1 }) : "";
    return "📚 " + t("exam.link.sec", { id: l.sec }) + (title ? " · " + title : "") + (where ? " — " + where : "");
  }


  // What the paper shows before the parts: retold text, a data table, or a figure we redrew ourselves (SVG).
  // The learner no longer needs the paper beside the screen. Labels stay letters, as on the paper.
  const cell = function (c) { return typeof c === "string" || typeof c === "number" ? String(c) : txt(c).main; };
  function stimView(list) {
    if (!list || !list.length) return null;
    return h("div.exam-stim", list.map(function (b) {
      if (b.type === "text") return MQ.ui.bi("p.exam-stim-text", txt(b.text));
      const cap = b.caption ? MQ.ui.bi("figcaption", txt(b.caption)) : null;
      if (b.type === "table") {
        return h("figure.exam-table", [cap, h("div.exam-table-wrap", [h("table", [
          b.head ? h("thead", [h("tr", b.head.map(function (c) { return h("th", { scope: "col" }, cell(c)); }))]) : null,
          h("tbody", b.rows.map(function (r) { return h("tr", r.map(function (c, i) { return i === 0 && b.rowHead ? h("th", { scope: "row" }, cell(c)) : h("td", cell(c)); })); }))
        ])])]);
      }
      if (b.type === "svg") return h("figure.exam-fig", [h("div.figure", { svg: b.svg, role: "img", "aria-label": b.caption ? txt(b.caption).main : t("exam.fig") }), cap]);
      return null;
    }));
  }

  function fieldInput(f, i, st) {
    const cls = st.ok.indexOf(i) !== -1 ? ".ok" : st.tries && st.lastBad && st.lastBad.indexOf(i) !== -1 ? ".bad" : "";
    let input;
    if (f.type === "mc") {
      input = h("select.exam-in", { "data-i": i, "aria-label": f.label ? label(f.label) : t("exam.answer") },
        [h("option", { value: "" }, t("exam.choose"))].concat(f.choices.map(function (c, k) { return h("option", { value: String(k) }, label(c)); })));
    } else {
      input = h("input.exam-in", { "data-i": i, type: "text", inputmode: f.type === "num" ? "decimal" : "text", autocomplete: "off",
        "aria-label": f.label ? label(f.label) : t("exam.answer"), placeholder: t(f.type === "num" ? "exam.ph.num" : "exam.ph.text") });
    }
    if (st.vals && st.vals[i] != null) input.value = st.vals[i];
    input.addEventListener("input", st.keep);     // keep what was typed when a hint re-draws the part
    input.addEventListener("change", st.keep);
    return h("label.exam-field" + cls, [
      f.label ? h("span.exam-flabel", label(f.label)) : null,
      input,
      f.unit ? h("span.exam-unit", f.unit) : null,
      cls === ".ok" ? h("span.exam-mark", "✓") : cls === ".bad" ? h("span.exam-mark", "✗") : null
    ]);
  }

  // 📖 Model answer + "why" (lesson fact → answer) + mark scheme. Opens only after an attempt (E.canReveal).
  function keyView(ex, key, item, st, render) {
    const a = item.answer;
    if (!a) return null;
    const open = !(item.fields || []).length;
    if (!st.revealed) {
      const msg = h("p.tiny.exam-key-need", { "aria-live": "polite" });
      return h("div.exam-key.closed", [
        h("button.btn.ghost.small.exam-key-btn", {
          onclick: function () {
            const now = E.entry(ex.id, key);                 // the draft is saved per keystroke without a re-draw
            const r = E.canReveal(item, now);
            if (!r.ok) { msg.textContent = t(r.need); return; }
            E.save(ex.id, key, { revealed: true, peek: !open && !now.done });
            render();
          }
        }, "📖 " + t(open ? "exam.key.open.btn" : "exam.key.btn")),
        msg
      ]);
    }
    const parts = [
      h("h4", "📖 " + t("exam.key.title")),
      MQ.ui.bi("div.exam-key-answer", txt(a.text)),
      a.why ? h("div.exam-key-why", [h("strong", "🔗 " + t("exam.key.why")), MQ.ui.bi("div", txt(a.why))]) : null
    ];
    if (open && item.scheme && item.scheme.length) {
      const hit = E.found(item, st.note);
      const max = E.maxMarks(item);
      parts.push(h("div.exam-scheme", [
        h("strong", "✅ " + t("exam.key.scheme", { n: max })),
        h("p.tiny", t("exam.key.scheme.how")),
        h("ul", item.scheme.map(function (p, i) {
          const on = (st.pts || []).indexOf(i) !== -1;
          return h("li" + (hit.indexOf(i) !== -1 ? ".hit" : ""), [h("label", [
            h("input", { type: "checkbox", checked: on ? true : null, onchange: function (e) {
              const cur = E.entry(ex.id, key).pts || [];
              const pts = e.target.checked ? cur.concat(i).filter(function (v, k, arr) { return arr.indexOf(v) === k; })
                : cur.filter(function (v) { return v !== i; });
              E.save(ex.id, key, { pts: pts, done: true });
              render();
            } }),
            " ", MQ.ui.bi("span", txt(p.pt)),
            hit.indexOf(i) !== -1 ? h("span.exam-hit", " 🔎 " + t("exam.key.found")) : null
          ])]);
        })),
        h("p.exam-score", t("exam.key.score", { got: E.earned(item, st), n: max }))
      ]));
    } else if (st.peek) {
      parts.push(h("p.tiny", t("exam.key.peeked")));
    }
    return h("div.exam-key", parts);
  }

  function itemView(ex, q, item) {
    const key = q.id + "." + item.id;
    const box = h("div.exam-item");
    function render() {
      const st = E.entry(ex.id, key);
      st.keep = function () {
        const vals = [];
        box.querySelectorAll(".exam-in").forEach(function (el) { vals[Number(el.getAttribute("data-i"))] = el.value; });
        E.save(ex.id, key, { vals: vals });
      };
      const think = item.think || [];
      const fields = item.fields || [];
      box.innerHTML = "";
      box.classList.toggle("done", !!st.done);
      const head = h("div.exam-item-head", [
        h("span.exam-iid", "(" + item.id + ")"),
        MQ.ui.bi("p.exam-ask", txt(item.ask)),
        item.marks ? h("span.exam-marks", t("exam.marks", { n: item.marks })) : null
      ]);
      const check = function () {
        const bad = [];
        const ok = [];
        const vals = [];
        box.querySelectorAll(".exam-in").forEach(function (el) {
          const i = Number(el.getAttribute("data-i"));
          vals[i] = el.value;
          const r = E.checkField(fields[i], el.value);
          (r.ok ? ok : bad).push(i);
        });
        if (item.distinct) E.dupes(vals, ok, item.groups).forEach(function (i) { ok.splice(ok.indexOf(i), 1); bad.push(i); });
        const all = bad.length === 0;
        E.save(ex.id, key, { tries: st.tries + 1, ok: ok, lastBad: bad, vals: vals, done: all || st.done,
          hints: all ? st.hints : Math.min(think.length, st.hints + 1) });
        if (all) { MQ.ui.mood("happy"); MQ.fx && MQ.fx.pop && MQ.fx.pop(box, "jump"); }
        render();
        box.querySelector(".exam-fb").textContent = all ? t("exam.fb.ok") : t("exam.fb.bad", { ok: ok.length, n: fields.length });
      };
      const answer = fields.length ? h("div.exam-fields", fields.map(function (f, i) { return fieldInput(f, i, st); }).concat([
        h("button.btn.small", { onclick: check }, t("exam.check"))
      ])) : h("div.exam-open", [
        h("p.tiny", t("exam.open.note")),
        h("textarea.exam-note", { rows: 3, placeholder: t("exam.note.ph"), "aria-label": t("exam.note.ph"),
          oninput: function (e) { E.save(ex.id, key, { note: e.target.value }); } }, st.note || ""),   // saved per keystroke: iPhone may close the app
        h("label.exam-self", [
          h("input", { type: "checkbox", checked: st.done ? true : null, onchange: function (e) { E.save(ex.id, key, { done: e.target.checked }); render(); } }),
          " " + t("exam.self")
        ])
      ]);
      const hints = think.slice(0, st.hints).map(function (x, i) { return MQ.ui.bi("li", txt(x)); });
      box.appendChild(head);
      const own = stimView(item.stim);
      if (own) box.appendChild(own);
      box.appendChild(answer);
      box.appendChild(h("p.exam-fb", { "aria-live": "polite" }));
      if (think.length) {
        box.appendChild(h("div.exam-think", [
          hints.length ? h("ol.exam-hints", hints) : null,
          st.hints < think.length ? h("button.btn.ghost.small", {
            onclick: function () { E.save(ex.id, key, { hints: st.hints + 1 }); render(); }
          }, "💡 " + t("exam.hint", { n: st.hints + 1, total: think.length })) : null
        ]));
      }
      if (item.links && item.links.length) {
        box.appendChild(h("div.exam-links", [h("span.tiny", t("exam.review"))].concat(item.links.map(function (l) {
          return h("button.btn.ghost.small.exam-link", {
            onclick: function () { MQ.ui.go("learn", { id: l.unit, sec: l.sec, idea: l.idea, focus: l.focus, back: { id: ex.id, q: q.id } }); }
          }, linkText(l));
        }))));
      }
      const k = keyView(ex, key, item, st, render);
      if (k) box.appendChild(k);
      if (MQ.examTerms) MQ.examTerms.link(box, { id: ex.id, q: q.id });   // 🔑 tap a term to look it up
    }
    render();
    return box;
  }

  // Plain text a question shows before any answer is opened — the terms found here make its 🔑 strip.
  function stimTexts(list) {
    return (list || []).reduce(function (a, b) {
      const pairs = [b.caption, b.text].concat(b.type === "table" ? [].concat(b.head || [], ...b.rows) : []);
      return a.concat(pairs.filter(function (c) { return c != null; }).map(function (c) { return typeof c === "object" ? c.en + " " + c.vi : String(c); }));
    }, []);
  }
  function questionTexts(q) {
    return [q.topic.en, q.topic.vi].concat(stimTexts(q.stim), q.items.reduce(function (a, it) {
      return a.concat([it.ask.en, it.ask.vi], stimTexts(it.stim));
    }, []));
  }

  function questionCard(ex, q, open) {
    const doneN = q.items.filter(function (it) { return E.entry(ex.id, q.id + "." + it.id).done; }).length;
    const back = { id: ex.id, q: q.id };
    const head = h("div.exam-qhead", [
      q.paper ? MQ.ui.bi("p.tiny.exam-paper", txt(q.paper)) : null,
      MQ.examTerms ? MQ.examTerms.strip(questionTexts(q), back) : null,
      stimView(q.stim)
    ]);
    if (MQ.examTerms) MQ.examTerms.link(head.querySelector(".exam-stim"), back);
    return h("details.card.exam-q", { id: "exq-" + q.id, open: open ? true : null }, [
      h("summary", [
        h("span.exam-qid", q.id),
        MQ.ui.bi("span.exam-topic", txt(q.topic)),
        h("span.exam-qprog", doneN + "/" + q.items.length)
      ]),
      head,
      h("div", q.items.map(function (it) { return itemView(ex, q, it); }))
    ]);
  }

  MQ.ui.route("exam", function (p) {
    if (!E.ready()) return loadingView("exam", p);
    const ex = E.find(p.id);
    if (!ex) return h("section", [h("p.muted", t("exam.none"))]);
    const partId = p.part || (p.q ? (ex.parts.find(function (pt) { return pt.questions.some(function (q) { return q.id === p.q; }); }) || ex.parts[0]).id : ex.parts[0].id);
    const part = ex.parts.find(function (pt) { return pt.id === partId; }) || ex.parts[0];
    const pr = E.progress(ex);
    const view = h("section.exam", [
      h("button.btn.ghost.back", { onclick: function () { MQ.ui.go("exams"); } }, "← " + t("exam.title")),
      MQ.ui.bi("h1", txt(ex.title)),
      h("div.card.exam-rules", [h("h3", "🧭 " + t("exam.how")), h("ul", [1, 2, 3].map(function (n) { return h("li", t("exam.how." + n)); }))]),
      h("p.tiny", t("exam.progress", { done: pr.done, total: pr.total }) + " · " + t("exam.score", { got: pr.got, max: pr.max })),
      h("div.chips", ex.parts.map(function (pt) {
        return h("button.chip" + (pt.id === part.id ? ".on" : ""), { onclick: function () { MQ.ui.go("exam", { id: ex.id, part: pt.id }); } }, label(pt.title));
      })),
      h("div.exam-qs", part.questions.map(function (q) { return questionCard(ex, q, q.id === p.q); }))
    ]);
    if (p.q) setTimeout(function () { const el = document.getElementById("exq-" + p.q); if (el && el.scrollIntoView) el.scrollIntoView({ block: "start" }); }, 30);
    return view;
  });

  // Entry card on the map of a book that has exam papers.
  MQ.examCard = function () {
    if (!E.available()) return null;
    return h("div.card.exam-entry", [
      h("h3", "📝 " + t("exam.title")),
      h("p.tiny", t("exam.entry")),
      h("button.btn", { "data-act": "exams", onclick: function () { MQ.ui.go("exams"); } }, t("exam.go") + " ▸")
    ]);
  };
})();
