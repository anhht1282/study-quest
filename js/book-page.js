// 📖 Book pages: each lesson as ONE continuous page in English, like the Learner's Book — the headings in the book's
// order, every point of the lesson, the key words in bold (tap one for its Vietnamese meaning), labelled diagrams beside
// the text, the idea pictures (MQ.visual) where they help, and the book's questions. 🌐 shows the Vietnamese under
// each paragraph. The text is our own wording of every point, not a copy of the book. Format: BOOKPAGE_GUIDE.md
// Data: data/book<N>/page/unitNN.js pushes { book, unit, sections: { "1.3": { blocks: [...], skip: [8] } } }
// into window.GAME_PAGE.
window.MQ = window.MQ || {};

MQ.bookPage = (function () {
  const BLOCKS = ["h", "key", "p", "pts", "fig", "vz", "q"];

  function all(book) {
    const b = book || MQ.book;
    return (window.GAME_PAGE || []).filter(function (v) { return v && v.book === b && v.sections; });
  }
  /** the page of one section, or null */
  function of(unit, sec, book) {
    const v = all(book).find(function (x) { return x.unit === Number(unit); });
    return (v && v.sections[sec]) || null;
  }
  /** "**a** b **c**" → ["a", "c"] */
  function bold(s) { return (String(s).match(/\*\*(.+?)\*\*/g) || []).map(function (x) { return x.slice(2, -2); }); }

  // ---- drawing (browser only) ----
  const PREF = "mq.pagevi";
  function showVi() { try { return localStorage.getItem(PREF) === "1"; } catch (e) { return false; } }
  function setShowVi(on) { try { localStorage.setItem(PREF, on ? "1" : "0"); } catch (e) { /* session only */ } }
  const h = function () { return MQ.ui.h.apply(null, arguments); };
  const norm = function (s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); };

  // the section's key word for a bold English phrase: exact, then by the start of the word ("cilia" ~ "ciliated" no; "neurones" ~ "neurone")
  function meaning(word, keywords) {
    const w = norm(word);
    const k = (keywords || []).find(function (x) { return norm(x.en) === w; }) ||
      (keywords || []).find(function (x) { const e = norm(x.en); return e.length > 3 && (w.indexOf(e) === 0 || e.indexOf(w) === 0) && Math.abs(e.length - w.length) <= 2; });
    return k ? k.vi : null;
  }

  // the definition of a bold phrase: the section's defs by key word (exact, then a close form)
  function defOf(word, defs) {
    if (!defs) return null;
    const w = norm(word);
    const keys = Object.keys(defs);
    const k = keys.find(function (x) { return norm(x) === w; }) ||
      keys.find(function (x) { const e = norm(x); return e.length > 3 && (w.indexOf(e) === 0 || e.indexOf(w) === 0) && Math.abs(e.length - w.length) <= 2; });
    return k ? { term: k, en: defs[k].en, vi: defs[k].vi } : null;
  }
  // "==phrase==" → a highlighted phrase (the words to remember)
  function marks(s, bold) {
    return String(s).split(/==(.+?)==/).reduce(function (out, x, i) {
      return out.concat(i % 2 ? [h("mark.bp-hl", bold(x))] : bold(x));
    }, []);
  }
  // English text: **key words** are chips; a tap opens the definition (English, then the Vietnamese word and meaning)
  function richEn(s, ctx) {
    return marks(s, function (part) {
      return String(part).split(/\*\*(.+?)\*\*/).map(function (x, i) {
        if (!(i % 2)) return x;
        const d = defOf(x, ctx.defs);
        const vi = meaning(x, ctx.keywords);
        if (!d && !vi) return h("b.bp-plain", x);
        const card = h("span.bp-def", { role: "note", hidden: true }, [
          h("b", d ? d.term : x), d ? " – " + d.en : null,
          vi || (d && d.vi) ? h("span.bp-def-vi", { lang: "vi" }, [vi ? h("b", vi) : null, d && d.vi ? (vi ? ": " : "") + d.vi : null]) : null
        ]);
        const btn = h("button.bp-kw", { type: "button", "aria-expanded": "false", title: d ? d.en : vi, onclick: function (e) {
          e.stopPropagation();
          const open = card.hidden;
          closeCards();                               // one definition at a time
          if (open) showCard(btn, card);
        } }, x);
        return h("span.bp-kwrap", [btn, card]);
      });
    });
  }
  // the definition floats under its key word, kept inside the screen; a tap anywhere else closes it
  function closeCards() {
    document.querySelectorAll(".bp-def:not([hidden])").forEach(function (c) {
      c.hidden = true;
      const b = c.parentNode && c.parentNode.querySelector(".bp-kw");
      if (b) b.setAttribute("aria-expanded", "false");
    });
  }
  function showCard(btn, card) {
    card.hidden = false;
    card.style.left = "0px";
    btn.setAttribute("aria-expanded", "true");
    const r = card.getBoundingClientRect(), vw = document.documentElement.clientWidth;
    const shift = Math.min(0, vw - 8 - r.right) || (r.left < 8 ? 8 - r.left : 0);
    card.style.left = shift + "px";
  }
  if (typeof document !== "undefined") document.addEventListener("click", function (e) {
    if (!(e.target.closest && e.target.closest(".bp-def"))) closeCards();
  });

  function richVi(s) {
    return marks(s, function (part) {
      return String(part).split(/\*\*(.+?)\*\*/).map(function (x, i) { return i % 2 ? h("b", x) : x; });
    });
  }
  const viLine = function (sel, s) { return s ? h(sel + ".bp-vi", { lang: "vi" }, richVi(s)) : null; };

  // a labelled diagram: English labels; each <text data-vi="…"> switches with the 🌐 toggle
  function diagram(f) {
    const box = h("div.bp-svg", { svg: f.svg });
    box.querySelectorAll("text[data-vi]").forEach(function (tx) { tx.setAttribute("data-en", tx.textContent); });
    const cap = f.caption ? h("figcaption", [h("span", { lang: "en" }, f.caption.en), viLine("span", f.caption.vi)]) : null;
    if (!f.photo) return h("figure.bp-fig" + (f.wide ? ".bp-wide" : ""), [box, cap]);
    // 📷 a real photo with our labels on top comes first; the drawn diagram stays one tap away
    const pic = photo(f.photo);
    box.hidden = true;
    const tab = function (label, show) {
      return h("button.bp-tab", { type: "button", "aria-pressed": String(show === pic), onclick: function () {
        pic.hidden = show !== pic;
        box.hidden = show !== box;
        tabs.querySelectorAll(".bp-tab").forEach(function (b) { b.setAttribute("aria-pressed", String(b === this)); }, this);
      } }, label);
    };
    const tabs = h("div.bp-tabs", { role: "group" }, [tab("📷 Photo", pic), tab("📐 Diagram", box)]);
    return h("figure.bp-fig.bp-has-photo" + (f.wide ? ".bp-wide" : ""), [tabs, pic, box, cap]);
  }
  /**
   * A real photo with labels: each label { at: [x, y], to: [x, y], en, vi } (percent of the picture) has a dot on
   * the part (at), a leader line, and a word chip at `to`.
   */
  function photo(p) {
    const lines = svgNode("svg", { class: "bp-plines", viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true" });
    (p.labels || []).forEach(function (l) {
      [["bp-pline-halo"], ["bp-pline"]].forEach(function (c) {
        lines.appendChild(svgNode("line", { class: c[0], x1: l.at[0], y1: l.at[1], x2: l.to[0], y2: l.to[1], "vector-effect": "non-scaling-stroke" }));
      });
    });
    const pos = function (xy) { return { left: xy[0] + "%", top: xy[1] + "%" }; };
    const kids = [h("img", { src: p.src, width: p.w, height: p.h, alt: "", loading: "lazy", decoding: "async" }), lines];
    (p.labels || []).forEach(function (l) {
      kids.push(h("span.bp-pdot", { style: pos(l.at), "aria-hidden": "true" }));
      kids.push(h("span.bp-plbl", { style: pos(l.to), "data-en": l.en, "data-vi": l.vi }, showVi() ? l.vi : l.en));
    });
    const c = MQ.photos ? MQ.photos.credit(p) : { text: [p.by, p.lic].filter(Boolean).join(" · "), href: null };
    const by = c.href ? h("a", { href: c.href, target: "_blank", rel: "noopener noreferrer" }, c.text) : c.text;
    return h("div.bp-photo", [h("div.bp-pframe", kids), h("small.fig-credit", ["📷 ", by])]);
  }
  function svgNode(tag, attrs) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    return el;
  }
  function swapLabels(root, vi) {
    root.querySelectorAll(".bp-svg text[data-vi], .bp-plbl[data-vi]").forEach(function (tx) {
      tx.textContent = vi ? tx.getAttribute("data-vi") : tx.getAttribute("data-en");
    });
  }

  const draw = {
    h: function (b) { return h("h2.bp-h", [h("span", { lang: "en" }, b.h.en), viLine("span", b.h.vi)]); },
    key: function (b, ctx) {
      return h("div.bp-key", [h("span.bp-key-tag", "💡 Key idea"), h("p", { lang: "en" }, richEn(b.key.en, ctx)), viLine("p", b.key.vi)]);
    },
    p: function (b, ctx) {
      return h("div.bp-p", [h("p", { lang: "en" }, richEn(b.p.en, ctx)), viLine("p", b.p.vi)]);
    },
    pts: function (b, ctx) {
      return h("ul.bp-pts", b.pts.map(function (x) { return h("li", [h("span", { lang: "en" }, richEn(x.en, ctx)), viLine("span", x.vi)]); }));
    },
    fig: function (b) { return diagram(b.fig); },
    vz: function (b, ctx) {
      const v = MQ.visual && MQ.visual.of(ctx.unit, ctx.sec, b.vz);
      return v ? MQ.visual.render(v) : null;
    },
    q: function (b, ctx) {
      return h("div.bp-q", [h("h3", [h("span", { lang: "en" }, "Questions"), viLine("span", "Câu hỏi")]),
        h("ol", b.q.map(function (x) { return h("li", [h("span", { lang: "en" }, richEn(x.en, ctx)), viLine("span", x.vi)]); }))]);
    }
  };

  // ---- 🔭 Going further: "Did you know?" cards — a curious question on the front, tap to turn it over ----
  /** the cards of page.extend as a section, or null; opts: { keywords } */
  function extend(page, opts) {
    if (!page || !page.extend || !page.extend.length) return null;
    const ctx = { keywords: opts && opts.keywords, defs: page.defs };
    const vi = showVi();
    const cards = page.extend.map(function (x, i) {
      const card = h("button.bx-card.bx-c" + (i % 6), { type: "button", "aria-pressed": "false", onclick: function () {
        const on = !card.classList.contains("bx-open");
        card.classList.toggle("bx-open", on);
        card.setAttribute("aria-pressed", String(on));
      } }, [
        h("span.bx-front", [
          h("span.bx-icon", { "aria-hidden": "true" }, x.icon),
          x.tag ? h("span.bx-tag", vi ? x.tag.vi : x.tag.en) : null,
          h("span.bx-q", { lang: vi ? "vi" : "en" }, vi ? x.q.vi : x.q.en),
          h("span.bx-hint", "👆 " + (vi ? "Chạm để xem" : "Tap to find out"))
        ]),
        h("span.bx-back", [
          h("span.bx-q.bx-small", { lang: vi ? "vi" : "en" }, vi ? x.q.vi : x.q.en),
          h("span.bx-a", { lang: vi ? "vi" : "en" }, vi ? richVi(x.a.vi) : richEn(x.a.en, ctx)),
          !vi && x.a.vi ? h("span.bx-a-vi", { lang: "vi" }, richVi(x.a.vi)) : null
        ])
      ]);
      return card;
    });
    return h("section.bx", [
      h("div.bx-head", [h("h3", "🔭 " + (vi ? "Khám phá thêm" : "Going further")),
        h("p.tiny", vi ? "Ngoài sách — chạm vào từng thẻ để khám phá." : "Beyond the book — tap a card to find out.")]),
      h("div.bx-grid", cards)
    ]);
  }

  /** the page as an <article>; opts: { unit, sec, keywords, title {en, vi} } */
  function render(page, opts) {
    const ctx = { unit: opts.unit, sec: opts.sec, keywords: opts.keywords, defs: page.defs };
    const art = h("article.bp" + (showVi() ? ".bp-show-vi" : ""), { lang: "en" });
    const toggle = h("button.btn.ghost.small.bp-toggle", { type: "button", "aria-pressed": String(showVi()), onclick: function () {
      const on = !art.classList.contains("bp-show-vi");
      art.classList.toggle("bp-show-vi", on);
      toggle.setAttribute("aria-pressed", String(on));
      toggle.textContent = on ? "🌐 Ẩn tiếng Việt" : "🌐 Hiện tiếng Việt";
      swapLabels(art, on);
      setShowVi(on);
    } }, showVi() ? "🌐 Ẩn tiếng Việt" : "🌐 Hiện tiếng Việt");
    art.appendChild(h("div.bp-bar", [toggle]));
    page.blocks.forEach(function (b) {
      const kind = BLOCKS.find(function (k) { return b[k] != null; });
      const el = kind ? draw[kind](b, ctx) : null;
      if (el) art.appendChild(el);
    });
    if (showVi()) swapLabels(art, true);
    return art;
  }

  return { BLOCKS: BLOCKS, all: all, of: of, bold: bold, meaning: meaning, defOf: defOf, render: render, extend: extend };
})();

if (typeof module !== "undefined") module.exports = MQ.bookPage;
