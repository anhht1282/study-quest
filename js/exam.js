// 📝 Exam review ("Đề ôn thi"): a school paper the learner already has on paper, re-told question by question with
// thinking hints (never the answer) and links back to the lessons that hold the knowledge.
// Data: data/book<N>/exams/<name>.js pushes into window.GAME_EXAMS (see EXAM_GUIDE.md). Pure logic lives here so
// node tests can load it; the screens are in js/view-exam.js.
window.MQ = window.MQ || {};

MQ.exam = (function () {
  /** @returns {object[]} exams of the active book, in load order */
  function all(book) {
    const b = book || MQ.book;
    // part files load in parallel (any order), so parts carry an explicit "order"
    return (window.GAME_EXAMS || []).filter(function (e) { return e && e.book === b && Array.isArray(e.parts); })
      .map(function (e) {
        return Object.assign({}, e, { parts: e.parts.slice().sort(function (x, y) { return (x.order || 0) - (y.order || 0); }) });
      })
      .sort(function (x, y) { return x.id < y.id ? -1 : x.id > y.id ? 1 : 0; });   // files load in any order: list papers by id
  }
  // Papers load on demand (app.js lists them in MQ.examFiles): the map stays fast; the first visit fetches them.
  const loading = {};
  /** @returns {boolean} the papers of the active book are in memory (or there is nothing to load) */
  function ready() {
    const files = MQ.examFiles || [];
    return !files.length || loading[MQ.book] === true;
  }
  /** Loads the active book's papers once. @returns {Promise<void>} */
  function ensure() {
    const files = MQ.examFiles || [];
    if (ready()) return Promise.resolve();
    if (!loading[MQ.book] || loading[MQ.book] === false) {
      const book = MQ.book;
      loading[book] = Promise.all(files.map(MQ.loadScript)).then(function () { loading[book] = true; });
    }
    return loading[MQ.book] === true ? Promise.resolve() : loading[MQ.book];
  }
  /** The active book has papers (loaded or not) — for the entry card on the map. */
  function available() { return (MQ.examFiles || []).length > 0 || all().length > 0; }

  function find(id, book) { return all(book).find(function (e) { return e.id === id; }) || null; }

  /** Every answerable item of an exam: [{ part, q, item, key }] where key = "<qid>.<itemId>". */
  function items(exam) {
    const out = [];
    exam.parts.forEach(function (part) {
      part.questions.forEach(function (q) {
        q.items.forEach(function (item) { out.push({ part: part, q: q, item: item, key: q.id + "." + item.id }); });
      });
    });
    return out;
  }

  // A field is checked like a game question; the correct value is never returned to the screen.
  function checkField(field, input) {
    if (input == null || String(input).trim() === "") return { ok: false, invalid: true };   // "" would read as choice 0
    if (field.type === "num") input = String(input).replace(/\s*[a-zA-Zµ°%²³/]+\s*$/, "");   // "425 m", "1.2 s" → number
    const q = { type: field.type, answer: field.answer, accept: field.accept || [], tol: field.tol || 0 };
    return MQ.checker.check(q, input);
  }

  const norm = function (x) {
    return String(x || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/đ/g, "d")
      .replace(/^\s*(a|an|the)\s+/, "").replace(/\s+/g, " ").trim();
  };
  /** Indices (from okIdx) that name the same thing as an earlier correct value — "name two different things".
   *  groups: optional [[forms of one thing], …]; forms in one group count as the same answer ("chloroplast" = "lục lạp"). */
  function dupes(vals, okIdx, groups) {
    const seen = {};
    return okIdx.slice().sort(function (a, b) { return a - b; }).filter(function (i) {
      const v = norm(vals[i]);
      const g = (groups || []).findIndex(function (forms) { return forms.some(function (f) { return norm(f) === v; }); });
      const k = g === -1 ? v : "#" + g;
      if (seen[k]) return true;
      seen[k] = true;
      return false;
    });
  }

  // ---- answer-leak guard (used by tests): a thinking hint or the task text must not contain a typed answer ----
  const plain = function (x) {
    return " " + String(x).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9.]+/g, " ") + " ";
  };
  function answerKeys(field) {
    if (field.type === "text") {
      return [field.answer].concat(field.accept || []).map(plain).filter(function (k) { return k.trim().length >= 3; });
    }
    if (field.type === "num") {
      const vals = [].concat(field.answer).map(String).filter(function (v) { return v.replace(/[^0-9]/g, "").length >= 2; });
      return vals.map(function (v) { return " " + v + " "; });
    }
    return [];
  }
  /** @returns {string[]} problems: "<key>: hint 2 (en) contains the answer" */
  // An item's own hints and task may not hold its keys; its hints may not hold a key of another part of the same
  // question either (B3(b)'s hint must not answer B3(c)). A task may name a sibling's answer — the paper does too.
  function leaks(exam) {
    const out = [];
    const keysOf = function (item) { return (item.fields || []).reduce(function (a, f) { return a.concat(answerKeys(f)); }, []); };
    items(exam).forEach(function (x) {
      const own = keysOf(x.item);
      const sib = x.q.items.filter(function (it) { return it !== x.item; }).reduce(function (a, it) { return a.concat(keysOf(it)); }, []);
      const texts = [];
      (x.item.think || []).forEach(function (h, i) {
        texts.push(["hint " + (i + 1) + " (vi)", h.vi, own.concat(sib)], ["hint " + (i + 1) + " (en)", h.en, own.concat(sib)]);
      });
      texts.push(["task (vi)", x.item.ask.vi, own], ["task (en)", x.item.ask.en, own]);
      texts.push(["question title (vi)", x.q.topic.vi, own], ["question title (en)", x.q.topic.en, own]);   // always on screen
      texts.forEach(function (tx) {
        if (tx[2].some(function (k) { return plain(tx[1]).indexOf(k) !== -1; })) out.push(x.key + ": " + tx[0] + " contains an answer");
      });
    });
    return out;
  }

  /** @returns {string|null} why a lesson link cannot be opened, or null when it is fine */
  function linkProblem(link, units) {
    const u = units.find(function (x) { return x.id === link.unit; });
    if (!u) return "unit " + link.unit + " missing";
    const s = u.sections.find(function (x) { return x.id === link.sec; });
    if (!s) return "section " + link.sec + " missing";
    if (link.idea != null && !(Number.isInteger(link.idea) && link.idea >= 0 && link.idea < (s.learn || []).length)) {
      return "idea " + link.idea + " outside 0–" + ((s.learn || []).length - 1) + " in " + link.sec;
    }
    if (link.focus === "extend" && !(s.extend && s.extend.length)) return "section " + link.sec + " has no extend";
    if (link.focus != null && link.focus !== "extend") return "unknown focus " + link.focus;
    return null;
  }

  // ---- 🔑 key terms: words in the paper the learner can tap to look up (what it is, what it is for, where to revise) ----
  // Data: window.GAME_TERMS = [{ id, book, term: {vi,en}, match: ["Universal Indicator", "chất chỉ thị vạn năng"],
  //   what: {vi,en}, use: {vi,en}, eg?: {vi,en}, links: [{unit, sec, idea|focus}] }] (data/book<N>/exams/glossary-*.js)
  function terms(book) {
    const b = book || MQ.book;
    return (window.GAME_TERMS || []).filter(function (x) { return x && x.book === b && Array.isArray(x.match); });
  }
  const esc = function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); };
  /** A matcher for a term list: longest form first; plain-English forms also match their plural (-s / -es). */
  function termMatcher(list) {
    const byForm = {};
    const forms = [];
    list.forEach(function (x) {
      x.match.forEach(function (m) {
        const k = String(m).trim().toLowerCase();
        if (k.length < 2 || byForm[k]) return;
        byForm[k] = x.id;
        forms.push(k);
      });
    });
    if (!forms.length) return null;
    forms.sort(function (a, b) { return b.length - a.length; });
    const alts = forms.map(function (f) { return esc(f) + (/^[a-z][a-z -]*[a-z]$/.test(f) ? "(?:e?s)?" : ""); });
    return { re: new RegExp("(?<![\\p{L}\\p{N}])(?:" + alts.join("|") + ")(?![\\p{L}\\p{N}])", "giu"), byForm: byForm };
  }
  /** @returns {{index:number, length:number, id:string}[]} term mentions in text, left to right, never overlapping */
  function findTerms(text, matcher) {
    if (!matcher || !text) return [];
    const out = [];
    const re = new RegExp(matcher.re.source, matcher.re.flags);
    let m;
    while ((m = re.exec(String(text))) !== null) {
      const low = m[0].toLowerCase();
      const id = matcher.byForm[low] || matcher.byForm[low.replace(/es$/, "")] || matcher.byForm[low.replace(/s$/, "")];
      if (id) out.push({ index: m.index, length: m[0].length, id: id });
    }
    return out;
  }

  // ---- model answer + mark scheme: opened only after a real attempt, so the learner thinks first ----
  const MIN_DRAFT = 15;   // characters of draft before an open part's model answer can be opened
  /** @returns {{ok: boolean, need: string}} need = i18n key that says what to do first */
  function canReveal(item, st) {
    const allHints = (item.think || []).length > 0 && st.hints >= item.think.length;
    if ((item.fields || []).length) {
      return { ok: !!(st.done || st.tries >= 2 || allHints), need: "exam.key.need.fields" };
    }
    return { ok: String(st.note || "").trim().length >= MIN_DRAFT || allHints, need: "exam.key.need.open" };
  }
  /** Mark-scheme points whose key words appear in the learner's draft (a suggestion; the learner decides). */
  function found(item, note) {
    const text = " " + norm(note).replace(/[^a-z0-9.]+/g, " ") + " ";
    return (item.scheme || []).reduce(function (acc, p, i) {
      const hit = (p.kw || []).some(function (k) {
        const w = norm(k).replace(/[^a-z0-9.]+/g, " ").trim();
        return w && text.indexOf(" " + w) !== -1;
      });
      return hit ? acc.concat(i) : acc;
    }, []);
  }
  const maxMarks = function (item) { return item.marks || (item.scheme || []).length || 1; };
  /** Marks the learner earned on one part: typed parts score when solved before peeking; open parts by the
   *  scheme points they ticked (capped at the part's marks). */
  function earned(item, st) {
    if ((item.fields || []).length) return st.done && !st.peek ? maxMarks(item) : 0;
    return Math.min((st.pts || []).length, maxMarks(item));
  }

  // ---- the learner's own progress, kept apart from the game state (no XP: this is revision, not play) ----
  const storeKey = function () { return "mathquest" + MQ.book + ".exam.v1"; };
  function load() {
    try {
      const d = JSON.parse(localStorage.getItem(storeKey()) || "{}");
      return d && typeof d === "object" ? d : {};
    } catch (e) {
      console.warn("MathQuest: exam progress unreadable", e);
      return {};
    }
  }
  function entry(examId, key) {
    const d = load();
    return Object.assign({ done: false, tries: 0, ok: [], hints: 0, note: "", revealed: false, peek: false, pts: [] },
      (d[examId] || {})[key] || {});
  }
  /** Saves a merged copy of one item's progress. */
  function save(examId, key, patch) {
    const d = load();
    const ex = Object.assign({}, d[examId] || {});
    ex[key] = Object.assign(entry(examId, key), patch);
    const next = Object.assign({}, d);
    next[examId] = ex;
    try { localStorage.setItem(storeKey(), JSON.stringify(next)); } catch (e) { console.warn("MathQuest: cannot save exam progress", e); }
    return ex[key];
  }
  function progress(exam) {
    const list = items(exam);
    const done = list.filter(function (x) { return entry(exam.id, x.key).done; }).length;
    const got = list.reduce(function (a, x) { return a + earned(x.item, entry(exam.id, x.key)); }, 0);
    const max = list.reduce(function (a, x) { return a + maxMarks(x.item); }, 0);
    return { done: done, total: list.length, got: got, max: max };
  }

  return {
    all: all, find: find, ready: ready, ensure: ensure, available: available, items: items, checkField: checkField, dupes: dupes, leaks: leaks, linkProblem: linkProblem,
    entry: entry, save: save, progress: progress, canReveal: canReveal, found: found, earned: earned, maxMarks: maxMarks,
    terms: terms, termMatcher: termMatcher, findTerms: findTerms
  };
})();

if (typeof module !== "undefined") module.exports = MQ.exam;
