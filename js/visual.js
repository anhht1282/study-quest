// 🖼️ Visual idea cards: each key idea of a lesson can carry one picture-like block (compare, flow, equation, parts,
// numbers, sort) drawn from small data, so the learner sees the idea before reading about it. Format: VISUAL_GUIDE.md.
// Data: data/book<N>/visual/unitNN.js pushes { book, unit, cards: { "2.7": [ { at: 0, kind: "compare", … } ] } }
// into window.GAME_VISUAL. MQ.visual.of(unit, sec, i) finds the block for idea i; MQ.visual.render(block) draws it.
window.MQ = window.MQ || {};

MQ.visual = (function () {
  const KINDS = ["compare", "flow", "equation", "parts", "numbers", "sort"];

  function all(book) {
    const b = book || MQ.book;
    return (window.GAME_VISUAL || []).filter(function (v) { return v && v.book === b && v.cards; });
  }
  /** the visual block of idea i of section sec in unit, or null */
  function of(unit, sec, i, book) {
    const v = all(book).find(function (x) { return x.unit === Number(unit); });
    const list = v && v.cards[sec];
    return (list || []).find(function (c) { return c.at === i; }) || null;
  }

  // ---- language of the pictures: English (the Cambridge book's language) unless the learner switches ----
  // One choice for every picture (idea cards and mind maps), kept on this device.
  const LANG_KEY = "mq.figlang";
  function lang() {
    try { return localStorage.getItem(LANG_KEY) === "vi" ? "vi" : "en"; } catch (e) { return "en"; }
  }
  function setLang(l) {
    try { localStorage.setItem(LANG_KEY, l === "vi" ? "vi" : "en"); } catch (e) { /* blocked storage: the default stays */ }
  }
  const say = function (x) { return x ? (lang() === "vi" ? x.vi : x.en) : ""; };

  // ---- drawing (browser only) ----
  const h = function () { return MQ.ui.h.apply(null, arguments); };
  function rich(s) {
    return String(s).split(/\*\*(.+?)\*\*/).map(function (x, i) { return i % 2 ? h("b.kw", x) : x; });
  }
  // a short label in the pictures' language
  function txt(sel, x) {
    if (!x) return null;
    return h(sel, { lang: lang() }, rich(say(x)));
  }
  /** the 🌐 button that switches every picture between English and Vietnamese; onChange redraws */
  function langButton(onChange, cls) {
    const vi = lang() === "vi";
    return h("button.vz-lang" + (cls || ""), { type: "button", "aria-label": MQ.t(vi ? "vz.toEn" : "vz.toVi"), title: MQ.t(vi ? "vz.toEn" : "vz.toVi"),
      onclick: function (e) { e.stopPropagation(); setLang(vi ? "en" : "vi"); onChange(); } }, "🌐 " + (vi ? "English" : "Tiếng Việt"));
  }
  // redraws every picture on the screen in the new language
  function refresh() {
    document.querySelectorAll("figure.vz").forEach(function (el) { if (el.vzBlock) el.replaceWith(render(el.vzBlock)); });
  }
  const icon = function (x, sel) { return x && x.icon ? h(sel || "span.vz-icon", { "aria-hidden": "true" }, x.icon) : null; };
  const arrow = function (cls) { return h("span.vz-arrow" + (cls || ""), { "aria-hidden": "true" }, "→"); };

  function mark(r) {
    if (r.yes === true) return h("span.vz-yes", { "aria-label": "✔" }, "✔");
    if (r.yes === false) return h("span.vz-no", { "aria-label": "✘" }, "✘");
    return h("span.vz-dot", { "aria-hidden": "true" }, "•");
  }

  const draw = {
    // two or three columns side by side; rows marked ✔ / ✘ make the difference jump out
    compare: function (b) {
      return [h("div.vz-cols.vz-n" + b.cols.length, b.cols.map(function (c, i) {
        return h("div.vz-col.vz-c" + i, [
          h("div.vz-col-head", [icon(c, "span.vz-big"), txt("span.vz-name", c)]),
          h("ul.vz-rows", (c.rows || []).map(function (r) { return h("li", [mark(r), txt("span", r)]); }))
        ]);
      }))];
    },
    // steps of a process or a chain of causes, joined by arrows (↻ when it starts again)
    flow: function (b) {
      const out = [];
      b.steps.forEach(function (s, i) {
        if (i) out.push(arrow());
        out.push(h("div.vz-step", [icon(s, "span.vz-big"), txt("span.vz-name", s)]));
      });
      if (b.loop) out.push(h("span.vz-loop", { "aria-hidden": "true" }, "↻"));
      return [h("div.vz-flow" + (b.steps.length > 4 ? ".vz-long" : ""), out)];
    },
    // a word equation: what reacts → what is made, the condition written on the arrow
    equation: function (b) {
      const side = function (list) {
        return list.reduce(function (acc, x, i) {
          if (i) acc.push(h("span.vz-plus", { "aria-hidden": "true" }, "+"));
          acc.push(h("div.vz-chem", [icon(x, "span.vz-big"), txt("span.vz-name", x)]));
          return acc;
        }, []);
      };
      return [h("div.vz-eq", side(b.left).concat([
        h("div.vz-eq-arrow", [b.over ? txt("span.vz-over", b.over) : null, h("span.vz-arrow.vz-long-arrow", { "aria-hidden": "true" }, "⟶")])
      ], side(b.right)))];
    },
    // a whole and its parts, each part with its job
    parts: function (b) {
      return [h("div.vz-parts", [
        h("div.vz-hub", [icon(b.center, "span.vz-huge"), txt("span.vz-name", b.center)]),
        h("ul.vz-part-list", b.parts.map(function (p) {
          return h("li.vz-part", [icon(p, "span.vz-big"), h("div", [txt("strong.vz-name", p), txt("span.vz-job", p.job)])]);
        }))
      ])];
    },
    // the figures to remember, large
    numbers: function (b) {
      return [h("div.vz-nums", b.items.map(function (n) {
        return h("div.vz-num", [icon(n), h("span.vz-value", n.value), txt("span.vz-name", n)]);
      }))];
    },
    // groups and what belongs in each
    sort: function (b) {
      return [h("div.vz-bins.vz-n" + b.groups.length, b.groups.map(function (g, i) {
        return h("div.vz-bin.vz-c" + i, [
          h("div.vz-col-head", [icon(g, "span.vz-big"), txt("span.vz-name", g)]),
          h("div.vz-items", (g.items || []).map(function (x) { return h("span.vz-item", [icon(x), txt("span", x)]); }))
        ]);
      }))];
    }
  };

  /** the block as a <figure>, or null for an unknown kind */
  function render(b) {
    if (!b || !draw[b.kind]) return null;
    const fig = h("figure.vz.vz-" + b.kind, { role: "group" }, [langButton(refresh), b.title ? txt("figcaption.vz-title", b.title) : null]
      .concat(draw[b.kind](b), [b.note ? txt("p.vz-note", b.note) : null]));
    fig.vzBlock = b;
    return fig;
  }

  return { KINDS: KINDS, all: all, of: of, render: render, lang: lang, setLang: setLang, say: say, langButton: langButton };
})();

if (typeof module !== "undefined") module.exports = MQ.visual;
