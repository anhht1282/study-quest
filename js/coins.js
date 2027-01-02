// 🪙 Coins — pure rules (no DOM, no storage). Coins are worked out from what the saved progress already shows, and each piece of work
// is paid once: doing it again pays only what got better. Rates: data/coins.js. Paid amounts stay when a rate changes later.
if (typeof window === "undefined") globalThis.window = globalThis;
window.MQ = window.MQ || {};
MQ.coins = (function () {
  const LOG = 60, OWN_MAX = 10, WORDS_EACH = 7;              // WORDS_EACH: words needed per connected lesson, so that a list of terms is not an explanation
  const CHAIN = ["because", "so that", " so ", "therefore", "that is why", "that's why", "which means", "as a result", "if ", "then ", "when ", "bởi vì", " vì ", "nên ", "do đó", "vì vậy", "nếu ", " thì ", "nhờ ", " rồi "];
  const num = function (x) { const n = Math.floor(Number(x)); return Number.isFinite(n) && n > 0 ? n : 0; };
  const tidy = function (s) { return String(s || "").normalize("NFC").replace(/\s+/g, " ").trim(); };

  /** one explanation: which lessons it connects. { got: [bool per part], words, linked: lessons that count, chain: joined with reasons } */
  function link(text, parts) {
    const s = tidy(text), low = " " + s.toLowerCase().replace(/[.,;:!?()"“”]/g, " ") + " ", words = s ? s.split(" ").length : 0;
    const got = parts.map(function (p) { return p.words.some(function (w) { return low.indexOf(w) >= 0; }); });
    return { got: got, words: words, linked: Math.min(got.filter(Boolean).length, Math.floor(words / WORDS_EACH)), chain: CHAIN.filter(function (w) { return low.indexOf(w) >= 0; }).length >= 2 };
  }
  /** coins for it: nothing until two lessons are connected */
  function linkPay(r, n, own, rate) {
    if (r.linked < 2) return 0;
    return r.linked * rate.link + (r.linked >= n ? rate.linkAll : 0) + (r.chain ? rate.linkChain : 0) + (own ? rate.linkOwn : 0);
  }

  /** everything the progress of one book is worth now: [{ id, kind, n }]; won: units whose end challenge is passed ("u1") */
  function lines(d, rate, won) {
    const out = [], add = function (kind, id, n) { if (n > 0) out.push({ id: kind + ":" + id, kind: kind, n: Math.round(n) }); }, each = function (o, fn) { Object.keys(o || {}).forEach(function (k) { fn(k, o[k]); }); };
    each(d.quests, function (k, q) { add("quest", k, num(q && q.best) * rate.quest); });
    each(d.links, function (k, l) { add("link", k, num(l && l.pay)); });
    each(d.projects, function (k, p) { if (p && p.done) add("project", k, rate.project); });
    (won || []).forEach(function (k) { add("boss", k, rate.boss); });
    const v = d.village || {};
    each(v.taught, function (k) { add("teach", k, rate.teach); });
    each(v.gift, function (k, b) { if (b & 1) add("lit", k, rate.lit); if (b & 8) add("long", k, rate.long); });
    const mine = {};                                           // the same question twice is one question
    (d.myQuestions || []).forEach(function (q) { const s = tidy(q && q.q).toLowerCase(); if (s.length >= 20 && tidy(q.explain).length >= 20) mine[s] = 1; });
    add("own", "all", Math.min(OWN_MAX, Object.keys(mine).length) * rate.own);
    return out;
  }
  /** what has not been paid yet: [{ id, kind, n: the difference }] */
  function owed(d, rate, won) {
    const paid = (d.coins || {}).paid || {};
    return lines(d, rate, won).map(function (l) { return { id: l.id, kind: l.kind, n: l.n - num(paid[l.id]) }; }).filter(function (l) { return l.n > 0; });
  }
  function pay(d, list, now) {
    list.forEach(function (l) { d.coins.paid[l.id] = num(d.coins.paid[l.id]) + l.n; d.coins.log.push({ at: now, id: l.id, n: l.n }); });
    d.coins.log = d.coins.log.slice(-LOG);
  }
  const sum = function (c) { return Object.keys((c && c.paid) || {}).reduce(function (n, k) { return n + num(c.paid[k]); }, 0); };

  const ID = /^(quest|link|project|boss|teach|lit|long|own):[\w.:#/-]{1,60}$/, isObj = function (v) { return v && typeof v === "object" && !Array.isArray(v); };
  const blank = function () { return { paid: {}, log: [] }; };
  /** saved or imported data */
  function clean(src) {
    const out = blank(); if (!isObj(src)) return out;
    if (isObj(src.paid)) Object.keys(src.paid).slice(0, 3000).forEach(function (k) { const n = num(src.paid[k]); if (ID.test(k) && n && n <= 1000) out.paid[k] = n; });
    if (Array.isArray(src.log)) out.log = src.log.filter(function (l) { return isObj(l) && ID.test(l.id) && num(l.n) && num(l.at); }).map(function (l) { return { at: num(l.at), id: l.id, n: num(l.n) }; }).slice(-LOG);
    return out;
  }
  function cleanLinks(src) {
    const out = {}; if (!isObj(src)) return out;
    Object.keys(src).slice(0, 200).forEach(function (k) { const l = src[k]; if (/^\d{1,2}\/[a-z]{1,12}$/.test(k) && isObj(l)) out[k] = { pay: Math.min(500, num(l.pay)), text: String(l.text || "").slice(0, 2000), ask: String(l.ask || "").slice(0, 300), seen: !!l.seen }; });
    return out;
  }
  return { link: link, linkPay: linkPay, lines: lines, owed: owed, pay: pay, sum: sum, clean: clean, cleanLinks: cleanLinks, blank: blank, WORDS_EACH: WORDS_EACH };
})();
if (typeof module !== "undefined") module.exports = MQ.coins;
