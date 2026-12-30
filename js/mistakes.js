// 🧩 "Questions to sort out": the rules, without screen or storage. A question with a wrong try goes into the notebook,
// comes back from the next day on, and leaves after two clean answers (first try, no hint) on different days.
// Entry, by "u1:1.1-03": { ok: clean answers so far 0|1, due: day, at, why: REASONS | "", given: last wrong answer | null }.
// A question that was never solved needs no entry: saves from before the notebook count too (see entries).
window.MQ = window.MQ || {};
MQ.mistakes = (function () {
  const RUN = 5, AGAIN = 1, LATER = 3, MAX = 2000, REASONS = ["idea", "read", "slip", "guess"];
  const KEY = /^u([1-9]\d*):(.+)$/;
  const isObj = function (v) { return !!v && typeof v === "object" && !Array.isArray(v); };

  /** saved or imported entries in the expected shape; the rest is dropped */
  function clean(src) {
    const out = {};
    if (isObj(src)) Object.keys(src).filter(function (k) { return KEY.test(k) && k.length <= 60; }).slice(-MAX).forEach(function (k) {
      const r = src[k];
      if (!isObj(r) || !Number.isFinite(r.due)) return;
      const g = r.given;
      out[k] = {
        ok: r.ok === 1 ? 1 : 0, due: Math.floor(r.due), at: Number(r.at) || 0, why: REASONS.indexOf(r.why) >= 0 ? r.why : "",
        given: typeof g === "string" ? g.slice(0, 80) : Array.isArray(g) ? g.filter(Number.isInteger).slice(0, 10) : null
      };
    });
    return out;
  }

  /** every question in the notebook: [{ key, unit, id, ok, due, at, why, given }], the longest waiting first */
  function entries(save) {
    const s = isObj(save) ? save : {}, own = clean(s.mistakes), ans = isObj(s.answers) ? s.answers : {}, all = Object.assign({}, own);
    Object.keys(ans).forEach(function (k) {
      if (!all[k] && KEY.test(k) && isObj(ans[k]) && !ans[k].correct && ans[k].tries > 0) all[k] = { ok: 0, due: 0, at: Number(ans[k].last) || 0, why: "", given: null };
    });
    return Object.keys(all).map(function (k) { const m = KEY.exec(k); return Object.assign({ key: k, unit: Number(m[1]), id: m[2] }, all[k]); })
      .sort(function (a, b) { return a.due - b.due || a.at - b.at || (a.key < b.key ? -1 : 1); });
  }
  const isDue = function (e, today) { return e.due <= today; };
  function count(save, today) {
    const all = entries(save);
    return { all: all.length, due: all.filter(function (e) { return isDue(e, today); }).length };
  }

  /** the entry after a wrong try */
  function wrong(old, today, now, given) { return { ok: 0, due: today + AGAIN, at: now, why: old ? old.why : "", given: given === undefined ? null : given }; }
  /** after a clean answer on a day it was due: the new entry, or null = sorted out */
  function right(old, today) { return old.ok >= 1 ? null : Object.assign({}, old, { ok: 1, due: today + LATER }); }

  return { RUN: RUN, REASONS: REASONS, clean: clean, entries: entries, count: count, isDue: isDue, wrong: wrong, right: right };
})();
if (typeof module !== "undefined") module.exports = MQ.mistakes;
