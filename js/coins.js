// 🪙 Coins — pure rules (no DOM, no storage). Coins are worked out from what the saved progress already shows, and each piece of work
// is paid once: doing it again pays only what got better. Rates: data/coins.js. Paid amounts stay when a rate changes later.
// Work the game can check itself is paid at once (lines). Writing, teaching, projects and own questions are sent to the parents
// (send, waiting); their stars decide the coins (rate), because only a person can tell a good idea from a row of key words.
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
  /** not an explanation: the same few words again and again, or keys pressed at random */
  function junk(text) {
    const w = tidy(text).toLowerCase().split(/[^\p{L}\p{N}']+/u).filter(Boolean); if (w.length < 6) return false;
    const seen = {}; w.forEach(function (x) { seen[x] = (seen[x] || 0) + 1; });
    const kinds = Object.keys(seen), long = w.filter(function (x) { return /^\p{L}{3,}$/u.test(x); });
    const odd = long.filter(function (x) { return !/[aeiouy]/.test(x.normalize("NFD")) || /(.)\1\1/.test(x); }).length;
    return kinds.length / w.length < 0.35 || Math.max.apply(null, kinds.map(function (k) { return seen[k]; })) / w.length > 0.3 || odd > w.length * 0.25;
  }
  const count = function (text) { const s = tidy(text); return s ? s.split(" ").length : 0; };
  /** mostly Vietnamese? (the English writing should be in English) */
  const viet = function (text) { const w = tidy(text).split(" "); return w.filter(function (x) { return /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹáàãéèíìóòõúùũý]/i.test(x); }).length > w.length * 0.25; };

  /** coins for it: nothing until two lessons are connected */
  function linkPay(r, n, own, rate) {
    if (r.linked < 2) return 0;
    return r.linked * rate.link + (r.linked >= n ? rate.linkAll : 0) + (r.chain ? rate.linkChain : 0) + (own ? rate.linkOwn : 0);
  }

  /** what the game can check itself and pays at once: [{ id, kind, n }]; won: units whose end challenge is passed ("u1") */
  function lines(d, rate, won) {
    const out = [], add = function (kind, id, n) { if (n > 0) out.push({ id: kind + ":" + id, kind: kind, n: Math.round(n) }); }, each = function (o, fn) { Object.keys(o || {}).forEach(function (k) { fn(k, o[k]); }); };
    each(d.quests, function (k, q) { add("quest", k, num(q && q.best) * rate.quest); });
    (won || []).forEach(function (k) { add("boss", k, rate.boss); });
    const v = d.village || {};
    each(v.gift, function (k, b) { if (b & 1) add("lit", k, rate.lit); if (b & 8) add("long", k, rate.long); });
    return out;
  }
  /** what has not been paid yet: [{ id, kind, n: the difference }] */
  function owed(d, rate, won) {
    const paid = (d.coins || {}).paid || {};
    return lines(d, rate, won).map(function (l) { return { id: l.id, kind: l.kind, n: l.n - num(paid[l.id]) }; }).filter(function (l) { return l.n > 0; });
  }
  const week = function (now) { const x = new Date(now); return Math.floor((Math.floor((x.getTime() - x.getTimezoneOffset() * 60000) / 864e5) + 3) / 7); };   // Monday to Sunday, the learner's own clock
  function pay(d, list, now) {
    const w = week(now), all = d.coins.weeks || (d.coins.weeks = {});
    all[w] = num(all[w]) + list.reduce(function (n, l) { return n + l.n; }, 0);
    list.forEach(function (l) { d.coins.paid[l.id] = num(d.coins.paid[l.id]) + l.n; d.coins.log.push({ at: now, id: l.id, n: l.n }); });
    d.coins.log = d.coins.log.slice(-LOG);
  }

  // ---- work the parents look at ----
  const SHARE = [0, 0.4, 0.7, 1];                             // stars -> part of the coins; 0 stars: "have another go"
  const hash = function (s) { let n = 5381; for (let i = 0; i < s.length; i++) n = (n * 33 + s.charCodeAt(i)) >>> 0; return n.toString(36); };
  /** hand work in; the same text again is not new work. Returns true when there is something new to look at */
  function send(d, id, w, now) {
    const old = d.sent[id], text = String(w.text || "").trim().slice(0, 2000), ask = String(w.ask || "").trim().slice(0, 300);
    if (old && !w.voice && old.text === text && old.ask === ask) return false;
    d.sent[id] = { text: text, ask: ask, voice: !!w.voice, max: num(w.max), at: now };
    return true;
  }
  /** work nobody has looked at yet, oldest first: [{ id, kind, max, text, ask, voice, at }]. Paid before parents gave stars: settled */
  function waiting(d, rate) {
    const paid = (d.coins || {}).paid || {}, stars = (d.coins || {}).stars || {}, out = [];
    const add = function (kind, id, w) { out.push({ id: id, kind: kind, max: w.max, text: w.text || "", ask: w.ask || "", voice: !!w.voice, at: w.at || 0 }); };
    Object.keys(d.sent || {}).forEach(function (id) { const w = d.sent[id]; if (!stars[id] || w.at > stars[id].at) add(id.split(":")[0], id, w); });
    Object.keys(d.projects || {}).forEach(function (k) { const p = d.projects[k], id = "project:" + k; if (p && p.done && !paid[id] && !stars[id]) add("project", id, { max: rate.project, text: Object.keys(p.notes || {}).map(function (n) { return tidy(p.notes[n]); }).filter(Boolean).join("\n") }); });
    const before = Math.floor(num(paid["own:all"]) / 5), mine = {}; let room = OWN_MAX - before - Object.keys(stars).filter(function (k) { return k.indexOf("own:") === 0 && stars[k].n > 0; }).length, n = 0;
    (d.myQuestions || []).forEach(function (q) {                // the same question twice is one question
      const s = tidy(q && q.q), id = "own:" + hash(s.toLowerCase());
      if (s.length < 20 || tidy(q.explain).length < 20 || junk(s + " " + q.explain) || mine[id]) return;
      mine[id] = 1; n++;
      if (n <= before || stars[id] || room <= 0) return;
      room--; add("own", id, { max: rate.own, ask: s, text: tidy(q.explain) });
    });
    return out.sort(function (a, b) { return a.at - b.at; });
  }
  /** the parents' stars (0-3) and a line for the learner. Better stars pay the difference; coins are never taken back. Returns the coins paid */
  function rate(d, w, stars, note, now) {
    const s = Math.max(0, Math.min(3, Math.floor(stars))), n = Math.max(0, Math.round(w.max * SHARE[s]) - num(d.coins.paid[w.id]));
    d.coins.stars[w.id] = { n: s, note: String(note || "").trim().slice(0, 200), at: Math.max(now, w.at) };
    if (n) pay(d, [{ id: w.id, kind: w.kind, n: n }], now);
    return n;
  }
  /** a fair price from what was earned in the last full weeks (given: coins per week, newest first, this week left out) */
  function prices(full) {
    const got = full.filter(function (n) { return n > 0; }); if (got.length < 2) return null;
    const mean = got.reduce(function (a, b) { return a + b; }, 0) / got.length, round = function (n) { return Math.max(10, Math.round(n / 10) * 10); };
    return { small: round(mean), big: [round(mean * 4), round(mean * 8)] };
  }
  const sum = function (c) { return Object.keys((c && c.paid) || {}).reduce(function (n, k) { return n + num(c.paid[k]); }, 0); };

  const ID = /^(quest|link|project|boss|teach|lit|long|own|write):[\w.:#/-]{1,60}$/, isObj = function (v) { return v && typeof v === "object" && !Array.isArray(v); };
  const blank = function () { return { paid: {}, log: [], stars: {}, weeks: {} }; };
  /** saved or imported data */
  function clean(src) {
    const out = blank(); if (!isObj(src)) return out;
    if (isObj(src.paid)) Object.keys(src.paid).slice(0, 3000).forEach(function (k) { const n = num(src.paid[k]); if (ID.test(k) && n && n <= 1000) out.paid[k] = n; });
    if (Array.isArray(src.log)) out.log = src.log.filter(function (l) { return isObj(l) && ID.test(l.id) && num(l.n) && num(l.at); }).map(function (l) { return { at: num(l.at), id: l.id, n: num(l.n) }; }).slice(-LOG);
    if (isObj(src.stars)) Object.keys(src.stars).slice(0, 3000).forEach(function (k) { const s = src.stars[k]; if (ID.test(k) && isObj(s)) out.stars[k] = { n: Math.min(3, num(s.n)), note: String(s.note || "").slice(0, 200), at: num(s.at) }; });
    if (isObj(src.weeks)) Object.keys(src.weeks).forEach(function (k) { if (/^\d{4}$/.test(k) && num(src.weeks[k])) out.weeks[k] = num(src.weeks[k]); });
    return out;
  }
  function cleanSent(src) {
    const out = {}; if (!isObj(src)) return out;
    Object.keys(src).slice(0, 600).forEach(function (k) { const w = src[k]; if (/^(link|teach|write):/.test(k) && ID.test(k) && isObj(w)) out[k] = { text: String(w.text || "").slice(0, 2000), ask: String(w.ask || "").slice(0, 300), voice: !!w.voice, max: Math.min(500, num(w.max)), at: num(w.at) }; });
    return out;
  }
  function cleanLinks(src) {
    const out = {}; if (!isObj(src)) return out;
    Object.keys(src).slice(0, 200).forEach(function (k) { const l = src[k]; if (/^\d{1,2}\/[a-z]{1,12}$/.test(k) && isObj(l)) out[k] = { pay: Math.min(500, num(l.pay)), text: String(l.text || "").slice(0, 2000), ask: String(l.ask || "").slice(0, 300), seen: !!l.seen }; });
    return out;
  }
  return { junk: junk, count: count, viet: viet, send: send, waiting: waiting, rate: rate, prices: prices, week: week, cleanSent: cleanSent, SHARE: SHARE, link: link, linkPay: linkPay, lines: lines, owed: owed, pay: pay, sum: sum, clean: clean, cleanLinks: cleanLinks, blank: blank, WORDS_EACH: WORDS_EACH };
})();
if (typeof module !== "undefined") module.exports = MQ.coins;
