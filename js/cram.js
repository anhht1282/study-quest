// ⚡ Crash review ("Ôn cấp tốc"): a topic-by-topic summary of what the real papers ask, with recall cards.
// Data: data/book<N>/exams/cram-*.js pushes into window.GAME_CRAM (loaded with the papers by MQ.exam.ensure).
// Pure logic lives here so node tests can load it; the screens are in js/view-cram.js.
window.MQ = window.MQ || {};

MQ.cram = (function () {
  /** @returns {object[]} crash reviews of the book, topics sorted by order */
  function all(book) {
    const b = book || MQ.book;
    return (window.GAME_CRAM || []).filter(function (c) { return c && c.book === b && Array.isArray(c.topics); })
      .map(function (c) {
        return Object.assign({}, c, { topics: c.topics.slice().sort(function (x, y) { return (x.order || 0) - (y.order || 0); }) });
      });
  }
  function find(id, book) { return all(book).find(function (c) { return c.id === id; }) || null; }

  /** ["prog2024", "1Q3"] → { exam, q } or null (needs the papers loaded). */
  function resolveAsk(a, book) {
    const ex = MQ.exam && MQ.exam.find(a[0], book);
    if (!ex) return null;
    for (let i = 0; i < ex.parts.length; i++) {
      const q = ex.parts[i].questions.find(function (x) { return x.id === a[1]; });
      if (q) return { exam: ex, q: q };
    }
    return null;
  }

  const cardKey = function (topic, i) { return topic.id + "." + i; };

  // ---- known cards, kept apart from the game state (revision, no XP) ----
  const storeKey = function () { return "mathquest" + MQ.book + ".cram.v1"; };
  function load() {
    try {
      const d = JSON.parse(localStorage.getItem(storeKey()) || "{}");
      return d && typeof d === "object" ? d : {};
    } catch (e) {
      console.warn("MathQuest: crash-review progress unreadable", e);
      return {};
    }
  }
  function known(cramId) { return Object.assign({}, load()[cramId] || {}); }
  function isKnown(cramId, key) { return !!known(cramId)[key]; }
  /** Saves a new copy with the card marked known (or not). */
  function setKnown(cramId, key, on) {
    const d = load();
    const mine = Object.assign({}, d[cramId] || {});
    if (on) mine[key] = 1; else delete mine[key];
    const next = Object.assign({}, d);
    next[cramId] = mine;
    try { localStorage.setItem(storeKey(), JSON.stringify(next)); } catch (e) { console.warn("MathQuest: cannot save crash-review progress", e); }
  }

  function topicProgress(cram, topic) {
    const k = known(cram.id);
    const n = topic.cards.filter(function (_, i) { return k[cardKey(topic, i)]; }).length;
    return { known: n, total: topic.cards.length };
  }
  function progress(cram) {
    return cram.topics.reduce(function (a, t) {
      const p = topicProgress(cram, t);
      return { known: a.known + p.known, total: a.total + p.total };
    }, { known: 0, total: 0 });
  }

  function shuffle(list, rand) {
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }
  /** Up to n cards, unknown ones first, each group shuffled. strand: only topics of that strand. */
  function deck(cram, n, rand, strand) {
    const k = known(cram.id);
    const cards = cram.topics.filter(function (t) { return !strand || t.strand === strand; }).reduce(function (a, t) {
      return a.concat(t.cards.map(function (card, i) { return { topic: t, card: card, key: cardKey(t, i) }; }));
    }, []);
    const fresh = shuffle(cards.filter(function (x) { return !k[x.key]; }), rand || Math.random);
    const old = shuffle(cards.filter(function (x) { return k[x.key]; }), rand || Math.random);
    return fresh.concat(old).slice(0, n);
  }

  return { all: all, find: find, resolveAsk: resolveAsk, cardKey: cardKey, known: known, isKnown: isKnown, setKnown: setKnown,
    topicProgress: topicProgress, progress: progress, deck: deck };
})();

if (typeof module !== "undefined") module.exports = MQ.cram;
