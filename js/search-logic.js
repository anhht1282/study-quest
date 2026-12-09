// 🔎 Search across all four parts (pure, node-testable). The index is data/search-index.js, written by
// tools/build_search.js: rows [book, unit, section | "", kind, en, vi, extra]; kinds: u unit · s lesson ·
// k key word · g glossary term (extra = its meaning) · i key idea (vi = the sentence).
window.MQ = window.MQ || {};

MQ.search = (function () {
  const WEIGHT = { u: 60, s: 50, k: 38, g: 32, i: 12 };

  /** lower case, no Vietnamese tone or vowel marks, đ → d, punctuation → spaces: "Tỉ lệ thuận" → "ti le thuan" */
  function norm(s) {
    return String(s == null ? "" : s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d")
      .replace(/[^a-z0-9%°²³½¼¾π]+/g, " ").trim();
  }

  /** a word of the text starts with w; one- and two-letter queries (pH, x) must be the whole word */
  function has(text, w) {
    const t = " " + text + " ";
    return t.indexOf(" " + w + (w.length <= 2 ? " " : "")) !== -1;
  }

  /** rows that contain every word of the query, best first: [{ row, score }] */
  function find(index, query, limit) {
    const words = norm(query).split(" ").filter(Boolean);
    if (!words.length || words.join("").length < 2) return [];
    const out = [], seen = {};
    const typed = String(query).toLowerCase().trim(), marked = norm(typed) !== typed.replace(/s+/g, " ");
    for (let n = 0; n < index.length; n++) {
      const r = index[n];
      const name = norm(r[4] + " " + r[5]), all = r[3] === "g" ? name + " " + norm(r[6]) : name;
      if (!words.every(function (w) { return has(all, w); })) continue;
      const q = words.join(" "), en = norm(r[4]), vi = norm(r[5]);
      let score = WEIGHT[r[3]] || 0;
      if (en === q || vi === q) score += 30;                                   // the very thing
      else if (en.indexOf(q) === 0 || vi.indexOf(q) === 0) score += 18;        // starts with it
      else if ((" " + name).indexOf(" " + q) !== -1) score += 10;              // a whole phrase inside
      if (!words.every(function (w) { return has(name, w); })) score -= 14;   // only its meaning mentions it
      if (marked && (r[4] + " " + r[5]).toLowerCase().indexOf(typed) !== -1) score += 15;   // typed with its marks, and they match
      score -= Math.min(10, name.length / 40);
      const key = r[3] === "i" ? n : r[0] + "|" + r[3] + "|" + en + "|" + (r[3] === "u" || r[3] === "s" ? r[1] + "|" + r[2] : "");
      if (seen[key] !== undefined) { if (out[seen[key]].score >= score) continue; out[seen[key]] = { row: r, score: score }; continue; }
      seen[key] = out.length;
      out.push({ row: r, score: score });
    }
    out.sort(function (a, b) { return b.score - a.score; });
    return out.slice(0, limit || 30);
  }

  /** where a row leads: { book, route, params } */
  function target(r) {
    return r[2] ? { book: r[0], route: "learn", params: { id: r[1], sec: r[2] } } : { book: r[0], route: "unit", params: { id: r[1] } };
  }

  return { norm: norm, find: find, target: target };
})();

if (typeof module !== "undefined") module.exports = MQ.search;
