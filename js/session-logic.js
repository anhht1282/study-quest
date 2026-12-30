// 📅 Steps of "Today's session" (no DOM): which steps a session has and where an unfinished one goes on.
window.MQ = window.MQ || {};
MQ.sessionLogic = (function () {
  const REVIEW_MAX = 3;

  /** steps of a new session; review only when something is due, film only when the lesson has one */
  function plan(o) {
    return [o.due > 0 ? "review" : null, o.film ? "film" : null, "ideas", "practice", "end"].filter(Boolean);
  }
  function fresh(key, day, o) { return { key: key, day: day, steps: plan(o), step: 0, idea: 0 }; }

  /** the saved session when it is the same lesson, of today, well formed and not finished; else null */
  function resume(saved, key, day, ideas) {
    const s = saved, KNOWN = ["review", "film", "ideas", "practice", "end"];
    if (!s || s.key !== key || s.day !== day || !Array.isArray(s.steps)) return null;
    if (!s.steps.length || !s.steps.every(function (x) { return KNOWN.indexOf(x) >= 0; })) return null;
    if (!(s.step >= 0 && s.step < s.steps.length - 1) || !Number.isInteger(s.step)) return null;
    const idea = Number.isInteger(s.idea) && s.idea >= 0 && s.idea < ideas ? s.idea : 0;
    return { key: key, day: day, steps: s.steps, step: s.step, idea: idea };
  }
  function next(s) { return Object.assign({}, s, { step: Math.min(s.step + 1, s.steps.length - 1), idea: 0 }); }

  /** the lesson after this one in the book, or null at the end */
  function after(units, u, sec) {
    const flat = [];
    units.forEach(function (x) { x.sections.forEach(function (y) { flat.push({ unit: x, sec: y }); }); });
    const i = flat.findIndex(function (x) { return x.unit.id === u && x.sec.id === sec; });
    return i >= 0 && flat[i + 1] ? flat[i + 1] : null;
  }
  return { REVIEW_MAX: REVIEW_MAX, plan: plan, fresh: fresh, resume: resume, next: next, after: after };
})();
if (typeof module !== "undefined") module.exports = MQ.sessionLogic;
