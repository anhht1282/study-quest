// 🧪 Lab scenes: the worked example of a lesson (section.example) gets a picture of the situation and a
// "Known / Find" board, so the learner sees the problem before reading the steps. Format: LAB_GUIDE.md
// Data: data/book<N>/lab/unitNN.js pushes { book, unit, scenes: { "2.7": { svg, caption, known, find } } }
// into window.GAME_LAB. Labels are English first; the 🌐 switch (MQ.visual.lang) shows them in Vietnamese.
window.MQ = window.MQ || {};

MQ.labScene = (function () {
  function all(book) {
    const b = book || MQ.book;
    return (window.GAME_LAB || []).filter(function (v) { return v && v.book === b && v.scenes; });
  }
  /** the scene of a section's example, or null */
  function of(unit, sec, book) {
    const v = all(book).find(function (x) { return x.unit === Number(unit); });
    return (v && v.scenes[sec]) || null;
  }
  // "0,21 × 200 = 42" and "20 ÷ 2 = 10 cm³" inside a step → a highlighted calculation
  const CALC = /([0-9][0-9.,\s]*(?:\s*[×x÷+\-−*/]\s*[0-9][0-9.,]*)+\s*=\s*[0-9][0-9.,]*(?:\s?[a-zA-Z°%³²µ/]+)?)/;
  function calcParts(s) { return String(s).split(CALC); }

  // ---- drawing (browser only) ----
  const h = function () { return MQ.ui.h.apply(null, arguments); };
  const lang = function () { return MQ.visual ? MQ.visual.lang() : "en"; };
  const say = function (x) { return x ? (lang() === "vi" ? x.vi : x.en) : ""; };

  function chip(x, cls) {
    return h("span.ls-chip" + (cls || ""), [x.icon ? h("span.ls-icon", { "aria-hidden": "true" }, x.icon) : null,
      h("span.ls-name", say(x)), x.value ? h("b.ls-val", x.value) : null]);
  }

  /** the scene as a figure (picture + Known / Find), redrawn in place when the 🌐 language changes */
  function render(sc) {
    const box = h("div.ls-svg", { svg: sc.svg });
    box.querySelectorAll("text[data-vi]").forEach(function (tx) {
      tx.setAttribute("data-en", tx.textContent);
      if (lang() === "vi") tx.textContent = tx.getAttribute("data-vi");
    });
    const fig = h("figure.ls", [
      MQ.visual ? MQ.visual.langButton(function () { fig.replaceWith(render(sc)); }) : null,
      box,
      sc.caption ? h("figcaption", say(sc.caption)) : null,
      h("div.ls-board", [
        h("div.ls-col.ls-known", [h("p.ls-head", lang() === "vi" ? "✅ Đã biết" : "✅ Known"), h("div.ls-chips", (sc.known || []).map(function (x) { return chip(x); }))]),
        h("div.ls-col.ls-find", [h("p.ls-head", lang() === "vi" ? "❓ Cần tìm" : "❓ Find"), h("div.ls-chips", [chip(sc.find, ".ls-q")])])
      ])
    ]);
    return fig;
  }

  /** a solution step with its calculation highlighted (text and <mark> nodes, never innerHTML) */
  function step(text) {
    return calcParts(text).reduce(function (out, part, i) {
      if (!(i % 2)) return out.concat([part]);
      const m = part.trim().match(/^(.*?)([.,;]?)$/);     // the sentence's full stop stays outside the chip
      return out.concat([h("mark.ls-calc", m[1]), m[2]]);
    }, []);
  }

  return { all: all, of: of, render: render, step: step, calcParts: calcParts };
})();

if (typeof module !== "undefined") module.exports = MQ.labScene;
