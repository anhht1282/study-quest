// 🔑 Key terms in an exam paper: words are underlined where they appear (task, figure captions, tables, hints,
// model answer); tapping one opens a small card — what it is, what it is for, an example — with buttons to the
// exact lesson idea. The learner looks up just that word instead of re-reading a whole lesson.
(function () {
  const h = MQ.ui.h;
  const t = MQ.t;
  const I = MQ.i18n;
  const E = MQ.exam;
  const txt = function (p) { return I.pick(p.en, p.vi); };

  let cache = { book: null, size: -1, list: [], matcher: null, byId: {} };
  function data() {
    if (cache.book !== MQ.book || cache.size !== (window.GAME_TERMS || []).length) {   // term files load late, in any order
      const list = E.terms();
      const byId = {};
      list.forEach(function (x) { byId[x.id] = x; });
      cache = { book: MQ.book, list: list, matcher: E.termMatcher(list), byId: byId, size: (window.GAME_TERMS || []).length };
    }
    return cache;
  }

  // Never inside controls, drawings or an already linked word.
  const SKIP = "button, select, option, textarea, input, svg, .term, summary .exam-qid, .exam-qprog";

  /** Underline term mentions inside root; each term is linked once per root (the first time it appears). */
  function link(root, back) {
    const d = data();
    if (!root || !d.matcher) return;
    const seen = {};
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        const p = n.parentElement;
        return p && !p.closest(SKIP) && n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      const text = node.nodeValue;
      const hits = E.findTerms(text, d.matcher).filter(function (m) {
        if (seen[m.id]) return false;
        seen[m.id] = true;
        return true;
      });
      if (!hits.length) return;
      const frag = document.createDocumentFragment();
      let at = 0;
      hits.forEach(function (m) {
        if (m.index > at) frag.appendChild(document.createTextNode(text.slice(at, m.index)));
        const word = text.slice(m.index, m.index + m.length);
        frag.appendChild(h("button.term", { type: "button", "data-term": m.id, title: t("term.tap"),
          onclick: function (e) { e.preventDefault(); e.stopPropagation(); open(m.id, back); } }, word));
        at = m.index + m.length;
      });
      if (at < text.length) frag.appendChild(document.createTextNode(text.slice(at)));
      node.parentNode.replaceChild(frag, node);
    });
  }

  /** Ids of the terms mentioned in a list of plain strings, in order of first mention. */
  function idsIn(texts) {
    const d = data();
    const out = [];
    texts.forEach(function (s) {
      E.findTerms(s, d.matcher).forEach(function (m) { if (out.indexOf(m.id) === -1) out.push(m.id); });
    });
    return out;
  }

  /** "🔑 Từ khoá" strip: one chip per term the question uses. */
  function strip(texts, back) {
    const d = data();
    const ids = idsIn(texts);
    if (!ids.length) return null;
    return h("div.term-strip", [h("span.term-strip-title", "🔑 " + t("term.strip"))].concat(ids.map(function (id) {
      const x = d.byId[id];
      return h("button.chip.term-chip", { type: "button", onclick: function () { open(id, back); } }, txt(x.term).main);
    })));
  }

  function linkLabel(l) {
    const u = MQ.unit(l.unit);
    const s = u && u.sections.find(function (z) { return z.id === l.sec; });
    const title = s && !l.quiet ? I.pick(s.title, s.titleVi).main : "";   // quiet: the title would give an answer away
    const where = l.focus === "extend" ? t("exam.link.extend") : l.idea != null ? t("exam.link.idea", { n: l.idea + 1 }) : "";
    return "📚 " + t("exam.link.sec", { id: l.sec }) + (title ? " · " + title : "") + (where ? " — " + where : "");
  }

  // 🖼️ Pictures of a term: figures reused from the lesson ({unit, sec, n} → section.figures[n], with any real photo
  // attached to it and its caption) and/or a small drawing of our own (x.svg + x.cap).
  function visuals(x) {
    const out = (x.fig || []).map(function (r) {
      const u = MQ.unit(r.unit);
      const sec = u && u.sections.find(function (s) { return s.id === r.sec; });
      const f = sec && (sec.figures || [])[r.n];
      if (!f) return null;
      const caps = MQ.ui.biItems(I.pair(u, "s." + sec.id + ".figcap", sec.figures.map(function (g) { return g.caption; })));
      return h("figure.term-fig", [
        f.photos ? MQ.photos.view(f.photos) : null,
        f.svg ? h("div.figure", { svg: f.svg }) : null,
        caps[r.n] ? MQ.ui.bi("figcaption", caps[r.n]) : null
      ]);
    });
    // the card's own drawing is made for this word, so it comes first; lesson figures follow
    if (x.svg) out.unshift(h("figure.term-fig", [h("div.figure", { svg: x.svg }), x.cap ? MQ.ui.bi("figcaption", txt(x.cap)) : null]));
    const list = out.filter(Boolean);
    return list.length ? h("div.term-visuals" + (list.length > 1 ? ".multi" : ""), list) : null;
  }

  let sheet = null;
  function close() {
    if (!sheet) return;
    const back = sheet.__from;
    sheet.remove();
    sheet = null;
    document.removeEventListener("keydown", onKey);
    if (back && back.focus) back.focus();
  }
  function onKey(e) { if (e.key === "Escape") close(); }

  /** Opens the card of one term. back: {id, q} — where the lesson's "back" button returns to. */
  function open(id, back) {
    const x = data().byId[id];
    if (!x) return;
    const from = document.activeElement;
    close();
    const row = function (icon, key, pair) {
      return pair ? h("div.term-row", [h("strong", icon + " " + t(key)), MQ.ui.bi("div", txt(pair))]) : null;
    };
    const card = h("div.term-card", { role: "dialog", "aria-modal": "true", "aria-labelledby": "term-title" }, [
      h("div.term-head", [
        MQ.ui.bi("h3#term-title", txt(x.term)),
        h("button.btn.ghost.small.term-close", { type: "button", "aria-label": t("term.close"), onclick: close }, "✕")
      ]),
      visuals(x),
      row("❓", "term.what", x.what),
      row("🛠️", "term.use", x.use),
      row("🔎", "term.eg", x.eg),
      (x.links || []).length ? h("div.term-links", [h("span.tiny", t("term.more"))].concat(x.links.map(function (l) {
        return h("button.btn.ghost.small", { type: "button", onclick: function () {
          close();
          MQ.ui.go("learn", { id: l.unit, sec: l.sec, idea: l.idea, focus: l.focus, back: back });
        } }, linkLabel(l));
      }))) : null
    ]);
    sheet = h("div.term-sheet", { onclick: function (e) { if (e.target === sheet) close(); } }, [card]);
    sheet.__from = from;
    document.body.appendChild(sheet);
    document.addEventListener("keydown", onKey);
    const btn = card.querySelector(".term-close");
    if (btn) btn.focus();
  }

  MQ.examTerms = { link: link, strip: strip, open: open, close: close, idsIn: idsIn };
})();
